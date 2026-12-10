// @vitest-environment node
import {expect, it} from 'vitest';
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {mkdtempSync, writeFileSync, readFileSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {renderRegistry} from '../../../scripts/ci/incident.mjs';

const title = 'ci-registry (maintained by CI, not work)';
const signature = 'unit/fixture::same failure';
const labels = JSON.parse(readFileSync('ci/labels.json', 'utf8'));
const registry = (number: number) => ({
  number, title, state: 'closed', labels: [{name:'ci-registry'}],
  body: renderRegistry({version:1,signatures:{}}),
});
function barrier() {
  let release!: () => void;
  const promise = new Promise<void>(resolve => { release = resolve; });
  return {promise,release};
}

it.each([
  {cold:false, count:2, expired:false}, {cold:false, count:3, expired:false},
  {cold:true, count:2, expired:false}, {cold:false, count:2, expired:true},
  {cold:false, count:2, expired:false, manual:true}, {cold:false, count:2, expired:false, unavailable:true},
])('retains every same-signature PR report and opens one incident ($count reports, cold=$cold, expired=$expired)', async (scenario) => {
  const {cold,count,expired} = scenario;
  const manual = 'manual' in scenario && scenario.manual;
  const unavailable = 'unavailable' in scenario && scenario.unavailable;
  const directory = mkdtempSync(join(tmpdir(), 'incident-writers-'));
  const signatures = join(directory, 'signatures.json');
  writeFileSync(signatures, JSON.stringify([{sig:signature}]));
  const regs = cold ? [] : [registry(50)];
  const incidents: any[] = [];
  const tickets = new Map<number, any>();
  // One abandoned prior attempt is recoverable when GitHub confirms the newer attempt.
  if (!cold) tickets.set(1,{id:1,issue:50,created_at:'2020-01-01T00:00:00Z',user:{id:42,login:'github-actions[bot]'},body:'<!-- lemma-incident-writer 1 1 -->'});
  const initialReads = barrier(), verified = Array.from({length:count},barrier);
  const requests: string[] = [], actors = Array.from({length:count},(_,i)=>(i+1)*10);
  let readCount=0, verifyCount=0, nextTicket=2, ticketsUsed=false;
  const server = createServer(async (req,res) => {
    const url = new URL(req.url!, 'http://127.0.0.1');
    const path = url.pathname.replace('/repos/local/lemma','');
    const chunks: Buffer[] = [];
    for await(const chunk of req) chunks.push(Buffer.from(chunk));
    const body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {};
    const send = (data: any,code=200) => { res.writeHead(code,{'content-type':'application/json'}); res.end(JSON.stringify(data)); };
    requests.push(req.method+' '+path);
    if(path==='/labels')return send(labels);
    if(path==='/pulls')return send(actors.map(number=>({number})));
    if(path==='/issues' && req.method==='GET' && url.searchParams.get('labels')==='ci-registry'){
      const before=structuredClone(regs);
      if(++readCount===count)initialReads.release();
      await initialReads.promise;
      return send(before);
    }
    if(path==='/issues' && req.method==='GET')return send(incidents);
    if(path==='/issues' && req.method==='POST'){
      if(body.title===title){const item=registry(50+regs.length);regs.push(item);return send(item,201);}
      const item={number:100+incidents.length,...body,labels:body.labels.map((name:string)=>({name}))};
      incidents.push(item);return send(item,201);
    }
    const issue=Number(/^\/issues\/(\d+)/.exec(path)?.[1]);
    const reg=regs.find(item=>item.number===issue);
    if(reg && path.endsWith('/comments')){
      if(req.method==='POST'){
        ticketsUsed=true;
        const owner = manual && req.headers.authorization === 'Bearer fixture-20';
        const item={id:nextTicket++,issue,created_at:new Date().toISOString(),author_association:owner?'OWNER':'NONE',
          user:owner?{id:84,login:'fixture-owner'}:{id:42,login:'github-actions[bot]'},body:body.body};
        tickets.set(item.id,item);return send(item,201);
      }
      return send([...tickets.values()].filter(item=>item.issue===issue));
    }
    if(req.method==='DELETE' && path.startsWith('/issues/comments/')){
      const existed=tickets.delete(Number(path.split('/').at(-1)));
      return send({},existed?200:404);
    }
    if(path==='/actions/runs')return send({workflow_runs:[]});
    if(unavailable && path==='/actions/runs/1')return send({message:'temporarily unavailable'},503);
    if(expired && path==='/actions/runs/1')return send({message:'expired'},404);
    if(path.startsWith('/actions/runs/'))return send({status:'in_progress',run_attempt:path.endsWith('/1')?2:1});
    if(reg && req.method==='PATCH'){
      if(!ticketsUsed && !cold && body.body){
        // Both CLI processes already read the same body. Let reporter one verify its
        // own write before reporter two writes from its older snapshot.
        const pos=actors.findIndex(n=>body.body.includes('"pr:'+n+'"'));
        if(pos>0)await verified[pos-1].promise;
      }
      Object.assign(reg,body);return send(reg);
    }
    if(reg && req.method==='GET'){
      const snapshot={...structuredClone(reg),comments:[...tickets.values()].filter(t=>t.issue===reg.number).length};
      if(!ticketsUsed)verified[verifyCount++]?.release();
      return send(snapshot);
    }
    const existing=incidents.find(item=>item.number===issue);
    if(existing && req.method==='PATCH'){Object.assign(existing,body);return send(existing);}
    return send({message:'unexpected fixture route '+req.method+' '+path},404);
  });
  await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));
  const address=server.address();
  if(!address || typeof address==='string')throw Error('loopback fixture did not start');
  const children = new Set<ReturnType<typeof spawn>>();
  const report=(number:number)=>new Promise<void>((ok,fail)=>{
    const child=spawn(process.execPath,['scripts/ci/incident.mjs','pr'],{env:{
      PATH:process.env.PATH, GITHUB_API_URL:'http://127.0.0.1:'+address.port,
      GITHUB_TOKEN:'fixture-'+number, GITHUB_REPOSITORY:'local/lemma', GITHUB_RUN_ID:manual && number===20?'':String(number),
      GITHUB_RUN_ATTEMPT:'1', GITHUB_SHA:number.toString(16).padStart(40,'0'),
      PR_NUMBER:String(number), SIGNATURES:signatures,
    }});
    children.add(child);let output='';
    child.stdout?.on('data',chunk=>{output+=chunk});child.stderr?.on('data',chunk=>{output+=chunk});
    child.on('error',fail);child.on('exit',code=>{children.delete(child);if(code===0)ok();else fail(Error(output));});
  });
  try {
    const completed = await Promise.allSettled(actors.map(report));
    if (unavailable) {
      expect(completed.every(job=>job.status==='rejected' && String(job.reason).includes('503'))).toBe(true);
      expect([...tickets.keys()]).toEqual([1]);
      expect(incidents).toHaveLength(0);
      return;
    }
    for(const job of completed)if(job.status==='rejected')throw job.reason;
    const current=regs.sort((a,b)=>a.number-b.number)[0];
    const data=JSON.parse(current.body.split('```json\n')[1].split('\n```')[0]);
    expect(Object.keys(data.signatures[signature]?.contexts??{}).sort()).toEqual(actors.map(n=>'pr:'+n).sort());
    expect(incidents).toHaveLength(1);
    expect(incidents[0].labels).toContainEqual({name:'S1'});
    for(const n of actors)expect(incidents[0].body).toContain('PR #'+n);
    if(ticketsUsed)expect(tickets.size).toBe(0);
  } finally {
    for(const child of children)child.kill();
    server.closeAllConnections();
    await new Promise<void>(resolve=>server.close(()=>resolve()));
    rmSync(directory,{recursive:true,force:true});
  }
},30_000);
