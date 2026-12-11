const fs=require('fs'),path=require('path'),vm=require('vm');
const root=__dirname;
vm.runInThisContext(fs.readFileSync(path.join(root,'foundation.js'),'utf8'),{filename:'foundation.js'});
for(const name of ['core','planning','connections']){
  const file=path.join(root,name+'.js');
  if(fs.existsSync(file))vm.runInThisContext(fs.readFileSync(file,'utf8'),{filename:name+'.js'});
}
const specs=[...globalThis.LemmaCalendar10.registry.values()].sort((a,b)=>a.id-b.id).map(({render,bind,...spec})=>spec);
process.stdout.write(JSON.stringify(specs,null,2));
