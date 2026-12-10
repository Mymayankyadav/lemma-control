// @vitest-environment node
import {afterEach, expect, it, vi} from 'vitest';

afterEach(()=>{vi.unstubAllGlobals();vi.unstubAllEnvs();vi.resetModules();});

it.each([[0,99],[0,100],[4900,100]])('retains recorded contexts with %i older and %i newer same-label issues',async(older,newer)=>{
 vi.stubEnv('GITHUB_TOKEN','local-fixture');vi.stubEnv('GITHUB_REPOSITORY','local/fixture');
 vi.stubEnv('GITHUB_API_URL','http://fixture.invalid');
 const {loadRegistry,renderRegistry}=await import('../../../scripts/ci/incident.mjs');
 const original={version:1,signatures:{existing:{contexts:{'pr:17':{run:'37'}}}}};
 const title='ci-registry (maintained by CI, not work)';
 const existing={number:older+1,title,state:'closed',body:renderRegistry(original)};
 const inventory=Array.from({length:older+newer+1},(_,i)=>i===older?existing:({number:i+1,title:'ci-run-log-'+i,state:'closed',body:''}));
 const writes:string[]=[];
 vi.stubGlobal('fetch',vi.fn(async(input:string,init:RequestInit)=>{
  const url=new URL(input),method=init.method??'GET';
  expect(url.host).toBe('fixture.invalid');
  if(method==='GET'&&url.pathname.endsWith('/issues')){
   const start=(Number(url.searchParams.get('page')??'1')-1)*100;
   const ordered=url.searchParams.get('direction')==='asc'?inventory:[...inventory].reverse();
   return Response.json(ordered.slice(start,start+100));
  }
  writes.push(method+' '+url.pathname);
  if(method==='POST'){
   const body=JSON.parse(String(init.body));
   return Response.json({number:2000,...body});
  }
  return Response.json({});
 }));
 const result=await loadRegistry();
 expect(result.issue.number).toBe(existing.number);
 expect(result.data).toEqual(original);
 expect(writes).toEqual([]);
});
