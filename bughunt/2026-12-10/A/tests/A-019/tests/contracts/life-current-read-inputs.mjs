import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import Ajv from 'ajv/dist/2020.js';
import {lifeTools} from '../../supabase/functions/mcp/life-profile.ts';
import {matchesInput} from '../../supabase/functions/mcp/life-schema.ts';
import {generateContracts} from '../../contracts/generate.mjs';

const directory=new URL('../../contracts/',import.meta.url);
const read=async name=>JSON.parse(await readFile(new URL(name,directory),'utf8'));
const manifest=await read('manifest.json');
const revisions=[manifest,...(manifest.extensions??[])];
const ajv=new Ajv({strict:false,validateFormats:false});
for(const rev of revisions)for(const entry of rev.schemas)ajv.addSchema(await read(entry.schema));
const cases=[
  ['life-get',lifeTools.life_get.inputSchema,[{handle:'memory:abcdef'},{handle:'capture:abcdEF12',part:'body'},{kind:'memory',item_ref:'abcdef'},{handle:'memory:abcdef',part:'unknown'}]],
  ['life-context',lifeTools.life_context.inputSchema,[{sections:['today','money'],date:'2024-02-29'},{},{sections:['agenda']},{sections:['today','today']}]],
  ['access',lifeTools.access.inputSchema,[{op:'status'},{op:'stop'},{op:'request',kind:'lookup',sources:['calendar'],purpose:'Find meetings'},{op:'request',kind:'watch',task:'Read'},{kind:'status'}]],
  ['lookup',lifeTools.lookup.inputSchema,[{source:'calendar',action:'find',args:{day:'tomorrow'},page:2},{source:'calendar',action:'find',page:4},{kind:'calendar',query:'work'}]],
  ['propose',lifeTools.propose.inputSchema,[{kind:'task',payload:{title:'Read'},reason:'Prepare'},{kind:'task',payload:[],reason:'Prepare'},{proposal:{kind:'create_task',title:'Read'},idempotency_key:'local-key'}]],
];
for(const [name,active,requests] of cases){
  const candidates=revisions.flatMap(revision=>revision.schemas.filter(entry=>entry.schema.endsWith('/'+name+'.schema.json')));
  const selected=candidates.at(-1);
  const schema=await read(selected.schema);
  const valid=ajv.getSchema(schema.$id);
  for(const request of requests){
    assert.equal(valid(request),matchesInput(active,request),name+' published request disagrees with admission: '+JSON.stringify(request));
  }
  const fixtures=await read(selected.fixtures);
  for(const sample of fixtures.valid)assert(matchesInput(active,sample));
  for(const sample of fixtures.invalid)assert(!matchesInput(active,sample));
  assert(candidates.some(entry=>entry.schema.startsWith('v1/')),'preserve released request contracts');
}
generateContracts();
console.log('PASS generated Life request types and all five selected contract fixture sets match current input admission');
