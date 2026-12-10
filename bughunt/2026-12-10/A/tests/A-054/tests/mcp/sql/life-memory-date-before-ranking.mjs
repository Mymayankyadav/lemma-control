import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {openReaderDb} from './fixtures/reader.mjs'
const f=await openReaderDb(process.env.NOTIF_TEST_DATABASE_URL)
try{
 const {owner}=await f.student('dated-memory');
 const c=randomUUID();
 await f.q("insert into memory_categories(user_id,id,label,chat_readable) values ($1,$2,'Study notebook',true)",[owner,c])
 const hasVector=await f.value("select to_regtype('extensions.vector') is not null value");
 if(process.env.REQUIRE_PGVECTOR==='1')assert.equal(hasVector,true,'the explicitly requested pgvector run installed the extension');
 const target='ffffffff-ffff-4fff-8fff-ffffffffffff';
 await f.q("insert into memories(user_id,id,title,body,category_id,updated_at) values ($1,$2,'After class','The spectral argument proves the theorem.',$3,'2026-10-02T12:00Z')",[owner,target,c])
 const search=async(query,range={})=>f.value("select lemma_life.mcp_search($1,$2::jsonb,'2026-12-10T12:00Z',null)->'value' value",[owner,{query,kinds:['memory'],limit:20,...range}])
 const range={since:'2026-10-01T00:00Z',until:'2026-10-03T00:00Z'}
 for(const n of [0,59,60,119,120]){
  await f.q("delete from memories where user_id=$1 and id<>$2",[owner,target])
  await f.q("insert into memories(user_id,title,body,category_id,updated_at) select $1,'Spectral theorem '||x,'Course readings',$2,'2026-02-02T12:00Z'::timestamptz from generate_series(1,$3::integer) x",[owner,c,n])
  const r=await search('spectral theorem',range),control=await search('spectral argument',range)
  const ids=value=>value.matches?.map(x=>x.handle)??value.items?.map(x=>x.handle)??value
  assert.deepEqual(ids(control),['memory:'+target],'literal date-filtered control');
  assert.deepEqual(ids(r),['memory:'+target],'nonadjacent lexical match after '+n+' out-of-range candidates');

 }
 if(hasVector){
  const vector=Array(384).fill(0);vector[0]=1
  const targetVector=[...vector];targetVector[0]=0.8;targetVector[1]=0.6
  await f.q("update memories set embedding=$2::real[]::extensions.vector where user_id=$1",[owner,vector])
  await f.q("update memories set embedding=$2::real[]::extensions.vector where id=$1",[target,targetVector])
  const r=await f.value("select lemma_life.mcp_search($1,$2::jsonb,now(),$3::real[])->'value' value",[owner,{query:'unrelated lexemes',kinds:['memory'],...range},vector])
  assert.deepEqual((r.matches??r.items).map(x=>x.handle),['memory:'+target],'the only in-range semantic neighbor survives 120 closer out-of-range vectors')
  console.log('PASS real 384-dimensional vector nearest-neighbor result with 120 closer out-of-range memories');
 }
 console.log('PASS late nonadjacent lexical match with 0, 59, 60, 119 and 120 earlier out-of-range memories');
}finally{await f.db.close()}
