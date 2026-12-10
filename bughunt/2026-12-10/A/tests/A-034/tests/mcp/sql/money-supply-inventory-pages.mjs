import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {openReaderDb} from './fixtures/reader.mjs';
import {handleMoneyWorker} from '../../../supabase/functions/money-engine/handler.ts';

const f=await openReaderDb(process.env.NOTIF_TEST_DATABASE_URL,{connector:true});
try {
  const {owner}=await f.student('supply-inventory');
  const item=async(label,level)=>{
    const id=randomUUID();
    const command=(operation,version,patch)=>f.as(owner,()=>f.value('select public.money_command($1) value',[{
      schemaVersion:1,operationId:randomUUID(),resource:'supply_items',operation,target:{id},expectedVersion:version,patch,
    }]));
    const receipt=await command('create',0,{label,area:'Desk',unit:'pack',quantity:'10',dailyRate:'1',reorderAt:'2'});
    assert.equal(receipt.status,'applied');
    if(level)assert.equal((await command('observe',1,{kind:'level',levelState:'low'})).status,'applied');
    return id;
  };
  for(let i=0;i<50;i++)await item('A counted '+i,false);
  const tracked=[];
  // One would reproduce the production cutoff. Fifty-one additionally crosses
  // the engine's intentional per-store 50-estimate page boundary.
  for(let i=0;i<51;i++)tracked.push(await item('Z tracked '+String(i).padStart(3,'0'),true));
  const snapshot=()=>f.as(owner,()=>f.value('select public.money_snapshot() value'));
  const visible=(await snapshot()).supplies;
  const secret='local-supply-inventory-worker-synthetic-key';
  Deno.env.set('MONEY_ENGINE_WORKER_SECRET',secret);
  Deno.env.set('SUPABASE_SERVICE_ROLE_KEY','local-synthetic-role');
  Deno.env.set('SUPABASE_URL','http://127.0.0.1:54321');
  await f.q("update public.money_jobs set not_before=now()-interval '1 second' where user_id=$1 and idempotency_key='insights:'||lemma_money.watermark($1)",[owner]);
  const calls=[];
  const oldFetch=globalThis.fetch;
  globalThis.fetch=async(input,init)=>{
    const req=new Request(input,init),url=new URL(req.url);
    assert.equal(url.origin,'http://127.0.0.1:54321');
    const rpc=url.pathname.split('/').at(-1),arg=await req.json();
    const keys={
      money_insights_claim:['p_lease_id'],money_match_learning_inputs:['p_job_id','p_lease_id','p_watermark'],
      money_supply_level_inputs:['p_job_id','p_lease_id'],money_supply_level_page:['p_job_id','p_lease_id','p_after'],
      money_supply_level_store:['p_job_id','p_lease_id','p_on','p_results'],
      money_insights_save:['p_job_id','p_lease_id','p_watermark','p_suggestions'],
    }[rpc];
    assert(keys,'unexpected RPC '+rpc);
    const vals=keys.map(key=>Array.isArray(arg[key])?JSON.stringify(arg[key]):arg[key]);
    const placeholders=keys.map((_,i)=>'$'+(i+1)).join(',');
    const data=await f.as(null,()=>f.value('select public.'+rpc+'('+placeholders+') value',vals),'service_role');
    if(rpc==='money_supply_level_inputs'||rpc==='money_supply_level_page')calls.push(data.length);
    if(rpc==='money_supply_level_store')assert(arg.p_results.length<=50);
    return Response.json(data);
  };
  try {
    const current=await handleMoneyWorker(new Request('http://127.0.0.1/worker?action=insights',{method:'POST',headers:{'x-money-worker':secret}}));
    assert.equal(current.status,200,await current.text());
  } finally {globalThis.fetch=oldFetch;}
  const estimated=await f.q('select item_id from public.money_supply_level_estimates where user_id=$1',[owner]);
  console.log({visible:visible.length,eligible:tracked.length,estimated:estimated.length,pages:calls});
  assert.equal(visible.length,101);
  assert(tracked.every(id=>visible.some(s=>s.id===id)),'all successful creates must resolve immediately');
  assert.deepEqual(new Set(estimated.map(s=>s.item_id)),new Set(tracked));
  assert(calls.length>=2&&calls.every(n=>n<=50),'process each applicable page within existing store bound');
} finally {await f.db.close();}
