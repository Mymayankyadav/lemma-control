/* Event and focus propagation for structural tests. Browser default actions and
   geometry are validated only by the Playwright runner. */
class StructuralEvent{
 constructor(type,options={}){this.type=type;this.bubbles=options.bubbles??true;this.cancelable=options.cancelable??true;this.defaultPrevented=false;Object.assign(this,options);}
 preventDefault(){if(this.cancelable)this.defaultPrevented=true;}
 stopPropagation(){this.stopped=true;}
 stopImmediatePropagation(){this.immediate=true;this.stopped=true;}
}
function bindEvents(Base,Element,Document){
 Base.prototype.addEventListener=function(type,callback,options={}){
   const listeners=(this._registered||={})[type]||=[]; const capture=typeof options==='boolean'?options:!!options.capture;
   if(!listeners.some(l=>l.callback===callback&&l.capture===capture))listeners.push({callback,capture,once:!!options.once});
 };
 Base.prototype.removeEventListener=function(type,callback,options={}){
   const listeners=this._registered?.[type];if(!listeners)return;
   const capture=typeof options==='boolean'?options:!!options.capture;
   this._registered[type]=listeners.filter(l=>l.callback!==callback||l.capture!==capture);
 };
 Base.prototype.dispatchEvent=function(e){
   if(typeof e==='string')e=new StructuralEvent(e);
   const chain=[];for(let n=this;n;n=n.parentNode)chain.push(n);e.target=this;e.composedPath=()=>[...chain];
   const fire=(n,capture)=>{e.currentTarget=n;for(const l of [...(n._registered?.[e.type]||[])]){if(l.capture!==capture)continue;
      if(l.once)n.removeEventListener(e.type,l.callback,l.capture);
      if(typeof l.callback==='function')l.callback.call(n,e);else l.callback.handleEvent(e);
      if(e.immediate)break;
   }};
   for(const n of [...chain].reverse()){fire(n,true);if(e.stopped)break;}
   if(!e.stopped)for(const n of chain){fire(n,false);if(!e.bubbles||e.stopped)break;}
   e.currentTarget=null;return !e.defaultPrevented;
 };
 Element.prototype.click=function(){if(!this.disabled)this.dispatchEvent(new StructuralEvent('click'));};
 Element.prototype.focus=function(){const doc=this.ownerDocument,old=doc.activeElement;if(old===this)return;doc.activeElement=this;old?.dispatchEvent(new StructuralEvent('focusout',{relatedTarget:this}));this.dispatchEvent(new StructuralEvent('focusin',{relatedTarget:old}));};
 Element.prototype.blur=function(){if(this.ownerDocument.activeElement===this)this.ownerDocument.body.focus();};
}
module.exports={bindEvents,StructuralEvent};
