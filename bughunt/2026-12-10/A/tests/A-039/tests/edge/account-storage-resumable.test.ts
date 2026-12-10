import assert from 'node:assert/strict';

async function currentPurge(){
  const source=await Deno.readTextFile(new URL('../../supabase/functions/account-delete/index.ts',import.meta.url));
  const start=source.indexOf('function safeName('), end=source.indexOf('Deno.serve(');
  assert(start>=0&&end>start);
  const module=await import('data:application/typescript,'+encodeURIComponent(source.slice(start,end)+'\nexport {purgeOwnerStorage};'));
  return module.purgeOwnerStorage;
}

Deno.test('bounded cleanup makes durable progress and retries across nested owner folders',async()=>{
  const purge=await currentPurge();
  const owner='12345678-1234-1234-1234-123456789abc';
  const leaf=(i:number)=>String(i).padStart(8,'0')+'.pdf';
  const files=new Map<string,Set<string>>([
    [owner,new Set(Array.from({length:150000},(_,i)=>leaf(i)))],
    [owner+'/nested',new Set(['subleaf.pdf'])],
    [owner+'/nested/deep',new Set(['image.png'])],
    ['other-owner',new Set(['private.pdf'])],
  ]);
  let removes=0,lists=0;
  const folders=(parent:string)=>Array.from(files).filter(([key,names])=>names.size&&key.startsWith(parent+'/'))
    .map(([key])=>key.slice(parent.length+1).split('/')[0]);
  const db={storage:{listBuckets:async()=>({data:[{id:'sources'}],error:null}),from:()=>({
    list:async(parent:string,{limit,offset}:{limit:number;offset:number})=>{
      assert(parent===owner||parent.startsWith(owner+'/'));assert.equal(limit,100);lists++;
      // Set insertion order follows name order. The virtual child folders sort after the numeric PDFs.
      const current=files.get(parent)??new Set<string>();
      const rows:{id:string|null;name:string}[]=[];
      let position=0;
      for(const name of current){if(position++<offset)continue;rows.push({id:name,name});if(rows.length===limit)break;}
      if(rows.length<limit)for(const name of new Set(folders(parent))){if(position++<offset)continue;rows.push({id:null,name});if(rows.length===limit)break;}
      return {data:rows,error:null};
    },
    remove:async(paths:string[])=>{
      assert(paths.length<=100);
      for(const path of paths){
        assert(path.startsWith(owner+'/'));const cut=path.lastIndexOf('/');
        assert(files.get(path.slice(0,cut))?.delete(path.slice(cut+1)));
      }
      removes+=paths.length;return {error:null};
    },
  })}};
  for(let call=0;call<4;call++){
    const prior=removes;
    try{await purge(db,owner);break;}
    catch(error){
      assert.match(String(error),/bounded listing/);
      assert(removes>prior,'an exhausted request must remove objects so the same retry advances');
    }
  }
  assert.equal(removes,150002);assert.deepEqual([...files.get('other-owner')!],['private.pdf']);
  console.log({objectsRemoved:removes,listCalls:lists});
});
