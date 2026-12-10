import assert from 'node:assert/strict'
import {randomUUID,createHash} from 'node:crypto'
import {openReaderDb} from './fixtures/reader.mjs'
const f=await openReaderDb(process.env.NOTIF_TEST_DATABASE_URL,{connector:true})
try{
 const {owner}=await f.student('capture-replay')
 const session=randomUUID(),id=randomUUID()
 await f.q("create table auth.sessions(id uuid primary key,user_id uuid,oauth_client_id uuid,not_after timestamptz)")
 await f.q('insert into auth.sessions(id,user_id) values($1,$2)',[session,owner])
 const claims={sub:owner,session_id:session,iss:'https://yemqnhnztlbyxmjxidis.supabase.co/auth/v1',aud:'authenticated',role:'authenticated',is_anonymous:false}
 const firstParty=async run=>f.as(owner,async()=>{await f.q("select set_config('request.jwt.claims',$1,false)",[JSON.stringify(claims)]);try{return await run()}finally{await f.q("select set_config('request.jwt.claims','',false)")}})
 const created=await firstParty(()=>f.value('select public.life_create_capture_token($1) value',['Synthetic shortcut']))
 const digest=createHash('sha256').update(created.token).digest('hex')
 const save=(text)=>f.as(null,()=>f.value('select public.life_submit_capture($1,$2,$3,$4) value',[digest,id,'text_verbatim',text]),'service_role')
 const count=()=>f.value('select count(*)::int value from public.life_proposals where user_id=$1 and id=$2',[owner,id])
 async function replayAfterDiscard(submit, discard, count, name) {
   await submit();
   await submit();
   assert.equal(await count(),1,name+' active replay');
   await discard();
   assert.equal(await count(),0,name+' discarded');
   try { await submit(); } catch(error) { assert.equal(error.code,'23505',name+' retired operation'); }
   return [name,await count()];
 }
 const results=[];
 results.push(await replayAfterDiscard(()=>save('one idea'),
   ()=>firstParty(()=>f.value('select public.life_discard_capture($1) value',[id])),count,'shortcut'));
 const qid=randomUUID();
 const quickSubmit=()=>firstParty(()=>f.value("select public.quick_capture_save($1,$2,'[]'::jsonb) value",[qid,'One idea']));
 results.push(await replayAfterDiscard(quickSubmit,
   ()=>firstParty(()=>f.value('select public.quick_capture_discard($1) value',[qid])),
   ()=>f.value('select count(*)::int value from public.quick_captures where user_id=$1 and id=$2',[owner,qid]),'quick'));
 assert.deepEqual(results,[['shortcut',0],['quick',0]],'a delayed duplicate cannot undo the owner discard');
 console.log('PASS live idempotent replay and durable discard on both capture paths');
}finally{await f.db.close()}
