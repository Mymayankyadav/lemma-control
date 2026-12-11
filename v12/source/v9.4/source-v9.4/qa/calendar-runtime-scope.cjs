// Check the final standalone's actual native/refinement scope boundary.
// Node's bundled Acorn parser is used when it is not installed separately.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {releaseAssets}=require('./release_assets.cjs');
let parser;
try {parser=require('acorn');} catch {
  const lib={exports:{}};
  const source=process.binding('natives')['internal/deps/acorn/acorn/dist/acorn'];
  if(!source)throw Error('Install acorn to inspect the standalone JavaScript scope.');
  vm.runInNewContext(source,{module:lib,exports:lib.exports});parser=lib.exports;
}
const release=releaseAssets(process.argv[2]),source=release.runtime;
const tree=parser.parse(source,{ecmaVersion:'latest',locations:true});
const outer=tree.body.find(n=>n.expression?.callee?.body?.body?.some(c=>c.id?.name==='start')).expression.callee;
const start=outer.body.body.find(n=>n.id?.name==='start'),native=outer.body.body.find(n=>n.id?.name==='bindCalendarFrame');
const inner=start.body.body, binder=inner.find(n=>n.id?.name==='bindFrame');
const findConst=(body,name)=>body.find(n=>n.type==='VariableDeclaration' && n.declarations.some(d=>d.id.name===name));
const controller=findConst(inner,'V94Calendar'), records=findConst(outer.body.body,'calendarSharedRecords');
const state=findConst(inner,'V93_CALENDAR');
const entry=inner.find(n=>n.id?.name==='v94CalendarEditorVisit');
assert(native && binder && controller && records && entry && state);
const method=n=>source.slice(n.start,n.end);
const visitArg=native.params[2].properties.find(p=>p.key.name==='calendarVisit');
assert(visitArg,'Outer binder requires an explicit dependency');
assert(method(native).includes('calendarVisit(frame, editor, calendarEditorVisits.get(frame.device))'));
assert(method(native).includes("frame.id === frameId('day') && !calendarVisit"));
assert(method(binder).includes("calendarVisit:typeof v94CalendarEditorVisit==='function'?v94CalendarEditorVisit:null"));
const isFunction=n=>['FunctionDeclaration','FunctionExpression','ArrowFunctionExpression'].includes(n.type);
function walk(n,fn,descend=()=>true) {
  if(!n||typeof n!=='object'||!n.type)return;
  fn(n);if(!descend(n))return;
  for(const v of Object.values(n)){
    if(Array.isArray(v))v.forEach(k=>walk(k,fn,descend));else if(v?.type)walk(v,fn,descend);
  }
}
// No reference to any refinement API from other outer functions can be
// satisfied by the declarations local to start(bundle).
const owed=new Set(['applyV94Shell','applyV94Inputs','applyV94Calendar','applyV94Layout','v94CalendarEditorVisit','v94TutorText','V94Calendar','V93_CALENDAR','v93CalendarRecords']);
for(const def of inner){
  const declared=def.type==='VariableDeclaration'?def.declarations.map(d=>d.id?.name):[def.id?.name];
  for(const name of declared)if(name && /v94/i.test(name))owed.add(name);
}
const outside=[];
walk(outer.body,n=>{if(n.type==='Identifier'&&owed.has(n.name))outside.push({id:n.name,line:n.loc.start.line});},n=>n!==start);
assert.deepEqual(outside,[]);
const tutorText=inner.find(n=>n.type==='FunctionDeclaration'&&n.id?.name==='v94TutorText');
assert(tutorText,'The authoring helper must be accessible to the original form binder in start(bundle)');
const tutorSaveUses=[];
walk(findConst(inner,'V93Forms'),n=>{
  if(n.type==='CallExpression' && n.callee.name==='v94TutorText')tutorSaveUses.push(n.loc.start.line);
});
assert.equal(tutorSaveUses.length,1,'The original Tutor save path must use the accessible authoring helper');
const mountNames=new Set(['bindCalendarFrame','bindFrame','installDesign','install','open','openTarget','routeLocation']);
const early=[], awaited=[];
for(const statement of inner){
  if(statement.start>=controller.start)break;
  walk(statement,n=>{
    if(n.type==='CallExpression' && mountNames.has(n.callee.name))early.push({name:n.callee.name,line:n.loc.start.line});
    if(n.type==='AwaitExpression')awaited.push(n.loc.start.line);
  },n=>!isFunction(n));
}
assert.deepEqual(early,[]);assert.deepEqual(awaited,[]);
const promiseStart=outer.body.body.find(n=>n.type==='ExpressionStatement' && method(n).includes('.then(start)'));
assert(promiseStart && promiseStart.start<records.start);
const launch=inner.at(-1);
assert(launch.type==='IfStatement' && method(launch).includes('routeLocation()') && launch.start>controller.end);
const finalHooks=inner.find(n=>n.id?.name==='install');
assert(finalHooks);
const hooks=[...method(finalHooks).matchAll(/applyV94(?:Shell|Inputs|Calendar|Layout)\(doc,frame,v92Options\)/g)].map(m=>m[0]);
assert.equal(hooks.length,4);
const report={deckSha256:release.sha256,nativeBinderDefinitionLine:native.loc.start.line,sharedRecordInitializationLine:records.loc.start.line,
 startupPromiseLine:promiseStart.loc.start.line,startDefinitionLine:start.loc.start.line,innerRouteBinderLine:binder.loc.start.line,controllerInitializationLine:controller.loc.start.line,
 editorCallbackDefinitionLine:entry.loc.start.line,entryRouteDispatchLine:launch.loc.start.line,explicitNativeBridge:true,
 tutorTextDefinitionLine:tutorText.loc.start.line,tutorSaveCallLines:tutorSaveUses,
 invalidOuterReferences:outside,earlyDirectMountCalls:early,preControllerStartupAwaits:awaited,installedHooks:hooks,
 method:'Parsed final standalone JavaScript into an AST. Checked lexical ownership, native callback injection, synchronous start initialization order and release hook calls. Behavior is exercised separately in the closure-isolated interaction suite.'};
fs.writeFileSync(path.join(__dirname,'calendar-runtime-scope.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
