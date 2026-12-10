import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {randomUUID,createHash} from 'node:crypto';
import {openReaderDb} from './fixtures/reader.mjs';
import {authoritativeBrokerRows} from '../../../supabase/functions/money-sync/kite.ts';
const u=new URL(process.env.AUDIT_DATABASE_URL);assert.equal(u.hostname,'127.0.0.1');
const f=await openReaderDb(u.href);
try{
 const {owner}=await f.student('exchange-day');
 const cmd=async(resource,operation,id,version,patch)=>{
  const r=await f.as(owner,()=>f.value('select public.money_command($1) value',[{schemaVersion:1,operationId:randomUUID(),resource,operation,target:{id},expectedVersion:version,patch}]));
  assert.equal(r.status,'applied',JSON.stringify(r));
 };
 const account=randomUUID();await cmd('money_accounts','create',account,0,{label:'Local portfolio',kind:'investment',openingOn:'2001-01-01',balanceMinor:0});
 const zone=async name=>cmd('money_settings','update',owner,await f.value("select (lemma_money.settings($1)->>'version')::int value",[owner]),{timeZone:name});
 await zone('Pacific/Kiritimati');
 const local=await f.value('select lemma_money.owner_day($1)::text value',[owner]);
 const now=Date.now();
 const normalize=async(instant,units)=>{
  const wall=Date.now,previous=globalThis.fetch;
  const calls=[];
  globalThis.fetch=async url=>{
   const path=new URL(url).pathname;calls.push(path);
   const result={'/session/token':{user_id:'FIXED',access_token:'local-dummy'},'/portfolio/holdings':[{quantity:units,t1_quantity:0,tradingsymbol:'SYNTHETIC',isin:'INE005A01021',last_price:12.50}],'/portfolio/positions':{net:[]},'/mf/holdings':[],'/trades':[],'/orders':[]};
   assert(Object.hasOwn(result,path));return Response.json({status:'success',data:result[path]});
  };
  try{
   Date.now=()=>instant;
   const rows=await authoritativeBrokerRows({key:'local-dummy',secret:'local-dummy',brokerUser:'FIXED'},'local-dummy');
   assert.equal(calls.length,6);assert.equal(rows.length,1);assert.equal(rows[0].units,units);return rows;
  }finally{Date.now=wall;globalThis.fetch=previous;}
 };
 const previous=await normalize(now-86400000,4),today=await normalize(now,9);
 assert(today[0].valueOn<=local);
 const sync=rows=>f.as(null,async()=>{
  const state=createHash('sha256').update(randomUUID()).digest('hex'),lease=randomUUID();
  const job=await f.value('select money_sync_begin_kite($1,$2,$3) value',[owner,account,state]);
  assert.equal(await f.value('select money_sync_claim_kite($1,$2) value',[state,lease]),job);
  const applied=await f.value('select money_sync_finish_kite($1,$2,$3) value',[job,lease,JSON.stringify(rows)]);
  assert.equal(await f.value('select status value from money_jobs where id=$1',[job]),'done');return applied;
 },'service_role');
 const position=()=>f.q('select units::float8 units,as_of::text as_of from invest_holdings where user_id=$1 and account_id=$2',[owner,account]);
 // Recreate the released materializer during setup, then upgrade a populated database.
 const migrations=new URL('../../../supabase/migrations/',import.meta.url);
 const original=await readFile(new URL('20261218007100_money_22_kite_holdings.sql',migrations),'utf8');
 const release=original.slice(original.indexOf('create function lemma_money.materialize_kite_holdings'),original.indexOf('create trigger money_kite_completed_holdings')).replace('create function','create or replace function');
 await f.db.exec(release);
 assert.equal(await sync(today),1);
 const before=await position();assert.equal(before[0].units,9);
 const upgrade=await readFile(new URL('20261224000048_kite_market_civil_date.sql',migrations),'utf8');
 // The fixture migrated to HEAD initially; retain its additive column on this simulated rollout.
 await f.db.exec(upgrade.slice(upgrade.indexOf('create or replace function lemma_money.materialize')));
 await zone('Pacific/Honolulu');
 assert.equal(await sync(previous),1);
 const after=await position();
 console.log(JSON.stringify({ownerZone:'Pacific/Kiritimati',ownerDay:local,admittedDays:[today[0].valueOn,previous[0].valueOn],preInstallHolding:before,postInstallOlderQuote:after}));
 assert.equal(after[0].units,9,'An older broker quote must preserve the newer pre-install position');
 console.log('PASS pre-install UTC+14 position retains its later market value after owner timezone changes');
}finally{await f.db.close();}
