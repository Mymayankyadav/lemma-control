import assert from 'node:assert/strict'
import {get} from '../../supabase/functions/mcp/tools/read.ts'
import {fakeContext} from '../unit/adaptive/fakedb.ts'
const make=(row,project_id,code)=>({id:row,project_id,code,position:Number(code.slice(2)),status:'not_started',title:code,criterion:'Learn',objective:'Prove',steps:['Work'],current_step:0})
const first=make('needs','target','CP1'),second=make('blocked','target','CP2')
const other=Array.from({length:46},(_,i)=>make('unrelated'+i,'other','CP'+(i+1)))
const different=[]
for(let i=0;i<other.length;i++)for(let j=0;j<i;j++)different.push({checkpoint_id:other[i].id,prereq_id:other[j].id})
const edge={checkpoint_id:second.id,prereq_id:first.id}
for(const size of [999,1000]){
 const c=fakeContext({projects:[{id:'target',slug:'target',title:'Target',status:'active'},{id:'other',slug:'other',title:'Other',status:'active'}],checkpoints:[first,second,...other],checkpoint_prereqs:[...different.slice(0,size),edge],settings:[{time_zone:'UTC',rollover_hour:0}]},[],{project:true})
 const plan=await get(c,{what:'plan',project:'target'}),details=await get(c,{what:'checkpoint',project:'target',id:'CP2'})
 console.log(JSON.stringify({unrelated:size,unchangedDependency:'CP2 depends on unfinished CP1',planLine:plan.split('\n').find(x=>x.startsWith('CP2')),detail:details.split('\n')[0],prereqLabel:details.split('\n').find(x=>x.startsWith('NEEDS'))??null}))
 assert.match(plan,/CP2 locked/,'a known unfinished prerequisite still blocks this checkpoint')
}

console.log('PASS checkpoint dependency remains in the owner plan after unrelated prerequisites');
