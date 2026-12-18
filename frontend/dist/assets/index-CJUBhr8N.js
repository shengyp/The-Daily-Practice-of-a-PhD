true              &&(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
}());

/**
* vue v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var e,t;let n,l,r,i,o,s,a,f,d,p;function h$1(e){let t=Object.create(null);for(let n of e.split(","))t[n]=1;return e=>e in t}let g$1={},v$1=[],m=()=>{},_$1=()=>false,y$1=e=>111===e.charCodeAt(0)&&110===e.charCodeAt(1)&&(e.charCodeAt(2)>122||97>e.charCodeAt(2)),b$1=e=>e.startsWith("onUpdate:"),S$1=Object.assign,C$1=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1);},x$1=Object.prototype.hasOwnProperty,w$1=(e,t)=>x$1.call(e,t),k$1=Array.isArray,T$1=e=>"function"==typeof e,E$1=e=>"string"==typeof e,A$1=e=>"symbol"==typeof e,R$1=e=>null!==e&&"object"==typeof e,O$1=e=>(R$1(e)||T$1(e))&&T$1(e.then)&&T$1(e.catch),N$1=Object.prototype.toString,P$1=e=>E$1(e)&&"NaN"!==e&&"-"!==e[0]&&""+parseInt(e,10)===e,M$1=h$1(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),L$1=e=>{let t=Object.create(null),n=0;return l=>{let r=t[l];return void 0!==r?r:(++n>1e4&&(t=Object.create(null),n=1),t[l]=e(l))}},I$1=/-\w/g,j$1=L$1(e=>e.replace(I$1,e=>e.slice(1).toUpperCase())),F$1=/\B([A-Z])/g,V$1=L$1(e=>e.replace(F$1,"-$1").toLowerCase()),D$1=L$1(e=>e.charAt(0).toUpperCase()+e.slice(1)),U$1=L$1(e=>e?`on${D$1(e)}`:""),B$1=(e,t)=>!Object.is(e,t),$$1=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t);},H$1=(e,t,n,l=false)=>{Object.defineProperty(e,t,{configurable:true,enumerable:false,writable:l,value:n});},W$1=e=>{let t=parseFloat(e);return isNaN(t)?e:t},K$1=e=>{let t=E$1(e)?Number(e):0/0;return isNaN(t)?e:t},z$1=()=>n||(n="u">typeof globalThis?globalThis:"u">typeof self?self:"u">typeof window?window:"u">typeof global?global:{}),q$1=h$1("Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol");function G$1(e){if(k$1(e)){let t={};for(let n=0;n<e.length;n++){let l=e[n],r=E$1(l)?function(e){let t={};return e.replace(Z$1,e=>e.startsWith("/*")?"":e).split(X$1).forEach(e=>{if(e){let n=e.split(J$1);n.length>1&&(t[n[0].trim()]=n[1].trim());}}),t}(l):G$1(l);if(r)for(let e in r)t[e]=r[e];}return t}if(E$1(e)||R$1(e))return e}let X$1=/;(?![^(]*\))/g,J$1=/:([^]+)/,Z$1=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Y$1(e){let t="";if(E$1(e))t=e;else if(k$1(e))for(let n=0;n<e.length;n++){let l=Y$1(e[n]);l&&(t+=l+" ");}else if(R$1(e))for(let n in e)e[n]&&(t+=n+" ");return t.trim()}let ee$1=h$1("itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");function et$1(e,t,n){if(e.length!==t.length)return  false;let l=true;for(let r=0;l&&r<e.length;r++)l=ei(e[r],t[r],n);return l}function en(e,t,n){if(e.size!==t.size)return  false;let l=Array.from(t),r=new Uint8Array(l.length);for(let t of e){let e=-1;for(let i=0;i<l.length;i++)if(!r[i]&&ei(t,l[i],n)){e=i;break}if(e<0)return  false;r[e]=1;}return  true}function el(e,t,n){let l,r,i,o,s="[object Map]"===(l=e,N$1.call(l)),a="[object Map]"===(r=t,N$1.call(r));if(s||a)return !!s&&!!a&&en(e,t,n);s="[object Set]"===(i=e,N$1.call(i));if(a="[object Set]"===(o=t,N$1.call(o)),s||a)return !!s&&!!a&&en(e,t,n);if(Object.keys(e).length!==Object.keys(t).length)return  false;for(let l in e){let r=w$1(e,l),i=w$1(t,l);if(r&&!i||!r&&i||!ei(e[l],t[l],n))return  false}return es(e)===es(t)}function er(e,t,n,l){n||(n=[new Map,new Map]);let[r,i]=n;if(r.has(e)||i.has(t))return r.get(e)===t&&i.get(t)===e;r.set(e,t),i.set(t,e);let o=l(e,t,n);return r.delete(e),i.delete(t),o}function ei(e,t,n){let l,r;if(e===t)return  true;let i="[object Date]"===(l=e,N$1.call(l)),o="[object Date]"===(r=t,N$1.call(r));return i||o?!!i&&!!o&&e.getTime()===t.getTime():(i=A$1(e),o=A$1(t),i||o)?e===t:(i=k$1(e),o=k$1(t),i||o)?!!i&&!!o&&er(e,t,n,et$1):(i=R$1(e),o=R$1(t),i||o)?!!i&&!!o&&er(e,t,n,el):String(e)===String(t)}function eo(e,t){return e.findIndex(e=>ei(e,t))}function es(e){let t;return null===Object.getPrototypeOf(e)&&null==e[Symbol.toPrimitive]&&"function"!=typeof e.toString&&"function"!=typeof e.valueOf?(t=e,N$1.call(t)):String(e)}let ea=e=>!!(e&&true===e.__v_isRef),eu=e=>E$1(e)?e:null==e?"":k$1(e)||R$1(e)&&(e.toString===N$1||!T$1(e.toString))?ea(e)?eu(e.value):JSON.stringify(e,ec,2):String(e),ec=(e,t)=>{let n;if(ea(t))return ec(e,t.value);if("[object Map]"===(n=t,N$1.call(n)))return {[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],l)=>(e[ef(t,l)+" =>"]=n,e),{})};{let e;if("[object Set]"===(e=t,N$1.call(e)))return {[`Set(${t.size})`]:[...t.values()].map(e=>ef(e))};else {if(A$1(t))return ef(t);let e;if(R$1(t)&&!k$1(t)&&"[object Object]"!==(e=t,N$1.call(e)))return String(t)}}return t},ef=(e,t="")=>{var n;return A$1(e)?`Symbol(${null!=(n=e.description)?n:t})`:e};class ed{constructor(e=false){this.detached=e,this._active=true,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=false,this._warnOnRun=true,this.__v_skip=true,!e&&l&&(l.active?(this.parent=l,this.index=(l.scopes||(l.scopes=[])).push(this)-1):(this._active=false,this._warnOnRun=false));}get active(){return this._active}pause(){if(this._active){let e,t;if(this._isPaused=true,this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause();}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause();}}resume(){if(this._active&&this._isPaused){let e,t;if(this._isPaused=false,this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume();}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume();}}run(e){if(this._active){let t=l;try{return l=this,e()}finally{l=t;}}}on(){1==++this._on&&(this.prevScope=l,l=this);}off(){if(this._on>0&&0==--this._on){if(l===this)l=this.prevScope;else {let e=l;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope;}}this.prevScope=void 0;}}stop(e){if(this._active){let t,n;for(this._active=false,t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(true);this.scopes.length=0;}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index);}this.parent=void 0;}}}function eh(){return l}function eg(e,t=false){l&&(l.active?l.cleanups.push(e):e());}let ev=new WeakSet;class em{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,l&&(l.active?l.effects.push(this):this.flags&=-2);}pause(){this.flags|=64;}resume(){64&this.flags&&(this.flags&=-65,ev.has(this)&&(ev.delete(this),this.trigger()));}notify(){(!(2&this.flags)||32&this.flags)&&(8&this.flags||ey(this));}run(){if(!(1&this.flags))return this.fn();this.flags|=2,eP(this),eS(this);let e=r,t=eA;r=this,eA=true;try{return this.fn()}finally{eC(this),r=e,eA=t,this.flags&=-3;}}stop(){if(1&this.flags){for(let e=this.deps;e;e=e.nextDep)ek(e);this.deps=this.depsTail=void 0,eP(this),this.onStop&&this.onStop(),this.flags&=-2;}}trigger(){64&this.flags?ev.add(this):this.scheduler?this.scheduler():this.runIfDirty();}runIfDirty(){ex(this)&&this.run();}get dirty(){return ex(this)}}let e_=0;function ey(e,t=false){if(e.flags|=8,t){e.next=o,o=e;return}e.next=i,i=e;}function eb(){let e;if(!(--e_>0)){if(o){let e=o;for(o=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t;}}for(;i;){let t=i;for(i=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,1&t.flags)try{t.trigger();}catch(t){e||(e=t);}t=n;}}if(e)throw e}}function eS(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t;}function eC(e){let t,n=e.depsTail,l=n;for(;l;){let e=l.prevDep;-1===l.version?(l===n&&(n=e),ek(l),function(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0);}(l)):t=l,l.dep.activeLink=l.prevActiveLink,l.prevActiveLink=void 0,l=e;}e.deps=t,e.depsTail=n;}function ex(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(ew(t.dep.computed)||t.dep.version!==t.version))return  true;return !!e._dirty}function ew(e){if(4&e.flags&&!(16&e.flags)||(e.flags&=-17,e.globalVersion===eM)||(e.globalVersion=eM,!e.isSSR&&128&e.flags&&(!e.deps&&!e._dirty||!ex(e))))return;e.flags|=2;let t=e.dep,n=r,l=eA;r=e,eA=true;try{eS(e);let n=e.fn(e._value);(0===t.version||B$1(n,e._value))&&(e.flags|=128,e._value=n,t.version++);}catch(e){throw t.version++,e}finally{r=n,eA=l,eC(e),e.flags&=-3;}}function ek(e,t=false){let{dep:n,prevSub:l,nextSub:r}=e;if(l&&(l.nextSub=r,e.prevSub=void 0),r&&(r.prevSub=l,e.nextSub=void 0),n.subs===e&&(n.subs=l,!l&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)ek(e,true);}t||--n.sc||!n.map||n.map.delete(n.key);}let eA=true,eR=[];function eO(){eR.push(eA),eA=false;}function eN(){let e=eR.pop();eA=void 0===e||e;}function eP(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=r;r=void 0;try{t();}finally{r=e;}}}let eM=0;class eL{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0;}}class eI{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=true;}track(e){if(!r||!eA||r===this.computed)return;let t=this.activeLink;if(void 0===t||t.sub!==r)t=this.activeLink=new eL(r,this),r.deps?(t.prevDep=r.depsTail,r.depsTail.nextDep=t,r.depsTail=t):r.deps=r.depsTail=t,function e(t){if(t.dep.sc++,4&t.sub.flags){let n=t.dep.computed;if(n&&!t.dep.subs){n.flags|=20;for(let t=n.deps;t;t=t.nextDep)e(t);}let l=t.dep.subs;l!==t&&(t.prevSub=l,l&&(l.nextSub=t)),t.dep.subs=t;}}(t);else if(-1===t.version&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=r.depsTail,t.nextDep=void 0,r.depsTail.nextDep=t,r.depsTail=t,r.deps===t&&(r.deps=e);}return t}trigger(e){this.version++,eM++,this.notify(e);}notify(e){e_++;try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify();}finally{eb();}}}let ej=new WeakMap,eF=Symbol(""),eV=Symbol(""),eD=Symbol("");function eU(e,t,n){if(eA&&r){let t=ej.get(e);t||ej.set(e,t=new Map);let l=t.get(n);l||(t.set(n,l=new eI),l.map=t,l.key=n),l.track();}}function eB(e,t,n,l,r,i){let o=ej.get(e);if(!o)return void eM++;let s=e=>{e&&e.trigger();};if(e_++,"clear"===t)o.forEach(s);else {let r=k$1(e),i=r&&P$1(n);if(r&&"length"===n){let e=Number(l);o.forEach((t,n)=>{("length"===n||n===eD||!A$1(n)&&n>=e)&&s(t);});}else switch((void 0!==n||o.has(void 0))&&s(o.get(n)),i&&s(o.get(eD)),t){case "add":if(r)i&&s(o.get("length"));else {let t;s(o.get(eF));"[object Map]"===(t=e,N$1.call(t))&&s(o.get(eV));}break;case "delete":if(!r){let t;s(o.get(eF));"[object Map]"===(t=e,N$1.call(t))&&s(o.get(eV));}break;case "set":let a;"[object Map]"===(a=e,N$1.call(a))&&s(o.get(eF));}}eb();}function e$(e){let t=tb(e);return t===e||(eU(t,"iterate",eD),t_(e))?t:tm(e)?tv(e)?t.map(e=>tx(tC(e))):t.map(tx):t.map(tC)}function eH(e){return eU(e=tb(e),"iterate",eD),e}let eW=e=>tx(tC(e));function eK(e){return tm(e)?tv(e)?eW:tx:tC}let ez={__proto__:null,[Symbol.iterator](){return eq(this,Symbol.iterator,eK(this))},concat(...e){return e$(this).concat(...e.map(e=>k$1(e)?e$(e):e))},entries(){let e=eK(this);return eq(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return eJ(this,"every",e,t,void 0,arguments)},filter(e,t){return eJ(this,"filter",e,t,e=>e.map(eK(this)),arguments)},find(e,t){return eJ(this,"find",e,t,e=>eK(this)(e),arguments)},findIndex(e,t){return eJ(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return eJ(this,"findLast",e,t,e=>eK(this)(e),arguments)},findLastIndex(e,t){return eJ(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return eJ(this,"forEach",e,t,void 0,arguments)},includes(...e){return eY(this,"includes",e)},indexOf(...e){return eY(this,"indexOf",e)},join(e){return e$(this).join(e)},lastIndexOf(...e){return eY(this,"lastIndexOf",e)},map(e,t){return eJ(this,"map",e,t,void 0,arguments)},pop(){return eQ(this,"pop")},push(...e){return eQ(this,"push",e)},reduce(e,...t){return eZ(this,"reduce",e,t)},reduceRight(e,...t){return eZ(this,"reduceRight",e,t)},shift(){return eQ(this,"shift")},some(e,t){return eJ(this,"some",e,t,void 0,arguments)},splice(...e){return eQ(this,"splice",e)},toReversed(){return e$(this).toReversed()},toSorted(e){return e$(this).toSorted(e)},toSpliced(...e){return e$(this).toSpliced(...e)},unshift(...e){return eQ(this,"unshift",e)},values(){return eq(this,"values",eK(this))}};function eq(e,t,n){let l=eH(e),r=l[t],i=r.call(l);if(l!==e&&!t_(e)){if("Array Iterator"===i[Symbol.toStringTag]){let e=Object.create(Object.getPrototypeOf(i));return e.next=()=>eG(i.next(),n),r!==eX[t]&&Object.defineProperties(e,{return:{get(){let e=i.return;return "function"==typeof e?e.bind(i):e}},throw:{get(){let e=i.throw;return "function"==typeof e?e.bind(i):e}}}),e}i._next=i.next,i.next=()=>eG(i._next(),n);}return i}function eG(e,t){return e.done||(e.value=t(e.value)),e}let eX=Array.prototype;function eJ(e,t,n,l,r,i){let o=eH(e),s=o!==e&&!t_(e),a=o[t];if(a!==eX[t]){let t=a.apply(e,i);return s?tC(t):t}let u=n;if(o!==e)if(s){let t=eK(e);u=function(l,r){return n.call(this,t(l),r,e)};}else n.length>2&&(u=function(t,l){return n.call(this,t,l,e)});let c=a.call(o,u,l);return s&&r?r(c):c}function eZ(e,t,n,l){let r=eH(e),i=r!==e&&!t_(e),o=n,s=false;if(r!==e)if(i){let t=eK(e);s=0===l.length,o=function(l,r,i){return s&&(s=false,l=t(l)),n.call(this,l,t(r),i,e)};}else n.length>3&&(o=function(t,l,r){return n.call(this,t,l,r,e)});let a=r[t](o,...l);return s?eK(e)(a):a}function eY(e,t,n){let l=tb(e);eU(l,"iterate",eD);let r=l[t](...n);return (-1===r||false===r)&&ty(n[0])?(n[0]=tb(n[0]),l[t](...n)):r}function eQ(e,t,n=[]){eO(),e_++;let l=tb(e)[t].apply(e,n);return eb(),eN(),l}let e0=h$1("__proto__,__v_isRef,__isVue"),e1=new Set((((Object.getOwnPropertyNames(Symbol)).filter(e=>"arguments"!==e&&"caller"!==e)).map(e=>Symbol[e])).filter(A$1));function e2(e){A$1(e)||(e=String(e));let t=tb(this);return eU(t,"has",e),t.hasOwnProperty(e)}class e6{constructor(e=false,t=false){this._isReadonly=e,this._isShallow=t;}get(e,t,n){if("__v_skip"===t)return e.__v_skip;let l=this._isReadonly,r=this._isShallow;if("__v_isReactive"===t)return !l;if("__v_isReadonly"===t)return l;if("__v_isShallow"===t)return r;if("__v_raw"===t)return n===(l?r?tc:tu:r?ta:ts).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let i=k$1(e);if(!l){let e;if(i&&(e=ez[t]))return e;if("hasOwnProperty"===t)return e2}let o=Reflect.get(e,t,tw(e)?e:n);if((A$1(t)?e1.has(t):e0(t))||(l||eU(e,"get",t),r))return o;if(tw(o)){let e=i&&P$1(t)?o:o.value;return l&&R$1(e)?tp(e):e}return R$1(o)?l?tp(o):tf(o):o}}class e8 extends e6{constructor(e=false){super(false,e);}set(e,t,n,l){let r=e[t],i=k$1(e)&&P$1(t);if(!this._isShallow){let e=tm(r);if(t_(n)||tm(n)||(r=tb(r),n=tb(n)),!i&&tw(r)&&!tw(n))if(e)return  true;else return r.value=n,true}let o=i?Number(t)<e.length:w$1(e,t),s=Reflect.set(e,t,n,tw(e)?e:l);return e===tb(l)&&s&&(o?B$1(n,r)&&eB(e,"set",t,n):eB(e,"add",t,n)),s}deleteProperty(e,t){let n=w$1(e,t);e[t];let l=Reflect.deleteProperty(e,t);return l&&n&&eB(e,"delete",t,void 0),l}has(e,t){let n=Reflect.has(e,t);return A$1(t)&&e1.has(t)||eU(e,"has",t),n}ownKeys(e){return eU(e,"iterate",k$1(e)?"length":eF),Reflect.ownKeys(e)}}class e4 extends e6{constructor(e=false){super(true,e);}set(e,t){return  true}deleteProperty(e,t){return  true}}let e3=new e8,e5=new e4,e9=new e8(true);new e4(true);let te$1=e=>e;function tt$1(e){return function(){return "delete"!==e&&("clear"===e?void 0:this)}}function tn(e,t){let n,l=(S$1(n={get(n){let l=this.__v_raw,r=tb(l),i=tb(n);e||(B$1(n,i)&&eU(r,"get",n),eU(r,"get",i));let{has:o}=Reflect.getPrototypeOf(r),s=t?te$1:e?tx:tC;return o.call(r,n)?s(l.get(n)):o.call(r,i)?s(l.get(i)):void(l!==r&&l.get(n))},get size(){let t=this.__v_raw;return e||eU(tb(t),"iterate",eF),t.size},has(t){let n=this.__v_raw,l=tb(n),r=tb(t);return e||(B$1(t,r)&&eU(l,"has",t),eU(l,"has",r)),t===r?n.has(t):n.has(t)||n.has(r)},forEach(n,l){let r=this,i=r.__v_raw,o=tb(i),s=t?te$1:e?tx:tC;return e||eU(o,"iterate",eF),i.forEach((e,t)=>n.call(l,s(e),s(t),r))}},e?{add:tt$1("add"),set:tt$1("set"),delete:tt$1("delete"),clear:tt$1("clear")}:{add(e){let n=tb(this),l=Reflect.getPrototypeOf(n),r=tb(e),i=t||t_(e)||tm(e)?e:r;return l.has.call(n,i)||B$1(e,i)&&l.has.call(n,e)||B$1(r,i)&&l.has.call(n,r)||(n.add(i),eB(n,"add",i,i)),this},set(e,n){t||t_(n)||tm(n)||(n=tb(n));let l=tb(this),{has:r,get:i}=Reflect.getPrototypeOf(l),o=r.call(l,e);o||(e=tb(e),o=r.call(l,e));let s=i.call(l,e);return l.set(e,n),o?B$1(n,s)&&eB(l,"set",e,n):eB(l,"add",e,n),this},delete(e){let t=tb(this),{has:n,get:l}=Reflect.getPrototypeOf(t),r=n.call(t,e);r||(e=tb(e),r=n.call(t,e)),l&&l.call(t,e);let i=t.delete(e);return r&&eB(t,"delete",e,void 0),i},clear(){let e=tb(this),t=0!==e.size,n=e.clear();return t&&eB(e,"clear",void 0,void 0),n}}),["keys","values","entries",Symbol.iterator].forEach(l=>{n[l]=function(...n){let r,i=this.__v_raw,o=tb(i),s="[object Map]"===(r=o,N$1.call(r)),a="entries"===l||l===Symbol.iterator&&s,u=i[l](...n),c=t?te$1:e?tx:tC;return e||eU(o,"iterate","keys"===l&&s?eV:eF),S$1(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:a?[c(e[0]),c(e[1])]:c(e),done:t}}})};}),n);return (n,r,i)=>"__v_isReactive"===r?!e:"__v_isReadonly"===r?e:"__v_isShallow"===r?t:"__v_raw"===r?n:Reflect.get(w$1(l,r)&&r in n?l:n,r,i)}let tl={get:tn(false,false)},tr={get:tn(false,true)},ti={get:tn(true,false)};({get:tn(true,true)});let ts=new WeakMap,ta=new WeakMap,tu=new WeakMap,tc=new WeakMap;function tf(e){return tm(e)?e:tg(e,false,e3,tl,ts)}function td(e){return tg(e,false,e9,tr,ta)}function tp(e){return tg(e,true,e5,ti,tu)}function tg(e,t,n,l,r){let i;if(!R$1(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let o=r.get(e);if(o)return o;let s=function(e){switch(e){case "Object":case "Array":return 1;case "Map":case "Set":case "WeakMap":case "WeakSet":return 2;default:return 0}}((i=e,N$1.call(i)).slice(8,-1));if(0===s)return e;let a=new Proxy(e,2===s?l:n);return r.set(e,a),a}function tv(e){return tm(e)?tv(e.__v_raw):!!(e&&e.__v_isReactive)}function tm(e){return !!(e&&e.__v_isReadonly)}function t_(e){return !!(e&&e.__v_isShallow)}function ty(e){return !!e&&!!e.__v_raw}function tb(e){let t=e&&e.__v_raw;return t?tb(t):e}function tS(e){return !w$1(e,"__v_skip")&&Object.isExtensible(e)&&H$1(e,"__v_skip",true),e}let tC=e=>R$1(e)?tf(e):e,tx=e=>R$1(e)?tp(e):e;function tw(e){return !!e&&true===e.__v_isRef}function tk(e){return tE(e,false)}function tT(e){return tE(e,true)}function tE(e,t){return tw(e)?e:new tA(e,t)}class tA{constructor(e,t){this.dep=new eI,this.__v_isRef=true,this.__v_isShallow=false,this._rawValue=t?e:tb(e),this._value=t?e:tC(e),this.__v_isShallow=t;}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||t_(e)||tm(e);B$1(e=n?e:tb(e),t)&&(this._rawValue=e,this._value=n?e:tC(e),this.dep.trigger());}}function tO(e){return tw(e)?e.value:e}let tP={get:(e,t,n)=>"__v_raw"===t?e:tO(Reflect.get(e,t,n)),set:(e,t,n,l)=>{let r=e[t];return tw(r)&&!tw(n)?(r.value=n,true):Reflect.set(e,t,n,l)}};function tM(e){return tv(e)?e:new Proxy(e,tP)}class tU{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new eI(this),this.__v_isRef=true,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=eM-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n;}notify(){if(this.flags|=16,!(8&this.flags)&&r!==this)return ey(this,true),true}get value(){let e=this.dep.track();return ew(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e);}}let tH={},tW=new WeakMap;function tz(e,t=false,n=d){if(n){let t=tW.get(n);t||tW.set(n,t=[]),t.push(e);}}function tq(e,t=1/0,n){if(t<=0||!R$1(e)||e.__v_skip||((n=n||new Map).get(e)||0)>=t)return e;if(n.set(e,t),t--,tw(e))tq(e.value,t,n);else if(k$1(e))if(!tv(e)||tm(e)||t_(e))for(let l=0;l<e.length;l++)tq(e[l],t,n);else {let l=tb(e);eU(l,"iterate",eD);for(let e=0;e<l.length;e++){let r=l[e];tq(tw(r)?r:tC(r),t,n);}}else {let l,r;if("[object Set]"===(l=e,N$1.call(l))||"[object Map]"===(r=e,N$1.call(r)))e.forEach(e=>{tq(e,t,n);});else {let l;if("[object Object]"===(l=e,N$1.call(l))){for(let l in e)tq(e[l],t,n);let l=tb(e);for(let r of Object.getOwnPropertySymbols(l))Object.prototype.propertyIsEnumerable.call(l,r)&&tq(e[r],t,n);}}}return e}function tJ(e,t,n,l){try{return l?e(...l):e()}catch(e){tY(e,t,n);}}function tZ(e,t,n,l){if(T$1(e)){let r=tJ(e,t,n,l);return r&&O$1(r)&&r.catch(e=>{tY(e,t,n,void 0,true);}),r}if(k$1(e)){let r=[];for(let i=0;i<e.length;i++)r.push(tZ(e[i],t,n,l));return r}}function tY(e,t,n,l=true,r=false){t?t.vnode:null;let {errorHandler:o,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||g$1;if(t){let l=t.parent,i=t.proxy,s=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){let t=l.ec;if(t&&!l.isUnmounted&&(!r||l.scope.active)){for(let n=0;n<t.length;n++)if(false===t[n](e,i,s))return}l=l.parent;}if(o){eO(),tJ(o,null,10,[e,i,s]),eN();return}}!function(e,t=true,n=false){if(n)throw e;console.error(e);}(e,l,s);}let tQ=[],t0=-1,t1=[],t2=null,t6=0,t8=Promise.resolve(),t4=null;function t3(e){let t=t4||t8;return e?t.then(this?e.bind(this):e):t}function t5(e){if(!(1&e.flags)){let t=nl(e),n=tQ[tQ.length-1];!n||!(2&e.flags)&&t>=nl(n)?tQ.push(e):tQ.splice(function(e){let t=t0+1,n=tQ.length;for(;t<n;){let l=t+n>>>1,r=tQ[l],i=nl(r);i<e||i===e&&2&r.flags?t=l+1:n=l;}return t}(t),0,e),e.flags|=1,t9();}}function t9(){t4||(t4=t8.then(function e(t){try{for(t0=0;t0<tQ.length;t0++){let e=tQ[t0];e&&!(8&e.flags)&&(4&e.flags&&(e.flags&=-2),tJ(e,e.i,e.i?15:14),4&e.flags||(e.flags&=-2));}}finally{for(;t0<tQ.length;t0++){let e=tQ[t0];e&&(e.flags&=-2);}t0=-1,tQ.length=0,nt$1(),t4=null,(tQ.length||t1.length)&&e();}}));}function t7(e){if(k$1(e))for(let t=0;t<e.length;t++)t1.push(e[t]);else t2&&-1===e.id?t2.splice(t6+1,0,e):1&e.flags||(t1.push(e),e.flags|=1);t9();}function ne$1(e,t,n,l=t0+1){for(;l<tQ.length;l++){let n=tQ[l];if(n&&2&n.flags){if(e&&n.id!==e.uid||void 0!==t&&!(n.id>=t))continue;tQ.splice(l,1),l=e?l-1:t0,4&n.flags&&(n.flags&=-2),n(),4&n.flags||(n.flags&=-2);}}}function nt$1(e,t,n=0){if(t1.length){let e=t1,l=0;if(t){e=[];for(let r=0;r<t1.length;r++){let i=t1[r];(void 0!==i.i?!i.i||i.i.uid<n:t.has(i))?t1[l++]=i:e.push(i);}}let r=[...new Set(e)].sort((e,t)=>nl(e)-nl(t));if(t1.length=l,t2){for(let e=0;e<r.length;e++)t2.push(r[e]);return}for(t2=r,t6=0;t6<t2.length;t6++){let e=t2[t6];4&e.flags&&(e.flags&=-2),8&e.flags||e(),e.flags&=-2;}t2=null,t6=0;}}let nn=false,nl=e=>null==e.id?2&e.flags?-1:1/0:e.id,nr=null,ni=null;function no(e){let t=nr;return nr=e,ni=e&&e.type.__scopeId||null,t}function nc(e,t=nr,n){if(!t||e._n)return e;let l=(...n)=>{let r;l._d&&ir(-1);let i=no(t),o=r9.length;try{r=e(...n);}finally{for(let e=r9.length;e>o;e--)it$1();no(i),l._d&&ir(1);}return r};return l._n=true,l._c=true,l._d=true,l}function nf(e,t){if(null===nr)return e;let n=iH(nr),l=e.dirs||(e.dirs=[]);for(let e=0;e<t.length;e++){let[r,i,o,s=g$1]=t[e];r&&(T$1(r)&&(r={mounted:r,updated:r}),r.deep&&tq(i),l.push({dir:r,instance:n,value:i,oldValue:void 0,arg:o,modifiers:s}));}return e}function nd(e,t,n,l){let r=e;if("beforeMount"===l)e._mount=e;else if("beforeUpdate"===l){let n=t&&t._mount;n&&(n._latest=e,e._mount=n);}else if("mounted"===l){let t=e._latest;e._mount=e._latest=void 0,t&&(r=t,t._mount=void 0);}let i=r.dirs,o=t&&t.dirs;for(let s=0;s<i.length;s++){let a=i[s];o?a.oldValue=o[s].value:"mounted"===l&&void 0!==a.oldValue&&(a=S$1({},a,{oldValue:void 0}));let u=a.dir[l];u&&(eO(),tZ(u,n,8,[e.el,a,r,t]),eN());}}function np(e,t){if(iR){let n=iR.provides,l=iR.parent&&iR.parent.provides;l===n&&(n=iR.provides=Object.create(l)),n[e]=t;}}function nh(e,t,n=false){let l=iO();if(l||rd){let r=rd?rd._context.provides:l?null==l.parent||l.ce?l.vnode.appContext&&l.vnode.appContext.provides:l.parent.provides:void 0;if(r&&e in r)return r[e];if(arguments.length>1)return n&&T$1(t)?t.call(l&&l.proxy):t}}let nv=Symbol.for("v-scx"),nm=()=>nh(nv);function nS(e,t,n){return nC(e,t,n)}function nC(e,t,n=g$1){let l,r,{immediate:i,flush:o}=n,s=S$1({},n),a=t&&i||!t&&"post"!==o;if(iL){if("sync"===o){let e=nm();l=e.__watcherHandles||(e.__watcherHandles=[]);}else if(!a){let e=()=>{};return e.stop=m,e.resume=m,e.pause=m,e}}let u=iR;if(u&&eh()!==u.scope)if(u.scope.active){let e=u.scope.run(()=>new ed);e.run(()=>eg(()=>Promise.resolve().then(()=>{u=null,r&&(r.i=null);}))),s.onStop=()=>e.stop();}else u=null;s.call=(e,t,n)=>tZ(e,u,t,n);let c=false;"post"===o?s.scheduler=e=>{e.i=u,rF(e,u&&u.suspense);}:"sync"!==o&&(c=true,s.scheduler=(e,t)=>{t?e():t5(e);}),s.augmentJob=e=>{r=e,t&&(e.flags|=4),c&&(e.flags|=2,u&&(e.id=u.uid,e.i=u));};let f=function(e,t,n=g$1){let l,r,i,o,{immediate:s,deep:a,once:u,scheduler:c,augmentJob:f,call:p,onStop:h}=n,v=e=>a?e:t_(e)||false===a||0===a?tq(e,1):tq(e),_=false,y=false;if(tw(e)?(r=()=>e.value,_=t_(e)):tv(e)?(r=()=>v(e),_=true):k$1(e)?(y=true,_=e.some(e=>tv(e)||t_(e)),r=()=>e.map(e=>tw(e)?e.value:tv(e)?v(e):T$1(e)?p?p(e,2):e():void 0)):r=T$1(e)?t?p?()=>p(e,2):e:()=>{if(i){eO();try{i();}finally{eN();}}let t=d;d=l;try{return p?p(e,3,[o]):e(o)}finally{d=t;}}:m,t&&a){let e=r,t=true===a?1/0:a;r=()=>tq(e(),y?t+1:t);}let b=eh(),S=()=>{l.stop(),b&&b.active&&C$1(b.effects,l);},x=false;if(u&&t){let e=t;t=(...t)=>{x=true;try{return e(...t)}finally{S();}};}let w=y?Array(e.length).fill(tH):tH,E=e=>{if(!x&&1&l.flags&&(l.dirty||e))if(t){let n=l.run();if(e||a||_||(y?n.some((e,t)=>B$1(e,w[t])):B$1(n,w))){let e=d;eO();try{i&&i(),d=l;let e=[n,w===tH?void 0:y&&w[0]===tH?[]:w,o];w=n,p?p(t,3,e):t(...e);}finally{d=e,eN();}}}else l.run();};return f&&f(E),(l=new em(r)).scheduler=c?()=>c(E,false):E,o=e=>tz(e,false,l),i=l.onStop=()=>{let e=tW.get(l);if(e){if(p)p(e,4);else for(let t of e)t();tW.delete(l);}},h&&(l.onStop=()=>{i(),h();}),t?s?E(true):w=l.run():c?c(E.bind(null,true),true):l.run(),S.pause=l.pause.bind(l),S.resume=l.resume.bind(l),S.stop=S,S}(e,t,s);return iL&&(l?l.push(f):a&&f()),f}function nx(e,t,n){let l,r=this.proxy,i=E$1(e)?e.includes(".")?nw(r,e):()=>r[e]:e.bind(r,r);T$1(t)?l=t:(l=t.handler,n=t);let o=iN(this),s=nC(i,l.bind(r),n);return o(),s}function nw(e,t){let n=t.split(".");return ()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}let nk=new WeakMap,nT=Symbol("_vte"),nE=e=>e&&(e.disabled||""===e.disabled),nA=e=>"u">typeof SVGElement&&e instanceof SVGElement,nR=e=>"function"==typeof MathMLElement&&e instanceof MathMLElement,nO=(e,t)=>{let n=e&&e.to;return E$1(n)?t?t(n):null:n};function nN(e,t,n,{o:{insert:l},m:r},i=2){0===i&&(e.targetStart&&l(e.targetStart,t,n),l(e.targetAnchor,t,n),n=e.targetAnchor);let{el:o,anchor:s,shapeFlag:a,children:u,props:c}=e,f=2===i;if(f&&l(o,t,n),!nk.has(e)&&(!f||nE(c))&&16&a)for(let e=0;e<u.length;e++)r(u[e],t,n,2);f&&l(s,t,n);}let nP={name:"Teleport",__isTeleport:true,process(e,t,n,l,r,i,o,s,a,u){let{mc:c,pc:f,pbc:d,o:{insert:p,querySelector:h,createText:g,parentNode:v}}=u,m=nE(t.props),{dynamicChildren:_}=t,y=(e,t,n)=>{16&e.shapeFlag&&c(e.children,t,n,r,i,o,s,a);},b=(e=t)=>{let n=nE(e.props),l=e.target=nO(e.props,h),i=nL(l,e,g,p);l&&("svg"!==o&&nA(l)?o="svg":"mathml"!==o&&nR(l)&&(o="mathml"),r&&r.isCE&&(r.ce._teleportTargets||(r.ce._teleportTargets=new Set)).add(l),n||(y(e,l,i),nM(e,false)));},S=e=>{let t=()=>{if(nk.get(e)===t){if(nk.delete(e),nE(e.props)){let t=v(e.el)||n;y(e,t,e.anchor),nM(e,true);}b(e);}};nk.set(e,t),rF(t,i);};if(null==e){let e,r=t.el=g(""),o=t.anchor=g("");if(p(r,n,l),p(o,n,l),(e=t.props)&&(e.defer||""===e.defer)||i&&i.pendingBranch)return void S(t);m&&(y(t,n,o),nM(t,true)),b();}else {t.el=e.el;let l=t.anchor=e.anchor,c=nk.get(e);if(c){c.flags|=8,nk.delete(e),S(t);return}t.targetStart=e.targetStart;let p=t.target=e.target,g=t.targetAnchor=e.targetAnchor,v=nE(e.props),y=v?n:p,b=v?l:g;if("svg"===o||nA(p)?o="svg":("mathml"===o||nR(p))&&(o="mathml"),_?(d(e.dynamicChildren,_,y,r,i,o,s),rW(e,t,true)):a||f(e,t,y,b,r,i,o,s,false),m)v?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):nN(t,n,l,u,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let e=nO(t.props,h);e&&(t.target=e,nN(t,e,null,u,0));}else v&&nN(t,p,g,u,1);nM(t,m);}},remove(e,t,n,{um:l,o:{remove:r}},i){let{shapeFlag:o,children:s,anchor:a,targetStart:u,targetAnchor:c,target:f,props:d}=e,p=nE(d),h=i||!p,g=nk.get(e);if(g&&(g.flags|=8,nk.delete(e)),f&&(r(u),r(c)),i&&r(a),!g&&(p||f)&&16&o)for(let e=0;e<s.length;e++){let r=s[e];l(r,t,n,h,!!r.dynamicChildren);}},move:nN,hydrate:function(e,t,n,l,r,i,{o:{nextSibling:o,parentNode:s,querySelector:a,insert:u,createText:c}},f){function d(e,n){let l=n;for(;l;){if(l&&8===l.nodeType){if("teleport start anchor"===l.data)t.targetStart=l;else if("teleport anchor"===l.data){t.targetAnchor=l,e._lpa=t.targetAnchor&&o(t.targetAnchor);break}}l=o(l);}}function p(e,t){t.anchor=f(o(e),t,s(e),n,l,r,i);}let h=t.target=nO(t.props,a),g=nE(t.props);if(h){let a=h._lpa||h.firstChild;if(16&t.shapeFlag)if(g)d(h,a),p(e,t),t.targetAnchor||nL(h,t,c,u,s(e)===h?e:null);else {t.anchor=o(e),d(h,a);let s=!!t.targetAnchor;s||nL(h,t,c,u),f(s?a&&o(a):null,t,h,n,l,r,i,t.targetAnchor);}nM(t,g);}else g&&16&t.shapeFlag&&(p(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}};function nM(e,t){let n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor));}function nL(e,t,n,l,r=null){let i=t.targetStart=n(""),o=t.targetAnchor=n("");return i[nT]=o,e&&(l(i,e,r),l(o,e,r)),o}let nI=Symbol("_leaveCb"),nj=Symbol("_enterCb");function nF(){let e={isMounted:false,isLeaving:false,isUnmounting:false,leavingVNodes:new Map};return lx(()=>{e.isMounted=true;}),lT(()=>{e.isUnmounting=true;}),e}let nV=[Function,Array],nD={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:nV,onEnter:nV,onAfterEnter:nV,onEnterCancelled:nV,onBeforeLeave:nV,onLeave:nV,onAfterLeave:nV,onLeaveCancelled:nV,onBeforeAppear:nV,onAppear:nV,onAfterAppear:nV,onAppearCancelled:nV};function nU(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==r3){t=n;break}}return t}let nB={name:"BaseTransition",props:nD,setup(e,{slots:t}){let n=iO(),l=nF();return ()=>{let r=t.default&&nq(t.default(),true),i=r&&r.length?nU(r):n.subTree?ib():void 0;if(!i)return;let o=tb(e),{mode:s}=o;if(l.isLeaving)return nW(i);let a=nK(i);if(!a)return nW(i);let u=nH(a,o,l,n);a.type!==r3&&nz(a,u);let c=n.subTree&&nK(n.subTree);if(c&&c.type!==r3&&!iu(c,a)&&nG(n.subTree)){let e=nH(c,o,l,n);if(nz(c,e),"out-in"===s&&a.type!==r3)return l.isLeaving=true,e.afterLeave=()=>{if(l.isLeaving=false,!(8&n.job.flags))if(2&n.effect.flags){let e=()=>{8&n.job.flags||n.update();};e.i=n,t5(e);}else n.update();delete e.afterLeave,c=void 0;},nW(i);"in-out"===s&&a.type!==r3?e.delayLeave=(t,n,r)=>{n$(l,c)[String(c.key)]=c,t[nI]=()=>{n(),t[nI]=void 0,delete u.delayedLeave,delete e.delayLeave,c=void 0;},u.delayedLeave=()=>{r(),delete u.delayedLeave,delete e.delayLeave,c=void 0;};}:c=void 0;}else c&&(c=void 0);return i}}};function n$(e,t){let{leavingVNodes:n}=e,l=n.get(t.type);return l||(l=Object.create(null),n.set(t.type,l)),l}function nH(e,t,n,l){let{appear:r,mode:i,persisted:o=false,onBeforeEnter:s,onEnter:a,onAfterEnter:u,onEnterCancelled:c,onBeforeLeave:f,onLeave:d,onAfterLeave:p,onLeaveCancelled:h,onBeforeAppear:g,onAppear:v,onAfterAppear:m,onAppearCancelled:_}=t,y=String(e.key),b=n$(n,e),S=(e,t)=>{e&&tZ(e,l,9,t);},C=(e,t)=>{let n=t[1];S(e,t),k$1(e)?e.every(e=>e.length<=1)&&n():e.length<=1&&n();},x={mode:i,persisted:o,beforeEnter(t){let l=s;if(!n.isMounted)if(!r)return;else l=g||s;t[nI]&&t[nI](true);let i=b[y];if(i&&iu(e,i)){let e=i.el[nI];if(!e){let t=nG(i);e=t&&t.el[nI];}e&&e();}S(l,[t]);},enter(e){if(e[nI]){x.delayedLeave&&x.delayedLeave();return}let t=a,l=u,i=c;if(!n.isMounted)if(!r)return;else t=v||a,l=m||u,i=_||c;let o=false;e[nj]=t=>{o||(o=true,t?S(i,[e]):S(l,[e]),x.delayedLeave&&x.delayedLeave(),e[nj]=void 0);};let s=e[nj].bind(null,false);t?C(t,[e,s]):s();},leave(t,l){let r=String(e.key);if(t[nj]&&t[nj](true),n.isUnmounting)return l();S(f,[t]);let i=false;t[nI]=n=>{i||(i=true,l(),n?S(h,[t]):S(p,[t]),t[nI]=void 0,b[r]===e&&delete b[r]);};let o=t[nI].bind(null,false);b[r]=e,d?C(d,[t,o]):o();},clone(e){let r=nH(e,t,n,l);return r.afterLeave=()=>{x.afterLeave&&x.afterLeave();},r.delayLeave=(e,t,n)=>{x.delayLeave?x.delayLeave(e,t,n):n();},r.delayedLeave=()=>{x.delayedLeave&&x.delayedLeave();},r}};return x}function nW(e){if(ld(e))return (e=im(e)).children=null,e}function nK(e){if(!ld(e))return e.type.__isTeleport&&e.children?nU(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(16&t)return n[0];if(32&t&&T$1(n.default))return n.default()}}function nz(e,t){if(6&e.shapeFlag&&e.component){e.transition=t;let n=e.component.subTree;nz(n.type.__isTeleport&&nK(n)||n,t);}else if(128&e.shapeFlag){let n=e.suspense;if(n){let e=n.isHydrating?n.pendingBranch:n.activeBranch;e&&nz(e,t.clone(e));}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback);}else if(e.transition=t,e.type===r8&&k$1(e.children)){let n=ry(e.children,false);n&&nz(n,t);}}function nq(e,t=false,n){let l=[],r=0;for(let i=0;i<e.length;i++){let o=e[i],s=null==n?o.key:String(n)+String(null!=o.key?o.key:i);o.type===r8?(128&o.patchFlag&&r++,l=l.concat(nq(o.children,t,s))):(t||o.type!==r3)&&l.push(null!=s?im(o,{key:s}):o);}if(r>1)for(let e=0;e<l.length;e++)l[e].patchFlag=-2;return l}function nG(e){if(e.component)return nG(e.component.subTree);if(e.type===r8){let t=k$1(e.children)&&ry(e.children,false);return t?nG(t):void 0}if(e.type!==r3)return e}function nX(e,t){return T$1(e)?S$1({name:e.name},t,{setup:e}):e}function nZ(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0];}function nQ(e,t){let n;return !!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}let n0=new WeakMap;function n1(e,t,n,l,r=false){if(k$1(e))return void e.forEach((e,i)=>n1(e,t&&(k$1(t)?t[i]:t),n,l,r));if(lu(l)&&!r){512&l.shapeFlag&&l.type.__asyncResolved&&l.component.subTree.component&&n1(e,t,n,l.component.subTree);return}let i=4&l.shapeFlag?iH(l.component):l.el,o=r?null:i,{i:s,r:a}=e,u=t&&t.r,c=s.refs===g$1?s.refs={}:s.refs,f=s.setupState,d=tb(f),p=f===g$1?_$1:e=>!nQ(c,e)&&w$1(d,e),h=(e,t)=>!(t&&nQ(c,t));if(null!=u&&u!==a&&(n2(t),E$1(u)?(c[u]=null,p(u)&&(f[u]=null)):tw(u)&&(h(u,t.k)&&(u.value=null),t.k&&(c[t.k]=null))),T$1(a))tJ(a,s,12,[o,c]);else {let t=E$1(a),l=tw(a);if(t||l){let s=()=>{if(e.f){let n=t?p(a)?f[a]:c[a]:h()||!e.k?a.value:c[e.k];if(r)k$1(n)&&C$1(n,i);else if(k$1(n))n.includes(i)||n.push(i);else if(t)c[a]=[i],p(a)&&(f[a]=c[a]);else {let t=[i];h(a,e.k)&&(a.value=t),e.k&&(c[e.k]=t);}}else t?(c[a]=o,p(a)&&(f[a]=o)):l&&(h(a,e.k)&&(a.value=o),e.k&&(c[e.k]=o));};if(o){let t=()=>{s(),n0.delete(e);};t.id=-1,n0.set(e,t),rF(t,n);}else n2(e),s();}}}function n2(e){let t=n0.get(e);t&&(t.flags|=8,n0.delete(e));}z$1().requestIdleCallback||(e=>setTimeout(e,1));z$1().cancelIdleCallback||(e=>clearTimeout(e));let lu=e=>!!e.type.__asyncLoader;let ld=e=>e.type.__isKeepAlive;function lg(e,t){lm(e,"a",t);}function lv(e,t){lm(e,"da",t);}function lm(e,t,n=iR){let l=e.__wdc||(e.__wdc=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent;}return e()});if(lb(t,l,n),n){let e=n.parent;for(;e&&e.parent;)ld(e.parent.vnode)&&function(e,t,n,l){let r=lb(t,e,l,true);lb("um",()=>C$1(l[t],r),n).flags=16;}(l,t,n,e),e=e.parent;}}function lb(e,t,n=iR,l=false){if(n){let r=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...l)=>{eO();let r=iN(n),i=tZ(t,n,e,l);return r(),eN(),i});return l?r.unshift(i):r.push(i),i}}let lS=e=>(t,n=iR)=>{iL&&"sp"!==e||lb(e,(...e)=>t(...e),n);},lC=lS("bm"),lx=lS("m"),lw=lS("bu"),lk=lS("u"),lT=lS("bum"),lE=lS("um"),lA=lS("sp"),lR=lS("rtg"),lO=lS("rtc");function lN(e,t=iR){lb("ec",e,t);}let lP="components";function lM(e,t){return lF(lP,e,true,t)||e}let lL=Symbol.for("v-ndc");function lF(e,t,n=true,l=false){let r=nr||iR;if(r){let n=r.type;{let e=iW(n,false);if(e&&(e===t||e===j$1(t)||e===D$1(j$1(t))))return n}let i=lV(r[e]||n[e],t)||lV(r.appContext[e],t);return !i&&l?n:i}}function lV(e,t){return e&&(e[t]||e[j$1(t)]||e[D$1(j$1(t))])}function lD(e,t,n,l){let r,i=n,o=k$1(e);if(o||E$1(e)){let n=o&&tv(e),l=false,s=false;n&&(l=!t_(e),s=tm(e),e=eH(e)),r=Array(e.length);for(let n=0,o=e.length;n<o;n++)r[n]=t(l?s?tx(tC(e[n])):tC(e[n]):e[n],n,void 0,i);}else if("number"==typeof e)if(!Number.isInteger(e)||e<0)r=[];else {r=Array(e);for(let n=0;n<e;n++)r[n]=t(n+1,n,void 0,i);}else if(R$1(e))if(e[Symbol.iterator])r=Array.from(e,(e,n)=>t(e,n,void 0,i));else {let n=Object.keys(e);r=Array(n.length);for(let l=0,o=n.length;l<o;l++){let o=n[l];r[l]=t(e[o],o,l,i);}}else r=[];return r}function lB(e,t,n,l,r,i){let o;if(null==n&&(n={}),nr.ce||nr.parent&&lu(nr.parent)&&nr.parent.ce){let e=n,r=Object.keys(e).length>0;return "default"!==t&&(e.name=t),ie$1(),is(r8,null,[ig("slot",e,l)],r?-2:64)}let s=e[t];s&&s._c&&(s._d=false);let a=r9.length;ie$1();try{let r=s&&l$(s(n)),a=n.key||i||r&&r.key;o=is(r8,{key:(a&&!A$1(a)?a:`_${t}`)+(!r&&l?"_fb":"")},r||(l?l():[]),r&&1===e._?64:-2);}catch(e){for(let e=r9.length;e>a;e--)it$1();throw e}finally{s&&s._c&&(s._d=true);}return o}function l$(e){return e.some(e=>!ia(e)||e.type!==r3&&(e.type!==r8||!!l$(e.children)))?e:null}let lW=e=>e?iM(e)?iH(e):lW(e.parent):null,lK=S$1(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>lW(e.parent),$root:e=>lW(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>rn(e),$forceUpdate:e=>e.f||(e.f=()=>{t5(e.update);}),$nextTick:e=>e.n||(e.n=t3.bind(e.proxy)),$watch:e=>nx.bind(e)}),lz=(e,t)=>e!==g$1&&!e.__isScriptSetup&&w$1(e,t),lq={get({_:e},t){let n,l;if("__v_skip"===t)return  true;let{ctx:r,setupState:i,data:o,props:s,accessCache:a,type:u,appContext:c}=e;if("$"!==t[0]){let e=a[t];if(void 0!==e)switch(e){case 1:return i[t];case 2:return o[t];case 4:return r[t];case 3:return s[t]}else {if(lz(i,t))return a[t]=1,i[t];if(o!==g$1&&w$1(o,t))return a[t]=2,o[t];if(w$1(s,t))return a[t]=3,s[t];if(r!==g$1&&w$1(r,t))return a[t]=4,r[t];re$1&&(a[t]=0);}}let f=lK[t];return f?("$attrs"===t&&eU(e.attrs,"get",""),f(e)):(n=u.__cssModules)&&(n=n[t])?n:r!==g$1&&w$1(r,t)?(a[t]=4,r[t]):w$1(l=c.config.globalProperties,t)?l[t]:void 0},set({_:e},t,n){let{data:l,setupState:r,ctx:i}=e;return lz(r,t)?(r[t]=n,true):l!==g$1&&w$1(l,t)?(l[t]=n,true):!w$1(e.props,t)&&!("$"===t[0]&&t.slice(1)in e)&&(i[t]=n,true)},has({_:{data:e,setupState:t,accessCache:n,ctx:l,appContext:r,props:i,type:o}},s){let a;return !!(n[s]||e!==g$1&&"$"!==s[0]&&w$1(e,s)||lz(t,s)||w$1(i,s)||w$1(l,s)||w$1(lK,s)||w$1(r.config.globalProperties,s)||(a=o.__cssModules)&&a[s])},defineProperty(e,t,n){return null!=n.get?e._.accessCache[t]=0:w$1(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};S$1({},lq,{get(e,t){if(t!==Symbol.unscopables)return lq.get(e,t,e)},has:(e,t)=>"_"!==t[0]&&!q$1(t)});function l4(e){return k$1(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}let re$1=true;function rt$1(e,t,n){tZ(k$1(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n);}function rn(e){let t,n=e.type,{mixins:l,extends:r}=n,{mixins:i,optionsCache:o,config:{optionMergeStrategies:s}}=e.appContext,a=o.get(n);return a?t=a:i.length||l||r?(t={},i.length&&i.forEach(e=>rl(t,e,s,true)),rl(t,n,s)):t=n,R$1(n)&&o.set(n,t),t}function rl(e,t,n,l=false){let{mixins:r,extends:i}=t;for(let o in i&&rl(e,i,n,true),r&&r.forEach(t=>rl(e,t,n,true)),t)if(l&&"expose"===o);else {let l=rr[o]||n&&n[o];e[o]=l?l(e[o],t[o]):t[o];}return e}let rr={data:ri,props:ru,emits:ru,methods:ra,computed:ra,beforeCreate:rs,created:rs,beforeMount:rs,mounted:rs,beforeUpdate:rs,updated:rs,beforeDestroy:rs,beforeUnmount:rs,destroyed:rs,unmounted:rs,activated:rs,deactivated:rs,errorCaptured:rs,serverPrefetch:rs,components:ra,directives:ra,watch:function(e,t){if(!e)return t;if(!t)return e;let n=S$1(Object.create(null),e);for(let l in t)n[l]=rs(e[l],t[l]);return n},provide:ri,inject:function(e,t){return ra(ro(e),ro(t))}};function ri(e,t){return t?e?function(){return S$1(T$1(e)?e.call(this,this):e,T$1(t)?t.call(this,this):t)}:t:e}function ro(e){if(k$1(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function rs(e,t){return e?[...new Set([].concat(e,t))]:t}function ra(e,t){return e?S$1(Object.create(null),e,t):t}function ru(e,t){return e?k$1(e)&&k$1(t)?[...new Set([...e,...t])]:S$1(Object.create(null),l4(e),l4(null!=t?t:{})):t}function rc(){return {app:null,config:{isNativeTag:_$1,performance:false,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let rf=0,rd=null;let rh=(e,t)=>"modelValue"===t||"model-value"===t?e.modelModifiers:e[`${t}Modifiers`]||e[`${j$1(t)}Modifiers`]||e[`${V$1(t)}Modifiers`];function rg(e,t,...n){let l;if(e.isUnmounted)return;let r=e.vnode.props||g$1,i=n,o=t.startsWith("update:"),s=o&&rh(r,t.slice(7));s&&(s.trim&&(i=n.map(e=>E$1(e)?e.trim():e)),s.number&&(i=i.map(W$1)));let a=r[l=U$1(t)]||r[l=U$1(j$1(t))];!a&&o&&(a=r[l=U$1(V$1(t))]),a&&tZ(a,e,6,i);let u=r[l+"Once"];if(u){if(e.emitted){if(e.emitted[l])return}else e.emitted={};e.emitted[l]=true,tZ(u,e,6,i);}}let rv=new WeakMap;function rm(e,t){return !!e&&!!y$1(t)&&(w$1(e,(t="Once"===(t=t.slice(2))?t:t.replace(/Once$/,""))[0].toLowerCase()+t.slice(1))||w$1(e,V$1(t))||w$1(e,t))}function r_(e){let t,n,{type:l,vnode:r,proxy:i,withProxy:o,propsOptions:[s],slots:a,attrs:u,emit:c,render:f,renderCache:d,props:p,data:h,setupState:g,ctx:v,inheritAttrs:m}=e,_=no(e);try{if(4&r.shapeFlag){let e=o||i;t=iS(f.call(e,e,d,p,g,h,v)),n=u;}else t=iS(l.length>1?l(p,{attrs:u,slots:a,emit:c}):l(p,null)),n=l.props?u:rb(u);}catch(n){r9.length=0,tY(n,e,1),t=ig(r3);}let y=t;if(n&&false!==m){let e=Object.keys(n),{shapeFlag:t}=y;e.length&&7&t&&(s&&e.some(b$1)&&(n=rS(n,s)),y=im(y,n,false,true));}return r.dirs&&((y=im(y,null,false,true)).dirs=y.dirs?y.dirs.concat(r.dirs):r.dirs),r.transition&&nz(y.type.__isTeleport&&nK(y)||y,r.transition),t=y,no(_),t}function ry(e,t=true){let n;for(let t=0;t<e.length;t++){let l=e[t];if(!ia(l))return;if(l.type!==r3||"v-if"===l.children)if(n)return;else n=l;}return n}let rb=e=>{let t;for(let n in e)("class"===n||"style"===n||y$1(n))&&((t||(t={}))[n]=e[n]);return t},rS=(e,t)=>{let n={};for(let l in e)b$1(l)&&l.slice(9)in t||(n[l]=e[l]);return n};function rC(e,t,n){let l=Object.keys(t);if(l.length!==Object.keys(e).length)return  true;for(let r=0;r<l.length;r++){let i=l[r];if(!w$1(e,i)||rx(t,e,i)&&!rm(n,i))return  true}return  false}function rx(e,t,n){let l=e[n],r=t[n];return "style"===n&&R$1(l)&&R$1(r)?!ei(l,r):l!==r}function rw({vnode:e,parent:t,suspense:n},l){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=l,e=n),n===e)(e=t.vnode).el=l,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=l);}let rk={},rT=e=>Object.getPrototypeOf(e)===rk;function rE(e,t,n,l){let r,[i,o]=e.propsOptions,s=false;if(t)for(let a in t){let u;if(M$1(a))continue;let c=t[a];i&&w$1(i,u=j$1(a))?o&&o.includes(u)?(r||(r={}))[u]=c:n[u]=c:rm(e.emitsOptions,a)||a in l&&c===l[a]||(l[a]=c,s=true);}if(o){let t=tb(n),l=r||g$1;for(let r=0;r<o.length;r++){let s=o[r];n[s]=rA(i,t,s,l[s],e,!w$1(l,s));}}return s}function rA(e,t,n,l,r,i){let o=e[n];if(null!=o){let e=w$1(o,"default");if(e&&void 0===l){let e=o.default;if(o.type!==Function&&!o.skipFactory&&T$1(e)){let{propsDefaults:i}=r;if(n in i)l=i[n];else {let o=iN(r);l=i[n]=e.call(null,t),o();}}else l=e;r.ce&&r.ce._setProp(n,l);}o[0]&&(i&&!e?l=false:o[1]&&(""===l||l===V$1(n))&&(l=true));}return l}let rR=new WeakMap;function rO(e){return !("$"===e[0]||M$1(e))}let rN=e=>"_"===e||"_ctx"===e||"$stable"===e,rP=e=>k$1(e)?e.map(iS):[iS(e)],rM=(e,t,n)=>{if(t._n)return t;let l=nc((...e)=>rP(t(...e)),n);return l._c=false,l},rL=(e,t,n)=>{let l=e._ctx;for(let n in e){if(rN(n))continue;let r=e[n];if(T$1(r))t[n]=rM(n,r,l);else if(null!=r){let e=rP(r);t[n]=()=>e;}}},rI=(e,t)=>{let n=rP(t);e.slots.default=()=>n;},rj=(e,t,n)=>{for(let l in t)(n||!rN(l))&&(e[l]=t[l]);},rF=r2;function rV(e){return rU(e)}function rU(e,t){var n;let l,r;z$1().__VUE__=true;let{insert:i,remove:o,patchProp:s,createElement:a,createText:u,createComment:c,setText:f,setElementText:d,parentNode:p,nextSibling:h,setScopeId:_=m,insertStaticContent:y}=e,b=(e,t,n,l=null,r=null,i=null,o,s=null,a=!!t.dynamicChildren)=>{if(e===t)return;e&&!iu(e,t)&&(l=et(e),J(e,r,i,true),e=null),-2===t.patchFlag&&(a=false,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===v$1&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=true);let{type:u,ref:c,shapeFlag:f}=t;switch(u){case r4:C(e,t,n,l);break;case r3:x(e,t,n,l);break;case r5:null==e&&k(t,n,l,o);break;case r8:F(e,t,n,l,r,i,o,s,a);break;default:1&f?E(e,t,n,l,r,i,o,s,a):6&f?D(e,t,n,l,r,i,o,s,a):64&f?u.process(e,t,n,l,r,i,o,s,a,el):128&f&&u.process(e,t,n,l,r,i,o,s,a,el);}null!=c&&r?n1(c,e&&e.ref,i,t||e,!t):null==c&&e&&null!=e.ref&&n1(e.ref,null,i,e,true);},C=(e,t,n,l)=>{if(null==e)i(t.el=u(t.children),n,l);else {let n=t.el=e.el;t.children!==e.children&&f(n,t.children);}},x=(e,t,n,l)=>{null==e?i(t.el=c(t.children||""),n,l):t.el=e.el;},k=(e,t,n,l)=>{[e.el,e.anchor]=y(e.children,t,n,l,e.el,e.anchor);},E=(e,t,n,l,r,i,o,s,a)=>{if("svg"===t.type?o="svg":"math"===t.type&&(o="mathml"),null==e)A(t,n,l,r,i,o,s,a);else {let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),P(e,t,r,i,o,s,a);}finally{n&&n._endPatch();}}},A=(e,t,n,l,r,o,u,c)=>{let f,p,{props:h,shapeFlag:g,transition:v,dirs:m}=e;if(f=e.el=a(e.type,o,h&&h.is,h),8&g?d(f,e.children):16&g&&N(e.children,f,null,l,r,rB(e,o),u,c),m&&nd(e,null,l,"created"),O(f,e,e.scopeId,u,l),h){for(let e in h)"value"===e||M$1(e)||s(f,e,null,h[e],o,l);"value"in h&&s(f,"value",null,h.value,o),(p=h.onVnodeBeforeMount)&&ik(p,l,e);}m&&nd(e,null,l,"beforeMount");let _=rH(r,v);_?v.beforeEnter(f):v&&!v.persisted&&(f[rX]=true),i(f,t,n),((p=h&&h.onVnodeMounted)||_||m)&&rF(()=>{p&&ik(p,l,e),_&&v.enter(f),m&&nd(e,null,l,"mounted");},r);},O=(e,t,n,l,r)=>{if(n&&_(e,n),l)for(let t=0;t<l.length;t++)_(e,l[t]);if(r){let n=r.subTree;if(t===n||rq(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=r.vnode;O(e,t,t.scopeId,t.slotScopeIds,r.parent);}}},N=(e,t,n,l,r,i,o,s,a=0)=>{for(let u=a;u<e.length;u++)b(null,e[u]=s?iC(e[u]):iS(e[u]),t,n,l,r,i,o,s);},P=(e,t,n,l,r,i,o)=>{let a,u=t.el=e.el,{patchFlag:c,dynamicChildren:f,dirs:p}=t;c|=16&e.patchFlag;let h=e.props||g$1,v=t.props||g$1;if(n&&r$(n,false),(a=v.onVnodeBeforeUpdate)&&ik(a,n,t,e),p&&nd(t,e,n,"beforeUpdate"),n&&r$(n,true),f&&(!e.dynamicChildren||e.dynamicChildren.length!==f.length)&&(c=0,o=false,f=null),(h.innerHTML&&null==v.innerHTML||h.textContent&&null==v.textContent)&&d(u,""),f?L(e.dynamicChildren,f,u,n,l,rB(t,r),i):o||K(e,t,u,null,n,l,rB(t,r),i,false),c>0){if(16&c)I(u,h,v,n,r);else if(2&c&&h.class!==v.class&&s(u,"class",null,v.class,r),4&c&&s(u,"style",h.style,v.style,r),8&c){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let l=e[t],i=h[l],o=v[l];(o!==i||"value"===l)&&s(u,l,i,o,r,n);}}1&c&&e.children!==t.children&&d(u,t.children);}else o||null!=f||I(u,h,v,n,r);((a=v.onVnodeUpdated)||p)&&rF(()=>{a&&ik(a,n,t,e),p&&nd(t,e,n,"updated");},l);},L=(e,t,n,l,r,i,o)=>{for(let s=0;s<t.length;s++){let a=e[s],u=t[s],c=a.el||rz(a),f=c&&(a.type===r8||!iu(a,u)||198&a.shapeFlag)?p(c):n;b(a,u,f,null,l,r,i,o,true);}},I=(e,t,n,l,r)=>{if(t!==n){if(t!==g$1)for(let i in t)M$1(i)||i in n||s(e,i,t[i],null,r,l);for(let i in n){if(M$1(i))continue;let o=n[i],a=t[i];o!==a&&"value"!==i&&s(e,i,a,o,r,l);}"value"in n&&s(e,"value",t.value,n.value,r);}},F=(e,t,n,l,r,o,s,a,c)=>{let f=t.el=e?e.el:u(""),d=t.anchor=e?e.anchor:u(""),{patchFlag:p,dynamicChildren:h,slotScopeIds:g}=t;g&&(a=a?a.concat(g):g),null==e?(i(f,n,l),i(d,n,l),N(t.children||[],n,d,r,o,s,a,c)):p>0&&64&p&&h&&e.dynamicChildren&&e.dynamicChildren.length===h.length?(L(e.dynamicChildren,h,n,r,o,s,a),(null!=t.key||r&&t===r.subTree)&&rW(e,t,true)):K(e,t,n,d,r,o,s,a,c);},D=(e,t,n,l,r,i,o,s,a)=>{t.slotScopeIds=s,null==e?512&t.shapeFlag?r.ctx.activate(t,n,l,o,a):U(t,n,l,r,i,o,a):B(e,t,a);},U=(e,t,n,l,r,i,o)=>{let s=e.component=iA(e,l,r);if(ld(e)&&(s.ctx.renderer=el),iI(s,false,o),s.asyncDep){if(r&&r.registerDep(s,H,o,i),!e.el){let l=s.subTree=ig(r3);x(null,l,t,n),e.placeholder=l.el;}}else H(s,e,t,n,r,i,o);},B=(e,t,n)=>{let l=t.component=e.component;if(function(e,t,n){let{props:l,children:r,component:i}=e,{props:o,children:s,patchFlag:a}=t,u=i.emitsOptions;if(t.dirs||t.transition)return  true;if(!n||!(a>=0))return (!!r||!!s)&&(!s||!s.$stable)||l!==o&&(l?!o||rC(l,o,u):!!o);if(1024&a)return  true;if(16&a)return l?rC(l,o,u):!!o;if(8&a){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(rx(o,l,n)&&!rm(u,n))return  true}}return  false}(e,t,n))if(l.asyncDep&&!l.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,W(l,t,n);return}else l.next=t,l.update();else t.el=e.el,t.placeholder=e.placeholder,l.vnode=t;},H=(e,t,n,l,i,o,s)=>{e.scope.on();let a=e.effect=new em(()=>{if(e.isMounted){let t,{next:n,bu:l,u:r,parent:a,vnode:c}=e;{let t=function e(t){let n=t.subTree.component;if(n)if(n.asyncDep&&!n.asyncResolved)return n;else return e(n)}(e);if(t){n&&(n.el=c.el,W(e,n,s)),t.asyncDep.then(()=>{let t=()=>{8&e.job.flags||(i&&i.pendingBranch?rF(t,i):u());};t.flags=48,rF(t,i);});return}}let f=n;r$(e,false),n?(n.el=c.el,W(e,n,s)):n=c,l&&$$1(l),(t=n.props&&n.props.onVnodeBeforeUpdate)&&ik(t,a,n,c),r$(e,true);let d=r_(e),h=e.subTree;e.subTree=d,b(h,d,p(h.el||rz(h)),et(h),e,i,o),n.el=d.el,null===f&&rw(e,d.el),r&&rF(r,i),(t=n.props&&n.props.onVnodeUpdated)&&rF(()=>ik(t,a,n,c),i);}else {let s,{el:a,props:u}=t,{bm:c,m:f,parent:d,root:p,type:h}=e,g=lu(t);if(r$(e,false),c&&$$1(c),!g&&(s=u&&u.onVnodeBeforeMount)&&ik(s,d,t),r$(e,true),a&&r);else {p.ce&&p.ce._hasShadowRoot()&&p.ce._injectChildStyle(h,e.parent?e.parent.type:void 0);let r=e.subTree=r_(e);b(null,r,n,l,e,i,o),t.el=r.el;}if(f&&rF(f,i),!g&&(s=u&&u.onVnodeMounted)){let e=t;rF(()=>ik(s,d,e),i);}(256&t.shapeFlag||d&&lu(d.vnode)&&256&d.vnode.shapeFlag)&&e.a&&rF(e.a,i),e.isMounted=true,t=n=l=null;}});e.scope.off();let u=e.update=a.run.bind(a),c=e.job=a.runIfDirty.bind(a);c.i=e,c.id=e.uid,a.scheduler=()=>t5(c),r$(e,true),u();},W=(e,t,n)=>{t.component=e;let l=e.vnode.props;e.vnode=t,e.next=null,function(e,t,n,l){let{props:r,attrs:i,vnode:{patchFlag:o}}=e,s=tb(r),[a]=e.propsOptions,u=false;if((l||o>0)&&!(16&o)){if(8&o){let n=e.vnode.dynamicProps;for(let l=0;l<n.length;l++){let o=n[l];if(rm(e.emitsOptions,o))continue;let c=t[o];if(a)if(w$1(i,o))c!==i[o]&&(i[o]=c,u=true);else {let t=j$1(o);r[t]=rA(a,s,t,c,e,false);}else c!==i[o]&&(i[o]=c,u=true);}}}else {let l;for(let o in rE(e,t,r,i)&&(u=true),s)t&&(w$1(t,o)||(l=V$1(o))!==o&&w$1(t,l))||(a?n&&(void 0!==n[o]||void 0!==n[l])&&(r[o]=rA(a,s,o,void 0,e,true)):delete r[o]);if(i!==s)for(let e in i)t&&w$1(t,e)||(delete i[e],u=true);}u&&eB(e.attrs,"set","");}(e,t.props,l,n),((e,t,n)=>{let{vnode:l,slots:r}=e,i=true,o=g$1;if(32&l.shapeFlag){let e=t._;e?n&&1===e?i=false:rj(r,t,n):(i=!t.$stable,rL(t,r)),o=t;}else t&&(rI(e,t),o={default:1});if(i)for(let e in r)rN(e)||null!=o[e]||delete r[e];})(e,t.children,n),eO(),ne$1(e),eN();},K=(e,t,n,l,r,i,o,s,a=false)=>{let u=e&&e.children,c=e?e.shapeFlag:0,f=t.children,{patchFlag:p,shapeFlag:h}=t;if(p>0){if(128&p)return void G(u,f,n,l,r,i,o,s,a);else if(256&p)return void q(u,f,n,l,r,i,o,s,a)}8&h?(16&c&&ee(u,r,i),f!==u&&d(n,f)):16&c?16&h?G(u,f,n,l,r,i,o,s,a):ee(u,r,i,true):(8&c&&d(n,""),16&h&&N(f,n,l,r,i,o,s,a));},q=(e,t,n,l,r,i,o,s,a)=>{let u;e=e||v$1,t=t||v$1;let c=e.length,f=t.length,d=Math.min(c,f);for(u=0;u<d;u++){let l=t[u]=a?iC(t[u]):iS(t[u]);b(e[u],l,n,null,r,i,o,s,a);}c>f?ee(e,r,i,true,false,d):N(t,n,l,r,i,o,s,a,d);},G=(e,t,n,l,r,i,o,s,a)=>{let u=0,c=t.length,f=e.length-1,d=c-1;for(;u<=f&&u<=d;){let l=e[u],c=t[u]=a?iC(t[u]):iS(t[u]);if(iu(l,c))b(l,c,n,null,r,i,o,s,a);else break;u++;}for(;u<=f&&u<=d;){let l=e[f],u=t[d]=a?iC(t[d]):iS(t[d]);if(iu(l,u))b(l,u,n,null,r,i,o,s,a);else break;f--,d--;}if(u>f){if(u<=d){let e=d+1,f=e<c?t[e].el:l;for(;u<=d;)b(null,t[u]=a?iC(t[u]):iS(t[u]),n,f,r,i,o,s,a),u++;}}else if(u>d)for(;u<=f;)J(e[u],r,i,true),u++;else {let p,h=u,g=u,m=new Map;for(u=g;u<=d;u++){let e=t[u]=a?iC(t[u]):iS(t[u]);null!=e.key&&m.set(e.key,u);}let _=0,y=d-g+1,S=false,C=0,x=Array(y);for(u=0;u<y;u++)x[u]=0;for(u=h;u<=f;u++){let l,c=e[u];if(_>=y){J(c,r,i,true);continue}if(null!=c.key)l=m.get(c.key);else for(p=g;p<=d;p++)if(0===x[p-g]&&iu(c,t[p])){l=p;break} void 0===l?J(c,r,i,true):(x[l-g]=u+1,l>=C?C=l:S=true,b(c,t[l],n,null,r,i,o,s,a),_++);}let w=S?function(e){let t,n,l,r,i,o=e.slice(),s=[0],a=e.length;for(t=0;t<a;t++){let a=e[t];if(0!==a){if(e[n=s[s.length-1]]<a){o[t]=n,s.push(t);continue}for(l=0,r=s.length-1;l<r;)e[s[i=l+r>>1]]<a?l=i+1:r=i;a<e[s[l]]&&(l>0&&(o[t]=s[l-1]),s[l]=t);}}for(l=s.length,r=s[l-1];l-- >0;)s[l]=r,r=o[r];return s}(x):v$1;for(p=w.length-1,u=y-1;u>=0;u--){let e=g+u,f=t[e],d=t[e+1],h=e+1<c?d.el||rz(d):l;0===x[u]?b(null,f,n,h,r,i,o,s,a):S&&(p<0||u!==w[p]?X(f,n,h,2):p--);}}},X=(e,t,n,l,r=null)=>{let{el:s,type:a,transition:u,children:c,shapeFlag:f}=e;if(6&f)return void X(e.component.subTree,t,n,l);if(128&f)return void e.suspense.move(t,n,l);if(64&f)return void a.move(e,t,n,el);if(a===r8){i(s,t,n);for(let e=0;e<c.length;e++)X(c[e],t,n,l);i(e.anchor,t,n);return}if(a===r5)return void(({el:e,anchor:t},n,l)=>{let r;for(;e&&e!==t;)r=h(e),i(e,n,l),e=r;i(t,n,l);})(e,t,n);if(2!==l&&1&f&&u)if(0===l)u.persisted&&!s[nI]?i(s,t,n):(u.beforeEnter(s),i(s,t,n),rF(()=>u.enter(s),r));else {let{leave:l,delayLeave:r,afterLeave:a}=u,c=()=>{e.ctx.isUnmounted?o(s):i(s,t,n);},f=()=>{let e=s._isLeaving||!!s[nI];s._isLeaving&&s[nI](true),u.persisted&&!e?c():l(s,()=>{c(),a&&a();});};r?r(s,c,f):f();}else i(s,t,n);},J=(e,t,n,l=false,r=false)=>{let i,{type:o,props:s,ref:a,children:u,dynamicChildren:c,shapeFlag:f,patchFlag:d,dirs:p,cacheIndex:h,memo:g}=e;if((-2===d||c&&c.hasOnce)&&(r=false),null!=a&&(eO(),n1(a,null,n,e,true),eN()),null==h||e.ctx&&e.ctx!==t||(t.renderCache[h]=void 0),256&f&&t.ctx.deactivate(e))return;let v=1&f&&p,m=!lu(e);if(m&&(i=s&&s.onVnodeBeforeUnmount)&&ik(i,t,e),6&f)Q(e.component,n,l);else {if(128&f)return void e.suspense.unmount(n,l);v&&nd(e,null,t,"beforeUnmount"),64&f?e.type.remove(e,t,n,el,l):c&&!c.hasOnce&&(o!==r8||d>0&&64&d)?ee(c,t,n,false,true):(o===r8&&384&d||!r&&16&f)&&ee(u,t,n),l&&Z(e);}let _=null!=g&&null==h;(m&&(i=s&&s.onVnodeUnmounted)||v||_)&&rF(()=>{i&&ik(i,t,e),v&&nd(e,null,t,"unmounted"),_&&(e.el=null);},n);},Z=e=>{let{type:t,el:n,anchor:l,transition:r}=e,i=t===r8;if(i&&!r)return void Y(n,l);if(t===r5){(({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),o(e),e=n;o(t);})(e),r&&!r.persisted&&r.afterLeave&&r.afterLeave();return}let s=i?nG(e):e,a=()=>{i?p(n)&&Y(n,l):o(n),r&&!r.persisted&&r.afterLeave&&r.afterLeave();};if(s&&1&s.shapeFlag&&r&&!r.persisted){let{leave:e,delayLeave:t}=r,n=s.el,l=()=>e(n,a);t?t(n,a,l):l();}else a();},Y=(e,t)=>{let n;for(;e!==t;)n=h(e),o(e),e=n;o(t);},Q=(e,t,n)=>{let{bum:l,scope:r,job:i,subTree:o,um:s,m:a,a:u}=e;rK(a),rK(u),l&&$$1(l),r.stop(),i?(i.flags|=8,J(o,e,t,n)):o&&(o.transition=e.vnode.transition,J(o,e,t,n)),s&&rF(s,t);let c=()=>{e.isUnmounted=true;};c.flags=16,rF(c,t);},ee=(e,t,n,l=false,r=false,i=0)=>{for(let o=i;o<e.length;o++)J(e[o],t,n,l,r);},et=e=>{if(6&e.shapeFlag)return et(e.component.subTree);if(128&e.shapeFlag)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[nT];return n?h(n):t},en=(e,t,n)=>{!function(e,t){if(nn)return e();let n=void 0===t?void 0:new Set(t1);e(),nn=true;try{ne$1(void 0,t),nt$1(void 0,n,t);}finally{nn=false;}}(()=>{null==e?t._vnode&&J(t._vnode,null,null,true):b(t._vnode||null,e,t,null,null,null,n),t._vnode=e;},e&&t._vnode?void 0:e&&e.component?e.component.uid:iE);},el={p:b,um:J,m:X,r:Z,mt:U,mc:N,pc:K,pbc:L,n:et,o:e};return {render:en,hydrate:l,createApp:(n=l,function(e,t=null){T$1(e)||(e=S$1({},e)),null==t||R$1(t)||(t=null);let l=rc(),r=new WeakSet,i=[],o=false,s=l.app={_uid:rf++,_component:e,_props:t,_container:null,_context:l,_instance:null,version:iJ,get config(){return l.config},set config(e){},use:(e,...t)=>(r.has(e)||(e&&T$1(e.install)?(r.add(e),e.install(s,...t)):T$1(e)&&(r.add(e),e(s,...t))),s),mixin:e=>(l.mixins.includes(e)||l.mixins.push(e),s),component:(e,t)=>t?(l.components[e]=t,s):l.components[e],directive:(e,t)=>t?(l.directives[e]=t,s):l.directives[e],mount(r,i,a){if(!o){let u=s._ceVNode||ig(e,t);return u.appContext=l,true===a?a="svg":false===a&&(a=void 0),i&&n?n(u,r):en(u,r,a),o=true,s._container=r,r.__vue_app__=s,iH(u.component)}},onUnmount(e){i.push(e);},unmount(){o&&(tZ(i,s._instance,16),en(null,s._container),delete s._container.__vue_app__);},provide:(e,t)=>(l.provides[e]=t,s),runWithContext(e){let t=rd;rd=s;try{return e()}finally{rd=t;}}};return s})}}function rB({type:e,props:t},n){return "svg"===n&&"foreignObject"===e||"mathml"===n&&"annotation-xml"===e&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function r$({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5);}function rH(e,t){return (!e||e&&!e.pendingBranch)&&t&&!t.persisted}function rW(e,t,n=false){let l=e.children,r=t.children;if(k$1(l)&&k$1(r))for(let e=0;e<l.length;e++){let t=l[e],i=r[e];1&i.shapeFlag&&!i.dynamicChildren&&((i.patchFlag<=0||32===i.patchFlag)&&((i=r[e]=iC(r[e])).el=t.el),n||-2===i.patchFlag||rW(t,i)),i.type===r4&&(-1===i.patchFlag&&(i=r[e]=iC(i)),i.el=t.el),i.type!==r3||i.el||(i.el=t.el);}}function rK(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8;}function rz(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return rz(t.subTree);let n=e.suspense;return n&&n.activeBranch?rz(n.activeBranch):null}let rq=e=>e.__isSuspense,rX=Symbol("_deferredEnter");function r2(e,t){t&&t.pendingBranch?k$1(e)?t.effects.push(...e):t.effects.push(e):t7(e);}let r8=Symbol.for("v-fgt"),r4=Symbol.for("v-txt"),r3=Symbol.for("v-cmt"),r5=Symbol.for("v-stc"),r9=[],r7=null;function ie$1(e=false){r9.push(r7=e?null:[]);}function it$1(){r9.pop(),r7=r9[r9.length-1]||null;}let il=1;function ir(e,t=false){il+=e,e<0&&r7&&t&&(r7.hasOnce=true);}function ii(e){return e.dynamicChildren=il>0?r7||v$1:null,it$1(),il>0&&r7&&r7.push(e),e}function io(e,t,n,l,r,i){return ii(ih(e,t,n,l,r,i,true))}function is(e,t,n,l,r){return ii(ig(e,t,n,l,r,true))}function ia(e){return !!e&&true===e.__v_isVNode}function iu(e,t){return e.type===t.type&&e.key===t.key}let id=({key:e})=>null!=e?e:null,ip=({ref:e,ref_key:t,ref_for:n})=>("number"==typeof e&&(e=""+e),null!=e?E$1(e)||tw(e)||T$1(e)?{i:nr,r:e,k:t,f:!!n}:e:null);function ih(e,t=null,n=null,l=0,r=null,i=+(e!==r8),o=false,s=false){let a={__v_isVNode:true,__v_skip:true,type:e,props:t,key:t&&id(t),ref:t&&ip(t),scopeId:ni,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:l,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:nr};return s?(ix(a,n),128&i&&e.normalize(a)):n&&(a.shapeFlag|=E$1(n)?8:16),il>0&&!o&&r7&&(a.patchFlag>0||6&i)&&32!==a.patchFlag&&r7.push(a),a}let ig=function(e,t=null,n=null,l=0,r=null,i=false){var o;if(e&&e!==lL||(e=r3),ia(e)){let l=im(e,t,true);return n&&ix(l,n),il>0&&!i&&r7&&(6&l.shapeFlag?r7[r7.indexOf(e)]=l:r7.push(l)),l.patchFlag=-2,l}if(T$1(o=e)&&"__vccOpts"in o&&(e=e.__vccOpts),t){let{class:e,style:n}=t=iv(t);e&&!E$1(e)&&(t.class=Y$1(e)),R$1(n)&&(ty(n)&&!k$1(n)&&(n=S$1({},n)),t.style=G$1(n));}let s=E$1(e)?1:rq(e)?128:e.__isTeleport?64:R$1(e)?4:2*!!T$1(e);return ih(e,t,n,l,r,s,i,true)};function iv(e){return e?ty(e)?S$1({},e):rT(e)?S$1({},e[iU]||e):e:null}function im(e,t,n=false,l=false){let{props:r,ref:i,patchFlag:o,children:s,transition:a}=e,u=t?iw(r||{},t):r,c={__v_isVNode:true,__v_skip:true,type:e.type,props:u,key:u&&id(u),ref:t&&t.ref?n&&i?k$1(i)?i.concat(ip(t)):[i,ip(t)]:ip(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==r8?-1===o?16:16|o:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:a,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&im(e.ssContent),ssFallback:e.ssFallback&&im(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return a&&l&&nz(c,a.clone(c)),c}function i_(e=" ",t=0){return ig(r4,null,e,t)}function iy(e,t){let n=ig(r5,null,e);return n.staticCount=t,n}function ib(e="",t=false){return t?(ie$1(),is(r3,null,e)):ig(r3,null,e)}function iS(e){return null==e||"boolean"==typeof e?ig(r3):k$1(e)?ig(r8,null,e.slice()):ia(e)?iC(e):ig(r4,null,String(e))}function iC(e){return null===e.el&&-1!==e.patchFlag||e.memo?e:im(e)}function ix(e,t){let n=0,{shapeFlag:l}=e;if(null==t)t=null;else if(k$1(t))n=16;else if("object"==typeof t)if(65&l){let n=t.default;n&&(n._c&&(n._d=false),ix(e,n()),n._c&&(n._d=true));return}else {n=32;let l=t._;l||rT(t)?3===l&&nr&&(1===nr.slots._?t._=1:(t._=2,e.patchFlag|=1024)):t._ctx=nr;}else if(T$1(t)){if(65&l)return void ix(e,{default:t});t={default:t,_ctx:nr},n=32;}else t=String(t),64&l?(n=16,t=[i_(t)]):n=8;e.children=t,e.shapeFlag|=n;}function iw(...e){let t={};for(let n=0;n<e.length;n++){let l=e[n];for(let e in l)if("class"===e)t.class!==l.class&&(t.class=Y$1([t.class,l.class]));else if("style"===e)t.style=G$1([t.style,l.style]);else if(y$1(e)){let n=t[e],r=l[e];r&&n!==r&&!(k$1(n)&&n.includes(r))?t[e]=n?[].concat(n,r):r:null!=r||null!=n||b$1(e)||(t[e]=r);}else ""!==e&&(t[e]=l[e]);}return t}function ik(e,t,n,l=null){tZ(e,t,7,[n,l]);}let iT=rc(),iE=0;function iA(e,t,n){let l=e.type,r=(t?t.appContext:e.appContext)||iT,i={uid:iE++,vnode:e,type:l,parent:t,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ed(true),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(r.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:function e(t,n,l=false){let r=l?rR:n.propsCache,i=r.get(t);if(i)return i;let o=t.props,s={},a=[],u=false;if(!T$1(t)){let r=t=>{u=true;let[l,r]=e(t,n,true);S$1(s,l),r&&a.push(...r);};!l&&n.mixins.length&&n.mixins.forEach(r),t.extends&&r(t.extends),t.mixins&&t.mixins.forEach(r);}if(!o&&!u)return R$1(t)&&r.set(t,v$1),v$1;if(k$1(o))for(let e=0;e<o.length;e++){let t=j$1(o[e]);rO(t)&&(s[t]=g$1);}else if(o)for(let e in o){let t=j$1(e);if(rO(t)){let n=o[e],l=s[t]=k$1(n)||T$1(n)?{type:n}:S$1({},n),r=l.type,i=false,u=true;if(k$1(r))for(let e=0;e<r.length;++e){let t=r[e],n=T$1(t)&&t.name;if("Boolean"===n){i=true;break}"String"===n&&(u=false);}else i=T$1(r)&&"Boolean"===r.name;l[0]=i,l[1]=u,(i||w$1(l,"default"))&&a.push(t);}}let c=[s,a];return R$1(t)&&r.set(t,c),c}(l,r),emitsOptions:function e(t,n,l=false){let r=l?rv:n.emitsCache,i=r.get(t);if(void 0!==i)return i;let o=t.emits,s={},a=false;if(!T$1(t)){let r=t=>{let l=e(t,n,true);l&&(a=true,S$1(s,l));};!l&&n.mixins.length&&n.mixins.forEach(r),t.extends&&r(t.extends),t.mixins&&t.mixins.forEach(r);}return o||a?(k$1(o)?o.forEach(e=>s[e]=null):S$1(s,o),R$1(t)&&r.set(t,s),s):(R$1(t)&&r.set(t,null),null)}(l,r),emit:null,emitted:null,propsDefaults:g$1,inheritAttrs:l.inheritAttrs,ctx:g$1,data:g$1,props:g$1,attrs:g$1,slots:g$1,refs:g$1,setupState:g$1,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:false,isMounted:false,isUnmounted:false,isDeactivated:false,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=rg.bind(null,i),e.ce&&e.ce(i),i}let iR=null,iO=()=>iR||nr;{let e=z$1(),t=(t,n)=>{let l;return (l=e[t])||(l=e[t]=[]),l.push(n),e=>{l.length>1?l.forEach(t=>t(e)):l[0](e);}};s=t("__VUE_INSTANCE_SETTERS__",e=>iR=e),a=t("__VUE_SSR_SETTERS__",e=>iL=e);}let iN=e=>{let t=iR;return s(e),e.scope.on(),()=>{e.scope.off(),s(t);}},iP=()=>{iR&&iR.scope.off(),s(null);};function iM(e){return 4&e.vnode.shapeFlag}let iL=false;function iI(e,t=false,n=false){t&&a(t);let{props:l,children:r}=e.vnode,i=iM(e);!function(e,t,n,l=false){let r={},i=Object.create(rk);for(let n in e.propsDefaults=Object.create(null),rE(e,t,r,i),e.propsOptions[0])n in r||(r[n]=void 0);n?e.props=l?r:td(r):e.type.props?e.props=r:e.props=i,e.attrs=i;}(e,l,i,t);var o=n||t;let s=e.slots=Object.create(rk);if(32&e.vnode.shapeFlag){let e=r._;e?(rj(s,r,o),o&&H$1(s,"_",e,true)):rL(r,s);}else r&&rI(e,r);let u=i?function(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,lq);let{setup:l}=n;if(l){eO();let n=e.setupContext=l.length>1?i$(e):null,r=iN(e),i=tJ(l,e,0,[e.props,n]),o=O$1(i);if(eN(),r(),(o||e.sp)&&!lu(e)&&nZ(e),o){if(i.then(iP,iP),t)return i.then(n=>{a(true);try{ij(e,n,t);}finally{a(false);}}).catch(t=>{tY(t,e,0,void 0,true),e.ssrRender=(e,t)=>t("\x3c!----\x3e");});e.asyncDep=i;}else ij(e,i);}else iD(e);}(e,t):void 0;return t&&a(false),u}function ij(e,t,n){T$1(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:R$1(t)&&(e.setupState=tM(t)),iD(e);}function iD(e,t,n){let l=e.type;if(!e.render){e.render=l.render||m;}{let t=iN(e);eO();try{!function(e){let t=rn(e),n=e.proxy,l=e.ctx;re$1=!1,t.beforeCreate&&rt$1(t.beforeCreate,e,"bc");let{data:r,computed:i,methods:o,watch:s,provide:a,inject:u,created:c,beforeMount:f,mounted:d,beforeUpdate:p,updated:h,activated:g,deactivated:v,beforeUnmount:_,unmounted:y,render:b,renderTracked:S,renderTriggered:C,errorCaptured:x,serverPrefetch:w,expose:A,inheritAttrs:O,components:N,directives:P}=t;if(u&&function(e,t){for(let n in k$1(e)&&(e=ro(e)),e){let l,r=e[n];tw(l=R$1(r)?"default"in r?nh(r.from||n,r.default,!0):nh(r.from||n):nh(r))?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>l.value,set:e=>l.value=e}):t[n]=l;}}(u,l),o)for(let e in o){let t=o[e];T$1(t)&&(l[e]=t.bind(n));}if(r){let t=r.call(n,n);R$1(t)&&(e.data=tf(t));}if(re$1=!0,i)for(let e in i){let t=i[e],r=T$1(t)?t.bind(n,n):T$1(t.get)?t.get.bind(n,n):m,o=iK({get:r,set:!T$1(t)&&T$1(t.set)?t.set.bind(n):m});Object.defineProperty(l,e,{enumerable:!0,configurable:!0,get:()=>o.value,set:e=>o.value=e});}if(s)for(let e in s)!function e(t,n,l,r){let i=r.includes(".")?nw(l,r):()=>l[r];if(E$1(t)){let e=n[t];T$1(e)&&nS(i,e);}else if(T$1(t))nS(i,t.bind(l));else if(R$1(t))if(k$1(t))t.forEach(t=>e(t,n,l,r));else {let e=T$1(t.handler)?t.handler.bind(l):n[t.handler];T$1(e)&&nS(i,e,t);}}(s[e],l,n,e);if(a){let e=T$1(a)?a.call(n):a;Reflect.ownKeys(e).forEach(t=>{np(t,e[t]);});}function M(e,t){k$1(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n));}if(c&&rt$1(c,e,"c"),M(lC,f),M(lx,d),M(lw,p),M(lk,h),M(lg,g),M(lv,v),M(lN,x),M(lO,S),M(lR,C),M(lT,_),M(lE,y),M(lA,w),k$1(A))if(A.length){let t=e.exposed||(e.exposed={});A.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0});});}else e.exposed||(e.exposed={});b&&e.render===m&&(e.render=b),null!=O&&(e.inheritAttrs=O),N&&(e.components=N),P&&(e.directives=P),w&&nZ(e);}(e);}finally{eN(),t();}}}let iU=Symbol(),iB={get:(e,t)=>(eU(e,"get",""),t===iU?e:e[t])};function i$(e){return {attrs:new Proxy(e.attrs,iB),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{};}}}function iH(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(tM(tS(e.exposed)),{get:(t,n)=>n in t?t[n]:n in lK?lK[n](e):void 0,has:(e,t)=>t in e||t in lK})):e.proxy}function iW(e,t=true){return T$1(e)?e.displayName||e.name:e.name||t&&e.__name}let iK=(e,t)=>(function(e,t=false){let n,l;return T$1(e)?n=e:(n=e.get,l=e.set),new tU(n,l,t)})(e,iL);function iz(e,t,n){try{ir(-1);let l=arguments.length;if(2!==l)return l>3?n=Array.prototype.slice.call(arguments,2):3===l&&ia(n)&&(n=[n]),ig(e,t,n);if(!R$1(t)||k$1(t))return ig(e,null,t);if(ia(t))return ig(e,null,[t]);return ig(e,t)}finally{ir(1);}}let iJ="3.5.47",i4="u">typeof window&&window.trustedTypes;if(i4)try{p=i4.createPolicy("vue",{createHTML:e=>e});}catch(e){}let i3=p?e=>p.createHTML(e):e=>e,i5="u">typeof document?document:null,i9=i5&&i5.createElement("template"),i7={insert:(e,t,n)=>{t.insertBefore(e,n||null);},remove:e=>{let t=e.parentNode;t&&t.removeChild(e);},createElement:(e,t,n,l)=>{let r="svg"===t?i5.createElementNS("http://www.w3.org/2000/svg",e):"mathml"===t?i5.createElementNS("http://www.w3.org/1998/Math/MathML",e):n?i5.createElement(e,{is:n}):i5.createElement(e);return "select"===e&&l&&null!=l.multiple&&r.setAttribute("multiple",l.multiple),r},createText:e=>i5.createTextNode(e),createComment:e=>i5.createComment(e),setText:(e,t)=>{e.nodeValue=t;},setElementText:(e,t)=>{e.textContent=t;},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>i5.querySelector(e),setScopeId(e,t){e.setAttribute(t,"");},insertStaticContent(e,t,n,l,r,i){let o=n?n.previousSibling:t.lastChild;if(r&&(r===i||r.nextSibling))for(;t.insertBefore(r.cloneNode(true),n),r!==i&&(r=r.nextSibling););else {i9.innerHTML=i3("svg"===l?`<svg>${e}</svg>`:"mathml"===l?`<math>${e}</math>`:e);let r=i9.content;if("svg"===l||"mathml"===l){let e=r.firstChild;for(;e.firstChild;)r.appendChild(e.firstChild);r.removeChild(e);}t.insertBefore(r,n);}return [o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},oe$1="transition",ot$1="animation",on=Symbol("_vtc"),ol={name:String,type:String,css:{type:Boolean,default:true},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},or=S$1({},nD,ol),oi=((e=(e,{slots:t})=>iz(nB,oa(e),t)).displayName="Transition",e.props=or,e),oo=(e,t=[])=>{k$1(e)?e.forEach(e=>e(...t)):e&&e(...t);},os=e=>!!e&&(k$1(e)?e.some(e=>e.length>1):e.length>1);function oa(e){let t={};for(let n in e)n in ol||(t[n]=e[n]);if(false===e.css)return t;let{name:n="v",type:l,duration:r,enterFromClass:i=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:s=`${n}-enter-to`,appearFromClass:a=i,appearActiveClass:u=o,appearToClass:c=s,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:d=`${n}-leave-active`,leaveToClass:p=`${n}-leave-to`}=e,h=function(e){if(null==e)return null;{if(R$1(e))return [function(e){return K$1(e)}(e.enter),function(e){return K$1(e)}(e.leave)];let t=function(e){return K$1(e)}(e);return [t,t]}}(r),g=h&&h[0],v=h&&h[1],{onBeforeEnter:m,onEnter:_,onEnterCancelled:y,onLeave:b,onLeaveCancelled:C,onBeforeAppear:x=m,onAppear:w=_,onAppearCancelled:k=y}=t,T=(e,t,n,l)=>{e._enterResolve=void 0,e._enterCancelled=l,oc(e,t?c:s),oc(e,t?u:o),n&&n();},E=(e,t)=>{e._leaveResolve=void 0,e._isLeaving=false,oc(e,f),oc(e,p),oc(e,d),t&&t();},A=e=>(t,n)=>{let r=e?w:_,o=()=>{t._enterResolve===o&&T(t,e,n);};t._enterResolve=o,oo(r,[t,o]),of(()=>{oc(t,e?a:i),t._enterResolve===o&&(ou(t,e?c:s),os(r)||op(t,l,g,o));});};return S$1(t,{onBeforeEnter(e){oo(m,[e]),ou(e,i),ou(e,o);},onBeforeAppear(e){oo(x,[e]),ou(e,a),ou(e,u);},onEnter:A(false),onAppear:A(true),onLeave(e,t){e._isLeaving=true;let n=()=>{e._leaveResolve===n&&E(e,t);};e._leaveResolve=n,ou(e,f),e._enterCancelled?(ou(e,d),om(e)):(om(e),ou(e,d)),of(()=>{e._leaveResolve===n&&(oc(e,f),ou(e,p),os(b)||op(e,l,v,n));}),oo(b,[e,n]);},onEnterCancelled(e){T(e,false,void 0,true),oo(y,[e]);},onAppearCancelled(e){T(e,true,void 0,true),oo(k,[e]);},onLeaveCancelled(e){E(e),oo(C,[e]);}})}function ou(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[on]||(e[on]=new Set)).add(t);}function oc(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.remove(t));let n=e[on];n&&(n.delete(t),n.size||(e[on]=void 0));}function of(e){requestAnimationFrame(()=>{requestAnimationFrame(e);});}let od=0;function op(e,t,n,l){let r=e._endId=++od,i=()=>{r===e._endId&&l();};if(null!=n)return setTimeout(i,n);let{type:o,timeout:s,propCount:a}=oh(e,t);if(!o)return l();let u=o+"end",c=0,f=()=>{e.removeEventListener(u,d),i();},d=t=>{t.target===e&&++c>=a&&f();};setTimeout(()=>{c<a&&f();},s+1),e.addEventListener(u,d);}function oh(e,t){let n=window.getComputedStyle(e),l=e=>(n[e]||"").split(", "),r=l(`${oe$1}Delay`),i=l(`${oe$1}Duration`),o=og(r,i),s=l(`${ot$1}Delay`),a=l(`${ot$1}Duration`),u=og(s,a),c=null,f=0,d=0;t===oe$1?o>0&&(c=oe$1,f=o,d=i.length):t===ot$1?u>0&&(c=ot$1,f=u,d=a.length):d=(c=(f=Math.max(o,u))>0?o>u?oe$1:ot$1:null)?c===oe$1?i.length:a.length:0;let p=c===oe$1&&/\b(?:transform|all)(?:,|$)/.test(l(`${oe$1}Property`).toString());return {type:c,timeout:f,propCount:d,hasTransform:p}}function og(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((t,n)=>ov(t)+ov(e[n])))}function ov(e){return "auto"===e?0:1e3*Number(e.slice(0,-1).replace(",","."))}function om(e){return (e?e.ownerDocument:document).body.offsetHeight}let o_=Symbol("_vod"),oy=Symbol("_vsh"),ob={name:"show",beforeMount(e,{value:t},{transition:n}){e[o_]="none"===e.style.display?"":e.style.display,n&&t?n.beforeEnter(e):oS(e,t);},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e);},updated(e,{value:t,oldValue:n},{transition:l}){!t!=!n&&(l?t?(l.beforeEnter(e),oS(e,true),l.enter(e)):l.leave(e,()=>{oS(e,false);}):oS(e,t));},beforeUnmount(e,{value:t}){oS(e,t);}};function oS(e,t){e.style.display=t?e[o_]:"none",e[oy]=!t;}let oC=Symbol("");let oR=/(?:^|;)\s*display\s*:/,oO=/\s*!important$/;function oN(e,t,n){if(k$1(n))n.forEach(n=>oN(e,t,n));else if(null==n&&(n=""),t.startsWith("--"))oO.test(n)?e.setProperty(t,n.replace(oO,""),"important"):e.setProperty(t,n);else {let l=function(e,t){let n=oM[t];if(n)return n;let l=j$1(t);if("filter"!==l&&l in e)return oM[t]=l;l=D$1(l);for(let n=0;n<oP.length;n++){let r=oP[n]+l;if(r in e)return oM[t]=r}return t}(e,t);oO.test(n)?e.setProperty(V$1(l),n.replace(oO,""),"important"):e[l]=n;}}let oP=["Webkit","Moz","ms"],oM={},oL="http://www.w3.org/1999/xlink";function oI(e,t,n,l,r,i=ee$1(t)){if(l&&t.startsWith("xlink:"))null==n?e.removeAttributeNS(oL,t.slice(6,t.length)):e.setAttributeNS(oL,t,n);else null==n||i&&!(n||""===n)?e.removeAttribute(t):e.setAttribute(t,i?"":A$1(n)?String(n):n);}function oj(e,t,n,l,r){if("innerHTML"===t||"textContent"===t){null!=n&&(e[t]="innerHTML"===t?i3(n):n);return}let i=e.tagName;if("value"===t&&"PROGRESS"!==i&&!i.includes("-")){let l="OPTION"===i?e.getAttribute("value")||"":e.value,r=null==n?"checkbox"===e.type?"on":"":String(n);l===r&&"_value"in e||(e.value=r),null==n&&e.removeAttribute(t),e._value=n;return}let o=false;if(""===n||null==n){let l=typeof e[t];if("boolean"===l){var s;n=!!(s=n)||""===s;}else null==n&&"string"===l?(n="",o=true):"number"===l&&(n=0,o=true);}try{e[t]=n;}catch(e){}o&&e.removeAttribute(r||t);}function oF(e,t,n,l){e.addEventListener(t,n,l);}let oV=Symbol("_vei"),oD=/(Once|Passive|Capture)$/,oU=/^on:?(?:Once|Passive|Capture)$/,oB=0,o$=Promise.resolve(),oH=e=>111===e.charCodeAt(0)&&110===e.charCodeAt(1)&&e.charCodeAt(2)>96&&123>e.charCodeAt(2),oW=(e,t,n,l,r,i)=>{let o="svg"===r;if("class"===t){var s;let t;s=l,(t=e[on])&&(s=(s?[s,...t]:[...t]).join(" ")),null==s?e.removeAttribute("class"):o?e.setAttribute("class",s):e.className=s;}else "style"===t?function(e,t,n){let l=e.style,r=E$1(n),i=false;if(n&&!r){if(t)if(E$1(t))for(let e of t.split(";")){let t=e.slice(0,e.indexOf(":")).trim();null==n[t]&&oN(l,t,"");}else for(let e in t)null==n[e]&&oN(l,e,"");for(let r in n){var o,s,a,u;"display"===r&&(i=true);let c=n[r];null!=c?(o=e,s=r,a=!E$1(t)&&t?t[r]:void 0,u=c,"TEXTAREA"===o.tagName&&("width"===s||"height"===s)&&E$1(u)&&a===u||oN(l,r,c)):oN(l,r,"");}}else if(r){if(t!==n){let e=l[oC];e&&(n+=";"+e),l.cssText=n,i=oR.test(n);}}else t&&e.removeAttribute("style");o_ in e&&(r&&t===n||(e[o_]=i?l.display:""),e[oy]&&(l.display="none"));}(e,n,l):y$1(t)?b$1(t)||function(e,t,n,l=null){let r=e[oV]||(e[oV]={}),i=r[t];if(n&&i)i.value=n;else {let[a,u]=function(e){let t,n;for(;(n=e.match(oD))&&!oU.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=true;return [":"===e[2]?e.slice(3):V$1(e.slice(2)),t]}(t);if(n){var o,s;let i;oF(e,a,r[t]=(o=n,s=l,(i=e=>{if(e._vts){if(e._vts<=i.attached)return}else e._vts=Date.now();let t=i.value;if(k$1(t)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=true;};let l=t.slice(),r=[e];for(let t=0;t<l.length&&!e._stopped;t++){let e=l[t];e&&tZ(e,s,5,r);}}else tZ(t,s,5,[e]);}).value=o,i.attached=oB||(o$.then(()=>oB=0),oB=Date.now()),i),u);}else i&&(e.removeEventListener(a,i,u),r[t]=void 0);}}(e,t,l,i):("."===t[0]?(t=t.slice(1),0):"^"===t[0]?(t=t.slice(1),1):!function(e,t,n,l){if(l)return !!("innerHTML"===t||"textContent"===t||t in e&&oH(t)&&T$1(n));if("spellcheck"===t||"draggable"===t||"translate"===t||"autocorrect"===t||"sandbox"===t&&"IFRAME"===e.tagName||"form"===t||"list"===t&&"INPUT"===e.tagName||"type"===t&&"TEXTAREA"===e.tagName)return  false;if("width"===t||"height"===t){let t=e.tagName;if("IMG"===t||"VIDEO"===t||"CANVAS"===t||"SOURCE"===t)return  false}return !(oH(t)&&E$1(n))&&t in e}(e,t,l,o))?e._isVueCE&&(function(e,t){let n=e._def.props;if(!n)return  false;let l=j$1(t);return Array.isArray(n)?n.some(e=>j$1(e)===l):Object.keys(n).some(e=>j$1(e)===l)}(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!E$1(l)))?oj(e,j$1(t),l,i,t):("true-value"===t?e._trueValue=l:"false-value"===t&&(e._falseValue=l),oI(e,t,l,o)):(oj(e,t,l),e.tagName.includes("-")||"value"!==t&&"checked"!==t&&"selected"!==t||oI(e,t,l,o,i,"value"!==t));};let oQ=new WeakMap,o0=new WeakMap,o1=Symbol("_moveCb"),o2=Symbol("_enterCb"),o6=new WeakMap,o8=(t={name:"TransitionGroup",props:S$1({},or,{tag:String,moveClass:String}),setup(e,{slots:t}){let n,l,r,i,o=iO(),s=nF(),a=()=>(void 0===i&&(i=n.length>0&&function(e,t,n){let l=e.cloneNode(),r=e[on];r&&r.forEach(e=>{e.split(/\s+/).forEach(e=>e&&l.classList.remove(e));}),n.split(/\s+/).forEach(e=>e&&l.classList.add(e)),l.style.display="none";let i=1===t.nodeType?t:t.parentNode;i.appendChild(l);let{hasTransform:o}=oh(l);return i.removeChild(l),o}(n[0].el,o.vnode.el,o3(e))),i);return lk(()=>{var t,l;let i;if(o6.delete(o),!a()){n=[],r=void 0;return}let s=o3(e);n.forEach(o4);let u=r&&(t=r,l=o.vnode.el,(i=t.find(e=>e.willMove()&&e.item.contains(l)))&&o9(i.item,i));r=void 0,n.forEach(e=>{var t,n;return t=e,n=u,void o0.set(t,o9(t.el,n))});let c=n.filter(o5);om(o.vnode.el),c.forEach(e=>{let t=e.el,n=t.style;ou(t,s),n.transform=n.webkitTransform=n.transitionDuration="";let l=t[o1]=e=>{(!e||e.target===t)&&(!e||e.propertyName.endsWith("transform"))&&(t.removeEventListener("transitionend",l),t[o1]=null,oc(t,s));};t.addEventListener("transitionend",l);}),n=[];}),()=>{let u=tb(e),c=oa(u),f=u.tag||r8;if(n=[],i=void 0,l)for(let e=0;e<l.length;e++){let t=l[e];t.el&&t.el instanceof Element&&!t.el[oy]&&(n.push(t),nz(t,nH(t,c,s,o)),oQ.set(t,o9(t.el)));}l=t.default?nq(t.default()):[];for(let e=0;e<l.length;e++){let t=l[e];null!=t.key&&nz(t,nH(t,c,s,o));}return n.length&&(r=function(e){let t;for(let n=e.parent;n;n=n.parent){let l=o6.get(n);if(l){let r=function(e,t){let n=1===e.nodeType?e:e.parentNode;for(;t&&t.parentNode!==n;)t=t.parentNode;if(t&&1===t.nodeType)return t}(n.vnode.el,e.vnode.el);r&&(t||(t=[])).push(S$1(o9(r),{item:r,willMove:l}));}}return t}(o),o6.set(o,a)),ig(f,null,l)}}},delete t.props.mode,t);function o4(e){let t=e.el;t[o1]&&t[o1](),t[o2]&&t[o2]();}function o3(e){return e.moveClass||`${e.name||"v"}-move`}function o5(e){let t=oQ.get(e),n=o0.get(e),l=t.left-n.left,r=t.top-n.top;if(l||r){let t=e.el,n=t.style,i=t.getBoundingClientRect(),o=1,s=1;return t.offsetWidth&&(o=i.width/t.offsetWidth),t.offsetHeight&&(s=i.height/t.offsetHeight),Number.isFinite(o)&&0!==o||(o=1),Number.isFinite(s)&&0!==s||(s=1),.01>Math.abs(o-1)&&(o=1),.01>Math.abs(s-1)&&(s=1),n.transform=n.webkitTransform=`translate(${l/o}px,${r/s}px)`,n.transitionDuration="0s",e}}function o9(e,t){let n=e.getBoundingClientRect();return {left:n.left-(t?t.left:0),top:n.top-(t?t.top:0)}}let o7=e=>{let t=e.props["onUpdate:modelValue"]||false;return k$1(t)?e=>$$1(t,e):t};function se$1(e){e.target.composing=true;}function st$1(e){let t=e.target;t.composing&&(t.composing=false,t.dispatchEvent(new Event("input")));}let sn=Symbol("_assign"),sl=Symbol("_initialValue");function sr(e,t,n){return t&&(e=e.trim()),n&&(e=W$1(e)),e}let si={created(e,{modifiers:{lazy:t,trim:n,number:l}},r){e.parentNode&&("text"===e.type?e[sl]=e.defaultValue.replace(/[\r\n]/g,""):"textarea"===e.type&&(e[sl]=e.defaultValue.replace(/\r\n?/g,`
`))),e[sn]=o7(r);let i=l||r.props&&"number"===r.props.type;oF(e,t?"change":"input",t=>{t.target.composing||e[sn](sr(e.value,n,i));}),(n||i)&&oF(e,"change",()=>{e.value=sr(e.value,n,i);}),t||(oF(e,"compositionstart",se$1),oF(e,"compositionend",st$1),oF(e,"change",st$1));},mounted(e,{value:t,modifiers:{trim:n,number:l}}){let r=e[sl];delete e[sl],void 0!==r&&("text"===e.type||"textarea"===e.type)&&e.value!==r?e[sn](sr(e.value,n,l)):e.value=null==t?"":t;},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:l,trim:r,number:i}},o){if(e[sn]=o7(o),e.composing)return;let s=(i||"number"===e.type)&&!/^0\d/.test(e.value)?W$1(e.value):e.value,a=null==t?"":t;if(s===a)return;let u=e.getRootNode();(u instanceof Document||u instanceof ShadowRoot)&&u.activeElement===e&&"range"!==e.type&&(l&&t===n||r&&e.value.trim()===a)||(e.value=a);}},so={deep:true,created(e,t,n){e[sn]=o7(n),oF(e,"change",()=>{let t=e._modelValue,n=sf(e),l=e.checked,r=e[sn];if(k$1(t)){let e=eo(t,n),i=-1!==e;if(l&&!i)r(t.concat(n));else if(!l&&i){let n=[...t];n.splice(e,1),r(n);}}else {let i;if("[object Set]"===(i=t,N$1.call(i))){let e=new Set(t);l?e.add(n):e.delete(n),r(e);}else r(sd(e,l));}});},mounted:ss,beforeUpdate(e,t,n){e[sn]=o7(n),ss(e,t,n);}};function ss(e,{value:t,oldValue:n},l){let r;if(e._modelValue=t,k$1(t))r=eo(t,l.props.value)>-1;else {let i;if("[object Set]"===(i=t,N$1.call(i)))r=t.has(l.props.value);else {if(t===n)return;r=ei(t,sd(e,true));}}e.checked!==r&&(e.checked=r);}let sa={created(e,{value:t},n){e.checked=ei(t,n.props.value),e[sn]=o7(n),oF(e,"change",()=>{e[sn](sf(e));});},beforeUpdate(e,{value:t,oldValue:n},l){e[sn]=o7(l),t!==n&&(e.checked=ei(t,l.props.value));}},su={deep:true,created(e,{value:t,modifiers:{number:n}},l){e._modelValue=t,oF(e,"change",()=>{let t,l=Array.prototype.filter.call(e.options,e=>e.selected).map(e=>n?W$1(sf(e)):sf(e)),r=e.multiple,i=r?"[object Set]"===(t=e._modelValue,N$1.call(t))?new Set(l):l:l[0],o=e._pendingValue=[r,r?k$1(i)?l.slice():l:i];try{e[sn](i);}finally{t3(()=>{e._pendingValue===o&&(e._pendingValue=void 0);});}}),e[sn]=o7(l);},mounted(e,{value:t,modifiers:{number:n}}){sc(e,t,n);},beforeUpdate(e,{value:t},n){e._modelValue=t,e[sn]=o7(n);},updated(e,{value:t,modifiers:{number:n}}){let l=e._pendingValue;e._pendingValue=void 0,l&&l[0]===e.multiple&&function(e,t,n){let l;if(!n||k$1(e))return ei(e,t);if("[object Set]"===(l=e,N$1.call(l))){if(e.size!==t.length)return  false;for(let n of t)if(!e.has(n))return  false;return  true}return  false}(t,l[1],l[0])||sc(e,t,n);}};function sc(e,t,n=false){let l,r=e.multiple,i=k$1(t);if(!r||i||"[object Set]"===(l=t,N$1.call(l))){for(let l=0,o=e.options.length;l<o;l++){let o=e.options[l],s=sf(o);if(r)if(i){let e=typeof s;"string"===e||"number"===e?o.selected=t.some(e=>String(e)===String(s)):o.selected=eo(t,s)>-1;}else o.selected=t.has(s)||n&&"string"==typeof s&&t.has(W$1(s));else if(ei(sf(o),t)){e.selectedIndex!==l&&(e.selectedIndex=l);return}}r||-1===e.selectedIndex||(e.selectedIndex=-1);}}function sf(e){return "_value"in e?e._value:e.value}function sd(e,t){let n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}let sp={created(e,t,n){sg(e,t,n,null,"created");},mounted(e,t,n){sg(e,t,n,null,"mounted");},beforeUpdate(e,t,n,l){sg(e,t,n,l,"beforeUpdate");},updated(e,t,n,l){sg(e,t,n,l,"updated");}};function sh(e,t){switch(e){case "SELECT":return su;case "TEXTAREA":return si;default:switch(t){case "checkbox":return so;case "radio":return sa;default:return si}}}function sg(e,t,n,l,r){let i=sh(e.tagName,n.props&&n.props.type)[r];i&&i(e,t,n,l);}let sv=["ctrl","shift","alt","meta"],sm={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&0!==e.button,middle:e=>"button"in e&&1!==e.button,right:e=>"button"in e&&2!==e.button,exact:(e,t)=>sv.some(n=>e[`${n}Key`]&&!t.includes(n))},s_=(e,t)=>{if(!e)return e;let n=e._withMods||(e._withMods={}),l=t.join(".");return n[l]||(n[l]=(n,...l)=>{for(let e=0;e<t.length;e++){let l=sm[t[e]];if(l&&l(n,t))return}return e(n,...l)})},sy={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},sb=(e,t)=>{let n=e._withKeys||(e._withKeys={}),l=t.join("."),r=n[l];if(r)return r;let i=t.some(e=>"left"===e||"right"===e);return n[l]=n=>{if(!("key"in n))return i?e(n):void 0;let l=V$1(n.key);if(t.some(e=>e===l||sy[e]===l))return e(n)}},sS=S$1({patchProp:oW},i7);let sT=(...e)=>{let t=(f||(f=rV(sS))).createApp(...e),{mount:n}=t;return t.mount=e=>{let l=sR(e);if(!l)return;let r=t._component;T$1(r)||r.render||r.template||(r.template=l.innerHTML),1===l.nodeType&&(l.textContent="");let i=n(l,false,sA(l));return l instanceof Element&&(l.removeAttribute("v-cloak"),l.setAttribute("data-v-app","")),i},t};function sA(e){return e instanceof SVGElement?"svg":"function"==typeof MathMLElement&&e instanceof MathMLElement?"mathml":void 0}function sR(e){return E$1(e)?document.querySelector(e):e}

/*!
* vue-router v4.6.5
* (c) 2026 Eduardo San Martin Morote
* @license MIT
*/
const h=typeof document<`u`;function g(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function _(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&g(e.default)}const v=Object.assign;function ee(e,t){let n={};for(let r in t){let i=t[r];n[r]=b(i)?i.map(e):e(i);}return n}const y=()=>{},b=Array.isArray;function te(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}const ne=/#/g,re=/&/g,ie=/\//g,x=/=/g,S=/\?/g,C=/\+/g,w=/%5B/g,ae=/%5D/g,T=/%5E/g,E=/%60/g,oe=/%7B/g,se=/%7C/g,D=/%7D/g,ce=/%20/g;function O(e){return e==null?``:encodeURI(``+e).replace(se,`|`).replace(w,`[`).replace(ae,`]`)}function le(e){return O(e).replace(oe,`{`).replace(D,`}`).replace(T,`^`)}function k(e){return O(e).replace(C,`%2B`).replace(ce,`+`).replace(ne,`%23`).replace(re,`%26`).replace(E,"`").replace(oe,`{`).replace(D,`}`).replace(T,`^`)}function ue(e){return k(e).replace(x,`%3D`)}function A(e){return O(e).replace(ne,`%23`).replace(S,`%3F`)}function de(e){return A(e).replace(ie,`%2F`)}function j(e){if(e==null)return null;try{return decodeURIComponent(``+e)}catch(e){}return ``+e}const fe=/\/$/,M=e=>e.replace(fe,``);function pe(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return c=s>=0&&c>s?-1:c,c>=0&&(r=t.slice(0,c),a=t.slice(c,s>0?s:t.length),i=e(a.slice(1))),s>=0&&(r=r||t.slice(0,s),o=t.slice(s,t.length)),r=L(r==null?t:r,n),{fullPath:r+a+o,path:r,query:i,hash:j(o)}}function me$1(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}function N(e,t){return !t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||`/`}function he(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&P(t.matched[r],n.matched[i])&&F(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function P(e,t){return (e.aliasOf||e)===(t.aliasOf||t)}function F(e,t){if(Object.keys(e).length!==Object.keys(t).length)return  false;for(var n in e)if(!ge(e[n],t[n]))return  false;return  true}function ge(e,t){return b(e)?I(e,t):b(t)?I(t,e):(e==null?void 0:e.valueOf())===(t==null?void 0:t.valueOf())}function I(e,t){return b(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function L(e,t){if(e.startsWith(`/`))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if(s=r[o],s!==`.`)if(s===`..`)a>1&&a--;else break;return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}const R={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0};let z=function(e){return e.pop=`pop`,e.push=`push`,e}({}),B=function(e){return e.back=`back`,e.forward=`forward`,e.unknown=``,e}({});function V(e){if(!e)if(h){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^\/]+/,``);}else e=`/`;return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),M(e)}const H=/^[^#]+#/;function _e(e,t){return e.replace(H,`#`)+t}function ve(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return {behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}const U=()=>({left:window.scrollX,top:window.scrollY});function ye(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=ve(i,e);}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top);}function be(e,t){return (history.state?history.state.position-t:-1)+e}const xe=new Map;function Se(e,t){xe.set(e,t);}function Ce(e){let t=xe.get(e);return xe.delete(e),t}let we=()=>location.protocol+`//`+location.host;function Te(e,t){let{pathname:n,search:r,hash:i}=t,a=e.indexOf(`#`);if(a>-1){let t=i.includes(e.slice(a))?e.slice(a).length:1,n=i.slice(t);return n[0]!==`/`&&(n=`/`+n),N(n,``)}return N(n,e)+r+i}function Ee(e,t,n,r){let i=[],a=[],o=null,s=({state:a})=>{let s=Te(e,location),c=n.value,l=t.value,u=0;if(a){if(n.value=s,t.value=a,o&&o===c){o=null;return}u=l?a.position-l.position:0;}else r(s);i.forEach(e=>{e(n.value,c,{delta:u,type:z.pop,direction:u?u>0?B.forward:B.back:B.unknown});});};function c(){o=n.value;}function l(e){i.push(e);let t=()=>{let t=i.indexOf(e);t>-1&&i.splice(t,1);};return a.push(t),t}function u(){if(document.visibilityState===`hidden`){let{history:e}=window;if(!e.state)return;e.replaceState(v({},e.state,{scroll:U()}),``);}}function d(){for(let e of a)e();a=[],window.removeEventListener(`popstate`,s),window.removeEventListener(`pagehide`,u),document.removeEventListener(`visibilitychange`,u);}return window.addEventListener(`popstate`,s),window.addEventListener(`pagehide`,u),document.addEventListener(`visibilitychange`,u),{pauseListeners:c,listen:l,destroy:d}}function De(e,t,n,r=false,i=false){return {back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:i?U():null}}function Oe(e){let{history:t,location:n}=window,r={value:Te(e,n)},i={value:t.state};i.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:true,scroll:null},true);function a(r,a,o){let s=e.indexOf(`#`),c=s>-1?(n.host&&document.querySelector(`base`)?e:e.slice(s))+r:we()+e+r;try{t[o?`replaceState`:`pushState`](a,``,c),i.value=a;}catch(e){console.error(e),n[o?`replace`:`assign`](c);}}function o(e,n){a(e,v({},t.state,De(i.value.back,e,i.value.forward,true),n,{position:i.value.position}),true),r.value=e;}function s(e,n){let o=v({},i.value,t.state,{forward:e,scroll:U()});a(o.current,o,true),a(e,v({},De(r.value,e,null),{position:o.position+1},n),false),r.value=e;}return {location:r,state:i,push:s,replace:o}}function ke(e){e=V(e);let t=Oe(e),n=Ee(e,t.state,t.location,t.replace);function r(e,t=true){t||n.pauseListeners(),history.go(e);}let i=v({location:``,base:e,go:r,createHref:_e.bind(null,e)},t,n);return Object.defineProperty(i,`location`,{enumerable:true,get:()=>t.location.value}),Object.defineProperty(i,`state`,{enumerable:true,get:()=>t.state.value}),i}function Me(e){return typeof e==`string`||e&&typeof e==`object`}function Ne(e){return typeof e==`string`||typeof e==`symbol`}let W=function(e){return e[e.MATCHER_NOT_FOUND=1]=`MATCHER_NOT_FOUND`,e[e.NAVIGATION_GUARD_REDIRECT=2]=`NAVIGATION_GUARD_REDIRECT`,e[e.NAVIGATION_ABORTED=4]=`NAVIGATION_ABORTED`,e[e.NAVIGATION_CANCELLED=8]=`NAVIGATION_CANCELLED`,e[e.NAVIGATION_DUPLICATED=16]=`NAVIGATION_DUPLICATED`,e}({});const Pe=Symbol(``);(function(e){return e[e.aborted=4]=`aborted`,e[e.cancelled=8]=`cancelled`,e[e.duplicated=16]=`duplicated`,e})({});W.MATCHER_NOT_FOUND,W.NAVIGATION_GUARD_REDIRECT,W.NAVIGATION_ABORTED,W.NAVIGATION_CANCELLED,W.NAVIGATION_DUPLICATED;function G(e,t){return v(Error(),{type:e,[Pe]:true},t)}function K(e,t){return e instanceof Error&&Pe in e&&(t==null||!!(e.type&t))}let q=function(e){return e[e.Static=0]=`Static`,e[e.Param=1]=`Param`,e[e.Group=2]=`Group`,e}({});var J=function(e){return e[e.Static=0]=`Static`,e[e.Param=1]=`Param`,e[e.ParamRegExp=2]=`ParamRegExp`,e[e.ParamRegExpEnd=3]=`ParamRegExpEnd`,e[e.EscapeNext=4]=`EscapeNext`,e}(J||{});const Ie={type:q.Static,value:``},Le=/[a-zA-Z0-9_]/;function Re(e){if(!e)return [[]];if(e===`/`)return [[Ie]];if(!e.startsWith(`/`))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=J.Static,r=n,i=[],a;function o(){a&&i.push(a),a=[];}let s=0,c,l=``,u=``;function d(){l&&(n===J.Static?a.push({type:q.Static,value:l}):n===J.Param||n===J.ParamRegExp||n===J.ParamRegExpEnd?(a.length>1&&(c===`*`||c===`+`)&&t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),a.push({type:q.Param,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})):t(`Invalid state to consume buffer`),l=``);}function f(){l+=c;}for(;s<e.length;){if(c=e[s++],c===`\\`&&n!==J.ParamRegExp){r=n,n=J.EscapeNext;continue}switch(n){case J.Static:c===`/`?(l&&d(),o()):c===`:`?(d(),n=J.Param):f();break;case J.EscapeNext:f(),n=r;break;case J.Param:c===`(`?n=J.ParamRegExp:Le.test(c)?f():(d(),n=J.Static,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case J.ParamRegExp:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=J.ParamRegExpEnd:u+=c;break;case J.ParamRegExpEnd:d(),n=J.Static,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`);break}}return n===J.ParamRegExp&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}const ze=`[^/]+?`,Be={sensitive:false,strict:false,start:true,end:true};var Y=function(e){return e[e._multiplier=10]=`_multiplier`,e[e.Root=90]=`Root`,e[e.Segment=40]=`Segment`,e[e.SubSegment=30]=`SubSegment`,e[e.Static=40]=`Static`,e[e.Dynamic=20]=`Dynamic`,e[e.BonusCustomRegExp=10]=`BonusCustomRegExp`,e[e.BonusWildcard=-50]=`BonusWildcard`,e[e.BonusRepeatable=-20]=`BonusRepeatable`,e[e.BonusOptional=-8]=`BonusOptional`,e[e.BonusStrict=.7000000000000001]=`BonusStrict`,e[e.BonusCaseSensitive=.25]=`BonusCaseSensitive`,e}(Y||{});const Ve=/[.+*?^${}()[\]/\\|]/g;function He(e,t){let n=v({},Be,t),r=[],i=n.start?`^`:``,a=[],o=e.some(e=>e.some(e=>e.type===q.Param&&/\\[1-9k]/.test(e.regexp||``)));for(let t of e){let e=t.length?[]:[Y.Root];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let s=t[r],c=Y.Segment+(n.sensitive?Y.BonusCaseSensitive:0);if(s.type===q.Static)r||(i+=`/`),i+=s.value.replace(Ve,`\\$&`),c+=Y.Static;else if(s.type===q.Param){let{value:e,repeatable:n,optional:l,regexp:u}=s;a.push({name:e,repeatable:n,optional:l});let d=u||ze;if(d!==ze){c+=Y.BonusCustomRegExp;try{`${d}`;}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${d}): `+t.message)}}let f=n?`((?:${d})(?:/(?:${d}))*)`:`(${d})`,p=t[r+1],m=t[r+2];!o&&!u&&!n&&m&&m.type===q.Param&&!m.regexp&&p.type===q.Static&&(f=`([^/](?:(?!${p.value.replace(Ve,`\\$&`)})[^/])*)`),r||(f=l&&t.length<2?`(?:/${f})`:`/`+f),l&&(f+=`?`),i+=f,c+=Y.Dynamic,l&&(c+=Y.BonusOptional),n&&(c+=Y.BonusRepeatable),d===`.*`&&(c+=Y.BonusWildcard);}e.push(c);}r.push(e);}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=Y.BonusStrict;}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let s=new RegExp(i,n.sensitive?``:`i`);function c(e){let t=e.match(s),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r;}return n}function l(t){let n=``,r=false;for(let i of e){(!r||!n.endsWith(`/`))&&(n+=`/`),r=false;for(let e of i)if(e.type===q.Static)n+=e.value;else if(e.type===q.Param){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(b(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=b(c)?c.join(`/`):c;if(!l)if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=true);else throw Error(`Missing required param "${a}"`);n+=l;}}return n||`/`}return {re:s,score:r,keys:a,parse:c,stringify:l}}function Ue(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++;}return e.length<t.length?e.length===1&&e[0]===Y.Static+Y.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===Y.Static+Y.Segment?1:-1:0}function We(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=Ue(r[n],i[n]);if(e)return e;n++;}if(Math.abs(i.length-r.length)===1){if(Ge(r))return 1;if(Ge(i))return  -1}return i.length-r.length}function Ge(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const Ke={strict:false,end:true,sensitive:false};function qe(e,t,n){let r=v(He(Re(e.path),n),{record:e,parent:t,children:[],alias:[]});return t&&!r.record.aliasOf==!t.record.aliasOf&&t.children.push(r),r}function Je(e,t){let n=[],r=new Map;t=te(Ke,t);function i(e){return r.get(e)}function a(e,n,r){let i=!r,s=Xe(e);s.aliasOf=r&&r.record;let l=te(t,e),u=[s];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(Xe(v({},s,{components:r?r.record.components:s.components,path:e,aliasOf:r?r.record:s})));}let d,f;for(let t of u){let{path:u}=t;if(n&&u[0]!==`/`){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u);}if(d=qe(t,n,l),r?r.alias.push(d):(f=f||d,f!==d&&f.alias.push(d),i&&e.name&&!Qe(d)&&o(e.name)),nt(d)&&c(d),s.children){let e=s.children;for(let t=0;t<e.length;t++)a(e[t],d,r&&r.children[t]);}r=r||d;}return f?()=>{o(f);}:y}function o(e){if(Ne(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(o),t.alias.forEach(o));}else {let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name),e.children.forEach(o),e.alias.forEach(o));}}function s(){return n}function c(e){let t=et(e,n);n.splice(t,0,e),e.record.name&&!Qe(e)&&r.set(e.record.name,e);}function l(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(i=r.get(e.name),!i)throw G(W.MATCHER_NOT_FOUND,{location:e});s=i.record.name,a=v(Ye(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name)),e.params&&Ye(e.params,i.keys.map(e=>e.name))),o=i.stringify(a);}else if(e.path!=null)o=e.path,i=n.find(e=>e.re.test(o)),i&&(a=i.parse(o),s=i.record.name);else {if(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path)),!i)throw G(W.MATCHER_NOT_FOUND,{location:e,currentLocation:t});s=i.record.name,a=v({},t.params,e.params),o=i.stringify(a);}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return {name:s,path:o,params:a,matched:c,meta:$e(c)}}e.forEach(e=>a(e));function u(){n.length=0,r.clear();}return {addRoute:a,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:s,getRecordMatcher:i}}function Ye(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function Xe(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:Ze(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,`mods`,{value:{}}),t}function Ze(e){let t={},n=e.props||false;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}function Qe(e){for(;e;){if(e.record.aliasOf)return  true;e=e.parent;}return  false}function $e(e){return e.reduce((e,t)=>v(e,t.meta),{})}function et(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1;We(e,t[i])<0?r=i:n=i+1;}let i=tt(e);return i&&(r=t.lastIndexOf(i,r-1)),r}function tt(e){let t=e;for(;t=t.parent;)if(nt(t)&&We(e,t)===0)return t}function nt({record:e}){return !!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function rt(e){let t={};if(e===``||e===`?`)return t;let n=(e[0]===`?`?e.slice(1):e).split(`&`);for(let e=0;e<n.length;++e){let r=n[e].replace(C,` `),i=r.indexOf(`=`),a=j(i<0?r:r.slice(0,i)),o=i<0?null:j(r.slice(i+1));if(a in t){let e=t[a];b(e)||(e=t[a]=[e]),e.push(o);}else t[a]=o;}return t}function it(e){let t=``;for(let n in e){let r=e[n];if(n=ue(n),r==null){r!==void 0&&(t+=(t.length?`&`:``)+n);continue}(b(r)?r.map(e=>e&&k(e)):[r&&k(r)]).forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e));});}return t}function at(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=b(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r);}return t}const X=Symbol(``),ot=Symbol(``),Z=Symbol(``),st=Symbol(``),ct=Symbol(``);function Q(){let e=[];function t(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1);}}function n(){e=[];}return {add:t,list:()=>e.slice(),reset:n}}function $(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return ()=>new Promise((s,c)=>{let l=e=>{e===false?c(G(W.NAVIGATION_ABORTED,{from:n,to:t})):e instanceof Error?c(e):Me(e)?c(G(W.NAVIGATION_GUARD_REDIRECT,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s());},u=a(()=>e.call(r&&r.instances[i],t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e));})}function ft(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(!(t!==`beforeRouteEnter`&&!o.instances[e]))if(g(s)){let c=(s.__vccOpts||s)[t];c&&a.push($(c,n,r,o,e,i));}else {let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=_(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=(s.__vccOpts||s)[t];return c&&$(c,n,r,o,e,i)()}));}}return a}function mt(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>P(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>P(e,s))||i.push(s));}return [n,r,i]}function ht(t){let n=nh(Z),i=nh(st),a=iK(()=>{let e=tO(t.to);return n.resolve(e)}),o=iK(()=>{let{matched:e}=a.value,{length:t}=e,n=e[t-1],r=i.matched;if(!n||!r.length)return  -1;let o=r.findIndex(P.bind(null,n));if(o>-1)return o;let s=bt(e[t-2]);return t>1&&bt(n)===s&&r[r.length-1].path!==s?r.findIndex(P.bind(null,e[t-2])):o}),s=iK(()=>o.value>-1&&yt(i.params,a.value.params)),c=iK(()=>o.value>-1&&o.value===i.matched.length-1&&F(i.params,a.value.params));function l(e={}){if(vt(e)){let e=n[tO(t.replace)?`replace`:`push`](tO(t.to)).catch(y);return t.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>e),e}return Promise.resolve()}return {route:a,href:iK(()=>a.value.href),isActive:s,isExactActive:c,navigate:l}}function gt(e){return e.length===1?e[0]:e}const _t=nX({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:true},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:ht,setup(t,{slots:i}){let a=tf(ht(t)),{options:o}=nh(Z),s=iK(()=>({[xt(t.activeClass,o.linkActiveClass,`router-link-active`)]:a.isActive,[xt(t.exactActiveClass,o.linkExactActiveClass,`router-link-exact-active`)]:a.isExactActive}));return ()=>{let e=i.default&&gt(i.default(a));return t.custom?e:iz(`a`,{"aria-current":a.isExactActive?t.ariaCurrentValue:null,href:a.href,onClick:a.navigate,class:s.value},e)}}});function vt(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){let t=e.currentTarget.getAttribute(`target`);if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),true}}function yt(e,t){for(let n in t){let r=t[n],i=e[n];if(typeof r==`string`){if(r!==i)return  false}else if(!b(i)||i.length!==r.length||r.some((e,t)=>e.valueOf()!==i[t].valueOf()))return  false}return  true}function bt(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}const xt=(e,t,n)=>e==null?t==null?n:t:e,St=nX({name:`RouterView`,inheritAttrs:false,props:{name:{type:String,default:`default`},route:Object},compatConfig:{MODE:3},setup(t,{attrs:i,slots:a}){let o=nh(ct),s=iK(()=>t.route||o.value),l=nh(ot,0),d=iK(()=>{let e=tO(l),{matched:t}=s.value,n;for(;(n=t[e])&&!n.components;)e++;return e}),f=iK(()=>s.value.matched[d.value]);np(ot,iK(()=>d.value+1)),np(X,f),np(ct,s);let h=tk();return nS(()=>[h.value,f.value,t.name],([e,t,n],[r,i,a])=>{t&&(t.instances[n]=e,i&&i!==t&&e&&e===r&&(t.leaveGuards.size||(t.leaveGuards=i.leaveGuards),t.updateGuards.size||(t.updateGuards=i.updateGuards))),e&&t&&(!i||!P(t,i)||!r)&&(t.enterCallbacks[n]||[]).forEach(t=>t(e));},{flush:`post`}),()=>{let e=s.value,r=t.name,o=f.value,c=o&&o.components[r];if(!c)return Ct(a.default,{Component:c,route:e});let l=o.props[r],u=iz(c,v({},l?l===true?e.params:typeof l==`function`?l(e):l:null,i,{onVnodeUnmounted:e=>{e.component.isUnmounted&&(o.instances[r]=null);},ref:h}));return Ct(a.default,{Component:u,route:e})||u}}});function Ct(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}const wt=St;function Tt(e){let t=Je(e.routes,e),n=e.parseQuery||rt,r=e.stringifyQuery||it,a=e.history,o=Q(),s=Q(),c=Q(),l=tT(R),u=R;h&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let m=ee.bind(null,e=>``+e),g=ee.bind(null,de),_=ee.bind(null,j);function te(e,n){let r,i;return Ne(e)?(r=t.getRecordMatcher(e),i=n):i=e,t.addRoute(i,r)}function ne(e){let n=t.getRecordMatcher(e);n&&t.removeRoute(n);}function re(){return t.getRoutes().map(e=>e.record)}function ie(e){return !!t.getRecordMatcher(e)}function x(e,i){if(i=v({},i||l.value),typeof e==`string`){let r=pe(n,e,i.path),o=t.resolve({path:r.path},i),s=a.createHref(r.fullPath);return v(r,o,{params:_(o.params),hash:j(r.hash),redirectedFrom:void 0,href:s})}let o;if(e.path!=null)o=v({},e,{path:pe(n,e.path,i.path).path});else {let t=v({},e.params);for(let e in t)t[e]==null&&delete t[e];o=v({},e,{params:g(t)}),i.params=g(i.params);}let s=t.resolve(o,i),c=e.hash||``;s.params=m(_(s.params));let u=me$1(r,v({},e,{hash:le(c),path:s.path})),d=a.createHref(u);return v({fullPath:u,hash:c,query:r===it?at(e.query):e.query||{}},s,{redirectedFrom:void 0,href:d})}function S(e){return typeof e==`string`?pe(n,e,l.value.path):v({},e)}function C(e,t){if(u!==e)return G(W.NAVIGATION_CANCELLED,{from:t,to:e})}function w(e){return E(e)}function ae(e){return w(v(S(e),{replace:true}))}function T(e,t){let n=e.matched[e.matched.length-1];if(n&&n.redirect){let{redirect:r}=n,i=typeof r==`function`?r(e,t):r;return typeof i==`string`&&(i=i.includes(`?`)||i.includes(`#`)?i=S(i):{path:i},i.params={}),v({query:e.query,hash:e.hash,params:i.path==null?e.params:{}},i)}}function E(e,t){let n=u=x(e),i=l.value,a=e.state,o=e.force,s=e.replace===true,c=T(n,i);if(c)return E(v(S(c),{state:typeof c==`object`?v({},a,c.state):a,force:o,replace:s}),t||n);let d=n;d.redirectedFrom=t;let f;return !o&&he(r,i,n)&&(f=G(W.NAVIGATION_DUPLICATED,{to:d,from:i}),ge(i,i,true,false)),(f?Promise.resolve(f):D(d,i)).catch(e=>K(e)?K(e,W.NAVIGATION_GUARD_REDIRECT)?e:F(e):N(e,d,i)).then(e=>{if(e){if(K(e,W.NAVIGATION_GUARD_REDIRECT))return E(v({replace:s},S(e.to),{state:typeof e.to==`object`?v({},a,e.to.state):a,force:o}),t||d)}else e=O(d,i,true,s,a);return ce(d,i,e),e})}function oe(e,t){let n=C(e,t);return n?Promise.reject(n):Promise.resolve()}function se(e){let t=B.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function D(e,t){let n,[r,i,a]=mt(e,t);n=ft(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push($(r,e,t));});let c=oe.bind(null,e,t);return n.push(c),H(n).then(()=>{n=[];for(let r of o.list())n.push($(r,e,t));return n.push(c),H(n)}).then(()=>{n=ft(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push($(r,e,t));});return n.push(c),H(n)}).then(()=>{n=[];for(let r of a)if(r.beforeEnter)if(b(r.beforeEnter))for(let i of r.beforeEnter)n.push($(i,e,t));else n.push($(r.beforeEnter,e,t));return n.push(c),H(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=ft(a,`beforeRouteEnter`,e,t,se),n.push(c),H(n))).then(()=>{n=[];for(let r of s.list())n.push($(r,e,t));return n.push(c),H(n)}).catch(e=>K(e,W.NAVIGATION_CANCELLED)?e:Promise.reject(e))}function ce(e,t,n){c.list().forEach(r=>se(()=>r(e,t,n)));}function O(e,t,n,r,i){let o=C(e,t);if(o)return o;let s=t===R,c=h?history.state:{};n&&(r||s?a.replace(e.fullPath,v({scroll:s&&c&&c.scroll},i)):a.push(e.fullPath,i)),l.value=e,ge(e,t,n,s),F();}let k;function ue(){k||(k=a.listen((e,t,n)=>{if(!V.listening)return;let r=x(e),i=T(r,V.currentRoute.value);if(i){E(v(i,{replace:true,force:true}),r).catch(y);return}u=r;let o=l.value;h&&Se(be(o.fullPath,n.delta),U()),D(r,o).catch(e=>K(e,W.NAVIGATION_ABORTED|W.NAVIGATION_CANCELLED)?e:K(e,W.NAVIGATION_GUARD_REDIRECT)?(E(v(S(e.to),{force:true}),r).then(e=>{K(e,W.NAVIGATION_ABORTED|W.NAVIGATION_DUPLICATED)&&!n.delta&&n.type===z.pop&&a.go(-1,false);}).catch(y),Promise.reject()):(n.delta&&a.go(-n.delta,false),N(e,r,o))).then(e=>{e=e||O(r,o,false),e&&(n.delta&&!K(e,W.NAVIGATION_CANCELLED)?a.go(-n.delta,false):n.type===z.pop&&K(e,W.NAVIGATION_ABORTED|W.NAVIGATION_DUPLICATED)&&a.go(-1,false)),ce(r,o,e);}).catch(y);}));}let A=Q(),fe=Q(),M;function N(e,t,n){F(e);let r=fe.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function P(){return M&&l.value!==R?Promise.resolve():new Promise((e,t)=>{A.add([e,t]);})}function F(e){return M||(M=!e,ue(),A.list().forEach(([t,n])=>e?n(e):t()),A.reset()),e}function ge(t,n,r,a){let{scrollBehavior:o}=e;if(!h||!o)return Promise.resolve();let s=!r&&Ce(be(t.fullPath,0))||(a||!r)&&history.state&&history.state.scroll||null;return t3().then(()=>o(t,n,s)).then(e=>e&&ye(e)).catch(e=>N(e,t,n))}let I=e=>a.go(e),L,B=new Set,V={currentRoute:l,listening:true,addRoute:te,removeRoute:ne,clearRoutes:t.clearRoutes,hasRoute:ie,getRoutes:re,resolve:x,options:e,push:w,replace:ae,go:I,back:()=>I(-1),forward:()=>I(1),beforeEach:o.add,beforeResolve:s.add,afterEach:c.add,onError:fe.add,isReady:P,install(e){e.component(`RouterLink`,_t),e.component(`RouterView`,wt),e.config.globalProperties.$router=V,Object.defineProperty(e.config.globalProperties,`$route`,{enumerable:true,get:()=>tO(l)}),h&&!L&&l.value===R&&(L=true,w(a.location).catch(e=>{}));let t={};for(let e in R)Object.defineProperty(t,e,{get:()=>l.value[e],enumerable:true});e.provide(Z,V),e.provide(st,td(t)),e.provide(ct,l);let n=e.unmount;B.add(e),e.unmount=function(){B.delete(e),B.size<1&&(u=R,k&&k(),k=null,l.value=R,L=false,M=false),n();};}};function H(e){return e.reduce((e,t)=>e.then(()=>se(t)),Promise.resolve())}return V}function Et(){return nh(Z)}function Dt(e){return nh(st)}

const version = 1;
const source = "doing_the_PhD/README.md";
const sourceUrl = "https://github.com/shengyp/doing_the_PhD";
const updatedAt = "2024-01-03";
const stats = {"roots":8,"smallCategories":29,"thirdLevelCategories":56,"totalNodes":93,"leafNodes":74,"readmeHeadings":97,"uniqueOriginalCategories":96,"mappedOriginalCategories":96,"recordsFound":914,"articles":914,"unparsedRecords":0,"missingDates":31,"relativeLinksNormalized":15,"duplicateLinks":8,"emptyCategories":1,"strayIntroLinks":3};
const roots = /* #__PURE__ */ JSON.parse("[{\"id\":\"research-methods\",\"slug\":\"research-methods\",\"name\":\"科研方法与学术训练\",\"level\":1,\"icon\":\"🔬\",\"description\":\"从选题、读文献到做实验、写论文、投稿审稿，搭建完整科研能力。\",\"rootId\":\"\",\"parentId\":null,\"originalCategories\":[],\"children\":[{\"id\":\"topics-innovation\",\"slug\":\"topics-innovation\",\"name\":\"选题与创新\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"research-methods\",\"originalCategories\":[\"科学问题\",\"如何开个好头\",\"好的研究想法如何产生\"],\"children\":[],\"directArticleCount\":64,\"articleCount\":64},{\"id\":\"literature-reading\",\"slug\":\"literature-reading\",\"name\":\"文献阅读\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"research-methods\",\"originalCategories\":[],\"children\":[{\"id\":\"how-to-read-papers\",\"slug\":\"how-to-read-papers\",\"name\":\"如何读论文\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"literature-reading\",\"originalCategories\":[\"如何读论文\"],\"children\":[],\"directArticleCount\":14,\"articleCount\":14},{\"id\":\"arxiv\",\"slug\":\"arxiv\",\"name\":\"ArXiv\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"literature-reading\",\"originalCategories\":[\"ArXiv\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"ai-paper-survey\",\"slug\":\"ai-paper-survey\",\"name\":\"AI论文调研\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"literature-reading\",\"originalCategories\":[\"AI论文调研\"],\"children\":[],\"directArticleCount\":4,\"articleCount\":4},{\"id\":\"chinese-journals\",\"slug\":\"chinese-journals\",\"name\":\"中文期刊\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"literature-reading\",\"originalCategories\":[\"中文期刊\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"journal-evaluation\",\"slug\":\"journal-evaluation\",\"name\":\"期刊评价\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"literature-reading\",\"originalCategories\":[\"期刊评价\"],\"children\":[],\"directArticleCount\":2,\"articleCount\":2}],\"directArticleCount\":0,\"articleCount\":22},{\"id\":\"experiment-writing\",\"slug\":\"experiment-writing\",\"name\":\"实验与论文写作\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"research-methods\",\"originalCategories\":[\"如何做实验\",\"如何写论文\"],\"children\":[],\"directArticleCount\":61,\"articleCount\":61},{\"id\":\"submission-review\",\"slug\":\"submission-review\",\"name\":\"投稿与审稿\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"research-methods\",\"originalCategories\":[],\"children\":[{\"id\":\"how-to-submit\",\"slug\":\"how-to-submit\",\"name\":\"如何投论文\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"submission-review\",\"originalCategories\":[\"如何投论文\"],\"children\":[],\"directArticleCount\":9,\"articleCount\":9},{\"id\":\"how-to-rebuttal\",\"slug\":\"how-to-rebuttal\",\"name\":\"如何做Rebuttal\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"submission-review\",\"originalCategories\":[\"如何做Rebuttal\"],\"children\":[],\"directArticleCount\":2,\"articleCount\":2},{\"id\":\"how-to-review\",\"slug\":\"how-to-review\",\"name\":\"如何审论文\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"submission-review\",\"originalCategories\":[\"如何审论文\"],\"children\":[],\"directArticleCount\":5,\"articleCount\":5},{\"id\":\"peer-review\",\"slug\":\"peer-review\",\"name\":\"同行评审\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"submission-review\",\"originalCategories\":[\"同行评审\"],\"children\":[],\"directArticleCount\":6,\"articleCount\":6},{\"id\":\"review-status\",\"slug\":\"review-status\",\"name\":\"审稿状态\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"submission-review\",\"originalCategories\":[\"审稿状态\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1}],\"directArticleCount\":0,\"articleCount\":23},{\"id\":\"conferences-ecology\",\"slug\":\"conferences-ecology\",\"name\":\"会议与学术生态\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"research-methods\",\"parentId\":\"research-methods\",\"originalCategories\":[\"顶会存在的意义\",\"不可小觑的论文工厂\",\"如何做报告\"],\"children\":[],\"directArticleCount\":9,\"articleCount\":9}],\"directArticleCount\":0,\"articleCount\":179},{\"id\":\"phd-journey\",\"slug\":\"phd-journey\",\"name\":\"读博历程与心态\",\"level\":1,\"icon\":\"🎓\",\"description\":\"读博选择、过程挣扎、毕业节点与身心状态，陪你走过这段修行。\",\"rootId\":\"\",\"parentId\":null,\"originalCategories\":[],\"children\":[{\"id\":\"phd-choice\",\"slug\":\"phd-choice\",\"name\":\"读博选择\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"phd-journey\",\"originalCategories\":[\"一个执着的决定\",\"博士学位的重要性\",\"科研的价值与难度\"],\"children\":[],\"directArticleCount\":42,\"articleCount\":42},{\"id\":\"phd-process\",\"slug\":\"phd-process\",\"name\":\"读博过程\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"phd-journey\",\"originalCategories\":[],\"children\":[{\"id\":\"during-phd\",\"slug\":\"during-phd\",\"name\":\"读博期间\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"phd-process\",\"originalCategories\":[\"读博期间\"],\"children\":[],\"directArticleCount\":2,\"articleCount\":2},{\"id\":\"delayed-graduation\",\"slug\":\"delayed-graduation\",\"name\":\"延期毕业问题\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"phd-process\",\"originalCategories\":[\"延期毕业问题\"],\"children\":[],\"directArticleCount\":9,\"articleCount\":9},{\"id\":\"self-rescue-guide\",\"slug\":\"self-rescue-guide\",\"name\":\"自救指南\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"phd-process\",\"originalCategories\":[\"自救指南\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"phd-creed\",\"slug\":\"phd-creed\",\"name\":\"铮铮信条\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"phd-process\",\"originalCategories\":[\"铮铮信条\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1}],\"directArticleCount\":0,\"articleCount\":13},{\"id\":\"graduation-degree\",\"slug\":\"graduation-degree\",\"name\":\"毕业与学位\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"phd-journey\",\"originalCategories\":[],\"children\":[{\"id\":\"doctoral-thesis\",\"slug\":\"doctoral-thesis\",\"name\":\"博士学位论文\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"graduation-degree\",\"originalCategories\":[\"博士学位论文\"],\"children\":[],\"directArticleCount\":2,\"articleCount\":2},{\"id\":\"thesis-defense\",\"slug\":\"thesis-defense\",\"name\":\"学位论文答辩\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"graduation-degree\",\"originalCategories\":[\"学位论文答辩\"],\"children\":[],\"directArticleCount\":19,\"articleCount\":19},{\"id\":\"thesis-acknowledgements\",\"slug\":\"thesis-acknowledgements\",\"name\":\"学位论文致谢\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"graduation-degree\",\"originalCategories\":[\"学位论文致谢\"],\"children\":[],\"directArticleCount\":9,\"articleCount\":9},{\"id\":\"president-speeches\",\"slug\":\"president-speeches\",\"name\":\"校长演讲\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"graduation-degree\",\"originalCategories\":[\"校长演讲\"],\"children\":[],\"directArticleCount\":5,\"articleCount\":5},{\"id\":\"graduation-ceremony\",\"slug\":\"graduation-ceremony\",\"name\":\"毕业典礼\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"graduation-degree\",\"originalCategories\":[\"毕业典礼\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1}],\"directArticleCount\":0,\"articleCount\":36},{\"id\":\"life-health\",\"slug\":\"life-health\",\"name\":\"生活与健康\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"phd-journey\",\"parentId\":\"phd-journey\",\"originalCategories\":[\"博士婚姻研究\",\"贤内助\",\"身体症状\"],\"children\":[],\"directArticleCount\":7,\"articleCount\":7}],\"directArticleCount\":0,\"articleCount\":98},{\"id\":\"mentors-teams\",\"slug\":\"mentors-teams\",\"name\":\"师生与团队\",\"level\":1,\"icon\":\"🧭\",\"description\":\"如何选导师、与导师相处，以及青年教师、博士后与团队培养。\",\"rootId\":\"\",\"parentId\":null,\"originalCategories\":[],\"children\":[{\"id\":\"supervisors\",\"slug\":\"supervisors\",\"name\":\"导师\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"mentors-teams\",\"parentId\":\"mentors-teams\",\"originalCategories\":[\"博士生的导师\",\"导师招生神奇要求\",\"教授真性情\"],\"children\":[],\"directArticleCount\":15,\"articleCount\":15},{\"id\":\"student-training\",\"slug\":\"student-training\",\"name\":\"学生培养\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"mentors-teams\",\"parentId\":\"mentors-teams\",\"originalCategories\":[\"如何培养学生\"],\"children\":[],\"directArticleCount\":13,\"articleCount\":13},{\"id\":\"young-faculty\",\"slug\":\"young-faculty\",\"name\":\"青年教师\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"mentors-teams\",\"parentId\":\"mentors-teams\",\"originalCategories\":[\"青椒的苦恼\",\"青年教授\"],\"children\":[],\"directArticleCount\":34,\"articleCount\":34},{\"id\":\"postdocs\",\"slug\":\"postdocs\",\"name\":\"博士后\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"mentors-teams\",\"parentId\":\"mentors-teams\",\"originalCategories\":[\"被博士后割韭菜了没\"],\"children\":[],\"directArticleCount\":13,\"articleCount\":13}],\"directArticleCount\":0,\"articleCount\":75},{\"id\":\"careers\",\"slug\":\"careers\",\"name\":\"就业与职业发展\",\"level\":1,\"icon\":\"💼\",\"description\":\"毕业去向、学界与业界选择、校招薪酬与人才计划。\",\"rootId\":\"\",\"parentId\":null,\"originalCategories\":[],\"children\":[{\"id\":\"graduate-destinations\",\"slug\":\"graduate-destinations\",\"name\":\"毕业去向\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"careers\",\"parentId\":\"careers\",\"originalCategories\":[\"博士就业\",\"毕业生的去向\",\"校招薪酬\"],\"children\":[],\"directArticleCount\":7,\"articleCount\":7},{\"id\":\"academia-industry\",\"slug\":\"academia-industry\",\"name\":\"学界与业界\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"careers\",\"parentId\":\"careers\",\"originalCategories\":[\"学术界和工业界\",\"大厂经历\",\"技术监管\"],\"children\":[],\"directArticleCount\":12,\"articleCount\":12},{\"id\":\"talent-programs\",\"slug\":\"talent-programs\",\"name\":\"人才计划\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"careers\",\"parentId\":\"careers\",\"originalCategories\":[\"华为天才少年\",\"人才项目\"],\"children\":[],\"directArticleCount\":2,\"articleCount\":2}],\"directArticleCount\":0,\"articleCount\":21},{\"id\":\"people-ecology\",\"slug\":\"people-ecology\",\"name\":\"人物与学界生态\",\"level\":1,\"icon\":\"👥\",\"description\":\"榜样与警示、观点与见闻，看见真实而立体的学术圈。\",\"rootId\":\"\",\"parentId\":null,\"originalCategories\":[],\"children\":[{\"id\":\"role-models\",\"slug\":\"role-models\",\"name\":\"榜样人物\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"people-ecology\",\"originalCategories\":[],\"children\":[{\"id\":\"notable-people\",\"slug\":\"notable-people\",\"name\":\"牛人牛事\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"role-models\",\"originalCategories\":[\"牛人牛事\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"research-stories\",\"slug\":\"research-stories\",\"name\":\"科研故事\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"role-models\",\"originalCategories\":[\"科研故事\"],\"children\":[],\"directArticleCount\":87,\"articleCount\":87},{\"id\":\"women-scientists\",\"slug\":\"women-scientists\",\"name\":\"女性科学家\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"role-models\",\"originalCategories\":[\"女性科学家\"],\"children\":[],\"directArticleCount\":5,\"articleCount\":5},{\"id\":\"international-phds\",\"slug\":\"international-phds\",\"name\":\"洋博士们\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"role-models\",\"originalCategories\":[\"洋博士们\"],\"children\":[],\"directArticleCount\":7,\"articleCount\":7}],\"directArticleCount\":0,\"articleCount\":100},{\"id\":\"cautionary-cases\",\"slug\":\"cautionary-cases\",\"name\":\"警示事件\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"people-ecology\",\"originalCategories\":[],\"children\":[{\"id\":\"fallen-stars\",\"slug\":\"fallen-stars\",\"name\":\"英才陨落\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"cautionary-cases\",\"originalCategories\":[\"英才陨落\"],\"children\":[],\"directArticleCount\":28,\"articleCount\":28},{\"id\":\"university-corruption\",\"slug\":\"university-corruption\",\"name\":\"高校中的大老虎\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"cautionary-cases\",\"originalCategories\":[\"高校中的大老虎\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"plagiarism\",\"slug\":\"plagiarism\",\"name\":\"涉嫌抄袭\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"cautionary-cases\",\"originalCategories\":[\"涉嫌抄袭\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"misconduct-donts\",\"slug\":\"misconduct-donts\",\"name\":\"这些事不干\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"cautionary-cases\",\"originalCategories\":[\"这些事不干\"],\"children\":[],\"directArticleCount\":92,\"articleCount\":92},{\"id\":\"beast-professors\",\"slug\":\"beast-professors\",\"name\":\"叫兽\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"cautionary-cases\",\"originalCategories\":[\"叫兽\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1}],\"directArticleCount\":0,\"articleCount\":123},{\"id\":\"views-stories\",\"slug\":\"views-stories\",\"name\":\"观点与见闻\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"people-ecology\",\"originalCategories\":[],\"children\":[{\"id\":\"soul-searching\",\"slug\":\"soul-searching\",\"name\":\"灵魂拷问\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"views-stories\",\"originalCategories\":[\"灵魂拷问\"],\"children\":[],\"directArticleCount\":27,\"articleCount\":27},{\"id\":\"science-no-borders\",\"slug\":\"science-no-borders\",\"name\":\"谁说科学没有国界\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"views-stories\",\"originalCategories\":[\"谁说科学没有国界\"],\"children\":[],\"directArticleCount\":4,\"articleCount\":4},{\"id\":\"mao-quotes\",\"slug\":\"mao-quotes\",\"name\":\"毛主席话语\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"views-stories\",\"originalCategories\":[\"毛主席话语\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"xinhua-comes\",\"slug\":\"xinhua-comes\",\"name\":\"新华社来了\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"views-stories\",\"originalCategories\":[\"新华社来了\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"solemn-statements\",\"slug\":\"solemn-statements\",\"name\":\"严正声明\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"views-stories\",\"originalCategories\":[\"严正声明\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"wandering-sea\",\"slug\":\"wandering-sea\",\"name\":\"海里游荡\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"people-ecology\",\"parentId\":\"views-stories\",\"originalCategories\":[\"海里游荡\"],\"children\":[],\"directArticleCount\":6,\"articleCount\":6}],\"directArticleCount\":0,\"articleCount\":40}],\"directArticleCount\":0,\"articleCount\":263},{\"id\":\"education-admissions\",\"slug\":\"education-admissions\",\"name\":\"教育与招生\",\"level\":1,\"icon\":\"🏫\",\"description\":\"硕博招生、教育生态与教学改革，理解我们身处的教育系统。\",\"rootId\":\"\",\"parentId\":null,\"originalCategories\":[],\"children\":[{\"id\":\"admissions\",\"slug\":\"admissions\",\"name\":\"硕博招生\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"education-admissions\",\"parentId\":\"education-admissions\",\"originalCategories\":[\"准硕博学生如何准备面试\",\"我国博士研究生累积招生情况\",\"我国博士研究生培养结构\"],\"children\":[],\"directArticleCount\":30,\"articleCount\":30},{\"id\":\"education-ecology\",\"slug\":\"education-ecology\",\"name\":\"教育生态\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"education-admissions\",\"parentId\":\"education-admissions\",\"originalCategories\":[],\"children\":[{\"id\":\"gaokao-model\",\"slug\":\"gaokao-model\",\"name\":\"高考模式\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"education-admissions\",\"parentId\":\"education-ecology\",\"originalCategories\":[\"高考模式\"],\"children\":[],\"directArticleCount\":2,\"articleCount\":2},{\"id\":\"sino-us-education\",\"slug\":\"sino-us-education\",\"name\":\"中美教育\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"education-admissions\",\"parentId\":\"education-ecology\",\"originalCategories\":[\"中美教育\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"cs-major\",\"slug\":\"cs-major\",\"name\":\"CS专业\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"education-admissions\",\"parentId\":\"education-ecology\",\"originalCategories\":[\"CS专业\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"elite-school-halo\",\"slug\":\"elite-school-halo\",\"name\":\"名校光环\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"education-admissions\",\"parentId\":\"education-ecology\",\"originalCategories\":[\"名校光环\"],\"children\":[],\"directArticleCount\":0,\"articleCount\":0},{\"id\":\"university-rankings\",\"slug\":\"university-rankings\",\"name\":\"高校排行榜\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"education-admissions\",\"parentId\":\"education-ecology\",\"originalCategories\":[\"高校排行榜\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"postgraduate-fever\",\"slug\":\"postgraduate-fever\",\"name\":\"考研热潮\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"education-admissions\",\"parentId\":\"education-ecology\",\"originalCategories\":[\"考研热潮\"],\"children\":[],\"directArticleCount\":3,\"articleCount\":3},{\"id\":\"involution\",\"slug\":\"involution\",\"name\":\"有多“内卷”\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"education-admissions\",\"parentId\":\"education-ecology\",\"originalCategories\":[\"有多“内卷”\"],\"children\":[],\"directArticleCount\":6,\"articleCount\":6}],\"directArticleCount\":0,\"articleCount\":14},{\"id\":\"teaching-reform\",\"slug\":\"teaching-reform\",\"name\":\"教学改革\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"education-admissions\",\"parentId\":\"education-admissions\",\"originalCategories\":[\"教学改革\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1}],\"directArticleCount\":0,\"articleCount\":45},{\"id\":\"academic-policy\",\"slug\":\"academic-policy\",\"name\":\"学术制度与科研政策\",\"level\":1,\"icon\":\"📜\",\"description\":\"评价考核、科技政策、基金项目与人才制度，读懂科研运行的规则。\",\"rootId\":\"\",\"parentId\":null,\"originalCategories\":[],\"children\":[{\"id\":\"evaluation-assessment\",\"slug\":\"evaluation-assessment\",\"name\":\"评价与考核\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"academic-policy\",\"originalCategories\":[],\"children\":[{\"id\":\"academic-posts\",\"slug\":\"academic-posts\",\"name\":\"学术型岗位设置与评价体制\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"evaluation-assessment\",\"originalCategories\":[\"学术型岗位设置与评价体制\"],\"children\":[],\"directArticleCount\":31,\"articleCount\":31},{\"id\":\"applied-posts\",\"slug\":\"applied-posts\",\"name\":\"应用型岗位设置与评价体制\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"evaluation-assessment\",\"originalCategories\":[\"应用型岗位设置与评价体制\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"sci-tech-achievements\",\"slug\":\"sci-tech-achievements\",\"name\":\"科技成果评价\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"evaluation-assessment\",\"originalCategories\":[\"科技成果评价\"],\"children\":[],\"directArticleCount\":3,\"articleCount\":3},{\"id\":\"only-papers\",\"slug\":\"only-papers\",\"name\":\"谨慎破除“唯论文”现象\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"evaluation-assessment\",\"originalCategories\":[\"谨慎破除“唯论文”现象\"],\"children\":[],\"directArticleCount\":7,\"articleCount\":7},{\"id\":\"write-on-motherland\",\"slug\":\"write-on-motherland\",\"name\":\"把论文写在祖国大地上\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"evaluation-assessment\",\"originalCategories\":[\"把论文写在祖国大地上\"],\"children\":[],\"directArticleCount\":2,\"articleCount\":2}],\"directArticleCount\":0,\"articleCount\":44},{\"id\":\"sci-tech-policy\",\"slug\":\"sci-tech-policy\",\"name\":\"科技政策与法规\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"academic-policy\",\"originalCategories\":[],\"children\":[{\"id\":\"policy-comparison\",\"slug\":\"policy-comparison\",\"name\":\"科技制度对比\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"sci-tech-policy\",\"originalCategories\":[\"科技制度对比\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"national-sci-tech-policy\",\"slug\":\"national-sci-tech-policy\",\"name\":\"国家科技部政策\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"sci-tech-policy\",\"originalCategories\":[\"国家科技部政策\"],\"children\":[],\"directArticleCount\":16,\"articleCount\":16},{\"id\":\"foreign-sci-tech-policy\",\"slug\":\"foreign-sci-tech-policy\",\"name\":\"国外科技部政策\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"sci-tech-policy\",\"originalCategories\":[\"国外科技部政策\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"teachers-law\",\"slug\":\"teachers-law\",\"name\":\"教师法\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"sci-tech-policy\",\"originalCategories\":[\"教师法\"],\"children\":[],\"directArticleCount\":2,\"articleCount\":2},{\"id\":\"teachers-welfare\",\"slug\":\"teachers-welfare\",\"name\":\"教师待遇\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"sci-tech-policy\",\"originalCategories\":[\"教师待遇\"],\"children\":[],\"directArticleCount\":7,\"articleCount\":7}],\"directArticleCount\":0,\"articleCount\":27},{\"id\":\"funds-projects\",\"slug\":\"funds-projects\",\"name\":\"基金与项目\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"academic-policy\",\"originalCategories\":[],\"children\":[{\"id\":\"nsfc\",\"slug\":\"nsfc\",\"name\":\"国家自然科学基金\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"funds-projects\",\"originalCategories\":[\"国家自然科学基金\"],\"children\":[],\"directArticleCount\":124,\"articleCount\":124},{\"id\":\"national-key-rd\",\"slug\":\"national-key-rd\",\"name\":\"国家重点研发计划\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"funds-projects\",\"originalCategories\":[\"国家重点研发计划\"],\"children\":[],\"directArticleCount\":2,\"articleCount\":2},{\"id\":\"major-research-plans\",\"slug\":\"major-research-plans\",\"name\":\"重大研究计划\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"funds-projects\",\"originalCategories\":[\"重大研究计划\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"project-application\",\"slug\":\"project-application\",\"name\":\"课题申报\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"funds-projects\",\"originalCategories\":[\"课题申报\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1},{\"id\":\"research-funding\",\"slug\":\"research-funding\",\"name\":\"科研经费管理\",\"level\":3,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"funds-projects\",\"originalCategories\":[\"科研经费管理\"],\"children\":[],\"directArticleCount\":6,\"articleCount\":6}],\"directArticleCount\":0,\"articleCount\":134},{\"id\":\"talent-institutions\",\"slug\":\"talent-institutions\",\"name\":\"人才与机构\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"academic-policy\",\"parentId\":\"academic-policy\",\"originalCategories\":[\"青年科技人才政策\",\"智能技术实验室\"],\"children\":[],\"directArticleCount\":9,\"articleCount\":9}],\"directArticleCount\":0,\"articleCount\":214},{\"id\":\"local-policy\",\"slug\":\"local-policy\",\"name\":\"地方政策与活动\",\"level\":1,\"icon\":\"🗺️\",\"description\":\"重庆科技发展、农业政策与大型活动，关注地方科研实践。\",\"rootId\":\"\",\"parentId\":null,\"originalCategories\":[],\"children\":[{\"id\":\"chongqing-science\",\"slug\":\"chongqing-science\",\"name\":\"重庆科技发展\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"local-policy\",\"parentId\":\"local-policy\",\"originalCategories\":[\"重庆发展战略\",\"重庆市科技政策\",\"科学城建设\"],\"children\":[],\"directArticleCount\":16,\"articleCount\":16},{\"id\":\"agriculture-policy\",\"slug\":\"agriculture-policy\",\"name\":\"农业政策\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"local-policy\",\"parentId\":\"local-policy\",\"originalCategories\":[\"农业发展政策\"],\"children\":[],\"directArticleCount\":2,\"articleCount\":2},{\"id\":\"big-events\",\"slug\":\"big-events\",\"name\":\"大型活动\",\"level\":2,\"icon\":\"\",\"description\":\"\",\"rootId\":\"local-policy\",\"parentId\":\"local-policy\",\"originalCategories\":[\"成都大运会\"],\"children\":[],\"directArticleCount\":1,\"articleCount\":1}],\"directArticleCount\":0,\"articleCount\":19}]");
const taxonomyData = {
  version,
  source,
  sourceUrl,
  updatedAt,
  stats,
  roots,
};

/** Normalised, immutable copy of the generated taxonomy. */
const TAXONOMY = taxonomyData;
const ROOTS = taxonomyData.roots;

const nodeById = new Map();
const pathById = new Map();

function walk(node, parentPath) {
  nodeById.set(node.id, node);
  const currentPath = [
    ...parentPath,
    { id: node.id, slug: node.slug, name: node.name, level: node.level },
  ];
  pathById.set(node.id, currentPath);
  for (const child of node.children || []) walk(child, currentPath);
}

for (const root of ROOTS) walk(root, []);

function getNode(id) {
  return nodeById.get(id) || null
}

function getNodePath(id) {
  return pathById.get(id) || []
}

function isLeaf(node) {
  return !!node && (!node.children || node.children.length === 0)
}

function getLeafIds(node) {
  if (!node) return []
  if (isLeaf(node)) return [node.id]
  const result = [];
  for (const child of node.children) result.push(...getLeafIds(child));
  return result
}

/** Full taxonomy payload (tree + stats), matching GET /api/taxonomy. */
function taxonomy() {
  return TAXONOMY
}

const articlesData = /* #__PURE__ */ JSON.parse("[{\"id\":\"art-0001\",\"title\":\"“水哥”王昱珩：本以为他前半生够“狂”了，没曾想现在更牛气！\",\"url\":\"https://www.toutiao.com/article/7322404171284775460/?app=news_article&timestamp=1704949544&use_new_style=1&req_id=20240111130543C618E6E664FECF54AA99&group_id=7322404171284775460&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=178e1f2c-c1eb-4aa0-9f82-6d95e37c3299&source=m_redirect\",\"date\":\"2024-01-10\",\"extras\":[],\"originalCategory\":\"牛人牛事\",\"nodeId\":\"notable-people\"},{\"id\":\"art-0002\",\"title\":\"ICLR 2024 再现抄袭风波！原作者发帖实锤:过半方法都抄了\",\"url\":\"https://mp.weixin.qq.com/s/BDi5ZwZqrDEjy3ZvOZVVdg\",\"date\":\"2023-10-27\",\"extras\":[],\"originalCategory\":\"涉嫌抄袭\",\"nodeId\":\"plagiarism\"},{\"id\":\"art-0003\",\"title\":\"IEEE首位华人主席：让年轻人知道，职业晋升，靠和人喝酒没用\",\"url\":\"https://mp.weixin.qq.com/s/XVrMKSk0onieEb-VpbfjTw\",\"date\":\"2023-10-30\",\"extras\":[],\"originalCategory\":\"铮铮信条\",\"nodeId\":\"phd-creed\"},{\"id\":\"art-0004\",\"title\":\"高考地狱模式是哪个省？\",\"url\":\"https://mp.weixin.qq.com/s/gAKif2RKjs4sqJSYkGIkcA\",\"date\":\"2021-06-25\",\"extras\":[],\"originalCategory\":\"高考模式\",\"nodeId\":\"gaokao-model\"},{\"id\":\"art-0005\",\"title\":\"高考如何填报志愿？一份最全人工智能专业填报指南请收好\",\"url\":\"https://mp.weixin.qq.com/s/BJnMHfD4i6BTrTt0sz9u7A\",\"date\":\"2021-06-26\",\"extras\":[],\"originalCategory\":\"高考模式\",\"nodeId\":\"gaokao-model\"},{\"id\":\"art-0006\",\"title\":\"哈佛终身教授丘成桐：说中国学生基础好，是自我麻醉\",\"url\":\"https://mp.weixin.qq.com/s/s-BOaSCGH10uDr4L7y3J4A\",\"date\":\"2021-10-16\",\"extras\":[],\"originalCategory\":\"中美教育\",\"nodeId\":\"sino-us-education\"},{\"id\":\"art-0007\",\"title\":\"一份北大信科内部流传的 “CS 自救指南”（无广推荐）\",\"url\":\"https://mp.weixin.qq.com/s/GqVtvTBlY3ICcX5eaKuXFA\",\"date\":\"2021-12-22\",\"extras\":[],\"originalCategory\":\"自救指南\",\"nodeId\":\"self-rescue-guide\"},{\"id\":\"art-0008\",\"title\":\"时隔16年，Science再次发布“全世界最前沿的125个科学问题”！\",\"url\":\"https://mp.weixin.qq.com/s/2KGyDH0WF58xbDVjoGHpfA\",\"date\":\"2021-04-11\",\"extras\":[],\"originalCategory\":\"科学问题\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0009\",\"title\":\"留美10年计算机科学博士观察：科技公司裁员潮下，CS仍是值得选择的好专业\",\"url\":\"https://mp.weixin.qq.com/s/wQT8_vG3aocIho4H4Js77g\",\"date\":\"2024-02-15\",\"extras\":[],\"originalCategory\":\"CS专业\",\"nodeId\":\"cs-major\"},{\"id\":\"art-0010\",\"title\":\"我为什么读博， 以及我为什么不读博？这是个问题！\",\"url\":\"https://mp.weixin.qq.com/s/aI6aXi1ujInRmFqCWV3NVA\",\"date\":\"2020-12-31\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0011\",\"title\":\"要不要读博？机器学习博五学生和强化学习博士展开了一场battle\",\"url\":\"https://mp.weixin.qq.com/s/L57qcEXiYNc1Thvu6hOtIw\",\"date\":\"2020-11-30\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0012\",\"title\":\"读博意味着什么？如何趟过这个坑，Suzan这几页slides给你指南下\",\"url\":\"https://mp.weixin.qq.com/s/v6vGNV4eAAcApb0b2h_Xgg\",\"date\":\"2020-11-26\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0013\",\"title\":\"我为什么读博， 以及我为什么不读博？这是个问题！\",\"url\":\"https://mp.weixin.qq.com/s/v6vGNV4eAAcApb0b2h_Xgg\",\"date\":\"2020-11-05\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0014\",\"title\":\"什么才是读博的真正理由？\",\"url\":\"https://mp.weixin.qq.com/s/mR-Zck1w8Vpn2tKbcIxowQ\",\"date\":\"2020-09-06\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0015\",\"title\":\"做导师的第一届博士好不好？\",\"url\":\"https://www.zhihu.com/question/339449769/answer/1419213630?utm_source=wechat_session&utm_medium=social&utm_oi=675293261783109632\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0016\",\"title\":\"本硕双非决战985博士，一战失败，二战成名！\",\"url\":\"https://mp.weixin.qq.com/s/SvQysj1ilCqheXzswlGnhg\",\"date\":\"2020-08-13\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0017\",\"title\":\"一位疫情期间上岸博士的经验分享\",\"url\":\"https://mp.weixin.qq.com/s/X3Kx36XtObJsJmvMyFsp0A\",\"date\":\"2020-08-06\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0018\",\"title\":\"读博士需要什么品质和心态？到底什么样的人适合读博士？\",\"url\":\"https://mp.weixin.qq.com/s/N29_KR6XvTn4vIiPoqwz-A\",\"date\":\"2020-06-27\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0019\",\"title\":\"【学术相关】国内考博需要怎么准备？难度大吗？有什么建议？\",\"url\":\"https://mp.weixin.qq.com/s/3jNnBnUP44Xh49NDaOayOg\",\"date\":\"2021-02-06\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0020\",\"title\":\"4位女博士总结的经验：什么性格的人适合考博？\",\"url\":\"https://mp.weixin.qq.com/s/DagpVV7P9_og-Y4aIjLLoQ\",\"date\":\"2021-02-12\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0021\",\"title\":\"为什么鼓励你读博士？自南大毕业后，我目睹了读博的千姿百态……\",\"url\":\"https://mp.weixin.qq.com/s/sLaxNRobwzlwf64xrnCLHQ\",\"date\":\"2021-03-08\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0022\",\"title\":\"我的考博故事：选择大于努力，一位好导师的助力\",\"url\":\"https://mp.weixin.qq.com/s/VLVJO8f7Oz-TACQO9fHxHQ\",\"date\":\"2021-03-10\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0023\",\"title\":\"博士研究生自我放弃指南\",\"url\":\"https://mp.weixin.qq.com/s/PHRzhBI-YL2pSSYHLMn70g\",\"date\":\"2021-03-14\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0024\",\"title\":\"“现在申博士，一定要搞好计划书！”\",\"url\":\"https://mp.weixin.qq.com/s/EAvIwNdLsa7be5Hvaa-Cyw\",\"date\":\"2021-03-14\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0025\",\"title\":\"为什么鼓励你读博士？自南大毕业后，我目睹了读博的千姿百态\",\"url\":\"https://mp.weixin.qq.com/s/dFRT7qf_8cLwGdAJPFDm6A\",\"date\":\"2021-03-22\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0026\",\"title\":\"攻读数据科学硕士学位必须考虑的5个因素\",\"url\":\"https://mp.weixin.qq.com/s/8toc4mwmS2AHvreEQRMauw\",\"date\":\"2021-03-27\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0027\",\"title\":\"【科研经验】刚读博士想退学？如何避免博士毕业不了？\",\"url\":\"https://mp.weixin.qq.com/s/xLCuWxjx_UhcrgbDobkrZw\",\"date\":\"2021-05-02\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0028\",\"title\":\"【学术相关】直博和读完硕士再读博，在能力上的差距有多大？\",\"url\":\"https://mp.weixin.qq.com/s/LdW9_OewUJMBDyeFGoQbEw\",\"date\":\"2021-05-17\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0029\",\"title\":\"读博士需要什么品质和能力？到底什么样的人适合读博士？\",\"url\":\"https://mp.weixin.qq.com/s/1WCNR0LSNbscVzCSV5DWrA\",\"date\":\"2021-06-12\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0030\",\"title\":\"如何做好“学术自荐”，这里有五点建议！\",\"url\":\"https://mp.weixin.qq.com/s/XW8MoPGj6LPP--LACCn3sQ\",\"date\":\"2021-06-19\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0031\",\"title\":\"读博，我想好了！\",\"url\":\"https://zhuanlan.zhihu.com/p/383411366?utm_source=wechat_session&utm_medium=social&utm_oi=38273409875968&s_r=0\",\"date\":\"2021-06-24\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0032\",\"title\":\"目睹太多读博惨案之后，清华姚班助理教授写了个读博决策树\",\"url\":\"https://mp.weixin.qq.com/s/WXh1-V7nGORW3aFEz42axQ\",\"date\":\"2021-06-24\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0033\",\"title\":\"35岁那年，没有躺平，做了最重要的决定：读博士！\",\"url\":\"https://mp.weixin.qq.com/s/SZY64A5QMBDcULZFkGD4dQ\",\"date\":\"2021-06-30\",\"extras\":[{\"label\":\"十年树木\",\"url\":\"https://mp.weixin.qq.com/s/MWwNBIBmev0DNIBZBX-Qsg\",\"type\":\"相关\"}],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0034\",\"title\":\"读博是一场肖申克的救赎？那些我读博之后才明白的道理！\",\"url\":\"https://mp.weixin.qq.com/s/nc0UEp0UAGyJi3Pqfra15w\",\"date\":\"2021-06-30\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0035\",\"title\":\"想好入坑读博？CMU- Balter教授这份申请计算机博士指南，帮你想清楚\",\"url\":\"https://www.cs.cmu.edu/~harchol/gradschooltalk.pdf\",\"date\":\"2014\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://mp.weixin.qq.com/s/Ec66Pf3D5_hN1mPW8fA01g\",\"type\":\"Report\"}],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0036\",\"title\":\"博士延期的我，女友已经是副教授了\",\"url\":\"https://mp.weixin.qq.com/s/3VLEw3ZJMv-HIqiR8fwKEA\",\"date\":\"2021-08-14\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0037\",\"title\":\"Nature：希望你在读博士之初就能知道的 20 件事\",\"url\":\"https://mp.weixin.qq.com/s/_qY8Yxh79P1tqPmNwpg5Iw\",\"date\":\"2021-08-15\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0038\",\"title\":\"美国顶尖大学的博士是怎样练成的？\",\"url\":\"https://mp.weixin.qq.com/s/75e546cOzdFYeQPnFsZ7hw\",\"date\":\"2021-10-20\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0039\",\"title\":\"美“每周的运动必不可少” 有哪些东西是你读博士以后才懂的？\",\"url\":\"https://mp.weixin.qq.com/s/erlCqwtTRUwUstGMprMT5g\",\"date\":\"2022-03-19\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0040\",\"title\":\"博士入坑必读教材-《A-Z博士（PhD）顺利毕业必读指南》新书免费分享\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/book/The_A-Z_of_the_Phd_Trajectory.pdf\",\"date\":\"2022-04-11\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://mp.weixin.qq.com/s/siwSoapCfI20Sa7i-faiwQ\",\"type\":\"Report\"}],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0041\",\"title\":\"犹豫是否读个博士？这里综合前途、家庭、爱好帮你分析下~\",\"url\":\"https://mp.weixin.qq.com/s/_wlKYSkESHkLWeueU13Ayw\",\"date\":\"2022-05-03\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0042\",\"title\":\"读博士可能后悔四年，不读博士可能后悔一辈子\",\"url\":\"https://mp.weixin.qq.com/s/9hNl7FPEKBhPM4x0XdkzBQ\",\"date\":\"2022-05-18\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0043\",\"title\":\"博士学位真的那么重要吗？上交大博士亲述科研心路，获4万高赞\",\"url\":\"https://www.toutiao.com/article/7086361789520429601/?app=news_article&timestamp=1654753462&use_new_style=1&req_id=20220609134421010158167134233BB555&group_id=7086361789520429601&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=f584f801-7885-4728-b736-38a881564891&source=m_redirect&wid=1654830597122\",\"date\":\"2022-04-14\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0044\",\"title\":\"行业现状令人失望，工作之后我又回到UC伯克利读博了\",\"url\":\"https://mp.weixin.qq.com/s/KW2hFdvitKYtmIiKmwANAw\",\"date\":\"2022-07-19\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0045\",\"title\":\"清华姚班教授: 「读博，你真的想好了吗？」与 UIUC 王鸿伟「读博，我想好了！」\",\"url\":\"https://mp.weixin.qq.com/s/6kXKWCOgLutXl6quzJbkBw\",\"date\":\"2022-07-23\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0046\",\"title\":\"【视频版】 辞职考研读博？年龄收入焦虑怎么办？\",\"url\":\"https://mp.weixin.qq.com/s/bCuQ9RdA84c63KFMsODw1Q\",\"date\":\"2022-08-10\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0047\",\"title\":\"工作20年，大龄青年去MIT读博：从经济读到航天\",\"url\":\"https://mp.weixin.qq.com/s/B4H6WfCe0VI6tQkIIaN0yA\",\"date\":\"2022-08-18\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0048\",\"title\":\"为什么鼓励你读博士？自南大毕业后，我目睹了读博的千姿百态\",\"url\":\"https://mp.weixin.qq.com/s/anksGByVDQbw9znCsCrhww\",\"date\":\"2022-08-22\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0049\",\"title\":\"2023 年，陆奇给 20、30、40 岁年轻人的建议\",\"url\":\"https://mp.weixin.qq.com/s/rxaCL1IoMe74o6LMFywQ-g\",\"date\":\"2023-05-23\",\"extras\":[],\"originalCategory\":\"一个执着的决定\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0050\",\"title\":\"鸡汤 | 一篇所有研究生都该读的好文：阳光温热 科研静好\",\"url\":\"https://mp.weixin.qq.com/s/sPHPpKpza8n7a0zKG8rIhA\",\"date\":\"2020-11-06\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0051\",\"title\":\"985高校教授：给初涉科研同学的八条建议\",\"url\":\"https://mp.weixin.qq.com/s/AgnVuuthhakib5PbZuOIyA\",\"date\":\"2020-10-07\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0052\",\"title\":\"博士真正搞科研的姿势，是这样的丨知乎高赞\",\"url\":\"https://mp.weixin.qq.com/s/euKaG52OKGXHjklGFuU_6w\",\"date\":\"2020-10-03\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0053\",\"title\":\"避免掉坑里！佐治亚理工21页优雅读博指南\",\"url\":\"https://mp.weixin.qq.com/s/gT74rhpLfZRwG7LSnRwB_g\",\"date\":\"2020-10-02\",\"extras\":[{\"label\":\"下载\",\"url\":\"https://docs.google.com/document/d/11D3kHElzS2HQxTwPqcaTnU5HCJ8WGE5brTXI4KLf4dM/edit\",\"type\":\"下载\"}],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0054\",\"title\":\"你准备好做个合格的科研汪了吗？\",\"url\":\"https://mp.weixin.qq.com/s/XNxAoL5GrXDOXGp7HiSbTw\",\"date\":\"2020-09-28\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0055\",\"title\":\"导师神总结：读博失败的10个作死大法\",\"url\":\"https://mp.weixin.qq.com/s/nFacyLoUfYA3W4M7OVvshw\",\"date\":\"2020-09-13\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0056\",\"title\":\"读博，每天要不要工作十二小时\",\"url\":\"https://mp.weixin.qq.com/s/Rsf_iA_bqGBj6y9EA1PucQ\",\"date\":\"2020-09-13\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0057\",\"title\":\"张启发院士给自己博士生写的一封信\",\"url\":\"https://mp.weixin.qq.com/s/xLrzJvcupQeCVrVj5_-02w\",\"date\":\"2020-09-11\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0058\",\"title\":\"郝清杰｜博士生培养的跨界反思\",\"url\":\"https://mp.weixin.qq.com/s/dHGgjc-EMVCAXJL1n-zWDQ\",\"date\":\"2020-09-08\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0059\",\"title\":\"21页博士生存指南，佐治亚理工助理教授亲自撰写，有志读研的看过来\",\"url\":\"https://mp.weixin.qq.com/s/5Hq_kXFe3ZZQPpzdfe7AZw\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0060\",\"title\":\"博士生的成功秘诀何在？学者：主要看老板！\",\"url\":\"https://mp.weixin.qq.com/s/--VHZjNBge130flqtPq-SQ\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0061\",\"title\":\"一位导师写给自己的研究生：关于研究规划、学术入门、论文署名、师生关系等\",\"url\":\"https://mp.weixin.qq.com/s/dHGgjc-EMVCAXJL1n-zWDQ\",\"date\":\"2020-08-31\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0062\",\"title\":\"施一公：如何成为一名优秀的博士生？\",\"url\":\"https://mp.weixin.qq.com/s/vIlwqtqBWiQNxsLLsSMblg\",\"date\":\"2020-08-28\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0063\",\"title\":\"如何规划自己的博士五年生活？\",\"url\":\"https://mp.weixin.qq.com/s/CK9VuozM4Ot23sz2VGAkDQ\",\"date\":\"2020-08-14\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0064\",\"title\":\"顶会最佳论文奖得主：初入科研领域，如何正确做科研？\",\"url\":\"https://mp.weixin.qq.com/s/nMpERKYOmNhLNQrXUxcBfA\",\"date\":\"2020-08-06\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0065\",\"title\":\"科研新手入门初探\",\"url\":\"https://mp.weixin.qq.com/s/BnKESACUwSOOff2y4tWVCw\",\"date\":\"2020-07-06\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0066\",\"title\":\"[ICLR 2020] Tips for prospective and early-stage PhD students (如何读一个成功的机器学习博士)\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/report/Tips_for_prospective_and_early-stage_PhD_students.pdf\",\"date\":\"2020-05-02\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0067\",\"title\":\"Twenty things I wish I’d known when I started my PhD\",\"url\":\"https://www.nature.com/articles/d41586-018-07332-x\",\"date\":\"\",\"extras\":[{\"label\":\"这20件事，我真希望我读博前就知道\",\"url\":\"https://mp.weixin.qq.com/s/tJ93cun139eDiOCEzQkN2g\",\"type\":\"相关\"}],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0068\",\"title\":\"Doing the PhD\",\"url\":\"https://port.sas.ac.uk/mod/book/view.php?id=1553&chapterid=1444\",\"date\":\"\",\"extras\":[{\"label\":\"如何入坑PhD？这份读博指南教你如何做笔记、整理参考书目、管理时间、如何写作、对自己和导师合理预期\",\"url\":\"https://mp.weixin.qq.com/s/KslzBsIINqhmCLR9xgcH2g\",\"type\":\"相关\"}],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0069\",\"title\":\"Making a Positive Start to Your PhD or Professional Doctorate (为读博入坑开个好头)\",\"url\":\"https://3b019afd-1feb-4a2f-85e6-8dceac7c66ea.filesusr.com/ugd/489d73_620fda29be1542549ad753cbc8df8ebe.pdf\",\"date\":\"2020-07-01\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0070\",\"title\":\"Advice to PhD students (读博士有风险？这43条建议为你指向希望的彼岸)\",\"url\":\"https://www.ncbs.res.in/sites/default/files/users/sandhyab/PhDstudents.pdf\",\"date\":\"2017-12-14\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0071\",\"title\":\"Ten Simple Rules for Finishing your PhD\",\"url\":\"https://journals.plos.org/ploscompbiol/article/file?id=10.1371/journal.pcbi.1003954&type=printable\",\"date\":\"2014-12\",\"extras\":[{\"label\":\"这十条简单法则帮助你博士顺利毕业 (附全文)\",\"url\":\"https://www.zhuanzhi.ai/document/44cfcc98671ce015a410b339aa9e80a3\",\"type\":\"相关\"}],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0072\",\"title\":\"博士生“生存法则”17条！\",\"url\":\"https://mp.weixin.qq.com/s/SddErcqWERnJ7jxmFH9E4g\",\"date\":\"2021-02-16\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0073\",\"title\":\"博士生应被看作学者还是学生？中美对比分析！\",\"url\":\"https://mp.weixin.qq.com/s/BiqBnkBcCzAaNl1TlUeBQg\",\"date\":\"2021-03-16\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0074\",\"title\":\"机器学习博士自救指南（严肃者慎入）\",\"url\":\"https://mp.weixin.qq.com/s/qKEbBp_9FJZE6KdlWMz2hw\",\"date\":\"2021-03-31\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0075\",\"title\":\"爱可可老师：一个研究生的自我修养！\",\"url\":\"https://mp.weixin.qq.com/s/jScYc1EcnplZjP3_YVYnsg\",\"date\":\"2021-04-22\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0076\",\"title\":\"99岁杨振宁寄语青年学子：要清楚方向、选对方向\",\"url\":\"https://mp.weixin.qq.com/s/S2xrDMN5AWJ88z7CnjKIJg\",\"date\":\"2021-04-26\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0077\",\"title\":\"直博和读完硕士再读博，在能力上的差距有多大？\",\"url\":\"https://mp.weixin.qq.com/s/ByvYvguOToP9dRVr9Itsyw\",\"date\":\"2021-05-25\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0078\",\"title\":\"研究生期间如何成为科研大佬？\",\"url\":\"https://mp.weixin.qq.com/s/dcy9w-KjP3TgFKikQbn02w\",\"date\":\"2021-09-07\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0079\",\"title\":\"如何做好科研？10篇顶会paper，入选微软学者，上海交大吴齐天的科研思考！\",\"url\":\"https://mp.weixin.qq.com/s/Qd1WZLiLhZF85y_dpfvIqA\",\"date\":\"2021-11-07\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0080\",\"title\":\"姚期智演讲实录：做研究最好的方法是提出深刻、大胆和关键性的问题\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/report/%E5%A7%9A%E6%9C%9F%E6%99%BA%E6%BC%94%E8%AE%B2%E5%AE%9E%E5%BD%95%EF%BC%9A%E5%81%9A%E7%A0%94%E7%A9%B6%E6%9C%80%E5%A5%BD%E7%9A%84%E6%96%B9%E6%B3%95%E6%98%AF%E6%8F%90%E5%87%BA%E6%B7%B1%E5%88%BB%E3%80%81%E5%A4%A7%E8%83%86%E5%92%8C%E5%85%B3%E9%94%AE%E6%80%A7%E7%9A%84%E9%97%AE%E9%A2%98.pdf\",\"date\":\"2021-11\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0081\",\"title\":\"【学术人生】读博五年！我总结出了7条帮你「少走弯路」的真理！\",\"url\":\"https://mp.weixin.qq.com/s/mkoHnfJQkhiseDX-7oRS5Q\",\"date\":\"2022-02-05\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0082\",\"title\":\"机器学习博士在获得学位之前需要掌握的九种工具！\",\"url\":\"https://mp.weixin.qq.com/s/xVZuUWWUuRRsGcGxnkDy_g\",\"date\":\"2022-02-20\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0083\",\"title\":\"如何搞砸你的学术研究之路？图灵奖伯克利教授David Patterson经典报告让你避坑，附视频与报告\",\"url\":\"https://mp.weixin.qq.com/s/KDss_ap1ar8bnrtqDBMVvw\",\"date\":\"2022-02-23\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://people.eecs.berkeley.edu/~pattrsn/talks/BadCareer.pdf\",\"type\":\"Report\"},{\"label\":\"Video\",\"url\":\"https://finder.video.qq.com/251/20302/stodownload?encfilekey=Cvvj5Ix3eez3Y79SxtvVL0L7CkPM6dFibFeI6caGYwFGtHmjn3IFwsEyDO9cWZzW1dw7GuUNgM9bvDBe1iadqDiab4slj4fBdiaSPpAvMiaH9YUzeEqKUOjanzWGsWfpltxTSbRAvlribfrl7IXHQ43WaEsg&token=AxricY7RBHdVyd75w0drSTtjz9f25y2SibyQNBTIxiasg6eIX4nKdr65dspfn0ydtfrwMEUv8ibgjhw&idx=1&adaptivelytrans=943&bizid=1023&dotrans=2991&hy=SH&m=824da4ab1becdf974b789b979d37310d&scene=0&t=1\",\"type\":\"Video\"}],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0084\",\"title\":\"钱颖一：从清华学生身上，我发现了这7个普遍现象……\",\"url\":\"https://mp.weixin.qq.com/s/CV0VPJwb4QW7sGFJglKisA\",\"date\":\"2022-02-22\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0085\",\"title\":\"吴恩达知乎问答：如何系统学习机器学习？\",\"url\":\"https://mp.weixin.qq.com/s/Gx05WDzIaGkBNlptD7KIyg\",\"date\":\"2022-04-10\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0086\",\"title\":\"读博期间应该明确的50件事！\",\"url\":\"https://mp.weixin.qq.com/s/U8O-MgZ3K9pqLpcXWDwsXw\",\"date\":\"2022-05-02\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0087\",\"title\":\"Nature专栏：博士生合理管理时间，走出泥潭\",\"url\":\"https://mp.weixin.qq.com/s/8s8_ARM4Cm4Hnvo-f2Ttnw\",\"date\":\"2022-04-06\",\"extras\":[],\"originalCategory\":\"如何开个好头\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0088\",\"title\":\"我有一个顶会idea还没做实验，NeurIPS：先占坑再实验！\",\"url\":\"https://mp.weixin.qq.com/s/T4aRAHJILLZZ2CSd_m6wWw\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0089\",\"title\":\"清华黄民烈：本科生如何做出好的科研\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/report/undergrad-res.pdf\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0090\",\"title\":\"清华刘知远： 好的研究想法从哪里来\",\"url\":\"https://mp.weixin.qq.com/s/88mrVSz1JA0FB2-5toWCSg\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0091\",\"title\":\"How to do Research\",\"url\":\"https://dspace.mit.edu/bitstream/handle/1721.1/41487/AI_WP_316.pdf\",\"date\":\"\",\"extras\":[{\"label\":\"2万字超长干货论文，MIT人工智能实验室：如何做研究？\",\"url\":\"https://www.wxnmh.com/thread-5926286.htm\",\"type\":\"相关\"}],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0092\",\"title\":\"周志华：如何做研究，如何写论文\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/report/%E5%A6%82%E4%BD%95%E5%81%9A%E7%A0%94%E7%A9%B6-%E5%A6%82%E4%BD%95%E5%86%99%E8%AE%BA%E6%96%87.pdf\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0093\",\"title\":\"An Introduction to your Research Journey at Otago\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/tutorials/An_Introduction_to_your_Research_Journey_at_Otago.pdf\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0094\",\"title\":\"信息图汇总： 挖掘优秀研究问题的6种方法、科研论文要素、如何阅读期刊文章\",\"url\":\"https://mp.weixin.qq.com/s/JlFnO9N92oQs2PqUE2WVfQ\",\"date\":\"2019-08-19\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0095\",\"title\":\"施一公：如何一个通宵写出「Nature」文章\",\"url\":\"https://www.sohu.com/a/240043800_773043\",\"date\":\"2019-07-08\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0096\",\"title\":\"原来搞科研的都是段子手，哈哈哈哈哈哈哈…\",\"url\":\"https://mp.weixin.qq.com/s/502_dP6StAaPki770-BYSA\",\"date\":\"2021-02-12\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0097\",\"title\":\"做科研不顺？研毕？导师解密研究生时间管理\",\"url\":\"https://mp.weixin.qq.com/s/Ro6G_pSK1LBby7dIvydq5Q\",\"date\":\"2021-03-19\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0098\",\"title\":\"How to Look for Ideas in Computer Science Research\",\"url\":\"https://medium.com/digital-diplomacy/how-to-look-for-ideas-in-computer-science-research-7a3fa6f4696f\",\"date\":\"2021-01-04\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0099\",\"title\":\"如何做出牛的研究？GAT作者DeepMind研究科学家Petar谈论自己读博科研经验，为您指点一二\",\"url\":\"https://mp.weixin.qq.com/s/XqpYda2hX_TCPfuTPk2vdg\",\"date\":\"2021-04-27\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0100\",\"title\":\"第一：做学位论文期间，不要有任何度假休息的打算；第二，导师错的时候不多；第三……\",\"url\":\"https://mp.weixin.qq.com/s/LbenjoZyKOqitmKbkeflSg\",\"date\":\"2021-05-18\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0101\",\"title\":\"四位博士分享学位论文选题心得：让后来人少掉坑\",\"url\":\"https://mp.weixin.qq.com/s/H2ZOatGZiZ5slh94RZwFsQ\",\"date\":\"2021-06-08\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0102\",\"title\":\"读博时的我急于求成陷入焦虑，导师告诫我“科研就是游戏人生”\",\"url\":\"https://mp.weixin.qq.com/s/eULBoPhjA0Tllg1EGZj3tg\",\"date\":\"2021-06-24\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0103\",\"title\":\"为了一个科研idea，博士生们连冥想、巫毒仪式都用上了｜Reddit热议\",\"url\":\"https://mp.weixin.qq.com/s/mku8fyxcctKYeu-Xo8tPCQ\",\"date\":\"2021-07-12\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0104\",\"title\":\"H.T. Kung 关于研究的有用建议\",\"url\":\"https://mp.weixin.qq.com/s/wVTmQB48bAAyr7z1ynLkhA\",\"date\":\"2021-08-16\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0105\",\"title\":\"透彻！博士生成长需要经历的7道门\",\"url\":\"https://mp.weixin.qq.com/s/DtfPxpsn5vToeWkKaNTFXQ\",\"date\":\"2021-09-04\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0106\",\"title\":\"对自己深度学习方向的论文有idea，可是工程实践能力跟不上，实验搞不定怎么办？\",\"url\":\"https://mp.weixin.qq.com/s/uVsLaurnhWxU_rRXQTMBRw\",\"date\":\"2021-09-05\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0107\",\"title\":\"刘铁岩：科研到底怎么做？什么是高质量研究？\",\"url\":\"https://mp.weixin.qq.com/s/Gj8z_u8xmQZckiVdktES7w\",\"date\":\"2021-09-08\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0108\",\"title\":\"对话 DenseNet 一作黄高：做有韧劲、能抗压、不断探索未知的科研\",\"url\":\"https://mp.weixin.qq.com/s/69S7613m7zVQQrsGU5IfFA\",\"date\":\"2021-09-23\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0109\",\"title\":\"做失败科研的10个方法\",\"url\":\"http://www.cips-cl.org/static/CCL2019/downloads/stuPPT/02.pdf\",\"date\":\"2021-10-14\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://mp.weixin.qq.com/s/1ulj5xVDdQKZ-Jku0pT5_A\",\"type\":\"Report\"}],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0110\",\"title\":\"刘铁岩：科研到底怎么做？什么是高质量研究？\",\"url\":\"https://mp.weixin.qq.com/s/mOo6N1QWp4eRRhTuLh1K_Q\",\"date\":\"2021-10-31\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0111\",\"title\":\"46岁院士，用自身科研经历给研究生提了6个建议！\",\"url\":\"https://mp.weixin.qq.com/s/XaPEuDBFHf1iDE3fk1MZRA\",\"date\":\"2022-05-22\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0112\",\"title\":\"CCCF精选 | 陈文光：做有用、有想象力的科研\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/CCCF%E7%B2%BE%E9%80%89%20%7C%20%E9%99%88%E6%96%87%E5%85%89%EF%BC%9A%E5%81%9A%E6%9C%89%E7%94%A8%E3%80%81%E6%9C%89%E6%83%B3%E8%B1%A1%E5%8A%9B%E7%9A%84%E7%A7%91%E7%A0%94\",\"date\":\"2023-02-24\",\"extras\":[],\"originalCategory\":\"好的研究想法如何产生\",\"nodeId\":\"topics-innovation\"},{\"id\":\"art-0113\",\"title\":\"沈向洋、华刚：读科研论文的三个层次、四个阶段与十个问题\",\"url\":\"https://mp.weixin.qq.com/s/xGC8JGNWvOOV8IT0fMViGg\",\"date\":\"2020-08-04\",\"extras\":[],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0114\",\"title\":\"沈向洋：读论文的三个层次\",\"url\":\"https://mp.weixin.qq.com/s/DTPLmmi0W3K5f865Gj1SWg\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0115\",\"title\":\"如何读论文才不至于发疯？\",\"url\":\"https://mp.weixin.qq.com/s/ERaLDI4bVTbbEmX8aVwrOg\",\"date\":\"2019-10-11\",\"extras\":[],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0116\",\"title\":\"How to Read a Paper\",\"url\":\"https://blizzard.cs.uwaterloo.ca/keshav/home/Papers/data/07/paper-reading.pdf\",\"date\":\"2022-03-21\",\"extras\":[{\"label\":\"如何学会读论文？三轮阅读法\",\"url\":\"https://blog.csdn.net/tmb8z9vdm66wh68vx1/article/details/103839697\",\"type\":\"相关\"},{\"label\":\"【MIT Sam Hopkins教授】如何读论文？How to Read a Paper\",\"url\":\"https://mp.weixin.qq.com/s/_CoukV6mD6WI5rAYAEsKbQ\",\"type\":\"Paper\"}],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0117\",\"title\":\"一文教你如何快速高效阅读Paper（硕士生版)\",\"url\":\"https://blog.csdn.net/tmb8z9vdm66wh68vx1/article/details/87871121\",\"date\":\"2019-02-25\",\"extras\":[],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0118\",\"title\":\"如何快速理解一篇 ML 论文的要点？谷歌 Robotics 研究科学家：只要记住5个问题\",\"url\":\"https://mp.weixin.qq.com/s/_wEjFjNk12loXTuPlp38tQ\",\"date\":\"2021-02-17\",\"extras\":[],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0119\",\"title\":\"为什么有人读文献喜欢打印出来？神经科学研究揭示纸上记录让你的大脑更活跃！\",\"url\":\"https://mp.weixin.qq.com/s/0-bf1aEyuYmaWRZLd3kTcg\",\"date\":\"2021-03-24\",\"extras\":[],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0120\",\"title\":\"How to research\",\"url\":\"http://home.ustc.edu.cn/~zzy0929/Home/How%20to%20research.pdf\",\"date\":\"2021-04\",\"extras\":[],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0121\",\"title\":\"arXiv时代，应如何看待那些互相矛盾的论文？\",\"url\":\"https://mp.weixin.qq.com/s/eoH1FMjLC9-3VGZL5smiCw\",\"date\":\"2021-07-17\",\"extras\":[],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0122\",\"title\":\"读论文七步走！CV老司机万字长文：一篇论文需要读4遍\",\"url\":\"https://mp.weixin.qq.com/s/wk7Hye3YxrgkegwDeUKkww\",\"date\":\"2021-12-29\",\"extras\":[],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0123\",\"title\":\"全面梳理丨吴恩达给AI领域学生的发展建议\",\"url\":\"https://mp.weixin.qq.com/s/utTzDUNHabTwxL5yLEF3GA\",\"date\":\"2022-01-02\",\"extras\":[],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0124\",\"title\":\"CVPR放榜季，算法工程师怎样读论文？\",\"url\":\"https://mp.weixin.qq.com/s/YsR6gEjk9tgAniM4VBMI_A\",\"date\":\"2022-03-12\",\"extras\":[],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0125\",\"title\":\"三位科研牛人介绍的文献阅读经验、点点滴滴\",\"url\":\"https://mp.weixin.qq.com/s/F_mhExyHoBBkCXjLT6--nA\",\"date\":\"2022-04-02\",\"extras\":[],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0126\",\"title\":\"如何做好科研？德国图宾根大学Andreas这份《科研阅读、写作与报告》82页PPT，手把手教你实操科研: 读写评讲论文\",\"url\":\"https://pan.baidu.com/s/1KqblVQc0hyPFFg3JoAPTVw?pwd=ge41\",\"date\":\"2022-04-13\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://mp.weixin.qq.com/s/hX-x0BXSHGVxvb0-7uhdng\",\"type\":\"Report\"}],\"originalCategory\":\"如何读论文\",\"nodeId\":\"how-to-read-papers\"},{\"id\":\"art-0127\",\"title\":\"7步！顶会Paper 复现方法！\",\"url\":\"https://mp.weixin.qq.com/s/bE4F7uqNP5toQFvS7G6Axw\",\"date\":\"2021-07-13\",\"extras\":[],\"originalCategory\":\"如何做实验\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0128\",\"title\":\"深度学习博士发出灵魂拷问：我是在做算法还是在调参？\",\"url\":\"https://mp.weixin.qq.com/s/Jv9tZhtfaN53Ur-9jupWXw\",\"date\":\"2021-07-23\",\"extras\":[],\"originalCategory\":\"如何做实验\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0129\",\"title\":\"佐治亚理工学院硕士建议：2022年你应该掌握这些机器学习算法\",\"url\":\"https://mp.weixin.qq.com/s/bsSNVNa71LQynsfsEydBow\",\"date\":\"2021-12-11\",\"extras\":[],\"originalCategory\":\"如何做实验\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0130\",\"title\":\"论文复现不出来？Maria小姐姐这份《论文复现指南：要求、挑战与技巧》33页ppt帮你指点如何高效复现论文\",\"url\":\"https://drive.google.com/file/d/10kOi-h8B3Xzp_7KbwxYqkDM7Rp9oBcNm/view\",\"date\":\"2021-12-11\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://mp.weixin.qq.com/s/pjlBiktwwns_YPR7YBx3kg\",\"type\":\"Report\"}],\"originalCategory\":\"如何做实验\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0131\",\"title\":\"如何写好摘要——毕业论文\",\"url\":\"https://mp.weixin.qq.com/s/H8-WPDO8voDIIvr99zSKew\",\"date\":\"2021-01-14\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0132\",\"title\":\"如何撰写好你的博士论文？CMU-Priya博士这30页ppt为你指点\",\"url\":\"http://tjzhifei.github.io/links/How%20To%20Write%20a%20Good%20(no,%20Great)%20PhD%20Dissertation.pdf\",\"date\":\"2020-11-26\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0133\",\"title\":\"优化“论文结构”，教你写出一篇高分SCI.\",\"url\":\"https://www.toutiao.com/i6887440181578695180/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1603624108&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20201025190827010147083104170C5670&group_id=6887440181578695180\",\"date\":\"2020-10-25\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0134\",\"title\":\"保持高效论文写作的10个原则！\",\"url\":\"https://mp.weixin.qq.com/s/qYu3obNgDlG3dkNcZpjShA\",\"date\":\"2020-10-09\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0135\",\"title\":\"文献综述怎么写？这篇文章说的透彻！\",\"url\":\"https://mp.weixin.qq.com/s/ZWD1uBZHVY2pVXexR5yn_g\",\"date\":\"2020-10-05\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0136\",\"title\":\"最担心的事情还是发生了？SCI论文被拒稿的所有问题都在这里\",\"url\":\"https://www.toutiao.com/i6873611828962951694/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1600429810&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202009181950090101441200672A04409B&group_id=6873611828962951694\",\"date\":\"2020-09-18\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0137\",\"title\":\"如何把文献综述写得清新脱俗？\",\"url\":\"https://mp.weixin.qq.com/s/JG1bL6DTbnjZCYoUMLE3Lw\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0138\",\"title\":\"如何做好⼀份学术报告 & 简单介绍 LaTeX 的使用\",\"url\":\"http://cicpi.ustc.edu.cn/indico/getFile.py/access?sessionId=2&resId=1&materialId=0&confId=681\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0139\",\"title\":\"【SCI论文写作 | 科研狗如何逃过审稿人暴击】第一期\",\"url\":\"https://mp.weixin.qq.com/s?__biz=MzIzNjc0MTMwMA==&mid=2247503971&idx=1&sn=6caa6249e8b37210985b2b025ec08fd4&chksm=e8d1a7b8dfa62eaec6c11492acf7adb570081143c8e9acf29717f833735b01a8c364eb9008f8&scene=21#wechat_redirect\",\"date\":\"\",\"extras\":[{\"label\":\"第二期\",\"url\":\"https://mp.weixin.qq.com/s?__biz=MzIzNjc0MTMwMA==&mid=2247504405&idx=2&sn=c308773d68d7b62faa69e504d5bc17c1&chksm=e8d1a5cedfa62cd891c59943ca7fbccae5804cfaca5692f80952851a1dc3c0ce0c89c000d9dc&scene=21#wechat_redirect\",\"type\":\"相关\"},{\"label\":\"第三期\",\"url\":\"https://mp.weixin.qq.com/s/03yQTjfEPuYS94_8BlfF5g\",\"type\":\"相关\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0140\",\"title\":\"211硕士毕业作，第一篇1区SCI论文发表经验谈\",\"url\":\"https://www.toutiao.com/i6855168325979210244/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1596276403&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202008011806430101470830762152DB4D&group_id=6855168325979210244\",\"date\":\"2020-07-30\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0141\",\"title\":\"中国学生写论文常见毛病：冗长、无聊、不注重用图美感？\",\"url\":\"https://mp.weixin.qq.com/s/sAlVnqsG_GqIUWA-JoX5gA\",\"date\":\"2020-08-01\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0142\",\"title\":\"How to write a good paper (如何写好一篇顶会论文, 来自CVPR 2020)\",\"url\":\"https://mp.weixin.qq.com/s/CpICiPiBmX2l4kDdFcJz4Q\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0143\",\"title\":\"《科研论文撰写策略》\",\"url\":\"https://mp.weixin.qq.com/s/u8pCkdHKzSQZglB2eLNZVA\",\"date\":\"2020-06-15\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0144\",\"title\":\"How to write an effective paper summary? (如何写一份有效的机器学习/自然语言处理论文摘要)\",\"url\":\"https://mp.weixin.qq.com/s/3CDt9YIIQFRYlcTf9Itvmw\",\"date\":\"2020-05-15\",\"extras\":[{\"label\":\"PPT\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/tutorials/How_to_write_an_effective_ML_or_NLP_paper_summary.pdf\",\"type\":\"PPT\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0145\",\"title\":\"高产来自“长期主义”：智源学者朱军谈ICLR 2020 全球发文第二的经验法则\",\"url\":\"https://mp.weixin.qq.com/s/YfMbhXYSM8lgc0-HirGAeg\",\"date\":\"2020-05-02\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0146\",\"title\":\"【智源论坛Live】论文写作小白的成长之路\",\"url\":\"https://mp.weixin.qq.com/s/L3rNCFl6MLxcd8mIM5-cng\",\"date\":\"2020-04-02\",\"extras\":[{\"label\":\"PPT\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/tutorials/%E5%85%B0%E8%89%B3%E8%89%B3_%E4%B8%AD%E7%A7%91%E9%99%A2_%E8%AE%BA%E6%96%87%E5%86%99%E4%BD%9C%E5%B0%8F%E7%99%BD%E7%9A%84%E6%88%90%E9%95%BF%E4%B9%8B%E8%B7%AF.pdf\",\"type\":\"PPT\"},{\"label\":\"如何以初学者的身份写好一篇国际学术论文\",\"url\":\"https://mp.weixin.qq.com/s/v8AuRYtLuQoRkwgsreqsZw\",\"type\":\"相关\"},{\"label\":\"PPT\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/tutorials/%E8%B5%B5%E9%91%AB_%E4%B8%AD%E5%9B%BD%E4%BA%BA%E6%B0%91%E5%A4%A7%E5%AD%A6_%E5%A6%82%E4%BD%95%E4%BB%A5%E5%88%9D%E5%AD%A6%E8%80%85%E7%9A%84%E8%BA%AB%E4%BB%BD%E5%86%99%E5%A5%BD%E4%B8%80%E7%AF%87%E5%9B%BD%E9%99%85%E5%AD%A6%E6%9C%AF%E8%AE%BA%E6%96%87.pdf\",\"type\":\"PPT\"},{\"label\":\"PPT\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/tutorials/%E6%96%BD%E6%9F%8F%E9%91%AB_%E5%8C%97%E4%BA%AC%E5%A4%A7%E5%AD%A6_%E8%AE%A1%E7%AE%97%E6%9C%BA%E8%A7%86%E8%A7%89%E4%BC%9A%E8%AE%AE%E8%AE%BA%E6%96%87%E4%BB%8E%E6%8A%95%E7%A8%BF%E5%88%B0%E6%8E%A5%E6%94%B6.pdf\",\"type\":\"PPT\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0147\",\"title\":\"人大赵鑫： 如何以初学者角度写好一篇国际学术论文\",\"url\":\"https://mp.weixin.qq.com/s/Kb9Vnl3gpYWsOC-AY1TjTw\",\"date\":\"2020-04-01\",\"extras\":[{\"label\":\"Video\",\"url\":\"http://www.mooc.ai/course/778\",\"type\":\"Video\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0148\",\"title\":\"【SCI】牛人写SCI常用经典词和常用句型\",\"url\":\"https://mp.weixin.qq.com/s/-j_5iQZs_8DzqMfLYt7L4g\",\"date\":\"2020-03-29\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0149\",\"title\":\"厦大林子雨： 论文是怎样炼成的\",\"url\":\"https://mp.weixin.qq.com/s/hZ1bNssbSOCqU_ixTKgtrg\",\"date\":\"2020-03-21\",\"extras\":[{\"label\":\"PPT\",\"url\":\"http://dblab.xmu.edu.cn/wp-content/uploads/2012/01/%E8%AE%BA%E6%96%87%E6%98%AF%E6%80%8E%E4%B9%88%E7%BB%83%E6%88%90%E7%9A%84-%E6%9E%97%E5%AD%90%E9%9B%A8-%E5%8E%A6%E5%A4%A7%E6%95%B0%E6%8D%AE%E5%BA%93%E5%AE%9E%E9%AA%8C%E5%AE%A4.pdf\",\"type\":\"PPT\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0150\",\"title\":\"本科4篇顶会论文如何做到？清华特奖高天宇干货分享：我是这样写论文、做实验、与导师相处\",\"url\":\"https://mp.weixin.qq.com/s/iaNTQ5WnLIpqNlytGa7N4g\",\"date\":\"2020-03-13\",\"extras\":[{\"label\":\"Video\",\"url\":\"https://www.bilibili.com/video/av95344119\",\"type\":\"Video\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0151\",\"title\":\"清华大学刘洋教授： 浅谈研究生学位论文选题方法\",\"url\":\"https://mp.weixin.qq.com/s/HeWV1JFXt7TbXRzSUUXP9Q\",\"date\":\"2020-03-07\",\"extras\":[{\"label\":\"PPT\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/report/%E6%B5%85%E8%B0%88%E7%A0%94%E7%A9%B6%E7%94%9F%E5%AD%A6%E4%BD%8D%E8%AE%BA%E6%96%87%E9%80%89%E9%A2%98.pdf\",\"type\":\"PPT\"},{\"label\":\"Video\",\"url\":\"http://live.weibo.com/show?id=1042152:607f38f3d74c851faa2e56425cdc3394\",\"type\":\"Video\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0152\",\"title\":\"如何写一篇合格的NLP论文？\",\"url\":\"https://mp.weixin.qq.com/s/q0AHWxMBFwehzjYvqYPdFA\",\"date\":\"2019-11-28\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0153\",\"title\":\"How to Write a Good Scientific Paper\",\"url\":\"https://spie.org/samples/9781510619142.pdf\",\"date\":\"2019-09\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0154\",\"title\":\"Writing a scientific paper, step by painful step\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/tutorials/Lafferty_WritingScientificPaper.pdf\",\"date\":\"\",\"extras\":[{\"label\":\"Styling and structuring the literature review\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/tutorials/Styling_and_structuring_the_literature_review.pdf\",\"type\":\"相关\"},{\"label\":\"Translanguaging and Academic Writing\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/tutorials/Translanguaging_Academic_Writing.pdf\",\"type\":\"相关\"},{\"label\":\"Writing a Literature Review\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/tutorials/Writing_a_Literature_Review.pdf\",\"type\":\"相关\"},{\"label\":\"Writing for Impact: How to Prepare a Journal Article\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/tutorials/WritingResearchPaper_Ibrahim.pdf\",\"type\":\"相关\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0155\",\"title\":\"SCI高级句型改造原则与技巧\",\"url\":\"https://www.sohu.com/a/288105939_773056\",\"date\":\"2019-01-10\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0156\",\"title\":\"施一公：我有6个办法提高英文科研写作能力\",\"url\":\"http://www.360doc.com/content/18/1207/18/1520684_800041281.shtml\",\"date\":\"2018-12-07\",\"extras\":[{\"label\":\"施一公：高年级博士、博士后、PI如何提高英文科研写作能力？\",\"url\":\"https://mp.weixin.qq.com/s/rQRoqO8Oxoidpfp_OFONKw\",\"type\":\"相关\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0157\",\"title\":\"教你六步写好一篇学术论文\",\"url\":\"https://www.sohu.com/a/215177192_683950\",\"date\":\"2018-01-07\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0158\",\"title\":\"How I Write: An Inquiry Into the Writing Practices of Academics\",\"url\":\"http://sage.cnpereading.com/paragraph/download/10.1177/1056492615585875\",\"date\":\"2016\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0159\",\"title\":\"机器翻译学术论文写作方法和技巧\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/report/cwmt14_tut.pdf\",\"date\":\"2014-11\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0160\",\"title\":\"怎么写文献综述?\",\"url\":\"https://mp.weixin.qq.com/s/XO8tQnVByAZbf9xJT4ePKw\",\"date\":\"2021-01-13\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0161\",\"title\":\"发顶会论文，怎么就那么难？\",\"url\":\"https://mp.weixin.qq.com/s/YVWr9JSqT2YMx1k63lyp2A\",\"date\":\"2021-01-29\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0162\",\"title\":\"如何撰写科研论文的讨论部分\",\"url\":\"https://mp.weixin.qq.com/s/v-ZyI0B2UKYzmuE79q0z1g\",\"date\":\"2021-02-02\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0163\",\"title\":\"SCI论文框架构思及其“潜规则”！（珍藏级）\",\"url\":\"https://mp.weixin.qq.com/s/1ZIxNG10fGX1eIRx_ESPDw\",\"date\":\"2021-03-17\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0164\",\"title\":\"第一次写论文无从下手？6点建议必看！\",\"url\":\"https://mp.weixin.qq.com/s/6UomFdUbFeEgm3aBeUuEtw\",\"date\":\"2021-03-26\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0165\",\"title\":\"如何在短时间内写出一篇高质量的学术论文（Ⅱ）\",\"url\":\"https://www.toutiao.com/i6947572509764108814/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1617618413&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202104051826530101511962210398B14A&share_token=63898ddc-d95b-49a3-a87d-c91685ec39a4&group_id=6947572509764108814\",\"date\":\"2021-04-05\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0166\",\"title\":\"论文结论和摘要的区别！同学们要做好小笔记\",\"url\":\"https://www.toutiao.com/i6946775662019756575/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1617464292&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202104032338120101512171041442FF9B&share_token=5366f57b-1638-4590-bf29-1f66785232a7&group_id=6946775662019756575\",\"date\":\"2021-04-03\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0167\",\"title\":\"把自己的拖延症数据写成论文，MIT天体物理博士小姐姐真做到了\",\"url\":\"https://mp.weixin.qq.com/s/EdYU8WYwXfkIe4Lz7Vbj8g\",\"date\":\"2021-04-18\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0168\",\"title\":\"清华刘知远：如何写一篇合格的NLP论文\",\"url\":\"https://mp.weixin.qq.com/s/TMVlzHq9FSp1C1HcskG6ow\",\"date\":\"2021-04-20\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0169\",\"title\":\"北京大学施柏鑫：从审稿人视角，谈谈怎么写一篇CVPR论文\",\"url\":\"https://mp.weixin.qq.com/s/YN3Ij_4gBxaWVRHn14va4w\",\"date\":\"2021-06-23\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0170\",\"title\":\"如何发表SCI？\",\"url\":\"https://www.wukong.com/question/6491670742843785486/\",\"date\":\"2021-07-02\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0171\",\"title\":\"How to Write a Research Paper\",\"url\":\"https://www.natalieparde.com/files/how_to_write_a_research_paper.pdf\",\"date\":\"2021-07\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0172\",\"title\":\"清华大学刘洋教授： 如何撰写高质量科技论文\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/report/%E5%A6%82%E4%BD%95%E6%92%B0%E5%86%99%E9%AB%98%E8%B4%A8%E9%87%8F%E7%A7%91%E6%8A%80%E8%AE%BA%E6%96%87.pdf\",\"date\":\"2021-06\",\"extras\":[{\"label\":\"Report\",\"url\":\"http://dblab.xmu.edu.cn/wp-content/uploads/2012/01/%E8%AE%BA%E6%96%87%E6%98%AF%E6%80%8E%E4%B9%88%E7%BB%83%E6%88%90%E7%9A%84-%E6%9E%97%E5%AD%90%E9%9B%A8-%E5%8E%A6%E5%A4%A7%E6%95%B0%E6%8D%AE%E5%BA%93%E5%AE%9E%E9%AA%8C%E5%AE%A4.pdf\",\"type\":\"Report\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0173\",\"title\":\"清华刘洋：论文写作，信息为表，逻辑为骨，思想为心\",\"url\":\"https://mp.weixin.qq.com/s/1Lo4KxRy1FeHWiBJL1TpUg\",\"date\":\"2021-07-20\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0174\",\"title\":\"如何写一篇不水的机器学习论文？\",\"url\":\"https://www.toutiao.com/i6996915308405572129/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1629122793&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20210816220632010150201104150246B8&share_token=9efac44e-5c67-4aba-a7f3-b9418fbcd5af&group_id=6996915308405572129\",\"date\":\"2021-08-16\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0175\",\"title\":\"清华刘洋：论文写作，信息为表，逻辑为骨，思想为心\",\"url\":\"https://mp.weixin.qq.com/s/BsLH0L9g8PRTI8bYjB9boQ\",\"date\":\"2021-08-22\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0176\",\"title\":\"【文献速递系列】干货，学术论文写作技巧分享\",\"url\":\"https://mp.weixin.qq.com/s/7i11MCNHvZEn6Dh6pIN4bg\",\"date\":\"2021-09-09\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0177\",\"title\":\"给新入学博士发表撰写论文的一些建议\",\"url\":\"https://mp.weixin.qq.com/s/zChDacyK7Iji_2a6Xd_2ag\",\"date\":\"2021-09-22\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0178\",\"title\":\"博士论文写不好？Barrett博士发超强攻略，手把手教你写论文\",\"url\":\"https://ebn.bmj.com/content/ebnurs/24/1/1.full.pdf\",\"date\":\"2021-10-18\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://mp.weixin.qq.com/s/XkjdgWFoamxIMIP7pv-Yhw\",\"type\":\"Report\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0179\",\"title\":\"Writing for Impact: How to Prepare a Journal Article\",\"url\":\"https://www.medicine.umich.edu/sites/default/files/content/downloads/WritingResearchPaper_Ibrahim_0.pdf\",\"date\":\"2021-10-22\",\"extras\":[{\"label\":\"如何撰写好一篇论文？密歇根Andrew教授为你细致讲解论文写作\",\"url\":\"https://www.toutiao.com/i7020383362401518092/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1634915062&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202110222304220101511521440F8EA947&share_token=f2c1c6fd-def4-4260-884d-519879daf2d0&group_id=7020383362401518092\",\"type\":\"相关\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0180\",\"title\":\"CVPR 9999 Best Paper——《一种加辣椒的番茄炒蛋》\",\"url\":\"https://zhuanlan.zhihu.com/p/433237905?utm_source=wechat_session&utm_medium=social&utm_oi=34034784665600&wechatShare=2&s_r=0\",\"date\":\"2021-11-15\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0181\",\"title\":\"吐血整理：论文写作中注意这些细节，能显著提升成稿质量\",\"url\":\"https://mp.weixin.qq.com/s/1ykqoLWjy3WhczAvb_eOoQ\",\"date\":\"2021-11-26\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0182\",\"title\":\"如何论文避雷？中南大学喻海良教授：研究生第一篇科研论文常犯问题总结\",\"url\":\"https://mp.weixin.qq.com/s/oycnTCCJ6NpbhTiy26kFGw\",\"date\":\"2022-01-08\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0183\",\"title\":\"医学影像AI新晋IEEE Fellow「大论道」：后深度学习时代的记录、风向与产学思考\",\"url\":\"https://mp.weixin.qq.com/s/xITvLtP9sMwArReE159ZAw\",\"date\":\"2022-01-16\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0184\",\"title\":\"【经典】清华大学刘洋老师：244页机器翻译学术论文写作方法和技巧，讲透学术论文写作\",\"url\":\"http://nlp.csai.tsinghua.edu.cn/~ly/talks/cwmt14_tut.pdf\",\"date\":\"2022-01-16\",\"extras\":[{\"label\":\"清华大学刘洋老师：244页机器翻译学术论文写作方法和技巧，讲透学术论文写作\",\"url\":\"https://pan.baidu.com/s/1Ynq94J7v2kXs_ZTvSSu9gA?pwd=qrd9\",\"type\":\"相关\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0185\",\"title\":\"写好一篇机器学习顶会论文\",\"url\":\"https://pan.baidu.com/s/1jHblTOZOuotktjVc9PzCEg?pwd=63dt\",\"date\":\"2022-05-18\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://mp.weixin.qq.com/s/PQEmSAqnc_ax1W1BMPKk9g\",\"type\":\"Report\"}],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0186\",\"title\":\"我是如何从头开始写一篇顶级论文的\",\"url\":\"https://mp.weixin.qq.com/s/X-3qmuFPNA2YTVvMRUGVdA\",\"date\":\"2022-09-02\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0187\",\"title\":\"看懂这25个核心概念，就没有啃不动的机器学习论文\",\"url\":\"https://mp.weixin.qq.com/s/MGV7vpS0ZSQW0XpM5E0wxA\",\"date\":\"2023-01-16\",\"extras\":[],\"originalCategory\":\"如何写论文\",\"nodeId\":\"experiment-writing\"},{\"id\":\"art-0188\",\"title\":\"上传arXiv如何选择期刊允许的license\",\"url\":\"https://mp.weixin.qq.com/s/cK_AZklHlivvgUjM76JLaw\",\"date\":\"2021-09-23\",\"extras\":[],\"originalCategory\":\"ArXiv\",\"nodeId\":\"arxiv\"},{\"id\":\"art-0189\",\"title\":\"投稿过程中三两遭遇后的一些思考！\",\"url\":\"https://mp.weixin.qq.com/s/J2rhkEIyZwF2SpHslGim_g\",\"date\":\"2020-10-30\",\"extras\":[],\"originalCategory\":\"如何投论文\",\"nodeId\":\"how-to-submit\"},{\"id\":\"art-0190\",\"title\":\"国内唯一ACL最佳论文得主冯洋：冲击最佳论文需要知道的事情\",\"url\":\"https://mp.weixin.qq.com/s/xQTsJJrRx7RGSIPOge-gFA\",\"date\":\"2020-10-26\",\"extras\":[],\"originalCategory\":\"如何投论文\",\"nodeId\":\"how-to-submit\"},{\"id\":\"art-0191\",\"title\":\"有的论文，没做好、没改好，就不要急着投稿了！否则，认为你是在学术投机……\",\"url\":\"https://mp.weixin.qq.com/s/Iyw7noJQZGsTte7zxpxEHQ\",\"date\":\"2021-01-22\",\"extras\":[],\"originalCategory\":\"如何投论文\",\"nodeId\":\"how-to-submit\"},{\"id\":\"art-0192\",\"title\":\"无心插柳 | 聊聊我的 ACL2020 论文\",\"url\":\"https://mp.weixin.qq.com/s/54TICyYYL76LGuke8Cwnzw\",\"date\":\"2021-03-11\",\"extras\":[],\"originalCategory\":\"如何投论文\",\"nodeId\":\"how-to-submit\"},{\"id\":\"art-0193\",\"title\":\"投稿前先给期刊编辑发个邮件，说不定文章接收得更快哦\",\"url\":\"https://www.toutiao.com/i6980175614674223629/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1625374499&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202107041254590101512171045E0446EF&share_token=a5a63611-a3b2-4712-9589-74c13e3a13fd&group_id=6980175614674223629&wid=1625399365379\",\"date\":\"2021-07-02\",\"extras\":[],\"originalCategory\":\"如何投论文\",\"nodeId\":\"how-to-submit\"},{\"id\":\"art-0194\",\"title\":\"计算机顶会论文投稿指南\",\"url\":\"https://mp.weixin.qq.com/s/ro74V_IzOmhLvE2yDYYlPw\",\"date\":\"2021-07-06\",\"extras\":[],\"originalCategory\":\"如何投论文\",\"nodeId\":\"how-to-submit\"},{\"id\":\"art-0195\",\"title\":\"UESTCer研习社 | 《SCI投稿不完全指北》\",\"url\":\"https://mp.weixin.qq.com/s/VNhMJe5TihvIa8oOFwRRiw\",\"date\":\"2021-07-15\",\"extras\":[],\"originalCategory\":\"如何投论文\",\"nodeId\":\"how-to-submit\"},{\"id\":\"art-0196\",\"title\":\"必看 | 投稿时推荐的审稿人编辑会采用吗？该如何正确推荐审稿人？ 浙大学报英文版\",\"url\":\"https://mp.weixin.qq.com/s/NGSpamqc3P2S0HNEVl1FEQ\",\"date\":\"2021-09-15\",\"extras\":[],\"originalCategory\":\"如何投论文\",\"nodeId\":\"how-to-submit\"},{\"id\":\"art-0197\",\"title\":\"2022 AAAI 投稿体会\",\"url\":\"https://mp.weixin.qq.com/s/MGeSFjExXOq_oDSpDk6fEA\",\"date\":\"2021-11-19\",\"extras\":[],\"originalCategory\":\"如何投论文\",\"nodeId\":\"how-to-submit\"},{\"id\":\"art-0198\",\"title\":\"记一次神奇的Rebuttal经历\",\"url\":\"https://mp.weixin.qq.com/s/RJ9f5FmRH28nFXz3HP-3NA\",\"date\":\"2021-03-08\",\"extras\":[],\"originalCategory\":\"如何做Rebuttal\",\"nodeId\":\"how-to-rebuttal\"},{\"id\":\"art-0199\",\"title\":\"助力AAAI2022 Rebuttal！\",\"url\":\"https://mp.weixin.qq.com/s/wqUWkzFJwzlTv3P10PcmOw\",\"date\":\"2021-11-05\",\"extras\":[],\"originalCategory\":\"如何做Rebuttal\",\"nodeId\":\"how-to-rebuttal\"},{\"id\":\"art-0200\",\"title\":\"How to be a good reviewer? Reviewer Tutorial for CVPR 2022\",\"url\":\"https://cvpr2022.thecvf.com/sites/default/files/2021-11/How%20to%20be%20a%20good%20reviewer-tutorials%20for%20cvpr2022%20reviewers.pptx.pdf\",\"date\":\"2021-11-15\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://mp.weixin.qq.com/s/G-tYOXGMjTTj9RIKmIX7xQ\",\"type\":\"Report\"}],\"originalCategory\":\"如何审论文\",\"nodeId\":\"how-to-review\"},{\"id\":\"art-0201\",\"title\":\"当我们谈科学研究的创新性时，我们在谈些什么？——给审稿人的一封信\",\"url\":\"https://mp.weixin.qq.com/s/PO8kn0oK_9EqplzYHc2UBQ\",\"date\":\"2022-02-13\",\"extras\":[],\"originalCategory\":\"如何审论文\",\"nodeId\":\"how-to-review\"},{\"id\":\"art-0202\",\"title\":\"摘要拒稿、直接拒稿都太粗暴：近万篇论文，AAAI、IJCAI、ICML都是怎么审的？\",\"url\":\"https://mp.weixin.qq.com/s/yypFQhyfCZTV9qgknZ5BoA\",\"date\":\"2022-03-12\",\"extras\":[],\"originalCategory\":\"如何审论文\",\"nodeId\":\"how-to-review\"},{\"id\":\"art-0203\",\"title\":\"审稿 CVPR 有感：没落的顶会、空虚的文章和失败open review\",\"url\":\"https://mp.weixin.qq.com/s/KcMJrihuf1t--kdtCIO3Cw\",\"date\":\"2024-01-26\",\"extras\":[],\"originalCategory\":\"如何审论文\",\"nodeId\":\"how-to-review\"},{\"id\":\"art-0204\",\"title\":\"国外SCI期刊居然还存在这样的骚操作\",\"url\":\"https://mp.weixin.qq.com/s/wXTM0L_RcHYimVpuoLV0Bw\",\"date\":\"2024-08-09\",\"extras\":[],\"originalCategory\":\"如何审论文\",\"nodeId\":\"how-to-review\"},{\"id\":\"art-0205\",\"title\":\"同行评审就是个笑话！Nature最新爆料计算机生成的垃圾文章竟还能被接受，64%来自中国\",\"url\":\"https://mp.weixin.qq.com/s/X94rjuqJTlT4juSzAAeYSQ\",\"date\":\"2021-05-29\",\"extras\":[],\"originalCategory\":\"同行评审\",\"nodeId\":\"peer-review\"},{\"id\":\"art-0206\",\"title\":\"做个好审稿人吧！！！\",\"url\":\"https://sites.google.com/view/making-reviews-great-again/home\",\"date\":\"2021-10-15\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://mp.weixin.qq.com/s/895x7v13F8A7Ad_eKkSldQ\",\"type\":\"Report\"}],\"originalCategory\":\"同行评审\",\"nodeId\":\"peer-review\"},{\"id\":\"art-0207\",\"title\":\"投稿人就是AI顶会最好的「审稿人」！中国学者提出同行评审新机制\",\"url\":\"https://mp.weixin.qq.com/s/CmgHPLhVGnd1ifXdY5q3iw\",\"date\":\"2022-01-01\",\"extras\":[],\"originalCategory\":\"同行评审\",\"nodeId\":\"peer-review\"},{\"id\":\"art-0208\",\"title\":\"ICML 2022审稿结果惹争议！LeCun：我3篇全拒了！马毅：我再也不投了...\",\"url\":\"https://mp.weixin.qq.com/s/05m-5qvg5N7DBG7niBydxQ\",\"date\":\"2022-05-18\",\"extras\":[],\"originalCategory\":\"同行评审\",\"nodeId\":\"peer-review\"},{\"id\":\"art-0209\",\"title\":\"盛名之下，其实难副？两篇ICML杰出论文受质疑，作者亲自回应了\",\"url\":\"https://mp.weixin.qq.com/s/34AiRDSEcc0BOPb1ZjuY2Q\",\"date\":\"2022-07-22\",\"extras\":[],\"originalCategory\":\"同行评审\",\"nodeId\":\"peer-review\"},{\"id\":\"art-0210\",\"title\":\"陶哲轩：张益唐新论文存在一些技术问题，我已请他澄清\",\"url\":\"https://mp.weixin.qq.com/s/8SpQeGbmsNIl9fLGB_FJ7A\",\"date\":\"2022-11-18\",\"extras\":[],\"originalCategory\":\"同行评审\",\"nodeId\":\"peer-review\"},{\"id\":\"art-0211\",\"title\":\"发表的sci论文怎么样了，分享15种sci投稿状态\",\"url\":\"https://www.toutiao.com/i6961988009797468676/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1620996150&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20210514204229010151180084320B8775&share_token=4cbeda6e-33ce-4dcf-80c4-eafb91432fd3&group_id=6961988009797468676\",\"date\":\"2021-05-14\",\"extras\":[],\"originalCategory\":\"审稿状态\",\"nodeId\":\"review-status\"},{\"id\":\"art-0212\",\"title\":\"Nature：13个维度，手把手教“研究er”如何做报告\",\"url\":\"https://mp.weixin.qq.com/s/b-jhXzUkfI-am2bcwR_aDA\",\"date\":\"2020-08-10\",\"extras\":[],\"originalCategory\":\"如何做报告\",\"nodeId\":\"conferences-ecology\"},{\"id\":\"art-0213\",\"title\":\"如何做好一场报告？斯坦福Kayvon教授《清晰报告指南》为您讲解\",\"url\":\"https://graphics.stanford.edu/~kayvonf/misc/cleartalktips.pdf\",\"date\":\"2021-05-27\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://mp.weixin.qq.com/s/UEp8zhCpsrQFEQ51tQ8wKg\",\"type\":\"Report\"}],\"originalCategory\":\"如何做报告\",\"nodeId\":\"conferences-ecology\"},{\"id\":\"art-0214\",\"title\":\"海外学术造假“论文工厂”正在蓬勃发展\",\"url\":\"https://www.toutiao.com/i7075222373150016038/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1647395724&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20220316095523010158149148202F5F54&share_token=5e748cdc-0f78-4efe-97ee-0b9b0e27ea7e&group_id=7075222373150016038\",\"date\":\"2022-03-15\",\"extras\":[],\"originalCategory\":\"不可小觑的论文工厂\",\"nodeId\":\"conferences-ecology\"},{\"id\":\"art-0215\",\"title\":\"纽大副教授炮轰NeurIPS、AAAI等顶会：无聊、就不该继续存在\",\"url\":\"https://mp.weixin.qq.com/s/nuwoaRgqTqJ-6ICaE1FOyw\",\"date\":\"2021-05-07\",\"extras\":[],\"originalCategory\":\"顶会存在的意义\",\"nodeId\":\"conferences-ecology\"},{\"id\":\"art-0216\",\"title\":\"你的论文 “后劲儿” 有多大？MIT科学家开发AI预知模型，能更早、更准锁定 “隐藏宝石”\",\"url\":\"https://mp.weixin.qq.com/s/sPBpQC3p_MQxsnXF9-ArJw\",\"date\":\"2021-05-18\",\"extras\":[],\"originalCategory\":\"顶会存在的意义\",\"nodeId\":\"conferences-ecology\"},{\"id\":\"art-0217\",\"title\":\"Reddit热议：比欺骗盲审更可怕的，是大家都在发表“高级造假”论文\",\"url\":\"https://mp.weixin.qq.com/s/qce9D7uQgAf9TgB1QWyxkg\",\"date\":\"2021-06-01\",\"extras\":[],\"originalCategory\":\"顶会存在的意义\",\"nodeId\":\"conferences-ecology\"},{\"id\":\"art-0218\",\"title\":\"学术会议，已沦为表演...\",\"url\":\"https://mp.weixin.qq.com/s/aGVvgG4SZhNky5sB_ZXbjA\",\"date\":\"2021-10-08\",\"extras\":[],\"originalCategory\":\"顶会存在的意义\",\"nodeId\":\"conferences-ecology\"},{\"id\":\"art-0219\",\"title\":\"计算机视觉顶尖期刊和会议的段子\",\"url\":\"https://mp.weixin.qq.com/s/JfsovwifZzSCl-5wa1_1hA\",\"date\":\"2022-03-31\",\"extras\":[],\"originalCategory\":\"顶会存在的意义\",\"nodeId\":\"conferences-ecology\"},{\"id\":\"art-0220\",\"title\":\"3000块能买AAAI的Strong Accept？\",\"url\":\"https://mp.weixin.qq.com/s/Tf7PLghrF-CiYTaFXT41NA\",\"date\":\"2022-08-23\",\"extras\":[],\"originalCategory\":\"顶会存在的意义\",\"nodeId\":\"conferences-ecology\"},{\"id\":\"art-0221\",\"title\":\"学生不努力，导师能怎么办？\",\"url\":\"https://hub.baai.ac.cn/view/3027\",\"date\":\"2020-10-22\",\"extras\":[],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0222\",\"title\":\"Nature’s guide for mentors\",\"url\":\"https://www.nature.com/articles/447791a.pdf\",\"date\":\"2020-06-06\",\"extras\":[{\"label\":\"《Nature》发文：好导师的16个标准\",\"url\":\"https://www.toutiao.com/i6835253788102623747/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1591526703&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202006071845020100260760843B257EE1&group_id=6835253788102623747\",\"type\":\"相关\"}],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0223\",\"title\":\"真正的大学老师，是那些无需打卡和考评，也会不可遏止地要去读书写作和上课的人\",\"url\":\"https://mp.weixin.qq.com/s/Lm2AX39HiyDEis2iQ6UTQA\",\"date\":\"2021-01-16\",\"extras\":[],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0224\",\"title\":\"拒绝不公平的师生关系，MIT霸气护学生：你换导师，我替你买单\",\"url\":\"https://mp.weixin.qq.com/s/2ZOv5lgMFHOCeXflwZYF5Q\",\"date\":\"2021-02-28\",\"extras\":[],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0225\",\"title\":\"选错导师误终身？Nature大调查显示 ：全球1/4博士生想换导师\",\"url\":\"https://mp.weixin.qq.com/s/_e0Bd66qyBPbyAdiMZVUqQ\",\"date\":\"2021-03-07\",\"extras\":[],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0226\",\"title\":\"知乎高赞话题引热议，不坑博士后的导师怎么找？\",\"url\":\"https://mp.weixin.qq.com/s/FigOPOQWpp2RCLl8u9ftHQ\",\"date\":\"2021-03-16\",\"extras\":[],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0227\",\"title\":\"教育部关于印发《研究生导师指导行为准则》的通知\",\"url\":\"http://www.moe.gov.cn/srcsite/A22/s7065/202011/t20201111_499442.html\",\"date\":\"2020-11-04\",\"extras\":[],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0228\",\"title\":\"985高校博士：师从院士的我，直到毕业也没和导师单独说过一句话\",\"url\":\"https://mp.weixin.qq.com/s/DE9NLdZjx764JlVUlzYBEA\",\"date\":\"2021-07-25\",\"extras\":[],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0229\",\"title\":\"对号入座：最让人讨厌的10种研究生导师！\",\"url\":\"https://mp.weixin.qq.com/s/E_sLxI-4tqQkMx0jD0CwsA\",\"date\":\"2021-11-02\",\"extras\":[],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0230\",\"title\":\"研究生如何与导师沟通？来自青年教师的视角\",\"url\":\"https://mp.weixin.qq.com/s/-cugdkrpZ2h7nmhmoZa7cA\",\"date\":\"2021-11-22\",\"extras\":[],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0231\",\"title\":\"为什么博导都希望，自己的博士生毕业也去高校当老师？\\\"直白点说, 自己人好办事\\\"\",\"url\":\"https://mp.weixin.qq.com/s/74EUgGgL_XMazzGawrPyBA\",\"date\":\"2022-03-04\",\"extras\":[],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0232\",\"title\":\"博士读一半，导师跳槽了！博士生把亲身经历发在了Science上\",\"url\":\"https://mp.weixin.qq.com/s/_FXSWudHOV33EcijNL2m0A\",\"date\":\"2022-06-06\",\"extras\":[],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0233\",\"title\":\"导师对帮助研究生顺利完成学业提出了20条劝告：第一，不要有度假休息的打算..\",\"url\":\"https://mp.weixin.qq.com/s/9LKu4TQcLTgsYafzzOxGOg\",\"date\":\"2022-07-02\",\"extras\":[],\"originalCategory\":\"博士生的导师\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0234\",\"title\":\"博一结束后的一些反思\",\"url\":\"https://mp.weixin.qq.com/s/DQevJoclXgdNa47_mlGokA\",\"date\":\"2021-08-30\",\"extras\":[],\"originalCategory\":\"读博期间\",\"nodeId\":\"during-phd\"},{\"id\":\"art-0235\",\"title\":\"注意！这5种博士千万不要招进课题组\",\"url\":\"https://mp.weixin.qq.com/s/V-6jqON_bAA0dGwdN1TJAw\",\"date\":\"2024-01-15\",\"extras\":[],\"originalCategory\":\"读博期间\",\"nodeId\":\"during-phd\"},{\"id\":\"art-0236\",\"title\":\"只七个案例，读博读废了是种什么样的体验？\",\"url\":\"https://mp.weixin.qq.com/s/h6mY8W0-boNLQgbc7lny_A\",\"date\":\"2021-01-07\",\"extras\":[],\"originalCategory\":\"延期毕业问题\",\"nodeId\":\"delayed-graduation\"},{\"id\":\"art-0237\",\"title\":\"只有4成博士不延毕，其中有多少是“混子”？\",\"url\":\"https://www.toutiao.com/i6895611515487945230/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1605597885&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20201117152445010147083048010847A5&group_id=6895611515487945230\",\"date\":\"2020-11-16\",\"extras\":[],\"originalCategory\":\"延期毕业问题\",\"nodeId\":\"delayed-graduation\"},{\"id\":\"art-0238\",\"title\":\"985名校开除52名博士生：在最好的位置懒惰，你会失去什么？\",\"url\":\"https://www.toutiao.com/i6889689045614461452/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1604163836&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202011010103560101441200671A64373B&group_id=6889689045614461452\",\"date\":\"2020-10-31\",\"extras\":[],\"originalCategory\":\"延期毕业问题\",\"nodeId\":\"delayed-graduation\"},{\"id\":\"art-0239\",\"title\":\"加快读博失败的10种方法\",\"url\":\"https://mp.weixin.qq.com/s/CyCPxLk7u-ECTcMNaFK_MQ\",\"date\":\"2020-10-28\",\"extras\":[],\"originalCategory\":\"延期毕业问题\",\"nodeId\":\"delayed-graduation\"},{\"id\":\"art-0240\",\"title\":\"博士生延期的十大原因！以及导师无法原谅你的五个错误……\",\"url\":\"https://mp.weixin.qq.com/s/-cStKx_PijLUGyaZSNoF2g\",\"date\":\"2020-10-09\",\"extras\":[],\"originalCategory\":\"延期毕业问题\",\"nodeId\":\"delayed-graduation\"},{\"id\":\"art-0241\",\"title\":\"拿什么拯救你？我的博士延毕\",\"url\":\"https://mp.weixin.qq.com/s/tDPJd4jX0XSRGc-vgsJ9vA\",\"date\":\"2020-09-17\",\"extras\":[],\"originalCategory\":\"延期毕业问题\",\"nodeId\":\"delayed-graduation\"},{\"id\":\"art-0242\",\"title\":\"博士生的延期毕业率到底有多高——基于2017年全国离校调查数据的实证研究\",\"url\":\"http://journal.ustc.edu.cn/ch/reader/view_abstract.aspx?file_no=20200107&flag=1\",\"date\":\"2019\",\"extras\":[],\"originalCategory\":\"延期毕业问题\",\"nodeId\":\"delayed-graduation\"},{\"id\":\"art-0243\",\"title\":\"这所高校再动真格！11名博士要被退学\",\"url\":\"https://mp.weixin.qq.com/s/_p0Tejw8ebjX5ibOPILxJw\",\"date\":\"2020-08-10\",\"extras\":[],\"originalCategory\":\"延期毕业问题\",\"nodeId\":\"delayed-graduation\"},{\"id\":\"art-0244\",\"title\":\"博士第六年还没有发Paper是一种什么样的体验？\",\"url\":\"https://mp.weixin.qq.com/s/RYQlWZqSL4hnTysvbToz5A\",\"date\":\"2022-05-28\",\"extras\":[],\"originalCategory\":\"延期毕业问题\",\"nodeId\":\"delayed-graduation\"},{\"id\":\"art-0245\",\"title\":\"博士学位真的那么重要吗？上交大博士亲述科研心路，获4万高赞，网友：这是知乎最好的回答\",\"url\":\"https://mp.weixin.qq.com/s/P_0UlEC4F90SC7ENNQn4bw\",\"date\":\"2020-04-18\",\"extras\":[],\"originalCategory\":\"博士学位的重要性\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0246\",\"title\":\"毕业一年后，论文被“二次抽检”不合格，北大5名博士被撤销博士学位！\",\"url\":\"https://mp.weixin.qq.com/s/K-z6Is-avYoIBLqyVYfuEA\",\"date\":\"2023-05-25\",\"extras\":[],\"originalCategory\":\"博士学位论文\",\"nodeId\":\"doctoral-thesis\"},{\"id\":\"art-0247\",\"title\":\"欧美博士论文，为何不像我国这样重视盲审？\",\"url\":\"https://mp.weixin.qq.com/s/pjYt621lBPZ1sP4MnWVXgw\",\"date\":\"2024-06-29\",\"extras\":[],\"originalCategory\":\"博士学位论文\",\"nodeId\":\"doctoral-thesis\"},{\"id\":\"art-0248\",\"title\":\"如何撰写好你的博士论文？CMU-Priya博士这30页ppt为你指点\",\"url\":\"http://tjzhifei.github.io/links/How%20To%20Write%20a%20Good%20(no,%20Great)%20PhD%20Dissertation.pdf\",\"date\":\"2020-11-06\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0249\",\"title\":\"这篇博士毕业论文致谢句句诛心......\",\"url\":\"https://mp.weixin.qq.com/s/ZcplsvbATBWUOQyrYsHxfQ\",\"date\":\"2020-10-10\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0250\",\"title\":\"重磅：学位论文作假将纳入信用记录！\",\"url\":\"https://mp.weixin.qq.com/s?__biz=MzU4MTg1NTIyMg==&mid=2247514797&idx=2&sn=ab303e8b4d71deaeed47cf74da3a6105&chksm=fd43c834ca3441220dc9366e4353a73505a3b3d291192feab01a646e4560f33fdb917d9998df&scene=21#wechat_redirect\",\"date\":\"2020-09\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0251\",\"title\":\"最新！教育部发文：立刻全面排查近5年博士、硕士学位论文作假行为！\",\"url\":\"https://mp.weixin.qq.com/s/T3J8Xsel0zz8AgdrKk46wA\",\"date\":\"2020-09-05\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0252\",\"title\":\"如何撰写高水平的博士论文？超全论文指导！\",\"url\":\"https://mp.weixin.qq.com/s/TTbWrCzNTtg3IYdjnLhs-A\",\"date\":\"2020-09-28\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0253\",\"title\":\"论文答辩，老师会仔细看论文内容吗？\",\"url\":\"https://mp.weixin.qq.com/s/TFiB-7N5xBN_ZbrH8eXmJQ\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0254\",\"title\":\"怎样写好开题报告？\",\"url\":\"https://zhuanlan.zhihu.com/p/158163908\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0255\",\"title\":\"Writing Tips for PhD Theses (博士论文写作技巧)\",\"url\":\"https://www.karlwhelan.com/Teaching/PhD/phd-writing-talk.pdf\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0256\",\"title\":\"如何撰写毕业论文\",\"url\":\"https://mp.weixin.qq.com/s/UaniW1Ba8lMFtwx4O5yhuw\",\"date\":\"2020-04-03\",\"extras\":[{\"label\":\"PPT\",\"url\":\"http://www.nlpr.ia.ac.cn/cip/ZongReportandLecture/Reports/2014.02.27%20Writing.pdf\",\"type\":\"PPT\"}],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0257\",\"title\":\"盘点世上最牛的5篇博士论文，跪拜！\",\"url\":\"https://www.sohu.com/a/335823038_466874\",\"date\":\"2019-08-23\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0258\",\"title\":\"世上最牛博士论文是这样的！\",\"url\":\"https://mp.weixin.qq.com/s/GVR9CqOntFh_D9hD2AWBMQ\",\"date\":\"2019-02-06\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0259\",\"title\":\"我是如何在3个月内写出博士论文的？\",\"url\":\"https://mp.weixin.qq.com/s/th9Vey-CM_MLHpGl2cM_6A\",\"date\":\"2021-02-06\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0260\",\"title\":\"从选题到答辩：优秀博士论文写作最全面的经验分享\",\"url\":\"https://mp.weixin.qq.com/s/KwwOkrY2flDOFQiBDdly6g\",\"date\":\"2021-03-02\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0261\",\"title\":\"教育部：学术不端，撤销学位！博士答辩未通过的，可建议授予硕士学位\",\"url\":\"https://mp.weixin.qq.com/s/ahyXg6EBCQAn_F1yLYTyBg\",\"date\":\"2021-03-16\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0262\",\"title\":\"研究生学位论文开题的要件、要素和程序\",\"url\":\"https://mp.weixin.qq.com/s/KQDZfnF70gN45_fuDXDbyQ\",\"date\":\"2021-04-03\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0263\",\"title\":\"“最强”博士论文答辩阵容：6位院士，副院长任答辩秘书！\",\"url\":\"https://mp.weixin.qq.com/s/o-sOdpjT7crKQkkiOL1KXw\",\"date\":\"2022-01-02\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0264\",\"title\":\"盲审挂了，博士惨遭清退，导师发声炮轰某985：不尊重人才，不再与其有任何瓜葛！\",\"url\":\"https://mp.weixin.qq.com/s/ADcYCT4sJM_Et0ymHtNrVA\",\"date\":\"2022-07-09\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0265\",\"title\":\"计算机科学博士经验：准备几个月，答辩半小时\",\"url\":\"https://www.toutiao.com/article/7174662564612768312/?app=news_article&timestamp=1670516754&use_new_style=1&req_id=202212090025549F83CC7924DF5E745135&group_id=7174662564612768312&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=197c0e01-5332-495c-ae82-c43505576eb5&source=m_redirect&wid=1670596084418\",\"date\":\"2022-12-08\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0266\",\"title\":\"好甜！工科男博士论文答辩后，现场又给女友准备了个恋爱答辩，成功求婚！\",\"url\":\"https://mp.weixin.qq.com/s/7FJIX_yuOr3dOOtIsfdLfA\",\"date\":\"2023-06-20\",\"extras\":[],\"originalCategory\":\"学位论文答辩\",\"nodeId\":\"thesis-defense\"},{\"id\":\"art-0267\",\"title\":\"一位中科院自动化研究所博士的论文致谢：求学22载，计算机终成一生的事业与希望\",\"url\":\"https://mp.weixin.qq.com/s/HMUfTUpmvKSq8gQG1HG37w\",\"date\":\"2021-04-18\",\"extras\":[{\"label\":\"论文致谢走红后，中科院博士回信了！\",\"url\":\"https://mp.weixin.qq.com/s/boMW0QTa_YMbg_1Hdwn-ng\",\"type\":\"相关\"},{\"label\":\"博士论文致谢走红后，黄国平母校演讲再刷屏！\",\"url\":\"https://mp.weixin.qq.com/s/9sWQyo2GQF5085DXdm6SHw\",\"type\":\"相关\"}],\"originalCategory\":\"学位论文致谢\",\"nodeId\":\"thesis-acknowledgements\"},{\"id\":\"art-0268\",\"title\":\"AI研究生的文学情怀，厦大硕士毕业生文言致谢聊三年求学路\",\"url\":\"https://mp.weixin.qq.com/s/UXu54Y7h6uFAh18wkI02GQ\",\"date\":\"2021-05-17\",\"extras\":[],\"originalCategory\":\"学位论文致谢\",\"nodeId\":\"thesis-acknowledgements\"},{\"id\":\"art-0269\",\"title\":\"兰州大学研究生导师的《致谢》火了：“我从来不曾优秀过，也从来不曾放弃过！”\",\"url\":\"https://mp.weixin.qq.com/s/DNgRgPnLpV32j5JsFbe6vw\",\"date\":\"2021-12-26\",\"extras\":[],\"originalCategory\":\"学位论文致谢\",\"nodeId\":\"thesis-acknowledgements\"},{\"id\":\"art-0270\",\"title\":\"我被感动了，这是我任高校教师以来，毕业论文的感谢是写得最好的\",\"url\":\"https://www.toutiao.com/article/7081555940851368483/?app=news_article&timestamp=1648811902&use_new_style=1&req_id=20220401191821010158024226141661D6&group_id=7081555940851368483&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=3cf8cffe-da24-4ed3-8072-64fe88f12afc\",\"date\":\"2022-04-01\",\"extras\":[],\"originalCategory\":\"学位论文致谢\",\"nodeId\":\"thesis-acknowledgements\"},{\"id\":\"art-0271\",\"title\":\"这篇寒门博士论文致谢火了：回首望过去，可怜无数山\",\"url\":\"https://mp.weixin.qq.com/s/jDS9_yrSRYY_XTiuCnzJPA\",\"date\":\"2022-06-21\",\"extras\":[],\"originalCategory\":\"学位论文致谢\",\"nodeId\":\"thesis-acknowledgements\"},{\"id\":\"art-0272\",\"title\":\"【学术相关】西北大学博士论文鸣谢感人涕下， 抛弃“铁饭碗”的勇气激励迷茫的你\",\"url\":\"https://mp.weixin.qq.com/s/SWKvfnoA8G7-dlquBTe68A\",\"date\":\"2023-02-24\",\"extras\":[],\"originalCategory\":\"学位论文致谢\",\"nodeId\":\"thesis-acknowledgements\"},{\"id\":\"art-0273\",\"title\":\"博士毕业论文致谢句句诛心，博士女朋友回应句句暖心\",\"url\":\"https://mp.weixin.qq.com/s/pZoco8eAGipAwBUmxkZRLQ\",\"date\":\"2023-03-09\",\"extras\":[],\"originalCategory\":\"学位论文致谢\",\"nodeId\":\"thesis-acknowledgements\"},{\"id\":\"art-0274\",\"title\":\"又一博士论文致谢，被顶上热搜！\",\"url\":\"https://mp.weixin.qq.com/s/dgIz64fvLFSwGHoWwkC-1Q\",\"date\":\"2023-06-19\",\"extras\":[],\"originalCategory\":\"学位论文致谢\",\"nodeId\":\"thesis-acknowledgements\"},{\"id\":\"art-0275\",\"title\":\"泪目！博士论文致谢走红：感谢博一与我结婚的妻子\",\"url\":\"https://mp.weixin.qq.com/s/9FKxsf96dfMjnH4t5XXS8g\",\"date\":\"2024-06-16\",\"extras\":[],\"originalCategory\":\"学位论文致谢\",\"nodeId\":\"thesis-acknowledgements\"},{\"id\":\"art-0276\",\"title\":\"川大校长李言荣：提出真问题比热衷“填补空白”更重要\",\"url\":\"https://www.toutiao.com/i7075306374225330702/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1647430307&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20220316193147010158155167100D0B36&share_token=5102bfa8-74d1-4850-b28a-b57f6ab07233&group_id=7075306374225330702\",\"date\":\"2022-03-15\",\"extras\":[],\"originalCategory\":\"校长演讲\",\"nodeId\":\"president-speeches\"},{\"id\":\"art-0277\",\"title\":\"川大校长李言荣：培养拔尖人才，教师科研经费应保持在合理区间内\",\"url\":\"https://www.toutiao.com/article/7099700795288961570/?app=news_article&timestamp=1653091461&use_new_style=1&req_id=202205210804200101502221571017D811&group_id=7099700795288961570&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=16b1489d-bc9f-430c-825f-b1fc19b041a2&wid=1653101876719\",\"date\":\"2022-05-20\",\"extras\":[],\"originalCategory\":\"校长演讲\",\"nodeId\":\"president-speeches\"},{\"id\":\"art-0278\",\"title\":\"朱松纯院长在北京大学智能学院2022届毕业典礼上的讲话：未名之问、人生之问、时代之问\",\"url\":\"https://mp.weixin.qq.com/s/ME-rG9iEih4Vc3RtyzuIWA\",\"date\":\"2022-07-09\",\"extras\":[],\"originalCategory\":\"校长演讲\",\"nodeId\":\"president-speeches\"},{\"id\":\"art-0279\",\"title\":\"川大校长李言荣：培养基础拔尖人才，就要舍得投入人力物力和财力\",\"url\":\"https://mp.weixin.qq.com/s/QVNCYdwgTe-WutWg7661Fw\",\"date\":\"2022-07-22\",\"extras\":[],\"originalCategory\":\"校长演讲\",\"nodeId\":\"president-speeches\"},{\"id\":\"art-0280\",\"title\":\"以创新之力高擎时代之帆|校长王树新在2024级研究生开学典礼上的讲话\",\"url\":\"https://mp.weixin.qq.com/s/LDDYxpN3w2-peC7tzakcCg\",\"date\":\"2024-09-07\",\"extras\":[],\"originalCategory\":\"校长演讲\",\"nodeId\":\"president-speeches\"},{\"id\":\"art-0281\",\"title\":\"所长致辞 | 徐波所长：创新驱动发展，培育拔尖人才\",\"url\":\"https://mp.weixin.qq.com/s/-M84dYXr4Vd5IboUNY8YzQ\",\"date\":\"2021-06-24\",\"extras\":[],\"originalCategory\":\"毕业典礼\",\"nodeId\":\"graduation-ceremony\"},{\"id\":\"art-0282\",\"title\":\"英伟达LLM研究科学家岗位门槛狂卷，至少8篇顶会！\",\"url\":\"https://mp.weixin.qq.com/s/oCEJkQyUfeBEGjaHusxsNQ\",\"date\":\"2023-07-28\",\"extras\":[],\"originalCategory\":\"博士就业\",\"nodeId\":\"graduate-destinations\"},{\"id\":\"art-0283\",\"title\":\"安徽师范大学录6名博士辅导员，4人毕业于985高校，东南大学2人\",\"url\":\"https://mp.weixin.qq.com/s/0YytPrK_XSxbLcC_WtH_nA\",\"date\":\"2024-07-06\",\"extras\":[],\"originalCategory\":\"博士就业\",\"nodeId\":\"graduate-destinations\"},{\"id\":\"art-0284\",\"title\":\"23 届校招技术岗薪资汇总\",\"url\":\"https://mp.weixin.qq.com/s/-YCMondidoeMaDFxO1Et0g\",\"date\":\"2023-07-17\",\"extras\":[],\"originalCategory\":\"校招薪酬\",\"nodeId\":\"graduate-destinations\"},{\"id\":\"art-0285\",\"title\":\"走进清华大学成像与智能技术实验室——“一些人绕过问题，我想去解决问题”\",\"url\":\"https://article.xuexi.cn/articles/index.html?art_id=6056185063035813380&item_id=6056185063035813380&study_style_id=feeds_default&pid=54741671380482683&ptype=75&source=share&share_to=wx_feed\",\"date\":\"2022-02-15\",\"extras\":[],\"originalCategory\":\"智能技术实验室\",\"nodeId\":\"talent-institutions\"},{\"id\":\"art-0286\",\"title\":\"国内师范大学排行榜：第一名毋庸置疑，西南大学显得有些格格不入\",\"url\":\"https://www.toutiao.com/i7018104359049363979/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1634219749&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202110142155490101510650301220D06F&share_token=736a698a-b2fb-43cc-832a-88c6713f94d6&group_id=7018104359049363979\",\"date\":\"2021-10-13\",\"extras\":[],\"originalCategory\":\"高校排行榜\",\"nodeId\":\"university-rankings\"},{\"id\":\"art-0287\",\"title\":\"工业界和学术界最大区别是什么？\",\"url\":\"https://mp.weixin.qq.com/s/yWUVTeZ6SBd7OCqf6nnVEw\",\"date\":\"2021-11-03\",\"extras\":[],\"originalCategory\":\"学术界和工业界\",\"nodeId\":\"academia-industry\"},{\"id\":\"art-0288\",\"title\":\"Nature：大批学者正在涌向工业界，与国内趋势相反？\",\"url\":\"https://mp.weixin.qq.com/s/Ote4COGiS93dFR_NPVNkBQ\",\"date\":\"2022-06-07\",\"extras\":[],\"originalCategory\":\"学术界和工业界\",\"nodeId\":\"academia-industry\"},{\"id\":\"art-0289\",\"title\":\"一位博士在华为的22年\",\"url\":\"https://mp.weixin.qq.com/s/M2g04lvovmb02Nzmbv3_6A\",\"date\":\"2022-07-03\",\"extras\":[],\"originalCategory\":\"学术界和工业界\",\"nodeId\":\"academia-industry\"},{\"id\":\"art-0290\",\"title\":\"工业界和学术界最大区别是什么？\",\"url\":\"https://mp.weixin.qq.com/s/WcXSLHEPkeTU8NTHXE1MRQ\",\"date\":\"2022-07-26\",\"extras\":[],\"originalCategory\":\"学术界和工业界\",\"nodeId\":\"academia-industry\"},{\"id\":\"art-0291\",\"title\":\"工业界和学术界最大区别是什么？\",\"url\":\"https://mp.weixin.qq.com/s/DSxkYxBL9cAC3D7O5bzfgQ\",\"date\":\"2022-10-21\",\"extras\":[],\"originalCategory\":\"学术界和工业界\",\"nodeId\":\"academia-industry\"},{\"id\":\"art-0292\",\"title\":\"在名校“垫底”和二流学校“拔尖”，哪条路更容易成功？研究结果令人惊讶…\",\"url\":\"https://mp.weixin.qq.com/s/UXu54Y7h6uFAh18wkI02GQ\",\"date\":\"2021-06-01\",\"extras\":[],\"originalCategory\":\"博士婚姻研究\",\"nodeId\":\"life-health\"},{\"id\":\"art-0293\",\"title\":\"上海女博士“择偶条件”惹争议，相亲像是在许愿，网友：别做梦了 ！\",\"url\":\"https://mp.weixin.qq.com/s/u75ErH4mxd4xH7YC575yvw\",\"date\":\"2022-05-23\",\"extras\":[],\"originalCategory\":\"博士婚姻研究\",\"nodeId\":\"life-health\"},{\"id\":\"art-0294\",\"title\":\"一位博士的婚姻研究：为什么这么多高学历女性不结婚？\",\"url\":\"https://mp.weixin.qq.com/s/AouCRe4-buZLP5MfMu_Jbw\",\"date\":\"2021-03-11\",\"extras\":[],\"originalCategory\":\"博士婚姻研究\",\"nodeId\":\"life-health\"},{\"id\":\"art-0295\",\"title\":\"二十载AI论文大调查，十万多篇论文分析“学界鸿沟在加剧”\",\"url\":\"https://mp.weixin.qq.com/s/C91ofL_fNMPjEWhHfz-OVg\",\"date\":\"2020-11-22\",\"extras\":[],\"originalCategory\":\"AI论文调研\",\"nodeId\":\"ai-paper-survey\"},{\"id\":\"art-0296\",\"title\":\"ei刊物和sci刊物区别\",\"url\":\"https://www.toutiao.com/i6897466130898715147/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1605991937&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20201122045216010028056197135D2531&group_id=6897466130898715147\",\"date\":\"2020-11-21\",\"extras\":[],\"originalCategory\":\"AI论文调研\",\"nodeId\":\"ai-paper-survey\"},{\"id\":\"art-0297\",\"title\":\"知乎热议20年科研怪状：为何论文创新性越强越难发表，跟风修修补补反而更容易发？\",\"url\":\"https://mp.weixin.qq.com/s/UBh60KyTDbZzfQ-_up4gJQ\",\"date\":\"2021-09-14\",\"extras\":[],\"originalCategory\":\"AI论文调研\",\"nodeId\":\"ai-paper-survey\"},{\"id\":\"art-0298\",\"title\":\"被引次数前1%的论文中，中国数量第一\",\"url\":\"https://mp.weixin.qq.com/s/Yfqf-lZrdOivOHiyCTSgUA\",\"date\":\"2022-08-18\",\"extras\":[],\"originalCategory\":\"AI论文调研\",\"nodeId\":\"ai-paper-survey\"},{\"id\":\"art-0299\",\"title\":\"中文期刊何时能出头？等英语不再统治学术圈的时候\",\"url\":\"https://mp.weixin.qq.com/s/58UdP8zVGaOTfu9zkte4gQ\",\"date\":\"2021-02-17\",\"extras\":[],\"originalCategory\":\"中文期刊\",\"nodeId\":\"chinese-journals\"},{\"id\":\"art-0300\",\"title\":\"如何评价IEEE Access成为了Top期刊？\",\"url\":\"https://mp.weixin.qq.com/s/r-a-5-OV5kWJ5dOx2jYE6w\",\"date\":\"2021-03-14\",\"extras\":[],\"originalCategory\":\"期刊评价\",\"nodeId\":\"journal-evaluation\"},{\"id\":\"art-0301\",\"title\":\"重磅！顶级一区期刊官宣：明年起将不再拒稿！\",\"url\":\"https://mp.weixin.qq.com/s/hHPp-L-1ReTJMX4cqUZS8Q\",\"date\":\"2022-10-26\",\"extras\":[],\"originalCategory\":\"期刊评价\",\"nodeId\":\"journal-evaluation\"},{\"id\":\"art-0302\",\"title\":\"太卷了？大学生“逆向考研”引热议\",\"url\":\"https://mp.weixin.qq.com/s/T3GaiboB2cIJMhRxbF5Vzg\",\"date\":\"2022-09-17\",\"extras\":[],\"originalCategory\":\"考研热潮\",\"nodeId\":\"postgraduate-fever\"},{\"id\":\"art-0303\",\"title\":\"快讯！2023年研考国家线发布\",\"url\":\"https://mp.weixin.qq.com/s/JtohmVJo3TJF3qSOQsrekA\",\"date\":\"2023-03-10\",\"extras\":[],\"originalCategory\":\"考研热潮\",\"nodeId\":\"postgraduate-fever\"},{\"id\":\"art-0304\",\"title\":\"中国科学院大学，成功上岸！\",\"url\":\"https://mp.weixin.qq.com/s/0boXNbUTfm1-nv3G3NyZjQ\",\"date\":\"2023-05-21\",\"extras\":[],\"originalCategory\":\"考研热潮\",\"nodeId\":\"postgraduate-fever\"},{\"id\":\"art-0305\",\"title\":\"陈说 |浅谈科研的价值和难度\",\"url\":\"https://mp.weixin.qq.com/s/3DkzP9YrGIRabLmuVzT_uw\",\"date\":\"2022-04-06\",\"extras\":[],\"originalCategory\":\"科研的价值与难度\",\"nodeId\":\"phd-choice\"},{\"id\":\"art-0306\",\"title\":\"习近平：我国青年科技人才存在机会少、通道窄、生活压力大等问题，要重视解决面临的实际困难\",\"url\":\"https://mp.weixin.qq.com/s/INUqSSrIiRKlgJKln0QjlQ\",\"date\":\"2021-12-16\",\"extras\":[],\"originalCategory\":\"青年科技人才政策\",\"nodeId\":\"talent-institutions\"},{\"id\":\"art-0307\",\"title\":\"如果再这么玩下去，中国的科研就没戏了\",\"url\":\"https://mp.weixin.qq.com/s/IAP9p8lH_q_9ThgAY82F8A\",\"date\":\"2022-02-21\",\"extras\":[],\"originalCategory\":\"青年科技人才政策\",\"nodeId\":\"talent-institutions\"},{\"id\":\"art-0308\",\"title\":\"院士发声：科研人也要养家，非升即走只能做短平快的研究\",\"url\":\"https://mp.weixin.qq.com/s/_J8-Z4006XkfR3wDR1MZGA\",\"date\":\"2022-07-19\",\"extras\":[],\"originalCategory\":\"青年科技人才政策\",\"nodeId\":\"talent-institutions\"},{\"id\":\"art-0309\",\"title\":\"工信部：加大青年科技人才薪酬、住房、子女入学支持力度\",\"url\":\"https://mp.weixin.qq.com/s/i0hnSExcGumjr2m7b_cQwA\",\"date\":\"2022-10-20\",\"extras\":[],\"originalCategory\":\"青年科技人才政策\",\"nodeId\":\"talent-institutions\"},{\"id\":\"art-0310\",\"title\":\"讲座回顾｜傅其林：以重大科研项目为平台推动人才培养\",\"url\":\"https://mp.weixin.qq.com/s/jZYB2BCvEQb9CDEBfnWYkQ\",\"date\":\"2023-03-07\",\"extras\":[],\"originalCategory\":\"青年科技人才政策\",\"nodeId\":\"talent-institutions\"},{\"id\":\"art-0311\",\"title\":\"33岁任加州伯克利终身教授！杨培东：要让青年学者有自己的“小金库”\",\"url\":\"https://www.toutiao.com/article/7218003977353429507/?app=news_article&timestamp=1680582994&use_new_style=1&req_id=20230404123633B70ABF11D8B47551B460&group_id=7218003977353429507&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=feb77c05-8f51-4eb7-a13d-ffdb9b3eebbc&source=m_redirect\",\"date\":\"2023-04-04\",\"extras\":[],\"originalCategory\":\"青年科技人才政策\",\"nodeId\":\"talent-institutions\"},{\"id\":\"art-0312\",\"title\":\"中共中央办公厅 国务院办公厅印发《关于进一步加强青年科技人才培养和使用的若干措施》\",\"url\":\"http://finance.people.com.cn/n1/2023/0827/c1004-40064760.html\",\"date\":\"2023-08-27\",\"extras\":[{\"label\":\"政策解读 | 科技部负责同志解读《关于进一步加强青年科技人才培养和使用的若干措施》\",\"url\":\"https://mp.weixin.qq.com/s/nfzzBRVXak5XHrHNV2GODg\",\"type\":\"相关\"},{\"label\":\"青年科技工作者注意了，重磅政策发布！\",\"url\":\"https://mp.weixin.qq.com/s/Ii4ry3dKaqFmm9qyyP3r0w\",\"type\":\"相关\"}],\"originalCategory\":\"青年科技人才政策\",\"nodeId\":\"talent-institutions\"},{\"id\":\"art-0313\",\"title\":\"教育部：每年遴选一批优秀青年教师，给予稳定支持\",\"url\":\"https://mp.weixin.qq.com/s/zWhhFf-QVYFFjcwlS5P0HA\",\"date\":\"2024-10-24\",\"extras\":[],\"originalCategory\":\"青年科技人才政策\",\"nodeId\":\"talent-institutions\"},{\"id\":\"art-0314\",\"title\":\"正式启动！三问四川科研经费“包干制”试点\",\"url\":\"https://www.toutiao.com/i6916850681014026759/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1610463810&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202101122303290101490602241C49C285&share_token=75cb9462-a98c-4eab-bb9b-d5986a3252d3&group_id=6916850681014026759\",\"date\":\"2021-01-12\",\"extras\":[],\"originalCategory\":\"科研经费管理\",\"nodeId\":\"research-funding\"},{\"id\":\"art-0315\",\"title\":\"这些开支高风险 | 常见科研经费违规和不合理使用典型问题\",\"url\":\"https://mp.weixin.qq.com/s/iDs_RU6yD_gFdr-MmWLwuA\",\"date\":\"2021-03-08\",\"extras\":[],\"originalCategory\":\"科研经费管理\",\"nodeId\":\"research-funding\"},{\"id\":\"art-0316\",\"title\":\"速来！你要的科研人员及科研财务助理常用国家科研经费管理政策汇编PDF版来了\",\"url\":\"https://mp.weixin.qq.com/s/gSyymPn3qtPH7aJ48b_43g\",\"date\":\"2021-07-14\",\"extras\":[],\"originalCategory\":\"科研经费管理\",\"nodeId\":\"research-funding\"},{\"id\":\"art-0317\",\"title\":\"专访陈天桥：把钱投给甘坐冷板凳的AI研究员\",\"url\":\"https://mp.weixin.qq.com/s/FDOUYyQ_q9Z8j9P4cjIDJQ\",\"date\":\"2021-08-05\",\"extras\":[],\"originalCategory\":\"科研经费管理\",\"nodeId\":\"research-funding\"},{\"id\":\"art-0318\",\"title\":\"国务院：科研资源向优秀人才和团队倾斜，谁能干、谁干得好，就支持谁！\",\"url\":\"https://mp.weixin.qq.com/s/osNupz_kSt0yGN9-srcOqA\",\"date\":\"2021-08-23\",\"extras\":[],\"originalCategory\":\"科研经费管理\",\"nodeId\":\"research-funding\"},{\"id\":\"art-0319\",\"title\":\"科研经费管理更细更实（深阅读·关注科研经费管理）\",\"url\":\"https://wap.peopleapp.com/article/6586075/6463443\",\"date\":\"2022-03-23\",\"extras\":[],\"originalCategory\":\"科研经费管理\",\"nodeId\":\"research-funding\"},{\"id\":\"art-0320\",\"title\":\"硕士研究生面试该注意什么？\",\"url\":\"https://mp.weixin.qq.com/s/93B3fM0nZO8cqqE7I-eybQ\",\"date\":\"2022-04-02\",\"extras\":[],\"originalCategory\":\"准硕博学生如何准备面试\",\"nodeId\":\"admissions\"},{\"id\":\"art-0321\",\"title\":\"这位导师的招生要求刷屏了！诚招领军学生：带领导师获批不低于100万元的项目\",\"url\":\"https://mp.weixin.qq.com/s/02V2d1irms2edyv1WtCK4w\",\"date\":\"2021-04-10\",\"extras\":[],\"originalCategory\":\"导师招生神奇要求\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0322\",\"title\":\"有哪个教授敢在官方介绍里说，自己是找不到才做的博士后、做期刊审稿人是被人拉去的？\",\"url\":\"https://www.toutiao.com/w/1744189935079503/?app=&timestamp=1663505487&use_new_style=1&wxshare_count=2&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=8742cda6-da9f-4527-a4a1-1ff2a8d0c0c3&source=m_redirect&wid=1663551457703\",\"date\":\"2022-09-17\",\"extras\":[],\"originalCategory\":\"教授真性情\",\"nodeId\":\"supervisors\"},{\"id\":\"art-0323\",\"title\":\"研究生再次大幅扩招！高校能否承载？教育部最新表态来了\",\"url\":\"https://mp.weixin.qq.com/s/vKrsqx2Fwyb6DFQsVMLW3Q\",\"date\":\"2020-12-06\",\"extras\":[],\"originalCategory\":\"我国博士研究生累积招生情况\",\"nodeId\":\"admissions\"},{\"id\":\"art-0324\",\"title\":\"教育部：2025年专硕扩招到研究生总规模2/3\",\"url\":\"https://mp.weixin.qq.com/s/i1KHpQDle4M4r08U3ZyTLw\",\"date\":\"2020-10-02\",\"extras\":[],\"originalCategory\":\"我国博士研究生累积招生情况\",\"nodeId\":\"admissions\"},{\"id\":\"art-0325\",\"title\":\"最新报告：我国博士研究生累计招生已近150万！延毕率逐年上升\",\"url\":\"https://mp.weixin.qq.com/s/e4T2NRYxxTjTzLKCwvb3Mg\",\"date\":\"2020-06-15\",\"extras\":[],\"originalCategory\":\"我国博士研究生累积招生情况\",\"nodeId\":\"admissions\"},{\"id\":\"art-0326\",\"title\":\"机器学习内卷化：博士数量激增，本硕毕业生有点慌 | reddit热议\",\"url\":\"https://mp.weixin.qq.com/s/BZcla8Xmz9V12KS7-P0j4Q\",\"date\":\"2021-04-05\",\"extras\":[],\"originalCategory\":\"我国博士研究生累积招生情况\",\"nodeId\":\"admissions\"},{\"id\":\"art-0327\",\"title\":\"2022年我国博士研究生招生人数突破13万大关！\",\"url\":\"https://mp.weixin.qq.com/s/3EpBSuqWZ1Pk88h2o3HKCw\",\"date\":\"2022-05-22\",\"extras\":[],\"originalCategory\":\"我国博士研究生累积招生情况\",\"nodeId\":\"admissions\"},{\"id\":\"art-0328\",\"title\":\"国内部分高校硕博补贴汇总！（据说某校博士在读已经年薪25w了）\",\"url\":\"https://mp.weixin.qq.com/s/jwbKrSg-wnBahSHuBq-mvg\",\"date\":\"2020-12-13\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0329\",\"title\":\"打破“唯名校”论！教育部：毕业院校、是否全日制…不得作为招聘限制条件\",\"url\":\"https://mp.weixin.qq.com/s/uzFZoDLq7_XtM2R8Bywx8g\",\"date\":\"2020-10-26\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0330\",\"title\":\"创新谈：培养更多帅才型科学家\",\"url\":\"https://m2.people.cn/r/MV8xXzMxOTA1ODIzXzEwNTNfMTYwMzY3NDM0OQ==?source=xiao&tt_from=weixin&tt_group_id=6887730246427247111&tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1603890739&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202010282112190100220201520C18CDDF&group_id=6887730246427247111\",\"date\":\"2020-10-26\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0331\",\"title\":\"教育部部长：推动有关部门把该放的事权、人权、财权放给学校\",\"url\":\"https://www.toutiao.com/i6886416240789684749/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1603407271&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=2020102306543101002202604006A7BF57&group_id=6886416240789684749\",\"date\":\"2020-10-22\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0332\",\"title\":\"重磅文件：《深化新时代教育评价改革总体方案》出台\",\"url\":\"https://mp.weixin.qq.com/s/W9gfgVxdMEzOXhrOQFArlg\",\"date\":\"2020-10-15\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0333\",\"title\":\"教育部：将给予导师决定硕博士能否毕业的自主权！\",\"url\":\"https://mp.weixin.qq.com/s?__biz=MzU4MTg1NTIyMg==&mid=2247515306&idx=1&sn=2b5662b67f77f6f13b8e09419e149687&chksm=fd43ce33ca344725b6f6ca41cc625e76934fd041faec26cd3c9db014185d6fa32fcb3f69dee1&scene=21#wechat_redirect\",\"date\":\"2020-09\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0334\",\"title\":\"重磅！教育部连发两文：不适合的导师，退出！不适合的研究生，分流！\",\"url\":\"https://mp.weixin.qq.com/s?__biz=MzU4MTg1NTIyMg==&mid=2247515596&idx=3&sn=4f5625fa30122f58a44b4c1731964da7&chksm=fd43cf55ca3446437a35e22df16fbcd24e97a6511d23255a24df3ec62abebb21cb93bf5172e4&scene=21#wechat_redirect\",\"date\":\"2020-09\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0335\",\"title\":\"导师要接受学生评价？如何加强博导岗位管理？教育部深度解读\",\"url\":\"https://mp.weixin.qq.com/s?__biz=MzU4MTg1NTIyMg==&mid=2247515679&idx=2&sn=d24c1e68bb48fa31a1f47568323aa0e7&chksm=fd43cc86ca3445909b565ff9ce65f4741c4a94cc0b093fc2210c1702c74de78801cc97810d95&scene=21#wechat_redirect\",\"date\":\"2020-09\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0336\",\"title\":\"“土博士”和“洋博士”哪个更厉害？读哪个更好？\",\"url\":\"https://mp.weixin.qq.com/s/ntjsmjrEV8xrWjzCbYM1XQ\",\"date\":\"2020-09-28\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0337\",\"title\":\"导师让学生干私活？教育部决定......\",\"url\":\"https://mp.weixin.qq.com/s/rwr1nQkMCuIjN7cq-c3wZw\",\"date\":\"2020-09-23\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0338\",\"title\":\"教育部：要敢于让人毕不了业，坚决杜绝研究生学位“注水”\",\"url\":\"https://3w.huanqiu.com/a/564394/3zzNhE3RPoj?agt=20&tt_from=weixin&tt_group_id=6875267362271003144&utm_campaign=client_share&wxshare_count=1&timestamp=1600796461&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=2020092301410001002202015227AF7C48&group_id=6875267362271003144\",\"date\":\"2020-09-22\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0339\",\"title\":\"习近平在科学家座谈会上的讲话\",\"url\":\"https://mp.weixin.qq.com/s/9e5Fo-XHWVEiqMkLdQ7-eg\",\"date\":\"2020-09-11\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0340\",\"title\":\"提升博士教育质量须加强博导岗位管理\",\"url\":\"https://www.toutiao.com/i6869909042429428237/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1599671209&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202009100106480101470830480E3D077C&group_id=6869909042429428237\",\"date\":\"2020-09-08\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0341\",\"title\":\"29所一流大学延长学制！博士3年毕业有多难？\",\"url\":\"https://mp.weixin.qq.com/s/xV44mu4ex86fnUY5fyUq3w\",\"date\":\"2020-08-28\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0342\",\"title\":\"研究生“严进严出”培养成为新常态\",\"url\":\"https://www.toutiao.com/i6862478113217970695/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1597830170&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=2020081917424901014502602221263AC3&group_id=6862478113217970695\",\"date\":\"2020-08-19\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0343\",\"title\":\"光明时评：取消论文“硬杠杠”是研究生教育分层分类发展的必然\",\"url\":\"https://m.gmw.cn/toutiao/2020-08/07/content_34068473.htm?tt_from=weixin&tt_group_id=6858148508478898695&tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1596807198&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20200807213318010028056197085B9905&group_id=6858148508478898695\",\"date\":\"2020-08-07\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0344\",\"title\":\"博士学制延长为4年 中国传媒大学启动研究生教育重大改革\",\"url\":\"https://rev.uar.hubpd.com/static/tpl/contentFrame/toutiao/contentFrame.html?itemId=96ee9e345a2b0be969320fa6d5e6192c&at=UAR-000405_374&tt_from=weixin&tt_group_id=6856955495291290126&tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1596541590&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=2020080419463001002607720906098FE6&group_id=6856955495291290126\",\"date\":\"2020-08-04\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0345\",\"title\":\"取消学术型硕士，增扩博士，北京大学这个学院做出研究生培养结构调整\",\"url\":\"https://mp.weixin.qq.com/s/RBTBxj_Ug0ByCXR2c3VAaA\",\"date\":\"2020-06-18\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0346\",\"title\":\"习近平对研究生教育工作作出重要指示\",\"url\":\"https://www.toutiao.com/i6854869658475397636/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1596033666&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=2020072922410601002805619708C2C231&group_id=6854869658475397636\",\"date\":\"2020-07-29\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0347\",\"title\":\"研究生培养体制才是我国科研体系中最重要的一环，相应改革已刻不容缓\",\"url\":\"https://mp.weixin.qq.com/s/st9lF4BEbJ7p3PPQ3XC9Kg\",\"date\":\"2019-11-28\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0348\",\"title\":\"从此，清华不再「唯论文数」！校长邱勇：大学不能把学术权力，交给期刊编辑和审稿人\",\"url\":\"https://mp.weixin.qq.com/s/GmCjP4EpFRB2AkIRdudkbQ\",\"date\":\"2021-02-28\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0349\",\"title\":\"清华大学发布新规：申请硕士学位不必发表论文！\",\"url\":\"https://mp.weixin.qq.com/s/i0tPWAZ5euDifzcBJHfCEw\",\"date\":\"2021-03-19\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0350\",\"title\":\"国科大回应：博士生每月不低于4300元！\",\"url\":\"https://mp.weixin.qq.com/s/C1brsJHOPzP0L2o22DhdtQ\",\"date\":\"2021-04-22\",\"extras\":[],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0351\",\"title\":\"科研经费博士与普通博士有什么差别？\",\"url\":\"https://zhuanlan.zhihu.com/p/447957891\",\"date\":\"\",\"extras\":[{\"label\":\"近期好多高校招收的「科研经费博士」是什么？为什么这样招收？\",\"url\":\"https://www.zhihu.com/question/328911352/answer/1260176174\",\"type\":\"相关\"},{\"label\":\"有小伙伴了解科研经费博士吗？和普通的学术型博士有没有差别？另外导师让学生承担交给学校的科研经费合理吗？\",\"url\":\"https://www.zhihu.com/question/453228975/answer/2156480451\",\"type\":\"相关\"}],\"originalCategory\":\"我国博士研究生培养结构\",\"nodeId\":\"admissions\"},{\"id\":\"art-0352\",\"title\":\"清华北大博士“内卷”的尽头，是去深圳当中学老师吗？\",\"url\":\"https://mp.weixin.qq.com/s/p3YdDHyPn20y0QZ7UTbeLg\",\"date\":\"2021-10-12\",\"extras\":[],\"originalCategory\":\"有多“内卷”\",\"nodeId\":\"involution\"},{\"id\":\"art-0353\",\"title\":\"深圳中学因招聘上热搜：名校博士挤破头想进，教学成绩也确实不服不行\",\"url\":\"https://mp.weixin.qq.com/s/9c9TBA57_YKmXg285W9azQ\",\"date\":\"2021-10-18\",\"extras\":[],\"originalCategory\":\"有多“内卷”\",\"nodeId\":\"involution\"},{\"id\":\"art-0354\",\"title\":\"美国版“非升即走”瞄准终身教授，2年评审不通过就减薪撤职\",\"url\":\"https://www.toutiao.com/i7020998585441550855/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1634731251&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202110202000500101580330160E339CBB&share_token=8d35129a-0305-49b0-91ea-6f13e79543e2&group_id=7020998585441550855\",\"date\":\"2021-10-20\",\"extras\":[],\"originalCategory\":\"有多“内卷”\",\"nodeId\":\"involution\"},{\"id\":\"art-0355\",\"title\":\"拒绝数量为王：“卷”出来的论文，正在阻碍科学发展？\",\"url\":\"https://mp.weixin.qq.com/s/-eI3COuOOo6DFFUGfRJxlg\",\"date\":\"2021-10-25\",\"extras\":[],\"originalCategory\":\"有多“内卷”\",\"nodeId\":\"involution\"},{\"id\":\"art-0356\",\"title\":\"复旦校长官宣：复旦大学即将推出“不升也能留”计划！\",\"url\":\"https://mp.weixin.qq.com/s/nGYXqq8eZ9lK5K_0r3Uk2g\",\"date\":\"2022-10-21\",\"extras\":[],\"originalCategory\":\"有多“内卷”\",\"nodeId\":\"involution\"},{\"id\":\"art-0357\",\"title\":\"应届生至少8篇顶会才能应聘英伟达科学家，震惊前谷歌大脑研究员\",\"url\":\"https://www.toutiao.com/article/7260016330072408616/?app=news_article&timestamp=1690387728&use_new_style=1&req_id=20230727000847E0146AC4BC5461F366BD&group_id=7260016330072408616&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=6fa6ae08-ed36-49ba-8ea1-c0266e7e99dd&source=m_redirect\",\"date\":\"2023-07-26\",\"extras\":[],\"originalCategory\":\"有多“内卷”\",\"nodeId\":\"involution\"},{\"id\":\"art-0358\",\"title\":\"杨从自学CS知识到入职亚马逊，他只花了8个月\",\"url\":\"https://mp.weixin.qq.com/s/O-mFQooH2lh9-254YEHTCw\",\"date\":\"2021-01-03\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0359\",\"title\":\"杨笛一：女孩长大后数理化可以很好，科研可以很鲜活\",\"url\":\"https://mp.weixin.qq.com/s/DsnjgldYaXBZX0B5AjfAEQ\",\"date\":\"2020-12-25\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0360\",\"title\":\"方浩树：本科Gap两年，确定了未来的方向，还发表了四篇顶会一作\",\"url\":\"https://mp.weixin.qq.com/s/1FYBLNZiARO1P1PJ4RPkUw\",\"date\":\"2020-12-23\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0361\",\"title\":\"唯一入选华人！恭喜浙大学子获得5万美元英伟达研究生奖学金\",\"url\":\"https://mp.weixin.qq.com/s/YVPdzvGrhX96Clt5vG4Kyg\",\"date\":\"2020-12-07\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0362\",\"title\":\"MIT数学最强本科生：2年半毕业，20多篇论文在手，还推动了停滞几十年的数学研究\",\"url\":\"https://mp.weixin.qq.com/s/MByQHu0HvtJjS7rjYVyU0A\",\"date\":\"2020-12-05\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0363\",\"title\":\"这届90后女博士对30岁不屑一顾\",\"url\":\"https://mp.weixin.qq.com/s/ASymDBxHJe2I11HJ4uyaOA\",\"date\":\"2020-11-23\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0364\",\"title\":\"硕士生两年发14篇论文！获浙大最高层次奖学金！来看看她的科研故事\",\"url\":\"https://mp.weixin.qq.com/s/QMqq8NCKlRCbGn2lcghbYg\",\"date\":\"2020-11-19\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0365\",\"title\":\"当成像模型遇上深度学习，这名北大青年学者想突破“拍摄的极限”\",\"url\":\"https://mp.weixin.qq.com/s/wurdR5Bs4SJc4UfruJ6JqQ\",\"date\":\"2020-11-19\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0366\",\"title\":\"清华最强本科毕业生Top10出炉，“从来没有什么天才学霸”\",\"url\":\"https://mp.weixin.qq.com/s/iLMJ8WbQDTbBPzq-Px07Lg\",\"date\":\"2020-11-15\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0367\",\"title\":\"神仙打架！清华公布2020特奖候选人名单，有人三篇顶会一作,还有人...\",\"url\":\"https://mp.weixin.qq.com/s/3ca1x2nSxADiYJOI8n0OJg\",\"date\":\"2020-10-24\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0368\",\"title\":\"张晓帆：一个决定将47万奖金全部投入科研的博士生\",\"url\":\"https://mp.weixin.qq.com/s/BEvwQLC1DQo1clFZkliSpQ\",\"date\":\"2020-10-22\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0369\",\"title\":\"14岁考入清华，22岁博士四年级，杜克大学杨幻睿的AI成长之路\",\"url\":\"https://mp.weixin.qq.com/s/hW9ZurYmMO6OjclG3C5hsQ\",\"date\":\"2020-10-20\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0370\",\"title\":\"谷歌2020博士生奖研金名单出炉，大陆高校无一人入选\",\"url\":\"https://mp.weixin.qq.com/s/gJfrbak1uMzKog_nANXw4w\",\"date\":\"2020-10-15\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0371\",\"title\":\"让硕博汗颜！本科生手握10余篇SCI，获多所世界顶级名校全奖直博offer\",\"url\":\"https://mp.weixin.qq.com/s/h-vhOIQoGzhunCygsBQ4kQ\",\"date\":\"2020-08-06\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0372\",\"title\":\"他曾经复读才考上三本，如今让华为开出201万年薪（其实还拒绝了360万offer）\",\"url\":\"https://mp.weixin.qq.com/s/CBbBiN5d9V4CGdIZEM5LpQ\",\"date\":\"2020-08-06\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0373\",\"title\":\"女博士年薪156万入职华为！实力演绎美貌与智慧并重\",\"url\":\"https://mp.weixin.qq.com/s/H3FNiaAde6Cny4Q-kh0eDA\",\"date\":\"2020-08-05\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0374\",\"title\":\"她是2020“最美大学生”！\",\"url\":\"https://mp.weixin.qq.com/s/1oKk1GgKAc1AsC8s9gtrLA\",\"date\":\"2021-01-16\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0375\",\"title\":\"我的第一篇论文被AAAI 2021接收，谈谈它诞生的故事\",\"url\":\"https://mp.weixin.qq.com/s/qj7sOh3SCTE4-pjGoG9wNQ\",\"date\":\"2021-02-09\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0376\",\"title\":\"他入狱10年自学数学，如今凭借手稿发了篇论文，被同行评价“足以开辟数论新领域”\",\"url\":\"https://mp.weixin.qq.com/s/PniYBz-ZsLnPQOT6RpSx-w\",\"date\":\"2021-03-03\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0377\",\"title\":\"一作发表6篇论文，他博三才出科研成果，厚积薄发终获成功\",\"url\":\"https://mp.weixin.qq.com/s/5lOtsAJnbYH20bvv_psyVQ\",\"date\":\"2021-03-07\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0378\",\"title\":\"陈丹琦：我希望女生能得到更多机会，男女生之间的gap会逐渐不存在的\",\"url\":\"https://mp.weixin.qq.com/s/V_nYWgWVcgGZlm561Ko9IA\",\"date\":\"2021-03-09\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0379\",\"title\":\"华人学者彭泱获顶会最佳论文奖：如何最快求解“诺亚方舟上的鸡兔同笼问题”？靠“猜”\",\"url\":\"https://mp.weixin.qq.com/s/xSe88owxKmt5_FAPI1R77w\",\"date\":\"2021-03-09\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0380\",\"title\":\"我不是人：一年发论文180篇，横跨多个学科领域，收获99次引用\",\"url\":\"https://mp.weixin.qq.com/s/zTz1ZXjTOTDbvvG7fkP7zQ\",\"date\":\"2021-03-26\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0381\",\"title\":\"12岁女孩自学成才考上亚利桑那大学，博士母亲的家庭教育造就「天才少女」\",\"url\":\"https://mp.weixin.qq.com/s/IYhlhaQrFo1OXS41VbuLrg\",\"date\":\"2021-03-28\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0382\",\"title\":\"学NLP的人跑去CV顶会投稿，中了顶会一作，还是一位本科生？\",\"url\":\"https://mp.weixin.qq.com/s/k1PMyVuBKcTj76zSb_TpFQ\",\"date\":\"2021-03-05\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0383\",\"title\":\"他在入狱十年期间开启学术生涯，如今任职顶级医学院教授\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/%E4%BB%96%E5%9C%A8%E5%85%A5%E7%8B%B1%E5%8D%81%E5%B9%B4%E6%9C%9F%E9%97%B4%E5%BC%80%E5%90%AF%E5%AD%A6%E6%9C%AF%E7%94%9F%E6%B6%AF%EF%BC%8C%E5%A6%82%E4%BB%8A%E4%BB%BB%E8%81%8C%E9%A1%B6%E7%BA%A7%E5%8C%BB%E5%AD%A6%E9%99%A2%E6%95%99%E6%8E%88\",\"date\":\"2021-04-07\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0384\",\"title\":\"读博6年两次换导师，靠一点点“倔”，俞舟成为social chatbot的开拓者之一\",\"url\":\"https://mp.weixin.qq.com/s/l7WfpR5rOsbYaAboXsm4PQ\",\"date\":\"2021-04-28\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0385\",\"title\":\"李飞飞高徒Andrej Karpathy用AI撰写内心独白：我的“进化”之路\",\"url\":\"https://mp.weixin.qq.com/s/G1dS44qwXMQ9EU3zDJAocQ\",\"date\":\"2021-05-02\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0386\",\"title\":\"朱晨光：一个从不通宵的AI研究员\",\"url\":\"https://mp.weixin.qq.com/s/n0Dlq5ggwcwIWwtCPqvHbg\",\"date\":\"2021-05-14\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0387\",\"title\":\"3次名校博士退学，还被微软全球封杀！「天才」王垠，你是个怎样的人？\",\"url\":\"https://mp.weixin.qq.com/s/RzbUbt9O702WiRf3Yl_Xnw\",\"date\":\"2021-05-26\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0388\",\"title\":\"校长心语 | 一个没挤上火车的人\",\"url\":\"https://mp.weixin.qq.com/s/ekft_aAa9fH6b53ZBoP-Sg\",\"date\":\"2021-06-07\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0389\",\"title\":\"刘知远、赵鑫、施柏鑫：AI青年科研人员成长之路\",\"url\":\"https://mp.weixin.qq.com/s/W8RxsRmZkXWYuVGTyRwpAQ\",\"date\":\"2021-06-12\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0390\",\"title\":\"鬲融：昔日的 IOI 战神、清华特奖获得者，“大器晚成”的科研人\",\"url\":\"https://mp.weixin.qq.com/s/C4CcxHCoo89aEzIlWdUJRw\",\"date\":\"2021-06-30\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0391\",\"title\":\"华科学子连续三年入选华为“天才少年”！AI 博士生获201万最高档年薪\",\"url\":\"https://mp.weixin.qq.com/s/7YhBhcvJt42sryloUCQTsg\",\"date\":\"2021-07-03\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0392\",\"title\":\"潘玲：读博是一场苦亦乐的旅程\",\"url\":\"https://mp.weixin.qq.com/s/jI7swAgh9o26dyz7V0YNww\",\"date\":\"2021-07-09\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0393\",\"title\":\"本科10篇机器学习+化学SCI，全奖直博香港城市大学：没有985背景，不代表二本生没有梦想\",\"url\":\"https://mp.weixin.qq.com/s/7PhfhvRaJxHSOzukj_9zjQ\",\"date\":\"2021-07-11\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0394\",\"title\":\"ALBERT一作蓝振忠：从谷歌离职回到西湖大学，只为打造一个24小时在线的「心理咨询师」\",\"url\":\"https://mp.weixin.qq.com/s/eFnv3Mkz8QMtkgHUq1vGew\",\"date\":\"2021-07-22\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0395\",\"title\":\"清华韩旭：一个“普通”人的热爱与执着\",\"url\":\"https://mp.weixin.qq.com/s/APbf3QisOn7n2CkheG9hiQ\",\"date\":\"2021-07-30\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0396\",\"title\":\"又一AI界“大佬”回高校任教！财务自由后开始学术追求？\",\"url\":\"https://www.toutiao.com/i6992559292704375300/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1628089122&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202108042258410101510781485117E234&share_token=607ca3c5-1d59-467d-a654-b774c7d17500&group_id=6992559292704375300\",\"date\":\"2021-08-04\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0397\",\"title\":\"他2年拿下博士学位，发表11篇顶会论文！浙大校友李旻辰斩获SIGGRAPH最佳博士论文奖\",\"url\":\"https://mp.weixin.qq.com/s/R22yXvgNnTmlUY5F2jP74A\",\"date\":\"2021-08-14\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0398\",\"title\":\"从中专生到哈工大最年轻博导，这位破格教授是多少读博学子的榜样\",\"url\":\"https://www.toutiao.com/i6996829056981320222/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1629087165&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202108161212450101511732014EBC4310&share_token=a237499c-9bf6-467b-b4e2-33de5ecf9ad8&group_id=6996829056981320222\",\"date\":\"2021-08-16\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0399\",\"title\":\"90后浙理工硕士论文登Nature，毕业却考取公务员！网友：宇宙尽头是考公\",\"url\":\"https://mp.weixin.qq.com/s/3n_eIRCHzsboCDFeFtSZ2w\",\"date\":\"2021-08-24\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0400\",\"title\":\"一年六篇顶会的清华大神提出Fastformer：史上最快、效果最好的Transformer\",\"url\":\"https://mp.weixin.qq.com/s/6hqnobLFzJRaSCGhMoZQhg\",\"date\":\"2021-08-27\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0401\",\"title\":\"一篇CVPR论文掀起业界研究热潮，这位90后却将代码开源，促进知识蒸馏研究 | 专访\",\"url\":\"https://mp.weixin.qq.com/s/yYpAjgH6R4YnKRxOnl5oLw\",\"date\":\"2021-09-07\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0402\",\"title\":\"又美又飒！这位985大学小姐姐，堪称今年最强博士后！\",\"url\":\"https://mp.weixin.qq.com/s/UPoPme_w_uW7d14pyNZtVA\",\"date\":\"2021-10-16\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0403\",\"title\":\"引入多感官数据学习，华人学者摘得2021 UT-Austin最佳博士论文奖\",\"url\":\"https://www.toutiao.com/i7023683048260534796/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1635342687&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202110272151260101501542292419A368&share_token=315bedc8-9606-4e1f-888d-6ac8fb759c6a&group_id=7023683048260534796\",\"date\":\"2021-10-27\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0404\",\"title\":\"重磅！2021年清华大学本科生特等奖学金答辩现场实录（附答辩结果）\",\"url\":\"https://mp.weixin.qq.com/s/yJWAy_YV__hgzIFbNdgAQg\",\"date\":\"2021-11-12\",\"extras\":[{\"label\":\"2021清华本科特奖公布！计算机系白钰卓用AI识别甲骨文居榜首\",\"url\":\"https://mp.weixin.qq.com/s/eN4TZqA5BSL79-14P8mmvQ\",\"type\":\"相关\"}],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0405\",\"title\":\"「乾坤」学霸同保送！双胞胎帅哥一起上北大，哥哥本科发表2篇SCI\",\"url\":\"https://mp.weixin.qq.com/s/b7d6rbfzHAKM_ihAZHiR0A\",\"date\":\"2021-11-29\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0406\",\"title\":\"「二本生逆袭」引知乎热议，读博后三年两次发Nature，第一学历有那么重要吗？\",\"url\":\"https://mp.weixin.qq.com/s/Ru0LqF9z2ewi4JBhIujUfw\",\"date\":\"2021-12-02\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0407\",\"title\":\"31岁成为博导！从小乡村走出的985高校教授坦言：读书这条路最简单！\",\"url\":\"https://mp.weixin.qq.com/s/yQQyGjpUH9Ae-jjsUuTGpA?\",\"date\":\"2021-12-29\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0408\",\"title\":\"专访ICCV2021最佳论文Swin Transformer 作者胡瀚：面向计算机视觉中的「开放问题」\",\"url\":\"https://mp.weixin.qq.com/s/mvbceth2XKUDMn0iLjP3ew\",\"date\":\"2022-01-03\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0409\",\"title\":\"女博士三胎后重返科研：我是这样平衡家庭和工作的\",\"url\":\"https://mp.weixin.qq.com/s/TQLJ3OJUNz72gK6pEzI-rw\",\"date\":\"2022-01-30\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0410\",\"title\":\"复旦陈静静 | 把握当下，坚持热爱，与食物图像识别结缘的科研之路\",\"url\":\"https://mp.weixin.qq.com/s/Fl3UCQggPMJXXj_179x-KQ\",\"date\":\"2022-03-03\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0411\",\"title\":\"他发表SCI论文9篇，其中一区TOP期刊4篇！曾每天花14个小时看论文\",\"url\":\"https://mp.weixin.qq.com/s/H8PsbFEhrbem-VwkEur9nw\",\"date\":\"2022-03-09\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0412\",\"title\":\"手握6篇SCI，全额奖学金赴美留学，这位准博士“开挂”了吗？\",\"url\":\"https://www.toutiao.com/article/7080526142687756803/?app=news_article&timestamp=1648619494&use_new_style=1&req_id=2022033013513401015811821012360BC4&group_id=7080526142687756803&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=7e835ba0-007b-4b83-803d-147754eb030f\",\"date\":\"2022-03-29\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0413\",\"title\":\"这位斯坦福PhD新生的论文被引数：接近4万\",\"url\":\"https://mp.weixin.qq.com/s/ruOaKL59sJtu-JUR4iLaBg\",\"date\":\"2022-03-30\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0414\",\"title\":\"现在的本科生太厉害了\",\"url\":\"https://www.toutiao.com/w/1729876673605644/?app=news_article&timestamp=1649819269&use_new_style=1&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=c595641a-b13a-4bb9-936e-ac27ee1b2b62\",\"date\":\"2022-04-12\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0415\",\"title\":\"智能青年｜苟向阳：以长期事业的态度对待科研\",\"url\":\"https://mp.weixin.qq.com/s/ukT_kiYCxsB_DTSTSLVb4g\",\"date\":\"2022-04-15\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0416\",\"title\":\"疫情封闭在校的一个复旦教授的坚守：不停教，不停研，助抗疫\",\"url\":\"https://mp.weixin.qq.com/s/VxSdXoYPIL6xjGwQ_ZGXTA\",\"date\":\"2022-04-23\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0417\",\"title\":\"美国莱斯大学副教授胡侠｜“没有人会为无聊的事情奋斗一辈子”\",\"url\":\"https://mp.weixin.qq.com/s/OW4_zwKJ55c3SzLE_8OjvQ\",\"date\":\"2022-04-29\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0418\",\"title\":\"我在MIT人工智能研究实验室工作一年学到的5件事\",\"url\":\"https://mp.weixin.qq.com/s/FZcaf3slXklmoWDHBrkHOQ\",\"date\":\"2022-05-09\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0419\",\"title\":\"手握8篇SCI，她直博西湖大学！\",\"url\":\"https://mp.weixin.qq.com/s/WHXRTsjzDLIotdYlYdD6Rg\",\"date\":\"2022-05-25\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0420\",\"title\":\"一个AI PhD的毕业随感 (1) 学术篇\",\"url\":\"https://mp.weixin.qq.com/s/xmKDrbty_z6v12fQE6YnWA\",\"date\":\"2022-06-05\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0421\",\"title\":\"河狸生存记：90后女博士与AI开发者们\",\"url\":\"https://mp.weixin.qq.com/s/M1r8kR7bssyUvB2Kay4vbA\",\"date\":\"2022-06-28\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0422\",\"title\":\"一则“亿万富翁给妻子捐5亿美元科研经费”的八卦，引发科研筹钱难的思考\",\"url\":\"https://mp.weixin.qq.com/s/xol4KfeqtOFo-JQNM8_B3g\",\"date\":\"2022-07-06\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0423\",\"title\":\"入职腾讯AI Lab 算法博士崔乐阳的西湖回忆录丨我在西湖读博士\",\"url\":\"https://mp.weixin.qq.com/s/2Ut1rWHfk7Q-k4VtaP1MFg\",\"date\":\"2022-07-21\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0424\",\"title\":\"杨易：“我好像一直都在遇到黄金时代”\",\"url\":\"https://mp.weixin.qq.com/s/84hDE1H7DM8ICd7ggJksbg\",\"date\":\"2022-08-11\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0425\",\"title\":\"享受科研，心怀远方：青年学者刘元玮的成长之路\",\"url\":\"https://mp.weixin.qq.com/s/umVjP6Jol3sUjG6-mc-Xrg\",\"date\":\"2022-08-17\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0426\",\"title\":\"博士期间未发一篇论文，她现任985高校青年首席教授\",\"url\":\"https://www.toutiao.com/article/7133192241530962462/?app=news_article&timestamp=1660840733&use_new_style=1&req_id=202208190038520101500662110A26D514&group_id=7133192241530962462&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=08140c85-4e3f-4a48-9da1-9078c6a829cc&source=m_redirect&wid=1660879019706\",\"date\":\"2022-08-18\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0427\",\"title\":\"享受科研，心怀远方：青年学者刘元玮的成长之路\",\"url\":\"https://mp.weixin.qq.com/s/9nC4fO2IIEK0sY1HX-sBYw\",\"date\":\"2022-08-20\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0428\",\"title\":\"建国后首次！华科副研究员以独作身份投中数学顶刊，曾因换方向重读博士7年\",\"url\":\"https://mp.weixin.qq.com/s/iv3rDr6m9RtBF4Hh8NafLQ\",\"date\":\"2022-10-11\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0429\",\"title\":\"人物 | 中国首位聋人语言博士郑璇：携手王者共创专用手语指南 让沟通无障碍\",\"url\":\"https://mp.weixin.qq.com/s/6q6SYpXzRwfEUKJGXaKplA\",\"date\":\"2022-10-14\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0430\",\"title\":\"17岁高中生证明数学界存在27年难题，「他的论文值得任何数学家为之自豪」\",\"url\":\"https://mp.weixin.qq.com/s/wjEMtXlsrVmtqkGRXgtXLw\",\"date\":\"2022-10-15\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0431\",\"title\":\"读博发论文：屡投屡拒，屡拒屡投\",\"url\":\"https://mp.weixin.qq.com/s/4RLrUuHYvAYywzaqaNvO1w\",\"date\":\"2022-11-05\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0432\",\"title\":\"学生专访 | 薛冰聪：走过的路，就都算数\",\"url\":\"https://mp.weixin.qq.com/s/vpgXom2drwFQOO4R_9Z0Lg\",\"date\":\"2022-12-29\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0433\",\"title\":\"连中两篇WWW顶会！！\",\"url\":\"https://mp.weixin.qq.com/s/Pu6Cpp5H1axgePk4z-xAXg\",\"date\":\"2023-02-01\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0434\",\"title\":\"本科生如何开启科研之路？复旦标兵们这样做\",\"url\":\"https://mp.weixin.qq.com/s/0ZRy9ohqgnITTRtV3jxH0g\",\"date\":\"2023-02-05\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0435\",\"title\":\"21岁，华科博士在读，我的赛事Top经验\",\"url\":\"https://mp.weixin.qq.com/s/kQ5QIXAie5kF97wBrfTIHA\",\"date\":\"2023-02-16\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0436\",\"title\":\"华为天才少年，宁博宇！\",\"url\":\"https://mp.weixin.qq.com/s/tn06KUVL-dEMrJRmKI8Y_Q\",\"date\":\"2023-02-23\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0437\",\"title\":\"“双非”高校博士生首发Nature后，决定留校继续科研\",\"url\":\"https://www.toutiao.com/article/7204635718163939901/?app=news_article&timestamp=1677471390&use_new_style=1&req_id=20230227121630743D039A1C6A03017CFF&group_id=7204635718163939901&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=e909a4ae-c428-47cd-bee8-4126836b98bc&source=m_redirect&wid=1677473330980\",\"date\":\"2023-02-27\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0438\",\"title\":\"华为最新「天才少年」：博士四年21篇论文，却自称是个「低能儿」\",\"url\":\"https://mp.weixin.qq.com/s/D93GMdikbCR3ZkWdR-SxUQ\",\"date\":\"2023-03-21\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0439\",\"title\":\"8篇SCI，专攻冷门绝学，重大博士“科研力”拉满！\",\"url\":\"https://mp.weixin.qq.com/s/s-T0x6aUAZS2yfMU0ZF2ZA\",\"date\":\"2023-03-29\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0440\",\"title\":\"成功实现亚微伏级非侵入式脑机接口信号识别，天大青年学者获华为资助，消费级“脑机”还有多远？\",\"url\":\"https://mp.weixin.qq.com/s/F1c4-wNwdns3Y9PUisOMxA\",\"date\":\"2023-04-22\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0441\",\"title\":\"施一公：我直到博士毕业，对研究也没兴趣，很迷茫，不知道将来干什么\",\"url\":\"https://mp.weixin.qq.com/s/j9d1WK1d3UNban6eLbkU0A\",\"date\":\"2023-05-30\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0442\",\"title\":\"本科毕业加入谷歌，还写了「思维链」开山之作，这位OpenAI新秀正为本科生答疑解惑\",\"url\":\"https://mp.weixin.qq.com/s/ZOMrLl_IemjONyN8Z9YEPA\",\"date\":\"2023-07-25\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0443\",\"title\":\"首届博士毕业生梅朗：11载人大生活，且行且收获\",\"url\":\"https://mp.weixin.qq.com/s/e-YVT1Ow2u2bZvIkPPNKYg\",\"date\":\"2024-06-25\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0444\",\"title\":\"慕了！11年逆袭，寒门专升本终成MIT博士生！\",\"url\":\"https://mp.weixin.qq.com/s/3PP85c4DtqBaQZauwlrJdQ\",\"date\":\"2024-08-21\",\"extras\":[],\"originalCategory\":\"科研故事\",\"nodeId\":\"research-stories\"},{\"id\":\"art-0445\",\"title\":\"UCLA李婧翌：女性最不需要做的就是「怀疑自己」| 妇女节特辑\",\"url\":\"https://mp.weixin.qq.com/s/zt9EHHMsxDPsyg68QpcNSQ\",\"date\":\"2022-03-04\",\"extras\":[],\"originalCategory\":\"女性科学家\",\"nodeId\":\"women-scientists\"},{\"id\":\"art-0446\",\"title\":\"智源伍昱：被AI“耽误”的文艺青年，用技术对抗偏见\",\"url\":\"https://mp.weixin.qq.com/s/FPvijB3U207HHZvstRAVcQ\",\"date\":\"2022-03-09\",\"extras\":[],\"originalCategory\":\"女性科学家\",\"nodeId\":\"women-scientists\"},{\"id\":\"art-0447\",\"title\":\"专访Women in AI学者黄萱菁：计算机非常适合女性，NLP研究正值朝阳\",\"url\":\"https://mp.weixin.qq.com/s/l3wUntFx9WE4bjQxTfAzHA\",\"date\":\"2022-03-09\",\"extras\":[],\"originalCategory\":\"女性科学家\",\"nodeId\":\"women-scientists\"},{\"id\":\"art-0448\",\"title\":\"专访Women in AI学者陈静静：以兴趣为驱动，以严谨为标准做科研\",\"url\":\"https://mp.weixin.qq.com/s/ZzRZFb4FKIy2mDwMNguf3g\",\"date\":\"2022-03-11\",\"extras\":[],\"originalCategory\":\"女性科学家\",\"nodeId\":\"women-scientists\"},{\"id\":\"art-0449\",\"title\":\"专访Women in AI学者黄惠：绘图形之梦，寻突破之门\",\"url\":\"https://mp.weixin.qq.com/s/GU8TouLQMomJwrlIfe4YBw\",\"date\":\"2022-03-23\",\"extras\":[],\"originalCategory\":\"女性科学家\",\"nodeId\":\"women-scientists\"},{\"id\":\"art-0450\",\"title\":\"24岁成为双一流高校副教授！“95后”大学教授越来越多了\",\"url\":\"https://www.toutiao.com/article/7098957865318138380/?app=news_article&timestamp=1652863032&use_new_style=1&req_id=20220518163712010150155078150DFEE2&group_id=7098957865318138380&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=f9a29e4f-7c46-4a79-a6f3-f1a4849b5b98\",\"date\":\"2022-05-18\",\"extras\":[],\"originalCategory\":\"青年教授\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0451\",\"title\":\"入职腾讯第9年，我辞职了\",\"url\":\"https://mp.weixin.qq.com/s/kgOvoL-SNhWhgOkexwjHOg\",\"date\":\"2021-03-28\",\"extras\":[],\"originalCategory\":\"大厂经历\",\"nodeId\":\"academia-industry\"},{\"id\":\"art-0452\",\"title\":\"如何看待2022年秋招算法岗车毁人亡？\",\"url\":\"https://mp.weixin.qq.com/s/HC6u1gEYVRr0djcY4omx6A\",\"date\":\"2021-04-07\",\"extras\":[],\"originalCategory\":\"大厂经历\",\"nodeId\":\"academia-industry\"},{\"id\":\"art-0453\",\"title\":\"我与NLP这七年\",\"url\":\"https://mp.weixin.qq.com/s/bfMqhxeTURNGUsUugtOKlw\",\"date\":\"2022-03-19\",\"extras\":[],\"originalCategory\":\"大厂经历\",\"nodeId\":\"academia-industry\"},{\"id\":\"art-0454\",\"title\":\"在 Google 工作十年后的感悟\",\"url\":\"https://mp.weixin.qq.com/s/rODrRWm_uOGOw2388SjR7g\",\"date\":\"2022-03-27\",\"extras\":[],\"originalCategory\":\"大厂经历\",\"nodeId\":\"academia-industry\"},{\"id\":\"art-0455\",\"title\":\"阿里算法，浙大博士带你写项目经历！\",\"url\":\"https://mp.weixin.qq.com/s/JkoWwWdsBh3GmMx6PmC5SA\",\"date\":\"2022-03-28\",\"extras\":[],\"originalCategory\":\"大厂经历\",\"nodeId\":\"academia-industry\"},{\"id\":\"art-0456\",\"title\":\"一位博士在华为的 22 年\",\"url\":\"https://mp.weixin.qq.com/s/TQCPFEHbAcf7pFtK_dyvDg\",\"date\":\"2022-07-30\",\"extras\":[],\"originalCategory\":\"大厂经历\",\"nodeId\":\"academia-industry\"},{\"id\":\"art-0457\",\"title\":\"谷歌大脑高级研究科学家：在康奈尔读博6年，我收获了什么\",\"url\":\"https://mp.weixin.qq.com/s/tX64TpXmPZZC90zQME5puw\",\"date\":\"2021-01-08\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0458\",\"title\":\"我在哥大读博的五年\",\"url\":\"https://mp.weixin.qq.com/s/x-ex_hkBRSxzTKEmLw_ZMQ\",\"date\":\"2021-01-07\",\"extras\":[{\"label\":\"迭代版本\",\"url\":\"https://mp.weixin.qq.com/s/JVLp_FQMlVCMA1FMLIDOxA\",\"type\":\"相关\"}],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0459\",\"title\":\"谷歌大脑高级研究科学家：我的六年机器学习博士生涯总结\",\"url\":\"https://mp.weixin.qq.com/s/NRiy7YrXaJh3e9UHR9EJPA\",\"date\":\"2021-01-04\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0460\",\"title\":\"计算机视觉 | 哥大读博五年总结（聊聊写paper）\",\"url\":\"https://mp.weixin.qq.com/s/UcGXSLAYTzJY2AnTZitrWQ\",\"date\":\"2020-12-24\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0461\",\"title\":\"一个来自农村的清华博士求学路：希望给家庭条件差的同学一些借鉴\",\"url\":\"https://mp.weixin.qq.com/s/r4-MpUNLx20rmQBSugrFVw\",\"date\":\"2020-11-29\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0462\",\"title\":\"沈向洋博士：三十年科研路，我踩过的那些坑\",\"url\":\"https://mp.weixin.qq.com/s/KaCuyO6F3cfzZjSmT8H2fA\",\"date\":\"2020-10-17\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0463\",\"title\":\"大连理工的悲剧发生后，读博又休学的我有些话想说\",\"url\":\"https://mp.weixin.qq.com/s/hsFV7RRMBoxbWAHGLeRTlw\",\"date\":\"2020-10-15\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0464\",\"title\":\"原本要与Hinton当同事，最后被迫Bengio门下读博？ | 独立研究员的坎坷之路\",\"url\":\"https://mp.weixin.qq.com/s/j9EXWftG5bTJY8QdvI1k1w\",\"date\":\"2020-10-10\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0465\",\"title\":\"如何规划及践行博士生涯：我的个人经验\",\"url\":\"https://mp.weixin.qq.com/s/3v4z-LiuV7KtRgrzSP2PDg\",\"date\":\"2020-08-05\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0466\",\"title\":\"人大副教授赵鑫：本科生一定要做科研吗？九大灵魂拷问\",\"url\":\"https://mp.weixin.qq.com/s/KA0yFo16Lz4nb4JyYKF6-g\",\"date\":\"2020-05-13\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0467\",\"title\":\"孙笑尘：聊聊我的MIT读博生涯\",\"url\":\"https://mp.weixin.qq.com/s/28sSFY4yaSF1QVayx46jEQ\",\"date\":\"2020-05-08\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0468\",\"title\":\"如何读一个成功的机器学习博士？这份ICLR2020指南为你指点迷津\",\"url\":\"https://mp.weixin.qq.com/s/28sSFY4yaSF1QVayx46jEQ\",\"date\":\"2020-05-02\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0469\",\"title\":\"博导疫情期间发来慰问：作为博士，你不该渴望有假期\",\"url\":\"https://mp.weixin.qq.com/s/BQkkFXcuDGH0yTtN8E9nHQ\",\"date\":\"2020-03-16\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0470\",\"title\":\"如何优雅地读完一个博士？丨丧气博士生的亲身经历\",\"url\":\"https://mp.weixin.qq.com/s/TqrzConZmLjBmVXcqO1M-A\",\"date\":\"2019-12-01\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0471\",\"title\":\"读博那些事儿 | CCF优博、南大蒋炎岩：我的博士五年\",\"url\":\"https://mp.weixin.qq.com/s/tKSO3M50njGifmj7ry0QHQ\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0472\",\"title\":\"田渊栋：博士五年之后五年的总结\",\"url\":\"https://mp.weixin.qq.com/s/JlVbb7_OrWqubbZq9vGwOw\",\"date\":\"2018-10-02\",\"extras\":[{\"label\":\"田渊栋：博士五年之后五年的总结（续）\",\"url\":\"https://mp.weixin.qq.com/s/7r4t9DaGKSKzMuHDJM5k2g\",\"type\":\"相关\"}],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0473\",\"title\":\"李沐-博士这五年\",\"url\":\"https://zhuanlan.zhihu.com/p/25099638\",\"date\":\"2017\",\"extras\":[{\"label\":\"李沐：工作五年反思\",\"url\":\"https://mp.weixin.qq.com/s/WNSyW2alN9XElO2ZD2tfJw\",\"type\":\"相关\"}],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0474\",\"title\":\"《上海交通大学生存手册》\",\"url\":\"https://liankeqin.gitbook.io/survivesjtumanual/\",\"date\":\"2008-08-08\",\"extras\":[{\"label\":\"Manual\",\"url\":\"https://github.com/BaldStrong/Shanghai-Jiaotong-University-Student-Survival-Manual/blob/master/%E4%B8%8A%E6%B5%B7%E4%BA%A4%E9%80%9A%E5%A4%A7%E5%AD%A6%E5%AD%A6%E7%94%9F%E7%94%9F%E5%AD%98%E6%89%8B%E5%86%8C.pdf\",\"type\":\"相关\"}],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0475\",\"title\":\"带娃搞科研这四年，最对不住的是孩子\",\"url\":\"https://www.toutiao.com/i6916359479172809220/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1610451865&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=2021011219442401014413113413405189&share_token=deb436ed-281a-46c6-af2d-806047699761&group_id=6916359479172809220\",\"date\":\"2021-01-11\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0476\",\"title\":\"在疫情震中，哥大AI博士回顾五年CV研究生涯：没那么简单，没那么难...\",\"url\":\"https://mp.weixin.qq.com/s/iZrYMtnrIXsNSn2BpUv6IA\",\"date\":\"2021-02-03\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0477\",\"title\":\"2021 Fall 申请回忆录 (北美 CS PhD)\",\"url\":\"https://mp.weixin.qq.com/s/zmQ7V2OMdCAB_0vhatn1mQ\",\"date\":\"2021-02-17\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0478\",\"title\":\"你在读博士期间明白的最深刻的道理是什么？\",\"url\":\"https://mp.weixin.qq.com/s/IQDnlJS-6GTyMoEvptJaFw\",\"date\":\"2021-07-31\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0479\",\"title\":\"轮椅上的博士矣晓沅：9 年求学路，我从清华毕业了\",\"url\":\"https://mp.weixin.qq.com/s/jn7ntP2qV2vSezxHCaHtsQ\",\"date\":\"2021-08-16\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0480\",\"title\":\"清华姚班教授劝退文： 我见过太多PhD，精神崩溃、心态失衡、身体垮掉、一事无成\",\"url\":\"https://mp.weixin.qq.com/s/ebMZS06L5HGFe1ODsaVKQA\",\"date\":\"2021-12-04\",\"extras\":[{\"label\":\"清华教授发文劝退读博：我见过太多博士生精神崩溃、心态失衡、身体垮掉、一事无成！\",\"url\":\"https://mp.weixin.qq.com/s/D1QXC7xXmzqDmelWN1JFPw\",\"type\":\"相关\"}],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0481\",\"title\":\"万字长文：上海交大校友、宾大直博博士细说五年读博经历\",\"url\":\"https://mp.weixin.qq.com/s/Pa2iXlc4yLTGHcEJq1lkiw\",\"date\":\"2022-08-12\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0482\",\"title\":\"计算所与北大往事回顾\",\"url\":\"https://mp.weixin.qq.com/s/viKajZbk5PzmY1suYHqaEg\",\"date\":\"2022-08-20\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0483\",\"title\":\"「2023年度演讲全文」雷军：成长的经历和感悟\",\"url\":\"https://mp.weixin.qq.com/s/xbsVTWvUzYOmZFbosvdneA\",\"date\":\"2023-08-14\",\"extras\":[],\"originalCategory\":\"灵魂拷问\",\"nodeId\":\"soul-searching\"},{\"id\":\"art-0484\",\"title\":\"【政策解读】2021年度中国博士后科学基金资助推出六项改革举措\",\"url\":\"https://mp.weixin.qq.com/s?__biz=MzAwMDc5MzcyNA==&mid=2652006075&idx=1&sn=0af60a3a92f8435bcc0f2cf9d7538fe8&chksm=81054ba8b672c2be481d19716cdb0ed153da21b7e0b8d6269d38b9ba288e517accaee89f48f3&mpshare=1&scene=23&srcid=1228lktssAF1e5dmNcxzoAka&sharer_sharetime=1609124842573&sharer_shareid=8a8a78324a566e911eee5ad4267992c7#rd\",\"date\":\"2020-12-28\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0485\",\"title\":\"2020，我在美国做博士后\",\"url\":\"https://mp.weixin.qq.com/s/wZMNpmFbQKQa7hFXGUQAIg\",\"date\":\"2020-12-24\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0486\",\"title\":\"《自然》调查学术界最不稳定群体：博士后对自己的工作很失望\",\"url\":\"https://mp.weixin.qq.com/s/33blFOXQrHY82gSj4AlLpQ\",\"date\":\"2020-12-03\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0487\",\"title\":\"Nature首次「博士后」前景调查：计算机、数学学者最乐观，63%的人想继续留在学界\",\"url\":\"https://mp.weixin.qq.com/s/VHnPn0Oz799cVCwbwS12Bg\",\"date\":\"2020-12-02\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0488\",\"title\":\"【解读】中国博士后科学基金会负责人就新修订的《中国博士后科学基金资助规定》答记者问\",\"url\":\"https://mp.weixin.qq.com/s?__biz=MzAwMDc5MzcyNA==&mid=2652004192&idx=1&sn=05d652002e57c2d8acd543cda3240ea0&chksm=81057273b672fb6507d0d4b6870f86d2336f320f2834183f8c19356608a2588fc451da011320&mpshare=1&scene=23&srcid=1105BlytWtbXtgjLbtCUxAkF&sharer_sharetime=1604665803634&sharer_shareid=8a8a78324a566e911eee5ad4267992c7#rd\",\"date\":\"2020-07-29\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0489\",\"title\":\"给在读博士后的5个关键建议。历时三年、收集博士毕业生血泪答复。终发表在Science职业专栏\",\"url\":\"https://mp.weixin.qq.com/s?__biz=MzUxODkzODQxMA%3D%3D&mid=2247494015&idx=2&sn=a30d64bdc46c6b1315d97209a456a2ac&scene=45#wechat_redirect\",\"date\":\"2020-09-22\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0490\",\"title\":\"百万年薪招博士后，“钱途”有了，前途有吗？\",\"url\":\"https://mp.weixin.qq.com/s/k_AIO7wKAKXO-f7O2rEl7w\",\"date\":\"2021-01-22\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0491\",\"title\":\"本科、硕士、博士的区别（终极版）\",\"url\":\"https://mp.weixin.qq.com/s/9byhzW4xLEE1MzJ28rSPAw\",\"date\":\"2021-01-25\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0492\",\"title\":\"教育部：鼓励高校扩招博士后，作为补充高校师资重要来源\",\"url\":\"https://www.toutiao.com/i6922291352222827021/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1611750518&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20210127202838010150105085070F6964&share_token=0fcac319-b2c0-4ff5-b1cc-824c6c6dd873&group_id=6922291352222827021\",\"date\":\"2021-01-27\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0493\",\"title\":\"尴尬的“博士后”\",\"url\":\"https://mp.weixin.qq.com/s/MRq3zesv6yagm763taTmtQ\",\"date\":\"2021-04-08\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0494\",\"title\":\"6年招聘 8000 多人引发争议：高校割起年轻博士的韭菜有多疯狂？\",\"url\":\"https://mp.weixin.qq.com/s/qI6lz6q9pQoJMP5cKGXQZA\",\"date\":\"2021-04-10\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0495\",\"title\":\"青椒亲历：满屏尴尬！博士去面试被建议做博士后\",\"url\":\"https://www.toutiao.com/i6996840478708859405/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1629087374&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202108161216130101512070292CBD7486&share_token=a12bbdfd-4993-4685-8166-a00851cf4eb6&group_id=6996840478708859405\",\"date\":\"2021-08-16\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0496\",\"title\":\"高校青椒不如博士后挣得多？国内博士后的真实收入到底有多少\",\"url\":\"https://mp.weixin.qq.com/s/c2m5lHtCkHvIYkaLjOjucA\",\"date\":\"2022-01-02\",\"extras\":[],\"originalCategory\":\"被博士后割韭菜了没\",\"nodeId\":\"postdocs\"},{\"id\":\"art-0497\",\"title\":\"可怕！中国博士留学生在美国遭枪击身亡，北大毕业，已经读到了博士第四年\",\"url\":\"https://mp.weixin.qq.com/s/oSfaabU8CncsxQ269GbAlQ\",\"date\":\"2021-01-16\",\"extras\":[],\"originalCategory\":\"洋博士们\",\"nodeId\":\"international-phds\"},{\"id\":\"art-0498\",\"title\":\"那些年出国的博士博后，最后都去哪儿了……\",\"url\":\"https://mp.weixin.qq.com/s/8Om5s3InL6gt4FhullAp_A\",\"date\":\"2021-01-09\",\"extras\":[],\"originalCategory\":\"洋博士们\",\"nodeId\":\"international-phds\"},{\"id\":\"art-0499\",\"title\":\"海外博士一般朝九晚五，国内博士动辄十几个小时科研时间。为什么普遍认为海外博士水平比较高？\",\"url\":\"https://mp.weixin.qq.com/s/Azb6YsRGNf_a4vSIUe6Mww\",\"date\":\"2020-12-24\",\"extras\":[],\"originalCategory\":\"洋博士们\",\"nodeId\":\"international-phds\"},{\"id\":\"art-0500\",\"title\":\"国外博士生都过的啥日子？\",\"url\":\"https://mp.weixin.qq.com/s/6ELJPPQtcPXIekDnhpKLhQ\",\"date\":\"2020-10-29\",\"extras\":[],\"originalCategory\":\"洋博士们\",\"nodeId\":\"international-phds\"},{\"id\":\"art-0501\",\"title\":\"康奈尔大学对博士生的要求\",\"url\":\"https://mp.weixin.qq.com/s/PqVT2k06KMnIenSJVaQIbg\",\"date\":\"2021-01-17\",\"extras\":[],\"originalCategory\":\"洋博士们\",\"nodeId\":\"international-phds\"},{\"id\":\"art-0502\",\"title\":\"热议：土博贡献八篇SCI才能正式入职、安家费却只有海外博士的十分之一！\",\"url\":\"https://mp.weixin.qq.com/s/UExzSBwiIzIMqPzKk389qA\",\"date\":\"2021-11-28\",\"extras\":[],\"originalCategory\":\"洋博士们\",\"nodeId\":\"international-phds\"},{\"id\":\"art-0503\",\"title\":\"海外博士一般朝九晚五，国内博士动辄十几个小时科研时间。为什么普遍认为海外博士水平比较高？\",\"url\":\"https://mp.weixin.qq.com/s/5aE547SQKASyZoKYZ7ykng\",\"date\":\"2023-04-13\",\"extras\":[],\"originalCategory\":\"洋博士们\",\"nodeId\":\"international-phds\"},{\"id\":\"art-0504\",\"title\":\"被中国资助的科学家，或被断绝联邦经费：美参议院提出新规\",\"url\":\"https://mp.weixin.qq.com/s/KoE668leRlPqfT8g6AIJ3w\",\"date\":\"2021-05-14\",\"extras\":[],\"originalCategory\":\"谁说科学没有国界\",\"nodeId\":\"science-no-borders\"},{\"id\":\"art-0505\",\"title\":\"又一知名华人学者被判入狱！中美学术交流加速脱钩？\",\"url\":\"https://mp.weixin.qq.com/s/3xF-vVSejSDcYbMR_noTOQ\",\"date\":\"2021-05-17\",\"extras\":[],\"originalCategory\":\"谁说科学没有国界\",\"nodeId\":\"science-no-borders\"},{\"id\":\"art-0506\",\"title\":\"钱学森23年前的来信曝光！写给中科大这位院士，事关国家大事！\",\"url\":\"https://k.sina.cn/article_1806503894_6bad0fd6019011lgc.html?wm=13500_0055&vt=4\",\"date\":\"2021-07-15\",\"extras\":[],\"originalCategory\":\"谁说科学没有国界\",\"nodeId\":\"science-no-borders\"},{\"id\":\"art-0507\",\"title\":\"美国针对华人学者的“围猎”仍在继续：耶鲁教授、美国两院院士林海帆被停职调查\",\"url\":\"https://mp.weixin.qq.com/s/X-YEBFnWZcp8c9C_2IUd0g\",\"date\":\"2022-03-18\",\"extras\":[],\"originalCategory\":\"谁说科学没有国界\",\"nodeId\":\"science-no-borders\"},{\"id\":\"art-0508\",\"title\":\"中国开始对“深度合成技术”实施监管！\",\"url\":\"https://mp.weixin.qq.com/s/3Ye_hv-OpALEjl_lqobHiQ\",\"date\":\"2023-01-12\",\"extras\":[],\"originalCategory\":\"技术监管\",\"nodeId\":\"academia-industry\"},{\"id\":\"art-0509\",\"title\":\"清华本科生0人去阿里，交叉信息院硕士没人再深造 | 清华大学2020年毕业生就业质量报告\",\"url\":\"https://mp.weixin.qq.com/s/nXn4bbp1fuQuyb_h3sEp4Q\",\"date\":\"2021-01-08\",\"extras\":[],\"originalCategory\":\"毕业生的去向\",\"nodeId\":\"graduate-destinations\"},{\"id\":\"art-0510\",\"title\":\"清北毕业生5年来去向大数据：北大偏爱银行，清华更倾向国网，华为堪称最大黑洞\",\"url\":\"https://mp.weixin.qq.com/s/Hqgdew00dv9mENS74o1KDQ\",\"date\":\"2020-10-19\",\"extras\":[],\"originalCategory\":\"毕业生的去向\",\"nodeId\":\"graduate-destinations\"},{\"id\":\"art-0511\",\"title\":\"感人至深：40岁博士毕业，新任安徽省长王清宪的博士论文后记\",\"url\":\"https://mp.weixin.qq.com/s/dov0rsDxD0FDjmyvbdKoNA\",\"date\":\"2021-03-15\",\"extras\":[],\"originalCategory\":\"毕业生的去向\",\"nodeId\":\"graduate-destinations\"},{\"id\":\"art-0512\",\"title\":\"舍友清华博士毕业，我建议他留在高校\",\"url\":\"https://mp.weixin.qq.com/s/NMtzqnKSzq00g3FAaFcgdg\",\"date\":\"2021-03-30\",\"extras\":[],\"originalCategory\":\"毕业生的去向\",\"nodeId\":\"graduate-destinations\"},{\"id\":\"art-0513\",\"title\":\"《自然》2020年度最受欢迎的导师是怎么带学生的？\",\"url\":\"https://mp.weixin.qq.com/s/3tHZQY9NOR1PkD8kaFC9kg\",\"date\":\"2021-01-03\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0514\",\"title\":\"导师访谈 | 邹磊：对数据科学以及本科生科研的思考\",\"url\":\"https://mp.weixin.qq.com/s/kJ1ee9TrytzH4ZlGRre2Kg\",\"date\":\"2021-01-03\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0515\",\"title\":\"院长给导师的灵魂嘱托：过年不要给硕博士打电话，以免他们受惊吓！\",\"url\":\"https://mp.weixin.qq.com/s/QG9P5zpGKXtYsb00LzZSHg\",\"date\":\"2021-02-07\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0516\",\"title\":\"第一篇心态就崩了！985博导给学生改论文\",\"url\":\"https://mp.weixin.qq.com/s/NYuEkieFeEb8SrCX2HGsig\",\"date\":\"2021-03-06\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0517\",\"title\":\"中美俄印联合研究登上Nature子刊：大学四年，中国STEM学生批判性思维不进反退\",\"url\":\"https://mp.weixin.qq.com/s/snEU9t2RNmVDY1yAfGs7jA\",\"date\":\"2021-03-08\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0518\",\"title\":\"以学生为中心的15个教学策略，重塑课堂教学！\",\"url\":\"https://mp.weixin.qq.com/s/p13fha6Awx4JXPbNNOGfUg\",\"date\":\"2021-03-27\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0519\",\"title\":\"你遇到过的最变态的博士生导师是怎样的？\",\"url\":\"https://mp.weixin.qq.com/s/HIOo9BfqJkaT9_kbzPgYZA\",\"date\":\"2021-05-22\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0520\",\"title\":\"给学生改论文，让我差点享年33岁...\",\"url\":\"https://mp.weixin.qq.com/s/sDvz81Bo_xH56j-EIc5pZA\",\"date\":\"2021-08-24\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0521\",\"title\":\"学生拼命“双减”，老师为何“双增”？\",\"url\":\"https://mp.weixin.qq.com/s/b04ZWXWLp268zffZWAuvhw\",\"date\":\"2021-08-24\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0522\",\"title\":\"许多研究生的一个通病：对导师过度依赖！\",\"url\":\"https://mp.weixin.qq.com/s/xkWXQknLzhQnilTM8w5BoQ\",\"date\":\"2022-04-10\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0523\",\"title\":\"数据科学研究型人才培养的思考与实践\",\"url\":\"https://mp.weixin.qq.com/s/cw8gAinn4iWgKGh86xxxGA\",\"date\":\"2022-04-11\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0524\",\"title\":\"教授建议：科研人员压力太大，要培养一些吃喝玩乐之类庸俗的爱好\",\"url\":\"https://mp.weixin.qq.com/s/rk2Zv6jCdQOAFoTt_n6ImA\",\"date\":\"2022-04-30\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0525\",\"title\":\"为什么我们的研究生提不出问题？\",\"url\":\"https://mp.weixin.qq.com/s/oD0wo36EarjcJV3sInRAkA\",\"date\":\"2022-08-19\",\"extras\":[],\"originalCategory\":\"如何培养学生\",\"nodeId\":\"student-training\"},{\"id\":\"art-0526\",\"title\":\"新进老师没编制！至少34所施行“非升即走”制度的985高校\",\"url\":\"https://www.toutiao.com/i6915294088258437636/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1610217687&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202101100241270101441311342C77A9BA&share_token=7efebb59-8c8e-4089-b9f2-6091908aa52c&group_id=6915294088258437636\",\"date\":\"2021-01-08\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0527\",\"title\":\"自科基金大比拼！下一轮双一流，谁能上车？谁会下车？\",\"url\":\"https://mp.weixin.qq.com/s/wh3t2SDys_nqUjcAjtrHew\",\"date\":\"2020-10-04\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0528\",\"title\":\"杨卫院士详解科研评审制度：基金申请5点实用建议！\",\"url\":\"https://mp.weixin.qq.com/s/tuQAoWiE6MjGuGSePaFCPw\",\"date\":\"2020-10-01\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0529\",\"title\":\"阅读青年和面上基金本子感悟：8个常见错误不要犯！\",\"url\":\"https://mp.weixin.qq.com/s/6F1n87gXWK2toXnZ-7a-DQ\",\"date\":\"2020-09-26\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0530\",\"title\":\"步步惊心：高校聘用合同可能潜藏的十大陷阱\",\"url\":\"https://www.toutiao.com/i6857040046323991052/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1596541551&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202008041945500100200760981E095AFE&group_id=6857040046323991052\",\"date\":\"2020-08-04\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0531\",\"title\":\"高校青年教师为何容易掉入聘用合同陷阱？\",\"url\":\"https://www.toutiao.com/i6855278848330859020/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1596194145&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202007311915440101470831042D0AC43D&group_id=6855278848330859020\",\"date\":\"2020-07-30\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0532\",\"title\":\"真诚发问：为什么博士毕业首选去高校任职\",\"url\":\"https://mp.weixin.qq.com/s/t0Btzt4NPzHcEJEzo1HGkA\",\"date\":\"2020-07-27\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0533\",\"title\":\"博士学位真的那么重要吗？上交大博士亲述科研心路，获4万高赞\",\"url\":\"https://www.toutiao.com/a6816911575148921356/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1587254635&app=news_article&utm_source=weixin&utm_medium=toutiao_android&req_id=202004190803550101310761314A98FA49&group_id=6816911575148921356\",\"date\":\"2020\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0534\",\"title\":\"博士求职不知该从何下手？听听985高校任教6年的博士怎么说\",\"url\":\"https://mp.weixin.qq.com/s/9P8Z6UQ1iIy1WvWfDG9Llw\",\"date\":\"2021-01-22\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0535\",\"title\":\"高校招聘教师，不得将毕业院校、出国经历、论文专利等作为限制性条件！\",\"url\":\"https://mp.weixin.qq.com/s/X6Zk3m7O0h4VJrbXQobTjw\",\"date\":\"2021-01-30\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0536\",\"title\":\"第一，读博未必给你更好的前程；第二，你要很努力，但不要高估努力的作用；第三……\",\"url\":\"https://mp.weixin.qq.com/s/JW4fAlybDnByeEIML9vcOA\",\"date\":\"2021-01-31\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0537\",\"title\":\"高校青年教师顺利晋升职称的18条指南\",\"url\":\"https://www.toutiao.com/i6926774759724401159/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1612796620&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202102082303400101511902312E0B29EF&share_token=bfa06b36-e6d6-4cce-ab7e-a4efefd6a719&group_id=6926774759724401159\",\"date\":\"2021-02-08\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0538\",\"title\":\"袁亚湘院士建议：禁止对青年科技人员设不合理定量考核指标\",\"url\":\"https://mp.weixin.qq.com/s/x5DipohWbeKMS1hAc-Zi1Q\",\"date\":\"2021-03-04\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0539\",\"title\":\"博士进入高校任教，未来发展也存在“35岁”这道坎？\",\"url\":\"https://mp.weixin.qq.com/s/FS2L85UsEOLxconAPbNMKQ\",\"date\":\"2021-03-29\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0540\",\"title\":\"Nature：大学裁员只看科研经费和论文？400多位研究者抗议！\",\"url\":\"https://mp.weixin.qq.com/s/t29vZwvxu0kR6QW2O5ve3g\",\"date\":\"2021-04-01\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0541\",\"title\":\"激励青年科研人员 让更多成果从试验场走向练兵场\",\"url\":\"https://mp.weixin.qq.com/s/PYc-KTQcdvcAGb4fauN3QA\",\"date\":\"2021-04-10\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0542\",\"title\":\"2021找北美教职经历分享\",\"url\":\"https://mp.weixin.qq.com/s/vU8gVaSvHIYJifOhRxVMtA\",\"date\":\"2021-05-02\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0543\",\"title\":\"大学青年教师正面临着生存的5大困境：科研、论文、职称、家庭、理想…\",\"url\":\"https://mp.weixin.qq.com/s/-Qqzyd_DNER41dvQsSq__Q\",\"date\":\"2021-05-25\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0544\",\"title\":\"北大回应！关于青年教师韦东奕网络走红一事\",\"url\":\"https://mp.weixin.qq.com/s/uA76m-DGact6AHiBHpRrdg\",\"date\":\"2021-06-03\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0545\",\"title\":\"复旦大学数学系教师杀人案：“非升即走”的长聘教轨制是根源？\",\"url\":\"https://mp.weixin.qq.com/s/b-pvAF716kGiX1Ur0j0Frw\",\"date\":\"2021-06-08\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0546\",\"title\":\"院士坦言：如果没有项目或“帽子”，不足以让科研人过上“体面的生活”\",\"url\":\"https://mp.weixin.qq.com/s/IWjWZObZQnMC6prXW-RWeQ\",\"date\":\"2021-06-10\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0547\",\"title\":\"德国版“非升即走”引发学界震荡！“临时工”干12年也难获教职，网友：全世界都在卷\",\"url\":\"https://mp.weixin.qq.com/s/6Q9JsI35Zzx6DBU8dnSj9A\",\"date\":\"2021-07-03\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0548\",\"title\":\"“非升即走”：奔驰在“快车道”上:青年教师的工作日常\",\"url\":\"https://mp.weixin.qq.com/s/igZUSGejI-K7AuubvoF-Dg\",\"date\":\"2021-08-15\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0549\",\"title\":\"博士因高校“虚假招聘”待遇不符辞职，却反被索要138万违约金\",\"url\":\"https://www.toutiao.com/i6996646069207663142/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1629201444&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=2021081719572301015117409107057136&share_token=40ec524d-044b-4ac9-8398-759245bf53bc&group_id=6996646069207663142\",\"date\":\"2021-08-16\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0550\",\"title\":\"高校青年教师，正在跌入中国“社会底层”！\",\"url\":\"https://mp.weixin.qq.com/s/LYMAXvasRDq_HoW4amz7xw\",\"date\":\"2021-08-23\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0551\",\"title\":\"疑似学术关系户？双非博士任985高校教职，网友：这才是“飞升疾走”\",\"url\":\"https://mp.weixin.qq.com/s/rayzIg-lvC8_FPIS0PvP3Q\",\"date\":\"2021-08-26\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0552\",\"title\":\"高校青年教师，正在跌入中国“社会底层”！\",\"url\":\"https://mp.weixin.qq.com/s/24k8tdt79QHdSMyccGPe8g\",\"date\":\"2021-08-27\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0553\",\"title\":\"对13名高校教师的访谈研究：不发表就出局、非升即走……\",\"url\":\"https://mp.weixin.qq.com/s/wDME_kUKHZ60ro67kS0hJA\",\"date\":\"2021-12-21\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0554\",\"title\":\"2人未通过准长聘考核被解雇！给年轻教师的5点建议\",\"url\":\"https://mp.weixin.qq.com/s/GKC5iwBpfW103_ifNf7HZA\",\"date\":\"2022-01-27\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0555\",\"title\":\"申终身教职被拒后，MIT校长亲口告诉我：转正与研究贡献无关\",\"url\":\"https://mp.weixin.qq.com/s/rSYu0PTLSuLL4puqybN2_w\",\"date\":\"2022-02-19\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0556\",\"title\":\"青年教师沦为“科研民工”，“非升即走”终于引发两会关注！\",\"url\":\"https://mp.weixin.qq.com/s/o3etILE1Qe_OIVASdQesiA\",\"date\":\"2022-03-09\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0557\",\"title\":\"多任务并进：高校教师工作压力的源头\",\"url\":\"https://partners.sina.cn/html/vivo/browser/article?f=mgo&wm=6066&docUrl=https%3A%2F%2Ffinance.sina.cn%2Ftech%2F2023-05-16%2Fdetail-imytxiwk6699204.d.html&vivoBusiness=browser&en_dataid=655135e0a69762f959286a3cce4be5c81c477b4de4363ecf4106b65dfd6762f9&isNews=1&uuid=a3488c5b42ce37c499cca82094dceb43&showComments=0&vivo_news_source=99&vivo_news_comment_data=%7B%7D&vivo_news_comment_data_checksum=99914b932bd37a50b983c5e7c90ae93b&wxreshare=1\",\"date\":\"2023-05-16\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0558\",\"title\":\"多名青年教师因病早逝，高校“内卷竞赛”何时停止？\",\"url\":\"https://mp.weixin.qq.com/s/FZFuxfy-EaebDORpDYQFBA\",\"date\":\"2023-12-06\",\"extras\":[],\"originalCategory\":\"青椒的苦恼\",\"nodeId\":\"young-faculty\"},{\"id\":\"art-0559\",\"title\":\"Jeff Dean只是冰山一角！盘点劈柴哥的17个「贤内助」\",\"url\":\"https://mp.weixin.qq.com/s/x-7bhNG0t5TFiuuPdHtZLQ\",\"date\":\"2021-03-30\",\"extras\":[],\"originalCategory\":\"贤内助\",\"nodeId\":\"life-health\"},{\"id\":\"art-0560\",\"title\":\"兰大博士神论文: 我和同门亲师妹是如何走到一起的？\",\"url\":\"https://mp.weixin.qq.com/s/Ac2r4uMLbcOsj2u7i1-ILA\",\"date\":\"2021-08-10\",\"extras\":[],\"originalCategory\":\"贤内助\",\"nodeId\":\"life-health\"},{\"id\":\"art-0561\",\"title\":\"从绩点 1.8 逆袭的复旦博士，华为天才少年！\",\"url\":\"https://mp.weixin.qq.com/s/qZb2udu2rgsC6A4XDLa2Og\",\"date\":\"2022-03-07\",\"extras\":[],\"originalCategory\":\"华为天才少年\",\"nodeId\":\"talent-programs\"},{\"id\":\"art-0562\",\"title\":\"各类国家级人才项目简介\",\"url\":\"https://www.toutiao.com/i7061218245868569092/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1644244476&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202202072234360101581491481233F6FE&share_token=6f65efc7-0dc2-41cd-92e7-77bc010264c7&group_id=7061218245868569092\",\"date\":\"2022-02-05\",\"extras\":[],\"originalCategory\":\"人才项目\",\"nodeId\":\"talent-programs\"},{\"id\":\"art-0563\",\"title\":\"上百所高校已建立！书院制改革，高校准备好了吗？\",\"url\":\"https://www.toutiao.com/i7073793068129976873/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1647051298&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202203121014570101510680470833B333&share_token=364366a9-62a0-4ced-9ca3-86525fe99f28&group_id=7073793068129976873\",\"date\":\"2022-03-12\",\"extras\":[],\"originalCategory\":\"教学改革\",\"nodeId\":\"teaching-reform\"},{\"id\":\"art-0564\",\"title\":\"重磅文件落地！科技成果评价体系改革全面发力\",\"url\":\"https://mp.weixin.qq.com/s/9_DwStH0YuAObgwPeuF4YA\",\"date\":\"2021-08-06\",\"extras\":[],\"originalCategory\":\"科技成果评价\",\"nodeId\":\"sci-tech-achievements\"},{\"id\":\"art-0565\",\"title\":\"李家洋院士：只认第一作者，还怎么鼓励合作？引发网友热议！\",\"url\":\"https://mp.weixin.qq.com/s/TVoWgui__jBssO7m3JOvEw\",\"date\":\"2022-03-10\",\"extras\":[],\"originalCategory\":\"科技成果评价\",\"nodeId\":\"sci-tech-achievements\"},{\"id\":\"art-0566\",\"title\":\"科技人才评价改革 启动为期两年试点\",\"url\":\"https://www.toutiao.com/article/7164809788063220224/?app=news_article&timestamp=1668559189&use_new_style=1&req_id=202211160839490101501550792774FE23&group_id=7164809788063220224&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=8f95f036-c212-49ec-849e-a84eb6dc626e&source=m_redirect\",\"date\":\"2022-11-12\",\"extras\":[],\"originalCategory\":\"科技成果评价\",\"nodeId\":\"sci-tech-achievements\"},{\"id\":\"art-0567\",\"title\":\"为什么日本没有拔尖人才计划，诺奖得主却比中国多？| 科技袁人\",\"url\":\"https://mp.weixin.qq.com/s/wXIcYzQLr5CAmu430VysFA\",\"date\":\"2022-03-29\",\"extras\":[],\"originalCategory\":\"科技制度对比\",\"nodeId\":\"policy-comparison\"},{\"id\":\"art-0568\",\"title\":\"高校事业编，没了！\",\"url\":\"https://mp.weixin.qq.com/s/W8wOxY2ZwcFbSI2i9cMI6A\",\"date\":\"2020-12-12\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0569\",\"title\":\"年薪可达70万，深圳招聘大学教师砸高薪 (含预聘-长聘机制解读)\",\"url\":\"https://export.shobserver.com/toutiao/html/318927.html?tt_from=weixin&tt_group_id=6903012597361017352&tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1607319599&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202012071339590101470841450000B41C&group_id=6903012597361017352\",\"date\":\"2020-12-06\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0570\",\"title\":\"阿尔伯塔大学教师队伍建设给我们的启示\",\"url\":\"https://www.toutiao.com/i6893776629105951235/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1605201760&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=2020111301223901014413113432999EC8&group_id=6893776629105951235\",\"date\":\"2020-11-11\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0571\",\"title\":\"施一公：西湖大学评审终身副教授制度，临床科研思维与论文成果孰轻孰重？\",\"url\":\"https://mp.weixin.qq.com/s/zHzsY7upEzbeeELeSPIvpQ\",\"date\":\"2020-11-10\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0572\",\"title\":\"IEEE首位华人主席：不能再用数数评价科研人员，学术界崇尚的是「质」\",\"url\":\"https://mp.weixin.qq.com/s/H7XpYYxgLC5cb36lpn1Kig\",\"date\":\"2020-11-07\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0573\",\"title\":\"施一公：西湖大学评审终身副教授，为何让教师“讲故事”？\",\"url\":\"https://export.shobserver.com/toutiao/html/303005.html?tt_from=weixin&tt_group_id=6886439840687063565&tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1603407309&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=2020102306550901002202604006A7C387&group_id=6886439840687063565\",\"date\":\"2020-10-22\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0574\",\"title\":\"北大教授：经费猛于虎，管不好用不好会反噬科研\",\"url\":\"https://article.xuexi.cn/articles/index.html?art_id=6929723094044465615&t=1597648018833&showmenu=false&study_style_id=feeds_default&source=share&share_to=wx_feed&item_id=6929723094044465615&ref_read_id=b729ba51-af2d-45d6-9bb7-de5489d612fb_1604745619467\",\"date\":\"2020-08-17\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0575\",\"title\":\"【科普】What is 助理教授？\",\"url\":\"https://mp.weixin.qq.com/s/y-nHxtMxdU0pre0oib9aJQ\",\"date\":\"2020-08-09\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0576\",\"title\":\"美国大学教授的评价机制\",\"url\":\"https://www.toutiao.com/i6857417890455355917/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1596621881&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202008051804410100280561971D059266&group_id=6857417890455355917\",\"date\":\"2020-08-05\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0577\",\"title\":\"教授级别是如何划分的\",\"url\":\"http://m.pinlue.com/icontent/2410159702244.html\",\"date\":\"2020-04-13\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0578\",\"title\":\"博士当辅导员，真的屈才了吗？\",\"url\":\"https://mp.weixin.qq.com/s/yBpIzJvUi34HQiWD06ccjg\",\"date\":\"2021-02-07\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0579\",\"title\":\"科技部部长王志刚：给科研人员减负，使他们心无旁骛从事科研工作！\",\"url\":\"https://mp.weixin.qq.com/s/70vVuYpbhlJCwsj1irUCng\",\"date\":\"2021-03-08\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0580\",\"title\":\"院士呼吁：重视普通青年科技人员；一些在读博士仍难以解决基本生活问题！\",\"url\":\"https://mp.weixin.qq.com/s/Lc-QDaDRhFY5QdsJels-OA\",\"date\":\"2021-03-24\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0581\",\"title\":\"最新调查：美国大学教师群体中，教育世袭现象严重\",\"url\":\"https://mp.weixin.qq.com/s/L4g7RPKSwlVNRk-Z1bVzng\",\"date\":\"2021-03-26\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0582\",\"title\":\"知乎热议：如果不发论文，我们用什么证明自己的科研实力？\",\"url\":\"https://mp.weixin.qq.com/s/ILMhGduv5sLnLZzgdCLZpg\",\"date\":\"2021-04-05\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0583\",\"title\":\"真实！大学助教、讲师、副教授、教授图鉴\",\"url\":\"https://mp.weixin.qq.com/s/5mIn1bKNGdtY4tkhB7EArA\",\"date\":\"2021-04-06\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0584\",\"title\":\"【人社日课】之高等学校教师（副教授）职称评价基本标准\",\"url\":\"https://mp.weixin.qq.com/s/42SBidS2PacyPgPM-DZU6w\",\"date\":\"2021-04-22\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0585\",\"title\":\"这8种情况, 可直接申报正高级职称！\",\"url\":\"https://mp.weixin.qq.com/s/X1sjoS_-Z2X3LZUzcDfFhg\",\"date\":\"2021-05-22\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0586\",\"title\":\"院士：只有让科研人员过上体面的生活，才能让大多数科研人员不为各种窘迫所困，不为五斗米折腰，不热衷忽悠项目！\",\"url\":\"https://mp.weixin.qq.com/s/9ivRABSqD8RKj7lwZO9dMw\",\"date\":\"2021-05-30\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0587\",\"title\":\"“非升即走”是高校之恶？龚炯：说这话的人不了解实情\",\"url\":\"https://www.toutiao.com/i6971740415204737547/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1623251319&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202106092308390101502152084D17D68E&share_token=f8eae94b-22a6-487e-9ec2-418817796d18&group_id=6971740415204737547\",\"date\":\"2021-06-09\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0588\",\"title\":\"国内tenure和美国tenure的异同\",\"url\":\"https://m.weibo.cn/status/4646300349371253?wm=3333_2001&from=10B6193010&sourcetype=weixin\",\"date\":\"2021-06-10\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0589\",\"title\":\"「博士高校招聘」非升即走“虚拟职称”背后的秘密是什么？\",\"url\":\"https://www.toutiao.com/i6959176451849503246/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1627310068&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202107262234280101502221313505F931&share_token=15acfd46-3bdb-4845-a394-f2db442e9843&group_id=6959176451849503246\",\"date\":\"2021-05-07\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0590\",\"title\":\"CCCF专栏 | 引进预长聘制“Tenure track”的是与非\",\"url\":\"https://mp.weixin.qq.com/s/d4pUjAsEiPvb-4xPxvJkHg\",\"date\":\"2021-08-23\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0591\",\"title\":\"心中的象牙塔：怎样才能拿到理想的教职offer？【VALSE Webinar】Panel实录\",\"url\":\"https://mp.weixin.qq.com/s/juulswSmNp5KKbH_DIvFeA\",\"date\":\"2021-09-06\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0592\",\"title\":\"“论资排辈”不灵了！高校职称改革“发力”，讲师也可聘为教授岗\",\"url\":\"https://www.toutiao.com/i7006889727131468325/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1631547060&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=2021091323310001015118816456116AA0&share_token=8c91e5ce-5f22-466f-8e7e-b19a33a3481a&group_id=7006889727131468325\",\"date\":\"2021-09-14\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0593\",\"title\":\"动真格！大批高校事业编，将被收回！\",\"url\":\"https://www.toutiao.com/i7018872751247082019/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1634219470&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202110142151100101502202011E1F0CBA&share_token=5485a566-9294-4437-b47d-955a35784a8a&group_id=7018872751247082019\",\"date\":\"2021-09-14\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0594\",\"title\":\"高校预聘制“非升即走”引争议，民盟中央建议优化教师评价机制\",\"url\":\"https://www.toutiao.com/i7071224067885859365/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1646445779&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202203051002590101501611582131C3FE&share_token=414a4815-9bb3-4b20-b43b-911e04c94ec7&group_id=7071224067885859365\",\"date\":\"2022-03-04\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0595\",\"title\":\"量化评估对高校教师的规训隐忧——从《慢教授》看学术职业的异化\",\"url\":\"https://mp.weixin.qq.com/s/0CHeqt-TKSFbE76WdHqkQQ\",\"date\":\"2022-03-04\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0596\",\"title\":\"打破「铁饭碗」：佐治亚理工取消终身教授制度，启动全员「末位淘汰」\",\"url\":\"https://mp.weixin.qq.com/s/SX7zE4HoD82PvkyaITEE2Q\",\"date\":\"2022-04-23\",\"extras\":[{\"label\":\"得州、佛州也对「终身教授」制度下手了，每年评绩效，有大学准备捡漏\",\"url\":\"https://mp.weixin.qq.com/s/4z6y1Kn4njgCAUy-ZzbJcg\",\"type\":\"相关\"}],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0597\",\"title\":\"重磅！破“四唯” 立“五元”，工信部发布完善科技成果评价机制实施方案\",\"url\":\"https://mp.weixin.qq.com/s/pVBIfU17XDOvvTUV2sgM5Q\",\"date\":\"2023-01-03\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0598\",\"title\":\"“助理教授”等于“讲师”？为何青年学者热衷于新兴的助理教授？\",\"url\":\"https://www.toutiao.com/article/7230043204388356645/?app=news_article&timestamp=1683970326&use_new_style=1&req_id=2023051317320671816378B530280E0225&group_id=7230043204388356645&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=9c70dd78-5bbb-44f9-844d-1e825204508b&source=m_redirect&wid=1683976978900\",\"date\":\"2023-05-06\",\"extras\":[],\"originalCategory\":\"学术型岗位设置与评价体制\",\"nodeId\":\"academic-posts\"},{\"id\":\"art-0599\",\"title\":\"深圳大学副校长张晓红：不能单纯以发论文、拿项目为标准考核产业型科技人才丨聚焦深圳两会\",\"url\":\"https://www.toutiao.com/article/7199551962579206711/?app=news_article&timestamp=1676301168&use_new_style=1&req_id=2023021323124712EC5C0EF3DE4B12BE3B&group_id=7199551962579206711&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=5942c574-6c97-472d-be4b-460f0f40fa61&source=m_redirect&wid=1676301858900\",\"date\":\"2023-02-13\",\"extras\":[],\"originalCategory\":\"应用型岗位设置与评价体制\",\"nodeId\":\"applied-posts\"},{\"id\":\"art-0600\",\"title\":\"35岁青基挂了心态崩了怎么办?\",\"url\":\"https://www.zhihu.com/question/417631779\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0601\",\"title\":\"各基金项目名称中英文对照\",\"url\":\"https://mp.weixin.qq.com/s/_kT1ftpKyw8qBRfXyVwJKQ\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0602\",\"title\":\"2021年国家自科基金项目指南\",\"url\":\"http://m.nsfc.gov.cn/publish/portal0/tab882/\",\"date\":\"2021-01-15\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0603\",\"title\":\"重磅！2021年国家自科基金项目申请时间确定！\",\"url\":\"https://mp.weixin.qq.com/s/m4cYcMFmov5K0dhQJco2rQ\",\"date\":\"2020-01-05\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0604\",\"title\":\"2020国基金评审专家：基金项目评审感受及发现的主要问题\",\"url\":\"https://mp.weixin.qq.com/s/6ECPwt8LGNYgJI5Ai49pww\",\"date\":\"2020-01-03\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0605\",\"title\":\"2021年国家自然科学基金申请书写作攻略\",\"url\":\"https://mp.weixin.qq.com/s/fCBF9KlNs44eyxGPY10KSA\",\"date\":\"2020-12-05\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0606\",\"title\":\"【重磅】浅析人工智能(F06)学科基金项目2018-2020申请资助情况及展望\",\"url\":\"http://www.aas.net.cn/cn/article/doi/10.16383/j.aas.c200870\",\"date\":\"2020-12\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://mp.weixin.qq.com/s/Ph9--ufP9i4s_DYVo3GX5Q\",\"type\":\"Report\"}],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0607\",\"title\":\"重磅消息：《2021年度国家自然科学基金项目指南》拟12月中旬发布\",\"url\":\"https://mp.weixin.qq.com/s/qalItFeqjWKZXmB78qgYHA\",\"date\":\"2020-10-13\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0608\",\"title\":\"通报批评！基金委处理一评审“打招呼”案例，撤销已资助项目，并取消申请资格3年！\",\"url\":\"https://mp.weixin.qq.com/s/thE9wG6AlL6Wwti1spUTEw\",\"date\":\"2021-01-17\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0609\",\"title\":\"必看！2021年国家自然科学基金NSFC标书撰写要点详述，附NSFC2021指南下载\",\"url\":\"https://mp.weixin.qq.com/s/-4N0t6kEhAmwqJgOnvSvgg\",\"date\":\"2021-01-18\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0610\",\"title\":\"一文读懂2021年国家自然科学基金限项新旧政策对比\",\"url\":\"https://www.toutiao.com/i6923160299029676557/?tt_from=weixin_moments&utm_campaign=client_share&wxshare_count=3&timestamp=1611938330&app=news_article&utm_source=weixin_moments&utm_medium=toutiao_android&use_new_style=1&req_id=20210130003849010130037138561E9F9A&share_token=33929068-7e4f-4c9d-839d-13b4b09c0acc&group_id=6923160299029676557\",\"date\":\"2021-01-29\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0611\",\"title\":\"国家自然科学基金八大学部四类科学问题属性83个典型案例\",\"url\":\"https://mp.weixin.qq.com/s/LeqbNvr-15j-VoVxjhSYGg\",\"date\":\"2021-02-07\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0612\",\"title\":\"基金申请季开启！评审人分享15条写作技巧\",\"url\":\"https://mp.weixin.qq.com/s/n1BbqXi1SVSTEsptChnj1A\",\"date\":\"2020-12-12\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0613\",\"title\":\"2021年国自然(NSFC)申请全攻略(含全攻略下载)\",\"url\":\"https://mp.weixin.qq.com/s/WlzO0fAtyyydhvDMZJ_B6A\",\"date\":\"2021-02-17\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0614\",\"title\":\"基金本子提交在即！这11个问题现在改还来得及.\",\"url\":\"https://mp.weixin.qq.com/s/48bMq_XebZ-oUotUH9OYgA\",\"date\":\"2021-03-08\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0615\",\"title\":\"国基金集中接收截止在即！《申请书》形式自查明细表来了！\",\"url\":\"https://mp.weixin.qq.com/s/_0hpZWgCnsFlOVZ65XzR6g\",\"date\":\"2021-03-08\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0616\",\"title\":\"请确保NSFC申请书中5篇代表作信息规范准确.\",\"url\":\"https://mp.weixin.qq.com/s/9veacSLCJ21lPdt-EE2p2A\",\"date\":\"2021-03-08\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0617\",\"title\":\"国家自然科学基金委更新四类科学问题属性案例（2021版）\",\"url\":\"https://mp.weixin.qq.com/s/9veacSLCJ21lPdt-EE2p2A\",\"date\":\"2021-03-10\",\"extras\":[{\"label\":\"国家自然科学基金委更新四类科学问题属性案例（2021版）\",\"url\":\"https://mp.weixin.qq.com/s/GDMHAUgakfDYmgt3ITbKRQ\",\"type\":\"相关\"},{\"label\":\"四类科学问题属性案例说明\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/%E5%9B%BD%E5%AE%B6%E8%87%AA%E7%84%B6%E7%A7%91%E5%AD%A6%E5%9F%BA%E9%87%91/%E5%9B%9B%E7%B1%BB%E7%A7%91%E5%AD%A6%E9%97%AE%E9%A2%98%E5%B1%9E%E6%80%A7%E6%A1%88%E4%BE%8B%E8%AF%B4%E6%98%8E%EF%BC%882021-3-2%EF%BC%89.pdf\",\"type\":\"相关\"},{\"label\":\"信息科学部案例\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/%E5%9B%BD%E5%AE%B6%E8%87%AA%E7%84%B6%E7%A7%91%E5%AD%A6%E5%9F%BA%E9%87%91/%E4%BF%A1%E6%81%AF%E7%A7%91%E5%AD%A6%E9%83%A8%E6%A1%88%E4%BE%8B.pdf\",\"type\":\"相关\"}],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0618\",\"title\":\"重磅改革！国家自然科学基金委9个学部将整合为四大板块\",\"url\":\"https://mp.weixin.qq.com/s/3fJK-ZfsbDsp52LipvamIw\",\"date\":\"2021-03-25\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0619\",\"title\":\"据悉，2021年NSFC青年基金，竞争或将非常激烈....\",\"url\":\"https://mp.weixin.qq.com/s/oM1TFFJIkFq62n_qsG7LNw\",\"date\":\"2021-05-08\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0620\",\"title\":\"面上\\\\青年经费占比偏低，建议提高！避免人才项目异化，2020年国自然绩效报告公布\",\"url\":\"https://mp.weixin.qq.com/s/Wudbbos96DhNowlml4KKbQ\",\"date\":\"2021-06-01\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0621\",\"title\":\"国家自然科学基金上会标准及评审流程\",\"url\":\"http://www.360doc.com/content/20/0315/17/8729276_899375743.shtml\",\"date\":\"2020-03-15\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0622\",\"title\":\"国家自然科学基金上会评审(会评)基本情况介绍\",\"url\":\"https://www.medsci.cn/article/show_article.do?id=e4c213996308\",\"date\":\"2018-06-04\",\"extras\":[{\"label\":\"【学术相关】国家自然科学基金申请——函评等级与上会\",\"url\":\"https://mp.weixin.qq.com/s/fc5Lrozw2MKgGxhn4f1png\",\"type\":\"相关\"}],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0623\",\"title\":\"国家自然科学基金委员会2020年度报告出炉！\",\"url\":\"https://mp.weixin.qq.com/s/wY02yGDxLi0W2F57O4em0Q\",\"date\":\"2021-07-21\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0624\",\"title\":\"2021年国基金即将公布，这几个问题先了解一下！\",\"url\":\"https://mp.weixin.qq.com/s/bwau18N95U0Pkbfad2LwNg\",\"date\":\"2021-08-15\",\"extras\":[{\"label\":\"实锤！国自然放榜时间确定（内含时间表）\",\"url\":\"https://mp.weixin.qq.com/s/i6aqOYQ-ijdBtTLAEAVOYQ\",\"type\":\"相关\"},{\"label\":\"通知通告 | 关于2021年国家自然科学基金集中接收申请项目评审结果的通告\",\"url\":\"https://mp.weixin.qq.com/s/6U-uuDcdT47UAQHf_oQWdw\",\"type\":\"相关\"},{\"label\":\"通知通告 | 重磅统计！国家自然科学基金申请，哪些高校表现出色？\",\"url\":\"https://mp.weixin.qq.com/s/eNkpELw0RBdZ9EJUl5SVrQ\",\"type\":\"相关\"}],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0625\",\"title\":\"国自然放榜后，这些评审意见背后的深意你知道吗？\",\"url\":\"https://mp.weixin.qq.com/s/Uai4JTSem2Iqy9Hri-jwHg\",\"date\":\"2021-08-23\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0626\",\"title\":\"杨顺华：青年基金申请一击即中的秘密，谈青基写作的几点个人体会\",\"url\":\"https://www.toutiao.com/i7004092661879636494/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1630838014&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20210905183333010151196228558A7BB5&share_token=0ce9a7fe-b908-4828-86e9-9396f72c16ce&group_id=7004092661879636494\",\"date\":\"2021-09-04\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0627\",\"title\":\"2021年青年科学基金项目评议要点\",\"url\":\"https://mp.weixin.qq.com/s/R17zM2VQWdty0He7kjksWg\",\"date\":\"2021-09-05\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0628\",\"title\":\"国自然交叉学部常务副主任:青年学者在交叉科研中应坚持研究工作独立性和研究方向的独特性！\",\"url\":\"https://mp.weixin.qq.com/s/z3zwZA-4UAF0SVlkJ2LOIQ\",\"date\":\"2021-10-16\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0629\",\"title\":\"2021年度NSFC人工智能学科基金项目申请资助情况及学科发展展望\",\"url\":\"http://html.rhhz.net/tis/html/202111003.htm\",\"date\":\"2021-11-17\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0630\",\"title\":\"刚刚！2022年度国自然基金申请通知出炉\",\"url\":\"https://mp.weixin.qq.com/s/7J9OPIymnqHpC8YFqqArjQ\",\"date\":\"2022-01-05\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0631\",\"title\":\"基金委：论文不再标注通讯和一作了，影响有多大？\",\"url\":\"https://mp.weixin.qq.com/s/sELkWY2PxMsk9MEweuwsag\",\"date\":\"2022-01-06\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0632\",\"title\":\"【重磅】2022年国家自然科学基金项目指南正式公布！(附下载)\",\"url\":\"https://mp.weixin.qq.com/s/F0fGLTyVbansyBoooxj_Pw\",\"date\":\"2022-01-19\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0633\",\"title\":\"国自然标书，要打动评委，让专家产生共鸣！国家优青获得者经验分享\",\"url\":\"https://mp.weixin.qq.com/s/3ytsyH4DLuEjh3RaLHfESw\",\"date\":\"2022-02-11\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0634\",\"title\":\"2022国自然申请，这件事不要再弄错了！\",\"url\":\"https://www.toutiao.com/w/i1724605924905998/?tt_from=weixin&utm_campaign=client_share&timestamp=1644720747&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&share_token=4ff3f7f6-61aa-4f27-9e12-44ea4cd48742&wxshare_count=1\",\"date\":\"2022-02-13\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0635\",\"title\":\"国自然基金正赶急？来看看美国版优青50万美元《NSF CAREER》项目本子怎么写，微软技术大牛前UT教授Austin申请心得\",\"url\":\"https://austinhenley.com/pubs/Henley2021NSFCAREER.pdf\",\"date\":\"2022-02-13\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://mp.weixin.qq.com/s/38N3PFHXAflMoJ7o-57xSw\",\"type\":\"Report\"}],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0636\",\"title\":\"申请国家自然科学基金心得与体会（PPT版）—刘家军教授\",\"url\":\"https://mp.weixin.qq.com/s/F6nhE063Le0cN8904A6pqg\",\"date\":\"2022-02-24\",\"extras\":[{\"label\":\"Report\",\"url\":\"https://pan.baidu.com/s/1Eum03eQMMJWSSAOH3B0TwA?pwd=h9ji\",\"type\":\"Report\"}],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0637\",\"title\":\"基金委：2022年总预算经费再次增加!\",\"url\":\"https://mp.weixin.qq.com/s/EywAbunhnR-fIp2t02tgDg\",\"date\":\"2022-03-24\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0638\",\"title\":\"2022年国自然：面上、青年等函评已开始\",\"url\":\"https://mp.weixin.qq.com/s/eOjxwEEbBpygPZp40zAw7A\",\"date\":\"2022-04-30\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0639\",\"title\":\"关于强化依托单位认真履行科研诚信主体责任 共同构建风清气正评审环境的通知\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/report/%E5%85%B3%E4%BA%8E%E5%BC%BA%E5%8C%96%E4%BE%9D%E6%89%98%E5%8D%95%E4%BD%8D%E8%AE%A4%E7%9C%9F%E5%B1%A5%E8%A1%8C%E7%A7%91%E7%A0%94%E8%AF%9A%E4%BF%A1%E4%B8%BB%E4%BD%93%E8%B4%A3%E4%BB%BB%E5%85%B1%E5%90%8C%E6%9E%84%E5%BB%BA%E9%A3%8E%E6%B8%85%E6%B0%94%E6%AD%A3%E8%AF%84%E5%AE%A1%E7%8E%AF%E5%A2%83%E7%9A%84%E9%80%9A%E7%9F%A5.pdf\",\"date\":\"2022-05-19\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0640\",\"title\":\"稳步扩大青基资助规模！科技部等五部门开展减轻青年科研人员负担专项行动（减负行动3.0）\",\"url\":\"https://mp.weixin.qq.com/s/MGVSguCkIuldEt4tCDGa6g\",\"date\":\"2022-08-08\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0641\",\"title\":\"2022年国自然信息科学部评审专家\",\"url\":\"https://mp.weixin.qq.com/s/TDoFZJqLrGQ9ipiP_BPzwg\",\"date\":\"2022-08-09\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0642\",\"title\":\"写在2022年国家自然科学基金放榜前\",\"url\":\"https://mp.weixin.qq.com/s/5b_Qjh5W8VpzMmGXUiEMBQ\",\"date\":\"2022-08-16\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0643\",\"title\":\"刚刚,2022年度国家自然科学基金申请项目评审结果公布！\",\"url\":\"https://mp.weixin.qq.com/s/kwsYTF5YBqPUNBEs0CSQBg\",\"date\":\"2022-09-08\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0644\",\"title\":\"新增1199人！自然科学基金委各学部评审专家名单公布情况\",\"url\":\"https://mp.weixin.qq.com/s/2AJxe8n7HmrHNb-xdS53pw\",\"date\":\"2022-09-27\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0645\",\"title\":\"重磅！国家自然科学基金“十四五”发展规划【全文】附完整115个优先发展领域\",\"url\":\"https://mp.weixin.qq.com/s/U_QwIyqAhyqq-1dl54iIxw\",\"date\":\"2022-11-15\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0646\",\"title\":\"2023年国自然，申请时间定了！\",\"url\":\"https://mp.weixin.qq.com/s/xu2ahh01sNTcoERwc9-Ogg\",\"date\":\"2023-01-10\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0647\",\"title\":\"重磅！2023年国自然申请指南发布\",\"url\":\"https://mp.weixin.qq.com/s/DQCtixx5v-KuTEDyh4O5Lw\",\"date\":\"2023-01-12\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0648\",\"title\":\"2023年国自然的申请应对策略\",\"url\":\"https://mp.weixin.qq.com/s/Tqq4jUd3WkvCfDlsvPoZ0g\",\"date\":\"2023-01-24\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0649\",\"title\":\"“优青”本子这样改，评审专家不给“特优”才怪\",\"url\":\"https://mp.weixin.qq.com/s/8RR01Rc8qFiS9ng2AKXejw\",\"date\":\"2023-01-24\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0650\",\"title\":\"评审专家：基金本子“瘦”点好\",\"url\":\"https://mp.weixin.qq.com/s/28sdnTEvz3jQ5k2Nc37DOQ\",\"date\":\"2023-01-25\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0651\",\"title\":\"国家级青年人才项目评审体会\",\"url\":\"https://mp.weixin.qq.com/s/CcK1_VboE8TSEhV0-JtetA\",\"date\":\"2023-01-31\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0652\",\"title\":\"申请国家自然科学基金心得与体会（PPT版）\",\"url\":\"https://mp.weixin.qq.com/s/TWM8rWfuc4fRL68wu1yzjA\",\"date\":\"2023-02-01\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0653\",\"title\":\"基金委和科技部项目实行联合限项\",\"url\":\"https://mp.weixin.qq.com/s/xHZB8Au79xQNJdqRvZzZow\",\"date\":\"2023-02-07\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0654\",\"title\":\"评审“打招呼”！基金委重拳出击，开展专项整治工作\",\"url\":\"https://mp.weixin.qq.com/s/QI8JSpvd2U_jk5Wx4tbGGA\",\"date\":\"2023-02-23\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0655\",\"title\":\"青年和面上基金申请项目应聚焦于“小而精”的科学问题\",\"url\":\"https://mp.weixin.qq.com/s/Qt83IUL1jo0wErWwZGZXbw\",\"date\":\"2023-02-26\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0656\",\"title\":\"最新！基金提交在即，基金委发布说明（含国自然最新限项规定）！\",\"url\":\"https://mp.weixin.qq.com/s/c56sD9ZwNpbnzLhHwJ2plw\",\"date\":\"2023-03-03\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0657\",\"title\":\"国自然限项规定，官方解读来了！\",\"url\":\"https://mp.weixin.qq.com/s/-H-Gr3mPZ0yz5CrP8lpiYQ\",\"date\":\"2023-03-03\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0658\",\"title\":\"2023年国自然：指南看不到的形式审查问题！请逐项核查！\",\"url\":\"https://mp.weixin.qq.com/s/kWRO0ZjLA-rizcQo_6Em8A\",\"date\":\"2023-03-06\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0659\",\"title\":\"通知| 2023年国自然申请常见问答\",\"url\":\"https://mp.weixin.qq.com/s/KrgEgN_VE2NezziP8YYvUA\",\"date\":\"2023-03-07\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0660\",\"title\":\"基金委：稳步扩大青年基金资助规模！\",\"url\":\"https://mp.weixin.qq.com/s/4L0E0Aw6OLJ0TlJiJPylcg\",\"date\":\"2023-03-14\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0661\",\"title\":\"基金委通报！下达整改意见135份，退回资金3千万元\",\"url\":\"https://mp.weixin.qq.com/s/zXlE7xaBnn-yw3XYxJ1YrQ\",\"date\":\"2023-03-15\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0662\",\"title\":\"基金委：稳步扩大青年科学基金资助规模！\",\"url\":\"https://mp.weixin.qq.com/s/Z2kK_0SLJ-1Y1RufYlD7Yw\",\"date\":\"2023-03-18\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0663\",\"title\":\"TKDE 2023 | 交叉学科项目申请书学科代码生成\",\"url\":\"https://mp.weixin.qq.com/s/LsfyLcghzKi_70LRQ_Tz5A\",\"date\":\"2023-03-20\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0664\",\"title\":\"青年人才项目评审体会\",\"url\":\"https://mp.weixin.qq.com/s/IFfgqACHJG7tFD5epMCncA\",\"date\":\"2023-03-30\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0665\",\"title\":\"教授建议：大量增加青年和面上项目，砍掉重大项目，不为解决就业扩招博士生\",\"url\":\"https://mp.weixin.qq.com/s/PfB5FQ_Ar1YMeWkDHkcSOQ\",\"date\":\"2023-04-03\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0666\",\"title\":\"基金申请书即将送审，这件事千万别做！\",\"url\":\"https://mp.weixin.qq.com/s/POwgVXg5eh-2mMUSPGfItw\",\"date\":\"2023-04-15\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0667\",\"title\":\"基金委学部主任：未来资助将把握3个重要方向，包括加大青年学者资助力度\",\"url\":\"https://mp.weixin.qq.com/s/FAeQGk1YM_4zWHtQr4SEcg\",\"date\":\"2023-04-21\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0668\",\"title\":\"初审结果即将公布！自然科学基金进入函评季，函评专家一般都是哪些人？\",\"url\":\"https://mp.weixin.qq.com/s/TjZflXkayZQQ0pnVP5eZ5A\",\"date\":\"2023-04-26\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0669\",\"title\":\"2022国自然绩效评价报告：探索建立杰青项目向中西部和东北地区适度倾斜的机制\",\"url\":\"https://mp.weixin.qq.com/s/XZKBf7gPjI53Wkry3seorA\",\"date\":\"2023-06-05\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0670\",\"title\":\"会评季：国自然“上会”标准分数\",\"url\":\"https://www.toutiao.com/article/7254122339213247015/?app=news_article&timestamp=1689059058&use_new_style=1&req_id=202307111504180404B62B4F8C5807B363&group_id=7254122339213247015&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=afe64007-818b-46df-a69d-03505d7da2d5&source=m_redirect\",\"date\":\"2023-07-10\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0671\",\"title\":\"瞭望 | 持续深化科学基金改革夯实科技自立自强根基——专访国家自然科学基金委员会主任、中科院院士窦贤康\",\"url\":\"https://www.toutiao.com/article/7256771268769514036/?app=news_article&timestamp=1689640221&use_new_style=1&req_id=202307180830211C88D7FC1942E2318EF9&group_id=7256771268769514036&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=71f98407-61d6-4bf4-a0fe-5bcdaca68723&source=m_redirect\",\"date\":\"2023-07-17\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0672\",\"title\":\"基金委主任窦贤康：今年将探索长周期、稳定资助青年科研人员，最高可获15年稳定支持！\",\"url\":\"https://mp.weixin.qq.com/s/1TqznYJr974Lv8Zu32cGmw\",\"date\":\"2023-07-18\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0673\",\"title\":\"喜报！新疆农业大学多项科技计划项目喜获立项\",\"url\":\"https://mp.weixin.qq.com/s/qSpW_TT7PBK9iHP1qoJV2g?poc_token=HN4-v2SjhTUnam2q-_-NT1tDo4ncfi1FA1BJDVet\",\"date\":\"2023-07-25\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0674\",\"title\":\"知乎热议 | 如何看待国家自然科学基金委试点资助优秀本科生，本科生达到什么条件可获得该基金资助？\",\"url\":\"https://mp.weixin.qq.com/s/KiAUwSch7bDZSv0MhDaVkw\",\"date\":\"2023-07-09\",\"extras\":[{\"label\":\"太厉害了！国自然基金首次资助优秀本科生，中科大学生获批！\",\"url\":\"https://www.toutiao.com/article/7276439660618908160/?app=news_article&timestamp=1694186580&use_new_style=1&req_id=20230908232300DABEA794A86D09924A80&group_id=7276439660618908160&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=14ca7398-7393-4363-aa78-a8cd5ed45923&source=m_redirect&wid=1694229259017\",\"type\":\"相关\"},{\"label\":\"窦贤康：下一步试点开展对博士生的直接资助\",\"url\":\"https://mp.weixin.qq.com/s/GbxRnsEDJHlVefZP-yoDig\",\"type\":\"相关\"}],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0675\",\"title\":\"基金委两个学部，公布面青地等项目会评专家\",\"url\":\"https://mp.weixin.qq.com/s/6V-9ckmz6wAwX18VVUmYIw\",\"date\":\"2023-07-31\",\"extras\":[{\"label\":\"自然科学基金委地球科学部公布2023年度国自然（杰青、优青、学科等）会评专家名单\",\"url\":\"https://mp.weixin.qq.com/s/rqO1Um96RiZP7_IkDY1ihw\",\"type\":\"相关\"},{\"label\":\"九大学部，2023年度国自然会评专家名单（收藏）\",\"url\":\"https://mp.weixin.qq.com/s/dr0dvEEOkWJ4VzXZP7O8Bw\",\"type\":\"相关\"}],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0676\",\"title\":\"青基申请感想\",\"url\":\"https://mp.weixin.qq.com/s/P2oB6io_2n06hFxm5ItmkA\",\"date\":\"2023-08-02\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0677\",\"title\":\"2023国自然会评已全部结束！国自然放榜前必看问答\",\"url\":\"https://mp.weixin.qq.com/s/-E3FEfgVCG8VNoRuNvtsHA\",\"date\":\"2023-08-03\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0678\",\"title\":\"2024，青基和面上申请人，要规避华而不实的选题\",\"url\":\"https://mp.weixin.qq.com/s/2FmSdxHQrf6wFHv3dExzSg\",\"date\":\"2023-08-09\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0679\",\"title\":\"为科研经费发愁的青年人，从中央到地方有这些新支持\",\"url\":\"https://mp.weixin.qq.com/s/91vWttramQJM-lgBVIV1bg\",\"date\":\"2023-08-19\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0680\",\"title\":\"自然科学基金委窦贤康最新发文：加强人才项目的结题管理与评估淘汰，筹建新的科研资助部\",\"url\":\"https://mp.weixin.qq.com/s/sdObBzF2U6_k_rmo4dQ9EQ\",\"date\":\"2023-08-21\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0681\",\"title\":\"重磅！2023 国家自然科学基金评审结果公布！附查询方式！\",\"url\":\"https://mp.weixin.qq.com/s/h5nSD-dfSeNVI0tsF36kKw\",\"date\":\"2023-08-24\",\"extras\":[{\"label\":\"重磅！2023年国家自然科学基金评审结果公布\",\"url\":\"https://mp.weixin.qq.com/s/KBDANvh6quS6MZQm-fETfA\",\"type\":\"相关\"}],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0682\",\"title\":\"基金委收到‘请托’‘打招呼’投诉举报58件，均已启动调查！对科研不端行为，加大通报曝光力度！\",\"url\":\"https://mp.weixin.qq.com/s/Yf2n66qMok3gz1tiG5cFUg\",\"date\":\"2023-08-24\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0683\",\"title\":\"国自然新风向！中央重磅发文，青年科学家的福音！\",\"url\":\"https://mp.weixin.qq.com/s/9fMcbdizGin9K_-1INpYPQ\",\"date\":\"2023-08-29\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0684\",\"title\":\"揭榜！海南大学获批国家自然科学基金项目251项，实现连续5年快速增长！\",\"url\":\"https://www.toutiao.com/article/7275642226779456057/?app=news_article&timestamp=1694270877&use_new_style=1&req_id=20230909224757888EDA9A33E88EED0707&group_id=7275642226779456057&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=1ba28a0d-26f5-4c47-82ac-46e58c9bfebe&source=m_redirect\",\"date\":\"2023-09-06\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0685\",\"title\":\"申请国自然，普通人最大的劣势并不是人脉！\",\"url\":\"https://mp.weixin.qq.com/s/JEP2oNb8uGqegYjTiIj8eQ\",\"date\":\"2023-09-10\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0686\",\"title\":\"国自然基金委：在各科学部设立科普类项目！面青地等将科普成果列入项目成果；资助强度较大项目，应围绕项目开展科普工作\",\"url\":\"https://mp.weixin.qq.com/s/BePzbFvEN3fTSYFa2k0jdw\",\"date\":\"2023-09-15\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0687\",\"title\":\"窦贤康：把有限的经费投入给最具活力的青年科学家身上\",\"url\":\"https://mp.weixin.qq.com/s/uhBcCm8myA1aM2lrje8dkg\",\"date\":\"2023-10-05\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0688\",\"title\":\"重磅，2024国自然申报新政，面上项目“审二停一”或取消\",\"url\":\"https://mp.weixin.qq.com/s/nfTzANiEuuAeQxE7haJUfg\",\"date\":\"2023-12-18\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0689\",\"title\":\"多所高校官宣：获批2023年国自然重大项目！多校打破校史\",\"url\":\"https://mp.weixin.qq.com/s/__qx7cK3oD85aDQ66kpS0w\",\"date\":\"2023-12-29\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0690\",\"title\":\"范进中举-国家自然科学基金版\",\"url\":\"https://mp.weixin.qq.com/s/b-yOhz1nXPIaUOgUkMe2WA\",\"date\":\"2024-01-05\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0691\",\"title\":\"【国自然结题报告】面上项目：不完全信息条件下基于链路预测的复杂网络瓦解问题研究\",\"url\":\"https://mp.weixin.qq.com/s/1d3fvji9h1s5DT9AGNAmXA\",\"date\":\"2024-01-03\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0692\",\"title\":\"重磅！2024年度国自然基金申报，来了！\",\"url\":\"https://github.com/shengyp/doing_the_PhD/blob/master/%E9%87%8D%E7%A3%85%EF%BC%812024%E5%B9%B4%E5%BA%A6%E5%9B%BD%E8%87%AA%E7%84%B6%E5%9F%BA%E9%87%91%E7%94%B3%E6%8A%A5%EF%BC%8C%E6%9D%A5%E4%BA%86%EF%BC%81\",\"date\":\"2024-01-09\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0693\",\"title\":\"雷区！2024年国自然各学部不予资助范围\",\"url\":\"https://mp.weixin.qq.com/s/cKRtN8fhMuEulL1Q5rs1xw\",\"date\":\"2024-01-18\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0694\",\"title\":\"青年和面上基金申请项目应聚焦于“小而精”的科学问题\",\"url\":\"https://mp.weixin.qq.com/s/40gste5t4C9WvCfcFTE6wA\",\"date\":\"2024-02-17\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0695\",\"title\":\"自然基金|最近收到了report邮件了吗？\",\"url\":\"https://zhuanlan.zhihu.com/p/617620541?utm_id=0\",\"date\":\"2024-03-22\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0696\",\"title\":\"2024年国自然科研项目申请量激增！科研竞争日益激烈！\",\"url\":\"https://mp.weixin.qq.com/s/PWkwBr1Q5Mo3IyJid7JFJA\",\"date\":\"2024-05-09\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0697\",\"title\":\"国家自然科学基金改革方向！国家基金委主任窦贤康发表重要文章\",\"url\":\"https://mp.weixin.qq.com/s/yIjIOxzHGSawvTJDEe6MRQ\",\"date\":\"2024-06-08\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0698\",\"title\":\"2024国自然最新数据，面上资助率骤降至11.19%，青年申报数增加11.31％、杰青增加15.87％\",\"url\":\"https://mp.weixin.qq.com/s/FiaH61kAqM7vsD8q-CLGyg\",\"date\":\"2024-08-17\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0699\",\"title\":\"窦贤康：改革支持青年科学家，尤其是女性研究人员\",\"url\":\"https://mp.weixin.qq.com/s/p0mdUsOMuDsQi0V8673htQ\",\"date\":\"2024-08-17\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0700\",\"title\":\"刚刚！2024国自然，放榜！附查询方法\",\"url\":\"https://www.163.com/dy/article/JA8TB7IL05525F0T.html\",\"date\":\"2024-08-23\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0701\",\"title\":\"《国家自然科学基金条例（修订草案）》审议通过！\",\"url\":\"https://mp.weixin.qq.com/s/zub4NyR2J0vZWsNrmoTk2g\",\"date\":\"2024-10-26\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0702\",\"title\":\"窦贤康：将大幅度提高优秀青年基金的额度和数量\",\"url\":\"https://mp.weixin.qq.com/s/ABU5fhqTjXABhkeKw9TW_w\",\"date\":\"2024-11-02\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0703\",\"title\":\"国自然发文：打招呼比率高达70%，评审机制或迎重大变化！\",\"url\":\"https://www.toutiao.com/article/7439345920761774607/?app=news_article&use_new_style=1&is_hit_share_recommend=0&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=a0ba080d-7baf-404b-b163-702c8598b152&source=m_redirect\",\"date\":\"2024-11-20\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0704\",\"title\":\"两小时定生死：揭开国家自然科学基金评审流程的神秘面纱\",\"url\":\"https://mp.weixin.qq.com/s/nS-S8IxHyUWRxJludmrxIA\",\"date\":\"2025-01-06\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0705\",\"title\":\"重磅！2025年度国家自然科学基金项目申报通知来了\",\"url\":\"https://mp.weixin.qq.com/s/Zx5Ejb1DR3Kfc_Q9lss0Fw\",\"date\":\"2025-01-13\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0706\",\"title\":\"关于2025年度国家自然科学基金项目申请与结题等有关事项的通告\",\"url\":\"https://www.nsfc.gov.cn/publish/portal0/tab442/info94273.htm\",\"date\":\"2025-01-13\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0707\",\"title\":\"青年基金评审焦点：研究背景扎实还是创新点突出更关键？\",\"url\":\"https://mp.weixin.qq.com/s/aH7_o2QI_dfKUY6OlE-bwQ\",\"date\":\"2025-01-21\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0708\",\"title\":\"2025国家自然科学基金188问\",\"url\":\"https://mp.weixin.qq.com/s/3DuvhnIMK1RxkmU4AiwZ0w\",\"date\":\"2025-02-05\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0709\",\"title\":\"2025国家自然科学基金项目限项规定\",\"url\":\"https://mp.weixin.qq.com/s/3DuvhnIMK1RxkmU4AiwZ0w\",\"date\":\"2025-02-05\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0710\",\"title\":\"网民建议放宽“青年基金项目”申报35周岁的年龄限制，国自然基金委回应来了\",\"url\":\"https://mp.weixin.qq.com/s/GZ5WKv8icYwJulZRCn7jDw\",\"date\":\"2025-02-08\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0711\",\"title\":\"国自然项目，如何凝练关键科学问题？\",\"url\":\"https://mp.weixin.qq.com/s/jOf2Tv8Agkc5XVJoOp2kLQ\",\"date\":\"2025-03-02\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0712\",\"title\":\"国自然的面上项目是什么意思？为什么叫面上项目？\",\"url\":\"https://www.toutiao.com/article/7479525770872750628/?app=news_article&use_new_style=1&is_hit_share_recommend=0&share_did=MS4wLjACAAAAkf5J_NysSiIEUntFipvfMLBcB16PWFrcfCHenVgr10uwvsFKcx-5oXJSNyk5nEGW&share_uid=MS4wLjABAAAAy-1VsU4rron5VrLGQOiYVK8SwldCs0OK6cS6-id-QMI&req_id_new=202503262059592ABCF9348D8EE5DA1823&chn_id=94349612189&category_new=text_inner_flow&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=60098027-139a-4bc7-8ffb-f0616efcb3e1&source=m_redirect&wid=1743193317970\",\"date\":\"2025-03-09\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0713\",\"title\":\"基金委：严正声明\",\"url\":\"https://mp.weixin.qq.com/s/0QEWquUqTdkBfgH70yjeIw\",\"date\":\"2025-06-13\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0714\",\"title\":\"面上项目或将增设“申请限制”，国自然即将开启“分阶段评审”!\",\"url\":\"https://mp.weixin.qq.com/s/lNAvdz9wx3GiPweQEZ1P5w\",\"date\":\"2025-08-07\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0715\",\"title\":\"会评都结束了还没收到一点消息，是不是说明国自然就没戏了\",\"url\":\"https://www.toutiao.com/article/7536848061767631395/?app=news_article&share_uid=MS4wLjABAAAAy-1VsU4rron5VrLGQOiYVK8SwldCs0OK6cS6-id-QMI&share_did=MS4wLjACAAAAkf5J_NysSiIEUntFipvfMLBcB16PWFrcfCHenVgr10uwvsFKcx-5oXJSNyk5nEGW&upstream_biz=client_share&category_new=__all__&timestamp=1754818744&share_token=6f966023-ae99-49bb-8c28-3cb6b1fe47a9&source=m_redirect&wid=1754828973049\",\"date\":\"2025-08-10\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0716\",\"title\":\"国家自然科学基金资助格局\",\"url\":\"https://mp.weixin.qq.com/s/9VOoBC_NPxwV71pi5H5XIg\",\"date\":\"2025-10-05\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0717\",\"title\":\"国自然漫画：讲述国自然申报历程，画尽科研人的喜怒哀乐\",\"url\":\"https://mp.weixin.qq.com/s/PQumpUnFgGUcNB2i7_ozSw\",\"date\":\"2025-10-12\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0718\",\"title\":\"重大调整！2026年国自然申请书改版！\",\"url\":\"https://mp.weixin.qq.com/s/ZlwA3ONV-FZS7JPeWWHduA\",\"date\":\"2025-12-30\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0719\",\"title\":\"2026 变局：国自然新增“T05”代码，深度思考国自然“科学工具”导向\",\"url\":\"https://mp.weixin.qq.com/s/VSUhZ602X4eyzqfP9GFk8w\",\"date\":\"2026-01-12\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0720\",\"title\":\"2025年度国自然科学基金青年学生基础研究项目（博士生）立项者| 刘家铭\",\"url\":\"https://mp.weixin.qq.com/s/DYBQlh7wkT_HFQiQeAumQw\",\"date\":\"2026-01-14\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0721\",\"title\":\"关于2026年度国家自然科学基金项目申请与结题等有关事项的通告\",\"url\":\"https://www.nsfc.gov.cn/p1/3381/2824/99667.html\",\"date\":\"2026-01-14\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0722\",\"title\":\"2026年度国家自然科学基金申请书正文LaTeX模板：青A、青B、青C、重点、面上、地区\",\"url\":\"https://mp.weixin.qq.com/s/JdmxS5luFufC8JYKj9BNjg\",\"date\":\"2026-01-20\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0723\",\"title\":\"自然科学基金委通报一批科研不端行为和项目资金违规案件处理结果\",\"url\":\"https://mp.weixin.qq.com/s/sh_EEPkbh2ICRtMcxbFV7w\",\"date\":\"2026-01-24\",\"extras\":[],\"originalCategory\":\"国家自然科学基金\",\"nodeId\":\"nsfc\"},{\"id\":\"art-0724\",\"title\":\"“十四五”国家重点研发计划首批重点专项发布，设“揭榜挂帅”和青年科学家项目\",\"url\":\"https://mp.weixin.qq.com/s/5KThiK8e3WX6VdLvPEEyVg\",\"date\":\"2021-05-11\",\"extras\":[],\"originalCategory\":\"国家重点研发计划\",\"nodeId\":\"national-key-rd\"},{\"id\":\"art-0725\",\"title\":\"2021年度（十四五）国家重点研发计划重点专项申报进展\",\"url\":\"https://mp.weixin.qq.com/s/73xdjpynZPGkjO7qZrXLRQ\",\"date\":\"2022-01-07\",\"extras\":[],\"originalCategory\":\"国家重点研发计划\",\"nodeId\":\"national-key-rd\"},{\"id\":\"art-0726\",\"title\":\"国自然发布一重大研究计划项目指南；更新14个重点实验室开放课题\",\"url\":\"https://www.toutiao.com/i7020425201523442212/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1634618742&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=2021101912454101015015409500B374FA&share_token=e866177c-bfbb-408b-a839-84f6178f0043&group_id=7020425201523442212\",\"date\":\"2021-10-19\",\"extras\":[],\"originalCategory\":\"重大研究计划\",\"nodeId\":\"major-research-plans\"},{\"id\":\"art-0727\",\"title\":\"2022年丨15单位33个课题通知及申报时间汇总，高校教师别错过\",\"url\":\"https://mp.weixin.qq.com/s/wD8FkMJ-p1Oh2FdOG-SrFw\",\"date\":\"2022-02-22\",\"extras\":[],\"originalCategory\":\"课题申报\",\"nodeId\":\"project-application\"},{\"id\":\"art-0728\",\"title\":\"科技部等十三部门印发文件，支持女性科技人才在科技创新中发挥更大作用\",\"url\":\"https://mp.weixin.qq.com/s/ZbhrCpVN1fbOMtOciK7iYA\",\"date\":\"2021-07-20\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0729\",\"title\":\"注意！国家基金委多个学部发布“十四五”优先发展领域！\",\"url\":\"https://mp.weixin.qq.com/s/_8UqCmG-oPMZLhxVprukCQ\",\"date\":\"2021-12-12\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0730\",\"title\":\"『中华人民共和国科学技术进步法』正式公布，科技环境迎来重大变化！\",\"url\":\"https://mp.weixin.qq.com/s/hEx-9vmUT7qOsZdnsfqbXg\",\"date\":\"2021-12-25\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0731\",\"title\":\"科技部部长：科技真正的希望在青年科学家一代\",\"url\":\"https://mp.weixin.qq.com/s/bFBdtJDdVHRGnYGHy9izzg\",\"date\":\"2023-02-26\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0732\",\"title\":\"中共中央 国务院印发《数字中国建设整体布局规划》\",\"url\":\"https://mp.weixin.qq.com/s/JuP_SX0djuDoLPYnNd-xJg\",\"date\":\"2023-02-28\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0733\",\"title\":\"重磅！重新组建科学技术部\",\"url\":\"https://mp.weixin.qq.com/s/n3XvLjomN555gPwbcXvtDw\",\"date\":\"2023-03-07\",\"extras\":[{\"label\":\"科技部将重组，不再参与具体科研项目的评审和管理\",\"url\":\"https://mp.weixin.qq.com/s/SecuacGe_1Mobsl3JafkjQ\",\"type\":\"相关\"}],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0734\",\"title\":\"组建国家数据局\",\"url\":\"https://wap.peopleapp.com/article/7025193/6880890\",\"date\":\"2023-03-07\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0735\",\"title\":\"最新！国务院机构设置公布\",\"url\":\"https://mp.weixin.qq.com/s/nXa29VQrw1qFFCEbYR8oIQ\",\"date\":\"2023-03-20\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0736\",\"title\":\"详解科技部“人工智能驱动的科学研究”专项部署工作！\",\"url\":\"https://mp.weixin.qq.com/s/xad5mC28rSps0sXiwI6trA\",\"date\":\"2023-03-28\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0737\",\"title\":\"国家互联网信息办公室关于《生成式人工智能服务管理办法（征求意见稿）》公开征求意见的通知\",\"url\":\"https://mp.weixin.qq.com/s/R_eY5Ntq3v2gzraA8zUPWw\",\"date\":\"2023-04-11\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0738\",\"title\":\"国家科技部发文：支持新建一批全国重点实验室\",\"url\":\"https://mp.weixin.qq.com/s/rVyWAHn78GqH7GKhpm9P3w\",\"date\":\"2023-04-15\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0739\",\"title\":\"施一公：拿出经费，放开手脚，一定有人能做出划时代的研究\",\"url\":\"https://www.toutiao.com/article/7259185056583778835/?app=news_article&timestamp=1690173503&use_new_style=1&req_id=20230724123823C2BAE55595D6170595D7&group_id=7259185056583778835&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=9d68afab-4276-4de4-9aa9-30a154fc2602&source=m_redirect\",\"date\":\"2023-07-24\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0740\",\"title\":\"六部门发文：财政资助科研项目形成的专利需声明依托项目信息！已受理尚未授权的专利需在6月30日前补充提交声明\",\"url\":\"https://mp.weixin.qq.com/s/f5r0xxWaoXbiok-2lMtx2g\",\"date\":\"2024-01-22\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0741\",\"title\":\"全面布局未来产业，七部门发文\",\"url\":\"https://mp.weixin.qq.com/s/6szTgoYumHSmNnsX-cUWqg\",\"date\":\"2024-01-29\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0742\",\"title\":\"科技部发文禁止人工智能生成申报材料\",\"url\":\"https://mp.weixin.qq.com/s/2FJpDuVW7EJgW-_vrt24lg\",\"date\":\"2024-02-10\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0743\",\"title\":\"科技部内设机构重大调整\",\"url\":\"https://mp.weixin.qq.com/s/OwdczIhHoi2J6fi3ptDzaQ\",\"date\":\"2025-01-29\",\"extras\":[],\"originalCategory\":\"国家科技部政策\",\"nodeId\":\"national-sci-tech-policy\"},{\"id\":\"art-0744\",\"title\":\"教得好也能升教授！英国高校教师晋升发生重大转变\",\"url\":\"https://www.toutiao.com/article/7207240637165584931/?app=news_article&timestamp=1678364783&use_new_style=1&req_id=202303092026221FFB9FEF01DD04090F56&group_id=7207240637165584931&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=90a73f5c-9322-4dc5-a27a-9956cf4458c5&source=m_redirect\",\"date\":\"2023-03-06\",\"extras\":[],\"originalCategory\":\"国外科技部政策\",\"nodeId\":\"foreign-sci-tech-policy\"},{\"id\":\"art-0745\",\"title\":\"重庆市人民政府关于印发重庆市先进制造业发展“渝西跨越计划”（2023—2027年）的通知\",\"url\":\"https://mp.weixin.qq.com/s/7GLmAf0TFZVu0yySd8szBQ\",\"date\":\"2023-07-21\",\"extras\":[],\"originalCategory\":\"重庆发展战略\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0746\",\"title\":\"城区人口1094万 武汉晋级为全国超大城市\",\"url\":\"https://www.toutiao.com/article/7258984576503611960/?app=news_article&timestamp=1690125518&use_new_style=1&req_id=20230723231838F5B4EC3E7EE93ADF3C7A&group_id=7258984576503611960&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=8510581e-a897-412a-90e4-6382318915f5&source=m_redirect\",\"date\":\"2023-07-23\",\"extras\":[],\"originalCategory\":\"重庆发展战略\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0747\",\"title\":\"国家级先导区，重庆这样建！\",\"url\":\"https://mp.weixin.qq.com/s/IP_NfztdJ9bIuISfmDzgMA\",\"date\":\"2023-07-26\",\"extras\":[],\"originalCategory\":\"重庆发展战略\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0748\",\"title\":\"首批3个川渝共建重点实验室，正式认定！\",\"url\":\"https://mp.weixin.qq.com/s/A9vdscYUMmn0GPz4Oja1FA\",\"date\":\"2024-01-11\",\"extras\":[],\"originalCategory\":\"重庆发展战略\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0749\",\"title\":\"3月“上线”！西南地区单一规模最大智算中心\",\"url\":\"https://mp.weixin.qq.com/s/K5LWr-ykfwkpXwbAEXTZVQ\",\"date\":\"2024-02-25\",\"extras\":[],\"originalCategory\":\"重庆发展战略\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0750\",\"title\":\"重庆出台《支持科技创新若干财政金融政策》 10大类30条全是干货\",\"url\":\"https://mp.weixin.qq.com/s/5cPhobuR9j1dt_C5-6yQXw\",\"date\":\"2021-05-21\",\"extras\":[],\"originalCategory\":\"重庆市科技政策\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0751\",\"title\":\"同时开展四项新行动！重庆启动科研人员“减负行动2.0”\",\"url\":\"https://mp.weixin.qq.com/s/5iGvmpIjI-74Q26jz7uTww\",\"date\":\"2021-05-31\",\"extras\":[],\"originalCategory\":\"重庆市科技政策\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0752\",\"title\":\"重庆市深入实施软件和信息服务业“满天星”行动计划2023年专项行动方案印发\",\"url\":\"https://mp.weixin.qq.com/s/RgmDpJqy7MQeuPgs4sTI9A\",\"date\":\"2023-01-19\",\"extras\":[],\"originalCategory\":\"重庆市科技政策\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0753\",\"title\":\"袁家军主政新重庆的顶层思路，哪些让人耳目一新\",\"url\":\"https://mp.weixin.qq.com/s/Rqjfgt9aSkFJn_H0tJm9Mg\",\"date\":\"2023-02-01\",\"extras\":[],\"originalCategory\":\"重庆市科技政策\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0754\",\"title\":\"要闻｜袁家军在市委农村工作会议上强调 推动农业农村现代化迈出坚实步伐 为加快建设农业强国贡献重庆力量\",\"url\":\"https://mp.weixin.qq.com/s/yDyjB85Sn8_ubWGyftx1jQ\",\"date\":\"2023-02-02\",\"extras\":[],\"originalCategory\":\"重庆市科技政策\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0755\",\"title\":\"2023年重庆市科技创新工作会召开，小新带你一图读懂2023年重庆科技创新工作报告\",\"url\":\"https://mp.weixin.qq.com/s/br1QISC0cQNsZxCgRQ3cwg\",\"date\":\"2023-02-23\",\"extras\":[],\"originalCategory\":\"重庆市科技政策\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0756\",\"title\":\"关于《重庆市科研项目和经费管理办法（征求意见稿）》公开征求意见的通知\",\"url\":\"https://mp.weixin.qq.com/s/biLRldA78tg5g_y7Yc3dmw\",\"date\":\"2023-02-27\",\"extras\":[],\"originalCategory\":\"重庆市科技政策\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0757\",\"title\":\"重新打量重庆\",\"url\":\"https://mp.weixin.qq.com/s/Lw7tY2mEN-RIPzHpabzWdQ\",\"date\":\"2023-03-15\",\"extras\":[],\"originalCategory\":\"重庆市科技政策\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0758\",\"title\":\"重庆在西部陆海新通道建设中勇担“主角”\",\"url\":\"https://mp.weixin.qq.com/s/zDfcJyuNbvKF9YQ4tawz7g\",\"date\":\"2023-03-27\",\"extras\":[],\"originalCategory\":\"重庆市科技政策\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0759\",\"title\":\"重庆市人民政府关于2023年度重庆市科学技术奖励的决定\",\"url\":\"https://www.cq.gov.cn/zwgk/zfxxgkml/szfwj/qtgw/202408/t20240819_13521213.html\",\"date\":\"2024-08-09\",\"extras\":[],\"originalCategory\":\"重庆市科技政策\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0760\",\"title\":\"中央农办主任、农业农村部部长唐仁健解读2023年中央一号文件\",\"url\":\"https://mp.weixin.qq.com/s/CDFdwfSdGzvo8GnAvQ8CKg\",\"date\":\"2023-02-14\",\"extras\":[],\"originalCategory\":\"农业发展政策\",\"nodeId\":\"agriculture-policy\"},{\"id\":\"art-0761\",\"title\":\"中国农业何时能不再靠天吃饭？\",\"url\":\"https://mp.weixin.qq.com/s/Lp5wNMFRo6_rq9MYmI2Pkg\",\"date\":\"2023-02-15\",\"extras\":[],\"originalCategory\":\"农业发展政策\",\"nodeId\":\"agriculture-policy\"},{\"id\":\"art-0762\",\"title\":\"多地科学城建设集体冲刺，如何兼顾“科学”与“城”？\",\"url\":\"https://www.toutiao.com/article/7079010222953464350/?app=news_article&timestamp=1648271305&use_new_style=1&req_id=202203261308250101502221450F41EBA0&group_id=7079010222953464350&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=9b308e38-2b9a-4eec-a9ea-df8fca9c26e2\",\"date\":\"2022-03-25\",\"extras\":[],\"originalCategory\":\"科学城建设\",\"nodeId\":\"chongqing-science\"},{\"id\":\"art-0763\",\"title\":\"教育部部长怀进鹏在成都第31届世界大学生夏季运动会开幕式上的致辞\",\"url\":\"https://mp.weixin.qq.com/s/sxS6h-vM6jwwJH-ifYdCRQ\",\"date\":\"2022-07-29\",\"extras\":[],\"originalCategory\":\"成都大运会\",\"nodeId\":\"big-events\"},{\"id\":\"art-0764\",\"title\":\"教育部发布《教师法修订草案（征求意见稿）》\",\"url\":\"https://www.toutiao.com/i7035897484815745568/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1638182183&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=2021112918362301015120302608F64AD3&share_token=d50479ac-cb69-4004-ab17-584947dcf45c&group_id=7035897484815745568\",\"date\":\"2021-11-29\",\"extras\":[],\"originalCategory\":\"教师法\",\"nodeId\":\"teachers-law\"},{\"id\":\"art-0765\",\"title\":\"中央规定！高校教师，不得借调！\",\"url\":\"https://mp.weixin.qq.com/s/6wUkbYgbc_ntb_8oXHTJig\",\"date\":\"2024-02-15\",\"extras\":[],\"originalCategory\":\"教师法\",\"nodeId\":\"teachers-law\"},{\"id\":\"art-0766\",\"title\":\"当今，能在35岁晋升副高，40岁评上正高已属十分努力！\",\"url\":\"https://mp.weixin.qq.com/s/N5uXMfhF7NaeQScSHqWgjg\",\"date\":\"2020-08-29\",\"extras\":[],\"originalCategory\":\"教师待遇\",\"nodeId\":\"teachers-welfare\"},{\"id\":\"art-0767\",\"title\":\"重磅！这类教师地位待遇要提高！薪酬、编制大变化\",\"url\":\"https://www.toutiao.com/i6868561413112234509/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1599405130&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20200906231210010026077208302EFC5A&group_id=6868561413112234509\",\"date\":\"2020-09-04\",\"extras\":[],\"originalCategory\":\"教师待遇\",\"nodeId\":\"teachers-welfare\"},{\"id\":\"art-0768\",\"title\":\"为什么博士后的年薪远远高于大学老师（刚入职）？\",\"url\":\"https://www.zhihu.com/question/393075431/answer/1445148851?utm_source=wechat_session&utm_medium=social&utm_oi=675293261783109632&utm_content=group1_Answer&utm_campaign=shareopn\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"教师待遇\",\"nodeId\":\"teachers-welfare\"},{\"id\":\"art-0769\",\"title\":\"年薪制，学问可大了！\",\"url\":\"https://mp.weixin.qq.com/s/NOQG_R1iuhvkU1v-qnRA5w\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"教师待遇\",\"nodeId\":\"teachers-welfare\"},{\"id\":\"art-0770\",\"title\":\"太真实了！成为助教、讲师、副教授、教授后的变化\",\"url\":\"https://mp.weixin.qq.com/s/ROULYSs1bPm9n7fI4kU-PQ\",\"date\":\"2021-03-26\",\"extras\":[],\"originalCategory\":\"教师待遇\",\"nodeId\":\"teachers-welfare\"},{\"id\":\"art-0771\",\"title\":\"重磅！100位校高校教师晒工资，详细晒，全国各地！要进高校的博士们参考\",\"url\":\"https://mp.weixin.qq.com/s/LXo6Cc8wUAU-i1NFF3MZSw\",\"date\":\"2022-04-27\",\"extras\":[],\"originalCategory\":\"教师待遇\",\"nodeId\":\"teachers-welfare\"},{\"id\":\"art-0772\",\"title\":\"985高校副教授晒年薪，网友：公积金顶我一个月工资了......\",\"url\":\"https://mp.weixin.qq.com/s/VkNmZ4L5QvIFCQhrwY7Xwg\",\"date\":\"2023-03-02\",\"extras\":[],\"originalCategory\":\"教师待遇\",\"nodeId\":\"teachers-welfare\"},{\"id\":\"art-0773\",\"title\":\"诺奖得主本庶佑: 不要相信论文里写的东西，Nature、Science这些杂志上的观点有九成是不正确的.\",\"url\":\"https://mp.weixin.qq.com/s/jDIfhMKLISv0YtRPOmQHZw\",\"date\":\"2020-10-01\",\"extras\":[],\"originalCategory\":\"谨慎破除“唯论文”现象\",\"nodeId\":\"only-papers\"},{\"id\":\"art-0774\",\"title\":\"不唯SCI，博士生要怎么培养？当我们反对SCI至上时，我们到底在反对什么？\",\"url\":\"https://mp.weixin.qq.com/s/hNiqOJum-Kr0F4riawaeAA\",\"date\":\"2020-08-24\",\"extras\":[],\"originalCategory\":\"谨慎破除“唯论文”现象\",\"nodeId\":\"only-papers\"},{\"id\":\"art-0775\",\"title\":\"破除“唯论文”要谨防理解误区！\",\"url\":\"https://mp.weixin.qq.com/s/nRZC3RidqmA70AJs4z_JXw\",\"date\":\"2020-08-13\",\"extras\":[],\"originalCategory\":\"谨慎破除“唯论文”现象\",\"nodeId\":\"only-papers\"},{\"id\":\"art-0776\",\"title\":\"“破五唯”不能只落实在否定SCI论文上，要客观承认SCI论文的价值\",\"url\":\"https://mp.weixin.qq.com/s/q3gIoyS0zIZffCqAE5J8xQ\",\"date\":\"2021-03-21\",\"extras\":[],\"originalCategory\":\"谨慎破除“唯论文”现象\",\"nodeId\":\"only-papers\"},{\"id\":\"art-0777\",\"title\":\"80后清华博导：SCI纵有千般不好，但这是青年人的唯一机会\",\"url\":\"https://mp.weixin.qq.com/s/0MadHdUesYJybhPRVJueQw\",\"date\":\"2021-03-27\",\"extras\":[],\"originalCategory\":\"谨慎破除“唯论文”现象\",\"nodeId\":\"only-papers\"},{\"id\":\"art-0778\",\"title\":\"四川七部门联合出招 破除科技评价中“唯论文”不良导向\",\"url\":\"https://mp.weixin.qq.com/s/aMHcQR78tmt5FkSKoIfSWA\",\"date\":\"2021-04-02\",\"extras\":[],\"originalCategory\":\"谨慎破除“唯论文”现象\",\"nodeId\":\"only-papers\"},{\"id\":\"art-0779\",\"title\":\"陆大道院士：科研唯SCI论人才，该改变了\",\"url\":\"https://mp.weixin.qq.com/s/XtqA05aWltjNGIsYXmXRZQ\",\"date\":\"2021-05-14\",\"extras\":[],\"originalCategory\":\"谨慎破除“唯论文”现象\",\"nodeId\":\"only-papers\"},{\"id\":\"art-0780\",\"title\":\"学术界为啥不爱投中文期刊？\",\"url\":\"https://mp.weixin.qq.com/s/xgJE2-YbExhQHE6zoat06g\",\"date\":\"2020-09-16\",\"extras\":[],\"originalCategory\":\"把论文写在祖国大地上\",\"nodeId\":\"write-on-motherland\"},{\"id\":\"art-0781\",\"title\":\"把论文写在祖国大地上\",\"url\":\"https://mp.weixin.qq.com/s/RexfEwlcnpY4RDxRJ9ZKsw\",\"date\":\"2020-08-29\",\"extras\":[],\"originalCategory\":\"把论文写在祖国大地上\",\"nodeId\":\"write-on-motherland\"},{\"id\":\"art-0782\",\"title\":\"985高校党委原书记主动投案落马！首次回应自己投案理由！\",\"url\":\"https://mp.weixin.qq.com/s/A1JMSAqS1AGOFYngunEKFg\",\"date\":\"2022-01-28\",\"extras\":[],\"originalCategory\":\"高校中的大老虎\",\"nodeId\":\"university-corruption\"},{\"id\":\"art-0783\",\"title\":\"学术出版规范 期刊学术不端行为界定\",\"url\":\"http://www.jsjkx.com/fileup/ITEM/20190719133537.pdf\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0784\",\"title\":\"科技部发布新规：论文挂名属于学术不端，记入科研诚信数据库！\",\"url\":\"https://mp.weixin.qq.com/s/PVM_L1QI2ClFZ5T4cZHDQQ\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0785\",\"title\":\"科技部发布新规：论文挂名属于学术不端，记入科研诚信数据库！\",\"url\":\"https://mp.weixin.qq.com/s/PVM_L1QI2ClFZ5T4cZHDQQ\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0786\",\"title\":\"西南大学科研诚信与作风学风建设宣传册\",\"url\":\"http://kjc.swu.edu.cn/u/cms/kjc/202210/14100847z6qj_%E8%A5%BF%E5%8D%97%E5%A4%A7%E5%AD%A6%E7%A7%91%E7%A0%94%E8%AF%9A%E4%BF%A1%E4%B8%8E%E4%BD%9C%E9%A3%8E%E5%AD%A6%E9%A3%8E%E5%BB%BA%E8%AE%BE%E5%AE%A3%E4%BC%A0%E5%86%8C.pdf\",\"date\":\"2022-10-17\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0787\",\"title\":\"论文中了顶会，却被曝抄袭前导师小组论文，多处原文及公式完全一致丨Reddit高热\",\"url\":\"https://mp.weixin.qq.com/s/eBTja_QRiODpSU7S-3p9RA\",\"date\":\"2020-12-07\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0788\",\"title\":\"正道的光！苦等六年，天津大学原硕士研究生 123 页 PDF 实名举报学术不端教授，现已被天大火速解聘\",\"url\":\"https://mp.weixin.qq.com/s/BtZjHu9g1tsVCzVkiFZmig\",\"date\":\"2020-11-20\",\"extras\":[{\"label\":\"123页PDF实名举报天津大学教授学术造假后续来了\",\"url\":\"https://www.toutiao.com/i7054135550525342211/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1642475039&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202201181103580101512070481149CD2F&share_token=ea7d91b2-cb27-45b9-a6c4-418d35195495&group_id=7054135550525342211\",\"type\":\"PDF\"}],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0789\",\"title\":\"2005年IOI满分得主周源陷学术不端风波：以女友为一作身份发表学生论文\",\"url\":\"https://mp.weixin.qq.com/s/3cCtoSoiwRQ84kPgSJSSDA\",\"date\":\"2020-11-07\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0790\",\"title\":\"突发 | 北大博士在美被21岁中国留学生刺死，留下一双女儿，更多细节曝光\",\"url\":\"https://mp.weixin.qq.com/s/gI9KLwTJzDvqRO_lOwW4bg\",\"date\":\"2020-10-28\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0791\",\"title\":\"极大关注 | 武汉大学舒红兵院士被指众多文章涉嫌学术不端\",\"url\":\"https://mp.weixin.qq.com/s/G0HCghWGGYAcMaI3q5yqOw\",\"date\":\"2020-10-28\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0792\",\"title\":\"2019诺贝尔奖得主塞门扎翻车！论文涉嫌造假，网友：P图才是科研利器？\",\"url\":\"https://mp.weixin.qq.com/s/4EMg__C1cB0YmkB2cMO9gQ\",\"date\":\"2020-10-18\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0793\",\"title\":\"科技部查处一批论文造假案：南医大苏州医院肾内科主任被解聘\",\"url\":\"https://www.toutiao.com/i6872899576735465997/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1600238277&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202009161437570101441311344388C72E&group_id=6872899576735465997\",\"date\":\"2020-09-16\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0794\",\"title\":\"这所985大学宣布调查结果：论文抄袭事实成立！撤销其硕士学位！\",\"url\":\"https://mp.weixin.qq.com/s/q2wss3K9vEYjYhiSMPrzAA\",\"date\":\"2020-08-12\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0795\",\"title\":\"科研乱象能否令行禁止？\",\"url\":\"https://t.m.youth.cn/transfer/toutiao/url/news.youth.cn/gn/202008/t20200810_12444061.htm?tt_from=weixin&tt_group_id=6859178659081617928&utm_campaign=client_share&wxshare_count=1&timestamp=1597074305&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202008102345050101470841451A5B4E2E&group_id=6859178659081617928\",\"date\":\"2020-08-10\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0796\",\"title\":\"科技部为五类科研单位、人员“划红线”科技活动违规将严惩\",\"url\":\"https://www.toutiao.com/i6856952093539598855/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1596556426&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202008042353460100140361032448DC9B&group_id=6856952093539598855\",\"date\":\"2020-08-04\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0797\",\"title\":\"审稿记录13页｜郑州大学的一篇抄袭造假高分论文把杂志折腾地够呛\",\"url\":\"https://www.toutiao.com/i6856186670384054795/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1596543224&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20200804201344010020076098070BEF15&group_id=6856186670384054795\",\"date\":\"2020-08-02\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0798\",\"title\":\"博士因学位论文抄袭国自然成果被撤销学位，后不服上诉：我参与了该国自然项目\",\"url\":\"https://mp.weixin.qq.com/s/rksPt0pyiN00U1Maiu_MfA\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0799\",\"title\":\"科技部发布专门规章 剑指科技活动违规行为\",\"url\":\"https://export.shobserver.com/toutiao/html/275454.html?tt_from=weixin&tt_group_id=6855937868041454094&tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1596276344&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202008011805430101470830762152CD1A&group_id=6855937868041454094\",\"date\":\"2020-08-01\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0800\",\"title\":\"如此大胆使用8项国家自然科学基金是否欠妥？\",\"url\":\"https://www.toutiao.com/i6855680016282288651/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1596248310&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202008011018300101470841451C36EAA7&group_id=6855680016282288651\",\"date\":\"2020-08-01\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0801\",\"title\":\"饶毅深夜举报裴钢院士学术不端！网友评：低情商学术造假，高情商图片误用\",\"url\":\"https://mp.weixin.qq.com/s/ycxUBNrlBVCCY4qnfTjotA\",\"date\":\"2021-01-22\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0802\",\"title\":\"裴钢学生凌堃发信请饶毅配合，饶毅：不要帮倒忙\",\"url\":\"https://mp.weixin.qq.com/s/TvBOUkxqt2aDBIfWUsdqbw\",\"date\":\"2021-01-26\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0803\",\"title\":\"中科院道德委公布关于饶毅举报的处理意见：已有明确结论，不再进行调查\",\"url\":\"https://mp.weixin.qq.com/s/LaebJ9La8Kro8oiZQp7IFA\",\"date\":\"2021-01-27\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0804\",\"title\":\"中国重拳打击专利数量灌水！全面取消补贴，禁止与评选挂钩，鼓励举报弄虚作假行为\",\"url\":\"https://mp.weixin.qq.com/s/I0qwYdvEPXccDxLsBOiszg\",\"date\":\"2021-01-31\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0805\",\"title\":\"在美科研能否「独善其身」？陈刚和成正东之后，华人教授杨林又遭FBI起诉\",\"url\":\"https://mp.weixin.qq.com/s/IUBfEakl5-gOotcipLO53w\",\"date\":\"2021-02-07\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0806\",\"title\":\"博士参与偷拍女生洗澡被开除，起诉北京市教委被驳回：辜负公众期许\",\"url\":\"https://www.toutiao.com/i6926117732207460871/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1612700468&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202102072021080101512042331A01A1C1&share_token=1bcd6af6-acf6-442e-8ad8-a385eaccf62e&group_id=6926117732207460871\",\"date\":\"2021-02-06\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0807\",\"title\":\"触目惊心！中国SCI论文撤稿量高达11046篇！位居世界第一！\",\"url\":\"https://mp.weixin.qq.com/s/9LCkd40oOjOOfFou91ne7g\",\"date\":\"2021-02-10\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0808\",\"title\":\"MIT陈刚教授已获假释，北大教授饶毅为其鸣不平！\",\"url\":\"https://mp.weixin.qq.com/s/j0-WYMenmT6V2iu_xScyuw\",\"date\":\"2021-01-16\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0809\",\"title\":\"中国博士生未测核酸被UIUC开除！1万4千人联名替他喊冤\",\"url\":\"https://mp.weixin.qq.com/s/vCOZYQf9t2ggz9LJXceq_w\",\"date\":\"2021-02-16\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0810\",\"title\":\"未参与的论文竟有自己署名，MIT教授怒斥「合著」中国学者及出版商\",\"url\":\"https://mp.weixin.qq.com/s/zzU2fF_TRYAU8mpVf1LOyA\",\"date\":\"2021-02-20\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0811\",\"title\":\"留美博士自杀20月后，华裔导师被停职并疑遭ACM最严厉学术不端处罚！\",\"url\":\"https://mp.weixin.qq.com/s/FHrjxE5ZmkUUxwr0frMpKA\",\"date\":\"2021-03-05\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0812\",\"title\":\"施一公：国内学术界的潜规则，改变不了我的做事方式\",\"url\":\"https://mp.weixin.qq.com/s/NbXkFy9AwiFmYCyYSsoNDg\",\"date\":\"2021-03-09\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0813\",\"title\":\"博士生为获可观安家费，与朋友合买SCI论文！论文买卖生意链究竟有多火？\",\"url\":\"https://mp.weixin.qq.com/s/j-5MhuQHdomEbL37eAIw_Q\",\"date\":\"2021-03-10\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0814\",\"title\":\"北大教授两次发文质疑「九章」，潘建伟陆朝阳长文回应：「九章」毫无疑问是光量子计算机\",\"url\":\"https://mp.weixin.qq.com/s/Z5WI2dRzqOx5TDQe4lS8EQ\",\"date\":\"2021-03-21\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0815\",\"title\":\"Nature重磅：起底“论文工厂”，与学术欺诈作斗争\",\"url\":\"https://mp.weixin.qq.com/s/USpgKBtTsPtvkqB-01lY_g\",\"date\":\"2021-03-24\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0816\",\"title\":\"Nature起底中国论文造假，问题普遍性正在影响中国学术信誉\",\"url\":\"https://mp.weixin.qq.com/s/wZR0JkIjXp-ImJ2ZEI43dw\",\"date\":\"2021-03-25\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0817\",\"title\":\"基金委公示22例学术不端行为案件处理，都因为什么原因？\",\"url\":\"https://www.toutiao.com/i6945730786117157409/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1617586399&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202104050933190101502160743684017D&share_token=6d73689b-44c0-4f38-ab91-6931b7352cb8&group_id=6945730786117157409\",\"date\":\"2021-03-31\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0818\",\"title\":\"教育部公开曝光，严肃处理！取消研究生导师资格，撤销教师资格！\",\"url\":\"https://mp.weixin.qq.com/s/0EYZ8p5d4PCbrGXluRwTrg\",\"date\":\"2021-03-31\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0819\",\"title\":\"明尼苏达大学华人教授故意向Linux提交漏洞代码来做研究！整所大学被Linux列入黑名单......\",\"url\":\"https://mp.weixin.qq.com/s/SYcJBuEEurULO6pf7FAsUQ\",\"date\":\"2021-04-22\",\"extras\":[{\"label\":\"后续！明尼苏达大学研究者为bug事件致歉，Linux内核社区不予接受\",\"url\":\"https://mp.weixin.qq.com/s/kEaQ4dVje8gT9T-zvLcLeA\",\"type\":\"相关\"}],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0820\",\"title\":\"一位博士独白，九页血泪遗书\",\"url\":\"https://www.toutiao.com/w/i1697791068827648/?tt_from=weixin&utm_campaign=client_share&timestamp=1619180699&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&share_token=6c58fc51-1563-4ff0-8dc5-e666ff86ff4b&wxshare_count=1&wid=1619245983336\",\"date\":\"2021-04-22\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0821\",\"title\":\"3名高校教师被教育部通报！其中1位是高校研究生自杀身亡事件学生导师！\",\"url\":\"https://mp.weixin.qq.com/s/BnLaVpENSE02_WN6IZGIkA\",\"date\":\"2021-04-25\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0822\",\"title\":\"学位论文查重乱象：买了“降重服务” ，论文就可以肆无忌惮照抄\",\"url\":\"https://mp.weixin.qq.com/s/3FkKsFh3v5ylx_8E8JZIMw\",\"date\":\"2021-05-12\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0823\",\"title\":\"学花3W买论文发核心的幽灵讲师被扒，北大：已启动调查！\",\"url\":\"https://mp.weixin.qq.com/s/xCO3EQtL_ZljgdDQt38FFg\",\"date\":\"2021-05-12\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0824\",\"title\":\"逃亡97天，MIT华裔博士落网！涉嫌枪杀26岁耶鲁华裔学生，被捕照片现诡异微笑\",\"url\":\"https://mp.weixin.qq.com/s/vQDu4fij3XOzDg0RfukApw\",\"date\":\"2021-05-16\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0825\",\"title\":\"“副教授长期偷拍、发布女生照片”一事中南财经政法大学情况通报！\",\"url\":\"https://mp.weixin.qq.com/s/4H9gCwAvTNmkbwmCzJH8SA\",\"date\":\"2021-05-22\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0826\",\"title\":\"人设崩塌！最高引学者被IEEE通报：人为夸大高引，取消「最佳论文」\",\"url\":\"https://mp.weixin.qq.com/s/HMQfIMcz_hbapkhv-yfomQ\",\"date\":\"2021-05-24\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0827\",\"title\":\"翟天临首次回应毕业季被学生骂：能缓解论文季压力，就有意义\",\"url\":\"https://mp.weixin.qq.com/s/TXwFt2JKOEu9hmrnppMPHg\",\"date\":\"2021-05-25\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0828\",\"title\":\"学术圈要炸锅：论文作者和审稿人串通欺骗盲审，ACM Fellow发文痛斥！顶会“想中就中”\",\"url\":\"https://mp.weixin.qq.com/s/2msL2KTVaMwltBg_rXyLsQ\",\"date\":\"2021-05-27\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0829\",\"title\":\"百年名校史上第一桩：博士论文抄袭，剥夺学位，涉事中国学者已在国内教书7年\",\"url\":\"https://mp.weixin.qq.com/s/aID7tfBzDRomotUxHmx5gA\",\"date\":\"2021-05-28\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0830\",\"title\":\"实名举报师兄论文造假！\",\"url\":\"https://mp.weixin.qq.com/s/xUMI7n8t5IoJ_wlAVAYV3A\",\"date\":\"2021-06-06\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0831\",\"title\":\"网传字节跳动实习生删除GB以下所有机器学习模型，差点没上头条......\",\"url\":\"https://mp.weixin.qq.com/s/Hvl8IxDFEfF3nmKmrua_KQ\",\"date\":\"2021-06-23\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0832\",\"title\":\"女研究生万言书举报华中科技大学教授性骚扰\",\"url\":\"https://mp.weixin.qq.com/s/_sPOdRFABVG3Gkq-UUg6jA\",\"date\":\"2021-06-27\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0833\",\"title\":\"撤稿事件警醒：千万不要自己骗自己\",\"url\":\"https://mp.weixin.qq.com/s?__biz=MzIyNDA2NTI4Mg==&mid=2655476088&idx=1&sn=eca37a1a713b1d55fec584c4bf31bfdf&chksm=f3a75b15c4d0d203c7dded4961978c1edf73d6b4e73c39e95d64f2b2a4134a1f7440c68cb1bd&mpshare=1&scene=23&srcid=0702c3lYJuRLE2NpThpRpzmg&sharer_sharetime=1625208046968&sharer_shareid=8a8a78324a566e911eee5ad4267992c7#rd\",\"date\":\"2021-07-02\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0834\",\"title\":\"2020-2021学术不端腐败事件大盘点\",\"url\":\"https://www.toutiao.com/i6984718085051761184/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1626360224&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202107152243430101512071371712469D&share_token=2ecd852d-1287-471e-94cf-aeef9289e8e3&group_id=6984718085051761184\",\"date\":\"2021-07-14\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0835\",\"title\":\"南开硕博连读生被退学：曾向导师下跪，5年博士白读\",\"url\":\"https://mp.weixin.qq.com/s/oxdWpRkYbmqQWGHTVA_AZA\",\"date\":\"2021-07-31\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0836\",\"title\":\"等调查！重庆大学女副教授跳楼身亡，群发遗书举报院系领导\",\"url\":\"https://mp.weixin.qq.com/s/b18SZCd3eLb8ZQMcQ99VBA\",\"date\":\"2021-08-03\",\"extras\":[{\"label\":\"女老师留遗书反映领导贪污后跳楼身亡，重庆大学：未发现其反映的问题\",\"url\":\"https://www.toutiao.com/i6993538810625819166/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1628327997&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202108071719570101502180185D40216D&share_token=54079c55-3b65-4754-b5dd-f4057b355ddf&group_id=6993538810625819166\",\"type\":\"相关\"}],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0837\",\"title\":\"开除IEEE Fellow李涛的会员资格！ACM罕见公开点名：不忘悲剧，警示未来\",\"url\":\"https://mp.weixin.qq.com/s/q179W3-0e17UP9w9q-51iA\",\"date\":\"2021-08-04\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0838\",\"title\":\"阿里女员工被上司安排陪酒遭性侵成热搜！董事长回应：震惊气愤羞愧，绝不容忍\",\"url\":\"https://mp.weixin.qq.com/s/w2acQRZlzCmvwZR3HMsbow\",\"date\":\"2021-08-08\",\"extras\":[{\"label\":\"最新！阿里巴巴公布处理决定：业务总裁和HRG引咎辞职，涉嫌男员工被辞退永不录用\",\"url\":\"https://3w.huanqiu.com/a/4d0bf0/44HLqqPm6jF?agt=20&tt_from=weixin&tt_group_id=6994195840973668901&utm_campaign=client_share&wxshare_count=1&timestamp=1628474909&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202108091008290101510732040AB8A18C&share_token=95334304-6878-40b7-9c09-adc9a7df0122&group_id=6994195840973668901\",\"type\":\"相关\"},{\"label\":\"阿里女员工咆哮揭露丑闻，鱼死网破不应成为女性最后的挣扎\",\"url\":\"https://www.toutiao.com/i6994636042976363047/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1628582047&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202108101554070101511732141004FD55&share_token=2769f6f6-5d5a-4ee9-8c90-f5ac58d0461b&group_id=6994636042976363047\",\"type\":\"相关\"},{\"label\":\"疑云缭绕！阿里性侵事件或反转：涉事酒店发表声明，办房卡得到女方确认\",\"url\":\"https://mp.weixin.qq.com/s/HktqDhJeWqPZOR26sYqrow\",\"type\":\"相关\"}],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0839\",\"title\":\"张文宏博士的论文，应该用哪个年代的眼光来审视\",\"url\":\"https://www.toutiao.com/i6997054591275762188/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1629175547&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=202108171245470101512071472A014076&share_token=1c203f6d-b338-4a51-bc30-bca483f880bb&group_id=6997054591275762188\",\"date\":\"2021-08-17\",\"extras\":[{\"label\":\"复旦回应张文宏博士论文的问题，饶毅：那个年代文献综述与毕业无关，与入学无关\",\"url\":\"https://mp.weixin.qq.com/s/cv1-qaXKdku9eLVIwKfpAg\",\"type\":\"相关\"}],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0840\",\"title\":\"港科大准博士被「锤」抄袭，杜克大学陈怡然教授呼吁谨守「学术红线」！\",\"url\":\"https://mp.weixin.qq.com/s/tP5Oyoy7ExUQ6xQzoye4wQ\",\"date\":\"2021-08-18\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0841\",\"title\":\"他称向导师下跪，仍被强制退学，5 年博士白读，双方各执一词，同门师兄也有回应！\",\"url\":\"https://mp.weixin.qq.com/s/JFjfcLLAYqKxaB9yRhmMkg\",\"date\":\"2021-09-01\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0842\",\"title\":\"AI公司创始人冒充中科大少年班校友：学历是假的，合伙人也是假的\",\"url\":\"https://mp.weixin.qq.com/s/Lcp6BX3G5jI2K3RqRWjXWw\",\"date\":\"2021-09-14\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0843\",\"title\":\"北理工研究生被爆公然抄袭？旷视研究员列出「实锤」，相似度近100%\",\"url\":\"https://mp.weixin.qq.com/s/7TFgbRHp2vcwqlVNm1zfrw\",\"date\":\"2021-09-20\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0844\",\"title\":\"计算机专业论文中a会，却被大导师抢一作！学生无奈自白引热议\",\"url\":\"https://mp.weixin.qq.com/s/agfDrSkJb61jeAfPb0lt-A\",\"date\":\"2021-09-23\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0845\",\"title\":\"关注：国家杰青被撤稿17篇论文！74篇在pubpeer上被质疑……\",\"url\":\"https://mp.weixin.qq.com/s/IC86prfPdskm0Hl5zkPlnw\",\"date\":\"2021-10-26\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0846\",\"title\":\"多所985、211高校教授被处理！国家自然基金委发布通报！\",\"url\":\"https://mp.weixin.qq.com/s/XZ_ozALk9OpBKESAhRhtQw\",\"date\":\"2021-10-26\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0847\",\"title\":\"ICLR 2022出现抄袭论文 | reddit 网友热议：迷惑行为？\",\"url\":\"https://mp.weixin.qq.com/s/0WIfjODuEYWIAOfF2gS30w\",\"date\":\"2021-11-02\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0848\",\"title\":\"再现抄袭？刚过去1天，湖南大学又现硕士学位论文100%抄袭\",\"url\":\"https://mp.weixin.qq.com/s/TTKZe7-hk0KwDCew-AXqsg\",\"date\":\"2021-11-06\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0849\",\"title\":\"热搜！饶毅的女儿和她挂名的5篇生物学顶刊论文引争议！你怎么看？\",\"url\":\"https://mp.weixin.qq.com/s/Rb07zAG2V3Rb0xAvB-229A\",\"date\":\"2022-02-15\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0850\",\"title\":\"华人科研新星伪造数据，遭公开通报科研不端\",\"url\":\"https://www.toutiao.com/i7076793208679694863/?app=news_article&timestamp=1647707441&use_new_style=1&req_id=20220320003041010151186080176090C7&group_id=7076793208679694863&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=12d6102f-d639-479e-b98a-f5a951dd5ce4\",\"date\":\"2022-03-19\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0851\",\"title\":\"看麻了！35岁奥地利总理辞职当码农\",\"url\":\"https://mp.weixin.qq.com/s/ckNaSvmKwNzMreQkdfgpvQ\",\"date\":\"2022-03-25\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0852\",\"title\":\"百位学者署名的大模型综述研究被质疑「抄袭」，智源研究院官方发布致歉信\",\"url\":\"https://mp.weixin.qq.com/s/MbmJPaZYKYNqH1z0zzvsqQ\",\"date\":\"2022-04-14\",\"extras\":[{\"label\":\"智源内部承担抄袭责任，重组大模型研究中心，被指抄袭的大模型综述有了调查结果\",\"url\":\"https://mp.weixin.qq.com/s/Mq_WygMYO0LahH8utElqkw\",\"type\":\"相关\"}],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0853\",\"title\":\"“90后”博士生发Nature造假，怕被调查扔掉实验室万元电脑，结局拖累导师受罚\",\"url\":\"https://mp.weixin.qq.com/s/XZ0yvB-mjbTW5N0p6iw-uA\",\"date\":\"2022-04-21\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0854\",\"title\":\"震惊！北外教授、长江学者何伟，被多位学者举报学术不端\",\"url\":\"https://www.toutiao.com/article/7089623971444097572/?app=news_article&timestamp=1650704486&use_new_style=1&req_id=202204231701260101510790230B458463&group_id=7089623971444097572&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=4811109f-323b-4335-9a4c-44035a0aafe8&wid=1650706229664\",\"date\":\"2022-04-23\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0855\",\"title\":\"湖南师范大学国家重点实验室的早期论文被撤回，因WB图背景重复\",\"url\":\"https://www.toutiao.com/article/7098604668741354024/?app=news_article&timestamp=1652843172&use_new_style=1&req_id=2022051811061001015801820023017049&group_id=7098604668741354024&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=6f9df539-72c4-49e3-a59a-78411acf384a\",\"date\":\"2022-05-17\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0856\",\"title\":\"西南交大29岁博士生曹瑞洲跳楼自杀，年迈母亲校外哭泣20余天\",\"url\":\"https://mp.weixin.qq.com/s/rLQKm95Er3DDC-B5JhGXLw\",\"date\":\"2022-05-20\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0857\",\"title\":\"请人代写论文，反手敲诈勒索，两位名校女大学生出名了\",\"url\":\"https://view.inews.qq.com/a/20220523A0B19Y04?uid=1047040977&c_buffer=aid%3D20220523A0B19Y00%3Bappver%3D6.8.50%3Bts%3D1653371203167&sign=AAwhmxTamx2PTY3UGibaxFYlhM5kfjcLVFgr2Z0ySdFOBvWpB%2B3eoRyMQhgcDL%2F7m%2BsTj6oS8zgP%2BWWHlNsr0NG4OZZhw1GqdB7xHoA5RNMFlviQRRWPZ5cQE2PvbCLJHrJ%3D&shareto=wx\",\"date\":\"2022-05-23\",\"extras\":[{\"label\":\"世风日下！211学生找人代做毕业设计，结果就只是留校察看？\",\"url\":\"https://mp.weixin.qq.com/s/EfhIWG7EJkFSwa4Kdt-0Zg\",\"type\":\"相关\"}],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0858\",\"title\":\"郑州大学一女生私自外出染新冠被立案，校方回应：开除！\",\"url\":\"https://mp.weixin.qq.com/s/iJkVkzic2mBHgLnYtVbXbA\",\"date\":\"2022-05-24\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0859\",\"title\":\"2022年谷歌学术指标发布，影响力前5名中4席为AI/ML顶会；IBM研究团队涉嫌抄袭中国研究者思路；通信顶会“时间检验奖”发布\",\"url\":\"https://mp.weixin.qq.com/s/3baVyI19fhWzSGqeHZFrBA\",\"date\":\"2022-06-30\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0860\",\"title\":\"如此批发进货博士的“权宜之计”不可取\",\"url\":\"https://mp.weixin.qq.com/s/haXuicK8XSPGyjmVv0SMrA\",\"date\":\"2022-07-19\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0861\",\"title\":\"继邵阳学院之后，邢台学院又被爆出聘13名韩国高校博士\",\"url\":\"https://mp.weixin.qq.com/s/mUm_W7eJ4htbsisAPS85GA\",\"date\":\"2022-07-26\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0862\",\"title\":\"学术不端！基金委通报批评（第三批次）\",\"url\":\"https://mp.weixin.qq.com/s/6c42JX1p03fokuzT-YEVvw\",\"date\":\"2022-10-25\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0863\",\"title\":\"斯坦福校长被曝学术不端，正接受校方调查！11篇论文「篡改图片」涉嫌造假\",\"url\":\"https://mp.weixin.qq.com/s/p-XRkFPM7nDFPGZOTwfMtg\",\"date\":\"2022-12-04\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0864\",\"title\":\"线上会议不雅事件，中科院、北理工通报方岱宁院士处理结果\",\"url\":\"https://mp.weixin.qq.com/s/qC40NcvMLCmrbSHBMczzaA\",\"date\":\"2022-12-08\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0865\",\"title\":\"年纪轻轻就造假九篇SCI？是“学术天才”还是“造假高手”？\",\"url\":\"https://www.toutiao.com/article/7213987179402412582/?app=news_article&timestamp=1679726471&use_new_style=1&req_id=20230325144111FA061DBF0D625568781D&group_id=7213987179402412582&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=cb7c2bd3-cfd9-4765-bf9a-436307fb3115&source=m_redirect\",\"date\":\"2023-03-24\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0866\",\"title\":\"“日租女友”1000元一天：服务项目多到忙不过来，深挖细思极恐\",\"url\":\"https://www.toutiao.com/article/7213913381797888569/?app=news_article&timestamp=1679726971&use_new_style=1&req_id=20230325144930110AC9990F1AC769CC54&group_id=7213913381797888569&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=91ea6026-eba0-4d83-a70a-ed8a8f1f16dc&source=m_redirect\",\"date\":\"2023-03-25\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0867\",\"title\":\"知名教授，被“双开”！\",\"url\":\"https://mp.weixin.qq.com/s/AoItY2JfJ8p61Rt9Jv_KGA\",\"date\":\"2023-03-29\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0868\",\"title\":\"西南交通大学女博士熊某丽，出轨已婚教师，甘愿当小三生下女儿\",\"url\":\"https://www.toutiao.com/article/7219856303852798504/?app=news_article&timestamp=1681019091&use_new_style=1&req_id=20230409134451C812653D1C7447A824DD&group_id=7219856303852798504&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=9c7bdad9-2b80-424a-bffb-8a38f3cd0d2b&source=m_redirect\",\"date\":\"2023-04-09\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0869\",\"title\":\"复旦大学吴宏翔，被查\",\"url\":\"https://mp.weixin.qq.com/s/5kyH307kVqynrEu6s1UrZg\",\"date\":\"2023-04-15\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0870\",\"title\":\"东南大学一院长在300多人工作群发色情照，校方：其已不担任学校党委宣传部长一职，已成立工作组调查\",\"url\":\"https://m.sohu.com/a/669814788_121019331?scm=1103.plate:198:0.0.1_1.0&spm=smwp.home.fd-important.5.1682325918613naF9VS5_1467\",\"date\":\"2023-04-24\",\"extras\":[{\"label\":\"近年，多名公职人员发不雅信息被处理！\",\"url\":\"https://mp.weixin.qq.com/s/MahLTr-Jo603XFp3yhfc7w\",\"type\":\"相关\"}],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0871\",\"title\":\"TFboys粉丝群曝大瓜！为了门票陪睡黄牛，女孩们的底线去哪了？\",\"url\":\"https://www.toutiao.com/article/7265633045317698089/?app=news_article&timestamp=1691682398&use_new_style=1&req_id=20230810234638501902DFDE489E227476&group_id=7265633045317698089&wxshare_count=2&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=c7d9e196-0fea-4dc4-a6e3-4375edb15133&source=m_redirect\",\"date\":\"2023-08-10\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0872\",\"title\":\"教授被曝性骚扰！中国人民大学通报处理结果\",\"url\":\"https://mp.weixin.qq.com/s/kdJ2VBpKPcDQgpO3YefcXw\",\"date\":\"2024-07-22\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0873\",\"title\":\"通报批评！985博导给学生发放劳务费后再回收，套取科研经费！国自然基金委通报批评！\",\"url\":\"https://mp.weixin.qq.com/s/AUEZ8HGJPFTcyjH5HhSYjA\",\"date\":\"2024-08-29\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0874\",\"title\":\"国家基金委通报2024年不端行为案件处理结果（第二批次）\",\"url\":\"https://mp.weixin.qq.com/s/n009WSbZdaPJhz9hxSKFUA\",\"date\":\"2024-10-13\",\"extras\":[],\"originalCategory\":\"这些事不干\",\"nodeId\":\"misconduct-donts\"},{\"id\":\"art-0875\",\"title\":\"毛主席当年的六句话，不断被证明是正确的！\",\"url\":\"https://mp.weixin.qq.com/s/o6MsSH0QVFX_RLr3rWPn1w\",\"date\":\"2017-07-29\",\"extras\":[],\"originalCategory\":\"毛主席话语\",\"nodeId\":\"mao-quotes\"},{\"id\":\"art-0876\",\"title\":\"郑强教授严正声明\",\"url\":\"https://mp.weixin.qq.com/s/I2dMrZfTzwLjjFJpCZo2dA\",\"date\":\"2021-08-25\",\"extras\":[],\"originalCategory\":\"严正声明\",\"nodeId\":\"solemn-statements\"},{\"id\":\"art-0877\",\"title\":\"新华社公布新增57个禁用词，三思而后言\",\"url\":\"https://mp.weixin.qq.com/s/3afALDIL50GQMv7VbiOSqQ\",\"date\":\"2022-01-15\",\"extras\":[],\"originalCategory\":\"新华社来了\",\"nodeId\":\"xinhua-comes\"},{\"id\":\"art-0878\",\"title\":\"如何缓解读博中反复抑郁的症状？\",\"url\":\"https://www.zhihu.com/question/33784042?utm_source=wechat_session&utm_medium=social&utm_oi=675293261783109632&utm_content=group3_supplementQuestions&utm_campaign=shareopn\",\"date\":\"\",\"extras\":[],\"originalCategory\":\"身体症状\",\"nodeId\":\"life-health\"},{\"id\":\"art-0879\",\"title\":\"人民日报：从疲劳到癌症只需4步！你是单位的草，却是家庭的天\",\"url\":\"https://mp.weixin.qq.com/s/KdnEANhJRjLEeiAT6UE-iw\",\"date\":\"2021-10-04\",\"extras\":[],\"originalCategory\":\"身体症状\",\"nodeId\":\"life-health\"},{\"id\":\"art-0880\",\"title\":\"姚期智恩师刘炯朗去世，享年86岁\",\"url\":\"https://mp.weixin.qq.com/s/SUkdXelOZ02JZcffXHEnew\",\"date\":\"2020-11-09\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0881\",\"title\":\"“黄瓜王”侯锋院士逝世！今年已送别34位共和国两院院士\",\"url\":\"https://mp.weixin.qq.com/s/iMWBcxH-aIy-Ck1TtDbKLQ\",\"date\":\"2020-11-09\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0882\",\"title\":\"巨星陨落：武大首位女院士张俐娜院士逝世，46岁才开始科研\",\"url\":\"https://mp.weixin.qq.com/s/nowkuK4XxfBER2IV_i3kUA\",\"date\":\"2020-10-19\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0883\",\"title\":\"痛惜！年仅42岁，复旦年轻女教授因病医治无效去世\",\"url\":\"https://mp.weixin.qq.com/s/JDKYfZcOehSJJkgzd9rfaQ\",\"date\":\"2020-10-14\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0884\",\"title\":\"痛惜！才29岁，年轻有为的学术新星博士不幸离世\",\"url\":\"https://mp.weixin.qq.com/s/iOpRqKlNdks-92FnsKR2jQ\",\"date\":\"2020-08-12\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0885\",\"title\":\"耶鲁华裔硕士被击数枪身亡，嫌犯疑是MIT博士生，曾获奥数银牌\",\"url\":\"https://mp.weixin.qq.com/s/Aqs2P28CuWMpnJ6TEJd72A\",\"date\":\"2020-08-12\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0886\",\"title\":\"痛惜：南大一研究生留下遗言跳楼自杀！研究生该如何排解压力？\",\"url\":\"https://mp.weixin.qq.com/s/1C1reELWqsnND2NxqMBfWg\",\"date\":\"2021-03-25\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0887\",\"title\":\"缅怀！百岁院士沈善炯逝世，曾攻克金霉素打破美国垄断\",\"url\":\"https://mp.weixin.qq.com/s/s-Y4tZde0XmGGAkS06YJkw\",\"date\":\"2021-03-28\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0888\",\"title\":\"年仅45岁，中山大学杰青院长因病逝世，已是一月时间内离去的第四位中青年学者\",\"url\":\"https://mp.weixin.qq.com/s/R4YlMVgfx08WkpyGO6Tv1Q\",\"date\":\"2021-04-10\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0889\",\"title\":\"31岁杰出数学家死因成疑！最爱中国围棋，曾自创加密货币交易平台\",\"url\":\"https://mp.weixin.qq.com/s/d0h6lQqPiscluS7itSWZig\",\"date\":\"2021-04-19\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0890\",\"title\":\"悲痛！江苏80后副教授猝然离世\",\"url\":\"https://mp.weixin.qq.com/s/gna_MNsNPy90ZHuqaf7y5Q\",\"date\":\"2021-05-26\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0891\",\"title\":\"送别！华人计算机科学泰斗高光荣逝世：中国第一位MIT博士，开创数据流体系结构\",\"url\":\"https://mp.weixin.qq.com/s/kjZvnMAKD8IhyjUPQHqNLQ\",\"date\":\"2021-09-14\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0892\",\"title\":\"83岁巨星陨落！北大计算语言学家俞士汶去世，清华孙茂松献「七绝」缅怀\",\"url\":\"https://mp.weixin.qq.com/s/rIkvoI-W-CDQT_NSsrQkvA\",\"date\":\"2021-11-05\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0893\",\"title\":\"痛惜！中科院研究员周传不幸病逝，年仅38岁！\",\"url\":\"https://mp.weixin.qq.com/s/5cThj6asBXeoRIE8nQZ8og\",\"date\":\"2022-02-20\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0894\",\"title\":\"李三立院士逝世：中国计算机体系结构先驱，曾为国防计算机项目总负责人\",\"url\":\"https://mp.weixin.qq.com/s/IHR9oLPh5pkis9i2FUrlMg\",\"date\":\"2022-04-24\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0895\",\"title\":\"名校博士生临近毕业突然离世，去世前一直在熬夜完善毕业论文\",\"url\":\"https://www.toutiao.com/article/7105390911336661539/?app=news_article&timestamp=1654436537&use_new_style=1&req_id=202206052142170101512030261AC825D0&group_id=7105390911336661539&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=a7ac1a6f-5865-4b9d-8997-2f530e786a4d&wid=1654472280041\",\"date\":\"2022-06-04\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0896\",\"title\":\"旷视首席科学家、知名AI学者孙剑博士去世\",\"url\":\"https://mp.weixin.qq.com/s/6QI3ttbi01g1AVzF3TnKTA\",\"date\":\"2022-06-14\",\"extras\":[{\"label\":\"为了不曾忘却的纪念： 孙剑专题\",\"url\":\"https://mp.weixin.qq.com/s/pc10THWHOKPJb16HDPsPaw\",\"type\":\"相关\"},{\"label\":\"CVPR2022来了：华人学生斩获最佳学生论文，特设缅怀孙剑博士环节\",\"url\":\"https://mp.weixin.qq.com/s/CKP3J1-KXDdUwgK64tqqtQ\",\"type\":\"相关\"},{\"label\":\"研究与解读丨残差网络解决了什么，为什么有效？\",\"url\":\"https://mp.weixin.qq.com/s/hfGIn4O6fGqlaFzJnMkajQ\",\"type\":\"相关\"},{\"label\":\"怀念与追忆丨R.I.P, Jian. We already miss you.\",\"url\":\"https://mp.weixin.qq.com/s/bXiYatUnbf1CpQjo3VWzow\",\"type\":\"相关\"},{\"label\":\"演讲整理丨孙剑博士演讲合集\",\"url\":\"https://mp.weixin.qq.com/s/gGeQX6_A5VqfmlzVHLfzqA\",\"type\":\"相关\"}],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0897\",\"title\":\"痛惜！一位优秀青年学者不幸去世，年仅38岁\",\"url\":\"https://mp.weixin.qq.com/s/9z5CvxOby6reCoMoZXp0Hw\",\"date\":\"2022-07-03\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0898\",\"title\":\"李少谦教授不幸逝世\",\"url\":\"https://mp.weixin.qq.com/s/R111NYl8vgQ45y3pVTFn3A\",\"date\":\"2022-08-27\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0899\",\"title\":\"差点猝死！杭州某互联网大厂员工连续熬夜加班后，引发心肌炎被送ICU病房，公司：她加班是自愿的！\",\"url\":\"https://mp.weixin.qq.com/s/ytuA4gSJqn42GA4qrYXxwA\",\"date\":\"2022-09-01\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0900\",\"title\":\"沉痛悼念！中国NLP 先行者、机器翻译鼻祖刘倬逝世\",\"url\":\"https://mp.weixin.qq.com/s/Wkhmr_c5cyCsMrj7Dd8dtQ\",\"date\":\"2022-09-15\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0901\",\"title\":\"享年91岁！图灵奖得主、软件工程圣经《人月神话》作者Fred Brooks逝世\",\"url\":\"https://mp.weixin.qq.com/s/RzWd7z3wT3grUtKDTk11-A\",\"date\":\"2022-11-19\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0902\",\"title\":\"痛悼！著名语言学家鲍厚星教授逝世\",\"url\":\"https://mp.weixin.qq.com/s/pr_Aatt7qnfMqH7lIN30lg\",\"date\":\"2022-11-29\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0903\",\"title\":\"清华大学一个月发了17份讣告，真的有点儿多\",\"url\":\"https://www.163.com/dy/article/HOFJI7S60553B6Y5.html\",\"date\":\"2022-12-13\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0904\",\"title\":\"惋惜！年仅31岁，985高校青椒逝世\",\"url\":\"https://mp.weixin.qq.com/s/Nlpal6CisKfcsmFkMaYyjg\",\"date\":\"2023-05-06\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0905\",\"title\":\"34岁研究生凌晨猝死，聊天记录透露大量细节，导师责任逃不掉了。\",\"url\":\"https://www.toutiao.com/article/7267872401617322536/?app=news_article&timestamp=1692330691&use_new_style=1&req_id=202308181151319CC3B7D508EEB25A8FD8&group_id=7267872401617322536&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=7462beb6-1e86-4b29-b88b-5e73fced45aa&source=m_redirect\",\"date\":\"2023-08-16\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0906\",\"title\":\"年仅32岁！又一青年大学教师因病逝世……\",\"url\":\"https://mp.weixin.qq.com/s/in3KTgFt56xL-4jH0O9KaQ\",\"date\":\"2025-02-17\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0907\",\"title\":\"惋惜！南京大学一青年教师去世，年仅33岁\",\"url\":\"https://mp.weixin.qq.com/s/d46c_fdgU1yahj1gMUwcVg\",\"date\":\"2025-08-28\",\"extras\":[],\"originalCategory\":\"英才陨落\",\"nodeId\":\"fallen-stars\"},{\"id\":\"art-0908\",\"title\":\"长春某大学女海王的百男斩事件\",\"url\":\"https://mp.weixin.qq.com/s/nMwwZ_lM5cuXJb-6mzj9ew\",\"date\":\"2021-06-04\",\"extras\":[],\"originalCategory\":\"海里游荡\",\"nodeId\":\"wandering-sea\"},{\"id\":\"art-0909\",\"title\":\"骗20名女大学生550万，有人为他怀孕：“超级海王”是怎么炼成的\",\"url\":\"https://www.toutiao.com/i6994718371262546462/?tt_from=weixin&utm_campaign=client_share&wxshare_count=1&timestamp=1629264400&app=news_article&utm_source=weixin&utm_medium=toutiao_android&use_new_style=1&req_id=20210818132640010151207140090677F1&share_token=ee3c88aa-b75c-4a42-ad02-50ccc55964a2&group_id=6994718371262546462\",\"date\":\"2021-08-18\",\"extras\":[],\"originalCategory\":\"海里游荡\",\"nodeId\":\"wandering-sea\"},{\"id\":\"art-0910\",\"title\":\"24岁阿里P8被爆「睡60女」！达摩院专家：让道德的归道德，法律的归法律\",\"url\":\"https://mp.weixin.qq.com/s/BzOD2OwfaVqroS5-_tYabQ\",\"date\":\"2021-10-09\",\"extras\":[{\"label\":\"阿里P8“海王”睡60女：已被公司劝退！\",\"url\":\"https://mp.weixin.qq.com/s/nbu1BV2D00B8SSHxL8OYdg\",\"type\":\"相关\"}],\"originalCategory\":\"海里游荡\",\"nodeId\":\"wandering-sea\"},{\"id\":\"art-0911\",\"title\":\"王力宏劣迹爆出，音乐系本科生论文受牵连，凌晨两点求助导师\",\"url\":\"https://mp.weixin.qq.com/s/Ks1MQDBZKOchK_dkgZd6JQ\",\"date\":\"2021-12-21\",\"extras\":[],\"originalCategory\":\"海里游荡\",\"nodeId\":\"wandering-sea\"},{\"id\":\"art-0912\",\"title\":\"顺藤摸瓜，川大：张薇背后利益网，一捅即破！\",\"url\":\"https://www.toutiao.com/article/7251989288202797606/?app=news_article&timestamp=1688780345&use_new_style=1&req_id=202307080939047BFE33C1122667393B95&group_id=7251989288202797606&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=3d1048f4-acf9-499c-8d2a-868c1335f896&source=m_redirect\",\"date\":\"2023-07-05\",\"extras\":[],\"originalCategory\":\"海里游荡\",\"nodeId\":\"wandering-sea\"},{\"id\":\"art-0913\",\"title\":\"武理工一年轻教授被快速解聘，原因引发热议\",\"url\":\"https://mbd.baidu.com/newspage/data/landingsuper?context=%7B%22nid%22%3A%22news_9845358656474198686%22%7D&n_type=-1&p_from=-1\",\"date\":\"2024-01-02\",\"extras\":[],\"originalCategory\":\"海里游荡\",\"nodeId\":\"wandering-sea\"},{\"id\":\"art-0914\",\"title\":\"鞋子还没脱，裤子就脱了！北大教授冯仁杰，大尺度聊骚多人乱搞\",\"url\":\"https://www.toutiao.com/article/7261158638792753719/?app=news_article&timestamp=1690638262&use_new_style=1&req_id=202307292144221E9D56B81B5195FC18FD&group_id=7261158638792753719&wxshare_count=1&tt_from=weixin&utm_source=weixin&utm_medium=toutiao_android&utm_campaign=client_share&share_token=56ccfe78-65e5-47ba-a9e5-e1563dbe52cd&source=m_redirect\",\"date\":\"2023-07-29\",\"extras\":[],\"originalCategory\":\"叫兽\",\"nodeId\":\"beast-professors\"}]");

/**
 * Homepage topic definitions.
 *
 * Topics are a read-only grouping layer on top of the original README
 * categories. An article keeps its original category and taxonomy node; it can
 * simply also appear in a topic when its originalCategory matches one of the
 * names below. Topics 1 and 2 are intentionally empty until their source
 * content is provided.
 */
const TOPICS = [
  {
    id: 'top-conferences',
    slug: 'top-conferences',
    name: '顶会那些事儿',
    description: '论文投稿、审稿与顶会经验，内容整理中。',
    icon: '🏛️',
    originalCategories: [],
  },
  {
    id: 'recruitment',
    slug: 'recruitment',
    name: '硕博招贤榜',
    description: '硕士、博士招生与招贤信息，内容整理中。',
    icon: '📢',
    originalCategories: [],
  },
  {
    id: 'scholar-stories',
    slug: 'scholar-stories',
    name: '学术大咖故事汇',
    description: '科研人物的成长经历与治学故事。',
    icon: '🏆',
    originalCategories: ['科研故事'],
  },
  {
    id: 'research-gossip',
    slug: 'research-gossip',
    name: '科研吃瓜社',
    description: '学术圈里的那些人和事。',
    icon: '🍉',
    originalCategories: ['海里游荡', '叫兽'],
  },
];

/**
 * Local mock storage. Every key is namespaced with `phd.` so the MVP data can be
 * cleared without touching the rest of the origin's localStorage.
 */
const STORAGE_KEYS = {
  users: 'phd.users.v1',
  session: 'phd.session.v1',
  submissions: 'phd.submissions.v1',
  favoritesPrefix: 'phd.favorites.v1:',
  subscriptionsPrefix: 'phd.subscriptions.v1:'};

const ADMIN_EMAIL = 'admin@example.com';

class ApiError extends Error {
  constructor(code, message, status = 400) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

function wait(ms = 80) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch (error) {
    return fallback
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    throw new ApiError('STORAGE_ERROR', '本地存储写入失败，请检查浏览器隐私设置或可用空间', 500)
  }
}

function removeKey(key) {
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    // ignore
  }
}

function uid(prefix = 'id') {
  let random;
  try {
    random = globalThis.crypto?.randomUUID?.();
  } catch (error) {
    random = null;
  }
  if (!random) random = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}_${random}`
}

/* ---------------------------- Users & session ---------------------------- */

function ensureAdmin() {
  const users = readJson(STORAGE_KEYS.users, []);
  if (!Array.isArray(users)) {
    writeJson(STORAGE_KEYS.users, []);
  }
  const list = Array.isArray(users) ? users : [];
  if (!list.some((user) => user && user.email === ADMIN_EMAIL)) {
    list.unshift({
      id: 'u_admin',
      nickname: '管理员',
      email: ADMIN_EMAIL,
      phone: '',
      role: 'admin',
      createdAt: '2024-01-03T00:00:00.000Z',
    });
    writeJson(STORAGE_KEYS.users, list);
  }
}

function readUsers() {
  ensureAdmin();
  const users = readJson(STORAGE_KEYS.users, []);
  return Array.isArray(users) ? users : []
}

function writeUsers(users) {
  writeJson(STORAGE_KEYS.users, users);
}

function getSessionUserId() {
  return readJson(STORAGE_KEYS.session, null)
}

function setSessionUserId(userId) {
  writeJson(STORAGE_KEYS.session, userId);
}

function clearSession() {
  removeKey(STORAGE_KEYS.session);
}

function toPublicUser(user) {
  if (!user) return null
  return {
    id: user.id,
    nickname: user.nickname,
    email: user.email || '',
    phone: user.phone || '',
    role: user.role || 'user',
    createdAt: user.createdAt || '',
  }
}

function getCurrentUser() {
  const userId = getSessionUserId();
  if (!userId) return null
  const user = readUsers().find((item) => item.id === userId);
  if (!user) {
    clearSession();
    return null
  }
  return user
}

function requireUser() {
  const user = getCurrentUser();
  if (!user) throw new ApiError('UNAUTHORIZED', '请先登录后再操作', 401)
  return user
}

function requireAdmin() {
  const user = requireUser();
  if (user.role !== 'admin') throw new ApiError('FORBIDDEN', '仅管理员可以访问该功能', 403)
  return user
}

function findUserByAccount(account) {
  const normalized = String(account || '').trim().toLowerCase();
  if (!normalized) return null
  return (
    readUsers().find(
      (user) =>
        (user.email && user.email.toLowerCase() === normalized) ||
        (user.phone && user.phone === normalized),
    ) || null
  )
}

/* ------------------------------- Submissions ------------------------------ */

function readSubmissions() {
  const list = readJson(STORAGE_KEYS.submissions, []);
  return Array.isArray(list) ? list : []
}

function writeSubmissions(list) {
  writeJson(STORAGE_KEYS.submissions, list);
}

/* ---------------------------- Per-user namespaced ---------------------------- */

function userKey(prefix, userId) {
  return `${prefix}${userId}`
}

function resetMockData() {
  const keys = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i);
    if (key && key.startsWith('phd.')) keys.push(key);
  }
  keys.forEach(removeKey);
}

/**
 * Resolve the public display identity of a submission.
 * Names are always read from the current user record so renaming an account
 * updates every previously submitted resource. Anonymous submissions hide the
 * submitter id and are therefore rendered as a non-clickable tag.
 */
function resolveSubmitter(submission, users) {
  const list = Array.isArray(users) ? users : readUsers();
  const user = list.find((item) => item && item.id === submission?.userId) || null;
  const anonymous = !!submission?.anonymous && user?.role !== 'admin';
  if (anonymous) {
    return {
      submitterId: '',
      submitterName: '匿名',
      submitterAnonymous: true,
      submitterClickable: false,
    }
  }
  const name = user?.nickname || submission?.submitterName || '未知用户';
  return {
    submitterId: user?.id || '',
    submitterName: name,
    submitterAnonymous: false,
    submitterClickable: !!user,
  }
}

function toPublicProfileUser(user) {
  if (!user) return null
  return {
    id: user.id,
    nickname: user.nickname || '未知用户',
    role: user.role === 'admin' ? 'admin' : 'user',
    createdAt: user.createdAt || '',
  }
}

async function getUser(userId) {
  await wait(80);
  const user = readUsers().find((item) => item && item.id === userId);
  if (!user) throw new ApiError('NOT_FOUND', '投稿者不存在', 404)
  return toPublicProfileUser(user)
}

const BASE_ARTICLES = articlesData;

function getSourceDomain(url) {
  try {
    const hostname = new URL(url).hostname.toLowerCase();
    return hostname.replace(/^www\./, '')
  } catch (error) {
    return ''
  }
}

/* ---------------------- Approved submissions overlay ---------------------- */

function buildSubmissionArticles() {
  const submissions = readSubmissions();
  const users = readUsers();
  return submissions
    .filter((submission) => submission.status === 'approved')
    .map((submission) => {
      const nodeId = submission.finalNodeId || submission.expectedNodeId;
      const dateSource = submission.reviewedAt || submission.createdAt || '';
      const submitter = resolveSubmitter(submission, users);
      return {
        id: `submitted-${submission.id}`,
        title: submission.title,
        url: submission.url,
        date: dateSource ? String(dateSource).slice(0, 10) : '',
        extras: [],
        originalCategory: '投稿收录',
        nodeId,
        resourceType: normalizeResourceType$1(submission.resourceType),
        cover: typeof submission.cover === 'string' ? submission.cover : '',
        isSubmission: true,
        submissionId: submission.id,
        submitter: submitter.submitterName,
        ...submitter,
        createdAt: submission.createdAt || '',
        reviewedAt: submission.reviewedAt || '',
      }
    })
    .sort((a, b) => String(b.reviewedAt || b.createdAt).localeCompare(String(a.reviewedAt || a.createdAt)))
}

function getAllMergedArticles() {
  return [...buildSubmissionArticles(), ...BASE_ARTICLES]
}

/**
 * Counts contributed by approved submissions. They are added to the static
 * README counts so every surface (home cards, category headers, child chips,
 * search facets, taxonomy stats) stays consistent after a review.
 */
function getApprovedIncrements() {
  const increments = new Map();
  for (const submission of readSubmissions()) {
    if (submission.status !== 'approved') continue
    const leafId = submission.finalNodeId || submission.expectedNodeId;
    if (!leafId || !getNode(leafId)) continue
    for (const item of getNodePath(leafId)) {
      increments.set(item.id, (increments.get(item.id) || 0) + 1);
    }
  }
  return increments
}

function withIncrements(node, increments) {
  const children = (node.children || []).map((child) => withIncrements(child, increments));
  return {
    ...node,
    articleCount: (node.articleCount || 0) + (increments.get(node.id) || 0),
    children,
  }
}

function findInTree(nodes, id) {
  for (const node of nodes) {
    if (node.id === id) return node
    const found = findInTree(node.children || [], id);
    if (found) return found
  }
  return null
}

/** Dynamic copy of the taxonomy; static counts + approved submission counts. */
function getCountedTree() {
  const increments = getApprovedIncrements();
  return ROOTS.map((root) => withIncrements(root, increments))
}

function normalizeResourceType$1(value) {
  return value === 'video' ? 'video' : 'article'
}

function enrich(article) {
  const node = getNode(article.nodeId);
  const path = getNodePath(article.nodeId);
  return {
    ...article,
    isSubmission: !!article.isSubmission,
    rootId: node?.rootId || path[0]?.id || '',
    nodeName: node?.name || '',
    categoryPath: path.map((item) => item.name),
    categoryNodes: path,
    resourceType: normalizeResourceType$1(article.resourceType),
    cover: typeof article.cover === 'string' ? article.cover : '',
    source: getSourceDomain(article.url),
  }
}

function findArticleById(id) {
  return getAllMergedArticles().find((article) => article.id === id) || null
}

function parsePage(page, pageSize) {
  const size = Math.max(1, Math.min(100, Number(pageSize) || 20));
  return { size, requestedPage: Math.max(1, Number(page) || 1) }
}

function paginate(items, page, pageSize) {
  const { size, requestedPage } = parsePage(page, pageSize);
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / size));
  const current = Math.min(requestedPage, totalPages);
  return {
    items: items.slice((current - 1) * size, current * size),
    page: current,
    pageSize: size,
    total,
    totalPages,
  }
}

function sortByDate(items) {
  return [...items].sort((a, b) => {
    const da = a.date || '';
    const db = b.date || '';
    if (!da && !db) return 0
    if (!da) return 1
    if (!db) return -1
    return db.localeCompare(da)
  })
}

function filterBySubtree(items, node) {
  const allowed = new Set(getLeafIds(node));
  return items.filter((article) => allowed.has(article.nodeId))
}

function applySort(items, sort) {
  if (sort === 'latest') return sortByDate(items)
  return items
}

async function categoryTree() {
  await wait(60);
  return getCountedTree()
}

async function categoryInfo(slug) {
  await wait(60);
  const node = findInTree(getCountedTree(), slug);
  if (!node) return null
  return {
    node,
    path: getNodePath(slug),
    isLeaf: isLeaf(node),
    leafIds: getLeafIds(node),
  }
}

async function getArticles$1({ nodeId, page = 1, pageSize = 20, sort = 'default' } = {}) {
  await wait(140);
  const node = getNode(nodeId);
  if (!node) throw new ApiError('NOT_FOUND', '栏目不存在', 404)
  const filtered = applySort(filterBySubtree(getAllMergedArticles(), node), sort);
  const result = paginate(filtered, page, pageSize);
  return { ...result, items: result.items.map(enrich) }
}

async function getLatestArticles$1({ limit = 8 } = {}) {
  await wait(120);
  const all = getAllMergedArticles().map(enrich);
  return sortByDate(all).slice(0, Math.max(1, Number(limit) || 8))
}

/* ------------------------------- Topics --------------------------------- */

function getTopicDefinition(slug) {
  return TOPICS.find((topic) => topic.slug === slug) || null
}

function getTopicArticlesByCategory(topic) {
  const allowed = new Set(topic.originalCategories || []);
  if (!allowed.size) return []
  return getAllMergedArticles().filter((article) => allowed.has(article.originalCategory))
}

function toTopicSummary(topic) {
  const articleCount = getTopicArticlesByCategory(topic).length;
  return {
    id: topic.id,
    slug: topic.slug,
    name: topic.name,
    description: topic.description,
    icon: topic.icon,
    articleCount,
    empty: articleCount === 0,
  }
}

async function getTopics$1() {
  await wait(80);
  return TOPICS.map(toTopicSummary)
}

async function getTopicInfo$1(slug) {
  await wait(60);
  const topic = getTopicDefinition(slug);
  if (!topic) return null
  return toTopicSummary(topic)
}

async function getTopicArticles$1({ slug, page = 1, pageSize = 20 } = {}) {
  await wait(140);
  const topic = getTopicDefinition(slug);
  if (!topic) throw new ApiError('NOT_FOUND', '专题不存在', 404)
  const items = sortByDate(getTopicArticlesByCategory(topic)).map(enrich);
  return paginate(items, page, pageSize)
}

async function getSearchFacets$1() {
  await wait(80);
  const all = getAllMergedArticles();
  const yearCounts = new Map();
  const sourceCounts = new Map();
  for (const article of all) {
    const year = article.date ? article.date.slice(0, 4) : '';
    if (year) yearCounts.set(year, (yearCounts.get(year) || 0) + 1);
    const source = getSourceDomain(article.url);
    if (source) sourceCounts.set(source, (sourceCounts.get(source) || 0) + 1);
  }
  const years = [...yearCounts.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([value, count]) => ({ value, count }));
  const sources = [...sourceCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([value, count]) => ({ value, count }));
  return {
    years,
    sources,
    roots: getCountedTree().map((root) => ({ id: root.id, name: root.name, count: root.articleCount })),
  }
}

const SEARCH_MAX_GAP$1 = 2;

/**
 * Match a token against text with up to two skipped characters between
 * matched characters. Exact contiguous matches are preferred; for example,
 * "你的" matches "你是我的…" (two characters 是/我 between 你 and 的).
 */
function fuzzyMatch(haystack, token, maxGap = SEARCH_MAX_GAP$1) {
  const needle = String(token || '');
  if (!needle) return true
  if (haystack.includes(needle)) return true
  if (needle.length < 2) return false
  let from = 0;
  while (from < haystack.length) {
    const first = haystack.indexOf(needle[0], from);
    if (first === -1) return false
    let cursor = first + 1;
    let matched = true;
    for (let i = 1; i < needle.length; i += 1) {
      const next = haystack.indexOf(needle[i], cursor);
      if (next === -1 || next - cursor > maxGap) {
        matched = false;
        break
      }
      cursor = next + 1;
    }
    if (matched) return true
    from = first + 1;
  }
  return false
}

async function getUserProfile$1(userId) {
  await wait(120);
  const user = await getUser(userId);
  const resources = getAllMergedArticles()
    .filter(
      (article) =>
        article.isSubmission &&
        !article.submitterAnonymous &&
        article.submitterId === user.id,
    )
    .sort((a, b) =>
      String(b.reviewedAt || b.createdAt || '').localeCompare(
        String(a.reviewedAt || a.createdAt || ''),
      ),
    )
    .map(enrich);
  return { user, resources }
}

async function searchArticles$1({
  q = '',
  rootId = '',
  year = '',
  source = '',
  page = 1,
  pageSize = 20,
  sort = 'relevance',
} = {}) {
  await wait(180);
  const query = String(q || '').trim().toLowerCase();
  const tokens = query.split(/\s+/).filter(Boolean);
  const all = getAllMergedArticles();
  const filtered = all.filter((article) => {
    if (rootId) {
      const node = getNode(article.nodeId);
      if (!node || node.rootId !== rootId) return false
    }
    if (year && (!article.date || article.date.slice(0, 4) !== String(year))) return false
    if (source && getSourceDomain(article.url) !== String(source).toLowerCase()) return false
    if (tokens.length) {
      const categoryPath = getNodePath(article.nodeId)
        .map((item) => item.name)
        .join(' ');
      const haystack = `${article.title} ${categoryPath} ${article.submitterName || ''}`.toLowerCase();
      if (!tokens.every((token) => fuzzyMatch(haystack, token))) return false
    }
    return true
  });
  const sorted = sort === 'latest' ? sortByDate(filtered) : filtered;
  const result = paginate(sorted, page, pageSize);
  return {
    ...result,
    query: String(q || '').trim(),
    items: result.items.map(enrich),
  }
}

/* ----------------------- recent searches (local) ----------------------- */

const RECENT_KEY = 'phd.recentSearches.v1';
const RECENT_LIMIT = 8;

function getRecentSearches$1() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(RECENT_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : []
  } catch (error) {
    return []
  }
}

function addRecentSearch$1(keyword) {
  const value = String(keyword || '').trim();
  if (!value) return getRecentSearches$1()
  const list = [value, ...getRecentSearches$1().filter((item) => item !== value)].slice(0, RECENT_LIMIT);
  try {
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(list));
  } catch (error) {
    // ignore
  }
  return list
}

function clearRecentSearches$1() {
  try {
    window.localStorage.removeItem(RECENT_KEY);
  } catch (error) {
    // ignore
  }
  return []
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^1[3-9]\d{9}$/;
const CODE_RE = /^\d{6}$/;

function validateAccount(type, account) {
  const value = String(account || '').trim();
  if (!value) throw new ApiError('VALIDATION', type === 'phone' ? '请输入手机号' : '请输入邮箱')
  if (type === 'phone') {
    if (!PHONE_RE.test(value)) throw new ApiError('VALIDATION', '请输入正确的 11 位手机号')
    return value
  }
  if (!EMAIL_RE.test(value)) throw new ApiError('VALIDATION', '请输入正确的邮箱地址')
  return value.toLowerCase()
}

function validateCode(code) {
  const value = String(code || '').trim();
  if (!CODE_RE.test(value)) throw new ApiError('VALIDATION', '请输入 6 位数字验证码')
  return value
}

/** Mock "send verification code": validates the account and reports a 60s expiry. */
async function sendCode({ account, type = 'email' }) {
  await wait(220);
  validateAccount(type, account);
  return { ok: true, expiresIn: 60, mock: true }
}

async function login$1({ account, type = 'email', code }) {
  await wait(220);
  const normalized = validateAccount(type, account);
  validateCode(code);
  const user = findUserByAccount(normalized);
  if (!user) {
    throw new ApiError('ACCOUNT_NOT_FOUND', '该账号尚未注册，请先注册后再登录', 404)
  }
  setSessionUserId(user.id);
  return toPublicUser(user)
}

async function register$1({ nickname, account, type = 'email', code, agree }) {
  await wait(240);
  const name = String(nickname || '').trim();
  if (name.length < 2 || name.length > 20) {
    throw new ApiError('VALIDATION', '昵称长度需为 2–20 个字符')
  }
  const normalized = validateAccount(type, account);
  validateCode(code);
  if (!agree) throw new ApiError('VALIDATION', '请先阅读并同意用户协议')
  if (findUserByAccount(normalized)) {
    throw new ApiError('ACCOUNT_EXISTS', '该联系方式已注册，可直接登录')
  }
  const users = readUsers();
  const user = {
    id: uid('u'),
    nickname: name,
    email: type === 'email' ? normalized : '',
    phone: type === 'phone' ? normalized : '',
    role: 'user',
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  writeUsers(users);
  return toPublicUser(user)
}

async function logout$1() {
  await wait(60);
  clearSession();
  return { ok: true }
}

async function me() {
  return toPublicUser(getCurrentUser())
}

async function updateProfile$1({ nickname, email, phone }) {
  await wait(120);
  const current = requireUser();
  const users = readUsers();
  const target = users.find((item) => item.id === current.id);
  if (!target) throw new ApiError('UNAUTHORIZED', '登录状态已失效，请重新登录', 401)

  const nextNickname = nickname == null ? target.nickname : String(nickname).trim();
  if (nextNickname.length < 2 || nextNickname.length > 20) {
    throw new ApiError('VALIDATION', '昵称长度需为 2–20 个字符')
  }
  const nextEmail = email == null ? target.email || '' : String(email).trim().toLowerCase();
  const nextPhone = phone == null ? target.phone || '' : String(phone).trim();
  if (nextEmail && !EMAIL_RE.test(nextEmail)) {
    throw new ApiError('VALIDATION', '请输入正确的邮箱地址')
  }
  if (nextPhone && !PHONE_RE.test(nextPhone)) {
    throw new ApiError('VALIDATION', '请输入正确的 11 位手机号')
  }
  if (!nextEmail && !nextPhone) {
    throw new ApiError('VALIDATION', '邮箱和手机号至少保留一项，用于接收订阅通知')
  }
  const conflict = users.find(
    (item) =>
      item.id !== target.id &&
      ((nextEmail && item.email && item.email.toLowerCase() === nextEmail) ||
        (nextPhone && item.phone && item.phone === nextPhone)),
  );
  if (conflict) throw new ApiError('ACCOUNT_EXISTS', '该邮箱或手机号已被其他账号使用')

  target.nickname = nextNickname;
  target.email = nextEmail;
  target.phone = nextPhone;
  writeUsers(users);
  return toPublicUser(target)
}

function readFavorites(userId) {
  const list = readJson(userKey(STORAGE_KEYS.favoritesPrefix, userId), []);
  return Array.isArray(list) ? list.filter((item) => item && item.articleId) : []
}

function writeFavorites(userId, list) {
  writeJson(userKey(STORAGE_KEYS.favoritesPrefix, userId), list);
}

async function list() {
  await wait(100);
  const user = requireUser();
  return readFavorites(user.id)
    .slice()
    .sort((a, b) => String(b.addedAt).localeCompare(String(a.addedAt)))
    .map((entry) => {
      const article = findArticleById(entry.articleId);
      if (!article) return null
      const nodes = getNodePath(article.nodeId);
      const path = nodes.map((item) => item.name);
      return {
        articleId: article.id,
        addedAt: entry.addedAt,
        title: article.title,
        url: article.url,
        date: article.date,
        originalCategory: article.originalCategory,
        nodeId: article.nodeId,
        nodeName: getNode(article.nodeId)?.name || '',
        categoryPath: path,
        categoryNodes: nodes,
        categoryLabel: path.join(' / '),
        isSubmission: !!article.isSubmission,
        resourceType: normalizeResourceType$1(article.resourceType),
        cover: typeof article.cover === 'string' ? article.cover : '',
        submitterId: article.submitterId || '',
        submitterName: article.submitterName || '',
        submitterAnonymous: !!article.submitterAnonymous,
        submitterClickable: !!article.submitterClickable,
      }
    })
    .filter(Boolean)
}

async function ids() {
  await wait(60);
  const user = requireUser();
  return readFavorites(user.id).map((item) => item.articleId)
}

async function toggle(articleId) {
  await wait(140);
  const user = requireUser();
  const article = findArticleById(articleId);
  if (!article) throw new ApiError('NOT_FOUND', '文章不存在', 404)
  const favorites = readFavorites(user.id);
  const index = favorites.findIndex((item) => item.articleId === articleId);
  let favorited;
  if (index >= 0) {
    favorites.splice(index, 1);
    favorited = false;
  } else {
    favorites.push({ articleId, addedAt: new Date().toISOString() });
    favorited = true;
  }
  writeFavorites(user.id, favorites);
  return { favorited, articleId }
}

const SUBMISSION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  WITHDRAWN: 'withdrawn',
};

const ACTIVE_STATUSES = new Set([SUBMISSION_STATUS.PENDING, SUBMISSION_STATUS.APPROVED]);

const RESOURCE_TYPES = {
  ARTICLE: 'article',
  VIDEO: 'video',
};

const COVER_DATA_URL_RE = /^data:image\/(?:png|jpe?g|webp|gif);base64,/i;
const MAX_COVER_LENGTH = 2_000_000;

function normalizeResourceType(value) {
  return value === RESOURCE_TYPES.VIDEO ? RESOURCE_TYPES.VIDEO : RESOURCE_TYPES.ARTICLE
}

function normalizeUrl(value) {
  let url;
  try {
    url = new URL(String(value || '').trim());
  } catch (error) {
    throw new ApiError('VALIDATION', '请输入正确的 http/https 资源链接')
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new ApiError('VALIDATION', '资源链接仅支持 http:// 或 https://')
  }
  return url.toString()
}

function normalizeCover(value, resourceType) {
  const cover = typeof value === 'string' ? value.trim() : '';
  if (!cover) {
    if (resourceType === RESOURCE_TYPES.VIDEO) {
      throw new ApiError('VALIDATION', '视频投稿必须上传封面图片')
    }
    return ''
  }
  if (!COVER_DATA_URL_RE.test(cover)) {
    throw new ApiError('VALIDATION', '封面图片格式无效，请重新选择图片')
  }
  if (cover.length > MAX_COVER_LENGTH) {
    throw new ApiError('VALIDATION', '封面图片过大，请换一张更小的图片')
  }
  return cover
}

function decorate(submission, users) {
  const expectedPath = getNodePath(submission.expectedNodeId).map((item) => item.name);
  const finalPath = submission.finalNodeId
    ? getNodePath(submission.finalNodeId).map((item) => item.name)
    : [];
  const resourceType = normalizeResourceType(submission.resourceType);
  return {
    ...submission,
    resourceType,
    cover: typeof submission.cover === 'string' ? submission.cover : '',
    expectedPath,
    finalPath,
    expectedNodeName: getNode(submission.expectedNodeId)?.name || '',
    finalNodeName: getNode(submission.finalNodeId)?.name || '',
    ...resolveSubmitter(submission, users || readUsers()),
  }
}

function validateLeafNode(nodeId, fieldLabel = '期望投稿分类') {
  const node = getNode(nodeId);
  if (!node) throw new ApiError('VALIDATION', `请选择${fieldLabel}`)
  if (!isLeaf(node)) throw new ApiError('VALIDATION', `${fieldLabel}需选择到最末级栏目`)
  return node
}

async function create({ title, url, nodeId, source = '', reason = '', resourceType = 'article', cover = '', anonymous = false }) {
  await wait(150);
  const user = requireUser();
  const cleanTitle = String(title || '').trim();
  if (!cleanTitle) throw new ApiError('VALIDATION', '请填写资源标题')
  if (cleanTitle.length > 160) throw new ApiError('VALIDATION', '资源标题不能超过 160 个字符')
  if (resourceType !== RESOURCE_TYPES.ARTICLE && resourceType !== RESOURCE_TYPES.VIDEO) {
    throw new ApiError('VALIDATION', '请选择正确的资源类型')
  }
  const normalizedResourceType = normalizeResourceType(resourceType);
  const normalizedUrl = normalizeUrl(url);
  validateLeafNode(nodeId);
  const normalizedCover = normalizeCover(cover, normalizedResourceType);
  const cleanSource = String(source || '').trim();
  const cleanReason = String(reason || '').trim();
  if (cleanSource.length > 100) throw new ApiError('VALIDATION', '来源/作者不能超过 100 个字符')
  if (cleanReason.length > 200) throw new ApiError('VALIDATION', '推荐理由不能超过 200 字')

  const submissions = readSubmissions();
  const duplicate = submissions.find(
    (item) => ACTIVE_STATUSES.has(item.status) && String(item.url).trim() === normalizedUrl,
  );
  if (duplicate) {
    const statusText = duplicate.status === 'approved' ? '已通过审核' : '正在审核中';
    throw new ApiError('DUPLICATE_SUBMISSION', `该链接已投稿（${statusText}），请勿重复提交`, 409)
  }

  const isAnonymous = !!anonymous && user.role !== 'admin';
  const now = new Date().toISOString();
  const record = {
    id: uid('sub'),
    userId: user.id,
    submitterName: isAnonymous ? '匿名' : user.nickname,
    anonymous: isAnonymous,
    title: cleanTitle,
    url: normalizedUrl,
    source: cleanSource,
    reason: cleanReason,
    expectedNodeId: nodeId,
    finalNodeId: '',
    resourceType: normalizedResourceType,
    cover: normalizedCover,
    status: SUBMISSION_STATUS.PENDING,
    rejectReason: '',
    createdAt: now,
    updatedAt: now,
    reviewedAt: '',
    reviewerId: '',
  };
  submissions.push(record);
  writeSubmissions(submissions);
  return decorate(record, readUsers())
}

async function listMine() {
  await wait(100);
  const user = requireUser();
  const users = readUsers();
  return readSubmissions()
    .filter((item) => item.userId === user.id)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .map((item) => decorate(item, users))
}

async function listAll({ status = '' } = {}) {
  await wait(120);
  requireAdmin();
  const users = readUsers();
  return readSubmissions()
    .filter((item) => !status || item.status === status)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .map((item) => decorate(item, users))
}

async function withdraw(id) {
  await wait(100);
  const user = requireUser();
  const submissions = readSubmissions();
  const target = submissions.find((item) => item.id === id);
  if (!target) throw new ApiError('NOT_FOUND', '投稿记录不存在', 404)
  if (target.userId !== user.id) throw new ApiError('FORBIDDEN', '只能撤回自己的投稿', 403)
  if (target.status !== SUBMISSION_STATUS.PENDING) {
    throw new ApiError('INVALID_STATE', '只有待审核的投稿可以撤回')
  }
  target.status = SUBMISSION_STATUS.WITHDRAWN;
  target.updatedAt = new Date().toISOString();
  writeSubmissions(submissions);
  return decorate(target, readUsers())
}

function applyReview(submissions, submission, { action, nodeId, reason, reviewerId }) {
  if (submission.status !== SUBMISSION_STATUS.PENDING) {
    throw new ApiError('INVALID_STATE', '该投稿已处理，不能重复审核')
  }
  const now = new Date().toISOString();
  if (action === 'approve') {
    const finalNodeId = nodeId || submission.expectedNodeId;
    validateLeafNode(finalNodeId, '最终分类');
    submission.finalNodeId = finalNodeId;
    submission.status = SUBMISSION_STATUS.APPROVED;
    submission.rejectReason = '';
  } else if (action === 'reject') {
    const cleanReason = String(reason || '').trim();
    if (!cleanReason) throw new ApiError('VALIDATION', '驳回时必须填写原因')
    if (cleanReason.length > 200) throw new ApiError('VALIDATION', '驳回原因不能超过 200 字')
    submission.status = SUBMISSION_STATUS.REJECTED;
    submission.rejectReason = cleanReason;
  } else {
    throw new ApiError('VALIDATION', '未知的审核操作')
  }
  submission.reviewedAt = now;
  submission.updatedAt = now;
  submission.reviewerId = reviewerId;
  return submission
}

async function review({ id, action, nodeId = '', reason = '' }) {
  await wait(160);
  const admin = requireAdmin();
  const submissions = readSubmissions();
  const target = submissions.find((item) => item.id === id);
  if (!target) throw new ApiError('NOT_FOUND', '投稿记录不存在', 404)
  applyReview(submissions, target, { action, nodeId, reason, reviewerId: admin.id });
  writeSubmissions(submissions);
  return decorate(target, readUsers())
}

async function reviewBatch({ ids, action, nodeId = '', reason = '' }) {
  await wait(220);
  const admin = requireAdmin();
  if (!Array.isArray(ids) || !ids.length) throw new ApiError('VALIDATION', '请选择要审核的投稿')
  const submissions = readSubmissions();
  const reviewed = [];
  const failed = [];
  for (const id of ids) {
    const target = submissions.find((item) => item.id === id);
    try {
      if (!target) throw new ApiError('NOT_FOUND', '投稿记录不存在', 404)
      applyReview(submissions, target, { action, nodeId, reason, reviewerId: admin.id });
      reviewed.push(target.id);
    } catch (error) {
      failed.push({ id, message: error.message || '审核失败' });
    }
  }
  writeSubmissions(submissions);
  return { reviewed, failed }
}

const CHANNELS = new Set(['email', 'phone']);

function defaultRecord() {
  return { leafIds: [], channel: 'email', updatedAt: '' }
}

function readSubscriptionRecord(userId) {
  const record = readJson(userKey(STORAGE_KEYS.subscriptionsPrefix, userId), null);
  if (!record || typeof record !== 'object') return defaultRecord()
  return {
    leafIds: Array.isArray(record.leafIds) ? [...new Set(record.leafIds)] : [],
    channel: CHANNELS.has(record.channel) ? record.channel : 'email',
    updatedAt: record.updatedAt || '',
  }
}

function contactFor(user, channel) {
  return channel === 'phone' ? user.phone || '' : user.email || ''
}

function present(user, record) {
  const leafIds = record.leafIds.filter((id) => {
    const node = getNode(id);
    return node && (!node.children || node.children.length === 0)
  });
  return {
    authenticated: !!user,
    leafIds,
    channel: record.channel,
    email: user?.email || '',
    phone: user?.phone || '',
    contact: user ? contactFor(user, record.channel) : '',
    updatedAt: record.updatedAt || '',
  }
}

/** Unauthenticated callers receive an empty, read-only snapshot instead of an error. */
async function get() {
  await wait(90);
  const user = getCurrentUser();
  if (!user) return present(null, defaultRecord())
  return present(user, readSubscriptionRecord(user.id))
}

async function save({ leafIds = [], channel = 'email' }) {
  await wait(160);
  const user = requireUser();
  if (!CHANNELS.has(channel)) throw new ApiError('VALIDATION', '请选择通知方式：邮箱或手机号')
  const uniqueIds = [...new Set(Array.isArray(leafIds) ? leafIds : [])];
  for (const id of uniqueIds) {
    const node = getNode(id);
    if (!node) throw new ApiError('VALIDATION', '订阅列表包含未知栏目')
    if (node.children && node.children.length > 0) {
      throw new ApiError('VALIDATION', '订阅单位必须是末级栏目')
    }
  }
  const contact = contactFor(user, channel);
  if (!contact) {
    throw new ApiError(
      'NO_CONTACT',
      channel === 'phone'
        ? '当前账号未绑定手机号，请先在个人资料中补充手机号'
        : '当前账号未绑定邮箱，请先在个人资料中补充邮箱',
    )
  }
  const record = { leafIds: uniqueIds, channel, updatedAt: new Date().toISOString() };
  writeJson(userKey(STORAGE_KEYS.subscriptionsPrefix, user.id), record);
  return present(user, record)
}

/**
 * Frontend data-access boundary.
 *
 * Every page/component talks to these functions (all async) instead of importing
 * JSON directly. Replace the mock implementations with HTTP calls to Spring Boot
 * while keeping the same shapes — see README for the contract.
 */

const getTaxonomy = () => taxonomy();
const getCategoryTree = () => categoryTree();
const getCategoryInfo = (slug) => categoryInfo(slug);
const getArticles = (params) => getArticles$1(params);
const getLatestArticles = (params) => getLatestArticles$1(params);
const getTopics = () => getTopics$1();
const getTopicInfo = (slug) => getTopicInfo$1(slug);
const getTopicArticles = (params) => getTopicArticles$1(params);
const getUserProfile = (userId) => getUserProfile$1(userId);
const getSearchFacets = () => getSearchFacets$1();
const searchArticles = (params) => searchArticles$1(params);
const getRecentSearches = () => getRecentSearches$1();
const addRecentSearch = (keyword) => addRecentSearch$1(keyword);
const clearRecentSearches = () => clearRecentSearches$1();

const auth = {
  sendCode: sendCode,
  login: login$1,
  register: register$1,
  logout: logout$1,
  me: me,
};

const profile = {
  update: updateProfile$1,
};

const favorites = {
  list: list,
  ids: ids,
  toggle: toggle,
};

const submissions = {
  create: create,
  listMine: listMine,
  listAll: listAll,
  review: review,
  reviewBatch: reviewBatch,
  withdraw: withdraw,
  STATUS: SUBMISSION_STATUS,
};

const subscriptions = {
  get: get,
  save: save,
};

const dev = {
  resetMockData,
};

const search = {
  searchArticles,
  getFacets: getSearchFacets,
  recent: getRecentSearches,
  addRecent: addRecentSearch,
  clearRecent: clearRecentSearches,
};

/** Single object for callers that prefer `api.getArticles(...)` style. */
const api = {
  getTaxonomy,
  getCategoryTree,
  getCategoryInfo,
  getArticles,
  getLatestArticles,
  getTopics,
  getTopicInfo,
  getTopicArticles,
  getUserProfile,
  getSearchFacets,
  searchArticles,
  getRecentSearches,
  addRecentSearch,
  clearRecentSearches,
  auth,
  profile,
  favorites,
  submissions,
  subscriptions,
  search,
  dev,
};

const favoriteIds = tk(new Set());
const favoriteEntries = tk([]);
const favoritesLoading = tk(false);
const favoritesError = tk('');
let hasLoaded = false;

function clearFavorites() {
  favoriteIds.value = new Set();
  favoriteEntries.value = [];
  favoritesError.value = '';
  hasLoaded = false;
}

async function refreshFavorites({ silent = false } = {}) {
  if (!silent) favoritesLoading.value = true;
  favoritesError.value = '';
  try {
    const entries = await api.favorites.list();
    favoriteEntries.value = entries;
    favoriteIds.value = new Set(entries.map((item) => item.articleId));
    hasLoaded = true;
  } catch (error) {
    if (error?.code === 'UNAUTHORIZED') {
      clearFavorites();
    } else {
      favoritesError.value = error?.message || '加载收藏失败';
    }
  } finally {
    if (!silent) favoritesLoading.value = false;
  }
}

async function toggleFavorite(articleId) {
  const result = await api.favorites.toggle(articleId);
  const next = new Set(favoriteIds.value);
  if (result.favorited) next.add(articleId);
  else next.delete(articleId);
  favoriteIds.value = next;
  // Refresh details in the background so "我的收藏" stays in sync.
  refreshFavorites({ silent: true });
  return result
}

function useFavorites() {
  const favoriteCount = iK(() => favoriteIds.value.size);
  return {
    favoriteIds,
    favoriteEntries,
    favoritesLoading,
    favoritesError,
    favoriteCount,
    hasLoaded,
    clearFavorites,
    refreshFavorites,
    toggleFavorite,
    isFavorite: (articleId) => favoriteIds.value.has(articleId),
  }
}

const visible = tk(false);
const options = tk({ redirect: '', onSuccess: null, message: '', initialTab: 'login' });

function openAuthModal(opts = {}) {
  options.value = {
    redirect: opts.redirect || '',
    onSuccess: typeof opts.onSuccess === 'function' ? opts.onSuccess : null,
    message: opts.message || '',
    initialTab: opts.initialTab === 'register' ? 'register' : 'login',
  };
  visible.value = true;
}

function closeAuthModal() {
  visible.value = false;
}

function resetAuthModal() {
  visible.value = false;
  options.value = { redirect: '', onSuccess: null, message: '', initialTab: 'login' };
}

function useAuthModal() {
  return { visible, options, openAuthModal, closeAuthModal, resetAuthModal }
}

const currentUser = tk(null);
const initialized = tk(false);
let initPromise = null;

async function initAuth() {
  if (!initPromise) {
    initPromise = (async () => {
      try {
        currentUser.value = await api.auth.me();
      } catch (error) {
        currentUser.value = null;
      }
      initialized.value = true;
      if (currentUser.value) {
        await refreshFavorites();
      }
    })();
  }
  return initPromise
}

async function login(payload) {
  const user = await api.auth.login(payload);
  currentUser.value = user;
  initialized.value = true;
  await refreshFavorites();
  return user
}

async function register(payload) {
  return api.auth.register(payload)
}

async function logout() {
  await api.auth.logout();
  currentUser.value = null;
  clearFavorites();
}

async function updateProfile(payload) {
  const user = await api.profile.update(payload);
  currentUser.value = user;
  return user
}

function setCurrentUser(user) {
  currentUser.value = user || null;
}

function useAuth() {
  const isLoggedIn = iK(() => !!currentUser.value);
  const isAdmin = iK(() => currentUser.value?.role === 'admin');
  return {
    currentUser,
    initialized,
    isLoggedIn,
    isAdmin,
    initAuth,
    login,
    register,
    logout,
    updateProfile,
    setCurrentUser,
  }
}

function useAuthGate() {
  const auth = useAuth();
  function ensureAuth(action, options = {}) {
    if (auth.isLoggedIn.value) return action()
    openAuthModal({ ...options, onSuccess: action });
    return undefined
  }
  return { ensureAuth }
}

const toasts = tk([]);
let seq = 0;

function remove(id) {
  const index = toasts.value.findIndex((item) => item.id === id);
  if (index >= 0) toasts.value.splice(index, 1);
}

function show(message, type = 'info', duration = 2800) {
  const id = ++seq;
  toasts.value.push({ id, message, type });
  if (duration > 0) {
    window.setTimeout(() => remove(id), duration);
  }
  return id
}

function useToast() {
  return {
    toasts,
    remove,
    toast: show,
    info: (message, duration) => show(message, 'info', duration),
    success: (message, duration) => show(message, 'success', duration),
    error: (message, duration) => show(message, 'error', duration || 3600),
  }
}

let lockCount = 0;

function lockBody() {
  if (typeof document === 'undefined') return
  lockCount += 1;
  document.body.classList.add('is-locked');
}

function unlockBody() {
  if (typeof document === 'undefined') return
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) document.body.classList.remove('is-locked');
}

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1$q = {
  key: 0,
  class: "modal-root"
};
const _hoisted_2$p = ["aria-label"];
const _hoisted_3$l = {
  key: 0,
  class: "modal-head"
};
const _hoisted_4$k = { class: "modal-title" };
const _hoisted_5$i = { class: "modal-body" };
const _hoisted_6$h = {
  key: 1,
  class: "modal-foot"
};


const _sfc_main$s = {
  __name: 'BaseModal',
  props: {
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  size: { type: String, default: 'md' },
  closeOnOverlay: { type: Boolean, default: true },
  hideClose: { type: Boolean, default: false },
  hideHeader: { type: Boolean, default: false },
},
  emits: ['update:modelValue', 'close'],
  setup(__props, { emit: __emit }) {

const props = __props;
const emit = __emit;

const panelRef = tk(null);
let locked = false;

function close() {
  emit('update:modelValue', false);
  emit('close');
}

function onOverlayClick() {
  if (props.closeOnOverlay) close();
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    event.stopPropagation();
    close();
    return
  }
  if (event.key !== 'Tab' || !panelRef.value) return
  const focusable = [
    ...panelRef.value.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ].filter((el) => el.offsetParent !== null || el === document.activeElement);
  if (!focusable.length) {
    event.preventDefault();
    panelRef.value.focus();
    return
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.value)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

nS(
  () => props.modelValue,
  async (open) => {
    if (open && !locked) {
      locked = true;
      lockBody();
      document.addEventListener('keydown', onKeydown);
      await t3();
      panelRef.value?.focus();
    } else if (!open && locked) {
      locked = false;
      unlockBody();
      document.removeEventListener('keydown', onKeydown);
    }
  },
  { immediate: true },
);

lT(() => {
  if (locked) {
    locked = false;
    unlockBody();
    document.removeEventListener('keydown', onKeydown);
  }
});

return (_ctx, _cache) => {
  return (ie$1(), is(nP, { to: "body" }, [
    ig(oi, { name: "modal" }, {
      default: nc(() => [
        (__props.modelValue)
          ? (ie$1(), io("div", _hoisted_1$q, [
              ih("div", {
                class: "modal-overlay",
                onClick: onOverlayClick
              }),
              ih("div", {
                ref_key: "panelRef",
                ref: panelRef,
                class: Y$1(["modal-panel", [`modal-${__props.size}`, { 'no-header': __props.hideHeader }]]),
                role: "dialog",
                "aria-modal": "true",
                "aria-label": __props.title || '弹窗',
                tabindex: "-1"
              }, [
                (!__props.hideHeader)
                  ? (ie$1(), io("header", _hoisted_3$l, [
                      ih("h2", _hoisted_4$k, eu(__props.title), 1),
                      (!__props.hideClose)
                        ? (ie$1(), io("button", {
                            key: 0,
                            type: "button",
                            class: "modal-close",
                            "aria-label": "关闭弹窗",
                            onClick: close
                          }, [...(_cache[0] || (_cache[0] = [
                            ih("svg", {
                              viewBox: "0 0 24 24",
                              width: "18",
                              height: "18",
                              fill: "none",
                              stroke: "currentColor",
                              "stroke-width": "2",
                              "stroke-linecap": "round"
                            }, [
                              ih("path", { d: "M6 6l12 12M18 6L6 18" })
                            ], -1)
                          ]))]))
                        : ib("", true)
                    ]))
                  : ib("", true),
                ih("div", _hoisted_5$i, [
                  lB(_ctx.$slots, "default", {}, undefined, true)
                ]),
                (_ctx.$slots.footer)
                  ? (ie$1(), io("footer", _hoisted_6$h, [
                      lB(_ctx.$slots, "footer", {}, undefined, true)
                    ]))
                  : ib("", true)
              ], 10, _hoisted_2$p)
            ]))
          : ib("", true)
      ]),
      _: 3
    })
  ]))
}
}

};
const BaseModal = /*#__PURE__*/_export_sfc(_sfc_main$s, [['__scopeId',"data-v-f858c761"]]);

const _hoisted_1$p = { class: "confirm-message" };
const _hoisted_2$o = ["disabled"];
const _hoisted_3$k = ["disabled"];


const _sfc_main$r = {
  __name: 'ConfirmDialog',
  props: {
  open: { type: Boolean, default: false },
  title: { type: String, default: '请确认' },
  message: { type: String, default: '' },
  confirmText: { type: String, default: '确认' },
  cancelText: { type: String, default: '取消' },
  tone: { type: String, default: 'primary' },
  loading: { type: Boolean, default: false },
},
  emits: ['update:open', 'confirm', 'cancel'],
  setup(__props, { emit: __emit }) {

const props = __props;
const emit = __emit;

function cancel() {
  if (props.loading) return
  emit('update:open', false);
  emit('cancel');
}

return (_ctx, _cache) => {
  return (ie$1(), is(BaseModal, {
    "model-value": __props.open,
    title: __props.title,
    size: "sm",
    "close-on-overlay": !__props.loading,
    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => (emit('update:open', $event)))
  }, {
    footer: nc(() => [
      ih("button", {
        type: "button",
        class: "btn btn-ghost",
        disabled: __props.loading,
        onClick: cancel
      }, eu(__props.cancelText), 9, _hoisted_2$o),
      ih("button", {
        type: "button",
        class: Y$1(["btn", __props.tone === 'danger' ? 'btn-danger-solid' : 'btn-primary']),
        disabled: __props.loading,
        onClick: _cache[0] || (_cache[0] = $event => (emit('confirm')))
      }, eu(__props.loading ? '处理中…' : __props.confirmText), 11, _hoisted_3$k)
    ]),
    default: nc(() => [
      ih("p", _hoisted_1$p, eu(__props.message), 1)
    ]),
    _: 1
  }, 8, ["model-value", "title", "close-on-overlay"]))
}
}

};
const ConfirmDialog = /*#__PURE__*/_export_sfc(_sfc_main$r, [['__scopeId',"data-v-a08bfaf7"]]);

const _hoisted_1$o = {
  key: 0,
  class: "drawer-root",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "站点导航"
};
const _hoisted_2$n = { class: "drawer-panel" };
const _hoisted_3$j = { class: "drawer-head" };
const _hoisted_4$j = { class: "drawer-scroll" };
const _hoisted_5$h = {
  class: "drawer-nav",
  "aria-label": "栏目手风琴导航"
};
const _hoisted_6$g = { class: "drawer-row drawer-root-row" };
const _hoisted_7$d = {
  class: "drawer-root-icon",
  "aria-hidden": "true"
};
const _hoisted_8$c = { class: "drawer-root-name" };
const _hoisted_9$c = { class: "drawer-count" };
const _hoisted_10$c = ["aria-expanded", "aria-label", "onClick"];
const _hoisted_11$c = {
  key: 0,
  class: "drawer-children"
};
const _hoisted_12$c = { class: "drawer-row drawer-small-row" };
const _hoisted_13$b = { class: "drawer-count" };
const _hoisted_14$b = ["aria-expanded", "aria-label", "onClick"];
const _hoisted_15$b = {
  key: 0,
  class: "drawer-thirds"
};
const _hoisted_16$b = { class: "drawer-count" };
const _hoisted_17$a = { class: "drawer-account" };
const _hoisted_18$9 = { class: "drawer-account-user" };
const _hoisted_19$9 = { class: "drawer-avatar" };
const _hoisted_20$9 = { class: "drawer-account-text" };
const _hoisted_21$9 = { class: "drawer-account-actions" };


const _sfc_main$q = {
  __name: 'HeaderDrawer',
  props: {
  open: { type: Boolean, default: false },
  roots: { type: Array, default: () => [] },
},
  emits: ['close'],
  setup(__props, { emit: __emit }) {

const props = __props;
const emit = __emit;

const route = Dt();
const { currentUser, isLoggedIn, logout } = useAuth();
const { openAuthModal } = useAuthModal();

const openRootId = tk('');
const openSmallId = tk('');
let locked = false;

function toggleRoot(root) {
  if (openRootId.value === root.id) {
    openRootId.value = '';
    openSmallId.value = '';
  } else {
    openRootId.value = root.id;
    openSmallId.value = '';
  }
}

function toggleSmall(small) {
  openSmallId.value = openSmallId.value === small.id ? '' : small.id;
}

function handleNavigate() {
  emit('close');
}

function handleLogin() {
  emit('close');
  openAuthModal({ redirect: route.fullPath === '/login' ? '/' : route.fullPath });
}

function handleRegister() {
  emit('close');
  openAuthModal({ redirect: route.fullPath === '/login' ? '/' : route.fullPath, initialTab: 'register' });
}

function onKeydown(event) {
  if (event.key === 'Escape') emit('close');
}

nS(
  () => props.open,
  (open) => {
    if (open && !locked) {
      locked = true;
      lockBody();
      document.addEventListener('keydown', onKeydown);
    } else if (!open && locked) {
      locked = false;
      unlockBody();
      document.removeEventListener('keydown', onKeydown);
    }
  },
  { immediate: true },
);

lT(() => {
  if (locked) {
    locked = false;
    unlockBody();
    document.removeEventListener('keydown', onKeydown);
  }
});

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (ie$1(), is(nP, { to: "body" }, [
    ig(oi, { name: "drawer" }, {
      default: nc(() => [
        (__props.open)
          ? (ie$1(), io("div", _hoisted_1$o, [
              ih("div", {
                class: "drawer-overlay",
                onClick: _cache[0] || (_cache[0] = $event => (emit('close')))
              }),
              ih("aside", _hoisted_2$n, [
                ih("div", _hoisted_3$j, [
                  ig(_component_router_link, {
                    to: "/",
                    class: "drawer-brand",
                    onClick: handleNavigate
                  }, {
                    default: nc(() => [...(_cache[3] || (_cache[3] = [
                      ih("span", { class: "drawer-brand-mark" }, "PhD", -1),
                      ih("span", { class: "drawer-brand-name" }, "博士修行", -1)
                    ]))]),
                    _: 1
                  }),
                  ih("button", {
                    type: "button",
                    class: "drawer-close",
                    "aria-label": "关闭导航",
                    onClick: _cache[1] || (_cache[1] = $event => (emit('close')))
                  }, [...(_cache[4] || (_cache[4] = [
                    ih("svg", {
                      viewBox: "0 0 24 24",
                      width: "20",
                      height: "20",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2",
                      "stroke-linecap": "round"
                    }, [
                      ih("path", { d: "M6 6l12 12M18 6L6 18" })
                    ], -1)
                  ]))])
                ]),
                ih("div", _hoisted_4$j, [
                  ig(_component_router_link, {
                    to: "/search",
                    class: "drawer-quick-link",
                    onClick: handleNavigate
                  }, {
                    default: nc(() => [...(_cache[5] || (_cache[5] = [
                      ih("svg", {
                        viewBox: "0 0 24 24",
                        width: "17",
                        height: "17",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2",
                        "stroke-linecap": "round"
                      }, [
                        ih("circle", {
                          cx: "11",
                          cy: "11",
                          r: "7"
                        }),
                        ih("path", { d: "M20 20l-3.2-3.2" })
                      ], -1),
                      i_(" 搜索文章 ", -1)
                    ]))]),
                    _: 1
                  }),
                  ig(_component_router_link, {
                    to: "/submit",
                    class: "drawer-quick-link",
                    onClick: handleNavigate
                  }, {
                    default: nc(() => [...(_cache[6] || (_cache[6] = [
                      ih("svg", {
                        viewBox: "0 0 24 24",
                        width: "17",
                        height: "17",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2",
                        "stroke-linecap": "round",
                        "stroke-linejoin": "round"
                      }, [
                        ih("path", { d: "M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z" })
                      ], -1),
                      i_(" 投稿推荐 ", -1)
                    ]))]),
                    _: 1
                  }),
                  ih("nav", _hoisted_5$h, [
                    (ie$1(true), io(r8, null, lD(__props.roots, (root) => {
                      return (ie$1(), io("div", {
                        key: root.id,
                        class: "drawer-section"
                      }, [
                        ih("div", _hoisted_6$g, [
                          ig(_component_router_link, {
                            to: `/category/${root.slug}`,
                            class: "drawer-node-link drawer-root-link",
                            onClick: handleNavigate
                          }, {
                            default: nc(() => [
                              ih("span", _hoisted_7$d, eu(root.icon), 1),
                              ih("span", _hoisted_8$c, eu(root.name), 1),
                              ih("span", _hoisted_9$c, eu(root.articleCount), 1)
                            ]),
                            _: 2
                          }, 1032, ["to"]),
                          ih("button", {
                            type: "button",
                            class: "drawer-toggle",
                            "aria-expanded": openRootId.value === root.id,
                            "aria-label": `展开 ${root.name} 子栏目`,
                            onClick: $event => (toggleRoot(root))
                          }, [
                            (ie$1(), io("svg", {
                              viewBox: "0 0 24 24",
                              width: "16",
                              height: "16",
                              fill: "none",
                              stroke: "currentColor",
                              "stroke-width": "2",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              class: Y$1({ rotated: openRootId.value === root.id })
                            }, [...(_cache[7] || (_cache[7] = [
                              ih("path", { d: "M6 9l6 6 6-6" }, null, -1)
                            ]))], 2))
                          ], 8, _hoisted_10$c)
                        ]),
                        (openRootId.value === root.id)
                          ? (ie$1(), io("div", _hoisted_11$c, [
                              (ie$1(true), io(r8, null, lD(root.children, (small) => {
                                return (ie$1(), io("div", {
                                  key: small.id,
                                  class: "drawer-small-block"
                                }, [
                                  ih("div", _hoisted_12$c, [
                                    ig(_component_router_link, {
                                      to: `/category/${small.slug}`,
                                      class: "drawer-node-link drawer-small-link",
                                      onClick: handleNavigate
                                    }, {
                                      default: nc(() => [
                                        ih("span", null, eu(small.name), 1),
                                        ih("span", _hoisted_13$b, eu(small.articleCount), 1)
                                      ]),
                                      _: 2
                                    }, 1032, ["to"]),
                                    (small.children.length)
                                      ? (ie$1(), io("button", {
                                          key: 0,
                                          type: "button",
                                          class: "drawer-toggle",
                                          "aria-expanded": openSmallId.value === small.id,
                                          "aria-label": `展开 ${small.name} 第三级栏目`,
                                          onClick: $event => (toggleSmall(small))
                                        }, [
                                          (ie$1(), io("svg", {
                                            viewBox: "0 0 24 24",
                                            width: "15",
                                            height: "15",
                                            fill: "none",
                                            stroke: "currentColor",
                                            "stroke-width": "2",
                                            "stroke-linecap": "round",
                                            "stroke-linejoin": "round",
                                            class: Y$1({ rotated: openSmallId.value === small.id })
                                          }, [...(_cache[8] || (_cache[8] = [
                                            ih("path", { d: "M6 9l6 6 6-6" }, null, -1)
                                          ]))], 2))
                                        ], 8, _hoisted_14$b))
                                      : ib("", true)
                                  ]),
                                  (small.children.length && openSmallId.value === small.id)
                                    ? (ie$1(), io("div", _hoisted_15$b, [
                                        (ie$1(true), io(r8, null, lD(small.children, (third) => {
                                          return (ie$1(), is(_component_router_link, {
                                            key: third.id,
                                            to: `/category/${third.slug}`,
                                            class: "drawer-node-link drawer-third-link",
                                            onClick: handleNavigate
                                          }, {
                                            default: nc(() => [
                                              _cache[9] || (_cache[9] = ih("span", { class: "drawer-third-dot" }, null, -1)),
                                              ih("span", null, eu(third.name), 1),
                                              ih("span", _hoisted_16$b, eu(third.articleCount), 1)
                                            ]),
                                            _: 2
                                          }, 1032, ["to"]))
                                        }), 128))
                                      ]))
                                    : ib("", true)
                                ]))
                              }), 128))
                            ]))
                          : ib("", true)
                      ]))
                    }), 128))
                  ])
                ]),
                ih("div", _hoisted_17$a, [
                  (tO(isLoggedIn))
                    ? (ie$1(), io(r8, { key: 0 }, [
                        ih("div", _hoisted_18$9, [
                          ih("span", _hoisted_19$9, eu(tO(currentUser).nickname.slice(0, 1)), 1),
                          ih("div", _hoisted_20$9, [
                            ih("strong", null, eu(tO(currentUser).nickname), 1),
                            ih("span", null, eu(tO(currentUser).role === 'admin' ? '管理员' : tO(currentUser).email || tO(currentUser).phone), 1)
                          ])
                        ]),
                        ih("div", _hoisted_21$9, [
                          ig(_component_router_link, {
                            to: "/me",
                            class: "btn btn-sm",
                            onClick: handleNavigate
                          }, {
                            default: nc(() => [...(_cache[10] || (_cache[10] = [
                              i_("个人主页", -1)
                            ]))]),
                            _: 1
                          }),
                          (tO(currentUser).role === 'admin')
                            ? (ie$1(), is(_component_router_link, {
                                key: 0,
                                to: "/admin/submissions",
                                class: "btn btn-sm",
                                onClick: handleNavigate
                              }, {
                                default: nc(() => [...(_cache[11] || (_cache[11] = [
                                  i_("后台管理", -1)
                                ]))]),
                                _: 1
                              }))
                            : ib("", true),
                          ih("button", {
                            type: "button",
                            class: "btn btn-sm btn-ghost",
                            onClick: _cache[2] || (_cache[2] = $event => {handleNavigate(); tO(logout)();})
                          }, "退出登录")
                        ])
                      ], 64))
                    : (ie$1(), io(r8, { key: 1 }, [
                        _cache[12] || (_cache[12] = ih("div", { class: "drawer-auth-title" }, "登录后可收藏、投稿与订阅栏目", -1)),
                        ih("div", { class: "drawer-account-actions" }, [
                          ih("button", {
                            type: "button",
                            class: "btn btn-primary btn-block",
                            onClick: handleLogin
                          }, "登录"),
                          ih("button", {
                            type: "button",
                            class: "btn btn-block",
                            onClick: handleRegister
                          }, "注册")
                        ])
                      ], 64))
                ])
              ])
            ]))
          : ib("", true)
      ]),
      _: 1
    })
  ]))
}
}

};
const HeaderDrawer = /*#__PURE__*/_export_sfc(_sfc_main$q, [['__scopeId',"data-v-183aef8f"]]);

const _hoisted_1$n = { class: "site-header" };
const _hoisted_2$m = { class: "header-top" };
const _hoisted_3$i = { class: "container header-top-inner" };
const _hoisted_4$i = { class: "header-actions" };
const _hoisted_5$g = ["aria-expanded"];
const _hoisted_6$f = {
  class: "user-avatar",
  "aria-hidden": "true"
};
const _hoisted_7$c = { class: "user-nickname" };
const _hoisted_8$b = {
  key: 0,
  class: "user-dropdown",
  role: "menu"
};
const _hoisted_9$b = { class: "user-dropdown-head" };
const _hoisted_10$b = {
  class: "user-avatar user-avatar-lg",
  "aria-hidden": "true"
};
const _hoisted_11$b = { class: "user-dropdown-id" };
const _hoisted_12$b = {
  key: 0,
  class: "badge badge-primary"
};
const _hoisted_13$a = {
  key: 2,
  class: "header-auth desktop-auth"
};
const _hoisted_14$a = ["aria-expanded"];
const _hoisted_15$a = { class: "header-nav-row" };
const _hoisted_16$a = {
  class: "root-nav",
  "aria-label": "栏目导航"
};
const _hoisted_17$9 = {
  key: 0,
  class: "root-active-bar",
  "aria-hidden": "true"
};
const _hoisted_18$8 = {
  key: 0,
  class: "nav-loading"
};
const _hoisted_19$8 = ["aria-label"];
const _hoisted_20$8 = { class: "mega-left" };
const _hoisted_21$8 = { class: "mega-root-head" };
const _hoisted_22$8 = {
  class: "mega-root-icon",
  "aria-hidden": "true"
};
const _hoisted_23$8 = { class: "mega-root-info" };
const _hoisted_24$8 = { class: "mega-smalls" };
const _hoisted_25$8 = { class: "mega-small-name" };
const _hoisted_26$8 = { class: "mega-count" };
const _hoisted_27$7 = {
  key: 0,
  class: "mega-chevron",
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "aria-hidden": "true"
};
const _hoisted_28$7 = {
  key: 0,
  class: "mega-right"
};
const _hoisted_29$7 = { class: "mega-right-head" };
const _hoisted_30$7 = { class: "mega-thirds" };
const _hoisted_31$6 = { class: "mega-third-name" };
const _hoisted_32$6 = { class: "mega-count" };


const _sfc_main$p = {
  __name: 'AppHeader',
  setup(__props) {

const route = Dt();
const router = Et();
const toast = useToast();
const { currentUser, isLoggedIn, isAdmin, logout } = useAuth();
const { openAuthModal } = useAuthModal();

const roots = tk([]);
const rootsLoading = tk(true);
const drawerOpen = tk(false);
const userMenuOpen = tk(false);
const logoutOpen = tk(false);
const loggingOut = tk(false);

const navWrap = tk(null);
const userMenuWrap = tk(null);

const megaRootId = tk('');
const activeSmallId = tk('');
let closeTimer = null;

const megaRoot = iK(() => roots.value.find((root) => root.id === megaRootId.value) || null);
const activeSmall = iK(
  () => megaRoot.value?.children.find((small) => small.id === activeSmallId.value) || null,
);
// Only sub-categories that actually have grandchildren get a third-level panel.
const activeThirdSmall = iK(() => {
  const small = activeSmall.value;
  return small && small.children && small.children.length ? small : null
});

function findInTree(node, slug) {
  if (!node) return false
  if (node.slug === slug) return true
  return (node.children || []).some((child) => findInTree(child, slug))
}

const activeRootId = iK(() => {
  const slug = route.params.slug;
  if (!slug) return ''
  const root = roots.value.find((item) => findInTree(item, slug));
  return root?.id || ''
});

async function loadRoots() {
  rootsLoading.value = true;
  try {
    roots.value = await api.getCategoryTree();
  } catch (error) {
    roots.value = [];
  } finally {
    rootsLoading.value = false;
  }
}

function cancelClose() {
  if (closeTimer) {
    window.clearTimeout(closeTimer);
    closeTimer = null;
  }
}

function openRoot(root) {
  cancelClose();
  if (megaRootId.value === root.id) {
    activeSmallId.value = '';
    return
  }
  megaRootId.value = root.id;
  // The third-level panel stays hidden until a small category with children is hovered/focused.
  activeSmallId.value = '';
}

function setActiveSmall(small) {
  cancelClose();
  activeSmallId.value = small && small.children && small.children.length ? small.id : '';
}

function closeMega() {
  cancelClose();
  megaRootId.value = '';
  activeSmallId.value = '';
}

function scheduleClose() {
  cancelClose();
  closeTimer = window.setTimeout(() => {
    megaRootId.value = '';
    activeSmallId.value = '';
    closeTimer = null;
  }, 180);
}

function onFocusOut(event) {
  if (!navWrap.value) return
  if (!event.relatedTarget || !navWrap.value.contains(event.relatedTarget)) {
    scheduleClose();
  }
}

function openLogin(initialTab = 'login') {
  userMenuOpen.value = false;
  const redirect = route.fullPath === '/login' ? '/' : route.fullPath;
  openAuthModal({ redirect, initialTab });
}

function onDocumentClick(event) {
  if (navWrap.value && !navWrap.value.contains(event.target)) closeMega();
  if (userMenuWrap.value && !userMenuWrap.value.contains(event.target)) userMenuOpen.value = false;
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    closeMega();
    userMenuOpen.value = false;
  }
}

function toggleUserMenu() {
  userMenuOpen.value = !userMenuOpen.value;
}

function askLogout() {
  userMenuOpen.value = false;
  logoutOpen.value = true;
}

async function confirmLogout() {
  if (loggingOut.value) return
  loggingOut.value = true;
  try {
    await logout();
    logoutOpen.value = false;
    toast.success('已退出登录');
    if (route.meta.requiresAuth || route.meta.requiresAdmin) router.push('/');
  } catch (error) {
    toast.error(error?.message || '退出登录失败');
  } finally {
    loggingOut.value = false;
  }
}

nS(
  () => route.fullPath,
  () => {
    userMenuOpen.value = false;
    closeMega();
  },
);

lx(() => {
  loadRoots();
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('keydown', handleKeydown);
});

lT(() => {
  cancelClose();
  document.removeEventListener('click', onDocumentClick);
  document.removeEventListener('keydown', handleKeydown);
});

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (ie$1(), io("header", _hoisted_1$n, [
    ih("div", _hoisted_2$m, [
      ih("div", _hoisted_3$i, [
        ig(_component_router_link, {
          to: "/",
          class: "brand",
          "aria-label": "PhD · 博士修行 首页"
        }, {
          default: nc(() => [...(_cache[10] || (_cache[10] = [
            ih("span", {
              class: "brand-mark",
              "aria-hidden": "true"
            }, [
              ih("svg", {
                viewBox: "0 0 32 32",
                width: "22",
                height: "22",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round"
              }, [
                ih("path", { d: "M16 6L4 12l12 6 12-6-12-6z" }),
                ih("path", { d: "M9 15v6.5c0 2 3.1 3.5 7 3.5s7-1.5 7-3.5V15" }),
                ih("path", { d: "M28 12v8" })
              ])
            ], -1),
            ih("span", { class: "brand-text" }, [
              ih("span", { class: "brand-name" }, [
                i_("PhD"),
                ih("span", { class: "brand-dot" }, "·"),
                i_("博士修行")
              ]),
              ih("span", { class: "brand-sub" }, "doing the PhD")
            ], -1)
          ]))]),
          _: 1
        }),
        ih("div", _hoisted_4$i, [
          ig(_component_router_link, {
            to: "/search",
            class: "header-search",
            "aria-label": "搜索文章",
            title: "搜索文章"
          }, {
            default: nc(() => [...(_cache[11] || (_cache[11] = [
              ih("svg", {
                viewBox: "0 0 24 24",
                width: "17",
                height: "17",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round"
              }, [
                ih("circle", {
                  cx: "11",
                  cy: "11",
                  r: "7"
                }),
                ih("path", { d: "M20 20l-3.2-3.2" })
              ], -1),
              ih("span", null, "搜索", -1)
            ]))]),
            _: 1
          }),
          (tO(isLoggedIn))
            ? (ie$1(), is(_component_router_link, {
                key: 0,
                to: "/submit",
                class: "btn btn-sm btn-ghost header-submit"
              }, {
                default: nc(() => [...(_cache[12] || (_cache[12] = [
                  ih("svg", {
                    viewBox: "0 0 24 24",
                    width: "15",
                    height: "15",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2",
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round"
                  }, [
                    ih("path", { d: "M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z" })
                  ], -1),
                  i_(" 投稿 ", -1)
                ]))]),
                _: 1
              }))
            : ib("", true),
          (tO(isLoggedIn))
            ? (ie$1(), io("div", {
                key: 1,
                ref_key: "userMenuWrap",
                ref: userMenuWrap,
                class: "user-menu-wrap"
              }, [
                ih("button", {
                  type: "button",
                  class: "user-trigger",
                  "aria-expanded": userMenuOpen.value,
                  "aria-haspopup": "menu",
                  onClick: s_(toggleUserMenu, ["stop"])
                }, [
                  ih("span", _hoisted_6$f, eu(tO(currentUser).nickname.slice(0, 1)), 1),
                  ih("span", _hoisted_7$c, eu(tO(currentUser).nickname), 1),
                  _cache[13] || (_cache[13] = ih("svg", {
                    class: "user-caret",
                    viewBox: "0 0 24 24",
                    width: "14",
                    height: "14",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2",
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round"
                  }, [
                    ih("path", { d: "M6 9l6 6 6-6" })
                  ], -1))
                ], 8, _hoisted_5$g),
                ig(oi, { name: "menu" }, {
                  default: nc(() => [
                    (userMenuOpen.value)
                      ? (ie$1(), io("div", _hoisted_8$b, [
                          ih("div", _hoisted_9$b, [
                            ih("span", _hoisted_10$b, eu(tO(currentUser).nickname.slice(0, 1)), 1),
                            ih("div", _hoisted_11$b, [
                              ih("strong", null, eu(tO(currentUser).nickname), 1),
                              ih("span", null, eu(tO(currentUser).email || tO(currentUser).phone), 1)
                            ]),
                            (tO(isAdmin))
                              ? (ie$1(), io("span", _hoisted_12$b, "管理员"))
                              : ib("", true)
                          ]),
                          ig(_component_router_link, {
                            to: "/me",
                            class: "dropdown-item",
                            role: "menuitem",
                            onClick: _cache[0] || (_cache[0] = $event => (userMenuOpen.value = false))
                          }, {
                            default: nc(() => [...(_cache[14] || (_cache[14] = [
                              ih("span", { class: "dropdown-icon" }, "👤", -1),
                              i_("个人主页 ", -1)
                            ]))]),
                            _: 1
                          }),
                          ig(_component_router_link, {
                            to: { path: '/me', query: { tab: 'favorites' } },
                            class: "dropdown-item",
                            role: "menuitem",
                            onClick: _cache[1] || (_cache[1] = $event => (userMenuOpen.value = false))
                          }, {
                            default: nc(() => [...(_cache[15] || (_cache[15] = [
                              ih("span", { class: "dropdown-icon" }, "★", -1),
                              i_("我的收藏 ", -1)
                            ]))]),
                            _: 1
                          }),
                          ig(_component_router_link, {
                            to: { path: '/me', query: { tab: 'submissions' } },
                            class: "dropdown-item",
                            role: "menuitem",
                            onClick: _cache[2] || (_cache[2] = $event => (userMenuOpen.value = false))
                          }, {
                            default: nc(() => [...(_cache[16] || (_cache[16] = [
                              ih("span", { class: "dropdown-icon" }, "📝", -1),
                              i_("我的投稿 ", -1)
                            ]))]),
                            _: 1
                          }),
                          ig(_component_router_link, {
                            to: { path: '/me', query: { tab: 'subscriptions' } },
                            class: "dropdown-item",
                            role: "menuitem",
                            onClick: _cache[3] || (_cache[3] = $event => (userMenuOpen.value = false))
                          }, {
                            default: nc(() => [...(_cache[17] || (_cache[17] = [
                              ih("span", { class: "dropdown-icon" }, "🔔", -1),
                              i_("我的订阅 ", -1)
                            ]))]),
                            _: 1
                          }),
                          (tO(isAdmin))
                            ? (ie$1(), is(_component_router_link, {
                                key: 0,
                                to: "/admin/submissions",
                                class: "dropdown-item",
                                role: "menuitem",
                                onClick: _cache[4] || (_cache[4] = $event => (userMenuOpen.value = false))
                              }, {
                                default: nc(() => [...(_cache[18] || (_cache[18] = [
                                  ih("span", { class: "dropdown-icon" }, "🛠️", -1),
                                  i_("后台管理 ", -1)
                                ]))]),
                                _: 1
                              }))
                            : ib("", true),
                          _cache[20] || (_cache[20] = ih("div", { class: "dropdown-divider" }, null, -1)),
                          ih("button", {
                            type: "button",
                            class: "dropdown-item dropdown-logout",
                            role: "menuitem",
                            onClick: askLogout
                          }, [...(_cache[19] || (_cache[19] = [
                            ih("span", { class: "dropdown-icon" }, "↩", -1),
                            i_("退出登录 ", -1)
                          ]))])
                        ]))
                      : ib("", true)
                  ]),
                  _: 1
                })
              ], 512))
            : (ie$1(), io("div", _hoisted_13$a, [
                ih("button", {
                  type: "button",
                  class: "btn btn-sm btn-ghost",
                  onClick: _cache[5] || (_cache[5] = $event => (openLogin()))
                }, "登录"),
                ih("button", {
                  type: "button",
                  class: "btn btn-sm btn-primary",
                  onClick: _cache[6] || (_cache[6] = $event => (openLogin('register')))
                }, "注册")
              ])),
          ih("button", {
            type: "button",
            class: "hamburger",
            "aria-label": "打开导航",
            "aria-expanded": drawerOpen.value,
            onClick: _cache[7] || (_cache[7] = $event => (drawerOpen.value = true))
          }, [...(_cache[21] || (_cache[21] = [
            ih("svg", {
              viewBox: "0 0 24 24",
              width: "21",
              height: "21",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round"
            }, [
              ih("path", { d: "M4 7h16M4 12h16M4 17h16" })
            ], -1)
          ]))], 8, _hoisted_14$a)
        ])
      ])
    ]),
    ih("div", _hoisted_15$a, [
      ih("div", {
        ref_key: "navWrap",
        ref: navWrap,
        class: "container nav-wrap",
        onMouseleave: scheduleClose,
        onFocusout: onFocusOut,
        onKeydown: sb(closeMega, ["esc"])
      }, [
        ih("nav", _hoisted_16$a, [
          (roots.value.length)
            ? (ie$1(true), io(r8, { key: 0 }, lD(roots.value, (root) => {
                return (ie$1(), io("div", {
                  key: root.id,
                  class: "root-item"
                }, [
                  ig(_component_router_link, {
                    to: `/category/${root.slug}`,
                    class: Y$1(["root-link", { active: activeRootId.value === root.id, open: megaRootId.value === root.id }]),
                    onMouseenter: $event => (openRoot(root)),
                    onFocus: $event => (openRoot(root)),
                    onClick: closeMega
                  }, {
                    default: nc(() => [
                      i_(eu(root.name) + " ", 1),
                      (megaRootId.value === root.id)
                        ? (ie$1(), io("span", _hoisted_17$9))
                        : ib("", true)
                    ]),
                    _: 2
                  }, 1032, ["to", "class", "onMouseenter", "onFocus"])
                ]))
              }), 128))
            : (ie$1(), io(r8, { key: 1 }, [
                (rootsLoading.value)
                  ? (ie$1(), io("span", _hoisted_18$8, "栏目加载中…"))
                  : ib("", true)
              ], 64))
        ]),
        ig(oi, { name: "mega" }, {
          default: nc(() => [
            (megaRoot.value)
              ? (ie$1(), io("div", {
                  key: 0,
                  class: Y$1(["mega-panel", { 'has-right': !!activeThirdSmall.value }]),
                  role: "region",
                  "aria-label": `${megaRoot.value.name} 子栏目`,
                  onMouseenter: cancelClose,
                  onMouseleave: scheduleClose
                }, [
                  ih("div", _hoisted_20$8, [
                    ih("div", _hoisted_21$8, [
                      ih("span", _hoisted_22$8, eu(megaRoot.value.icon), 1),
                      ih("div", _hoisted_23$8, [
                        ih("h3", null, eu(megaRoot.value.name), 1),
                        ih("p", null, eu(megaRoot.value.description), 1)
                      ]),
                      ig(_component_router_link, {
                        to: `/category/${megaRoot.value.slug}`,
                        class: "mega-view-all",
                        onClick: closeMega
                      }, {
                        default: nc(() => [...(_cache[22] || (_cache[22] = [
                          i_(" 查看全部 ", -1),
                          ih("span", { "aria-hidden": "true" }, "→", -1)
                        ]))]),
                        _: 1
                      }, 8, ["to"])
                    ]),
                    ih("ul", _hoisted_24$8, [
                      (ie$1(true), io(r8, null, lD(megaRoot.value.children, (small) => {
                        return (ie$1(), io("li", {
                          key: small.id
                        }, [
                          ig(_component_router_link, {
                            to: `/category/${small.slug}`,
                            class: Y$1(["mega-small-link", { active: activeSmallId.value === small.id }]),
                            onMouseenter: $event => (setActiveSmall(small)),
                            onFocus: $event => (setActiveSmall(small)),
                            onClick: closeMega
                          }, {
                            default: nc(() => [
                              ih("span", _hoisted_25$8, eu(small.name), 1),
                              ih("span", _hoisted_26$8, eu(small.articleCount), 1),
                              (small.children && small.children.length)
                                ? (ie$1(), io("svg", _hoisted_27$7, [...(_cache[23] || (_cache[23] = [
                                    ih("path", { d: "M9 6l6 6-6 6" }, null, -1)
                                  ]))]))
                                : ib("", true)
                            ]),
                            _: 2
                          }, 1032, ["to", "class", "onMouseenter", "onFocus"])
                        ]))
                      }), 128))
                    ])
                  ]),
                  (activeThirdSmall.value)
                    ? (ie$1(), io("div", _hoisted_28$7, [
                        ih("div", _hoisted_29$7, [
                          ih("div", null, [
                            _cache[24] || (_cache[24] = ih("span", { class: "mega-eyebrow" }, "第三级栏目", -1)),
                            ih("h4", null, eu(activeThirdSmall.value.name), 1)
                          ]),
                          ig(_component_router_link, {
                            to: `/category/${activeThirdSmall.value.slug}`,
                            class: "mega-view-all",
                            onClick: closeMega
                          }, {
                            default: nc(() => [...(_cache[25] || (_cache[25] = [
                              i_(" 进入栏目 ", -1),
                              ih("span", { "aria-hidden": "true" }, "→", -1)
                            ]))]),
                            _: 1
                          }, 8, ["to"])
                        ]),
                        ih("ul", _hoisted_30$7, [
                          (ie$1(true), io(r8, null, lD(activeThirdSmall.value.children, (third) => {
                            return (ie$1(), io("li", {
                              key: third.id
                            }, [
                              ig(_component_router_link, {
                                to: `/category/${third.slug}`,
                                class: "mega-third-link",
                                onClick: closeMega
                              }, {
                                default: nc(() => [
                                  _cache[26] || (_cache[26] = ih("span", {
                                    class: "mega-third-dot",
                                    "aria-hidden": "true"
                                  }, null, -1)),
                                  ih("span", _hoisted_31$6, eu(third.name), 1),
                                  ih("span", _hoisted_32$6, eu(third.articleCount), 1)
                                ]),
                                _: 2
                              }, 1032, ["to"])
                            ]))
                          }), 128))
                        ])
                      ]))
                    : ib("", true)
                ], 42, _hoisted_19$8))
              : ib("", true)
          ]),
          _: 1
        })
      ], 544)
    ]),
    ig(HeaderDrawer, {
      open: drawerOpen.value,
      roots: roots.value,
      onClose: _cache[8] || (_cache[8] = $event => (drawerOpen.value = false))
    }, null, 8, ["open", "roots"]),
    ig(ConfirmDialog, {
      open: logoutOpen.value,
      title: "退出登录",
      message: "确定要退出当前账号吗？收藏、投稿与订阅数据会保留在本机，下次登录后继续使用。",
      "confirm-text": "退出登录",
      tone: "danger",
      loading: loggingOut.value,
      "onUpdate:open": _cache[9] || (_cache[9] = $event => (logoutOpen.value = $event)),
      onConfirm: confirmLogout
    }, null, 8, ["open", "loading"])
  ]))
}
}

};
const AppHeader = /*#__PURE__*/_export_sfc(_sfc_main$p, [['__scopeId',"data-v-f95a435a"]]);

const _sfc_main$o = {  };

const _hoisted_1$m = { class: "site-footer" };
const _hoisted_2$l = { class: "container footer-inner" };
const _hoisted_3$h = { class: "footer-brand-col" };
const _hoisted_4$h = { class: "footer-col" };
const _hoisted_5$f = { class: "footer-links" };

function _sfc_render(_ctx, _cache) {
  const _component_router_link = lM("router-link");

  return (ie$1(), io("footer", _hoisted_1$m, [
    ih("div", _hoisted_2$l, [
      ih("div", _hoisted_3$h, [
        ig(_component_router_link, {
          to: "/",
          class: "footer-brand"
        }, {
          default: nc(() => [...(_cache[0] || (_cache[0] = [
            ih("span", { class: "footer-mark" }, "PhD", -1),
            ih("span", null, "博士修行", -1)
          ]))]),
          _: 1
        }),
        _cache[1] || (_cache[1] = ih("p", { class: "footer-desc" }, " 把读博路上的好文章整理成一座可以随手翻阅的资源站。科研方法、心态、导师、制度与职业选择，慢慢读。 ", -1))
      ]),
      _cache[7] || (_cache[7] = ih("div", { class: "footer-col" }, [
        ih("h4", null, "关于内容"),
        ih("p", null, [
          i_(" 数据整理自 "),
          ih("a", {
            href: "https://github.com/shengyp/doing_the_PhD",
            target: "_blank",
            rel: "noopener noreferrer"
          }, "盛老师 doing_the_PhD"),
          i_(" README，版权归原作者所有。 ")
        ]),
        ih("p", { class: "footer-meta" }, "updated 2024.01.03")
      ], -1)),
      ih("div", _hoisted_4$h, [
        _cache[6] || (_cache[6] = ih("h4", null, "快速入口", -1)),
        ih("ul", _hoisted_5$f, [
          ih("li", null, [
            ig(_component_router_link, { to: "/" }, {
              default: nc(() => [...(_cache[2] || (_cache[2] = [
                i_("首页", -1)
              ]))]),
              _: 1
            })
          ]),
          ih("li", null, [
            ig(_component_router_link, { to: "/search" }, {
              default: nc(() => [...(_cache[3] || (_cache[3] = [
                i_("搜索文章", -1)
              ]))]),
              _: 1
            })
          ]),
          ih("li", null, [
            ig(_component_router_link, { to: "/submit" }, {
              default: nc(() => [...(_cache[4] || (_cache[4] = [
                i_("投稿推荐", -1)
              ]))]),
              _: 1
            })
          ]),
          ih("li", null, [
            ig(_component_router_link, { to: "/me" }, {
              default: nc(() => [...(_cache[5] || (_cache[5] = [
                i_("个人中心", -1)
              ]))]),
              _: 1
            })
          ])
        ])
      ])
    ]),
    _cache[8] || (_cache[8] = ih("div", { class: "container footer-bottom" }, [
      ih("span", null, "© 2024 PhD · 博士修行"),
      ih("span", null, "前端 MVP · 数据由本地 mock 层提供，仅供学习与交流")
    ], -1))
  ]))
}
const AppFooter = /*#__PURE__*/_export_sfc(_sfc_main$o, [['render',_sfc_render],['__scopeId',"data-v-7180216c"]]);

const _hoisted_1$l = { class: "auth-panel" };
const _hoisted_2$k = {
  key: 0,
  class: "notice notice-info auth-message"
};
const _hoisted_3$g = {
  class: "auth-tabs",
  role: "tablist",
  "aria-label": "登录或注册"
};
const _hoisted_4$g = ["aria-selected"];
const _hoisted_5$e = ["aria-selected"];
const _hoisted_6$e = {
  key: 0,
  class: "notice notice-success"
};
const _hoisted_7$b = {
  key: 1,
  class: "notice notice-danger",
  role: "alert"
};
const _hoisted_8$a = { class: "method-row" };
const _hoisted_9$a = {
  class: "method-switch",
  role: "group",
  "aria-label": "登录方式"
};
const _hoisted_10$a = {
  key: 2,
  class: "field"
};
const _hoisted_11$a = {
  key: 0,
  class: "field-error"
};
const _hoisted_12$a = { class: "field" };
const _hoisted_13$9 = {
  class: "field-label",
  for: "auth-account"
};
const _hoisted_14$9 = ["type", "inputmode", "placeholder"];
const _hoisted_15$9 = {
  key: 0,
  class: "field-error"
};
const _hoisted_16$9 = {
  key: 1,
  class: "notice notice-warning auth-register-hint"
};
const _hoisted_17$8 = { class: "field" };
const _hoisted_18$7 = { class: "code-row" };
const _hoisted_19$7 = ["value"];
const _hoisted_20$7 = ["disabled"];
const _hoisted_21$7 = {
  key: 0,
  class: "field-error"
};
const _hoisted_22$7 = { class: "agree-field" };
const _hoisted_23$7 = { class: "agree-label" };
const _hoisted_24$7 = {
  key: 0,
  class: "agreement-box"
};
const _hoisted_25$7 = {
  key: 1,
  class: "field-error"
};
const _hoisted_26$7 = ["disabled"];


const _sfc_main$n = {
  __name: 'AuthPanel',
  props: {
  message: { type: String, default: '' },
  initialTab: { type: String, default: 'login' },
},
  emits: ['success', 'registered'],
  setup(__props, { emit: __emit }) {

const props = __props;
const emit = __emit;

const { login, register } = useAuth();
const toast = useToast();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^1[3-9]\d{9}$/;
const CODE_RE = /^\d{6}$/;

const tab = tk(props.initialTab === 'register' ? 'register' : 'login');
const method = tk('email');
const loading = tk(false);
const sending = tk(false);
const countdown = tk(0);
const errorMessage = tk('');
const accountNotRegistered = tk(false);
const fieldErrors = tf({ nickname: '', account: '', code: '', agree: '' });
const showAgreement = tk(false);
const justRegistered = tk(false);

const loginForm = tf({ account: '', code: '' });
const registerForm = tf({ nickname: '', account: '', code: '', agree: false });

let timer = null;

const isLogin = iK(() => tab.value === 'login');
const activeForm = iK(() => (isLogin.value ? loginForm : registerForm));
const accountPlaceholder = iK(() => (method.value === 'phone' ? '请输入 11 位手机号' : '请输入邮箱地址'));
const codeButtonText = iK(() => {
  if (sending.value) return '发送中…'
  if (countdown.value > 0) return `${countdown.value}s 后重发`
  return '获取验证码'
});

function clearErrors() {
  errorMessage.value = '';
  accountNotRegistered.value = false;
  fieldErrors.nickname = '';
  fieldErrors.account = '';
  fieldErrors.code = '';
  fieldErrors.agree = '';
}

function stopCountdown() {
  if (timer) {
    window.clearInterval(timer);
    timer = null;
  }
  countdown.value = 0;
}

function startCountdown(seconds = 60) {
  stopCountdown();
  countdown.value = seconds;
  timer = window.setInterval(() => {
    countdown.value -= 1;
    if (countdown.value <= 0) stopCountdown();
  }, 1000);
}

function switchTab(next) {
  if (tab.value === next) return
  const account = activeForm.value.account;
  tab.value = next;
  clearErrors();
  justRegistered.value = false;
  stopCountdown();
  if (next === 'login') {
    loginForm.account = account || loginForm.account;
    loginForm.code = '';
  } else {
    registerForm.account = account || registerForm.account;
    registerForm.code = '';
  }
}

function switchMethod(next) {
  if (method.value === next) return
  method.value = next;
  clearErrors();
  stopCountdown();
  loginForm.account = '';
  loginForm.code = '';
  registerForm.account = '';
  registerForm.code = '';
}

function goRegister() {
  const account = loginForm.account;
  registerForm.account = account;
  registerForm.code = '';
  tab.value = 'register';
  clearErrors();
  stopCountdown();
}

function validateAccountField() {
  const account = String(activeForm.value.account || '').trim();
  if (!account) {
    fieldErrors.account = method.value === 'phone' ? '请输入手机号' : '请输入邮箱';
    return false
  }
  if (method.value === 'phone' && !PHONE_RE.test(account)) {
    fieldErrors.account = '请输入正确的 11 位手机号';
    return false
  }
  if (method.value === 'email' && !EMAIL_RE.test(account)) {
    fieldErrors.account = '请输入正确的邮箱地址';
    return false
  }
  return true
}

async function requestCode() {
  if (countdown.value > 0 || sending.value) return
  clearErrors();
  if (!validateAccountField()) return
  sending.value = true;
  try {
    await api.auth.sendCode({ account: activeForm.value.account, type: method.value });
    startCountdown(60);
    toast.info('验证码已发送（演示模式：任意 6 位数字均可通过）', 3200);
  } catch (error) {
    errorMessage.value = error?.message || '发送验证码失败';
  } finally {
    sending.value = false;
  }
}

function onCodeInput(event) {
  activeForm.value.code = event.target.value.replace(/\D/g, '').slice(0, 6);
  fieldErrors.code = '';
}

function validateCodeField() {
  if (!CODE_RE.test(String(activeForm.value.code || '').trim())) {
    fieldErrors.code = '请输入 6 位数字验证码';
    return false
  }
  return true
}

async function submitLogin() {
  clearErrors();
  const validAccount = validateAccountField();
  const validCode = validateCodeField();
  if (!validAccount || !validCode) return
  loading.value = true;
  try {
    const user = await login({
      account: activeForm.value.account,
      type: method.value,
      code: activeForm.value.code,
    });
    toast.success('登录成功，欢迎回来');
    emit('success', user);
  } catch (error) {
    errorMessage.value = error?.message || '登录失败，请稍后再试';
    if (error?.code === 'ACCOUNT_NOT_FOUND') {
      accountNotRegistered.value = true;
      fieldErrors.account = error.message;
    } else if (error?.code === 'VALIDATION') {
      fieldErrors.code = error.message;
    }
  } finally {
    loading.value = false;
  }
}

function validateRegister() {
  let ok = true;
  const nickname = registerForm.nickname.trim();
  if (nickname.length < 2 || nickname.length > 20) {
    fieldErrors.nickname = '昵称长度需为 2–20 个字符';
    ok = false;
  }
  if (!validateAccountField()) ok = false;
  if (!validateCodeField()) ok = false;
  if (!registerForm.agree) {
    fieldErrors.agree = '请先阅读并同意用户协议';
    ok = false;
  }
  return ok
}

async function submitRegister() {
  clearErrors();
  if (!validateRegister()) return
  loading.value = true;
  try {
    await register({
      nickname: registerForm.nickname,
      account: registerForm.account,
      type: method.value,
      code: registerForm.code,
      agree: registerForm.agree,
    });
    const account = registerForm.account;
    toast.success('注册成功，请输入验证码登录');
    emit('registered', { account, type: method.value });
    stopCountdown();
    loginForm.account = account;
    loginForm.code = '';
    tab.value = 'login';
    justRegistered.value = true;
    clearErrors();
    registerForm.nickname = '';
    registerForm.code = '';
    registerForm.agree = false;
  } catch (error) {
    errorMessage.value = error?.message || '注册失败，请稍后再试';
    if (error?.code === 'ACCOUNT_EXISTS') fieldErrors.account = error.message;
    if (error?.code === 'VALIDATION') {
      const message = error.message || '';
      if (message.includes('昵称')) fieldErrors.nickname = message;
      else if (message.includes('邮箱') || message.includes('手机号') && !message.includes('验证码')) {
        fieldErrors.account = message;
      } else if (message.includes('验证码')) fieldErrors.code = message;
    }
  } finally {
    loading.value = false;
  }
}

function onSubmit() {
  if (isLogin.value) submitLogin();
  else submitRegister();
}

nS(method, () => {
  // Placeholder change only; field values are reset by switchMethod.
});

lT(stopCountdown);

return (_ctx, _cache) => {
  return (ie$1(), io("div", _hoisted_1$l, [
    (__props.message)
      ? (ie$1(), io("div", _hoisted_2$k, eu(__props.message), 1))
      : ib("", true),
    ih("div", _hoisted_3$g, [
      ih("button", {
        type: "button",
        role: "tab",
        class: Y$1(["auth-tab", { active: isLogin.value }]),
        "aria-selected": isLogin.value,
        onClick: _cache[0] || (_cache[0] = $event => (switchTab('login')))
      }, " 登录 ", 10, _hoisted_4$g),
      ih("button", {
        type: "button",
        role: "tab",
        class: Y$1(["auth-tab", { active: !isLogin.value }]),
        "aria-selected": !isLogin.value,
        onClick: _cache[1] || (_cache[1] = $event => (switchTab('register')))
      }, " 注册 ", 10, _hoisted_5$e)
    ]),
    ih("form", {
      class: "auth-form",
      novalidate: "",
      onSubmit: s_(onSubmit, ["prevent"])
    }, [
      (justRegistered.value && isLogin.value)
        ? (ie$1(), io("div", _hoisted_6$e, " 注册成功！账号已创建，请输入任意 6 位数字验证码完成登录。 "))
        : ib("", true),
      (errorMessage.value && !accountNotRegistered.value)
        ? (ie$1(), io("div", _hoisted_7$b, eu(errorMessage.value), 1))
        : ib("", true),
      ih("div", _hoisted_8$a, [
        _cache[11] || (_cache[11] = ih("span", { class: "method-label" }, "使用方式", -1)),
        ih("div", _hoisted_9$a, [
          ih("button", {
            type: "button",
            class: Y$1(["method-btn", { active: method.value === 'email' }]),
            onClick: _cache[2] || (_cache[2] = $event => (switchMethod('email')))
          }, " 邮箱 ", 2),
          ih("button", {
            type: "button",
            class: Y$1(["method-btn", { active: method.value === 'phone' }]),
            onClick: _cache[3] || (_cache[3] = $event => (switchMethod('phone')))
          }, " 手机号 ", 2)
        ])
      ]),
      (!isLogin.value)
        ? (ie$1(), io("div", _hoisted_10$a, [
            _cache[12] || (_cache[12] = ih("label", {
              class: "field-label",
              for: "auth-nickname"
            }, "昵称", -1)),
            nf(ih("input", {
              id: "auth-nickname",
              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((registerForm.nickname) = $event)),
              class: Y$1(["input", { 'is-invalid': fieldErrors.nickname }]),
              type: "text",
              maxlength: "20",
              autocomplete: "nickname",
              placeholder: "2–20 个字符，登录后展示",
              onInput: _cache[5] || (_cache[5] = $event => (fieldErrors.nickname = ''))
            }, null, 34), [
              [si, registerForm.nickname]
            ]),
            (fieldErrors.nickname)
              ? (ie$1(), io("p", _hoisted_11$a, eu(fieldErrors.nickname), 1))
              : ib("", true)
          ]))
        : ib("", true),
      ih("div", _hoisted_12$a, [
        ih("label", _hoisted_13$9, eu(method.value === 'phone' ? '手机号' : '邮箱'), 1),
        nf(ih("input", {
          id: "auth-account",
          "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((activeForm.value.account) = $event)),
          class: Y$1(["input", { 'is-invalid': fieldErrors.account }]),
          type: method.value === 'phone' ? 'tel' : 'email',
          inputmode: method.value === 'phone' ? 'numeric' : 'email',
          autocomplete: "username",
          placeholder: accountPlaceholder.value,
          onInput: _cache[7] || (_cache[7] = $event => {fieldErrors.account = ''; accountNotRegistered.value = false;})
        }, null, 42, _hoisted_14$9), [
          [sp, activeForm.value.account]
        ]),
        (fieldErrors.account)
          ? (ie$1(), io("p", _hoisted_15$9, eu(fieldErrors.account), 1))
          : ib("", true),
        (accountNotRegistered.value)
          ? (ie$1(), io("div", _hoisted_16$9, [
              _cache[13] || (_cache[13] = ih("span", null, "还没有账号？", -1)),
              ih("button", {
                type: "button",
                class: "link-btn",
                onClick: goRegister
              }, "立即注册")
            ]))
          : ib("", true)
      ]),
      ih("div", _hoisted_17$8, [
        _cache[14] || (_cache[14] = ih("label", {
          class: "field-label",
          for: "auth-code"
        }, "验证码", -1)),
        ih("div", _hoisted_18$7, [
          ih("input", {
            id: "auth-code",
            value: activeForm.value.code,
            class: Y$1(["input", { 'is-invalid': fieldErrors.code }]),
            type: "text",
            inputmode: "numeric",
            maxlength: "6",
            autocomplete: "one-time-code",
            placeholder: "6 位数字",
            onInput: onCodeInput
          }, null, 42, _hoisted_19$7),
          ih("button", {
            type: "button",
            class: "btn code-btn",
            disabled: countdown.value > 0 || sending.value,
            onClick: requestCode
          }, eu(codeButtonText.value), 9, _hoisted_20$7)
        ]),
        (fieldErrors.code)
          ? (ie$1(), io("p", _hoisted_21$7, eu(fieldErrors.code), 1))
          : ib("", true),
        _cache[15] || (_cache[15] = ih("p", { class: "field-hint" }, "演示环境：验证码输入任意 6 位数字即可通过。", -1))
      ]),
      (!isLogin.value)
        ? (ie$1(), io(r8, { key: 3 }, [
            ih("div", _hoisted_22$7, [
              ih("label", _hoisted_23$7, [
                nf(ih("input", {
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((registerForm.agree) = $event)),
                  type: "checkbox",
                  class: "agree-checkbox",
                  onChange: _cache[9] || (_cache[9] = $event => (fieldErrors.agree = ''))
                }, null, 544), [
                  [so, registerForm.agree]
                ]),
                _cache[16] || (_cache[16] = ih("span", null, "我已阅读并同意", -1))
              ]),
              ih("button", {
                type: "button",
                class: "link-btn",
                onClick: _cache[10] || (_cache[10] = $event => (showAgreement.value = !showAgreement.value))
              }, " 《用户协议》 ")
            ]),
            (showAgreement.value)
              ? (ie$1(), io("div", _hoisted_24$7, " 本演示站仅将账号、收藏、投稿、订阅数据保存在当前浏览器的 localStorage 中，不会上传至服务器；清除浏览器本地数据后将无法恢复。请勿填写真实敏感信息。 "))
              : ib("", true),
            (fieldErrors.agree)
              ? (ie$1(), io("p", _hoisted_25$7, eu(fieldErrors.agree), 1))
              : ib("", true)
          ], 64))
        : ib("", true),
      ih("button", {
        type: "submit",
        class: "btn btn-primary btn-lg btn-block auth-submit",
        disabled: loading.value
      }, eu(loading.value ? (isLogin.value ? '登录中…' : '注册中…') : isLogin.value ? '登录' : '注册账号'), 9, _hoisted_26$7)
    ], 32),
    _cache[17] || (_cache[17] = ih("div", { class: "auth-mock-hint" }, [
      ih("strong", null, "演示账号："),
      i_("管理员 "),
      ih("code", null, "admin@example.com"),
      i_("；普通账号请先切换到「注册」创建，再使用任意 6 位数字验证码登录。 ")
    ], -1))
  ]))
}
}

};
const AuthPanel = /*#__PURE__*/_export_sfc(_sfc_main$n, [['__scopeId',"data-v-75bf44e3"]]);

const _sfc_main$m = {
  __name: 'AuthModal',
  setup(__props) {

const router = Et();
const toast = useToast();
const { visible, options, closeAuthModal } = useAuthModal();

async function handleSuccess(user) {
  const pending = options.value.onSuccess;
  const redirect = options.value.redirect;
  closeAuthModal();
  if (pending) {
    try {
      await pending(user);
    } catch (error) {
      if (error?.code !== 'UNAUTHORIZED') {
        toast.error(error?.message || '操作未完成，请稍后再试');
      }
    }
    return
  }
  if (redirect) router.push(redirect);
}

return (_ctx, _cache) => {
  return (ie$1(), is(BaseModal, {
    "model-value": tO(visible),
    title: "登录 / 注册",
    size: "md",
    "onUpdate:modelValue": tO(closeAuthModal)
  }, {
    default: nc(() => [
      ig(AuthPanel, {
        message: tO(options).message,
        "initial-tab": tO(options).initialTab,
        onSuccess: handleSuccess
      }, null, 8, ["message", "initial-tab"])
    ]),
    _: 1
  }, 8, ["model-value", "onUpdate:modelValue"]))
}
}

};

const _hoisted_1$k = {
  class: "toast-region",
  "aria-live": "polite",
  "aria-atomic": "false"
};
const _hoisted_2$j = {
  class: "toast-icon",
  "aria-hidden": "true"
};
const _hoisted_3$f = {
  key: 0,
  viewBox: "0 0 24 24",
  width: "16",
  height: "16",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2.4",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
const _hoisted_4$f = {
  key: 1,
  viewBox: "0 0 24 24",
  width: "16",
  height: "16",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2.4",
  "stroke-linecap": "round"
};
const _hoisted_5$d = {
  key: 2,
  viewBox: "0 0 24 24",
  width: "16",
  height: "16",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2.2",
  "stroke-linecap": "round"
};
const _hoisted_6$d = { class: "toast-message" };
const _hoisted_7$a = ["onClick"];


const _sfc_main$l = {
  __name: 'ToastContainer',
  setup(__props) {

const { toasts, remove } = useToast();

return (_ctx, _cache) => {
  return (ie$1(), is(nP, { to: "body" }, [
    ih("div", _hoisted_1$k, [
      ig(o8, { name: "toast" }, {
        default: nc(() => [
          (ie$1(true), io(r8, null, lD(tO(toasts), (item) => {
            return (ie$1(), io("div", {
              key: item.id,
              class: Y$1(["toast", `toast-${item.type}`]),
              role: "status"
            }, [
              ih("span", _hoisted_2$j, [
                (item.type === 'success')
                  ? (ie$1(), io("svg", _hoisted_3$f, [...(_cache[0] || (_cache[0] = [
                      ih("circle", {
                        cx: "12",
                        cy: "12",
                        r: "9"
                      }, null, -1),
                      ih("path", { d: "M8 12.5l2.6 2.6L16 9.5" }, null, -1)
                    ]))]))
                  : (item.type === 'error')
                    ? (ie$1(), io("svg", _hoisted_4$f, [...(_cache[1] || (_cache[1] = [
                        ih("circle", {
                          cx: "12",
                          cy: "12",
                          r: "9"
                        }, null, -1),
                        ih("path", { d: "M12 7.5v5.5M12 16.4v.1" }, null, -1)
                      ]))]))
                    : (ie$1(), io("svg", _hoisted_5$d, [...(_cache[2] || (_cache[2] = [
                        ih("circle", {
                          cx: "12",
                          cy: "12",
                          r: "9"
                        }, null, -1),
                        ih("path", { d: "M12 11v5M12 7.6v.1" }, null, -1)
                      ]))]))
              ]),
              ih("span", _hoisted_6$d, eu(item.message), 1),
              ih("button", {
                type: "button",
                class: "toast-close",
                "aria-label": "关闭提示",
                onClick: $event => (tO(remove)(item.id))
              }, [...(_cache[3] || (_cache[3] = [
                ih("svg", {
                  viewBox: "0 0 24 24",
                  width: "14",
                  height: "14",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round"
                }, [
                  ih("path", { d: "M6 6l12 12M18 6L6 18" })
                ], -1)
              ]))], 8, _hoisted_7$a)
            ], 2))
          }), 128))
        ]),
        _: 1
      })
    ])
  ]))
}
}

};
const ToastContainer = /*#__PURE__*/_export_sfc(_sfc_main$l, [['__scopeId',"data-v-6fe7a150"]]);

const _hoisted_1$j = { class: "site-main" };


const _sfc_main$k = {
  __name: 'App',
  setup(__props) {

const route = Dt();
const showSiteChrome = iK(() => !route.meta.adminLayout);

return (_ctx, _cache) => {
  const _component_router_view = lM("router-view");

  return (ie$1(), io(r8, null, [
    (showSiteChrome.value)
      ? (ie$1(), is(AppHeader, { key: 0 }))
      : ib("", true),
    ih("main", _hoisted_1$j, [
      ig(_component_router_view)
    ]),
    (showSiteChrome.value)
      ? (ie$1(), is(AppFooter, { key: 1 }))
      : ib("", true),
    ig(_sfc_main$m),
    ig(ToastContainer)
  ], 64))
}
}

};
const App = /*#__PURE__*/_export_sfc(_sfc_main$k, [['__scopeId',"data-v-c89e2413"]]);

const _hoisted_1$i = {
  key: 0,
  class: "category-breadcrumb",
  "aria-label": "所属分类"
};
const _hoisted_2$i = {
  key: 0,
  class: "crumb-sep",
  "aria-hidden": "true"
};


const _sfc_main$j = {
  __name: 'CategoryBreadcrumb',
  props: {
  nodes: { type: Array, default: () => [] },
  nodeId: { type: String, default: '' },
},
  setup(__props) {

const props = __props;

const path = iK(() => {
  if (Array.isArray(props.nodes) && props.nodes.length) return props.nodes
  if (props.nodeId) return getNodePath(props.nodeId)
  return []
});

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (path.value.length)
    ? (ie$1(), io("nav", _hoisted_1$i, [
        (ie$1(true), io(r8, null, lD(path.value, (node, index) => {
          return (ie$1(), io(r8, {
            key: node.id || node.slug || index
          }, [
            (index > 0)
              ? (ie$1(), io("span", _hoisted_2$i, " / "))
              : ib("", true),
            ig(_component_router_link, {
              to: `/category/${node.slug || node.id}`,
              class: "crumb-link",
              title: `进入栏目：${node.name}`
            }, {
              default: nc(() => [
                i_(eu(node.name), 1)
              ]),
              _: 2
            }, 1032, ["to", "title"])
          ], 64))
        }), 128))
      ]))
    : ib("", true)
}
}

};
const CategoryBreadcrumb = /*#__PURE__*/_export_sfc(_sfc_main$j, [['__scopeId',"data-v-a78840f1"]]);

const _hoisted_1$h = ["aria-pressed", "aria-label", "title", "disabled"];
const _hoisted_2$h = ["width", "height", "fill"];


const _sfc_main$i = {
  __name: 'StarButton',
  props: {
  articleId: { type: String, required: true },
  title: { type: String, default: '' },
  size: { type: String, default: 'md' },
},
  setup(__props) {

const props = __props;

const { favoriteIds, toggleFavorite } = useFavorites();
const { ensureAuth } = useAuthGate();
const toast = useToast();
const busy = tk(false);

const isFavorite = iK(() => favoriteIds.value.has(props.articleId));

async function doToggle() {
  if (busy.value) return
  busy.value = true;
  try {
    const result = await toggleFavorite(props.articleId);
    toast.success(result.favorited ? '已加入收藏' : '已取消收藏', 1800);
  } catch (error) {
    if (error?.code !== 'UNAUTHORIZED') {
      toast.error(error?.message || '收藏操作失败，请稍后再试');
    }
  } finally {
    busy.value = false;
  }
}

function handleClick(event) {
  event.preventDefault();
  event.stopPropagation();
  ensureAuth(doToggle);
}

return (_ctx, _cache) => {
  return (ie$1(), io("button", {
    type: "button",
    class: Y$1(["star-btn", [`star-${__props.size}`, { active: isFavorite.value, busy: busy.value }]]),
    "aria-pressed": isFavorite.value,
    "aria-label": isFavorite.value ? '取消收藏' : '收藏文章',
    title: isFavorite.value ? '取消收藏' : '收藏',
    disabled: busy.value,
    onClick: handleClick
  }, [
    (ie$1(), io("svg", {
      viewBox: "0 0 24 24",
      width: __props.size === 'sm' ? 17 : 19,
      height: __props.size === 'sm' ? 17 : 19,
      fill: isFavorite.value ? 'currentColor' : 'none',
      stroke: "currentColor",
      "stroke-width": "1.7",
      "stroke-linejoin": "round",
      "stroke-linecap": "round",
      "aria-hidden": "true"
    }, [...(_cache[0] || (_cache[0] = [
      ih("path", { d: "M12 2.9l2.85 5.78 6.38.93-4.62 4.5 1.09 6.36L12 17.47l-5.7 3 1.09-6.36-4.62-4.5 6.38-.93L12 2.9z" }, null, -1)
    ]))], 8, _hoisted_2$h))
  ], 10, _hoisted_1$h))
}
}

};
const StarButton = /*#__PURE__*/_export_sfc(_sfc_main$i, [['__scopeId',"data-v-7299e983"]]);

const _sfc_main$h = {
  __name: 'SubmitterTag',
  props: {
  submitterId: { type: String, default: '' },
  submitterName: { type: String, default: '' },
  submitterAnonymous: { type: Boolean, default: false },
  submitterClickable: { type: Boolean, default: false },
},
  setup(__props) {

const props = __props;

const canLink = iK(
  () => !props.submitterAnonymous && props.submitterClickable && !!props.submitterId,
);
const label = iK(() => (props.submitterAnonymous ? '匿名' : props.submitterName));

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (label.value && canLink.value)
    ? (ie$1(), is(_component_router_link, {
        key: 0,
        to: { name: 'user-profile', params: { id: __props.submitterId } },
        class: "submitter-tag",
        title: `查看投稿者 ${label.value} 的主页`
      }, {
        default: nc(() => [
          i_(eu(label.value), 1)
        ]),
        _: 1
      }, 8, ["to", "title"]))
    : (label.value)
      ? (ie$1(), io("span", {
          key: 1,
          class: Y$1(["submitter-tag is-static", { 'is-anonymous': __props.submitterAnonymous }])
        }, eu(label.value), 3))
      : ib("", true)
}
}

};
const SubmitterTag = /*#__PURE__*/_export_sfc(_sfc_main$h, [['__scopeId',"data-v-39555687"]]);

const _hoisted_1$g = { class: "article-row" };
const _hoisted_2$g = {
  key: 0,
  class: "article-index",
  "aria-hidden": "true"
};
const _hoisted_3$e = ["src"];
const _hoisted_4$e = { class: "article-main" };
const _hoisted_5$c = { class: "article-title-line" };
const _hoisted_6$c = ["href", "title"];
const _hoisted_7$9 = { class: "article-title-text" };
const _hoisted_8$9 = { class: "article-meta" };
const _hoisted_9$9 = {
  key: 0,
  class: "article-date"
};
const _hoisted_10$9 = {
  key: 1,
  class: "article-date is-missing"
};
const _hoisted_11$9 = {
  key: 2,
  class: "tag tag-gold"
};
const _hoisted_12$9 = ["href", "title"];


const _sfc_main$g = {
  __name: 'ArticleRow',
  props: {
  article: { type: Object, required: true },
  index: { type: Number, default: null },
  // Kept for backwards compatibility; the category breadcrumb is now always shown.
  showNodeLink: { type: Boolean, default: false },
},
  setup(__props) {

const props = __props;

const isVideo = iK(() => props.article.resourceType === 'video');
const typeLabel = iK(() => (isVideo.value ? '视频' : '文章'));

return (_ctx, _cache) => {
  return (ie$1(), io("li", _hoisted_1$g, [
    (__props.index !== null)
      ? (ie$1(), io("span", _hoisted_2$g, eu(String(__props.index).padStart(2, '0')), 1))
      : ib("", true),
    (__props.article.cover)
      ? (ie$1(), io("img", {
          key: 1,
          class: "article-cover resource-cover",
          src: __props.article.cover,
          alt: "",
          loading: "lazy"
        }, null, 8, _hoisted_3$e))
      : ib("", true),
    ih("div", _hoisted_4$e, [
      ih("div", _hoisted_5$c, [
        ih("a", {
          href: __props.article.url,
          class: "article-title",
          target: "_blank",
          rel: "noopener noreferrer",
          title: __props.article.title
        }, [
          ih("span", _hoisted_7$9, eu(__props.article.title), 1),
          _cache[0] || (_cache[0] = ih("svg", {
            class: "ext-icon",
            viewBox: "0 0 24 24",
            width: "13",
            height: "13",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "aria-hidden": "true"
          }, [
            ih("path", { d: "M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h4" })
          ], -1))
        ], 8, _hoisted_6$c),
        ig(StarButton, {
          "article-id": __props.article.id,
          title: __props.article.title
        }, null, 8, ["article-id", "title"])
      ]),
      ih("div", _hoisted_8$9, [
        ih("span", {
          class: Y$1(["resource-tag", isVideo.value ? 'is-video' : 'is-article'])
        }, eu(typeLabel.value), 3),
        (__props.article.date)
          ? (ie$1(), io("span", _hoisted_9$9, eu(__props.article.date), 1))
          : (ie$1(), io("span", _hoisted_10$9, "日期未知")),
        (__props.article.isSubmission)
          ? (ie$1(), io("span", _hoisted_11$9, "投稿收录"))
          : ib("", true),
        ig(SubmitterTag, {
          "submitter-id": __props.article.submitterId || '',
          "submitter-name": __props.article.submitterName || '',
          "submitter-anonymous": !!__props.article.submitterAnonymous,
          "submitter-clickable": !!__props.article.submitterClickable
        }, null, 8, ["submitter-id", "submitter-name", "submitter-anonymous", "submitter-clickable"]),
        ig(CategoryBreadcrumb, {
          nodes: __props.article.categoryNodes,
          "node-id": __props.article.nodeId
        }, null, 8, ["nodes", "node-id"]),
        (__props.article.extras && __props.article.extras.length)
          ? (ie$1(true), io(r8, { key: 3 }, lD(__props.article.extras, (extra, extraIndex) => {
              return (ie$1(), io("a", {
                key: `${extra.url}-${extraIndex}`,
                href: extra.url,
                class: "extra-link",
                target: "_blank",
                rel: "noopener noreferrer",
                title: extra.label || extra.type
              }, [
                _cache[1] || (_cache[1] = ih("svg", {
                  viewBox: "0 0 24 24",
                  width: "12",
                  height: "12",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "aria-hidden": "true"
                }, [
                  ih("path", { d: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h4M14 3h7v7M10 14L21 3" })
                ], -1)),
                i_(" " + eu(extra.type || '附件'), 1)
              ], 8, _hoisted_12$9))
            }), 128))
          : ib("", true)
      ])
    ])
  ]))
}
}

};
const ArticleRow = /*#__PURE__*/_export_sfc(_sfc_main$g, [['__scopeId',"data-v-57abd410"]]);

const _hoisted_1$f = {
  class: "empty-icon",
  "aria-hidden": "true"
};
const _hoisted_2$f = { class: "empty-title" };
const _hoisted_3$d = {
  key: 0,
  class: "empty-desc"
};
const _hoisted_4$d = {
  key: 1,
  class: "empty-action"
};


const _sfc_main$f = {
  __name: 'EmptyState',
  props: {
  icon: { type: String, default: '🗂️' },
  title: { type: String, default: '暂无内容' },
  description: { type: String, default: '' },
  compact: { type: Boolean, default: false },
},
  setup(__props) {



return (_ctx, _cache) => {
  return (ie$1(), io("div", {
    class: Y$1(["empty-state", { compact: __props.compact }])
  }, [
    ih("div", _hoisted_1$f, eu(__props.icon), 1),
    ih("h3", _hoisted_2$f, eu(__props.title), 1),
    (__props.description)
      ? (ie$1(), io("p", _hoisted_3$d, eu(__props.description), 1))
      : ib("", true),
    (_ctx.$slots.default)
      ? (ie$1(), io("div", _hoisted_4$d, [
          lB(_ctx.$slots, "default", {}, undefined)
        ]))
      : ib("", true)
  ], 2))
}
}

};
const EmptyState = /*#__PURE__*/_export_sfc(_sfc_main$f, [['__scopeId',"data-v-0bff0ae5"]]);

const _hoisted_1$e = {
  class: "skeleton-list",
  "aria-hidden": "true"
};
const _hoisted_2$e = { class: "skeleton-main" };


const _sfc_main$e = {
  __name: 'SkeletonList',
  props: {
  rows: { type: Number, default: 6 },
},
  setup(__props) {



return (_ctx, _cache) => {
  return (ie$1(), io("div", _hoisted_1$e, [
    (ie$1(true), io(r8, null, lD(__props.rows, (index) => {
      return (ie$1(), io("div", {
        key: index,
        class: "skeleton-row"
      }, [
        _cache[1] || (_cache[1] = ih("div", { class: "skeleton skeleton-index" }, null, -1)),
        ih("div", _hoisted_2$e, [
          ih("div", {
            class: "skeleton skeleton-title",
            style: G$1({ width: `${52 + ((index * 13) % 34)}%` })
          }, null, 4),
          _cache[0] || (_cache[0] = ih("div", { class: "skeleton skeleton-meta" }, null, -1))
        ]),
        _cache[2] || (_cache[2] = ih("div", { class: "skeleton skeleton-star" }, null, -1))
      ]))
    }), 128))
  ]))
}
}

};
const SkeletonList = /*#__PURE__*/_export_sfc(_sfc_main$e, [['__scopeId',"data-v-d4fc11e7"]]);

const _hoisted_1$d = { class: "home" };
const _hoisted_2$d = { class: "hero" };
const _hoisted_3$c = { class: "container hero-inner" };
const _hoisted_4$c = { class: "hero-hot" };
const _hoisted_5$b = ["onClick"];
const _hoisted_6$b = {
  key: 0,
  class: "hero-stats"
};
const _hoisted_7$8 = { class: "hero-stat" };
const _hoisted_8$8 = { class: "hero-stat" };
const _hoisted_9$8 = { class: "hero-stat" };
const _hoisted_10$8 = { class: "section container" };
const _hoisted_11$8 = { class: "section-head" };
const _hoisted_12$8 = { class: "section-note" };
const _hoisted_13$8 = {
  key: 0,
  class: "notice notice-danger section-error"
};
const _hoisted_14$8 = {
  key: 1,
  class: "root-grid"
};
const _hoisted_15$8 = {
  key: 2,
  class: "root-grid"
};
const _hoisted_16$8 = { class: "root-card-top" };
const _hoisted_17$7 = {
  class: "root-icon",
  "aria-hidden": "true"
};
const _hoisted_18$6 = { class: "root-name" };
const _hoisted_19$6 = { class: "root-desc" };
const _hoisted_20$6 = { class: "root-foot" };
const _hoisted_21$6 = { class: "section section-latest" };
const _hoisted_22$6 = { class: "container" };
const _hoisted_23$6 = { class: "section-head" };
const _hoisted_24$6 = {
  key: 0,
  class: "notice notice-danger section-error"
};
const _hoisted_25$6 = {
  key: 1,
  class: "latest-card card"
};
const _hoisted_26$6 = {
  key: 0,
  class: "latest-list"
};
const _hoisted_27$6 = { class: "home-cta" };
const _hoisted_28$6 = { class: "container" };
const _hoisted_29$6 = { class: "cta-card" };
const _hoisted_30$6 = { class: "cta-actions" };


const _sfc_main$d = {
  __name: 'HomeView',
  setup(__props) {

const router = Et();

const topics = tk([]);
const topicsLoading = tk(true);
const topicsError = tk('');
const stats = tk(null);

const latest = tk([]);
const latestLoading = tk(true);
const latestError = tk('');

const keyword = tk('');
const hotKeywords = ['论文写作', '导师', '博士就业', '基金申请'];

async function loadTopics() {
  topicsLoading.value = true;
  topicsError.value = '';
  try {
    const [list, taxonomy] = await Promise.all([api.getTopics(), api.getTaxonomy()]);
    topics.value = list;
    stats.value = taxonomy.stats || null;
  } catch (error) {
    topicsError.value = error?.message || '专题加载失败';
  } finally {
    topicsLoading.value = false;
  }
}

async function loadLatest() {
  latestLoading.value = true;
  latestError.value = '';
  try {
    latest.value = await api.getLatestArticles({ limit: 8 });
  } catch (error) {
    latestError.value = error?.message || '最新收录加载失败';
  } finally {
    latestLoading.value = false;
  }
}

function submitSearch() {
  const q = keyword.value.trim();
  router.push({ path: '/search', query: q ? { q } : {} });
}

function searchHot(word) {
  keyword.value = word;
  router.push({ path: '/search', query: { q: word } });
}

lx(() => {
  loadTopics();
  loadLatest();
});

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (ie$1(), io("div", _hoisted_1$d, [
    ih("section", _hoisted_2$d, [
      _cache[11] || (_cache[11] = ih("div", {
        class: "hero-decor",
        "aria-hidden": "true"
      }, null, -1)),
      ih("div", _hoisted_3$c, [
        _cache[10] || (_cache[10] = iy("<div class=\"hero-eyebrow\" data-v-8b7946b9><span class=\"hero-eyebrow-dot\" data-v-8b7946b9></span> PhD · 博士修行 <span class=\"hero-eyebrow-sep\" data-v-8b7946b9>/</span> doing the PhD </div><h1 class=\"hero-title\" data-v-8b7946b9> 读博如修行，<br class=\"hero-br\" data-v-8b7946b9><span class=\"hero-title-accent\" data-v-8b7946b9>日日见功夫。</span></h1><p class=\"hero-subtitle\" data-v-8b7946b9> 读博需要沉下心来，面对反复试错和暂时没有结果。每天读文献、做实验、改论文，久而久之，就会变成发现问题、分析问题和解决问题的能力。 </p>", 3)),
        ih("form", {
          class: "hero-search",
          role: "search",
          onSubmit: s_(submitSearch, ["prevent"])
        }, [
          _cache[1] || (_cache[1] = ih("svg", {
            class: "hero-search-icon",
            viewBox: "0 0 24 24",
            width: "20",
            height: "20",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            ih("circle", {
              cx: "11",
              cy: "11",
              r: "7"
            }),
            ih("path", { d: "M20 20l-3.2-3.2" })
          ], -1)),
          _cache[2] || (_cache[2] = ih("label", {
            class: "sr-only",
            for: "hero-search-input"
          }, "搜索文章", -1)),
          nf(ih("input", {
            id: "hero-search-input",
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
            type: "search",
            class: "hero-search-input",
            placeholder: "搜索文章标题、来源或链接，例如「论文写作」",
            autocomplete: "off"
          }, null, 512), [
            [si, keyword.value]
          ]),
          _cache[3] || (_cache[3] = ih("button", {
            type: "submit",
            class: "btn btn-primary hero-search-btn"
          }, "搜索", -1))
        ], 32),
        ih("div", _hoisted_4$c, [
          _cache[4] || (_cache[4] = ih("span", { class: "hero-hot-label" }, "试试", -1)),
          (ie$1(), io(r8, null, lD(hotKeywords, (word) => {
            return ih("button", {
              key: word,
              type: "button",
              class: "hero-hot-word",
              onClick: $event => (searchHot(word))
            }, eu(word), 9, _hoisted_5$b)
          }), 64))
        ]),
        (stats.value)
          ? (ie$1(), io("div", _hoisted_6$b, [
              ih("div", _hoisted_7$8, [
                ih("strong", null, eu(stats.value.roots || 8), 1),
                _cache[5] || (_cache[5] = ih("span", null, "大栏目", -1))
              ]),
              _cache[8] || (_cache[8] = ih("span", {
                class: "hero-stat-divider",
                "aria-hidden": "true"
              }, null, -1)),
              ih("div", _hoisted_8$8, [
                ih("strong", null, eu(stats.value.totalNodes || '—'), 1),
                _cache[6] || (_cache[6] = ih("span", null, "细分栏目", -1))
              ]),
              _cache[9] || (_cache[9] = ih("span", {
                class: "hero-stat-divider",
                "aria-hidden": "true"
              }, null, -1)),
              ih("div", _hoisted_9$8, [
                ih("strong", null, eu(stats.value.articles || '—'), 1),
                _cache[7] || (_cache[7] = ih("span", null, "精选文章", -1))
              ])
            ]))
          : ib("", true)
      ])
    ]),
    ih("section", _hoisted_10$8, [
      ih("div", _hoisted_11$8, [
        _cache[12] || (_cache[12] = ih("div", null, [
          ih("h2", { class: "section-title" }, "专题"),
          ih("p", { class: "section-subtitle" }, "四个精选专题，换一个角度看读博路上的故事与经验。")
        ], -1)),
        ih("span", _hoisted_12$8, "共 " + eu(topics.value.length) + " 个专题", 1)
      ]),
      (topicsError.value)
        ? (ie$1(), io("div", _hoisted_13$8, [
            ih("span", null, eu(topicsError.value), 1),
            ih("button", {
              type: "button",
              class: "btn btn-sm",
              onClick: loadTopics
            }, "重试")
          ]))
        : (topicsLoading.value)
          ? (ie$1(), io("div", _hoisted_14$8, [
              (ie$1(), io(r8, null, lD(4, (index) => {
                return ih("div", {
                  key: index,
                  class: "root-card skeleton-card"
                }, [...(_cache[13] || (_cache[13] = [
                  iy("<div class=\"skeleton skeleton-icon\" data-v-8b7946b9></div><div class=\"skeleton skeleton-title\" data-v-8b7946b9></div><div class=\"skeleton skeleton-line\" data-v-8b7946b9></div><div class=\"skeleton skeleton-line short\" data-v-8b7946b9></div><div class=\"skeleton skeleton-foot\" data-v-8b7946b9></div>", 5)
                ]))])
              }), 64))
            ]))
          : (ie$1(), io("div", _hoisted_15$8, [
              (ie$1(true), io(r8, null, lD(topics.value, (topic) => {
                return (ie$1(), is(_component_router_link, {
                  key: topic.id,
                  to: `/topic/${topic.slug}`,
                  class: "root-card"
                }, {
                  default: nc(() => [
                    ih("div", _hoisted_16$8, [
                      ih("span", _hoisted_17$7, eu(topic.icon), 1),
                      _cache[14] || (_cache[14] = ih("span", {
                        class: "root-arrow",
                        "aria-hidden": "true"
                      }, "↗", -1))
                    ]),
                    ih("h3", _hoisted_18$6, eu(topic.name), 1),
                    ih("p", _hoisted_19$6, eu(topic.description), 1),
                    ih("div", _hoisted_20$6, [
                      ih("span", null, eu(topic.empty ? '内容整理中' : `${topic.articleCount} 篇文章`), 1),
                      _cache[15] || (_cache[15] = ih("span", { class: "root-more" }, "进入专题", -1))
                    ])
                  ]),
                  _: 2
                }, 1032, ["to"]))
              }), 128))
            ]))
    ]),
    ih("section", _hoisted_21$6, [
      ih("div", _hoisted_22$6, [
        ih("div", _hoisted_23$6, [
          _cache[17] || (_cache[17] = ih("div", null, [
            ih("h2", { class: "section-title" }, "最新收录"),
            ih("p", { class: "section-subtitle" }, "按文章日期排出的最近收录，点星标可以随手收藏。")
          ], -1)),
          ig(_component_router_link, {
            to: "/search",
            class: "section-link"
          }, {
            default: nc(() => [...(_cache[16] || (_cache[16] = [
              i_("去搜索更多 ", -1),
              ih("span", { "aria-hidden": "true" }, "→", -1)
            ]))]),
            _: 1
          })
        ]),
        (latestError.value)
          ? (ie$1(), io("div", _hoisted_24$6, [
              ih("span", null, eu(latestError.value), 1),
              ih("button", {
                type: "button",
                class: "btn btn-sm",
                onClick: loadLatest
              }, "重试")
            ]))
          : (ie$1(), io("div", _hoisted_25$6, [
              (latestLoading.value)
                ? (ie$1(), is(SkeletonList, {
                    key: 0,
                    rows: 6
                  }))
                : (ie$1(), io(r8, { key: 1 }, [
                    (latest.value.length)
                      ? (ie$1(), io("ul", _hoisted_26$6, [
                          (ie$1(true), io(r8, null, lD(latest.value, (article, index) => {
                            return (ie$1(), is(ArticleRow, {
                              key: article.id,
                              article: article,
                              index: index + 1
                            }, null, 8, ["article", "index"]))
                          }), 128))
                        ]))
                      : (ie$1(), is(EmptyState, {
                          key: 1,
                          icon: "📚",
                          title: "还没有收录文章",
                          description: "数据正在整理中，稍后再来看看。",
                          compact: ""
                        }))
                  ], 64))
            ]))
      ])
    ]),
    ih("section", _hoisted_27$6, [
      ih("div", _hoisted_28$6, [
        ih("div", _hoisted_29$6, [
          _cache[20] || (_cache[20] = ih("div", null, [
            ih("h2", null, "读到一篇好文章？推荐给更多人"),
            ih("p", null, "把你觉得值得反复读的文章投递进来，审核通过后会进入对应栏目。")
          ], -1)),
          ih("div", _hoisted_30$6, [
            ig(_component_router_link, {
              to: "/submit",
              class: "btn btn-primary btn-lg"
            }, {
              default: nc(() => [...(_cache[18] || (_cache[18] = [
                i_("投稿推荐", -1)
              ]))]),
              _: 1
            }),
            ig(_component_router_link, {
              to: "/search",
              class: "btn btn-lg"
            }, {
              default: nc(() => [...(_cache[19] || (_cache[19] = [
                i_("先逛逛", -1)
              ]))]),
              _: 1
            })
          ])
        ])
      ])
    ])
  ]))
}
}

};
const HomeView = /*#__PURE__*/_export_sfc(_sfc_main$d, [['__scopeId',"data-v-8b7946b9"]]);

const _hoisted_1$c = {
  key: 0,
  class: "pagination",
  "aria-label": "分页导航"
};
const _hoisted_2$c = ["disabled"];
const _hoisted_3$b = {
  key: 0,
  class: "page-ellipsis",
  "aria-hidden": "true"
};
const _hoisted_4$b = ["aria-current", "onClick"];
const _hoisted_5$a = ["disabled"];
const _hoisted_6$a = { class: "page-summary" };


const _sfc_main$c = {
  __name: 'Pagination',
  props: {
  page: { type: Number, default: 1 },
  totalPages: { type: Number, default: 1 },
  total: { type: Number, default: null },
},
  emits: ['change'],
  setup(__props, { emit: __emit }) {

const props = __props;
const emit = __emit;

const pages = iK(() => {
  const total = props.totalPages;
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const current = props.page;
  const wanted = new Set([1, total, current - 1, current, current + 1]);
  if (current <= 4) {
    wanted.add(2);
    wanted.add(3);
    wanted.add(4);
    wanted.add(5);
  }
  if (current >= total - 3) {
    wanted.add(total - 1);
    wanted.add(total - 2);
    wanted.add(total - 3);
    wanted.add(total - 4);
  }
  const sorted = [...wanted].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const result = [];
  sorted.forEach((p, index) => {
    if (index > 0 && p - sorted[index - 1] > 1) result.push('ellipsis-' + p);
    result.push(p);
  });
  return result
});

function go(target) {
  if (target < 1 || target > props.totalPages || target === props.page) return
  emit('change', target);
}

return (_ctx, _cache) => {
  return (__props.totalPages > 1)
    ? (ie$1(), io("nav", _hoisted_1$c, [
        ih("button", {
          type: "button",
          class: "page-btn page-arrow",
          disabled: __props.page <= 1,
          "aria-label": "上一页",
          onClick: _cache[0] || (_cache[0] = $event => (go(__props.page - 1)))
        }, [...(_cache[2] || (_cache[2] = [
          ih("svg", {
            viewBox: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          }, [
            ih("path", { d: "M15 6l-6 6 6 6" })
          ], -1),
          ih("span", { class: "arrow-text" }, "上一页", -1)
        ]))], 8, _hoisted_2$c),
        (ie$1(true), io(r8, null, lD(pages.value, (item) => {
          return (ie$1(), io(r8, { key: item }, [
            (typeof item === 'string')
              ? (ie$1(), io("span", _hoisted_3$b, "…"))
              : (ie$1(), io("button", {
                  key: 1,
                  type: "button",
                  class: Y$1(["page-btn", { active: item === __props.page }]),
                  "aria-current": item === __props.page ? 'page' : undefined,
                  onClick: $event => (go(item))
                }, eu(item), 11, _hoisted_4$b))
          ], 64))
        }), 128)),
        ih("button", {
          type: "button",
          class: "page-btn page-arrow",
          disabled: __props.page >= __props.totalPages,
          "aria-label": "下一页",
          onClick: _cache[1] || (_cache[1] = $event => (go(__props.page + 1)))
        }, [...(_cache[3] || (_cache[3] = [
          ih("span", { class: "arrow-text" }, "下一页", -1),
          ih("svg", {
            viewBox: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          }, [
            ih("path", { d: "M9 6l6 6-6 6" })
          ], -1)
        ]))], 8, _hoisted_5$a),
        ih("span", _hoisted_6$a, [
          i_("第 " + eu(__props.page) + " / " + eu(__props.totalPages) + " 页", 1),
          (__props.total != null)
            ? (ie$1(), io(r8, { key: 0 }, [
                i_(" · 共 " + eu(__props.total) + " 条", 1)
              ], 64))
            : ib("", true)
        ])
      ]))
    : ib("", true)
}
}

};
const Pagination = /*#__PURE__*/_export_sfc(_sfc_main$c, [['__scopeId',"data-v-847cd2d1"]]);

const _hoisted_1$b = { class: "page category-page" };
const _hoisted_2$b = { class: "container" };
const _hoisted_3$a = {
  class: "breadcrumb",
  "aria-label": "面包屑导航"
};
const _hoisted_4$a = {
  key: 0,
  class: "crumb-current",
  "aria-current": "page"
};
const _hoisted_5$9 = {
  key: 0,
  class: "cat-skeleton"
};
const _hoisted_6$9 = {
  key: 1,
  class: "notice notice-danger cat-error"
};
const _hoisted_7$7 = { class: "cat-head" };
const _hoisted_8$7 = { class: "cat-head-main" };
const _hoisted_9$7 = {
  class: "cat-icon",
  "aria-hidden": "true"
};
const _hoisted_10$7 = { class: "cat-info" };
const _hoisted_11$7 = { class: "cat-title-row" };
const _hoisted_12$7 = { class: "page-title" };
const _hoisted_13$7 = { class: "badge badge-neutral" };
const _hoisted_14$7 = {
  key: 0,
  class: "cat-desc"
};
const _hoisted_15$7 = { class: "cat-path" };
const _hoisted_16$7 = {
  key: 0,
  class: "cat-path-sep"
};
const _hoisted_17$6 = { class: "cat-subscribe" };
const _hoisted_18$5 = ["aria-pressed", "disabled"];
const _hoisted_19$5 = {
  key: 0,
  viewBox: "0 0 24 24",
  width: "16",
  height: "16",
  fill: "currentColor",
  "aria-hidden": "true"
};
const _hoisted_20$5 = {
  key: 1,
  viewBox: "0 0 24 24",
  width: "16",
  height: "16",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.8",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "aria-hidden": "true"
};
const _hoisted_21$5 = { class: "sub-hint" };
const _hoisted_22$5 = {
  key: 0,
  class: "children-section"
};
const _hoisted_23$5 = { class: "children-head" };
const _hoisted_24$5 = { class: "children-note" };
const _hoisted_25$5 = { class: "child-chips" };
const _hoisted_26$5 = { class: "child-chip-name" };
const _hoisted_27$5 = { class: "child-chip-count" };
const _hoisted_28$5 = { class: "article-head" };
const _hoisted_29$5 = {
  key: 0,
  class: "article-head-count"
};
const _hoisted_30$5 = {
  key: 0,
  class: "notice notice-danger section-error"
};
const _hoisted_31$5 = {
  key: 1,
  class: "card article-card"
};
const _hoisted_32$5 = { class: "card article-card" };
const _hoisted_33$5 = { class: "article-list" };

const PAGE_SIZE$2 = 20;


const _sfc_main$b = {
  __name: 'CategoryView',
  setup(__props) {

const route = Dt();
const { currentUser } = useAuth();
const { ensureAuth } = useAuthGate();
const toast = useToast();

const info = tk(null);
const infoLoading = tk(true);
const infoError = tk('');
const notFound = tk(false);

const articles = tk([]);
const articlesLoading = tk(false);
const articlesError = tk('');
const page = tk(1);
const total = tk(0);
const totalPages = tk(1);

const subscription = tk({
  authenticated: false,
  leafIds: [],
  channel: 'email',
  email: '',
  phone: '',
  contact: '',
});
const subBusy = tk(false);

const listTopRef = tk(null);

const node = iK(() => info.value?.node || null);
const leafIds = iK(() => info.value?.leafIds || []);
const currentLeafSet = iK(() => new Set(subscription.value.leafIds || []));
const subscribedCount = iK(
  () => leafIds.value.filter((id) => currentLeafSet.value.has(id)).length,
);
const allSubscribed = iK(
  () => leafIds.value.length > 0 && subscribedCount.value === leafIds.value.length,
);
const isPartial = iK(
  () => subscribedCount.value > 0 && subscribedCount.value < leafIds.value.length,
);
const subscribeLabel = iK(() => {
  if (allSubscribed.value) return '已订阅本栏目'
  if (!currentUser.value) return '订阅本栏目'
  return '订阅本栏目'
});
const subscribeHint = iK(() => {
  if (!currentUser.value) return '登录后可订阅栏目；后台接入后，栏目更新会按你选择的方式通知。'
  if (allSubscribed.value) {
    return `已订阅本栏目全部 ${leafIds.value.length} 个末级栏目，可在「我的订阅」中调整。`
  }
  if (isPartial.value) {
    return `已订阅 ${subscribedCount.value} / ${leafIds.value.length} 个末级栏目，点击补全订阅。后台接入后生效。`
  }
  return '订阅后会按末级栏目记录，可在「我的订阅」中调整通知方式。后台接入后生效。'
});

async function loadInfo() {
  infoLoading.value = true;
  infoError.value = '';
  notFound.value = false;
  const slug = route.params.slug;
  try {
    const result = await api.getCategoryInfo(slug);
    if (!result) {
      notFound.value = true;
      info.value = null;
      return
    }
    info.value = result;
  } catch (error) {
    infoError.value = error?.message || '栏目信息加载失败';
  } finally {
    infoLoading.value = false;
  }
}

async function loadArticles(targetPage = page.value) {
  if (!info.value) return
  articlesLoading.value = true;
  articlesError.value = '';
  try {
    const result = await api.getArticles({
      nodeId: info.value.node.id,
      page: targetPage,
      pageSize: PAGE_SIZE$2,
    });
    articles.value = result.items;
    page.value = result.page;
    total.value = result.total;
    totalPages.value = result.totalPages;
  } catch (error) {
    articlesError.value = error?.message || '文章列表加载失败';
  } finally {
    articlesLoading.value = false;
  }
}

async function loadSubscription() {
  if (!currentUser.value) {
    subscription.value = {
      authenticated: false,
      leafIds: [],
      channel: 'email',
      email: '',
      phone: '',
      contact: '',
    };
    return
  }
  try {
    subscription.value = await api.subscriptions.get();
  } catch (error) {
    // Keep the local snapshot; the subscribe action will surface real errors.
  }
}

async function loadAll() {
  page.value = 1;
  articles.value = [];
  total.value = 0;
  totalPages.value = 1;
  await loadInfo();
  if (notFound.value || !info.value) return
  await Promise.all([loadArticles(1), loadSubscription()]);
}

async function toggleSubscription() {
  if (!info.value || subBusy.value) return
  subBusy.value = true;
  try {
    const current = await api.subscriptions.get();
    const selected = new Set(current.leafIds || []);
    const all = leafIds.value;
    const allCurrently = all.every((id) => selected.has(id));
    if (allCurrently) {
      all.forEach((id) => selected.delete(id));
    } else {
      all.forEach((id) => selected.add(id));
    }
    // If the saved channel has no contact (e.g. phone-only account), fall back gracefully.
    let channel = current.channel;
    if (!current.contact) {
      channel = current.email ? 'email' : current.phone ? 'phone' : channel;
    }
    const saved = await api.subscriptions.save({ leafIds: [...selected], channel });
    subscription.value = saved;
    if (allCurrently) {
      toast.success('已取消本栏目订阅');
    } else if (isPartial.value) {
      toast.success(`已订阅本栏目（${subscribedCount.value}/${leafIds.value.length} 个末级栏目）`);
    } else {
      toast.success('已订阅本栏目');
    }
  } catch (error) {
    toast.error(error?.message || '订阅操作失败，请稍后再试');
  } finally {
    subBusy.value = false;
  }
}

function handleSubscribe() {
  ensureAuth(toggleSubscription);
}

async function changePage(nextPage) {
  page.value = nextPage;
  await loadArticles(nextPage);
  if (listTopRef.value) {
    const top = listTopRef.value.getBoundingClientRect().top + window.scrollY - 130;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }
}

nS(
  () => route.params.slug,
  () => {
    loadAll();
  },
);

nS(
  () => currentUser.value?.id,
  async (id) => {
    if (id) await loadSubscription();
    else {
      subscription.value = {
        authenticated: false,
        leafIds: [],
        channel: 'email',
        email: '',
        phone: '',
        contact: '',
      };
    }
  },
);

lx(loadAll);

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (ie$1(), io("div", _hoisted_1$b, [
    ih("div", _hoisted_2$b, [
      ih("nav", _hoisted_3$a, [
        ig(_component_router_link, {
          to: "/",
          class: "crumb-link"
        }, {
          default: nc(() => [...(_cache[1] || (_cache[1] = [
            i_("首页", -1)
          ]))]),
          _: 1
        }),
        (info.value?.path?.length)
          ? (ie$1(true), io(r8, { key: 0 }, lD(info.value.path, (item, index) => {
              return (ie$1(), io(r8, {
                key: item.id
              }, [
                _cache[2] || (_cache[2] = ih("span", {
                  class: "crumb-sep",
                  "aria-hidden": "true"
                }, "/", -1)),
                (index === info.value.path.length - 1)
                  ? (ie$1(), io("span", _hoisted_4$a, eu(item.name), 1))
                  : (ie$1(), is(_component_router_link, {
                      key: 1,
                      to: `/category/${item.slug}`,
                      class: "crumb-link"
                    }, {
                      default: nc(() => [
                        i_(eu(item.name), 1)
                      ]),
                      _: 2
                    }, 1032, ["to"]))
              ], 64))
            }), 128))
          : ib("", true)
      ]),
      (infoLoading.value)
        ? (ie$1(), io("div", _hoisted_5$9, [...(_cache[3] || (_cache[3] = [
            ih("div", { class: "skeleton cat-skeleton-title" }, null, -1),
            ih("div", { class: "skeleton cat-skeleton-desc" }, null, -1),
            ih("div", { class: "skeleton cat-skeleton-line" }, null, -1)
          ]))]))
        : (infoError.value)
          ? (ie$1(), io("div", _hoisted_6$9, [
              ih("span", null, eu(infoError.value), 1),
              ih("button", {
                type: "button",
                class: "btn btn-sm",
                onClick: loadAll
              }, "重试")
            ]))
          : (notFound.value || !node.value)
            ? (ie$1(), is(EmptyState, {
                key: 2,
                icon: "🧭",
                title: "栏目不存在",
                description: "这个栏目可能已被移动或链接有误，可以回到首页从大栏目继续浏览。"
              }, {
                default: nc(() => [
                  ig(_component_router_link, {
                    to: "/",
                    class: "btn btn-primary"
                  }, {
                    default: nc(() => [...(_cache[4] || (_cache[4] = [
                      i_("返回首页", -1)
                    ]))]),
                    _: 1
                  })
                ]),
                _: 1
              }))
            : (ie$1(), io(r8, { key: 3 }, [
                ih("header", _hoisted_7$7, [
                  ih("div", _hoisted_8$7, [
                    ih("span", _hoisted_9$7, eu(node.value.icon || '📁'), 1),
                    ih("div", _hoisted_10$7, [
                      ih("div", _hoisted_11$7, [
                        ih("h1", _hoisted_12$7, eu(node.value.name), 1),
                        ih("span", _hoisted_13$7, eu(node.value.articleCount) + " 篇文章", 1)
                      ]),
                      (node.value.description)
                        ? (ie$1(), io("p", _hoisted_14$7, eu(node.value.description), 1))
                        : ib("", true),
                      ih("p", _hoisted_15$7, [
                        (ie$1(true), io(r8, null, lD(info.value.path, (item, index) => {
                          return (ie$1(), io(r8, {
                            key: item.id
                          }, [
                            (index > 0)
                              ? (ie$1(), io("span", _hoisted_16$7, "·"))
                              : ib("", true),
                            i_(eu(item.name), 1)
                          ], 64))
                        }), 128))
                      ])
                    ])
                  ]),
                  ih("div", _hoisted_17$6, [
                    ih("button", {
                      type: "button",
                      class: Y$1(["btn subscribe-btn", allSubscribed.value ? 'btn-soft' : 'btn-primary']),
                      "aria-pressed": allSubscribed.value,
                      disabled: subBusy.value,
                      onClick: handleSubscribe
                    }, [
                      (allSubscribed.value)
                        ? (ie$1(), io("svg", _hoisted_19$5, [...(_cache[5] || (_cache[5] = [
                            ih("path", { d: "M12 22a2.2 2.2 0 002.1-1.6h-4.2A2.2 2.2 0 0012 22zm7-6v-5a7 7 0 10-14 0v5l-1.8 1.8v.7h17.6v-.7L19 16z" }, null, -1)
                          ]))]))
                        : (ie$1(), io("svg", _hoisted_20$5, [...(_cache[6] || (_cache[6] = [
                            ih("path", { d: "M18 8a6 6 0 00-12 0c0 7-3 8-3 8h18s-3-1-3-8M13.7 21a2 2 0 01-3.4 0" }, null, -1)
                          ]))])),
                      i_(" " + eu(subBusy.value ? '处理中…' : subscribeLabel.value), 1)
                    ], 10, _hoisted_18$5),
                    ih("p", _hoisted_21$5, eu(subscribeHint.value), 1)
                  ])
                ]),
                (node.value.children && node.value.children.length)
                  ? (ie$1(), io("section", _hoisted_22$5, [
                      ih("div", _hoisted_23$5, [
                        _cache[7] || (_cache[7] = ih("h2", { class: "children-title" }, "子栏目", -1)),
                        ih("span", _hoisted_24$5, eu(node.value.children.length) + " 个", 1)
                      ]),
                      ih("div", _hoisted_25$5, [
                        (ie$1(true), io(r8, null, lD(node.value.children, (child) => {
                          return (ie$1(), is(_component_router_link, {
                            key: child.id,
                            to: `/category/${child.slug}`,
                            class: "child-chip"
                          }, {
                            default: nc(() => [
                              ih("span", _hoisted_26$5, eu(child.name), 1),
                              ih("span", _hoisted_27$5, eu(child.articleCount), 1)
                            ]),
                            _: 2
                          }, 1032, ["to"]))
                        }), 128))
                      ])
                    ]))
                  : ib("", true),
                ih("section", {
                  ref_key: "listTopRef",
                  ref: listTopRef,
                  class: "article-section"
                }, [
                  ih("div", _hoisted_28$5, [
                    _cache[8] || (_cache[8] = ih("h2", { class: "section-title" }, "文章列表", -1)),
                    (total.value)
                      ? (ie$1(), io("span", _hoisted_29$5, "共 " + eu(total.value) + " 篇 · 第 " + eu(page.value) + " / " + eu(totalPages.value) + " 页", 1))
                      : ib("", true)
                  ]),
                  (articlesError.value)
                    ? (ie$1(), io("div", _hoisted_30$5, [
                        ih("span", null, eu(articlesError.value), 1),
                        ih("button", {
                          type: "button",
                          class: "btn btn-sm",
                          onClick: _cache[0] || (_cache[0] = $event => (loadArticles(page.value)))
                        }, "重试")
                      ]))
                    : (articlesLoading.value)
                      ? (ie$1(), io("div", _hoisted_31$5, [
                          ig(SkeletonList, { rows: 8 })
                        ]))
                      : (articles.value.length === 0)
                        ? (ie$1(), is(EmptyState, {
                            key: 2,
                            icon: "📭",
                            title: "暂无内容",
                            description: "这个栏目暂时还没有收录文章，去看看其他栏目吧。"
                          }, {
                            default: nc(() => [
                              ig(_component_router_link, {
                                to: "/",
                                class: "btn btn-primary"
                              }, {
                                default: nc(() => [...(_cache[9] || (_cache[9] = [
                                  i_("浏览其他栏目", -1)
                                ]))]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }))
                        : (ie$1(), io(r8, { key: 3 }, [
                            ih("div", _hoisted_32$5, [
                              ih("ul", _hoisted_33$5, [
                                (ie$1(true), io(r8, null, lD(articles.value, (article, index) => {
                                  return (ie$1(), is(ArticleRow, {
                                    key: article.id,
                                    article: article,
                                    index: (page.value - 1) * PAGE_SIZE$2 + index + 1
                                  }, null, 8, ["article", "index"]))
                                }), 128))
                              ])
                            ]),
                            ig(Pagination, {
                              page: page.value,
                              "total-pages": totalPages.value,
                              total: total.value,
                              onChange: changePage
                            }, null, 8, ["page", "total-pages", "total"])
                          ], 64))
                ], 512)
              ], 64))
    ])
  ]))
}
}

};
const CategoryView = /*#__PURE__*/_export_sfc(_sfc_main$b, [['__scopeId',"data-v-7c059448"]]);

const _hoisted_1$a = { class: "container topic-page" };
const _hoisted_2$a = {
  class: "breadcrumb",
  "aria-label": "面包屑"
};
const _hoisted_3$9 = { class: "crumb-current" };
const _hoisted_4$9 = {
  key: 0,
  class: "topic-skeleton"
};
const _hoisted_5$8 = {
  key: 1,
  class: "notice notice-danger section-error"
};
const _hoisted_6$8 = { class: "topic-head" };
const _hoisted_7$6 = {
  class: "topic-icon",
  "aria-hidden": "true"
};
const _hoisted_8$6 = { class: "topic-info" };
const _hoisted_9$6 = { class: "page-title" };
const _hoisted_10$6 = {
  key: 0,
  class: "topic-desc"
};
const _hoisted_11$6 = { class: "topic-meta" };
const _hoisted_12$6 = { class: "article-head" };
const _hoisted_13$6 = {
  key: 0,
  class: "article-head-count"
};
const _hoisted_14$6 = {
  key: 0,
  class: "notice notice-danger section-error"
};
const _hoisted_15$6 = {
  key: 1,
  class: "card article-card"
};
const _hoisted_16$6 = { class: "card article-card" };
const _hoisted_17$5 = { class: "article-list" };

const PAGE_SIZE$1 = 20;


const _sfc_main$a = {
  __name: 'TopicView',
  setup(__props) {

const route = Dt();
const topic = tk(null);
const topicLoading = tk(true);
const topicError = tk('');
const notFound = tk(false);

const articles = tk([]);
const articlesLoading = tk(false);
const articlesError = tk('');
const page = tk(1);
const total = tk(0);
const totalPages = tk(1);

const listTopRef = tk(null);
const isNotFound = iK(() => notFound.value || !topic.value);

async function loadTopic() {
  topicLoading.value = true;
  topicError.value = '';
  notFound.value = false;
  try {
    const result = await api.getTopicInfo(route.params.slug);
    if (!result) {
      notFound.value = true;
      topic.value = null;
      return
    }
    topic.value = result;
  } catch (error) {
    topicError.value = error?.message || '专题信息加载失败';
  } finally {
    topicLoading.value = false;
  }
}

async function loadArticles(targetPage = page.value) {
  if (!topic.value) return
  articlesLoading.value = true;
  articlesError.value = '';
  try {
    const result = await api.getTopicArticles({
      slug: topic.value.slug,
      page: targetPage,
      pageSize: PAGE_SIZE$1,
    });
    articles.value = result.items;
    page.value = result.page;
    total.value = result.total;
    totalPages.value = result.totalPages;
  } catch (error) {
    articlesError.value = error?.message || '文章列表加载失败';
  } finally {
    articlesLoading.value = false;
  }
}

async function loadAll() {
  page.value = 1;
  articles.value = [];
  total.value = 0;
  totalPages.value = 1;
  await loadTopic();
  if (notFound.value || !topic.value) return
  await loadArticles(1);
}

async function changePage(nextPage) {
  page.value = nextPage;
  await loadArticles(nextPage);
  if (listTopRef.value) {
    const top = listTopRef.value.getBoundingClientRect().top + window.scrollY - 130;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }
}

nS(
  () => route.params.slug,
  () => {
    loadAll();
  },
);

lx(loadAll);

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (ie$1(), io("div", _hoisted_1$a, [
    ih("nav", _hoisted_2$a, [
      ig(_component_router_link, {
        to: "/",
        class: "crumb-link"
      }, {
        default: nc(() => [...(_cache[1] || (_cache[1] = [
          i_("首页", -1)
        ]))]),
        _: 1
      }),
      _cache[3] || (_cache[3] = ih("span", { class: "crumb-sep" }, "/", -1)),
      _cache[4] || (_cache[4] = ih("span", { class: "crumb-current" }, "专题", -1)),
      (topic.value)
        ? (ie$1(), io(r8, { key: 0 }, [
            _cache[2] || (_cache[2] = ih("span", { class: "crumb-sep" }, "/", -1)),
            ih("span", _hoisted_3$9, eu(topic.value.name), 1)
          ], 64))
        : ib("", true)
    ]),
    (topicLoading.value)
      ? (ie$1(), io("div", _hoisted_4$9, [...(_cache[5] || (_cache[5] = [
          iy("<div class=\"skeleton topic-skeleton-icon\" data-v-04223950></div><div class=\"topic-skeleton-body\" data-v-04223950><div class=\"skeleton topic-skeleton-title\" data-v-04223950></div><div class=\"skeleton topic-skeleton-desc\" data-v-04223950></div><div class=\"skeleton topic-skeleton-line\" data-v-04223950></div></div>", 2)
        ]))]))
      : (topicError.value)
        ? (ie$1(), io("div", _hoisted_5$8, [
            ih("span", null, eu(topicError.value), 1),
            ih("button", {
              type: "button",
              class: "btn btn-sm",
              onClick: loadAll
            }, "重试")
          ]))
        : (isNotFound.value)
          ? (ie$1(), is(EmptyState, {
              key: 2,
              icon: "🧭",
              title: "专题不存在",
              description: "这个专题可能已被移除或链接有误，可以回到首页继续浏览。"
            }, {
              default: nc(() => [
                ig(_component_router_link, {
                  to: "/",
                  class: "btn btn-primary"
                }, {
                  default: nc(() => [...(_cache[6] || (_cache[6] = [
                    i_("返回首页", -1)
                  ]))]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : (ie$1(), io(r8, { key: 3 }, [
              ih("header", _hoisted_6$8, [
                ih("span", _hoisted_7$6, eu(topic.value.icon || '✨'), 1),
                ih("div", _hoisted_8$6, [
                  ih("h1", _hoisted_9$6, eu(topic.value.name), 1),
                  (topic.value.description)
                    ? (ie$1(), io("p", _hoisted_10$6, eu(topic.value.description), 1))
                    : ib("", true),
                  ih("p", _hoisted_11$6, eu(topic.value.empty ? '内容整理中' : `共 ${topic.value.articleCount} 篇文章`), 1)
                ])
              ]),
              ih("section", {
                ref_key: "listTopRef",
                ref: listTopRef,
                class: "article-section"
              }, [
                ih("div", _hoisted_12$6, [
                  _cache[7] || (_cache[7] = ih("h2", { class: "section-title" }, "文章列表", -1)),
                  (total.value)
                    ? (ie$1(), io("span", _hoisted_13$6, "共 " + eu(total.value) + " 篇 · 第 " + eu(page.value) + " / " + eu(totalPages.value) + " 页", 1))
                    : ib("", true)
                ]),
                (articlesError.value)
                  ? (ie$1(), io("div", _hoisted_14$6, [
                      ih("span", null, eu(articlesError.value), 1),
                      ih("button", {
                        type: "button",
                        class: "btn btn-sm",
                        onClick: _cache[0] || (_cache[0] = $event => (loadArticles(page.value)))
                      }, "重试")
                    ]))
                  : (articlesLoading.value)
                    ? (ie$1(), io("div", _hoisted_15$6, [
                        ig(SkeletonList, { rows: 8 })
                      ]))
                    : (articles.value.length === 0)
                      ? (ie$1(), is(EmptyState, {
                          key: 2,
                          icon: "🗂️",
                          title: topic.value.empty ? '内容整理中' : '暂无内容',
                          description: "这个专题的内容还在整理，可以先去看看其他专题。"
                        }, {
                          default: nc(() => [
                            ig(_component_router_link, {
                              to: "/",
                              class: "btn btn-primary"
                            }, {
                              default: nc(() => [...(_cache[8] || (_cache[8] = [
                                i_("返回首页", -1)
                              ]))]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["title"]))
                      : (ie$1(), io(r8, { key: 3 }, [
                          ih("div", _hoisted_16$6, [
                            ih("ul", _hoisted_17$5, [
                              (ie$1(true), io(r8, null, lD(articles.value, (article, index) => {
                                return (ie$1(), is(ArticleRow, {
                                  key: article.id,
                                  article: article,
                                  index: (page.value - 1) * PAGE_SIZE$1 + index + 1
                                }, null, 8, ["article", "index"]))
                              }), 128))
                            ])
                          ]),
                          ig(Pagination, {
                            page: page.value,
                            "total-pages": totalPages.value,
                            total: total.value,
                            onChange: changePage
                          }, null, 8, ["page", "total-pages", "total"])
                        ], 64))
              ], 512)
            ], 64))
  ]))
}
}

};
const TopicView = /*#__PURE__*/_export_sfc(_sfc_main$a, [['__scopeId',"data-v-04223950"]]);

const _hoisted_1$9 = {
  key: 0,
  class: "hl"
};
const _hoisted_2$9 = { key: 1 };

const SEARCH_MAX_GAP = 2;

/**
 * 找到 token 在 text 中命中的所有字符下标。
 * 与搜索接口保持一致：先按连续子串匹配，否则按顺序匹配并允许相邻命中字符之间跳过最多 2 个字。
 * 例如查询「自科」命中「自然科学基金」时，标记「自」「科」两个位置。
 */

const _sfc_main$9 = {
  __name: 'HighlightText',
  props: {
  text: { type: String, default: '' },
  query: { type: String, default: '' },
},
  setup(__props) {

const props = __props;

function findMatchIndices(text, token, maxGap = SEARCH_MAX_GAP) {
  const haystack = text.toLowerCase();
  const needle = token.toLowerCase();
  if (!needle) return []
  if (needle.length === 1) {
    const indices = [];
    let pos = 0;
    while ((pos = haystack.indexOf(needle, pos)) !== -1) {
      indices.push(pos);
      pos += 1;
    }
    return indices
  }

  const indices = [];
  let from = 0;
  while (from < haystack.length) {
    const first = haystack.indexOf(needle[0], from);
    if (first === -1) break
    const matched = [first];
    let cursor = first + 1;
    let ok = true;
    for (let i = 1; i < needle.length; i += 1) {
      const next = haystack.indexOf(needle[i], cursor);
      if (next === -1 || next - cursor > maxGap) {
        ok = false;
        break
      }
      matched.push(next);
      cursor = next + 1;
    }
    if (ok) indices.push(...matched);
    from = first + 1;
  }
  return indices
}

const segments = iK(() => {
  const text = props.text || '';
  const tokens = (props.query || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!text || !tokens.length) return [{ text, match: false }]

  const matched = new Array(text.length).fill(false);
  for (const token of [...new Set(tokens)]) {
    for (const index of findMatchIndices(text, token)) {
      matched[index] = true;
    }
  }

  const result = [];
  let start = 0;
  while (start < text.length) {
    const isMatch = matched[start];
    let end = start + 1;
    while (end < text.length && matched[end] === isMatch) end += 1;
    result.push({ text: text.slice(start, end), match: isMatch });
    start = end;
  }
  return result
});

return (_ctx, _cache) => {
  return (ie$1(), io("span", null, [
    (ie$1(true), io(r8, null, lD(segments.value, (segment, index) => {
      return (ie$1(), io(r8, { key: index }, [
        (segment.match)
          ? (ie$1(), io("mark", _hoisted_1$9, eu(segment.text), 1))
          : (ie$1(), io("span", _hoisted_2$9, eu(segment.text), 1))
      ], 64))
    }), 128))
  ]))
}
}

};
const HighlightText = /*#__PURE__*/_export_sfc(_sfc_main$9, [['__scopeId',"data-v-b4f0617c"]]);

const _hoisted_1$8 = { class: "page search-page" };
const _hoisted_2$8 = { class: "container" };
const _hoisted_3$8 = { class: "filter-row" };
const _hoisted_4$8 = { class: "filter-item" };
const _hoisted_5$7 = ["value"];
const _hoisted_6$7 = { class: "filter-item" };
const _hoisted_7$5 = ["value"];
const _hoisted_8$5 = { class: "filter-item filter-source" };
const _hoisted_9$5 = ["value"];
const _hoisted_10$5 = {
  key: 0,
  class: "search-start"
};
const _hoisted_11$5 = {
  key: 0,
  class: "recent-block"
};
const _hoisted_12$5 = { class: "recent-chips" };
const _hoisted_13$5 = ["onClick"];
const _hoisted_14$5 = { class: "quick-block" };
const _hoisted_15$5 = { class: "recent-chips" };
const _hoisted_16$5 = ["onClick"];
const _hoisted_17$4 = { class: "result-summary" };
const _hoisted_18$4 = { class: "result-meta-line" };
const _hoisted_19$4 = {
  key: 0,
  class: "notice notice-danger result-error"
};
const _hoisted_20$4 = {
  key: 1,
  class: "result-list card"
};
const _hoisted_21$4 = { class: "result-list card" };
const _hoisted_22$4 = {
  class: "result-index",
  "aria-hidden": "true"
};
const _hoisted_23$4 = ["src"];
const _hoisted_24$4 = { class: "result-main" };
const _hoisted_25$4 = { class: "result-title-line" };
const _hoisted_26$4 = ["href"];
const _hoisted_27$4 = ["title"];
const _hoisted_28$4 = { class: "result-source" };
const _hoisted_29$4 = { class: "result-url-text" };
const _hoisted_30$4 = { class: "result-meta" };
const _hoisted_31$4 = {
  key: 0,
  class: "result-date"
};
const _hoisted_32$4 = {
  key: 1,
  class: "tag tag-gold"
};
const _hoisted_33$4 = ["href"];

const PAGE_SIZE = 10;

const _sfc_main$8 = {
  __name: 'SearchView',
  setup(__props) {

const route = Dt();
const router = Et();

const quickKeywords = ['论文写作', '导师', '博士就业', '基金申请', '读博心态'];

const keyword = tk('');
const keywordInput = tk('');
const rootId = tk('');
const year = tk('');
const source = tk('');
const page = tk(1);

const facets = tk({ roots: [], years: [], sources: [] });
const facetsLoading = tk(true);

const results = tk([]);
const total = tk(0);
const totalPages = tk(1);
const loading = tk(false);
const error = tk('');
const searched = tk(false);

const recent = tk(api.getRecentSearches());

let requestSeq = 0;

const activeQuery = iK(() => keyword.value.trim());
const hasCriteria = iK(
  () => !!activeQuery.value || !!rootId.value || !!year.value || !!source.value,
);
const sourceOptions = iK(() => {
  const list = facets.value.sources || [];
  if (source.value && !list.some((item) => item.value === source.value)) {
    return [{ value: source.value, count: 0 }, ...list]
  }
  return list
});

async function loadFacets() {
  facetsLoading.value = true;
  try {
    facets.value = await api.getSearchFacets();
  } catch (error) {
    facets.value = { roots: [], years: [], sources: [] };
  } finally {
    facetsLoading.value = false;
  }
}

function readQueryString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function syncFromRoute() {
  keyword.value = readQueryString(route.query.q);
  keywordInput.value = keyword.value;
  rootId.value = readQueryString(route.query.root);
  year.value = readQueryString(route.query.year);
  source.value = readQueryString(route.query.source);
  page.value = Math.max(1, Number(route.query.page) || 1);
  if (keyword.value) {
    recent.value = api.addRecentSearch(keyword.value);
  }
  loadResults();
}

async function loadResults() {
  if (!hasCriteria.value) {
    requestSeq += 1;
    searched.value = false;
    loading.value = false;
    error.value = '';
    results.value = [];
    total.value = 0;
    totalPages.value = 1;
    return
  }
  const seq = ++requestSeq;
  searched.value = true;
  loading.value = true;
  error.value = '';
  try {
    const result = await api.searchArticles({
      q: keyword.value.trim(),
      rootId: rootId.value,
      year: year.value,
      source: source.value,
      page: page.value,
      pageSize: PAGE_SIZE,
      sort: 'relevance',
    });
    if (seq !== requestSeq) return
    results.value = result.items;
    total.value = result.total;
    totalPages.value = result.totalPages;
    page.value = result.page;
  } catch (err) {
    if (seq !== requestSeq) return
    error.value = err?.message || '搜索失败，请稍后再试';
    results.value = [];
  } finally {
    if (seq === requestSeq) loading.value = false;
  }
}

function buildQuery(extra = {}) {
  const query = {};
  if (keyword.value.trim()) query.q = keyword.value.trim();
  if (rootId.value) query.root = rootId.value;
  if (year.value) query.year = year.value;
  if (source.value) query.source = source.value;
  if (extra.page && extra.page > 1) query.page = String(extra.page);
  return { ...query, ...(extra.overrides || {}) }
}

function pushQuery(query) {
  router.push({ path: '/search', query });
}

function submitSearch() {
  keyword.value = keywordInput.value.trim();
  keywordInput.value = keyword.value;
  if (keyword.value) recent.value = api.addRecentSearch(keyword.value);
  pushQuery(buildQuery({ page: 1 }));
}

function applyFilters() {
  pushQuery(buildQuery({ page: 1 }));
}

function resetFilters() {
  keyword.value = '';
  keywordInput.value = '';
  rootId.value = '';
  year.value = '';
  source.value = '';
  page.value = 1;
  pushQuery({});
}

function quickSearch(word) {
  keywordInput.value = word;
  submitSearch();
}

function changePage(nextPage) {
  pushQuery(buildQuery({ page: nextPage }));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function clearRecent() {
  recent.value = api.clearRecentSearches();
}

nS(() => route.query, syncFromRoute, { immediate: true });
lx(loadFacets);

return (_ctx, _cache) => {
  return (ie$1(), io("div", _hoisted_1$8, [
    ih("div", _hoisted_2$8, [
      _cache[25] || (_cache[25] = iy("<header class=\"search-head\" data-v-41658dd7><h1 class=\"page-title\" data-v-41658dd7>搜索文章</h1><p class=\"search-subtitle\" data-v-41658dd7>在标题、栏目与投稿者中检索，找到此刻最需要的那一篇。</p></header><div class=\"notice notice-warning search-demo\" data-v-41658dd7><span aria-hidden=\"true\" data-v-41658dd7>🧪</span><span data-v-41658dd7><strong data-v-41658dd7>演示检索</strong>，后端接入后替换。当前结果由浏览器内的本地 mock 数据过滤生成，用于演示交互形态。</span></div>", 2)),
      ih("form", {
        class: "search-box",
        role: "search",
        onSubmit: s_(submitSearch, ["prevent"])
      }, [
        _cache[4] || (_cache[4] = ih("svg", {
          class: "search-box-icon",
          viewBox: "0 0 24 24",
          width: "19",
          height: "19",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "aria-hidden": "true"
        }, [
          ih("circle", {
            cx: "11",
            cy: "11",
            r: "7"
          }),
          ih("path", { d: "M20 20l-3.2-3.2" })
        ], -1)),
        _cache[5] || (_cache[5] = ih("label", {
          class: "sr-only",
          for: "search-page-input"
        }, "搜索关键词", -1)),
        nf(ih("input", {
          id: "search-page-input",
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keywordInput).value = $event)),
          class: "search-box-input",
          type: "search",
          placeholder: "输入关键词，例如「论文写作」「导师」",
          autocomplete: "off"
        }, null, 512), [
          [si, keywordInput.value]
        ]),
        _cache[6] || (_cache[6] = ih("button", {
          type: "submit",
          class: "btn btn-primary search-box-btn"
        }, "搜索", -1))
      ], 32),
      ih("div", _hoisted_3$8, [
        ih("div", _hoisted_4$8, [
          _cache[8] || (_cache[8] = ih("label", {
            class: "filter-label",
            for: "filter-root"
          }, "大类", -1)),
          nf(ih("select", {
            id: "filter-root",
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((rootId).value = $event)),
            class: "select input-sm",
            onChange: applyFilters
          }, [
            _cache[7] || (_cache[7] = ih("option", { value: "" }, "全部大类", -1)),
            (ie$1(true), io(r8, null, lD(facets.value.roots, (item) => {
              return (ie$1(), io("option", {
                key: item.id,
                value: item.id
              }, eu(item.name) + "（" + eu(item.count) + "） ", 9, _hoisted_5$7))
            }), 128))
          ], 544), [
            [su, rootId.value]
          ])
        ]),
        ih("div", _hoisted_6$7, [
          _cache[10] || (_cache[10] = ih("label", {
            class: "filter-label",
            for: "filter-year"
          }, "年份", -1)),
          nf(ih("select", {
            id: "filter-year",
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((year).value = $event)),
            class: "select input-sm",
            onChange: applyFilters
          }, [
            _cache[9] || (_cache[9] = ih("option", { value: "" }, "全部年份", -1)),
            (ie$1(true), io(r8, null, lD(facets.value.years, (item) => {
              return (ie$1(), io("option", {
                key: item.value,
                value: item.value
              }, eu(item.value) + "（" + eu(item.count) + "） ", 9, _hoisted_7$5))
            }), 128))
          ], 544), [
            [su, year.value]
          ])
        ]),
        ih("div", _hoisted_8$5, [
          _cache[12] || (_cache[12] = ih("label", {
            class: "filter-label",
            for: "filter-source"
          }, "来源域名", -1)),
          nf(ih("select", {
            id: "filter-source",
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((source).value = $event)),
            class: "select input-sm",
            onChange: applyFilters
          }, [
            _cache[11] || (_cache[11] = ih("option", { value: "" }, "全部来源", -1)),
            (ie$1(true), io(r8, null, lD(sourceOptions.value, (item) => {
              return (ie$1(), io("option", {
                key: item.value,
                value: item.value
              }, [
                i_(eu(item.value), 1),
                (item.count)
                  ? (ie$1(), io(r8, { key: 0 }, [
                      i_("（" + eu(item.count) + "）", 1)
                    ], 64))
                  : ib("", true)
              ], 8, _hoisted_9$5))
            }), 128))
          ], 544), [
            [su, source.value]
          ])
        ]),
        _cache[13] || (_cache[13] = ih("div", { class: "filter-item filter-sort" }, [
          ih("label", {
            class: "filter-label",
            for: "filter-sort"
          }, "排序"),
          ih("select", {
            id: "filter-sort",
            class: "select input-sm",
            disabled: "",
            title: "后端接入后支持更多排序方式"
          }, [
            ih("option", null, "相关度优先（演示）")
          ])
        ], -1)),
        (hasCriteria.value)
          ? (ie$1(), io("button", {
              key: 0,
              type: "button",
              class: "btn btn-sm btn-ghost filter-clear",
              onClick: resetFilters
            }, " 清空筛选 "))
          : ib("", true)
      ]),
      (!hasCriteria.value)
        ? (ie$1(), io("div", _hoisted_10$5, [
            (recent.value.length)
              ? (ie$1(), io("div", _hoisted_11$5, [
                  ih("div", { class: "recent-head" }, [
                    _cache[14] || (_cache[14] = ih("h2", { class: "recent-title" }, "最近搜索", -1)),
                    ih("button", {
                      type: "button",
                      class: "btn btn-xs btn-ghost recent-clear",
                      onClick: clearRecent
                    }, "清除记录")
                  ]),
                  ih("div", _hoisted_12$5, [
                    (ie$1(true), io(r8, null, lD(recent.value, (word) => {
                      return (ie$1(), io("button", {
                        key: word,
                        type: "button",
                        class: "recent-chip",
                        onClick: $event => (quickSearch(word))
                      }, [
                        _cache[15] || (_cache[15] = ih("svg", {
                          viewBox: "0 0 24 24",
                          width: "13",
                          height: "13",
                          fill: "none",
                          stroke: "currentColor",
                          "stroke-width": "2",
                          "stroke-linecap": "round",
                          "aria-hidden": "true"
                        }, [
                          ih("circle", {
                            cx: "12",
                            cy: "12",
                            r: "9"
                          }),
                          ih("path", { d: "M12 7.5V12l3 2" })
                        ], -1)),
                        i_(" " + eu(word), 1)
                      ], 8, _hoisted_13$5))
                    }), 128))
                  ])
                ]))
              : ib("", true),
            ih("div", _hoisted_14$5, [
              _cache[16] || (_cache[16] = ih("h2", { class: "recent-title" }, "热门搜索", -1)),
              ih("div", _hoisted_15$5, [
                (ie$1(), io(r8, null, lD(quickKeywords, (word) => {
                  return ih("button", {
                    key: word,
                    type: "button",
                    class: "recent-chip quick-chip",
                    onClick: $event => (quickSearch(word))
                  }, eu(word), 9, _hoisted_16$5)
                }), 64))
              ])
            ]),
            _cache[17] || (_cache[17] = ih("div", { class: "search-tips card" }, [
              ih("div", {
                class: "search-tips-icon",
                "aria-hidden": "true"
              }, "🔎"),
              ih("div", null, [
                ih("h3", null, "从哪开始？"),
                ih("p", null, "输入你关心的主题，或用上方筛选按大类、年份和来源域名缩小范围。关键词只匹配标题、栏目与投稿者，并支持跳过最多 2 个字的模糊检索（例如输入「你的」可找到「你是我的…」）。")
              ])
            ], -1))
          ]))
        : (ie$1(), io(r8, { key: 1 }, [
            ih("div", _hoisted_17$4, [
              ih("div", null, [
                _cache[22] || (_cache[22] = ih("h2", { class: "result-title" }, "搜索结果", -1)),
                ih("p", _hoisted_18$4, [
                  (activeQuery.value)
                    ? (ie$1(), io(r8, { key: 0 }, [
                        _cache[18] || (_cache[18] = i_(" 关键词「", -1)),
                        ih("strong", null, eu(activeQuery.value), 1),
                        _cache[19] || (_cache[19] = i_("」 ", -1))
                      ], 64))
                    : (ie$1(), io(r8, { key: 1 }, [
                        i_("全部文章")
                      ], 64)),
                  (!loading.value && !error.value)
                    ? (ie$1(), io(r8, { key: 2 }, [
                        _cache[20] || (_cache[20] = i_(" · 共找到 ", -1)),
                        ih("strong", null, eu(total.value), 1),
                        _cache[21] || (_cache[21] = i_(" 条 ", -1))
                      ], 64))
                    : ib("", true)
                ])
              ]),
              ih("span", { class: "badge badge-neutral" }, "每页 " + eu(PAGE_SIZE) + " 条")
            ]),
            (error.value)
              ? (ie$1(), io("div", _hoisted_19$4, [
                  ih("span", null, eu(error.value), 1),
                  ih("button", {
                    type: "button",
                    class: "btn btn-sm",
                    onClick: loadResults
                  }, "重试")
                ]))
              : (loading.value)
                ? (ie$1(), io("div", _hoisted_20$4, [
                    (ie$1(), io(r8, null, lD(5, (index) => {
                      return ih("div", {
                        key: index,
                        class: "result-skeleton"
                      }, [
                        ih("div", {
                          class: "skeleton result-skeleton-title",
                          style: G$1({ width: `${45 + ((index * 11) % 30)}%` })
                        }, null, 4),
                        _cache[23] || (_cache[23] = ih("div", { class: "skeleton result-skeleton-url" }, null, -1)),
                        _cache[24] || (_cache[24] = ih("div", { class: "skeleton result-skeleton-meta" }, null, -1))
                      ])
                    }), 64))
                  ]))
                : (results.value.length === 0)
                  ? (ie$1(), is(EmptyState, {
                      key: 2,
                      icon: "🔍",
                      title: "没有找到相关文章",
                      description: "试试更换关键词，或者放宽筛选条件。当前为本地演示数据，结果尚未命中时可以清空筛选重新探索。"
                    }, {
                      default: nc(() => [
                        ih("button", {
                          type: "button",
                          class: "btn btn-primary",
                          onClick: resetFilters
                        }, "清空筛选")
                      ]),
                      _: 1
                    }))
                  : (ie$1(), io(r8, { key: 3 }, [
                      ih("div", _hoisted_21$4, [
                        ih("ul", null, [
                          (ie$1(true), io(r8, null, lD(results.value, (article, index) => {
                            return (ie$1(), io("li", {
                              key: article.id,
                              class: "result-row"
                            }, [
                              ih("span", _hoisted_22$4, eu(String((page.value - 1) * PAGE_SIZE + index + 1).padStart(2, '0')), 1),
                              (article.cover)
                                ? (ie$1(), io("img", {
                                    key: 0,
                                    class: "result-cover resource-cover",
                                    src: article.cover,
                                    alt: "",
                                    loading: "lazy"
                                  }, null, 8, _hoisted_23$4))
                                : ib("", true),
                              ih("div", _hoisted_24$4, [
                                ih("div", _hoisted_25$4, [
                                  ih("a", {
                                    href: article.url,
                                    class: "result-link-title",
                                    target: "_blank",
                                    rel: "noopener noreferrer"
                                  }, [
                                    ig(HighlightText, {
                                      text: article.title,
                                      query: activeQuery.value
                                    }, null, 8, ["text", "query"])
                                  ], 8, _hoisted_26$4),
                                  ig(StarButton, {
                                    "article-id": article.id,
                                    title: article.title
                                  }, null, 8, ["article-id", "title"])
                                ]),
                                ih("p", {
                                  class: "result-url",
                                  title: article.url
                                }, [
                                  ih("span", _hoisted_28$4, eu(article.source || '未知来源'), 1),
                                  ih("span", _hoisted_29$4, [
                                    ig(HighlightText, {
                                      text: article.url,
                                      query: activeQuery.value
                                    }, null, 8, ["text", "query"])
                                  ])
                                ], 8, _hoisted_27$4),
                                ih("div", _hoisted_30$4, [
                                  ih("span", {
                                    class: Y$1(["resource-tag", article.resourceType === 'video' ? 'is-video' : 'is-article'])
                                  }, eu(article.resourceType === 'video' ? '视频' : '文章'), 3),
                                  (article.date)
                                    ? (ie$1(), io("span", _hoisted_31$4, eu(article.date), 1))
                                    : ib("", true),
                                  (article.isSubmission)
                                    ? (ie$1(), io("span", _hoisted_32$4, "投稿收录"))
                                    : ib("", true),
                                  ig(SubmitterTag, {
                                    "submitter-id": article.submitterId || '',
                                    "submitter-name": article.submitterName || '',
                                    "submitter-anonymous": !!article.submitterAnonymous,
                                    "submitter-clickable": !!article.submitterClickable
                                  }, null, 8, ["submitter-id", "submitter-name", "submitter-anonymous", "submitter-clickable"]),
                                  ig(CategoryBreadcrumb, {
                                    nodes: article.categoryNodes,
                                    "node-id": article.nodeId
                                  }, null, 8, ["nodes", "node-id"]),
                                  (article.extras && article.extras.length)
                                    ? (ie$1(true), io(r8, { key: 2 }, lD(article.extras, (extra, extraIndex) => {
                                        return (ie$1(), io("a", {
                                          key: `${extra.url}-${extraIndex}`,
                                          href: extra.url,
                                          class: "result-extra",
                                          target: "_blank",
                                          rel: "noopener noreferrer"
                                        }, eu(extra.type || '附件'), 9, _hoisted_33$4))
                                      }), 128))
                                    : ib("", true)
                                ])
                              ])
                            ]))
                          }), 128))
                        ])
                      ]),
                      ig(Pagination, {
                        page: page.value,
                        "total-pages": totalPages.value,
                        total: total.value,
                        onChange: changePage
                      }, null, 8, ["page", "total-pages", "total"])
                    ], 64))
          ], 64))
    ])
  ]))
}
}

};
const SearchView = /*#__PURE__*/_export_sfc(_sfc_main$8, [['__scopeId',"data-v-41658dd7"]]);

const _hoisted_1$7 = { class: "page login-page" };
const _hoisted_2$7 = { class: "container login-container" };
const _hoisted_3$7 = {
  key: 0,
  class: "notice notice-info login-already"
};
const _hoisted_4$7 = { class: "login-already-actions" };
const _hoisted_5$6 = { class: "login-card" };
const _hoisted_6$6 = { class: "login-main" };


const _sfc_main$7 = {
  __name: 'LoginView',
  setup(__props) {

const route = Dt();
const router = Et();
const { currentUser, isLoggedIn } = useAuth();

const redirect = iK(() => {
  const raw = route.query.redirect;
  if (typeof raw === 'string' && raw.startsWith('/') && !raw.startsWith('//')) return raw
  return '/'
});

const pageMessage = iK(() => {
  if (route.query.notice === 'admin') {
    return '后台管理仅管理员可访问，请使用管理员账号登录（admin@example.com）。'
  }
  if (route.query.redirect) return '登录成功后将自动返回你刚才访问的页面。'
  return ''
});

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (ie$1(), io("div", _hoisted_1$7, [
    ih("div", _hoisted_2$7, [
      (tO(isLoggedIn))
        ? (ie$1(), io("div", _hoisted_3$7, [
            ih("span", null, [
              _cache[1] || (_cache[1] = i_("你当前已登录为 ", -1)),
              ih("strong", null, eu(tO(currentUser).nickname), 1),
              _cache[2] || (_cache[2] = i_("，可以在下方切换账号，或直接进入个人中心。", -1))
            ]),
            ih("div", _hoisted_4$7, [
              ig(_component_router_link, {
                to: { path: '/me' },
                class: "btn btn-sm"
              }, {
                default: nc(() => [...(_cache[3] || (_cache[3] = [
                  i_("个人中心", -1)
                ]))]),
                _: 1
              }),
              ig(_component_router_link, {
                to: "/",
                class: "btn btn-sm btn-ghost"
              }, {
                default: nc(() => [...(_cache[4] || (_cache[4] = [
                  i_("返回首页", -1)
                ]))]),
                _: 1
              })
            ])
          ]))
        : ib("", true),
      ih("div", _hoisted_5$6, [
        _cache[6] || (_cache[6] = iy("<aside class=\"login-aside\" data-v-ecde9449><div class=\"aside-brand\" data-v-ecde9449><span class=\"aside-mark\" data-v-ecde9449>PhD</span><span data-v-ecde9449>博士修行</span></div><h2 data-v-ecde9449>把读博路上的好文章，<br data-v-ecde9449>收进自己的书架</h2><p class=\"aside-desc\" data-v-ecde9449> 登录后可以收藏值得反复读的文章、订阅关心的栏目、推荐你发现的好内容。所有数据先保存在本机，用于演示完整交互。 </p><ul class=\"aside-points\" data-v-ecde9449><li data-v-ecde9449><span class=\"aside-point-icon\" data-v-ecde9449>★</span> 收藏文章，随时回来重读</li><li data-v-ecde9449><span class=\"aside-point-icon\" data-v-ecde9449>🔔</span> 订阅栏目，按叶子栏目管理</li><li data-v-ecde9449><span class=\"aside-point-icon\" data-v-ecde9449>✍️</span> 投稿推荐，审核后进入栏目</li></ul><div class=\"aside-quote\" data-v-ecde9449><p data-v-ecde9449>“好的研究品味，来自长期、耐心地阅读。”</p><span data-v-ecde9449>— doing the PhD</span></div></aside>", 1)),
        ih("section", _hoisted_6$6, [
          _cache[5] || (_cache[5] = ih("div", { class: "login-main-head" }, [
            ih("h1", { class: "login-title" }, "欢迎来到 PhD · 博士修行"),
            ih("p", { class: "login-sub" }, "登录或注册一个演示账号，开始收藏与订阅。")
          ], -1)),
          ig(AuthPanel, {
            message: pageMessage.value,
            onSuccess: _cache[0] || (_cache[0] = $event => (tO(router).replace(redirect.value)))
          }, null, 8, ["message"])
        ])
      ])
    ])
  ]))
}
}

};
const LoginView = /*#__PURE__*/_export_sfc(_sfc_main$7, [['__scopeId',"data-v-ecde9449"]]);

const _hoisted_1$6 = { class: "page submit-page" };
const _hoisted_2$6 = { class: "container" };
const _hoisted_3$6 = { class: "submit-head" };
const _hoisted_4$6 = {
  key: 0,
  class: "submit-user"
};
const _hoisted_5$5 = { class: "submit-user-name" };
const _hoisted_6$5 = { class: "submit-layout" };
const _hoisted_7$4 = {
  key: 0,
  class: "notice notice-danger form-alert",
  role: "alert"
};
const _hoisted_8$4 = { class: "field" };
const _hoisted_9$4 = {
  class: "type-options",
  role: "radiogroup",
  "aria-labelledby": "submit-type-label"
};
const _hoisted_10$4 = ["value"];
const _hoisted_11$4 = { class: "type-option-label" };
const _hoisted_12$4 = { class: "type-option-hint" };
const _hoisted_13$4 = {
  key: 0,
  class: "field-error"
};
const _hoisted_14$4 = { class: "field" };
const _hoisted_15$4 = {
  class: "field-label",
  for: "submit-title"
};
const _hoisted_16$4 = ["placeholder", "aria-invalid"];
const _hoisted_17$3 = {
  key: 0,
  class: "field-error"
};
const _hoisted_18$3 = {
  key: 1,
  class: "field-hint"
};
const _hoisted_19$3 = { class: "field" };
const _hoisted_20$3 = {
  class: "field-label",
  for: "submit-url"
};
const _hoisted_21$3 = ["placeholder", "aria-invalid"];
const _hoisted_22$3 = {
  key: 0,
  class: "field-error"
};
const _hoisted_23$3 = {
  key: 1,
  class: "field-hint"
};
const _hoisted_24$3 = { class: "field" };
const _hoisted_25$3 = { class: "label-row" };
const _hoisted_26$3 = { class: "field-label" };
const _hoisted_27$3 = {
  key: 0,
  class: "required-mark",
  "aria-hidden": "true"
};
const _hoisted_28$3 = { class: "cover-requirement" };
const _hoisted_29$3 = ["disabled"];
const _hoisted_30$3 = {
  key: 0,
  class: "cover-preview"
};
const _hoisted_31$3 = ["src"];
const _hoisted_32$3 = { class: "cover-preview-side" };
const _hoisted_33$3 = { class: "cover-preview-hint" };
const _hoisted_34$3 = ["disabled"];
const _hoisted_35$3 = ["disabled"];
const _hoisted_36$3 = { class: "cover-picker-title" };
const _hoisted_37$3 = {
  key: 2,
  class: "field-error"
};
const _hoisted_38$3 = {
  key: 3,
  class: "field-hint"
};
const _hoisted_39$3 = {
  key: 1,
  class: "notice notice-danger form-alert",
  role: "alert"
};
const _hoisted_40$3 = {
  key: 2,
  class: "cascade-skeleton",
  "aria-hidden": "true"
};
const _hoisted_41$3 = {
  key: 3,
  class: "cascade-grid"
};
const _hoisted_42$3 = { class: "field" };
const _hoisted_43$3 = ["value"];
const _hoisted_44$3 = { class: "field" };
const _hoisted_45$3 = ["disabled"];
const _hoisted_46$3 = ["value"];
const _hoisted_47$3 = { class: "field" };
const _hoisted_48$3 = ["disabled"];
const _hoisted_49$3 = {
  value: "",
  disabled: ""
};
const _hoisted_50$3 = ["value"];
const _hoisted_51$3 = {
  key: 4,
  class: "cascade-note"
};
const _hoisted_52$3 = {
  key: 5,
  class: "field-error cascade-error"
};
const _hoisted_53$3 = {
  key: 6,
  class: "target-preview"
};
const _hoisted_54$3 = {
  key: 0,
  class: "target-preview-sep"
};
const _hoisted_55$3 = {
  key: 0,
  class: "tag tag-success"
};
const _hoisted_56$3 = { class: "field" };
const _hoisted_57$3 = {
  key: 1,
  class: "anonymous-admin-note"
};
const _hoisted_58$3 = { class: "field" };
const _hoisted_59$2 = {
  key: 0,
  class: "field-error"
};
const _hoisted_60$2 = { class: "field" };
const _hoisted_61$2 = { class: "label-row" };
const _hoisted_62$2 = {
  key: 0,
  class: "field-error"
};
const _hoisted_63$2 = {
  key: 1,
  class: "field-hint"
};
const _hoisted_64$2 = { class: "form-actions" };
const _hoisted_65$2 = ["disabled"];

const TITLE_MAX = 160;
const SOURCE_MAX = 100;
const REASON_MAX = 200;
const COVER_MAX_FILE_SIZE = 5 * 1024 * 1024;
const COVER_MAX_DIM = 640;
const COVER_QUALITY = 0.8;
const COVER_MAX_DATA_LENGTH = 2_000_000;

const _sfc_main$6 = {
  __name: 'SubmitView',
  setup(__props) {

const route = Dt();
const router = Et();
const { currentUser } = useAuth();
const toast = useToast();

const URL_RE = /^https?:\/\/[^\s]+$/i;
const COVER_TYPE_RE = /^image\/(?:png|jpe?g|webp|gif)$/i;

const RESOURCE_TYPE_OPTIONS = [
  { value: 'article', label: '文章', hint: '图文网页、文档或 PDF 等' },
  { value: 'video', label: '视频', hint: '课程、讲座或短视频等' },
];

const form = tf({
  title: '',
  url: '',
  source: '',
  reason: '',
  rootId: '',
  smallId: '',
  thirdId: '',
  resourceType: 'article',
  cover: '',
  anonymous: false,
});

const errors = tf({
  title: '',
  url: '',
  source: '',
  reason: '',
  category: '',
  resourceType: '',
  cover: '',
});

const generalError = tk('');
const submitting = tk(false);
const tree = tk([]);
const treeLoading = tk(true);
const treeError = tk('');
const touched = tf({
  title: false,
  url: false,
  source: false,
  reason: false,
  category: false,
  resourceType: false,
  cover: false,
});

const coverInput = tk(null);
const coverProcessing = tk(false);
const isVideo = iK(() => form.resourceType === 'video');
const isAdminUser = iK(() => currentUser.value?.role === 'admin');

const selectedRoot = iK(() => tree.value.find((item) => item.id === form.rootId) || null);
const smallOptions = iK(() => selectedRoot.value?.children || []);
const selectedSmall = iK(
  () => smallOptions.value.find((item) => item.id === form.smallId) || null,
);
const thirdOptions = iK(() => selectedSmall.value?.children || []);
const smallIsLeaf = iK(
  () => !!selectedSmall.value && thirdOptions.value.length === 0,
);
const smallNeedsThird = iK(
  () => !!selectedSmall.value && thirdOptions.value.length > 0,
);
const selectedThird = iK(
  () => thirdOptions.value.find((item) => item.id === form.thirdId) || null,
);
const resolvedNodeId = iK(() => {
  if (selectedThird.value) return selectedThird.value.id
  if (smallIsLeaf.value) return selectedSmall.value.id
  return ''
});
const selectedLeaf = iK(
  () =>
    selectedThird.value ||
    (smallIsLeaf.value ? selectedSmall.value : null),
);
const selectedPath = iK(() => {
  const parts = [];
  if (selectedRoot.value) parts.push(selectedRoot.value.name);
  if (selectedSmall.value) parts.push(selectedSmall.value.name);
  if (selectedThird.value) parts.push(selectedThird.value.name);
  return parts
});
const hasErrors = iK(() => Object.values(errors).some(Boolean));

async function loadTree() {
  treeLoading.value = true;
  treeError.value = '';
  try {
    tree.value = await api.getCategoryTree();
    await prefillFromQuery();
  } catch (error) {
    treeError.value = error?.message || '栏目加载失败';
  } finally {
    treeLoading.value = false;
  }
}

async function prefillFromQuery() {
  const nodeId = typeof route.query.nodeId === 'string' ? route.query.nodeId : '';
  if (!nodeId) return
  try {
    const info = await api.getCategoryInfo(nodeId);
    const ids = info?.path?.map((item) => item.id) || [];
    if (ids[0]) form.rootId = ids[0];
    if (ids[1]) form.smallId = ids[1];
    if (ids[2]) form.thirdId = ids[2];
  } catch (error) {
    // Prefill is a convenience — ignore unknown node ids and let the user pick.
  }
}

function onRootChange() {
  form.smallId = '';
  form.thirdId = '';
  validateCategory(false);
}

function onSmallChange() {
  form.thirdId = '';
  validateCategory(false);
}

function validateTitle() {
  const value = form.title.trim();
  if (!value) errors.title = '请填写资源标题';
  else if (value.length > TITLE_MAX) errors.title = `资源标题不能超过 ${TITLE_MAX} 个字符`;
  else errors.title = '';
}

function validateUrl() {
  const value = form.url.trim();
  if (!value) errors.url = '请填写资源链接';
  else if (!URL_RE.test(value)) errors.url = '请输入正确的 http:// 或 https:// 资源链接';
  else errors.url = '';
}

function validateResourceType() {
  if (form.resourceType !== 'article' && form.resourceType !== 'video') {
    errors.resourceType = '请选择资源类型';
  } else {
    errors.resourceType = '';
  }
  return !errors.resourceType
}

function validateCover() {
  if (isVideo.value && !form.cover) {
    errors.cover = '视频投稿必须上传封面图片';
  } else {
    errors.cover = '';
  }
  return !errors.cover
}

function onResourceTypeChange() {
  touched.resourceType = true;
  validateResourceType();
  validateCover();
}

function validateSource() {
  if (form.source.trim().length > SOURCE_MAX) errors.source = `来源/作者不能超过 ${SOURCE_MAX} 个字符`;
  else errors.source = '';
}

function validateReason() {
  if (form.reason.trim().length > REASON_MAX) errors.reason = `推荐理由不能超过 ${REASON_MAX} 字`;
  else errors.reason = '';
}

function validateCategory(showAll = true) {
  if (!form.rootId) {
    errors.category = '请选择大类栏目';
  } else if (!form.smallId) {
    errors.category = '请选择小类栏目';
  } else if (smallNeedsThird.value && !form.thirdId) {
    errors.category = '请选择第三级栏目';
  } else {
    errors.category = '';
  }
  if (!showAll) return !errors.category
  return !errors.category
}

function validateAll() {
  validateTitle();
  validateUrl();
  validateSource();
  validateReason();
  validateCategory();
  validateResourceType();
  validateCover();
  return !hasErrors.value
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(new Error('read-failed'));
    reader.readAsDataURL(file);
  })
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('decode-failed'));
    image.src = src;
  })
}

async function compressCover(file) {
  const dataUrl = await readFileAsDataUrl(file);
  const image = await loadImage(dataUrl);
  const sourceWidth = image.naturalWidth || image.width || COVER_MAX_DIM;
  const sourceHeight = image.naturalHeight || image.height || COVER_MAX_DIM;
  const scale = Math.min(1, COVER_MAX_DIM / Math.max(sourceWidth, sourceHeight));
  const width = Math.max(1, Math.round(sourceWidth * scale));
  const height = Math.max(1, Math.round(sourceHeight * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) return dataUrl
  // Fill white so transparent PNG/WebP images do not turn black after JPEG conversion.
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, width, height);
  context.drawImage(image, 0, 0, width, height);
  return canvas.toDataURL('image/jpeg', COVER_QUALITY)
}

function triggerCoverPick() {
  if (coverProcessing.value) return
  coverInput.value?.click();
}

function clearCover() {
  form.cover = '';
  errors.cover = '';
  if (coverInput.value) coverInput.value.value = '';
  validateCover();
}

async function onCoverChange(event) {
  const input = event.target;
  const file = input.files && input.files[0];
  if (!file) return
  touched.cover = true;
  errors.cover = '';
  if (!COVER_TYPE_RE.test(file.type)) {
    errors.cover = '仅支持 PNG / JPG / WebP / GIF 格式的图片';
    input.value = '';
    return
  }
  if (file.size > COVER_MAX_FILE_SIZE) {
    errors.cover = '图片不能超过 5MB，请压缩后再上传';
    input.value = '';
    return
  }
  coverProcessing.value = true;
  try {
    const dataUrl = await compressCover(file);
    if (!dataUrl || dataUrl.length > COVER_MAX_DATA_LENGTH) {
      errors.cover = '封面图片处理后仍然过大，请换一张更小的图片';
      form.cover = '';
    } else {
      form.cover = dataUrl;
      validateCover();
    }
  } catch (error) {
    errors.cover = '图片读取失败，请重新选择图片';
  } finally {
    coverProcessing.value = false;
    input.value = '';
  }
}

function onTitleBlur() {
  touched.title = true;
  validateTitle();
}

function onUrlBlur() {
  touched.url = true;
  validateUrl();
}

function readNodeId() {
  validateCategory();
  return resolvedNodeId.value
}

async function submit() {
  if (submitting.value) return
  generalError.value = '';
  touched.title = true;
  touched.url = true;
  touched.source = true;
  touched.reason = true;
  touched.category = true;
  touched.resourceType = true;
  touched.cover = true;
  if (!validateAll()) return
  const nodeId = readNodeId();
  if (!nodeId) return
  submitting.value = true;
  try {
    await api.submissions.create({
      title: form.title.trim(),
      url: form.url.trim(),
      nodeId,
      source: form.source.trim(),
      reason: form.reason.trim(),
      resourceType: form.resourceType,
      cover: form.cover,
      anonymous: form.anonymous,
    });
    toast.success('投稿已提交，等待管理员审核');
    router.push({ path: '/me', query: { tab: 'submissions' } });
  } catch (error) {
    const message = error?.message || '投稿提交失败，请稍后再试';
    generalError.value = message;
    if (error?.code === 'DUPLICATE_SUBMISSION') {
      toast.error('该链接已投稿，请勿重复提交');
    } else if (error?.code === 'VALIDATION') {
      toast.error(message);
    } else {
      toast.error(message);
    }
  } finally {
    submitting.value = false;
  }
}

function onReasonInput() {
  if (form.reason.length > REASON_MAX) {
    form.reason = form.reason.slice(0, REASON_MAX);
  }
  if (touched.reason) validateReason();
}

lx(loadTree);

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (ie$1(), io("div", _hoisted_1$6, [
    ih("div", _hoisted_2$6, [
      ih("header", _hoisted_3$6, [
        _cache[16] || (_cache[16] = ih("div", null, [
          ih("span", { class: "eyebrow" }, "投稿推荐"),
          ih("h1", { class: "page-title" }, "推荐一份值得看的资源"),
          ih("p", { class: "submit-sub" }, " 把你读到的好文章、好视频分享给更多人。提交后由管理员审核，通过后会并入对应栏目的资源列表。 ")
        ], -1)),
        (tO(currentUser))
          ? (ie$1(), io("div", _hoisted_4$6, [
              _cache[15] || (_cache[15] = ih("span", { class: "submit-user-label" }, "当前投稿人", -1)),
              ih("span", _hoisted_5$5, eu(tO(currentUser).nickname), 1)
            ]))
          : ib("", true)
      ]),
      ih("div", _hoisted_6$5, [
        ih("form", {
          class: "submit-form card",
          novalidate: "",
          onSubmit: s_(submit, ["prevent"])
        }, [
          _cache[38] || (_cache[38] = ih("div", { class: "form-section-title" }, [
            ih("span", { class: "form-section-index" }, "01"),
            ih("div", null, [
              ih("h2", null, "资源信息"),
              ih("p", null, "先告诉我们你想推荐的是文章还是视频。")
            ])
          ], -1)),
          (generalError.value)
            ? (ie$1(), io("div", _hoisted_7$4, [
                _cache[17] || (_cache[17] = ih("span", { "aria-hidden": "true" }, "⚠️", -1)),
                ih("span", null, eu(generalError.value), 1)
              ]))
            : ib("", true),
          ih("div", _hoisted_8$4, [
            _cache[18] || (_cache[18] = ih("span", {
              id: "submit-type-label",
              class: "field-label"
            }, [
              i_(" 资源类型 "),
              ih("span", {
                class: "required-mark",
                "aria-hidden": "true"
              }, "*")
            ], -1)),
            ih("div", _hoisted_9$4, [
              (ie$1(), io(r8, null, lD(RESOURCE_TYPE_OPTIONS, (option) => {
                return ih("label", {
                  key: option.value,
                  class: Y$1(["type-option", { active: form.resourceType === option.value }])
                }, [
                  nf(ih("input", {
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.resourceType) = $event)),
                    type: "radio",
                    name: "submit-resource-type",
                    value: option.value,
                    onChange: onResourceTypeChange
                  }, null, 40, _hoisted_10$4), [
                    [sa, form.resourceType]
                  ]),
                  ih("span", _hoisted_11$4, eu(option.label), 1),
                  ih("small", _hoisted_12$4, eu(option.hint), 1)
                ], 2)
              }), 64))
            ]),
            (touched.resourceType && errors.resourceType)
              ? (ie$1(), io("p", _hoisted_13$4, eu(errors.resourceType), 1))
              : ib("", true)
          ]),
          ih("div", _hoisted_14$4, [
            ih("label", _hoisted_15$4, [
              i_(eu(isVideo.value ? '视频标题' : '文章标题') + " ", 1),
              _cache[19] || (_cache[19] = ih("span", {
                class: "required-mark",
                "aria-hidden": "true"
              }, "*", -1))
            ]),
            nf(ih("input", {
              id: "submit-title",
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.title) = $event)),
              type: "text",
              class: Y$1(["input", { 'is-invalid': touched.title && errors.title }]),
              placeholder: isVideo.value ? '例如：如何高效阅读一篇论文（视频）' : '例如：给博士新生的一些建议',
              maxlength: "240",
              autocomplete: "off",
              "aria-required": "true",
              "aria-invalid": !!(touched.title && errors.title),
              onBlur: onTitleBlur,
              onInput: _cache[2] || (_cache[2] = $event => (touched.title && validateTitle()))
            }, null, 42, _hoisted_16$4), [
              [si, form.title]
            ]),
            (touched.title && errors.title)
              ? (ie$1(), io("p", _hoisted_17$3, eu(errors.title), 1))
              : (ie$1(), io("p", _hoisted_18$3, "建议使用原标题，最多 " + eu(TITLE_MAX) + " 个字符。"))
          ]),
          ih("div", _hoisted_19$3, [
            ih("label", _hoisted_20$3, [
              i_(eu(isVideo.value ? '视频链接' : '文章链接') + " ", 1),
              _cache[20] || (_cache[20] = ih("span", {
                class: "required-mark",
                "aria-hidden": "true"
              }, "*", -1))
            ]),
            nf(ih("input", {
              id: "submit-url",
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.url) = $event)),
              type: "url",
              inputmode: "url",
              class: Y$1(["input", { 'is-invalid': touched.url && errors.url }]),
              placeholder: isVideo.value ? 'https://www.bilibili.com/video/...' : 'https://example.com/article',
              autocomplete: "off",
              spellcheck: "false",
              "aria-required": "true",
              "aria-invalid": !!(touched.url && errors.url),
              onBlur: onUrlBlur,
              onInput: _cache[4] || (_cache[4] = $event => (touched.url && validateUrl()))
            }, null, 42, _hoisted_21$3), [
              [si, form.url]
            ]),
            (touched.url && errors.url)
              ? (ie$1(), io("p", _hoisted_22$3, eu(errors.url), 1))
              : (ie$1(), io("p", _hoisted_23$3, "仅支持 http:// 或 https:// 开头的链接；相同链接不可重复投稿。"))
          ]),
          ih("div", _hoisted_24$3, [
            ih("div", _hoisted_25$3, [
              ih("span", _hoisted_26$3, [
                _cache[21] || (_cache[21] = i_(" 封面图片 ", -1)),
                (isVideo.value)
                  ? (ie$1(), io("span", _hoisted_27$3, "*"))
                  : ib("", true),
                ih("span", _hoisted_28$3, eu(isVideo.value ? '视频必填' : '选填'), 1)
              ]),
              (form.cover)
                ? (ie$1(), io("button", {
                    key: 0,
                    type: "button",
                    class: "btn btn-sm btn-ghost cover-clear",
                    disabled: coverProcessing.value,
                    onClick: clearCover
                  }, " 移除封面 ", 8, _hoisted_29$3))
                : ib("", true)
            ]),
            (form.cover)
              ? (ie$1(), io("div", _hoisted_30$3, [
                  ih("img", {
                    src: form.cover,
                    class: "cover-preview-image",
                    alt: "封面预览"
                  }, null, 8, _hoisted_31$3),
                  ih("div", _hoisted_32$3, [
                    _cache[22] || (_cache[22] = ih("span", { class: "cover-preview-name" }, "封面已选择", -1)),
                    ih("span", _hoisted_33$3, eu(isVideo.value ? '将显示在列表与审核页的视频条目上。' : '将作为 16:9 缩略图显示在文章条目上。'), 1),
                    ih("button", {
                      type: "button",
                      class: "btn btn-sm",
                      disabled: coverProcessing.value,
                      onClick: triggerCoverPick
                    }, eu(coverProcessing.value ? '处理中…' : '更换封面'), 9, _hoisted_34$3)
                  ])
                ]))
              : (ie$1(), io("button", {
                  key: 1,
                  type: "button",
                  class: Y$1(["cover-picker", { 'is-invalid': touched.cover && errors.cover }]),
                  disabled: coverProcessing.value,
                  onClick: triggerCoverPick
                }, [
                  _cache[23] || (_cache[23] = ih("span", {
                    class: "cover-picker-icon",
                    "aria-hidden": "true"
                  }, "＋", -1)),
                  ih("span", _hoisted_36$3, eu(coverProcessing.value ? '图片处理中…' : '选择封面图片'), 1),
                  _cache[24] || (_cache[24] = ih("span", { class: "cover-picker-hint" }, "支持 PNG / JPG / WebP / GIF，自动压缩到 640px 内（不超过 5MB）", -1))
                ], 10, _hoisted_35$3)),
            ih("input", {
              ref_key: "coverInput",
              ref: coverInput,
              type: "file",
              accept: "image/*",
              class: "cover-input",
              tabindex: "-1",
              "aria-hidden": "true",
              onChange: onCoverChange
            }, null, 544),
            (touched.cover && errors.cover)
              ? (ie$1(), io("p", _hoisted_37$3, eu(errors.cover), 1))
              : (isVideo.value)
                ? (ie$1(), io("p", _hoisted_38$3, "视频投稿必须上传封面图片，未上传将无法提交。"))
                : ib("", true)
          ]),
          _cache[39] || (_cache[39] = ih("div", { class: "form-section-title second" }, [
            ih("span", { class: "form-section-index" }, "02"),
            ih("div", null, [
              ih("h2", null, "投放栏目"),
              ih("p", null, "按「大类 → 小类 → 第三级」选择，无第三级的小类即为最终栏目。")
            ])
          ], -1)),
          (treeError.value)
            ? (ie$1(), io("div", _hoisted_39$3, [
                _cache[25] || (_cache[25] = ih("span", { "aria-hidden": "true" }, "⚠️", -1)),
                ih("span", null, eu(treeError.value), 1),
                ih("button", {
                  type: "button",
                  class: "btn btn-sm",
                  onClick: loadTree
                }, "重试")
              ]))
            : (treeLoading.value)
              ? (ie$1(), io("div", _hoisted_40$3, [
                  (ie$1(), io(r8, null, lD(3, (index) => {
                    return ih("div", {
                      key: index,
                      class: "cascade-skeleton-item"
                    }, [...(_cache[26] || (_cache[26] = [
                      ih("div", { class: "skeleton skeleton-line-sm" }, null, -1),
                      ih("div", { class: "skeleton skeleton-input" }, null, -1)
                    ]))])
                  }), 64))
                ]))
              : (ie$1(), io("div", _hoisted_41$3, [
                  ih("div", _hoisted_42$3, [
                    _cache[28] || (_cache[28] = ih("label", {
                      class: "field-label",
                      for: "submit-root"
                    }, [
                      i_(" 大类 "),
                      ih("span", {
                        class: "required-mark",
                        "aria-hidden": "true"
                      }, "*")
                    ], -1)),
                    nf(ih("select", {
                      id: "submit-root",
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.rootId) = $event)),
                      class: Y$1(["select", { 'is-invalid': touched.category && errors.category && !form.rootId }]),
                      onChange: onRootChange
                    }, [
                      _cache[27] || (_cache[27] = ih("option", {
                        value: "",
                        disabled: ""
                      }, "请选择大类", -1)),
                      (ie$1(true), io(r8, null, lD(tree.value, (root) => {
                        return (ie$1(), io("option", {
                          key: root.id,
                          value: root.id
                        }, eu(root.name), 9, _hoisted_43$3))
                      }), 128))
                    ], 34), [
                      [su, form.rootId]
                    ])
                  ]),
                  ih("div", _hoisted_44$3, [
                    _cache[30] || (_cache[30] = ih("label", {
                      class: "field-label",
                      for: "submit-small"
                    }, [
                      i_(" 小类 "),
                      ih("span", {
                        class: "required-mark",
                        "aria-hidden": "true"
                      }, "*")
                    ], -1)),
                    nf(ih("select", {
                      id: "submit-small",
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.smallId) = $event)),
                      class: Y$1(["select", { 'is-invalid': touched.category && errors.category && form.rootId && !form.smallId }]),
                      disabled: !form.rootId,
                      onChange: onSmallChange
                    }, [
                      _cache[29] || (_cache[29] = ih("option", {
                        value: "",
                        disabled: ""
                      }, "请选择小类", -1)),
                      (ie$1(true), io(r8, null, lD(smallOptions.value, (small) => {
                        return (ie$1(), io("option", {
                          key: small.id,
                          value: small.id
                        }, eu(small.name), 9, _hoisted_46$3))
                      }), 128))
                    ], 42, _hoisted_45$3), [
                      [su, form.smallId]
                    ])
                  ]),
                  ih("div", _hoisted_47$3, [
                    _cache[31] || (_cache[31] = ih("label", {
                      class: "field-label",
                      for: "submit-third"
                    }, "第三级", -1)),
                    nf(ih("select", {
                      id: "submit-third",
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.thirdId) = $event)),
                      class: Y$1(["select", { 'is-invalid': touched.category && errors.category && smallNeedsThird.value && !form.thirdId }]),
                      disabled: !form.smallId || smallIsLeaf.value,
                      onChange: _cache[8] || (_cache[8] = $event => (validateCategory(false)))
                    }, [
                      ih("option", _hoisted_49$3, eu(smallIsLeaf.value ? '该小类无第三级' : '请选择第三级'), 1),
                      (ie$1(true), io(r8, null, lD(thirdOptions.value, (third) => {
                        return (ie$1(), io("option", {
                          key: third.id,
                          value: third.id
                        }, eu(third.name), 9, _hoisted_50$3))
                      }), 128))
                    ], 42, _hoisted_48$3), [
                      [su, form.thirdId]
                    ])
                  ])
                ])),
          (smallIsLeaf.value)
            ? (ie$1(), io("p", _hoisted_51$3, [
                _cache[32] || (_cache[32] = ih("span", { "aria-hidden": "true" }, "✓", -1)),
                i_("「" + eu(selectedSmall.value.name) + "」没有第三级，已作为最终投稿栏目。 ", 1)
              ]))
            : ib("", true),
          (touched.category && errors.category)
            ? (ie$1(), io("p", _hoisted_52$3, eu(errors.category), 1))
            : ib("", true),
          (selectedPath.value.length)
            ? (ie$1(), io("div", _hoisted_53$3, [
                _cache[33] || (_cache[33] = ih("span", { class: "target-preview-label" }, "将投稿至", -1)),
                (ie$1(true), io(r8, null, lD(selectedPath.value, (part, index) => {
                  return (ie$1(), io("span", {
                    key: `${part}-${index}`,
                    class: "target-preview-part"
                  }, [
                    i_(eu(part), 1),
                    (index < selectedPath.value.length - 1)
                      ? (ie$1(), io("span", _hoisted_54$3, "/"))
                      : ib("", true)
                  ]))
                }), 128)),
                (selectedLeaf.value && !selectedThird.value)
                  ? (ie$1(), io("span", _hoisted_55$3, "末级栏目"))
                  : ib("", true)
              ]))
            : ib("", true),
          _cache[40] || (_cache[40] = ih("div", { class: "form-section-title second" }, [
            ih("span", { class: "form-section-index" }, "03"),
            ih("div", null, [
              ih("h2", null, "补充信息"),
              ih("p", null, "可选填，帮助审核者更快了解这份资源。")
            ])
          ], -1)),
          ih("div", _hoisted_56$3, [
            (!isAdminUser.value)
              ? (ie$1(), io("label", {
                  key: 0,
                  class: Y$1(["anonymous-option", { active: form.anonymous }])
                }, [
                  nf(ih("input", {
                    "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.anonymous) = $event)),
                    type: "checkbox"
                  }, null, 512), [
                    [so, form.anonymous]
                  ]),
                  _cache[34] || (_cache[34] = ih("span", { class: "anonymous-option-text" }, [
                    ih("span", { class: "anonymous-option-title" }, "匿名投稿"),
                    ih("span", { class: "anonymous-option-hint" }, "通过审核后资源会显示「匿名」标签，其他用户无法点击查看你的主页。")
                  ], -1))
                ], 2))
              : (ie$1(), io("p", _hoisted_57$3, "管理员投稿将显示「管理员」标签，其他用户可以点击查看你的主页。"))
          ]),
          ih("div", _hoisted_58$3, [
            _cache[35] || (_cache[35] = ih("label", {
              class: "field-label",
              for: "submit-source"
            }, "来源 / 作者", -1)),
            nf(ih("input", {
              id: "submit-source",
              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.source) = $event)),
              type: "text",
              class: Y$1(["input", { 'is-invalid': touched.source && errors.source }]),
              placeholder: "例如：公众号名称、作者姓名或期刊",
              autocomplete: "off",
              onBlur: _cache[11] || (_cache[11] = $event => {touched.source = true; validateSource();}),
              onInput: _cache[12] || (_cache[12] = $event => (touched.source && validateSource()))
            }, null, 34), [
              [si, form.source]
            ]),
            (touched.source && errors.source)
              ? (ie$1(), io("p", _hoisted_59$2, eu(errors.source), 1))
              : ib("", true)
          ]),
          ih("div", _hoisted_60$2, [
            ih("div", _hoisted_61$2, [
              _cache[36] || (_cache[36] = ih("label", {
                class: "field-label",
                for: "submit-reason"
              }, "推荐理由", -1)),
              ih("span", {
                class: Y$1(["char-count", { 'is-over': form.reason.length > REASON_MAX }])
              }, eu(form.reason.length) + " / " + eu(REASON_MAX), 3)
            ]),
            nf(ih("textarea", {
              id: "submit-reason",
              "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((form.reason) = $event)),
              class: Y$1(["textarea", { 'is-invalid': errors.reason }]),
              rows: "4",
              placeholder: "这份资源为什么值得看？它解决了什么问题，或给了你什么启发？",
              onInput: onReasonInput,
              onBlur: _cache[14] || (_cache[14] = $event => {touched.reason = true; validateReason();})
            }, null, 34), [
              [si, form.reason]
            ]),
            (errors.reason)
              ? (ie$1(), io("p", _hoisted_62$2, eu(errors.reason), 1))
              : (ie$1(), io("p", _hoisted_63$2, "最多 " + eu(REASON_MAX) + " 字，简明扼要即可。"))
          ]),
          ih("div", _hoisted_64$2, [
            ih("button", {
              type: "submit",
              class: "btn btn-primary btn-lg",
              disabled: submitting.value || treeLoading.value
            }, eu(submitting.value ? '提交中…' : '提交投稿'), 9, _hoisted_65$2),
            ig(_component_router_link, {
              to: { path: '/me', query: { tab: 'submissions' } },
              class: "btn btn-ghost btn-lg"
            }, {
              default: nc(() => [...(_cache[37] || (_cache[37] = [
                i_(" 查看我的投稿 ", -1)
              ]))]),
              _: 1
            })
          ])
        ], 32),
        _cache[41] || (_cache[41] = iy("<aside class=\"submit-aside\" data-v-03c28ce6><div class=\"aside-card card\" data-v-03c28ce6><h2 class=\"aside-title\" data-v-03c28ce6>审核流程</h2><ol class=\"flow-list\" data-v-03c28ce6><li data-v-03c28ce6><span class=\"flow-index\" data-v-03c28ce6>1</span><div data-v-03c28ce6><strong data-v-03c28ce6>提交</strong><p data-v-03c28ce6>填写资源信息并选择最终栏目。</p></div></li><li data-v-03c28ce6><span class=\"flow-index\" data-v-03c28ce6>2</span><div data-v-03c28ce6><strong data-v-03c28ce6>审核</strong><p data-v-03c28ce6>管理员可通过、调整栏目或驳回并说明原因。</p></div></li><li data-v-03c28ce6><span class=\"flow-index\" data-v-03c28ce6>3</span><div data-v-03c28ce6><strong data-v-03c28ce6>收录</strong><p data-v-03c28ce6>通过后资源会出现在对应栏目页，并标注「投稿收录」。</p></div></li></ol></div><div class=\"aside-card card aside-tip\" data-v-03c28ce6><h2 class=\"aside-title\" data-v-03c28ce6>投稿小贴士</h2><ul class=\"tip-list\" data-v-03c28ce6><li data-v-03c28ce6>优先推荐你真正看过、确实有收获的资源。</li><li data-v-03c28ce6>标题尽量与原文一致，避免夸张改写；视频请配一张清晰的封面。</li><li data-v-03c28ce6>链接最好是公开可访问的网页，而非需要登录的私有链接。</li><li data-v-03c28ce6>当前为前端演示：投稿记录保存在本机 localStorage，可在「我的投稿」中撤回待审核投稿。</li></ul></div><div class=\"aside-quote\" data-v-03c28ce6><p data-v-03c28ce6>“分享一份好资源，也是在为后来者点一盏灯。”</p></div></aside>", 1))
      ])
    ])
  ]))
}
}

};
const SubmitView = /*#__PURE__*/_export_sfc(_sfc_main$6, [['__scopeId',"data-v-03c28ce6"]]);

const _hoisted_1$5 = { class: "sub-manager" };
const _hoisted_2$5 = {
  key: 0,
  class: "notice notice-danger sub-load-error",
  role: "alert"
};
const _hoisted_3$5 = {
  key: 1,
  class: "sub-layout",
  "aria-hidden": "true"
};
const _hoisted_4$5 = { class: "card sub-card" };
const _hoisted_5$4 = {
  key: 2,
  class: "sub-layout"
};
const _hoisted_6$4 = { class: "card sub-card sub-tree-card" };
const _hoisted_7$3 = { class: "sub-selected-bar" };
const _hoisted_8$3 = { class: "sub-selected-info" };
const _hoisted_9$3 = { class: "sub-selected-count" };
const _hoisted_10$3 = ["disabled"];
const _hoisted_11$3 = {
  key: 0,
  class: "sub-selected-chips"
};
const _hoisted_12$3 = ["title", "onClick"];
const _hoisted_13$3 = {
  class: "sub-tree",
  role: "tree",
  "aria-label": "栏目订阅树"
};
const _hoisted_14$3 = ["aria-expanded"];
const _hoisted_15$3 = ["aria-label", "aria-expanded", "onClick"];
const _hoisted_16$3 = {
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2.2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "aria-hidden": "true"
};
const _hoisted_17$2 = {
  key: 0,
  d: "M6 9l6 6 6-6"
};
const _hoisted_18$2 = {
  key: 1,
  d: "M9 6l6 6-6 6"
};
const _hoisted_19$2 = { class: "sub-tree-check" };
const _hoisted_20$2 = ["checked", ".indeterminate", "onChange"];
const _hoisted_21$2 = { class: "sub-tree-name" };
const _hoisted_22$2 = { class: "sub-tree-count" };
const _hoisted_23$2 = {
  key: 0,
  class: "sub-tree-children"
};
const _hoisted_24$2 = ["aria-expanded"];
const _hoisted_25$2 = ["aria-label", "aria-expanded", "onClick"];
const _hoisted_26$2 = {
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2.2",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "aria-hidden": "true"
};
const _hoisted_27$2 = {
  key: 0,
  d: "M6 9l6 6 6-6"
};
const _hoisted_28$2 = {
  key: 1,
  d: "M9 6l6 6-6 6"
};
const _hoisted_29$2 = {
  key: 1,
  class: "sub-tree-toggle-spacer",
  "aria-hidden": "true"
};
const _hoisted_30$2 = { class: "sub-tree-check" };
const _hoisted_31$2 = ["checked", ".indeterminate", "onChange"];
const _hoisted_32$2 = { class: "sub-tree-name" };
const _hoisted_33$2 = {
  key: 0,
  class: "sub-tree-sub-count"
};
const _hoisted_34$2 = {
  key: 0,
  class: "sub-tree-grandchildren"
};
const _hoisted_35$2 = ["checked", "onChange"];
const _hoisted_36$2 = { class: "sub-tree-name" };
const _hoisted_37$2 = { class: "sub-tree-count" };
const _hoisted_38$2 = { class: "sub-side" };
const _hoisted_39$2 = { class: "card sub-card sub-settings-card" };
const _hoisted_40$2 = {
  class: "channel-list",
  role: "radiogroup",
  "aria-label": "通知方式"
};
const _hoisted_41$2 = ["disabled"];
const _hoisted_42$2 = { class: "channel-body" };
const _hoisted_43$2 = {
  key: 0,
  class: "channel-contact"
};
const _hoisted_44$2 = {
  key: 1,
  class: "channel-missing"
};
const _hoisted_45$2 = ["disabled"];
const _hoisted_46$2 = { class: "channel-body" };
const _hoisted_47$2 = {
  key: 0,
  class: "channel-contact"
};
const _hoisted_48$2 = {
  key: 1,
  class: "channel-missing"
};
const _hoisted_49$2 = { class: "current-contact" };
const _hoisted_50$2 = { key: 0 };
const _hoisted_51$2 = {
  key: 1,
  class: "current-contact-empty"
};
const _hoisted_52$2 = { class: "current-contact-channel" };
const _hoisted_53$2 = {
  key: 0,
  class: "sub-updated"
};
const _hoisted_54$2 = {
  key: 1,
  class: "notice notice-danger sub-save-error",
  role: "alert"
};
const _hoisted_55$2 = ["disabled"];
const _hoisted_56$2 = { class: "card sub-card sub-summary-card" };
const _hoisted_57$2 = { class: "summary-stat" };
const _hoisted_58$2 = { class: "summary-number" };


const _sfc_main$5 = {
  __name: 'SubscriptionManager',
  setup(__props) {

const toast = useToast();

const loading = tk(true);
const error = tk('');
const tree = tk([]);
const record = tk({
  leafIds: [],
  channel: 'email',
  email: '',
  phone: '',
  contact: '',
  updatedAt: '',
});

const selectedSet = tk(new Set());
const channel = tk('email');
const expandedRoots = tk(new Set());
const expandedSmalls = tk(new Set());
const saving = tk(false);
const saveError = tk('');
const savedSnapshot = tk('');
const leafCount = tk(0);

let leafMap = new Map();
let orderedLeaves = [];

const selectedLeaves = iK(() =>
  orderedLeaves.filter((leaf) => selectedSet.value.has(leaf.id)),
);
const activeContact = iK(() =>
  channel.value === 'phone' ? record.value.phone || '' : record.value.email || '',
);
const hasEmail = iK(() => !!record.value.email);
const hasPhone = iK(() => !!record.value.phone);

function buildLeafMap(node) {
  if (!node.children || node.children.length === 0) {
    leafMap.set(node.id, [node.id]);
    return [node.id]
  }
  const ids = [];
  for (const child of node.children) ids.push(...buildLeafMap(child));
  leafMap.set(node.id, ids);
  return ids
}

function leafIdsFor(node) {
  return leafMap.get(node.id) || []
}

function stateFor(node) {
  const ids = leafIdsFor(node);
  let selected = 0;
  for (const id of ids) {
    if (selectedSet.value.has(id)) selected += 1;
  }
  return {
    total: ids.length,
    selected,
    all: ids.length > 0 && selected === ids.length,
    partial: selected > 0 && selected < ids.length,
  }
}

function snapshotOf(leafIds, nextChannel) {
  return JSON.stringify({ leafIds: [...leafIds].sort(), channel: nextChannel })
}

const dirty = iK(
  () => snapshotOf(selectedSet.value, channel.value) !== savedSnapshot.value,
);

function collapseAll() {
  expandedRoots.value = new Set();
  expandedSmalls.value = new Set();
}

function expandAll() {
  const roots = new Set();
  const smalls = new Set();
  for (const root of tree.value) {
    roots.add(root.id);
    for (const small of root.children || []) {
      if (small.children && small.children.length) smalls.add(small.id);
    }
  }
  expandedRoots.value = roots;
  expandedSmalls.value = smalls;
}

function toggleRoot(id) {
  const next = new Set(expandedRoots.value);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  expandedRoots.value = next;
}

function toggleSmall(id) {
  const next = new Set(expandedSmalls.value);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  expandedSmalls.value = next;
}

function toggleLeaf(id) {
  const next = new Set(selectedSet.value);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  selectedSet.value = next;
  saveError.value = '';
}

function onNodeCheck(node, targetChecked) {
  const ids = leafIdsFor(node);
  const next = new Set(selectedSet.value);
  if (targetChecked) for (const id of ids) next.add(id);
  else for (const id of ids) next.delete(id);
  selectedSet.value = next;
  saveError.value = '';
}

function clearSelection() {
  if (!selectedSet.value.size) return
  selectedSet.value = new Set();
  saveError.value = '';
}

function onChannelChange() {
  saveError.value = '';
}

async function load() {
  loading.value = true;
  error.value = '';
  saveError.value = '';
  try {
    const [treeData, snapshot] = await Promise.all([
      api.getCategoryTree(),
      api.subscriptions.get(),
    ]);
    tree.value = treeData || [];
    leafMap = new Map();
    orderedLeaves = [];
    for (const root of tree.value) {
      buildLeafMap(root);
      const collect = (node) => {
        if (!node.children || node.children.length === 0) {
          orderedLeaves.push({ id: node.id, name: node.name });
          return
        }
        for (const child of node.children) collect(child);
      };
      collect(root);
    }

    leafCount.value = orderedLeaves.length;
    const knownLeafIds = new Set(orderedLeaves.map((leaf) => leaf.id));
    const initialLeafIds = (snapshot.leafIds || []).filter((id) => knownLeafIds.has(id));
    record.value = {
      leafIds: snapshot.leafIds || [],
      channel: snapshot.channel || 'email',
      email: snapshot.email || '',
      phone: snapshot.phone || '',
      contact: snapshot.contact || '',
      updatedAt: snapshot.updatedAt || '',
    };

    let nextChannel = record.value.channel;
    if (nextChannel === 'email' && !record.value.email && record.value.phone) nextChannel = 'phone';
    if (nextChannel === 'phone' && !record.value.phone && record.value.email) nextChannel = 'email';
    channel.value = nextChannel;
    selectedSet.value = new Set(initialLeafIds);
    savedSnapshot.value = snapshotOf(initialLeafIds, nextChannel);
    expandAll();
  } catch (err) {
    error.value = err?.message || '订阅设置加载失败';
  } finally {
    loading.value = false;
  }
}

async function save() {
  if (saving.value || loading.value) return
  saveError.value = '';
  const knownLeafIds = new Set(orderedLeaves.map((leaf) => leaf.id));
  const leafIds = [...selectedSet.value].filter((id) => knownLeafIds.has(id));
  saving.value = true;
  try {
    const saved = await api.subscriptions.save({ leafIds, channel: channel.value });
    record.value = {
      leafIds: saved.leafIds || [],
      channel: saved.channel,
      email: saved.email || '',
      phone: saved.phone || '',
      contact: saved.contact || '',
      updatedAt: saved.updatedAt || '',
    };
    selectedSet.value = new Set(saved.leafIds || []);
    channel.value = saved.channel;
    savedSnapshot.value = snapshotOf(saved.leafIds || [], saved.channel);
    toast.success('订阅设置已保存');
  } catch (err) {
    const message = err?.message || '保存失败，请稍后再试';
    saveError.value = message;
    toast.error(message);
  } finally {
    saving.value = false;
  }
}

function formatDateTime(value) {
  if (!value) return ''
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

lx(load);

return (_ctx, _cache) => {
  return (ie$1(), io("section", _hoisted_1$5, [
    _cache[19] || (_cache[19] = ih("div", { class: "notice notice-warning sub-effective" }, [
      ih("span", { "aria-hidden": "true" }, "⏳"),
      ih("span", null, [
        ih("strong", null, "后台接入后生效。"),
        i_("当前订阅与通知设置仅保存在本机 localStorage，用于演示完整交互；后端接入后由服务端按所选方式发送通知。")
      ])
    ], -1)),
    (error.value)
      ? (ie$1(), io("div", _hoisted_2$5, [
          ih("span", null, eu(error.value), 1),
          ih("button", {
            type: "button",
            class: "btn btn-sm",
            onClick: load
          }, "重试")
        ]))
      : (loading.value)
        ? (ie$1(), io("div", _hoisted_3$5, [
            ih("div", _hoisted_4$5, [
              _cache[3] || (_cache[3] = ih("div", { class: "skeleton skeleton-title-lg" }, null, -1)),
              (ie$1(), io(r8, null, lD(9, (index) => {
                return ih("div", {
                  key: index,
                  class: "sub-skeleton-row"
                }, [
                  _cache[2] || (_cache[2] = ih("div", { class: "skeleton skeleton-check" }, null, -1)),
                  ih("div", {
                    class: "skeleton skeleton-label",
                    style: G$1({ width: `${28 + ((index * 9) % 34)}%` })
                  }, null, 4)
                ])
              }), 64))
            ]),
            _cache[4] || (_cache[4] = iy("<div class=\"card sub-card\" data-v-71da6462><div class=\"skeleton skeleton-title-lg\" data-v-71da6462></div><div class=\"skeleton skeleton-block\" data-v-71da6462></div><div class=\"skeleton skeleton-block\" data-v-71da6462></div><div class=\"skeleton skeleton-btn\" data-v-71da6462></div></div>", 1))
          ]))
        : (ie$1(), io("div", _hoisted_5$4, [
            ih("div", _hoisted_6$4, [
              ih("div", { class: "sub-card-head" }, [
                _cache[5] || (_cache[5] = ih("div", null, [
                  ih("h2", { class: "sub-card-title" }, "选择订阅栏目"),
                  ih("p", { class: "sub-card-desc" }, "订阅单位为末级栏目：有第三级时订阅第三级，否则订阅小类。")
                ], -1)),
                ih("div", { class: "sub-tree-actions" }, [
                  ih("button", {
                    type: "button",
                    class: "btn btn-xs btn-ghost",
                    onClick: expandAll
                  }, "全部展开"),
                  ih("button", {
                    type: "button",
                    class: "btn btn-xs btn-ghost",
                    onClick: collapseAll
                  }, "全部收起")
                ])
              ]),
              ih("div", _hoisted_7$3, [
                ih("div", _hoisted_8$3, [
                  ih("span", _hoisted_9$3, [
                    _cache[6] || (_cache[6] = i_("已选 ", -1)),
                    ih("strong", null, eu(selectedSet.value.size), 1),
                    i_(" / " + eu(leafCount.value) + " 个末级栏目", 1)
                  ]),
                  ih("button", {
                    type: "button",
                    class: "btn btn-xs btn-ghost sub-clear-btn",
                    disabled: !selectedSet.value.size,
                    onClick: clearSelection
                  }, " 清空已选 ", 8, _hoisted_10$3)
                ]),
                (selectedLeaves.value.length)
                  ? (ie$1(), io("div", _hoisted_11$3, [
                      (ie$1(true), io(r8, null, lD(selectedLeaves.value, (leaf) => {
                        return (ie$1(), io("button", {
                          key: leaf.id,
                          type: "button",
                          class: "sub-selected-chip",
                          title: `取消订阅：${leaf.name}`,
                          onClick: $event => (toggleLeaf(leaf.id))
                        }, [
                          i_(eu(leaf.name) + " ", 1),
                          _cache[7] || (_cache[7] = ih("span", { "aria-hidden": "true" }, "×", -1))
                        ], 8, _hoisted_12$3))
                      }), 128))
                    ]))
                  : ib("", true)
              ]),
              ih("div", _hoisted_13$3, [
                (ie$1(true), io(r8, null, lD(tree.value, (root) => {
                  return (ie$1(), io("div", {
                    key: root.id,
                    class: "sub-tree-group"
                  }, [
                    ih("div", {
                      class: "sub-tree-row sub-tree-root",
                      role: "treeitem",
                      "aria-expanded": expandedRoots.value.has(root.id)
                    }, [
                      ih("button", {
                        type: "button",
                        class: "sub-tree-toggle",
                        "aria-label": `${expandedRoots.value.has(root.id) ? '收起' : '展开'}${root.name}`,
                        "aria-expanded": expandedRoots.value.has(root.id),
                        onClick: $event => (toggleRoot(root.id))
                      }, [
                        (ie$1(), io("svg", _hoisted_16$3, [
                          (expandedRoots.value.has(root.id))
                            ? (ie$1(), io("path", _hoisted_17$2))
                            : (ie$1(), io("path", _hoisted_18$2))
                        ]))
                      ], 8, _hoisted_15$3),
                      ih("label", _hoisted_19$2, [
                        ih("input", {
                          type: "checkbox",
                          checked: stateFor(root).all,
                          ".indeterminate": stateFor(root).partial,
                          onChange: $event => (onNodeCheck(root, $event.target.checked))
                        }, null, 40, _hoisted_20$2),
                        ih("span", _hoisted_21$2, eu(root.name), 1)
                      ]),
                      ih("span", _hoisted_22$2, eu(stateFor(root).selected) + "/" + eu(stateFor(root).total), 1)
                    ], 8, _hoisted_14$3),
                    (expandedRoots.value.has(root.id))
                      ? (ie$1(), io("div", _hoisted_23$2, [
                          (ie$1(true), io(r8, null, lD(root.children || [], (small) => {
                            return (ie$1(), io("div", {
                              key: small.id,
                              class: "sub-tree-group"
                            }, [
                              ih("div", {
                                class: "sub-tree-row sub-tree-small",
                                role: "treeitem",
                                "aria-expanded": small.children && small.children.length ? expandedSmalls.value.has(small.id) : undefined
                              }, [
                                (small.children && small.children.length)
                                  ? (ie$1(), io("button", {
                                      key: 0,
                                      type: "button",
                                      class: "sub-tree-toggle",
                                      "aria-label": `${expandedSmalls.value.has(small.id) ? '收起' : '展开'}${small.name}`,
                                      "aria-expanded": expandedSmalls.value.has(small.id),
                                      onClick: $event => (toggleSmall(small.id))
                                    }, [
                                      (ie$1(), io("svg", _hoisted_26$2, [
                                        (expandedSmalls.value.has(small.id))
                                          ? (ie$1(), io("path", _hoisted_27$2))
                                          : (ie$1(), io("path", _hoisted_28$2))
                                      ]))
                                    ], 8, _hoisted_25$2))
                                  : (ie$1(), io("span", _hoisted_29$2)),
                                ih("label", _hoisted_30$2, [
                                  ih("input", {
                                    type: "checkbox",
                                    checked: stateFor(small).all,
                                    ".indeterminate": stateFor(small).partial,
                                    onChange: $event => (onNodeCheck(small, $event.target.checked))
                                  }, null, 40, _hoisted_31$2),
                                  ih("span", _hoisted_32$2, eu(small.name), 1),
                                  (small.children && small.children.length)
                                    ? (ie$1(), io("span", _hoisted_33$2, eu(stateFor(small).selected) + "/" + eu(stateFor(small).total), 1))
                                    : ib("", true)
                                ])
                              ], 8, _hoisted_24$2),
                              (small.children && small.children.length && expandedSmalls.value.has(small.id))
                                ? (ie$1(), io("div", _hoisted_34$2, [
                                    (ie$1(true), io(r8, null, lD(small.children, (third) => {
                                      return (ie$1(), io("label", {
                                        key: third.id,
                                        class: "sub-tree-row sub-tree-leaf",
                                        role: "treeitem"
                                      }, [
                                        ih("input", {
                                          type: "checkbox",
                                          checked: selectedSet.value.has(third.id),
                                          onChange: $event => (toggleLeaf(third.id))
                                        }, null, 40, _hoisted_35$2),
                                        ih("span", _hoisted_36$2, eu(third.name), 1),
                                        ih("span", _hoisted_37$2, eu(third.articleCount || 0), 1)
                                      ]))
                                    }), 128))
                                  ]))
                                : ib("", true)
                            ]))
                          }), 128))
                        ]))
                      : ib("", true)
                  ]))
                }), 128))
              ])
            ]),
            ih("aside", _hoisted_38$2, [
              ih("div", _hoisted_39$2, [
                _cache[13] || (_cache[13] = ih("h2", { class: "sub-card-title" }, "通知方式", -1)),
                _cache[14] || (_cache[14] = ih("p", { class: "sub-card-desc" }, "使用你的注册联系方式接收所订阅栏目的更新通知。", -1)),
                ih("div", _hoisted_40$2, [
                  ih("label", {
                    class: Y$1(["channel-option", { active: channel.value === 'email', disabled: !hasEmail.value }])
                  }, [
                    nf(ih("input", {
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((channel).value = $event)),
                      type: "radio",
                      name: "sub-channel",
                      value: "email",
                      disabled: !hasEmail.value,
                      onChange: onChannelChange
                    }, null, 40, _hoisted_41$2), [
                      [sa, channel.value]
                    ]),
                    _cache[9] || (_cache[9] = ih("span", {
                      class: "channel-icon",
                      "aria-hidden": "true"
                    }, "✉️", -1)),
                    ih("span", _hoisted_42$2, [
                      _cache[8] || (_cache[8] = ih("span", { class: "channel-name" }, "邮箱", -1)),
                      (hasEmail.value)
                        ? (ie$1(), io("span", _hoisted_43$2, eu(record.value.email), 1))
                        : (ie$1(), io("span", _hoisted_44$2, "未绑定邮箱，请先在「资料」中补充"))
                    ])
                  ], 2),
                  ih("label", {
                    class: Y$1(["channel-option", { active: channel.value === 'phone', disabled: !hasPhone.value }])
                  }, [
                    nf(ih("input", {
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((channel).value = $event)),
                      type: "radio",
                      name: "sub-channel",
                      value: "phone",
                      disabled: !hasPhone.value,
                      onChange: onChannelChange
                    }, null, 40, _hoisted_45$2), [
                      [sa, channel.value]
                    ]),
                    _cache[11] || (_cache[11] = ih("span", {
                      class: "channel-icon",
                      "aria-hidden": "true"
                    }, "📱", -1)),
                    ih("span", _hoisted_46$2, [
                      _cache[10] || (_cache[10] = ih("span", { class: "channel-name" }, "手机号", -1)),
                      (hasPhone.value)
                        ? (ie$1(), io("span", _hoisted_47$2, eu(record.value.phone), 1))
                        : (ie$1(), io("span", _hoisted_48$2, "未绑定手机号，请先在「资料」中补充"))
                    ])
                  ], 2)
                ]),
                ih("div", _hoisted_49$2, [
                  _cache[12] || (_cache[12] = ih("span", { class: "current-contact-label" }, "当前联系方式", -1)),
                  (activeContact.value)
                    ? (ie$1(), io("strong", _hoisted_50$2, eu(activeContact.value), 1))
                    : (ie$1(), io("span", _hoisted_51$2, "尚未绑定可用联系方式")),
                  ih("span", _hoisted_52$2, eu(channel.value === 'phone' ? '手机号' : '邮箱'), 1)
                ]),
                (record.value.updatedAt)
                  ? (ie$1(), io("div", _hoisted_53$2, " 上次保存：" + eu(formatDateTime(record.value.updatedAt)), 1))
                  : ib("", true),
                (saveError.value)
                  ? (ie$1(), io("div", _hoisted_54$2, [
                      ih("span", null, eu(saveError.value), 1)
                    ]))
                  : ib("", true),
                ih("button", {
                  type: "button",
                  class: "btn btn-primary btn-block sub-save-btn",
                  disabled: saving.value || !dirty.value,
                  onClick: save
                }, eu(saving.value ? '保存中…' : dirty.value ? '保存订阅设置' : '设置已保存'), 9, _hoisted_55$2),
                _cache[15] || (_cache[15] = ih("p", { class: "sub-save-hint" }, "保存后会立即记录在本机；刷新页面仍会保留。", -1))
              ]),
              ih("div", _hoisted_56$2, [
                _cache[17] || (_cache[17] = ih("h2", { class: "sub-card-title" }, "订阅概览", -1)),
                ih("div", _hoisted_57$2, [
                  ih("span", _hoisted_58$2, eu(selectedSet.value.size), 1),
                  _cache[16] || (_cache[16] = ih("span", { class: "summary-unit" }, "个末级栏目已选", -1))
                ]),
                _cache[18] || (_cache[18] = ih("ul", { class: "summary-tips" }, [
                  ih("li", null, "勾选大类或小类，会选中其下全部末级栏目。"),
                  ih("li", null, "半选状态表示只选中了部分子栏目。"),
                  ih("li", null, "取消勾选父级，会移除其下全部订阅。")
                ], -1))
              ])
            ])
          ]))
  ]))
}
}

};
const SubscriptionManager = /*#__PURE__*/_export_sfc(_sfc_main$5, [['__scopeId',"data-v-71da6462"]]);

const _hoisted_1$4 = { class: "page me-page" };
const _hoisted_2$4 = { class: "container" };
const _hoisted_3$4 = { class: "me-hero card" };
const _hoisted_4$4 = {
  class: "me-hero-avatar",
  "aria-hidden": "true"
};
const _hoisted_5$3 = { class: "me-hero-main" };
const _hoisted_6$3 = { class: "me-hero-name-row" };
const _hoisted_7$2 = { class: "me-hero-name" };
const _hoisted_8$2 = { class: "me-hero-contact" };
const _hoisted_9$2 = {
  key: 0,
  class: "me-contact-chip"
};
const _hoisted_10$2 = {
  key: 1,
  class: "me-contact-chip"
};
const _hoisted_11$2 = {
  key: 2,
  class: "me-contact-chip me-contact-muted"
};
const _hoisted_12$2 = { class: "me-hero-actions" };
const _hoisted_13$2 = {
  class: "me-tabs",
  "aria-label": "个人中心导航"
};
const _hoisted_14$2 = ["aria-selected", "onClick"];
const _hoisted_15$2 = {
  class: "me-tab-icon",
  "aria-hidden": "true"
};
const _hoisted_16$2 = {
  key: 0,
  class: "me-tab-count"
};
const _hoisted_17$1 = {
  key: 0,
  class: "me-panel",
  role: "tabpanel",
  "aria-label": "资料"
};
const _hoisted_18$1 = { class: "profile-layout" };
const _hoisted_19$1 = {
  key: 0,
  class: "notice notice-danger profile-alert",
  role: "alert"
};
const _hoisted_20$1 = { class: "field" };
const _hoisted_21$1 = {
  key: 0,
  class: "field-error"
};
const _hoisted_22$1 = {
  key: 1,
  class: "field-hint"
};
const _hoisted_23$1 = { class: "profile-contact-grid" };
const _hoisted_24$1 = { class: "field" };
const _hoisted_25$1 = {
  key: 0,
  class: "field-error"
};
const _hoisted_26$1 = {
  key: 1,
  class: "field-hint"
};
const _hoisted_27$1 = { class: "field" };
const _hoisted_28$1 = {
  key: 0,
  class: "field-error"
};
const _hoisted_29$1 = {
  key: 1,
  class: "field-hint"
};
const _hoisted_30$1 = { class: "profile-actions" };
const _hoisted_31$1 = ["disabled"];
const _hoisted_32$1 = ["disabled"];
const _hoisted_33$1 = { class: "profile-side" };
const _hoisted_34$1 = { class: "card profile-side-card" };
const _hoisted_35$1 = { class: "profile-facts" };
const _hoisted_36$1 = { class: "profile-fact-break" };
const _hoisted_37$1 = { class: "card profile-side-card profile-danger" };
const _hoisted_38$1 = {
  key: 1,
  class: "me-panel",
  role: "tabpanel",
  "aria-label": "我的收藏"
};
const _hoisted_39$1 = { class: "me-panel-head" };
const _hoisted_40$1 = { class: "me-panel-desc" };
const _hoisted_41$1 = { class: "card favorites-card" };
const _hoisted_42$1 = {
  key: 0,
  class: "favorites-loading"
};
const _hoisted_43$1 = {
  key: 1,
  class: "notice notice-danger favorites-error",
  role: "alert"
};
const _hoisted_44$1 = {
  key: 3,
  class: "favorites-list"
};
const _hoisted_45$1 = ["src"];
const _hoisted_46$1 = { class: "favorite-main" };
const _hoisted_47$1 = { class: "favorite-title-line" };
const _hoisted_48$1 = ["href", "title"];
const _hoisted_49$1 = {
  key: 0,
  class: "tag tag-gold"
};
const _hoisted_50$1 = { class: "favorite-meta" };
const _hoisted_51$1 = {
  key: 0,
  class: "favorite-date"
};
const _hoisted_52$1 = { class: "favorite-added" };
const _hoisted_53$1 = ["disabled", "onClick"];
const _hoisted_54$1 = {
  key: 2,
  class: "me-panel",
  role: "tabpanel",
  "aria-label": "我的投稿"
};
const _hoisted_55$1 = { class: "me-panel-head" };
const _hoisted_56$1 = {
  class: "submission-status-tabs",
  role: "tablist",
  "aria-label": "投稿状态筛选"
};
const _hoisted_57$1 = ["aria-selected", "onClick"];
const _hoisted_58$1 = { class: "submission-filter-count" };
const _hoisted_59$1 = {
  key: 0,
  class: "notice notice-danger submissions-error",
  role: "alert"
};
const _hoisted_60$1 = {
  key: 1,
  class: "submissions-skeleton",
  "aria-hidden": "true"
};
const _hoisted_61$1 = {
  key: 4,
  class: "submissions-list"
};
const _hoisted_62$1 = ["src"];
const _hoisted_63$1 = { class: "submission-main" };
const _hoisted_64$1 = { class: "submission-title-line" };
const _hoisted_65$1 = ["href"];
const _hoisted_66$1 = ["title"];
const _hoisted_67$1 = { class: "submission-meta-grid" };
const _hoisted_68$1 = { class: "submission-meta-item" };
const _hoisted_69$1 = { class: "submission-meta-value" };
const _hoisted_70$1 = {
  key: 0,
  class: "submission-meta-item"
};
const _hoisted_71$1 = { class: "submission-meta-item" };
const _hoisted_72$1 = { class: "submission-meta-value" };
const _hoisted_73$1 = {
  key: 0,
  class: "submission-extra-line"
};
const _hoisted_74$1 = {
  key: 1,
  class: "submission-extra-line"
};
const _hoisted_75$1 = {
  key: 2,
  class: "submission-reject"
};
const _hoisted_76$1 = {
  key: 3,
  class: "submission-approved"
};
const _hoisted_77$1 = {
  key: 4,
  class: "submission-withdrawn"
};
const _hoisted_78$1 = {
  key: 1,
  class: "submission-actions"
};
const _hoisted_79$1 = ["onClick"];
const _hoisted_80$1 = {
  key: 3,
  class: "me-panel",
  role: "tabpanel",
  "aria-label": "我的订阅"
};
const _hoisted_81$1 = {
  key: 1,
  class: "me-guest"
};


const _sfc_main$4 = {
  __name: 'MeView',
  setup(__props) {

const route = Dt();
const router = Et();
const { currentUser, isAdmin, logout, updateProfile } = useAuth();
const {
  favoriteEntries,
  favoritesLoading,
  favoritesError,
  favoriteCount,
  refreshFavorites,
} = useFavorites();
const toast = useToast();

const TABS = [
  { key: 'profile', label: '资料', icon: '👤' },
  { key: 'favorites', label: '我的收藏', icon: '★' },
  { key: 'submissions', label: '我的投稿', icon: '✍️' },
  { key: 'subscriptions', label: '我的订阅', icon: '🔔' },
];
const TAB_KEYS = TABS.map((tab) => tab.key);

const activeTab = iK(() =>
  TAB_KEYS.includes(route.query.tab) ? route.query.tab : 'profile',
);

function setTab(key) {
  if (key === activeTab.value) return
  router.replace({ path: '/me', query: key === 'profile' ? {} : { tab: key } });
}

/* ------------------------------ Shared helpers ----------------------------- */

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function formatDateTime(value) {
  if (!value) return ''
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

/* --------------------------------- Profile -------------------------------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^1[3-9]\d{9}$/;

const profileForm = tf({ nickname: '', email: '', phone: '' });
const profileErrors = tf({ nickname: '', email: '', phone: '', general: '' });
const profileTouched = tf({ nickname: false, email: false, phone: false });
const profileSaving = tk(false);

const profileDirty = iK(() => {
  const user = currentUser.value;
  if (!user) return false
  return (
    profileForm.nickname.trim() !== (user.nickname || '') ||
    profileForm.email.trim().toLowerCase() !== (user.email || '').toLowerCase() ||
    profileForm.phone.trim() !== (user.phone || '')
  )
});
const profileInitial = iK(() => (currentUser.value?.nickname || '博').trim().slice(0, 1));
const profileRoleLabel = iK(() => (isAdmin.value ? '管理员' : '注册用户'));

function fillProfileForm(user) {
  profileForm.nickname = user?.nickname || '';
  profileForm.email = user?.email || '';
  profileForm.phone = user?.phone || '';
  profileTouched.nickname = false;
  profileTouched.email = false;
  profileTouched.phone = false;
  profileErrors.nickname = '';
  profileErrors.email = '';
  profileErrors.phone = '';
  profileErrors.general = '';
}

nS(currentUser, (user) => fillProfileForm(user), { immediate: true });

function validateNickname() {
  const value = profileForm.nickname.trim();
  if (!value) profileErrors.nickname = '请填写昵称';
  else if (value.length < 2 || value.length > 20) profileErrors.nickname = '昵称长度需为 2–20 个字符';
  else profileErrors.nickname = '';
  return !profileErrors.nickname
}

function validateEmailField() {
  const value = profileForm.email.trim();
  if (value && !EMAIL_RE.test(value)) profileErrors.email = '请输入正确的邮箱地址';
  else profileErrors.email = '';
  return !profileErrors.email
}

function validatePhoneField() {
  const value = profileForm.phone.trim();
  if (value && !PHONE_RE.test(value)) profileErrors.phone = '请输入正确的 11 位手机号';
  else profileErrors.phone = '';
  return !profileErrors.phone
}

function validateContactsTogether() {
  if (!profileForm.email.trim() && !profileForm.phone.trim()) {
    profileErrors.general = '邮箱和手机号至少保留一项，用于接收订阅通知';
    return false
  }
  profileErrors.general = '';
  return true
}

function validateProfile() {
  const okNickname = validateNickname();
  const okEmail = validateEmailField();
  const okPhone = validatePhoneField();
  const okContacts = validateContactsTogether();
  return okNickname && okEmail && okPhone && okContacts
}

async function saveProfile() {
  if (profileSaving.value) return
  profileTouched.nickname = true;
  profileTouched.email = true;
  profileTouched.phone = true;
  if (!validateProfile()) return
  profileSaving.value = true;
  try {
    await updateProfile({
      nickname: profileForm.nickname.trim(),
      email: profileForm.email.trim(),
      phone: profileForm.phone.trim(),
    });
    toast.success('个人资料已更新');
  } catch (error) {
    const message = error?.message || '资料保存失败，请稍后再试';
    profileErrors.general = message;
    toast.error(message);
  } finally {
    profileSaving.value = false;
  }
}

const logoutConfirmOpen = tk(false);
const loggingOut = tk(false);

async function confirmLogout() {
  if (loggingOut.value) return
  loggingOut.value = true;
  try {
    await logout();
    logoutConfirmOpen.value = false;
    toast.success('已退出登录');
    router.replace('/');
  } catch (error) {
    toast.error(error?.message || '退出登录失败，请稍后再试');
  } finally {
    loggingOut.value = false;
  }
}

/* -------------------------------- Favorites ------------------------------- */

const favoritesLoaded = tk(false);
const removingFavoriteId = tk('');

async function loadFavorites() {
  const silent = favoritesLoaded.value;
  await refreshFavorites({ silent });
  if (!favoritesError.value) favoritesLoaded.value = true;
}

async function removeFavorite(entry) {
  if (removingFavoriteId.value) return
  removingFavoriteId.value = entry.articleId;
  try {
    const result = await api.favorites.toggle(entry.articleId);
    await refreshFavorites({ silent: true });
    if (result.favorited) toast.info('已重新加入收藏');
    else toast.success('已取消收藏');
  } catch (error) {
    toast.error(error?.message || '取消收藏失败，请稍后再试');
  } finally {
    removingFavoriteId.value = '';
  }
}

/* ------------------------------- Submissions ------------------------------ */

const STATUS_META = {
  pending: { label: '待审核', badge: 'badge-warning' },
  approved: { label: '已通过', badge: 'badge-success' },
  rejected: { label: '已驳回', badge: 'badge-danger' },
  withdrawn: { label: '已撤回', badge: 'badge-neutral' },
};
const STATUS_FILTERS = [
  { value: 'all', label: '全部' },
  { value: 'pending', label: '待审核' },
  { value: 'approved', label: '已通过' },
  { value: 'rejected', label: '已驳回' },
  { value: 'withdrawn', label: '已撤回' },
];

const submissions = tk([]);
const submissionsLoading = tk(false);
const submissionsError = tk('');
const submissionFilter = tk('all');
const withdrawTarget = tk(null);
const withdrawing = tk(false);

function statusMetaOf(status) {
  return STATUS_META[status] || { label: status || '未知', badge: 'badge-neutral' }
}

function statusCount(status) {
  if (status === 'all') return submissions.value.length
  return submissions.value.filter((item) => item.status === status).length
}

const filteredSubmissions = iK(() => {
  if (submissionFilter.value === 'all') return submissions.value
  return submissions.value.filter((item) => item.status === submissionFilter.value)
});

async function loadSubmissions() {
  submissionsLoading.value = true;
  submissionsError.value = '';
  try {
    submissions.value = await api.submissions.listMine();
  } catch (error) {
    submissionsError.value = error?.message || '投稿记录加载失败';
  } finally {
    submissionsLoading.value = false;
  }
}

function openWithdraw(item) {
  withdrawTarget.value = item;
}

function closeWithdraw() {
  if (withdrawing.value) return
  withdrawTarget.value = null;
}

async function confirmWithdraw() {
  const target = withdrawTarget.value;
  if (!target || withdrawing.value) return
  withdrawing.value = true;
  try {
    const updated = await api.submissions.withdraw(target.id);
    submissions.value = submissions.value.map((item) =>
      item.id === target.id ? updated : item,
    );
    withdrawTarget.value = null;
    toast.success('投稿已撤回');
  } catch (error) {
    toast.error(error?.message || '撤回失败，请稍后再试');
    if (error?.code === 'INVALID_STATE' || error?.code === 'NOT_FOUND') loadSubmissions();
  } finally {
    withdrawing.value = false;
  }
}

function categoryLinkOf(item) {
  return `/category/${item.finalNodeId || item.expectedNodeId}`
}

function categoryNameOf(item) {
  const path = item.finalPath?.length ? item.finalPath : item.expectedPath || [];
  return path.length ? path.join(' / ') : item.finalNodeName || item.expectedNodeName || '未分类'
}

/* --------------------------------- Tab loads ------------------------------ */

function loadForActiveTab(tab) {
  if (tab === 'favorites') loadFavorites();
  else if (tab === 'submissions') loadSubmissions();
}

nS(activeTab, loadForActiveTab, { immediate: true });

lx(() => {
  // The header's "投稿" flow lands on ?tab=submissions; waiting for auth init is
  // already handled before the app mounts, so nothing else is required here.
});

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (ie$1(), io("div", _hoisted_1$4, [
    ih("div", _hoisted_2$4, [
      (tO(currentUser))
        ? (ie$1(), io(r8, { key: 0 }, [
            ih("section", _hoisted_3$4, [
              ih("div", _hoisted_4$4, eu(profileInitial.value), 1),
              ih("div", _hoisted_5$3, [
                ih("div", _hoisted_6$3, [
                  ih("h1", _hoisted_7$2, eu(tO(currentUser).nickname), 1),
                  ih("span", {
                    class: Y$1(["badge", tO(isAdmin) ? 'badge-primary' : 'badge-neutral'])
                  }, eu(profileRoleLabel.value), 3)
                ]),
                _cache[15] || (_cache[15] = ih("p", { class: "me-hero-sub" }, "PhD · 博士修行站内账号", -1)),
                ih("div", _hoisted_8$2, [
                  (tO(currentUser).email)
                    ? (ie$1(), io("span", _hoisted_9$2, [
                        _cache[13] || (_cache[13] = ih("span", { "aria-hidden": "true" }, "✉️", -1)),
                        i_(eu(tO(currentUser).email), 1)
                      ]))
                    : ib("", true),
                  (tO(currentUser).phone)
                    ? (ie$1(), io("span", _hoisted_10$2, [
                        _cache[14] || (_cache[14] = ih("span", { "aria-hidden": "true" }, "📱", -1)),
                        i_(eu(tO(currentUser).phone), 1)
                      ]))
                    : ib("", true),
                  (tO(currentUser).createdAt)
                    ? (ie$1(), io("span", _hoisted_11$2, " 加入于 " + eu(formatDate(tO(currentUser).createdAt)), 1))
                    : ib("", true)
                ])
              ]),
              ih("div", _hoisted_12$2, [
                (tO(isAdmin))
                  ? (ie$1(), is(_component_router_link, {
                      key: 0,
                      to: "/admin/submissions",
                      class: "btn btn-sm btn-soft"
                    }, {
                      default: nc(() => [...(_cache[16] || (_cache[16] = [
                        i_(" 后台管理 ", -1)
                      ]))]),
                      _: 1
                    }))
                  : ib("", true),
                ig(_component_router_link, {
                  to: "/",
                  class: "btn btn-sm btn-ghost"
                }, {
                  default: nc(() => [...(_cache[17] || (_cache[17] = [
                    i_("返回首页", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]),
            ih("nav", _hoisted_13$2, [
              (ie$1(), io(r8, null, lD(TABS, (tab) => {
                return ih("button", {
                  key: tab.key,
                  type: "button",
                  class: Y$1(["me-tab", { active: activeTab.value === tab.key }]),
                  role: "tab",
                  "aria-selected": activeTab.value === tab.key,
                  onClick: $event => (setTab(tab.key))
                }, [
                  ih("span", _hoisted_15$2, eu(tab.icon), 1),
                  ih("span", null, eu(tab.label), 1),
                  (tab.key === 'favorites' && tO(favoriteCount))
                    ? (ie$1(), io("span", _hoisted_16$2, eu(tO(favoriteCount)), 1))
                    : ib("", true)
                ], 10, _hoisted_14$2)
              }), 64))
            ]),
            (activeTab.value === 'profile')
              ? (ie$1(), io("section", _hoisted_17$1, [
                  _cache[28] || (_cache[28] = ih("div", { class: "me-panel-head" }, [
                    ih("div", null, [
                      ih("h2", { class: "me-panel-title" }, "个人资料"),
                      ih("p", { class: "me-panel-desc" }, "昵称和联系方式用于展示与接收订阅通知，修改后会立即保存到本机。")
                    ])
                  ], -1)),
                  ih("div", _hoisted_18$1, [
                    ih("form", {
                      class: "card profile-form",
                      novalidate: "",
                      onSubmit: s_(saveProfile, ["prevent"])
                    }, [
                      (profileErrors.general)
                        ? (ie$1(), io("div", _hoisted_19$1, [
                            ih("span", null, eu(profileErrors.general), 1)
                          ]))
                        : ib("", true),
                      ih("div", _hoisted_20$1, [
                        _cache[18] || (_cache[18] = ih("label", {
                          class: "field-label",
                          for: "profile-nickname"
                        }, "昵称", -1)),
                        nf(ih("input", {
                          id: "profile-nickname",
                          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((profileForm.nickname) = $event)),
                          type: "text",
                          class: Y$1(["input", { 'is-invalid': profileTouched.nickname && profileErrors.nickname }]),
                          placeholder: "2–20 个字符",
                          maxlength: "30",
                          autocomplete: "nickname",
                          onBlur: _cache[1] || (_cache[1] = $event => {profileTouched.nickname = true; validateNickname();}),
                          onInput: _cache[2] || (_cache[2] = $event => (profileTouched.nickname && validateNickname()))
                        }, null, 34), [
                          [si, profileForm.nickname]
                        ]),
                        (profileTouched.nickname && profileErrors.nickname)
                          ? (ie$1(), io("p", _hoisted_21$1, eu(profileErrors.nickname), 1))
                          : (ie$1(), io("p", _hoisted_22$1, "展示在导航与投稿记录中。"))
                      ]),
                      ih("div", _hoisted_23$1, [
                        ih("div", _hoisted_24$1, [
                          _cache[19] || (_cache[19] = ih("label", {
                            class: "field-label",
                            for: "profile-email"
                          }, "邮箱", -1)),
                          nf(ih("input", {
                            id: "profile-email",
                            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((profileForm.email) = $event)),
                            type: "email",
                            class: Y$1(["input", { 'is-invalid': profileTouched.email && profileErrors.email }]),
                            placeholder: "name@example.com",
                            autocomplete: "email",
                            onBlur: _cache[4] || (_cache[4] = $event => {profileTouched.email = true; validateEmailField();}),
                            onInput: _cache[5] || (_cache[5] = $event => (profileTouched.email && validateEmailField()))
                          }, null, 34), [
                            [si, profileForm.email]
                          ]),
                          (profileTouched.email && profileErrors.email)
                            ? (ie$1(), io("p", _hoisted_25$1, eu(profileErrors.email), 1))
                            : (ie$1(), io("p", _hoisted_26$1, "可作为订阅通知方式。"))
                        ]),
                        ih("div", _hoisted_27$1, [
                          _cache[20] || (_cache[20] = ih("label", {
                            class: "field-label",
                            for: "profile-phone"
                          }, "手机号", -1)),
                          nf(ih("input", {
                            id: "profile-phone",
                            "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((profileForm.phone) = $event)),
                            type: "tel",
                            inputmode: "tel",
                            class: Y$1(["input", { 'is-invalid': profileTouched.phone && profileErrors.phone }]),
                            placeholder: "11 位手机号",
                            autocomplete: "tel",
                            onBlur: _cache[7] || (_cache[7] = $event => {profileTouched.phone = true; validatePhoneField();}),
                            onInput: _cache[8] || (_cache[8] = $event => (profileTouched.phone && validatePhoneField()))
                          }, null, 34), [
                            [si, profileForm.phone]
                          ]),
                          (profileTouched.phone && profileErrors.phone)
                            ? (ie$1(), io("p", _hoisted_28$1, eu(profileErrors.phone), 1))
                            : (ie$1(), io("p", _hoisted_29$1, "可作为订阅通知方式。"))
                        ])
                      ]),
                      _cache[21] || (_cache[21] = ih("p", { class: "profile-contact-note" }, "邮箱和手机号至少保留一项；修改联系方式不会影响已有订阅，但新通知会发送到新的联系方式。", -1)),
                      ih("div", _hoisted_30$1, [
                        ih("button", {
                          type: "submit",
                          class: "btn btn-primary",
                          disabled: profileSaving.value || !profileDirty.value
                        }, eu(profileSaving.value ? '保存中…' : '保存资料'), 9, _hoisted_31$1),
                        ih("button", {
                          type: "button",
                          class: "btn btn-ghost",
                          disabled: !profileDirty.value || profileSaving.value,
                          onClick: _cache[9] || (_cache[9] = $event => (fillProfileForm(tO(currentUser))))
                        }, " 重置 ", 8, _hoisted_32$1)
                      ])
                    ], 32),
                    ih("aside", _hoisted_33$1, [
                      ih("div", _hoisted_34$1, [
                        _cache[25] || (_cache[25] = ih("h3", { class: "profile-side-title" }, "账号信息", -1)),
                        ih("dl", _hoisted_35$1, [
                          ih("div", null, [
                            _cache[22] || (_cache[22] = ih("dt", null, "账号角色", -1)),
                            ih("dd", null, eu(profileRoleLabel.value), 1)
                          ]),
                          ih("div", null, [
                            _cache[23] || (_cache[23] = ih("dt", null, "登录账号", -1)),
                            ih("dd", _hoisted_36$1, eu(tO(currentUser).email || tO(currentUser).phone || '未绑定'), 1)
                          ]),
                          ih("div", null, [
                            _cache[24] || (_cache[24] = ih("dt", null, "注册时间", -1)),
                            ih("dd", null, eu(formatDateTime(tO(currentUser).createdAt) || '—'), 1)
                          ])
                        ])
                      ]),
                      ih("div", _hoisted_37$1, [
                        _cache[26] || (_cache[26] = ih("h3", { class: "profile-side-title" }, "登录状态", -1)),
                        _cache[27] || (_cache[27] = ih("p", { class: "profile-danger-text" }, "当前账号已登录。退出后收藏、订阅与投稿记录仍会保留在本机，下次登录同一账号即可继续使用。", -1)),
                        ih("button", {
                          type: "button",
                          class: "btn btn-danger btn-block",
                          onClick: _cache[10] || (_cache[10] = $event => (logoutConfirmOpen.value = true))
                        }, " 退出登录 ")
                      ])
                    ])
                  ])
                ]))
              : (activeTab.value === 'favorites')
                ? (ie$1(), io("section", _hoisted_38$1, [
                    ih("div", _hoisted_39$1, [
                      ih("div", null, [
                        _cache[29] || (_cache[29] = ih("h2", { class: "me-panel-title" }, "我的收藏", -1)),
                        ih("p", _hoisted_40$1, "把值得反复读的文章留在这里，共 " + eu(tO(favoriteEntries).length) + " 篇。", 1)
                      ]),
                      ig(_component_router_link, {
                        to: "/",
                        class: "btn btn-sm btn-ghost"
                      }, {
                        default: nc(() => [...(_cache[30] || (_cache[30] = [
                          i_("继续逛文章", -1)
                        ]))]),
                        _: 1
                      })
                    ]),
                    ih("div", _hoisted_41$1, [
                      (tO(favoritesLoading) && !favoritesLoaded.value)
                        ? (ie$1(), io("div", _hoisted_42$1, [
                            ig(SkeletonList, { rows: 5 })
                          ]))
                        : (tO(favoritesError))
                          ? (ie$1(), io("div", _hoisted_43$1, [
                              ih("span", null, eu(tO(favoritesError)), 1),
                              ih("button", {
                                type: "button",
                                class: "btn btn-sm",
                                onClick: loadFavorites
                              }, "重试")
                            ]))
                          : (!tO(favoriteEntries).length)
                            ? (ie$1(), is(EmptyState, {
                                key: 2,
                                icon: "⭐",
                                title: "还没有收藏",
                                description: "在任意文章行点击星标，就能把文章收藏到这里，方便之后继续阅读。"
                              }, {
                                default: nc(() => [
                                  ig(_component_router_link, {
                                    to: "/",
                                    class: "btn btn-primary"
                                  }, {
                                    default: nc(() => [...(_cache[31] || (_cache[31] = [
                                      i_("去发现好文章", -1)
                                    ]))]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }))
                            : (ie$1(), io("ul", _hoisted_44$1, [
                                (ie$1(true), io(r8, null, lD(tO(favoriteEntries), (entry) => {
                                  return (ie$1(), io("li", {
                                    key: entry.articleId,
                                    class: "favorite-row"
                                  }, [
                                    (entry.cover)
                                      ? (ie$1(), io("img", {
                                          key: 0,
                                          class: "favorite-cover resource-cover",
                                          src: entry.cover,
                                          alt: "",
                                          loading: "lazy"
                                        }, null, 8, _hoisted_45$1))
                                      : ib("", true),
                                    ih("div", _hoisted_46$1, [
                                      ih("div", _hoisted_47$1, [
                                        ih("a", {
                                          href: entry.url,
                                          class: "favorite-title",
                                          target: "_blank",
                                          rel: "noopener noreferrer",
                                          title: entry.title
                                        }, [
                                          i_(eu(entry.title) + " ", 1),
                                          _cache[32] || (_cache[32] = ih("svg", {
                                            viewBox: "0 0 24 24",
                                            width: "13",
                                            height: "13",
                                            fill: "none",
                                            stroke: "currentColor",
                                            "stroke-width": "2",
                                            "stroke-linecap": "round",
                                            "stroke-linejoin": "round",
                                            "aria-hidden": "true"
                                          }, [
                                            ih("path", { d: "M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" })
                                          ], -1))
                                        ], 8, _hoisted_48$1),
                                        (entry.isSubmission)
                                          ? (ie$1(), io("span", _hoisted_49$1, "投稿收录"))
                                          : ib("", true)
                                      ]),
                                      ih("div", _hoisted_50$1, [
                                        ih("span", {
                                          class: Y$1(["resource-tag", entry.resourceType === 'video' ? 'is-video' : 'is-article'])
                                        }, eu(entry.resourceType === 'video' ? '视频' : '文章'), 3),
                                        ig(SubmitterTag, {
                                          "submitter-id": entry.submitterId || '',
                                          "submitter-name": entry.submitterName || '',
                                          "submitter-anonymous": !!entry.submitterAnonymous,
                                          "submitter-clickable": !!entry.submitterClickable
                                        }, null, 8, ["submitter-id", "submitter-name", "submitter-anonymous", "submitter-clickable"]),
                                        (entry.date)
                                          ? (ie$1(), io("span", _hoisted_51$1, "原文日期 " + eu(entry.date), 1))
                                          : ib("", true),
                                        ig(CategoryBreadcrumb, {
                                          nodes: entry.categoryNodes,
                                          "node-id": entry.nodeId
                                        }, null, 8, ["nodes", "node-id"])
                                      ]),
                                      ih("div", _hoisted_52$1, "收藏时间 " + eu(formatDateTime(entry.addedAt) || '未知'), 1)
                                    ]),
                                    ih("button", {
                                      type: "button",
                                      class: "btn btn-sm btn-ghost favorite-remove",
                                      disabled: removingFavoriteId.value === entry.articleId,
                                      onClick: $event => (removeFavorite(entry))
                                    }, [
                                      _cache[33] || (_cache[33] = ih("span", {
                                        class: "favorite-star",
                                        "aria-hidden": "true"
                                      }, "★", -1)),
                                      i_(" " + eu(removingFavoriteId.value === entry.articleId ? '处理中…' : '取消收藏'), 1)
                                    ], 8, _hoisted_53$1)
                                  ]))
                                }), 128))
                              ]))
                    ])
                  ]))
                : (activeTab.value === 'submissions')
                  ? (ie$1(), io("section", _hoisted_54$1, [
                      ih("div", _hoisted_55$1, [
                        _cache[35] || (_cache[35] = ih("div", null, [
                          ih("h2", { class: "me-panel-title" }, "我的投稿"),
                          ih("p", { class: "me-panel-desc" }, "投稿提交后进入待审核状态；管理员通过后会并入所投栏目，并标注「投稿收录」。")
                        ], -1)),
                        ig(_component_router_link, {
                          to: "/submit",
                          class: "btn btn-sm btn-primary"
                        }, {
                          default: nc(() => [...(_cache[34] || (_cache[34] = [
                            i_("继续投稿", -1)
                          ]))]),
                          _: 1
                        })
                      ]),
                      ih("div", _hoisted_56$1, [
                        (ie$1(), io(r8, null, lD(STATUS_FILTERS, (filter) => {
                          return ih("button", {
                            key: filter.value,
                            type: "button",
                            class: Y$1(["submission-filter", { active: submissionFilter.value === filter.value }]),
                            role: "tab",
                            "aria-selected": submissionFilter.value === filter.value,
                            onClick: $event => (submissionFilter.value = filter.value)
                          }, [
                            i_(eu(filter.label) + " ", 1),
                            ih("span", _hoisted_58$1, eu(statusCount(filter.value)), 1)
                          ], 10, _hoisted_57$1)
                        }), 64))
                      ]),
                      (submissionsError.value)
                        ? (ie$1(), io("div", _hoisted_59$1, [
                            ih("span", null, eu(submissionsError.value), 1),
                            ih("button", {
                              type: "button",
                              class: "btn btn-sm",
                              onClick: loadSubmissions
                            }, "重试")
                          ]))
                        : (submissionsLoading.value)
                          ? (ie$1(), io("div", _hoisted_60$1, [
                              (ie$1(), io(r8, null, lD(3, (index) => {
                                return ih("div", {
                                  key: index,
                                  class: "card submission-skeleton-card"
                                }, [
                                  ih("div", {
                                    class: "skeleton sk-title",
                                    style: G$1({ width: `${48 + ((index * 13) % 26)}%` })
                                  }, null, 4),
                                  _cache[36] || (_cache[36] = ih("div", { class: "skeleton sk-url" }, null, -1)),
                                  _cache[37] || (_cache[37] = ih("div", { class: "skeleton sk-meta" }, null, -1)),
                                  _cache[38] || (_cache[38] = ih("div", { class: "skeleton sk-block" }, null, -1))
                                ])
                              }), 64))
                            ]))
                          : (!submissions.value.length)
                            ? (ie$1(), is(EmptyState, {
                                key: 2,
                                icon: "✍️",
                                title: "还没有投稿记录",
                                description: "读到了一篇值得分享的文章？推荐给大家，管理员审核通过后它就会出现在对应栏目中。"
                              }, {
                                default: nc(() => [
                                  ig(_component_router_link, {
                                    to: "/submit",
                                    class: "btn btn-primary"
                                  }, {
                                    default: nc(() => [...(_cache[39] || (_cache[39] = [
                                      i_("去投稿推荐", -1)
                                    ]))]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }))
                            : (!filteredSubmissions.value.length)
                              ? (ie$1(), is(EmptyState, {
                                  key: 3,
                                  icon: "🗂️",
                                  title: "该状态下暂无投稿",
                                  description: `当前没有「${STATUS_FILTERS.find((f) => f.value === submissionFilter.value)?.label || ''}」状态的投稿，切换到其他状态看看。`,
                                  compact: ""
                                }, {
                                  default: nc(() => [
                                    ih("button", {
                                      type: "button",
                                      class: "btn btn-sm",
                                      onClick: _cache[11] || (_cache[11] = $event => (submissionFilter.value = 'all'))
                                    }, "查看全部投稿")
                                  ]),
                                  _: 1
                                }, 8, ["description"]))
                              : (ie$1(), io("div", _hoisted_61$1, [
                                  (ie$1(true), io(r8, null, lD(filteredSubmissions.value, (item) => {
                                    return (ie$1(), io("article", {
                                      key: item.id,
                                      class: "card submission-card"
                                    }, [
                                      (item.cover)
                                        ? (ie$1(), io("img", {
                                            key: 0,
                                            class: "submission-cover resource-cover",
                                            src: item.cover,
                                            alt: "",
                                            loading: "lazy"
                                          }, null, 8, _hoisted_62$1))
                                        : ib("", true),
                                      ih("div", _hoisted_63$1, [
                                        ih("div", _hoisted_64$1, [
                                          ih("a", {
                                            href: item.url,
                                            class: "submission-title",
                                            target: "_blank",
                                            rel: "noopener noreferrer"
                                          }, [
                                            i_(eu(item.title) + " ", 1),
                                            _cache[40] || (_cache[40] = ih("svg", {
                                              viewBox: "0 0 24 24",
                                              width: "13",
                                              height: "13",
                                              fill: "none",
                                              stroke: "currentColor",
                                              "stroke-width": "2",
                                              "stroke-linecap": "round",
                                              "stroke-linejoin": "round",
                                              "aria-hidden": "true"
                                            }, [
                                              ih("path", { d: "M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" })
                                            ], -1))
                                          ], 8, _hoisted_65$1),
                                          ih("span", {
                                            class: Y$1(["resource-tag", item.resourceType === 'video' ? 'is-video' : 'is-article'])
                                          }, eu(item.resourceType === 'video' ? '视频' : '文章'), 3),
                                          ig(SubmitterTag, {
                                            "submitter-id": item.submitterId || '',
                                            "submitter-name": item.submitterName || '',
                                            "submitter-anonymous": !!item.submitterAnonymous,
                                            "submitter-clickable": !!item.submitterClickable
                                          }, null, 8, ["submitter-id", "submitter-name", "submitter-anonymous", "submitter-clickable"]),
                                          ih("span", {
                                            class: Y$1(["badge", statusMetaOf(item.status).badge])
                                          }, eu(statusMetaOf(item.status).label), 3)
                                        ]),
                                        ih("p", {
                                          class: "submission-url",
                                          title: item.url
                                        }, eu(item.url), 9, _hoisted_66$1),
                                        ih("div", _hoisted_67$1, [
                                          ih("div", _hoisted_68$1, [
                                            _cache[41] || (_cache[41] = ih("span", { class: "submission-meta-label" }, "期望分类", -1)),
                                            ih("span", _hoisted_69$1, [
                                              ((item.expectedPath || []).length)
                                                ? (ie$1(), is(CategoryBreadcrumb, {
                                                    key: 0,
                                                    "node-id": item.expectedNodeId
                                                  }, null, 8, ["node-id"]))
                                                : (ie$1(), io(r8, { key: 1 }, [
                                                    i_(eu(item.expectedNodeName || '—'), 1)
                                                  ], 64))
                                            ])
                                          ]),
                                          (item.status === 'approved')
                                            ? (ie$1(), io("div", _hoisted_70$1, [
                                                _cache[42] || (_cache[42] = ih("span", { class: "submission-meta-label" }, "最终分类", -1)),
                                                ig(_component_router_link, {
                                                  to: categoryLinkOf(item),
                                                  class: "submission-meta-value submission-category-link"
                                                }, {
                                                  default: nc(() => [
                                                    i_(eu(categoryNameOf(item)), 1)
                                                  ]),
                                                  _: 2
                                                }, 1032, ["to"])
                                              ]))
                                            : ib("", true),
                                          ih("div", _hoisted_71$1, [
                                            _cache[43] || (_cache[43] = ih("span", { class: "submission-meta-label" }, "提交时间", -1)),
                                            ih("span", _hoisted_72$1, eu(formatDateTime(item.createdAt)), 1)
                                          ])
                                        ]),
                                        (item.source)
                                          ? (ie$1(), io("div", _hoisted_73$1, [
                                              _cache[44] || (_cache[44] = ih("span", { class: "submission-extra-label" }, "来源 / 作者", -1)),
                                              i_(eu(item.source), 1)
                                            ]))
                                          : ib("", true),
                                        (item.reason)
                                          ? (ie$1(), io("div", _hoisted_74$1, [
                                              _cache[45] || (_cache[45] = ih("span", { class: "submission-extra-label" }, "推荐理由", -1)),
                                              i_(eu(item.reason), 1)
                                            ]))
                                          : ib("", true),
                                        (item.status === 'rejected')
                                          ? (ie$1(), io("div", _hoisted_75$1, [
                                              _cache[47] || (_cache[47] = ih("span", {
                                                class: "submission-reject-icon",
                                                "aria-hidden": "true"
                                              }, "!", -1)),
                                              ih("div", null, [
                                                _cache[46] || (_cache[46] = ih("strong", null, "驳回原因", -1)),
                                                ih("p", null, eu(item.rejectReason || '管理员未填写驳回原因'), 1)
                                              ])
                                            ]))
                                          : ib("", true),
                                        (item.status === 'approved')
                                          ? (ie$1(), io("div", _hoisted_76$1, [
                                              _cache[49] || (_cache[49] = ih("span", { "aria-hidden": "true" }, "✓", -1)),
                                              ih("span", null, "已通过审核并并入「" + eu(item.finalNodeName || item.expectedNodeName || '目标') + "」栏目。", 1),
                                              ig(_component_router_link, {
                                                to: categoryLinkOf(item),
                                                class: "submission-approved-link"
                                              }, {
                                                default: nc(() => [...(_cache[48] || (_cache[48] = [
                                                  i_("去栏目查看 →", -1)
                                                ]))]),
                                                _: 1
                                              }, 8, ["to"])
                                            ]))
                                          : ib("", true),
                                        (item.status === 'withdrawn')
                                          ? (ie$1(), io("div", _hoisted_77$1, " 投稿已由你撤回，管理员不会再处理此条记录；如仍想推荐，可重新提交。 "))
                                          : ib("", true)
                                      ]),
                                      (item.status === 'pending')
                                        ? (ie$1(), io("div", _hoisted_78$1, [
                                            ih("button", {
                                              type: "button",
                                              class: "btn btn-sm btn-ghost",
                                              onClick: $event => (openWithdraw(item))
                                            }, " 撤回投稿 ", 8, _hoisted_79$1)
                                          ]))
                                        : ib("", true)
                                    ]))
                                  }), 128))
                                ]))
                    ]))
                  : (activeTab.value === 'subscriptions')
                    ? (ie$1(), io("section", _hoisted_80$1, [
                        _cache[50] || (_cache[50] = ih("div", { class: "me-panel-head" }, [
                          ih("div", null, [
                            ih("h2", { class: "me-panel-title" }, "我的订阅"),
                            ih("p", { class: "me-panel-desc" }, "按末级栏目订阅更新，勾选大类或小类会自动选中其下所有末级栏目。")
                          ])
                        ], -1)),
                        nf(ig(SubscriptionManager, null, null, 512), [
                          [ob, activeTab.value === 'subscriptions']
                        ])
                      ]))
                    : ib("", true),
            ig(ConfirmDialog, {
              open: logoutConfirmOpen.value,
              title: "退出登录",
              message: "确定要退出当前账号吗？收藏、投稿与订阅记录会保留在本机，下次登录同一账号可继续使用。",
              "confirm-text": "退出登录",
              tone: "danger",
              loading: loggingOut.value,
              "onUpdate:open": _cache[12] || (_cache[12] = $event => (logoutConfirmOpen.value = $event)),
              onConfirm: confirmLogout
            }, null, 8, ["open", "loading"]),
            ig(ConfirmDialog, {
              open: !!withdrawTarget.value,
              title: "撤回投稿",
              message: withdrawTarget.value ? `确定要撤回《${withdrawTarget.value.title}》这篇投稿吗？撤回后管理员将无法审核，之后可以重新提交。` : '',
              "confirm-text": "撤回投稿",
              tone: "danger",
              loading: withdrawing.value,
              "onUpdate:open": closeWithdraw,
              onConfirm: confirmWithdraw
            }, null, 8, ["open", "message", "loading"])
          ], 64))
        : (ie$1(), io("div", _hoisted_81$1, [...(_cache[51] || (_cache[51] = [
            ih("div", {
              class: "me-guest-spinner",
              "aria-hidden": "true"
            }, null, -1),
            ih("p", null, "正在确认登录状态…", -1)
          ]))]))
    ])
  ]))
}
}

};
const MeView = /*#__PURE__*/_export_sfc(_sfc_main$4, [['__scopeId',"data-v-2be3dccd"]]);

const _hoisted_1$3 = { class: "page user-profile-page" };
const _hoisted_2$3 = { class: "container" };
const _hoisted_3$3 = { class: "user-profile-top" };
const _hoisted_4$3 = {
  key: 0,
  class: "card user-profile-skeleton",
  "aria-hidden": "true"
};
const _hoisted_5$2 = {
  key: 1,
  class: "card user-profile-error"
};
const _hoisted_6$2 = { class: "user-profile-error-text" };
const _hoisted_7$1 = { class: "card user-profile-hero" };
const _hoisted_8$1 = {
  class: "user-profile-avatar",
  "aria-hidden": "true"
};
const _hoisted_9$1 = { class: "user-profile-main" };
const _hoisted_10$1 = { class: "user-profile-name-row" };
const _hoisted_11$1 = { class: "user-profile-name" };
const _hoisted_12$1 = { class: "user-profile-bio" };
const _hoisted_13$1 = {
  class: "user-profile-resources",
  "aria-label": "公开投稿资源"
};
const _hoisted_14$1 = {
  key: 0,
  class: "card user-profile-empty"
};
const _hoisted_15$1 = {
  key: 1,
  class: "card user-profile-list-card"
};
const _hoisted_16$1 = { class: "article-list" };


const _sfc_main$3 = {
  __name: 'UserProfileView',
  setup(__props) {

const route = Dt();
const loading = tk(true);
const error = tk('');
const profile = tk(null);
const resources = tk([]);

const userId = iK(() => String(route.params.id || ''));
const initial = iK(() => (profile.value?.nickname || '投').trim().slice(0, 1));
const roleLabel = iK(() => (profile.value?.role === 'admin' ? '管理员' : '投稿者'));

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

async function load() {
  loading.value = true;
  error.value = '';
  try {
    const data = await api.getUserProfile(userId.value);
    profile.value = data.user;
    resources.value = data.resources || [];
  } catch (err) {
    profile.value = null;
    resources.value = [];
    error.value = err?.message || '投稿者信息加载失败';
  } finally {
    loading.value = false;
  }
}

nS(userId, load, { immediate: true });

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (ie$1(), io("div", _hoisted_1$3, [
    ih("div", _hoisted_2$3, [
      ih("div", _hoisted_3$3, [
        ig(_component_router_link, {
          to: "/",
          class: "btn btn-sm btn-ghost"
        }, {
          default: nc(() => [...(_cache[0] || (_cache[0] = [
            i_("← 返回首页", -1)
          ]))]),
          _: 1
        })
      ]),
      (loading.value)
        ? (ie$1(), io("div", _hoisted_4$3, [...(_cache[1] || (_cache[1] = [
            ih("div", { class: "skeleton skeleton-avatar" }, null, -1),
            ih("div", { class: "user-profile-skeleton-lines" }, [
              ih("div", { class: "skeleton skeleton-line-sm" }),
              ih("div", { class: "skeleton skeleton-line" })
            ], -1)
          ]))]))
        : (error.value)
          ? (ie$1(), io("div", _hoisted_5$2, [
              _cache[3] || (_cache[3] = ih("span", {
                class: "user-profile-error-icon",
                "aria-hidden": "true"
              }, "!", -1)),
              _cache[4] || (_cache[4] = ih("h1", { class: "page-title" }, "无法查看该投稿者", -1)),
              ih("p", _hoisted_6$2, eu(error.value), 1),
              ig(_component_router_link, {
                to: "/",
                class: "btn btn-primary"
              }, {
                default: nc(() => [...(_cache[2] || (_cache[2] = [
                  i_("返回首页", -1)
                ]))]),
                _: 1
              })
            ]))
          : (profile.value)
            ? (ie$1(), io(r8, { key: 2 }, [
                ih("section", _hoisted_7$1, [
                  ih("div", _hoisted_8$1, eu(initial.value), 1),
                  ih("div", _hoisted_9$1, [
                    ih("div", _hoisted_10$1, [
                      ih("h1", _hoisted_11$1, eu(profile.value.nickname), 1),
                      ih("span", {
                        class: Y$1(["tag", profile.value.role === 'admin' ? 'tag-primary' : 'tag-gold'])
                      }, eu(roleLabel.value), 3)
                    ]),
                    ih("p", _hoisted_12$1, [
                      i_(" 共公开 " + eu(resources.value.length) + " 条投稿资源", 1),
                      (profile.value.createdAt)
                        ? (ie$1(), io(r8, { key: 0 }, [
                            i_(" · 加入于 " + eu(formatDate(profile.value.createdAt)), 1)
                          ], 64))
                        : ib("", true)
                    ])
                  ])
                ]),
                ih("section", _hoisted_13$1, [
                  _cache[6] || (_cache[6] = ih("div", { class: "user-profile-section-head" }, [
                    ih("div", null, [
                      ih("h2", { class: "user-profile-section-title" }, "公开投稿资源"),
                      ih("p", { class: "user-profile-section-desc" }, "这里展示该投稿者通过审核的资源；选择匿名投稿的资源不会出现在此。")
                    ])
                  ], -1)),
                  (!resources.value.length)
                    ? (ie$1(), io("div", _hoisted_14$1, [
                        ig(EmptyState, {
                          icon: "📄",
                          title: "暂无可展示的资源",
                          description: "该投稿者还没有公开的投稿收录，或者全部投稿选择了匿名。"
                        }, {
                          default: nc(() => [
                            ig(_component_router_link, {
                              to: "/",
                              class: "btn btn-primary"
                            }, {
                              default: nc(() => [...(_cache[5] || (_cache[5] = [
                                i_("去首页看看", -1)
                              ]))]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]))
                    : (ie$1(), io("div", _hoisted_15$1, [
                        ih("ul", _hoisted_16$1, [
                          (ie$1(true), io(r8, null, lD(resources.value, (article) => {
                            return (ie$1(), is(ArticleRow, {
                              key: article.id,
                              article: article
                            }, null, 8, ["article"]))
                          }), 128))
                        ])
                      ]))
                ])
              ], 64))
            : ib("", true)
    ])
  ]))
}
}

};
const UserProfileView = /*#__PURE__*/_export_sfc(_sfc_main$3, [['__scopeId',"data-v-0bc010f0"]]);

const _hoisted_1$2 = { class: "admin-shell" };
const _hoisted_2$2 = { class: "admin-topbar" };
const _hoisted_3$2 = { class: "admin-container admin-topbar-inner" };
const _hoisted_4$2 = {
  class: "admin-nav",
  "aria-label": "后台导航"
};
const _hoisted_5$1 = { class: "admin-topbar-right" };
const _hoisted_6$1 = {
  key: 0,
  class: "admin-identity"
};
const _hoisted_7 = {
  class: "admin-avatar",
  "aria-hidden": "true"
};
const _hoisted_8 = { class: "admin-identity-text" };
const _hoisted_9 = {
  key: 0,
  class: "admin-denied"
};
const _hoisted_10 = { class: "admin-container" };
const _hoisted_11 = { class: "admin-denied-card card" };
const _hoisted_12 = { class: "admin-denied-actions" };
const _hoisted_13 = {
  key: 1,
  class: "admin-content"
};
const _hoisted_14 = { class: "admin-container" };
const _hoisted_15 = { class: "admin-head" };
const _hoisted_16 = { class: "admin-head-actions" };
const _hoisted_17 = ["disabled"];
const _hoisted_18 = {
  class: "admin-stats",
  "aria-label": "投稿状态统计"
};
const _hoisted_19 = { class: "admin-stat-value admin-stat-pending" };
const _hoisted_20 = { class: "admin-stat-value" };
const _hoisted_21 = { class: "admin-stat-value" };
const _hoisted_22 = { class: "admin-stat-value" };
const _hoisted_23 = { class: "admin-toolbar" };
const _hoisted_24 = {
  class: "admin-filters",
  role: "tablist",
  "aria-label": "按状态筛选投稿"
};
const _hoisted_25 = ["aria-selected", "onClick"];
const _hoisted_26 = { class: "admin-filter-count" };
const _hoisted_27 = { class: "admin-batch" };
const _hoisted_28 = {
  key: 0,
  class: "admin-batch-selected"
};
const _hoisted_29 = ["disabled"];
const _hoisted_30 = ["disabled"];
const _hoisted_31 = {
  key: 0,
  class: "notice notice-danger admin-error",
  role: "alert"
};
const _hoisted_32 = {
  key: 1,
  class: "card admin-loading",
  "aria-hidden": "true"
};
const _hoisted_33 = {
  key: 3,
  class: "admin-table card"
};
const _hoisted_34 = { class: "admin-row admin-row-head" };
const _hoisted_35 = { class: "col-check" };
const _hoisted_36 = ["checked", ".indeterminate", "disabled"];
const _hoisted_37 = { class: "col-check" };
const _hoisted_38 = ["aria-label", "checked", "disabled", "onChange"];
const _hoisted_39 = {
  class: "cell cell-submitter",
  "data-label": "投稿人"
};
const _hoisted_40 = {
  class: "submitter-avatar",
  "aria-hidden": "true"
};
const _hoisted_41 = { class: "submitter-name" };
const _hoisted_42 = {
  class: "cell cell-article",
  "data-label": "文章"
};
const _hoisted_43 = ["src"];
const _hoisted_44 = { class: "admin-article-title-line" };
const _hoisted_45 = ["href"];
const _hoisted_46 = ["title"];
const _hoisted_47 = {
  key: 1,
  class: "admin-article-note"
};
const _hoisted_48 = {
  key: 2,
  class: "admin-article-note"
};
const _hoisted_49 = {
  key: 3,
  class: "admin-article-result admin-result-approved"
};
const _hoisted_50 = {
  key: 4,
  class: "admin-article-result admin-result-rejected"
};
const _hoisted_51 = {
  class: "cell cell-category",
  "data-label": "期望分类"
};
const _hoisted_52 = { class: "admin-category-path" };
const _hoisted_53 = {
  class: "cell cell-date",
  "data-label": "提交时间"
};
const _hoisted_54 = { class: "admin-date" };
const _hoisted_55 = {
  class: "cell cell-status",
  "data-label": "状态"
};
const _hoisted_56 = {
  key: 0,
  class: "admin-reviewed-at"
};
const _hoisted_57 = {
  class: "cell cell-actions",
  "data-label": "操作"
};
const _hoisted_58 = ["onClick"];
const _hoisted_59 = ["onClick"];
const _hoisted_60 = {
  key: 2,
  class: "admin-row-done"
};
const _hoisted_61 = {
  key: 0,
  class: "notice notice-danger review-error",
  role: "alert"
};
const _hoisted_62 = { class: "review-targets" };
const _hoisted_63 = { class: "review-targets-label" };
const _hoisted_64 = { class: "review-targets-list" };
const _hoisted_65 = ["src"];
const _hoisted_66 = { class: "review-target-title" };
const _hoisted_67 = { class: "review-target-submitter" };
const _hoisted_68 = {
  key: 0,
  class: "review-target-more"
};
const _hoisted_69 = {
  key: 1,
  class: "field review-field"
};
const _hoisted_70 = ["disabled"];
const _hoisted_71 = { class: "review-reason-foot" };
const _hoisted_72 = { class: "field-hint" };
const _hoisted_73 = { class: "review-char-count" };
const _hoisted_74 = { class: "review-field" };
const _hoisted_75 = { class: "review-cascade" };
const _hoisted_76 = { class: "review-cascade-col" };
const _hoisted_77 = ["disabled"];
const _hoisted_78 = ["value"];
const _hoisted_79 = { class: "review-cascade-col" };
const _hoisted_80 = ["disabled"];
const _hoisted_81 = ["value"];
const _hoisted_82 = {
  key: 0,
  class: "review-cascade-col"
};
const _hoisted_83 = ["disabled"];
const _hoisted_84 = ["value"];
const _hoisted_85 = {
  key: 0,
  class: "review-cascade-note"
};
const _hoisted_86 = {
  key: 1,
  class: "field-error"
};
const _hoisted_87 = { class: "review-final" };
const _hoisted_88 = { class: "review-final-path" };
const _hoisted_89 = {
  key: 1,
  class: "notice notice-info review-batch-note"
};
const _hoisted_90 = ["disabled"];
const _hoisted_91 = ["disabled"];

const BATCH_PREVIEW_LIMIT = 6;


const _sfc_main$2 = {
  __name: 'AdminSubmissionsView',
  setup(__props) {

const router = Et();
const { currentUser, isAdmin, logout } = useAuth();
const toast = useToast();

const STATUS_META = {
  pending: { label: '待审核', badge: 'badge-warning' },
  approved: { label: '已通过', badge: 'badge-success' },
  rejected: { label: '已驳回', badge: 'badge-danger' },
  withdrawn: { label: '已撤回', badge: 'badge-neutral' },
};
const STATUS_FILTERS = [
  { value: '', label: '全部' },
  { value: 'pending', label: '待审核' },
  { value: 'approved', label: '已通过' },
  { value: 'rejected', label: '已驳回' },
  { value: 'withdrawn', label: '已撤回' },
];
function statusMetaOf(status) {
  return STATUS_META[status] || { label: status || '未知', badge: 'badge-neutral' }
}

function formatDateTime(value) {
  if (!value) return '—'
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—'
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

/* --------------------------------- Listing -------------------------------- */

const submissions = tk([]);
const loading = tk(false);
const submissionsError = tk('');
const submissionFilter = tk('');
const selectedIds = tk(new Set());
const categoryTree = tk([]);
const treeError = tk('');

const currentUserInitial = iK(() => (currentUser.value?.nickname || 'A').trim().slice(0, 1));

const filteredSubmissions = iK(() => {
  if (!submissionFilter.value) return submissions.value
  return submissions.value.filter((item) => item.status === submissionFilter.value)
});

const selectableSubmissions = iK(() =>
  filteredSubmissions.value.filter((item) => item.status === 'pending'),
);
const selectableIds = iK(() => selectableSubmissions.value.map((item) => item.id));
const selectedPending = iK(() => {
  if (!selectedIds.value.size) return []
  return submissions.value.filter(
    (item) => item.status === 'pending' && selectedIds.value.has(item.id),
  )
});
const selectedCount = iK(() => selectedPending.value.length);
const allSelected = iK(
  () =>
    selectableIds.value.length > 0 &&
    selectableIds.value.every((id) => selectedIds.value.has(id)),
);
const someSelected = iK(
  () => selectableIds.value.some((id) => selectedIds.value.has(id)) && !allSelected.value,
);

const activeFilterLabel = iK(
  () => STATUS_FILTERS.find((filter) => filter.value === submissionFilter.value)?.label || '全部',
);
const emptyTitle = iK(() =>
  submissions.value.length ? `暂无「${activeFilterLabel.value}」投稿` : '还没有投稿记录',
);
const emptyDescription = iK(() =>
  submissions.value.length
    ? '换一个状态筛选看看，或者等待新的投稿进入审核队列。'
    : '用户通过「投稿」提交的文章会出现在这里，通过审核后会自动并入所投栏目。',
);

function statusCount(status) {
  if (!status) return submissions.value.length
  return submissions.value.filter((item) => item.status === status).length
}

function pruneSelection() {
  if (!selectedIds.value.size) return
  const pendingIds = new Set(
    submissions.value.filter((item) => item.status === 'pending').map((item) => item.id),
  );
  const next = new Set([...selectedIds.value].filter((id) => pendingIds.has(id)));
  if (next.size !== selectedIds.value.size) selectedIds.value = next;
}

async function loadSubmissions({ silent = false } = {}) {
  if (!silent) {
    loading.value = true;
    submissionsError.value = '';
  }
  try {
    const list = await api.submissions.listAll();
    submissions.value = Array.isArray(list) ? list : [];
    pruneSelection();
  } catch (error) {
    const message = error?.message || '投稿列表加载失败';
    if (silent) toast.error(message);
    else submissionsError.value = message;
  } finally {
    if (!silent) loading.value = false;
  }
}

async function loadCategoryTree() {
  treeError.value = '';
  try {
    categoryTree.value = await api.getCategoryTree();
  } catch (error) {
    treeError.value = error?.message || '分类树加载失败';
    categoryTree.value = [];
  }
}

async function refresh() {
  if (loading.value) return
  selectedIds.value = new Set();
  await loadSubmissions();
}

function toggleRow(item) {
  if (item.status !== 'pending') return
  const next = new Set(selectedIds.value);
  if (next.has(item.id)) next.delete(item.id);
  else next.add(item.id);
  selectedIds.value = next;
}

function toggleSelectAll(event) {
  const next = new Set(selectedIds.value);
  if (event.target.checked) {
    selectableIds.value.forEach((id) => next.add(id));
  } else {
    selectableIds.value.forEach((id) => next.delete(id));
  }
  selectedIds.value = next;
}

nS(submissionFilter, () => {
  selectedIds.value = new Set();
});

/* ------------------------------ Review dialog ----------------------------- */

const reviewDialog = tf({
  open: false,
  mode: 'approve',
  items: [],
  reason: '',
  loading: false,
  error: '',
});

const approveSelection = tf({
  rootId: '',
  smallId: '',
  leafId: '',
});

const approveRoot = iK(
  () => categoryTree.value.find((root) => root.id === approveSelection.rootId) || null,
);
const approveSmalls = iK(() => approveRoot.value?.children || []);
const approveSmall = iK(
  () => approveSmalls.value.find((small) => small.id === approveSelection.smallId) || null,
);
const approveLeaves = iK(() => approveSmall.value?.children || []);
const approveFinalNodeId = iK(() =>
  approveLeaves.value.length ? approveSelection.leafId : approveSelection.smallId,
);
const approveFinalNode = iK(() => getNode(approveFinalNodeId.value));
const approveFinalPath = iK(() => {
  if (!approveFinalNode.value) return ''
  return getNodePath(approveFinalNode.value.id)
    .map((node) => node.name)
    .join(' / ')
});

const reviewDialogTitle = iK(() => {
  const count = reviewDialog.items.length;
  if (reviewDialog.mode === 'approve') {
    return count > 1 ? `批量通过（${count} 条）` : '通过投稿'
  }
  return count > 1 ? `批量驳回（${count} 条）` : '驳回投稿'
});

const reviewTargetPreview = iK(() => reviewDialog.items.slice(0, BATCH_PREVIEW_LIMIT));
const reviewTargetOverflow = iK(() => reviewDialog.items.length - BATCH_PREVIEW_LIMIT);
const reviewActionText = iK(() => (reviewDialog.mode === 'approve' ? '通过' : '驳回'));

function initCascadeFromNode(nodeId) {
  const path = getNodePath(nodeId);
  if (path[0] && path[1]) {
    approveSelection.rootId = path[0].id;
    approveSelection.smallId = path[1].id;
    approveSelection.leafId = path[2]?.id || path[1].id;
    return
  }
  approveSelection.rootId = categoryTree.value[0]?.id || '';
  onApproveRootChange();
}

function onApproveRootChange() {
  const firstSmall = approveRoot.value?.children?.[0];
  approveSelection.smallId = firstSmall?.id || '';
  approveSelection.leafId = firstSmall?.children?.[0]?.id || firstSmall?.id || '';
}

function onApproveSmallChange() {
  const small = approveSmall.value;
  approveSelection.leafId = small?.children?.[0]?.id || small?.id || '';
}

function openReview(mode, items) {
  reviewDialog.mode = mode;
  reviewDialog.items = items;
  reviewDialog.reason = '';
  reviewDialog.error = '';
  reviewDialog.loading = false;
  reviewDialog.open = true;
}

async function openApprove(item) {
  if (!categoryTree.value.length) await loadCategoryTree();
  openReview('approve', [item]);
  if (treeError.value) {
    reviewDialog.error = `分类树加载失败：${treeError.value}，暂时无法选择最终分类`;
  } else {
    initCascadeFromNode(item.expectedNodeId);
  }
}

function openReject(item) {
  openReview('reject', [item]);
}

function openBatchApprove() {
  if (!selectedPending.value.length) {
    toast.info('请先勾选待审核的投稿');
    return
  }
  openReview('approve', [...selectedPending.value]);
}

function openBatchReject() {
  if (!selectedPending.value.length) {
    toast.info('请先勾选待审核的投稿');
    return
  }
  openReview('reject', [...selectedPending.value]);
}

function handleDialogOpenChange(value) {
  if (!value && reviewDialog.loading) return
  reviewDialog.open = value;
}

function closeReviewDialog() {
  if (reviewDialog.loading) return
  reviewDialog.open = false;
}

async function submitReview() {
  if (reviewDialog.loading || !reviewDialog.items.length) return
  const mode = reviewDialog.mode;
  const items = reviewDialog.items;
  const isBatch = items.length > 1;
  let nodeId = '';

  if (mode === 'reject') {
    if (!reviewDialog.reason.trim()) {
      reviewDialog.error = '请填写驳回原因';
      return
    }
    if (reviewDialog.reason.trim().length > 200) {
      reviewDialog.error = '驳回原因不能超过 200 字';
      return
    }
  } else if (!isBatch) {
    nodeId = approveFinalNodeId.value;
    const node = getNode(nodeId);
    if (!node || !isLeaf(node)) {
      reviewDialog.error = '请选择最终分类（需选择到最末级栏目）';
      return
    }
  }

  reviewDialog.error = '';
  reviewDialog.loading = true;
  try {
    let reviewedCount = 1;
    let failed = [];
    if (isBatch) {
      const result = await api.submissions.reviewBatch({
        ids: items.map((item) => item.id),
        action: mode,
        ...(mode === 'reject' ? { reason: reviewDialog.reason.trim() } : {}),
      });
      reviewedCount = result?.reviewed?.length || 0;
      failed = result?.failed || [];
    } else {
      const payload = {
        id: items[0].id,
        action: mode,
        ...(mode === 'approve' ? { nodeId } : { reason: reviewDialog.reason.trim() }),
      };
      await api.submissions.review(payload);
    }

    if (reviewedCount === 0) {
      reviewDialog.error = failed[0]?.message || `${reviewActionText.value}失败，请稍后再试`;
      return
    }

    reviewDialog.open = false;
    selectedIds.value = new Set();
    if (failed.length) {
      toast.error(
        `已${reviewActionText.value} ${reviewedCount} 条，另有 ${failed.length} 条处理失败：${failed[0].message}`,
      );
    } else {
      toast.success(`已${reviewActionText.value} ${reviewedCount} 条投稿`);
    }
    await loadSubmissions({ silent: true });
  } catch (error) {
    reviewDialog.error = error?.message || `${reviewActionText.value}失败，请稍后再试`;
  } finally {
    reviewDialog.loading = false;
  }
}

/* -------------------------------- Logout ---------------------------------- */

const logoutConfirmOpen = tk(false);
const loggingOut = tk(false);

async function confirmLogout() {
  if (loggingOut.value) return
  loggingOut.value = true;
  try {
    await logout();
    logoutConfirmOpen.value = false;
    toast.success('已退出登录');
    router.replace('/login');
  } catch (error) {
    toast.error(error?.message || '退出登录失败，请稍后再试');
  } finally {
    loggingOut.value = false;
  }
}

lx(() => {
  loadCategoryTree();
  loadSubmissions();
});

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (ie$1(), io("div", _hoisted_1$2, [
    ih("header", _hoisted_2$2, [
      ih("div", _hoisted_3$2, [
        ig(_component_router_link, {
          to: "/admin/submissions",
          class: "admin-brand"
        }, {
          default: nc(() => [...(_cache[11] || (_cache[11] = [
            ih("span", {
              class: "admin-brand-mark",
              "aria-hidden": "true"
            }, "P", -1),
            ih("span", { class: "admin-brand-text" }, [
              ih("strong", null, "PhD · 博士修行"),
              ih("small", null, "管理后台")
            ], -1)
          ]))]),
          _: 1
        }),
        ih("nav", _hoisted_4$2, [
          ig(_component_router_link, {
            to: "/admin/submissions",
            class: "admin-nav-link active"
          }, {
            default: nc(() => [...(_cache[12] || (_cache[12] = [
              i_("投稿审核", -1)
            ]))]),
            _: 1
          }),
          ig(_component_router_link, {
            to: "/",
            class: "admin-nav-link"
          }, {
            default: nc(() => [...(_cache[13] || (_cache[13] = [
              i_("返回站点", -1)
            ]))]),
            _: 1
          })
        ]),
        ih("div", _hoisted_5$1, [
          (tO(currentUser))
            ? (ie$1(), io("div", _hoisted_6$1, [
                ih("span", _hoisted_7, eu(currentUserInitial.value), 1),
                ih("span", _hoisted_8, [
                  ih("strong", null, eu(tO(currentUser).nickname), 1),
                  _cache[14] || (_cache[14] = ih("small", null, "管理员", -1))
                ])
              ]))
            : ib("", true),
          ih("button", {
            type: "button",
            class: "admin-logout",
            onClick: _cache[0] || (_cache[0] = $event => (logoutConfirmOpen.value = true))
          }, "退出登录")
        ])
      ])
    ]),
    (!tO(isAdmin))
      ? (ie$1(), io("div", _hoisted_9, [
          ih("div", _hoisted_10, [
            ih("div", _hoisted_11, [
              _cache[17] || (_cache[17] = ih("p", { class: "admin-denied-code" }, "403", -1)),
              _cache[18] || (_cache[18] = ih("h1", null, "仅管理员可访问", -1)),
              _cache[19] || (_cache[19] = ih("p", null, "当前账号没有投稿审核权限，请使用管理员账号登录后再进入后台。", -1)),
              ih("div", _hoisted_12, [
                ig(_component_router_link, {
                  to: "/",
                  class: "btn btn-primary"
                }, {
                  default: nc(() => [...(_cache[15] || (_cache[15] = [
                    i_("返回站点首页", -1)
                  ]))]),
                  _: 1
                }),
                ig(_component_router_link, {
                  to: { path: '/login', query: { redirect: '/admin/submissions' } },
                  class: "btn btn-ghost"
                }, {
                  default: nc(() => [...(_cache[16] || (_cache[16] = [
                    i_(" 切换账号 ", -1)
                  ]))]),
                  _: 1
                })
              ])
            ])
          ])
        ]))
      : (ie$1(), io("main", _hoisted_13, [
          ih("div", _hoisted_14, [
            ih("div", _hoisted_15, [
              _cache[20] || (_cache[20] = ih("div", { class: "admin-head-text" }, [
                ih("p", { class: "admin-eyebrow" }, "ADMIN · SUBMISSIONS"),
                ih("h1", { class: "admin-title" }, "投稿审核"),
                ih("p", { class: "admin-subtitle" }, " 审核用户推荐的文章。通过后可选择最终分类，文章会立即并入对应栏目并标注「投稿收录」。 ")
              ], -1)),
              ih("div", _hoisted_16, [
                ih("button", {
                  type: "button",
                  class: "btn btn-sm btn-ghost",
                  disabled: loading.value,
                  onClick: refresh
                }, eu(loading.value ? '刷新中…' : '刷新列表'), 9, _hoisted_17)
              ])
            ]),
            ih("div", _hoisted_18, [
              ih("button", {
                type: "button",
                class: Y$1(["admin-stat", { active: submissionFilter.value === 'pending' }]),
                onClick: _cache[1] || (_cache[1] = $event => (submissionFilter.value = 'pending'))
              }, [
                _cache[21] || (_cache[21] = ih("span", { class: "admin-stat-label" }, "待审核", -1)),
                ih("strong", _hoisted_19, eu(statusCount('pending')), 1),
                _cache[22] || (_cache[22] = ih("span", { class: "admin-stat-hint" }, "等待处理", -1))
              ], 2),
              ih("button", {
                type: "button",
                class: Y$1(["admin-stat", { active: submissionFilter.value === 'approved' }]),
                onClick: _cache[2] || (_cache[2] = $event => (submissionFilter.value = 'approved'))
              }, [
                _cache[23] || (_cache[23] = ih("span", { class: "admin-stat-label" }, "已通过", -1)),
                ih("strong", _hoisted_20, eu(statusCount('approved')), 1),
                _cache[24] || (_cache[24] = ih("span", { class: "admin-stat-hint" }, "已并入栏目", -1))
              ], 2),
              ih("button", {
                type: "button",
                class: Y$1(["admin-stat", { active: submissionFilter.value === 'rejected' }]),
                onClick: _cache[3] || (_cache[3] = $event => (submissionFilter.value = 'rejected'))
              }, [
                _cache[25] || (_cache[25] = ih("span", { class: "admin-stat-label" }, "已驳回", -1)),
                ih("strong", _hoisted_21, eu(statusCount('rejected')), 1),
                _cache[26] || (_cache[26] = ih("span", { class: "admin-stat-hint" }, "已填写原因", -1))
              ], 2),
              ih("button", {
                type: "button",
                class: Y$1(["admin-stat", { active: submissionFilter.value === 'withdrawn' }]),
                onClick: _cache[4] || (_cache[4] = $event => (submissionFilter.value = 'withdrawn'))
              }, [
                _cache[27] || (_cache[27] = ih("span", { class: "admin-stat-label" }, "已撤回", -1)),
                ih("strong", _hoisted_22, eu(statusCount('withdrawn')), 1),
                _cache[28] || (_cache[28] = ih("span", { class: "admin-stat-hint" }, "投稿人主动撤回", -1))
              ], 2)
            ]),
            ih("div", _hoisted_23, [
              ih("div", _hoisted_24, [
                (ie$1(), io(r8, null, lD(STATUS_FILTERS, (filter) => {
                  return ih("button", {
                    key: filter.value || 'all',
                    type: "button",
                    class: Y$1(["admin-filter", { active: submissionFilter.value === filter.value }]),
                    role: "tab",
                    "aria-selected": submissionFilter.value === filter.value,
                    onClick: $event => (submissionFilter.value = filter.value)
                  }, [
                    i_(eu(filter.label) + " ", 1),
                    ih("span", _hoisted_26, eu(statusCount(filter.value)), 1)
                  ], 10, _hoisted_25)
                }), 64))
              ]),
              ih("div", _hoisted_27, [
                (selectedCount.value)
                  ? (ie$1(), io("span", _hoisted_28, "已选 " + eu(selectedCount.value) + " 条", 1))
                  : ib("", true),
                ih("button", {
                  type: "button",
                  class: "btn btn-sm btn-soft",
                  disabled: !selectedCount.value,
                  onClick: openBatchApprove
                }, " 批量通过 ", 8, _hoisted_29),
                ih("button", {
                  type: "button",
                  class: "btn btn-sm btn-danger",
                  disabled: !selectedCount.value,
                  onClick: openBatchReject
                }, " 批量驳回 ", 8, _hoisted_30)
              ])
            ]),
            (submissionsError.value)
              ? (ie$1(), io("div", _hoisted_31, [
                  ih("span", null, eu(submissionsError.value), 1),
                  ih("button", {
                    type: "button",
                    class: "btn btn-sm",
                    onClick: refresh
                  }, "重试")
                ]))
              : (loading.value)
                ? (ie$1(), io("div", _hoisted_32, [
                    ig(SkeletonList, { rows: 6 })
                  ]))
                : (!filteredSubmissions.value.length)
                  ? (ie$1(), is(EmptyState, {
                      key: 2,
                      icon: "🗂️",
                      title: emptyTitle.value,
                      description: emptyDescription.value,
                      compact: ""
                    }, {
                      default: nc(() => [
                        (submissionFilter.value)
                          ? (ie$1(), io("button", {
                              key: 0,
                              type: "button",
                              class: "btn btn-sm btn-ghost",
                              onClick: _cache[5] || (_cache[5] = $event => (submissionFilter.value = ''))
                            }, " 查看全部投稿 "))
                          : ib("", true)
                      ]),
                      _: 1
                    }, 8, ["title", "description"]))
                  : (ie$1(), io("div", _hoisted_33, [
                      ih("div", _hoisted_34, [
                        ih("div", _hoisted_35, [
                          ih("input", {
                            type: "checkbox",
                            class: "admin-checkbox",
                            "aria-label": "选择当前列表中全部待审核投稿",
                            checked: allSelected.value,
                            ".indeterminate": someSelected.value,
                            disabled: !selectableIds.value.length,
                            onChange: toggleSelectAll
                          }, null, 40, _hoisted_36)
                        ]),
                        _cache[29] || (_cache[29] = iy("<div class=\"cell-head\" data-v-91e399b4>投稿人</div><div class=\"cell-head\" data-v-91e399b4>文章</div><div class=\"cell-head\" data-v-91e399b4>期望分类</div><div class=\"cell-head\" data-v-91e399b4>提交时间</div><div class=\"cell-head\" data-v-91e399b4>状态</div><div class=\"cell-head\" data-v-91e399b4>操作</div>", 6))
                      ]),
                      (ie$1(true), io(r8, null, lD(filteredSubmissions.value, (item) => {
                        return (ie$1(), io("div", {
                          key: item.id,
                          class: Y$1(["admin-row", { 'is-selected': selectedIds.value.has(item.id) }])
                        }, [
                          ih("div", _hoisted_37, [
                            ih("input", {
                              type: "checkbox",
                              class: "admin-checkbox",
                              "aria-label": `选择投稿：${item.title}`,
                              checked: selectedIds.value.has(item.id),
                              disabled: item.status !== 'pending',
                              onChange: $event => (toggleRow(item))
                            }, null, 40, _hoisted_38)
                          ]),
                          ih("div", _hoisted_39, [
                            ih("span", _hoisted_40, eu((item.submitterName || '未').trim().slice(0, 1)), 1),
                            ih("span", _hoisted_41, eu(item.submitterName || '未知用户'), 1)
                          ]),
                          ih("div", _hoisted_42, [
                            (item.cover)
                              ? (ie$1(), io("img", {
                                  key: 0,
                                  class: "admin-cover resource-cover",
                                  src: item.cover,
                                  alt: "",
                                  loading: "lazy"
                                }, null, 8, _hoisted_43))
                              : ib("", true),
                            ih("div", _hoisted_44, [
                              ih("span", {
                                class: Y$1(["resource-tag", item.resourceType === 'video' ? 'is-video' : 'is-article'])
                              }, eu(item.resourceType === 'video' ? '视频' : '文章'), 3),
                              ih("a", {
                                href: item.url,
                                class: "admin-article-title",
                                target: "_blank",
                                rel: "noopener noreferrer"
                              }, [
                                i_(eu(item.title) + " ", 1),
                                _cache[30] || (_cache[30] = ih("svg", {
                                  viewBox: "0 0 24 24",
                                  width: "12",
                                  height: "12",
                                  fill: "none",
                                  stroke: "currentColor",
                                  "stroke-width": "2",
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                  "aria-hidden": "true"
                                }, [
                                  ih("path", { d: "M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" })
                                ], -1))
                              ], 8, _hoisted_45)
                            ]),
                            ih("p", {
                              class: "admin-article-url",
                              title: item.url
                            }, eu(item.url), 9, _hoisted_46),
                            (item.source)
                              ? (ie$1(), io("p", _hoisted_47, [
                                  _cache[31] || (_cache[31] = ih("span", null, "来源 / 作者", -1)),
                                  i_(eu(item.source), 1)
                                ]))
                              : ib("", true),
                            (item.reason)
                              ? (ie$1(), io("p", _hoisted_48, [
                                  _cache[32] || (_cache[32] = ih("span", null, "推荐理由", -1)),
                                  i_(eu(item.reason), 1)
                                ]))
                              : ib("", true),
                            (item.status === 'approved')
                              ? (ie$1(), io("p", _hoisted_49, " 最终分类：" + eu(item.finalPath?.join(' / ') || item.finalNodeName || '—'), 1))
                              : ib("", true),
                            (item.status === 'rejected')
                              ? (ie$1(), io("p", _hoisted_50, " 驳回原因：" + eu(item.rejectReason || '未填写'), 1))
                              : ib("", true)
                          ]),
                          ih("div", _hoisted_51, [
                            ih("span", _hoisted_52, eu((item.expectedPath || []).join(' / ') || item.expectedNodeName || '—'), 1)
                          ]),
                          ih("div", _hoisted_53, [
                            ih("span", _hoisted_54, eu(formatDateTime(item.createdAt)), 1)
                          ]),
                          ih("div", _hoisted_55, [
                            ih("span", {
                              class: Y$1(["badge", statusMetaOf(item.status).badge])
                            }, eu(statusMetaOf(item.status).label), 3),
                            (item.reviewedAt)
                              ? (ie$1(), io("span", _hoisted_56, eu(formatDateTime(item.reviewedAt)), 1))
                              : ib("", true)
                          ]),
                          ih("div", _hoisted_57, [
                            (item.status === 'pending')
                              ? (ie$1(), io(r8, { key: 0 }, [
                                  ih("button", {
                                    type: "button",
                                    class: "btn btn-sm btn-soft",
                                    onClick: $event => (openApprove(item))
                                  }, " 通过 ", 8, _hoisted_58),
                                  ih("button", {
                                    type: "button",
                                    class: "btn btn-sm btn-danger",
                                    onClick: $event => (openReject(item))
                                  }, " 驳回 ", 8, _hoisted_59)
                                ], 64))
                              : (item.status === 'approved')
                                ? (ie$1(), is(_component_router_link, {
                                    key: 1,
                                    to: `/category/${item.finalNodeId || item.expectedNodeId}`,
                                    class: "btn btn-sm btn-ghost"
                                  }, {
                                    default: nc(() => [...(_cache[33] || (_cache[33] = [
                                      i_(" 查看栏目 ", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["to"]))
                                : (ie$1(), io("span", _hoisted_60, "已处理"))
                          ])
                        ], 2))
                      }), 128))
                    ])),
            _cache[34] || (_cache[34] = ih("p", { class: "admin-footnote" }, " 提示：审核结果会立即写入本机 localStorage 叠加层，刷新后仍然保留；文章并入栏目后可在前台栏目页看到「投稿收录」标记。 ", -1))
          ])
        ])),
    ig(BaseModal, {
      "model-value": reviewDialog.open,
      title: reviewDialogTitle.value,
      size: "lg",
      "close-on-overlay": !reviewDialog.loading,
      "hide-close": reviewDialog.loading,
      "onUpdate:modelValue": handleDialogOpenChange
    }, {
      footer: nc(() => [
        ih("button", {
          type: "button",
          class: "btn btn-ghost",
          disabled: reviewDialog.loading,
          onClick: closeReviewDialog
        }, " 取消 ", 8, _hoisted_90),
        ih("button", {
          type: "button",
          class: Y$1(["btn", reviewDialog.mode === 'reject' ? 'btn-danger-solid' : 'btn-primary']),
          disabled: reviewDialog.loading,
          onClick: submitReview
        }, eu(reviewDialog.loading
              ? '处理中…'
              : reviewDialog.mode === 'reject'
                ? reviewDialog.items.length > 1
                  ? `确认驳回 ${reviewDialog.items.length} 条`
                  : '确认驳回'
                : reviewDialog.items.length > 1
                  ? `确认通过 ${reviewDialog.items.length} 条`
                  : '确认通过'), 11, _hoisted_91)
      ]),
      default: nc(() => [
        (reviewDialog.error)
          ? (ie$1(), io("div", _hoisted_61, [
              ih("span", null, eu(reviewDialog.error), 1)
            ]))
          : ib("", true),
        ih("div", _hoisted_62, [
          ih("p", _hoisted_63, eu(reviewDialog.items.length > 1 ? `本次处理 ${reviewDialog.items.length} 条投稿` : '投稿内容'), 1),
          ih("ul", _hoisted_64, [
            (ie$1(true), io(r8, null, lD(reviewTargetPreview.value, (item) => {
              return (ie$1(), io("li", {
                key: item.id
              }, [
                _cache[35] || (_cache[35] = ih("span", {
                  class: "review-target-dot",
                  "aria-hidden": "true"
                }, null, -1)),
                (item.cover)
                  ? (ie$1(), io("img", {
                      key: 0,
                      class: "review-target-cover resource-cover",
                      src: item.cover,
                      alt: "",
                      loading: "lazy"
                    }, null, 8, _hoisted_65))
                  : ib("", true),
                ih("span", {
                  class: Y$1(["resource-tag", item.resourceType === 'video' ? 'is-video' : 'is-article'])
                }, eu(item.resourceType === 'video' ? '视频' : '文章'), 3),
                ih("span", _hoisted_66, eu(item.title), 1),
                ih("span", _hoisted_67, eu(item.submitterName || '未知用户'), 1)
              ]))
            }), 128)),
            (reviewTargetOverflow.value > 0)
              ? (ie$1(), io("li", _hoisted_68, " 还有 " + eu(reviewTargetOverflow.value) + " 条投稿… ", 1))
              : ib("", true)
          ])
        ]),
        (reviewDialog.mode === 'reject')
          ? (ie$1(), io("div", _hoisted_69, [
              _cache[36] || (_cache[36] = ih("label", {
                class: "field-label",
                for: "reject-reason"
              }, [
                i_(" 驳回原因 "),
                ih("span", {
                  class: "required-star",
                  "aria-hidden": "true"
                }, "*")
              ], -1)),
              nf(ih("textarea", {
                id: "reject-reason",
                "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((reviewDialog.reason) = $event)),
                class: "textarea",
                rows: "4",
                maxlength: "200",
                placeholder: "请说明驳回原因，投稿人会在「我的投稿」中看到这段说明",
                disabled: reviewDialog.loading
              }, null, 8, _hoisted_70), [
                [si, reviewDialog.reason]
              ]),
              ih("div", _hoisted_71, [
                ih("span", _hoisted_72, eu(reviewDialog.items.length > 1 ? '批量驳回时，所有选中的投稿共用这条原因。' : '驳回原因会展示给投稿人。'), 1),
                ih("span", _hoisted_73, eu(reviewDialog.reason.trim().length) + "/200", 1)
              ])
            ]))
          : (ie$1(), io(r8, { key: 2 }, [
              (reviewDialog.items.length === 1)
                ? (ie$1(), io(r8, { key: 0 }, [
                    ih("div", _hoisted_74, [
                      _cache[43] || (_cache[43] = ih("p", { class: "field-label" }, "最终分类", -1)),
                      _cache[44] || (_cache[44] = ih("p", { class: "field-hint review-cascade-hint" }, "默认使用投稿的期望分类，可以在这里调整；文章将并入所选的末级栏目。", -1)),
                      ih("div", _hoisted_75, [
                        ih("div", _hoisted_76, [
                          _cache[38] || (_cache[38] = ih("label", {
                            class: "review-cascade-label",
                            for: "approve-root"
                          }, "大类", -1)),
                          nf(ih("select", {
                            id: "approve-root",
                            "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((approveSelection.rootId) = $event)),
                            class: "select",
                            disabled: reviewDialog.loading || !categoryTree.value.length,
                            onChange: onApproveRootChange
                          }, [
                            _cache[37] || (_cache[37] = ih("option", {
                              value: "",
                              disabled: ""
                            }, "请选择大类", -1)),
                            (ie$1(true), io(r8, null, lD(categoryTree.value, (root) => {
                              return (ie$1(), io("option", {
                                key: root.id,
                                value: root.id
                              }, eu(root.name), 9, _hoisted_78))
                            }), 128))
                          ], 40, _hoisted_77), [
                            [su, approveSelection.rootId]
                          ])
                        ]),
                        ih("div", _hoisted_79, [
                          _cache[40] || (_cache[40] = ih("label", {
                            class: "review-cascade-label",
                            for: "approve-small"
                          }, "小类", -1)),
                          nf(ih("select", {
                            id: "approve-small",
                            "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((approveSelection.smallId) = $event)),
                            class: "select",
                            disabled: reviewDialog.loading || !approveSmalls.value.length,
                            onChange: onApproveSmallChange
                          }, [
                            _cache[39] || (_cache[39] = ih("option", {
                              value: "",
                              disabled: ""
                            }, "请选择小类", -1)),
                            (ie$1(true), io(r8, null, lD(approveSmalls.value, (small) => {
                              return (ie$1(), io("option", {
                                key: small.id,
                                value: small.id
                              }, eu(small.name), 9, _hoisted_81))
                            }), 128))
                          ], 40, _hoisted_80), [
                            [su, approveSelection.smallId]
                          ])
                        ]),
                        (approveLeaves.value.length)
                          ? (ie$1(), io("div", _hoisted_82, [
                              _cache[42] || (_cache[42] = ih("label", {
                                class: "review-cascade-label",
                                for: "approve-leaf"
                              }, "第三级", -1)),
                              nf(ih("select", {
                                id: "approve-leaf",
                                "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((approveSelection.leafId) = $event)),
                                class: "select",
                                disabled: reviewDialog.loading
                              }, [
                                _cache[41] || (_cache[41] = ih("option", {
                                  value: "",
                                  disabled: ""
                                }, "请选择第三级", -1)),
                                (ie$1(true), io(r8, null, lD(approveLeaves.value, (leaf) => {
                                  return (ie$1(), io("option", {
                                    key: leaf.id,
                                    value: leaf.id
                                  }, eu(leaf.name), 9, _hoisted_84))
                                }), 128))
                              ], 8, _hoisted_83), [
                                [su, approveSelection.leafId]
                              ])
                            ]))
                          : ib("", true)
                      ]),
                      (approveSmall.value && !approveLeaves.value.length)
                        ? (ie$1(), io("p", _hoisted_85, " 「" + eu(approveSmall.value.name) + "」为无第三级的小类，选中即作为最终分类。 ", 1))
                        : ib("", true),
                      (treeError.value)
                        ? (ie$1(), io("p", _hoisted_86, "分类树加载失败，暂时无法调整最终分类。"))
                        : ib("", true)
                    ]),
                    ih("div", _hoisted_87, [
                      _cache[45] || (_cache[45] = ih("span", { class: "review-final-label" }, "将并入栏目", -1)),
                      ih("span", _hoisted_88, eu(approveFinalPath.value || '请选择最终分类'), 1)
                    ])
                  ], 64))
                : (ie$1(), io("div", _hoisted_89, [...(_cache[46] || (_cache[46] = [
                    ih("span", null, " 批量通过会按每条投稿的期望分类分别并入对应栏目。若需要单独调整某条投稿的最终分类，请逐条审核。 ", -1)
                  ]))]))
            ], 64))
      ]),
      _: 1
    }, 8, ["model-value", "title", "close-on-overlay", "hide-close"]),
    ig(ConfirmDialog, {
      open: logoutConfirmOpen.value,
      title: "退出登录",
      message: "确定要退出管理员账号吗？",
      "confirm-text": "退出登录",
      tone: "danger",
      loading: loggingOut.value,
      "onUpdate:open": _cache[10] || (_cache[10] = $event => (logoutConfirmOpen.value = $event)),
      onConfirm: confirmLogout
    }, null, 8, ["open", "loading"])
  ]))
}
}

};
const AdminSubmissionsView = /*#__PURE__*/_export_sfc(_sfc_main$2, [['__scopeId',"data-v-91e399b4"]]);

const _hoisted_1$1 = { class: "page notfound-page" };
const _hoisted_2$1 = { class: "container" };
const _hoisted_3$1 = { class: "notfound-card card" };
const _hoisted_4$1 = { class: "notfound-actions" };


const _sfc_main$1 = {
  __name: 'NotFoundView',
  setup(__props) {

const router = Et();
const keyword = tk('');

function submitSearch() {
  const q = keyword.value.trim();
  router.push({ path: '/search', query: q ? { q } : {} });
}

function goBack() {
  if (window.history.length > 1) router.back();
  else router.push('/');
}

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (ie$1(), io("div", _hoisted_1$1, [
    ih("div", _hoisted_2$1, [
      ih("div", _hoisted_3$1, [
        _cache[4] || (_cache[4] = iy("<div class=\"notfound-visual\" aria-hidden=\"true\" data-v-58989578><span class=\"notfound-orbit notfound-orbit-a\" data-v-58989578></span><span class=\"notfound-orbit notfound-orbit-b\" data-v-58989578></span><span class=\"notfound-code\" data-v-58989578>404</span></div><p class=\"notfound-eyebrow\" data-v-58989578>PAGE NOT FOUND</p><h1 class=\"notfound-title\" data-v-58989578>这一页，走到了未知的岔路</h1><p class=\"notfound-desc\" data-v-58989578> 你访问的页面不存在、已被移动，或者链接地址有误。回到首页继续逛逛，或者直接搜索想读的主题。 </p>", 4)),
        ih("form", {
          class: "notfound-search",
          role: "search",
          onSubmit: s_(submitSearch, ["prevent"])
        }, [
          _cache[1] || (_cache[1] = ih("span", {
            class: "notfound-search-icon",
            "aria-hidden": "true"
          }, [
            ih("svg", {
              viewBox: "0 0 24 24",
              width: "17",
              height: "17",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round"
            }, [
              ih("circle", {
                cx: "11",
                cy: "11",
                r: "6.5"
              }),
              ih("path", { d: "M16 16l4.5 4.5" })
            ])
          ], -1)),
          nf(ih("input", {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
            type: "search",
            class: "notfound-input",
            placeholder: "搜索文章、主题或来源",
            "aria-label": "搜索文章"
          }, null, 512), [
            [si, keyword.value]
          ]),
          _cache[2] || (_cache[2] = ih("button", {
            type: "submit",
            class: "btn btn-primary btn-sm notfound-search-btn"
          }, "搜索", -1))
        ], 32),
        ih("div", _hoisted_4$1, [
          ig(_component_router_link, {
            to: "/",
            class: "btn btn-primary"
          }, {
            default: nc(() => [...(_cache[3] || (_cache[3] = [
              i_("回到首页", -1)
            ]))]),
            _: 1
          }),
          ih("button", {
            type: "button",
            class: "btn btn-ghost",
            onClick: goBack
          }, "返回上一页")
        ]),
        _cache[5] || (_cache[5] = ih("p", { class: "notfound-foot" }, "PhD · 博士修行 — 把读博路上的好文章，整理成一条可检索的路径。", -1))
      ])
    ])
  ]))
}
}

};
const NotFoundView = /*#__PURE__*/_export_sfc(_sfc_main$1, [['__scopeId',"data-v-58989578"]]);

const _hoisted_1 = { class: "page forbidden-page" };
const _hoisted_2 = { class: "container" };
const _hoisted_3 = { class: "forbidden-card card" };
const _hoisted_4 = { class: "forbidden-title" };
const _hoisted_5 = { class: "forbidden-desc" };
const _hoisted_6 = { class: "forbidden-actions" };


const _sfc_main = {
  __name: 'ForbiddenView',
  setup(__props) {

const route = Dt();
const router = Et();
const { currentUser, isAdmin, isLoggedIn } = useAuth();

function safeRedirect(value, fallback = '/admin/submissions') {
  const path = typeof value === 'string' ? value : '';
  if (path.startsWith('/') && !path.startsWith('//')) return path
  return fallback
}

const fromPath = iK(() => safeRedirect(route.query.from));
const loggedIn = iK(() => isLoggedIn.value || !!currentUser.value);

const heading = iK(() => {
  if (!loggedIn.value) return '请先登录管理员账号'
  if (!isAdmin.value) return '当前账号没有管理员权限'
  return '暂时无法访问该页面'
});

const description = iK(() => {
  if (!loggedIn.value) {
    return '你访问的是后台管理页面，需要先使用管理员账号登录。登录成功后会自动回到刚才想访问的地址。'
  }
  if (!isAdmin.value) {
    return `账号「${currentUser.value?.nickname || '当前用户'}」不是管理员，无法进入投稿审核后台。可以切换为管理员账号后重试。`
  }
  return '页面可能已被移动或链接有误，请返回站点首页继续浏览。'
});

function goLogin() {
  const redirect = fromPath.value === '/403' ? '/admin/submissions' : fromPath.value;
  router.push({ path: '/login', query: { redirect } });
}

function goBack() {
  if (window.history.length > 1) router.back();
  else router.push('/');
}

return (_ctx, _cache) => {
  const _component_router_link = lM("router-link");

  return (ie$1(), io("div", _hoisted_1, [
    ih("div", _hoisted_2, [
      ih("div", _hoisted_3, [
        _cache[1] || (_cache[1] = iy("<div class=\"forbidden-visual\" aria-hidden=\"true\" data-v-defd88db><span class=\"forbidden-code\" data-v-defd88db>403</span><span class=\"forbidden-lock\" data-v-defd88db><svg viewBox=\"0 0 24 24\" width=\"26\" height=\"26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" data-v-defd88db><rect x=\"5\" y=\"10\" width=\"14\" height=\"10\" rx=\"2.5\" data-v-defd88db></rect><path d=\"M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10\" data-v-defd88db></path><circle cx=\"12\" cy=\"15\" r=\"1.2\" fill=\"currentColor\" stroke=\"none\" data-v-defd88db></circle></svg></span></div><p class=\"forbidden-eyebrow\" data-v-defd88db>ACCESS DENIED</p>", 2)),
        ih("h1", _hoisted_4, eu(heading.value), 1),
        ih("p", _hoisted_5, eu(description.value), 1),
        _cache[2] || (_cache[2] = ih("div", { class: "forbidden-hint" }, [
          ih("span", { class: "forbidden-hint-label" }, "后台入口"),
          ih("span", null, "仅管理员账号可进入投稿审核后台"),
          ih("span", {
            class: "forbidden-hint-sep",
            "aria-hidden": "true"
          }, "·"),
          ih("span", null, [
            i_("演示管理员账号 "),
            ih("code", null, "admin@example.com")
          ])
        ], -1)),
        ih("div", _hoisted_6, [
          (!tO(isAdmin))
            ? (ie$1(), io("button", {
                key: 0,
                type: "button",
                class: "btn btn-primary",
                onClick: goLogin
              }, eu(loggedIn.value ? '切换管理员账号' : '去登录'), 1))
            : ib("", true),
          ih("button", {
            type: "button",
            class: "btn btn-ghost",
            onClick: goBack
          }, "返回上一页"),
          ig(_component_router_link, {
            to: "/",
            class: "btn btn-ghost"
          }, {
            default: nc(() => [...(_cache[0] || (_cache[0] = [
              i_("回到首页", -1)
            ]))]),
            _: 1
          })
        ])
      ])
    ])
  ]))
}
}

};
const ForbiddenView = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-defd88db"]]);

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: '首页' },
  },
  {
    path: '/category/:slug',
    name: 'category',
    component: CategoryView,
    meta: { title: '栏目' },
  },
  {
    path: '/topic/:slug',
    name: 'topic',
    component: TopicView,
    meta: { title: '专题' },
  },
  {
    path: '/search',
    name: 'search',
    component: SearchView,
    meta: { title: '搜索' },
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { title: '登录 / 注册' },
  },
  {
    path: '/submit',
    name: 'submit',
    component: SubmitView,
    meta: { title: '投稿', requiresAuth: true },
  },
  {
    path: '/me',
    name: 'me',
    component: MeView,
    meta: { title: '个人中心', requiresAuth: true },
  },
  {
    path: '/user/:id',
    name: 'user-profile',
    component: UserProfileView,
    meta: { title: '投稿者主页' },
  },
  {
    path: '/admin/submissions',
    name: 'admin-submissions',
    component: AdminSubmissionsView,
    meta: { title: '投稿审核', requiresAuth: true, requiresAdmin: true, adminLayout: true },
  },
  {
    path: '/403',
    name: 'forbidden',
    component: ForbiddenView,
    meta: { title: '无权访问' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: { title: '页面不存在' },
  },
];

const router = Tt({
  history: ke(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
});

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !currentUser.value) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  if (to.meta.requiresAdmin && currentUser.value?.role !== 'admin') {
    return { path: '/403', query: { from: to.fullPath } }
  }
  return true
});

router.afterEach((to) => {
  const title = to.meta.title;
  document.title = title && to.name !== 'home' ? `${title} · PhD 博士修行` : 'PhD · 博士修行';
});

async function bootstrap() {
  // Restore the local mock session before the first navigation guard runs.
  await initAuth();
  const app = sT(App);
  app.use(router);
  app.mount('#app');
}

bootstrap();
