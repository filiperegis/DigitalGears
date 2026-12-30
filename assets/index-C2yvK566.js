(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();var td={exports:{}},fl={};var $v;function sb(){if($v)return fl;$v=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,c){var u=null;if(c!==void 0&&(u=""+c),o.key!==void 0&&(u=""+o.key),"key"in o){c={};for(var h in o)h!=="key"&&(c[h]=o[h])}else c=o;return o=c.ref,{$$typeof:s,type:a,key:u,ref:o!==void 0?o:null,props:c}}return fl.Fragment=t,fl.jsx=n,fl.jsxs=n,fl}var t_;function rb(){return t_||(t_=1,td.exports=sb()),td.exports}var tt=rb(),ed={exports:{}},ve={};var e_;function ob(){if(e_)return ve;e_=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.iterator;function x(U){return U===null||typeof U!="object"?null:(U=v&&U[v]||U["@@iterator"],typeof U=="function"?U:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,M={};function S(U,j,yt){this.props=U,this.context=j,this.refs=M,this.updater=yt||b}S.prototype.isReactComponent={},S.prototype.setState=function(U,j){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,j,"setState")},S.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function B(){}B.prototype=S.prototype;function N(U,j,yt){this.props=U,this.context=j,this.refs=M,this.updater=yt||b}var A=N.prototype=new B;A.constructor=N,w(A,S.prototype),A.isPureReactComponent=!0;var I=Array.isArray;function L(){}var P={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function O(U,j,yt){var Rt=yt.ref;return{$$typeof:s,type:U,key:j,ref:Rt!==void 0?Rt:null,props:yt}}function X(U,j){return O(U.type,j,U.props)}function G(U){return typeof U=="object"&&U!==null&&U.$$typeof===s}function Z(U){var j={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(yt){return j[yt]})}var ut=/\/+/g;function dt(U,j){return typeof U=="object"&&U!==null&&U.key!=null?Z(""+U.key):j.toString(36)}function J(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(L,L):(U.status="pending",U.then(function(j){U.status==="pending"&&(U.status="fulfilled",U.value=j)},function(j){U.status==="pending"&&(U.status="rejected",U.reason=j)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function z(U,j,yt,Rt,Ft){var st=typeof U;(st==="undefined"||st==="boolean")&&(U=null);var Mt=!1;if(U===null)Mt=!0;else switch(st){case"bigint":case"string":case"number":Mt=!0;break;case"object":switch(U.$$typeof){case s:case t:Mt=!0;break;case g:return Mt=U._init,z(Mt(U._payload),j,yt,Rt,Ft)}}if(Mt)return Ft=Ft(U),Mt=Rt===""?"."+dt(U,0):Rt,I(Ft)?(yt="",Mt!=null&&(yt=Mt.replace(ut,"$&/")+"/"),z(Ft,j,yt,"",function(ce){return ce})):Ft!=null&&(G(Ft)&&(Ft=X(Ft,yt+(Ft.key==null||U&&U.key===Ft.key?"":(""+Ft.key).replace(ut,"$&/")+"/")+Mt)),j.push(Ft)),1;Mt=0;var Et=Rt===""?".":Rt+":";if(I(U))for(var It=0;It<U.length;It++)Rt=U[It],st=Et+dt(Rt,It),Mt+=z(Rt,j,yt,st,Ft);else if(It=x(U),typeof It=="function")for(U=It.call(U),It=0;!(Rt=U.next()).done;)Rt=Rt.value,st=Et+dt(Rt,It++),Mt+=z(Rt,j,yt,st,Ft);else if(st==="object"){if(typeof U.then=="function")return z(J(U),j,yt,Rt,Ft);throw j=String(U),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return Mt}function F(U,j,yt){if(U==null)return U;var Rt=[],Ft=0;return z(U,Rt,"","",function(st){return j.call(yt,st,Ft++)}),Rt}function Y(U){if(U._status===-1){var j=U._result;j=j(),j.then(function(yt){(U._status===0||U._status===-1)&&(U._status=1,U._result=yt)},function(yt){(U._status===0||U._status===-1)&&(U._status=2,U._result=yt)}),U._status===-1&&(U._status=0,U._result=j)}if(U._status===1)return U._result.default;throw U._result}var mt=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)},bt={map:F,forEach:function(U,j,yt){F(U,function(){j.apply(this,arguments)},yt)},count:function(U){var j=0;return F(U,function(){j++}),j},toArray:function(U){return F(U,function(j){return j})||[]},only:function(U){if(!G(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return ve.Activity=_,ve.Children=bt,ve.Component=S,ve.Fragment=n,ve.Profiler=o,ve.PureComponent=N,ve.StrictMode=a,ve.Suspense=m,ve.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,ve.__COMPILER_RUNTIME={__proto__:null,c:function(U){return P.H.useMemoCache(U)}},ve.cache=function(U){return function(){return U.apply(null,arguments)}},ve.cacheSignal=function(){return null},ve.cloneElement=function(U,j,yt){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var Rt=w({},U.props),Ft=U.key;if(j!=null)for(st in j.key!==void 0&&(Ft=""+j.key),j)!T.call(j,st)||st==="key"||st==="__self"||st==="__source"||st==="ref"&&j.ref===void 0||(Rt[st]=j[st]);var st=arguments.length-2;if(st===1)Rt.children=yt;else if(1<st){for(var Mt=Array(st),Et=0;Et<st;Et++)Mt[Et]=arguments[Et+2];Rt.children=Mt}return O(U.type,Ft,Rt)},ve.createContext=function(U){return U={$$typeof:u,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:c,_context:U},U},ve.createElement=function(U,j,yt){var Rt,Ft={},st=null;if(j!=null)for(Rt in j.key!==void 0&&(st=""+j.key),j)T.call(j,Rt)&&Rt!=="key"&&Rt!=="__self"&&Rt!=="__source"&&(Ft[Rt]=j[Rt]);var Mt=arguments.length-2;if(Mt===1)Ft.children=yt;else if(1<Mt){for(var Et=Array(Mt),It=0;It<Mt;It++)Et[It]=arguments[It+2];Ft.children=Et}if(U&&U.defaultProps)for(Rt in Mt=U.defaultProps,Mt)Ft[Rt]===void 0&&(Ft[Rt]=Mt[Rt]);return O(U,st,Ft)},ve.createRef=function(){return{current:null}},ve.forwardRef=function(U){return{$$typeof:h,render:U}},ve.isValidElement=G,ve.lazy=function(U){return{$$typeof:g,_payload:{_status:-1,_result:U},_init:Y}},ve.memo=function(U,j){return{$$typeof:p,type:U,compare:j===void 0?null:j}},ve.startTransition=function(U){var j=P.T,yt={};P.T=yt;try{var Rt=U(),Ft=P.S;Ft!==null&&Ft(yt,Rt),typeof Rt=="object"&&Rt!==null&&typeof Rt.then=="function"&&Rt.then(L,mt)}catch(st){mt(st)}finally{j!==null&&yt.types!==null&&(j.types=yt.types),P.T=j}},ve.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},ve.use=function(U){return P.H.use(U)},ve.useActionState=function(U,j,yt){return P.H.useActionState(U,j,yt)},ve.useCallback=function(U,j){return P.H.useCallback(U,j)},ve.useContext=function(U){return P.H.useContext(U)},ve.useDebugValue=function(){},ve.useDeferredValue=function(U,j){return P.H.useDeferredValue(U,j)},ve.useEffect=function(U,j){return P.H.useEffect(U,j)},ve.useEffectEvent=function(U){return P.H.useEffectEvent(U)},ve.useId=function(){return P.H.useId()},ve.useImperativeHandle=function(U,j,yt){return P.H.useImperativeHandle(U,j,yt)},ve.useInsertionEffect=function(U,j){return P.H.useInsertionEffect(U,j)},ve.useLayoutEffect=function(U,j){return P.H.useLayoutEffect(U,j)},ve.useMemo=function(U,j){return P.H.useMemo(U,j)},ve.useOptimistic=function(U,j){return P.H.useOptimistic(U,j)},ve.useReducer=function(U,j,yt){return P.H.useReducer(U,j,yt)},ve.useRef=function(U){return P.H.useRef(U)},ve.useState=function(U){return P.H.useState(U)},ve.useSyncExternalStore=function(U,j,yt){return P.H.useSyncExternalStore(U,j,yt)},ve.useTransition=function(){return P.H.useTransition()},ve.version="19.2.8",ve}var n_;function Yp(){return n_||(n_=1,ed.exports=ob()),ed.exports}var be=Yp(),nd={exports:{}},hl={},id={exports:{}},ad={};var i_;function lb(){return i_||(i_=1,(function(s){function t(z,F){var Y=z.length;z.push(F);t:for(;0<Y;){var mt=Y-1>>>1,bt=z[mt];if(0<o(bt,F))z[mt]=F,z[Y]=bt,Y=mt;else break t}}function n(z){return z.length===0?null:z[0]}function a(z){if(z.length===0)return null;var F=z[0],Y=z.pop();if(Y!==F){z[0]=Y;t:for(var mt=0,bt=z.length,U=bt>>>1;mt<U;){var j=2*(mt+1)-1,yt=z[j],Rt=j+1,Ft=z[Rt];if(0>o(yt,Y))Rt<bt&&0>o(Ft,yt)?(z[mt]=Ft,z[Rt]=Y,mt=Rt):(z[mt]=yt,z[j]=Y,mt=j);else if(Rt<bt&&0>o(Ft,Y))z[mt]=Ft,z[Rt]=Y,mt=Rt;else break t}}return F}function o(z,F){var Y=z.sortIndex-F.sortIndex;return Y!==0?Y:z.id-F.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var u=Date,h=u.now();s.unstable_now=function(){return u.now()-h}}var m=[],p=[],g=1,_=null,v=3,x=!1,b=!1,w=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function A(z){for(var F=n(p);F!==null;){if(F.callback===null)a(p);else if(F.startTime<=z)a(p),F.sortIndex=F.expirationTime,t(m,F);else break;F=n(p)}}function I(z){if(w=!1,A(z),!b)if(n(m)!==null)b=!0,L||(L=!0,Z());else{var F=n(p);F!==null&&J(I,F.startTime-z)}}var L=!1,P=-1,T=5,O=-1;function X(){return M?!0:!(s.unstable_now()-O<T)}function G(){if(M=!1,L){var z=s.unstable_now();O=z;var F=!0;try{t:{b=!1,w&&(w=!1,B(P),P=-1),x=!0;var Y=v;try{e:{for(A(z),_=n(m);_!==null&&!(_.expirationTime>z&&X());){var mt=_.callback;if(typeof mt=="function"){_.callback=null,v=_.priorityLevel;var bt=mt(_.expirationTime<=z);if(z=s.unstable_now(),typeof bt=="function"){_.callback=bt,A(z),F=!0;break e}_===n(m)&&a(m),A(z)}else a(m);_=n(m)}if(_!==null)F=!0;else{var U=n(p);U!==null&&J(I,U.startTime-z),F=!1}}break t}finally{_=null,v=Y,x=!1}F=void 0}}finally{F?Z():L=!1}}}var Z;if(typeof N=="function")Z=function(){N(G)};else if(typeof MessageChannel<"u"){var ut=new MessageChannel,dt=ut.port2;ut.port1.onmessage=G,Z=function(){dt.postMessage(null)}}else Z=function(){S(G,0)};function J(z,F){P=S(function(){z(s.unstable_now())},F)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(z){z.callback=null},s.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<z?Math.floor(1e3/z):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_next=function(z){switch(v){case 1:case 2:case 3:var F=3;break;default:F=v}var Y=v;v=F;try{return z()}finally{v=Y}},s.unstable_requestPaint=function(){M=!0},s.unstable_runWithPriority=function(z,F){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var Y=v;v=z;try{return F()}finally{v=Y}},s.unstable_scheduleCallback=function(z,F,Y){var mt=s.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?mt+Y:mt):Y=mt,z){case 1:var bt=-1;break;case 2:bt=250;break;case 5:bt=1073741823;break;case 4:bt=1e4;break;default:bt=5e3}return bt=Y+bt,z={id:g++,callback:F,priorityLevel:z,startTime:Y,expirationTime:bt,sortIndex:-1},Y>mt?(z.sortIndex=Y,t(p,z),n(m)===null&&z===n(p)&&(w?(B(P),P=-1):w=!0,J(I,Y-mt))):(z.sortIndex=bt,t(m,z),b||x||(b=!0,L||(L=!0,Z()))),z},s.unstable_shouldYield=X,s.unstable_wrapCallback=function(z){var F=v;return function(){var Y=v;v=F;try{return z.apply(this,arguments)}finally{v=Y}}}})(ad)),ad}var a_;function cb(){return a_||(a_=1,id.exports=lb()),id.exports}var sd={exports:{}},Hn={};var s_;function ub(){if(s_)return Hn;s_=1;var s=Yp();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)p+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function c(m,p,g){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:_==null?null:""+_,children:m,containerInfo:p,implementation:g}}var u=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Hn.createPortal=function(m,p){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(m,p,null,g)},Hn.flushSync=function(m){var p=u.T,g=a.p;try{if(u.T=null,a.p=2,m)return m()}finally{u.T=p,a.p=g,a.d.f()}},Hn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,a.d.C(m,p))},Hn.prefetchDNS=function(m){typeof m=="string"&&a.d.D(m)},Hn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var g=p.as,_=h(g,p.crossOrigin),v=typeof p.integrity=="string"?p.integrity:void 0,x=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;g==="style"?a.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:_,integrity:v,fetchPriority:x}):g==="script"&&a.d.X(m,{crossOrigin:_,integrity:v,fetchPriority:x,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Hn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var g=h(p.as,p.crossOrigin);a.d.M(m,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&a.d.M(m)},Hn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var g=p.as,_=h(g,p.crossOrigin);a.d.L(m,g,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Hn.preloadModule=function(m,p){if(typeof m=="string")if(p){var g=h(p.as,p.crossOrigin);a.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else a.d.m(m)},Hn.requestFormReset=function(m){a.d.r(m)},Hn.unstable_batchedUpdates=function(m,p){return m(p)},Hn.useFormState=function(m,p,g){return u.H.useFormState(m,p,g)},Hn.useFormStatus=function(){return u.H.useHostTransitionStatus()},Hn.version="19.2.8",Hn}var r_;function fb(){if(r_)return sd.exports;r_=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),sd.exports=ub(),sd.exports}var o_;function hb(){if(o_)return hl;o_=1;var s=cb(),t=Yp(),n=fb();function a(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var i=e,r=e;if(e.alternate)for(;i.return;)i=i.return;else{e=i;do i=e,(i.flags&4098)!==0&&(r=i.return),e=i.return;while(e)}return i.tag===3?r:null}function u(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function h(e){if(e.tag===31){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(a(188))}function p(e){var i=e.alternate;if(!i){if(i=c(e),i===null)throw Error(a(188));return i!==e?null:e}for(var r=e,l=i;;){var f=r.return;if(f===null)break;var d=f.alternate;if(d===null){if(l=f.return,l!==null){r=l;continue}break}if(f.child===d.child){for(d=f.child;d;){if(d===r)return m(f),e;if(d===l)return m(f),i;d=d.sibling}throw Error(a(188))}if(r.return!==l.return)r=f,l=d;else{for(var y=!1,C=f.child;C;){if(C===r){y=!0,r=f,l=d;break}if(C===l){y=!0,l=f,r=d;break}C=C.sibling}if(!y){for(C=d.child;C;){if(C===r){y=!0,r=d,l=f;break}if(C===l){y=!0,l=d,r=f;break}C=C.sibling}if(!y)throw Error(a(189))}}if(r.alternate!==l)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:i}function g(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=g(e),i!==null)return i;e=e.sibling}return null}var _=Object.assign,v=Symbol.for("react.element"),x=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),B=Symbol.for("react.consumer"),N=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),I=Symbol.for("react.suspense"),L=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),O=Symbol.for("react.activity"),X=Symbol.for("react.memo_cache_sentinel"),G=Symbol.iterator;function Z(e){return e===null||typeof e!="object"?null:(e=G&&e[G]||e["@@iterator"],typeof e=="function"?e:null)}var ut=Symbol.for("react.client.reference");function dt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ut?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case w:return"Fragment";case S:return"Profiler";case M:return"StrictMode";case I:return"Suspense";case L:return"SuspenseList";case O:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case b:return"Portal";case N:return e.displayName||"Context";case B:return(e._context.displayName||"Context")+".Consumer";case A:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case P:return i=e.displayName||null,i!==null?i:dt(e.type)||"Memo";case T:i=e._payload,e=e._init;try{return dt(e(i))}catch{}}return null}var J=Array.isArray,z=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y={pending:!1,data:null,method:null,action:null},mt=[],bt=-1;function U(e){return{current:e}}function j(e){0>bt||(e.current=mt[bt],mt[bt]=null,bt--)}function yt(e,i){bt++,mt[bt]=e.current,e.current=i}var Rt=U(null),Ft=U(null),st=U(null),Mt=U(null);function Et(e,i){switch(yt(st,i),yt(Ft,e),yt(Rt,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?Mv(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=Mv(i),e=bv(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}j(Rt),yt(Rt,e)}function It(){j(Rt),j(Ft),j(st)}function ce(e){e.memoizedState!==null&&yt(Mt,e);var i=Rt.current,r=bv(i,e.type);i!==r&&(yt(Ft,e),yt(Rt,r))}function ie(e){Ft.current===e&&(j(Rt),j(Ft)),Mt.current===e&&(j(Mt),ol._currentValue=Y)}var Ue,de;function St(e){if(Ue===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);Ue=i&&i[1]||"",de=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ue+e+de}var wt=!1;function At(e,i){if(!e||wt)return"";wt=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(ct){var lt=ct}Reflect.construct(e,[],xt)}else{try{xt.call()}catch(ct){lt=ct}e.call(xt.prototype)}}else{try{throw Error()}catch(ct){lt=ct}(xt=e())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(ct){if(ct&&lt&&typeof ct.stack=="string")return[ct.stack,lt.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=l.DetermineComponentFrameRoot(),y=d[0],C=d[1];if(y&&C){var H=y.split(`
`),nt=C.split(`
`);for(f=l=0;l<H.length&&!H[l].includes("DetermineComponentFrameRoot");)l++;for(;f<nt.length&&!nt[f].includes("DetermineComponentFrameRoot");)f++;if(l===H.length||f===nt.length)for(l=H.length-1,f=nt.length-1;1<=l&&0<=f&&H[l]!==nt[f];)f--;for(;1<=l&&0<=f;l--,f--)if(H[l]!==nt[f]){if(l!==1||f!==1)do if(l--,f--,0>f||H[l]!==nt[f]){var gt=`
`+H[l].replace(" at new "," at ");return e.displayName&&gt.includes("<anonymous>")&&(gt=gt.replace("<anonymous>",e.displayName)),gt}while(1<=l&&0<=f);break}}}finally{wt=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:"")?St(r):""}function Gt(e,i){switch(e.tag){case 26:case 27:case 5:return St(e.type);case 16:return St("Lazy");case 13:return e.child!==i&&i!==null?St("Suspense Fallback"):St("Suspense");case 19:return St("SuspenseList");case 0:case 15:return At(e.type,!1);case 11:return At(e.type.render,!1);case 1:return At(e.type,!0);case 31:return St("Activity");default:return""}}function Bt(e){try{var i="",r=null;do i+=Gt(e,r),r=e,e=e.return;while(e);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var se=Object.prototype.hasOwnProperty,te=s.unstable_scheduleCallback,ue=s.unstable_cancelCallback,ge=s.unstable_shouldYield,k=s.unstable_requestPaint,xe=s.unstable_now,Te=s.unstable_getCurrentPriorityLevel,D=s.unstable_ImmediatePriority,E=s.unstable_UserBlockingPriority,$=s.unstable_NormalPriority,rt=s.unstable_LowPriority,ht=s.unstable_IdlePriority,Ct=s.log,Ut=s.unstable_setDisableYieldValue,ft=null,pt=null;function Nt(e){if(typeof Ct=="function"&&Ut(e),pt&&typeof pt.setStrictMode=="function")try{pt.setStrictMode(ft,e)}catch{}}var Wt=Math.clz32?Math.clz32:ae,Ht=Math.log,Ot=Math.LN2;function ae(e){return e>>>=0,e===0?32:31-(Ht(e)/Ot|0)|0}var re=256,me=262144,q=4194304;function Dt(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function vt(e,i,r){var l=e.pendingLanes;if(l===0)return 0;var f=0,d=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var C=l&134217727;return C!==0?(l=C&~d,l!==0?f=Dt(l):(y&=C,y!==0?f=Dt(y):r||(r=C&~e,r!==0&&(f=Dt(r))))):(C=l&~d,C!==0?f=Dt(C):y!==0?f=Dt(y):r||(r=l&~e,r!==0&&(f=Dt(r)))),f===0?0:i!==0&&i!==f&&(i&d)===0&&(d=f&-f,r=i&-i,d>=r||d===32&&(r&4194048)!==0)?i:f}function Lt(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function Xt(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tt(){var e=q;return q<<=1,(q&62914560)===0&&(q=4194304),e}function $t(e){for(var i=[],r=0;31>r;r++)i.push(e);return i}function Zt(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function rn(e,i,r,l,f,d){var y=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var C=e.entanglements,H=e.expirationTimes,nt=e.hiddenUpdates;for(r=y&~r;0<r;){var gt=31-Wt(r),xt=1<<gt;C[gt]=0,H[gt]=-1;var lt=nt[gt];if(lt!==null)for(nt[gt]=null,gt=0;gt<lt.length;gt++){var ct=lt[gt];ct!==null&&(ct.lane&=-536870913)}r&=~xt}l!==0&&ke(e,l,0),d!==0&&f===0&&e.tag!==0&&(e.suspendedLanes|=d&~(y&~i))}function ke(e,i,r){e.pendingLanes|=i,e.suspendedLanes&=~i;var l=31-Wt(i);e.entangledLanes|=i,e.entanglements[l]=e.entanglements[l]|1073741824|r&261930}function ri(e,i){var r=e.entangledLanes|=i;for(e=e.entanglements;r;){var l=31-Wt(r),f=1<<l;f&i|e[l]&i&&(e[l]|=i),r&=~f}}function oi(e,i){var r=i&-i;return r=(r&42)!==0?1:So(r),(r&(e.suspendedLanes|i))!==0?0:r}function So(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Mo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function bo(){var e=F.p;return e!==0?e:(e=window.event,e===void 0?32:qv(e.type))}function hr(e,i){var r=F.p;try{return F.p=e,i()}finally{F.p=r}}var Vi=Math.random().toString(36).slice(2),_n="__reactFiber$"+Vi,Ln="__reactProps$"+Vi,Jn="__reactContainer$"+Vi,Cs="__reactEvents$"+Vi,Fl="__reactListeners$"+Vi,Hl="__reactHandles$"+Vi,Ds="__reactResources$"+Vi,Ba="__reactMarker$"+Vi;function Fa(e){delete e[_n],delete e[Ln],delete e[Cs],delete e[Fl],delete e[Hl]}function oa(e){var i=e[_n];if(i)return i;for(var r=e.parentNode;r;){if(i=r[Jn]||r[_n]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(e=Dv(e);e!==null;){if(r=e[_n])return r;e=Dv(e)}return i}e=r,r=e.parentNode}return null}function la(e){if(e=e[_n]||e[Jn]){var i=e.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return e}return null}function Ns(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(a(33))}function Ha(e){var i=e[Ds];return i||(i=e[Ds]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function xn(e){e[Ba]=!0}var Gl=new Set,R={};function K(e,i){ot(e,i),ot(e+"Capture",i)}function ot(e,i){for(R[e]=i,e=0;e<i.length;e++)Gl.add(i[e])}var it=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),at={},Vt={};function Yt(e){return se.call(Vt,e)?!0:se.call(at,e)?!1:it.test(e)?Vt[e]=!0:(at[e]=!0,!1)}function Pt(e,i,r){if(Yt(i))if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,""+r)}}function jt(e,i,r){if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,""+r)}}function Kt(e,i,r,l){if(l===null)e.removeAttribute(r);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}e.setAttributeNS(i,r,""+l)}}function oe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ye(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ne(e,i,r){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,i);if(!e.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var f=l.get,d=l.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return f.call(this)},set:function(y){r=""+y,d.call(this,y)}}),Object.defineProperty(e,i,{enumerable:l.enumerable}),{getValue:function(){return r},setValue:function(y){r=""+y},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function ze(e){if(!e._valueTracker){var i=ye(e)?"checked":"value";e._valueTracker=ne(e,i,""+e[i])}}function on(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var r=i.getValue(),l="";return e&&(l=ye(e)?e.checked?"true":"false":e.value),e=l,e!==r?(i.setValue(e),!0):!1}function $e(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Xe=/[\n"\\]/g;function We(e){return e.replace(Xe,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function qt(e,i,r,l,f,d,y,C){e.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.type=y:e.removeAttribute("type"),i!=null?y==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+oe(i)):e.value!==""+oe(i)&&(e.value=""+oe(i)):y!=="submit"&&y!=="reset"||e.removeAttribute("value"),i!=null?we(e,y,oe(i)):r!=null?we(e,y,oe(r)):l!=null&&e.removeAttribute("value"),f==null&&d!=null&&(e.defaultChecked=!!d),f!=null&&(e.checked=f&&typeof f!="function"&&typeof f!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?e.name=""+oe(C):e.removeAttribute("name")}function Fn(e,i,r,l,f,d,y,C){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),i!=null||r!=null){if(!(d!=="submit"&&d!=="reset"||i!=null)){ze(e);return}r=r!=null?""+oe(r):"",i=i!=null?""+oe(i):r,C||i===e.value||(e.value=i),e.defaultValue=i}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=C?e.checked:!!l,e.defaultChecked=!!l,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(e.name=y),ze(e)}function we(e,i,r){i==="number"&&$e(e.ownerDocument)===e||e.defaultValue===""+r||(e.defaultValue=""+r)}function Tn(e,i,r,l){if(e=e.options,i){i={};for(var f=0;f<r.length;f++)i["$"+r[f]]=!0;for(r=0;r<e.length;r++)f=i.hasOwnProperty("$"+e[r].value),e[r].selected!==f&&(e[r].selected=f),f&&l&&(e[r].defaultSelected=!0)}else{for(r=""+oe(r),i=null,f=0;f<e.length;f++){if(e[f].value===r){e[f].selected=!0,l&&(e[f].defaultSelected=!0);return}i!==null||e[f].disabled||(i=e[f])}i!==null&&(i.selected=!0)}}function li(e,i,r){if(i!=null&&(i=""+oe(i),i!==e.value&&(e.value=i),r==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=r!=null?""+oe(r):""}function Ui(e,i,r,l){if(i==null){if(l!=null){if(r!=null)throw Error(a(92));if(J(l)){if(1<l.length)throw Error(a(93));l=l[0]}r=l}r==null&&(r=""),i=r}r=oe(i),e.defaultValue=r,l=e.textContent,l===r&&l!==""&&l!==null&&(e.value=l),ze(e)}function ci(e,i){if(i){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=i;return}}e.textContent=i}var qe=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ln(e,i,r){var l=i.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?l?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":l?e.setProperty(i,r):typeof r!="number"||r===0||qe.has(i)?i==="float"?e.cssFloat=r:e[i]=(""+r).trim():e[i]=r+"px"}function Li(e,i,r){if(i!=null&&typeof i!="object")throw Error(a(62));if(e=e.style,r!=null){for(var l in r)!r.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var f in i)l=i[f],i.hasOwnProperty(f)&&r[f]!==l&&ln(e,f,l)}else for(var d in i)i.hasOwnProperty(d)&&ln(e,d,i[d])}function He(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ki=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ga=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Us(e){return Ga.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ca(){}var Ju=null;function ju(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dr=null,pr=null;function Sm(e){var i=la(e);if(i&&(e=i.stateNode)){var r=e[Ln]||null;t:switch(e=i.stateNode,i.type){case"input":if(qt(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),i=r.name,r.type==="radio"&&i!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+We(""+i)+'"][type="radio"]'),i=0;i<r.length;i++){var l=r[i];if(l!==e&&l.form===e.form){var f=l[Ln]||null;if(!f)throw Error(a(90));qt(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(i=0;i<r.length;i++)l=r[i],l.form===e.form&&on(l)}break t;case"textarea":li(e,r.value,r.defaultValue);break t;case"select":i=r.value,i!=null&&Tn(e,!!r.multiple,i,!1)}}}var Qu=!1;function Mm(e,i,r){if(Qu)return e(i,r);Qu=!0;try{var l=e(i);return l}finally{if(Qu=!1,(dr!==null||pr!==null)&&(Rc(),dr&&(i=dr,e=pr,pr=dr=null,Sm(i),e)))for(i=0;i<e.length;i++)Sm(e[i])}}function Eo(e,i){var r=e.stateNode;if(r===null)return null;var l=r[Ln]||null;if(l===null)return null;r=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,i,typeof r));return r}var ua=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$u=!1;if(ua)try{var To={};Object.defineProperty(To,"passive",{get:function(){$u=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{$u=!1}var Va=null,tf=null,Vl=null;function bm(){if(Vl)return Vl;var e,i=tf,r=i.length,l,f="value"in Va?Va.value:Va.textContent,d=f.length;for(e=0;e<r&&i[e]===f[e];e++);var y=r-e;for(l=1;l<=y&&i[r-l]===f[d-l];l++);return Vl=f.slice(e,1<l?1-l:void 0)}function kl(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function Xl(){return!0}function Em(){return!1}function jn(e){function i(r,l,f,d,y){this._reactName=r,this._targetInst=f,this.type=l,this.nativeEvent=d,this.target=y,this.currentTarget=null;for(var C in e)e.hasOwnProperty(C)&&(r=e[C],this[C]=r?r(d):d[C]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Xl:Em,this.isPropagationStopped=Em,this}return _(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Xl)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Xl)},persist:function(){},isPersistent:Xl}),i}var Ls={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wl=jn(Ls),Ao=_({},Ls,{view:0,detail:0}),iS=jn(Ao),ef,nf,wo,ql=_({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wo&&(wo&&e.type==="mousemove"?(ef=e.screenX-wo.screenX,nf=e.screenY-wo.screenY):nf=ef=0,wo=e),ef)},movementY:function(e){return"movementY"in e?e.movementY:nf}}),Tm=jn(ql),aS=_({},ql,{dataTransfer:0}),sS=jn(aS),rS=_({},Ao,{relatedTarget:0}),af=jn(rS),oS=_({},Ls,{animationName:0,elapsedTime:0,pseudoElement:0}),lS=jn(oS),cS=_({},Ls,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),uS=jn(cS),fS=_({},Ls,{data:0}),Am=jn(fS),hS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},pS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function mS(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=pS[e])?!!i[e]:!1}function sf(){return mS}var gS=_({},Ao,{key:function(e){if(e.key){var i=hS[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=kl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?dS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sf,charCode:function(e){return e.type==="keypress"?kl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?kl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),vS=jn(gS),_S=_({},ql,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wm=jn(_S),xS=_({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sf}),yS=jn(xS),SS=_({},Ls,{propertyName:0,elapsedTime:0,pseudoElement:0}),MS=jn(SS),bS=_({},ql,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ES=jn(bS),TS=_({},Ls,{newState:0,oldState:0}),AS=jn(TS),wS=[9,13,27,32],rf=ua&&"CompositionEvent"in window,Ro=null;ua&&"documentMode"in document&&(Ro=document.documentMode);var RS=ua&&"TextEvent"in window&&!Ro,Rm=ua&&(!rf||Ro&&8<Ro&&11>=Ro),Cm=" ",Dm=!1;function Nm(e,i){switch(e){case"keyup":return wS.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Um(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var mr=!1;function CS(e,i){switch(e){case"compositionend":return Um(i);case"keypress":return i.which!==32?null:(Dm=!0,Cm);case"textInput":return e=i.data,e===Cm&&Dm?null:e;default:return null}}function DS(e,i){if(mr)return e==="compositionend"||!rf&&Nm(e,i)?(e=bm(),Vl=tf=Va=null,mr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Rm&&i.locale!=="ko"?null:i.data;default:return null}}var NS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lm(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!NS[e.type]:i==="textarea"}function Om(e,i,r,l){dr?pr?pr.push(l):pr=[l]:dr=l,i=Pc(i,"onChange"),0<i.length&&(r=new Wl("onChange","change",null,r,l),e.push({event:r,listeners:i}))}var Co=null,Do=null;function US(e){gv(e,0)}function Yl(e){var i=Ns(e);if(on(i))return e}function Pm(e,i){if(e==="change")return i}var zm=!1;if(ua){var of;if(ua){var lf="oninput"in document;if(!lf){var Im=document.createElement("div");Im.setAttribute("oninput","return;"),lf=typeof Im.oninput=="function"}of=lf}else of=!1;zm=of&&(!document.documentMode||9<document.documentMode)}function Bm(){Co&&(Co.detachEvent("onpropertychange",Fm),Do=Co=null)}function Fm(e){if(e.propertyName==="value"&&Yl(Do)){var i=[];Om(i,Do,e,ju(e)),Mm(US,i)}}function LS(e,i,r){e==="focusin"?(Bm(),Co=i,Do=r,Co.attachEvent("onpropertychange",Fm)):e==="focusout"&&Bm()}function OS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yl(Do)}function PS(e,i){if(e==="click")return Yl(i)}function zS(e,i){if(e==="input"||e==="change")return Yl(i)}function IS(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var ui=typeof Object.is=="function"?Object.is:IS;function No(e,i){if(ui(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var r=Object.keys(e),l=Object.keys(i);if(r.length!==l.length)return!1;for(l=0;l<r.length;l++){var f=r[l];if(!se.call(i,f)||!ui(e[f],i[f]))return!1}return!0}function Hm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Gm(e,i){var r=Hm(e);e=0;for(var l;r;){if(r.nodeType===3){if(l=e+r.textContent.length,e<=i&&l>=i)return{node:r,offset:i-e};e=l}t:{for(;r;){if(r.nextSibling){r=r.nextSibling;break t}r=r.parentNode}r=void 0}r=Hm(r)}}function Vm(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?Vm(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function km(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=$e(e.document);i instanceof e.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)e=i.contentWindow;else break;i=$e(e.document)}return i}function cf(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var BS=ua&&"documentMode"in document&&11>=document.documentMode,gr=null,uf=null,Uo=null,ff=!1;function Xm(e,i,r){var l=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;ff||gr==null||gr!==$e(l)||(l=gr,"selectionStart"in l&&cf(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Uo&&No(Uo,l)||(Uo=l,l=Pc(uf,"onSelect"),0<l.length&&(i=new Wl("onSelect","select",null,i,r),e.push({event:i,listeners:l}),i.target=gr)))}function Os(e,i){var r={};return r[e.toLowerCase()]=i.toLowerCase(),r["Webkit"+e]="webkit"+i,r["Moz"+e]="moz"+i,r}var vr={animationend:Os("Animation","AnimationEnd"),animationiteration:Os("Animation","AnimationIteration"),animationstart:Os("Animation","AnimationStart"),transitionrun:Os("Transition","TransitionRun"),transitionstart:Os("Transition","TransitionStart"),transitioncancel:Os("Transition","TransitionCancel"),transitionend:Os("Transition","TransitionEnd")},hf={},Wm={};ua&&(Wm=document.createElement("div").style,"AnimationEvent"in window||(delete vr.animationend.animation,delete vr.animationiteration.animation,delete vr.animationstart.animation),"TransitionEvent"in window||delete vr.transitionend.transition);function Ps(e){if(hf[e])return hf[e];if(!vr[e])return e;var i=vr[e],r;for(r in i)if(i.hasOwnProperty(r)&&r in Wm)return hf[e]=i[r];return e}var qm=Ps("animationend"),Ym=Ps("animationiteration"),Zm=Ps("animationstart"),FS=Ps("transitionrun"),HS=Ps("transitionstart"),GS=Ps("transitioncancel"),Km=Ps("transitionend"),Jm=new Map,df="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");df.push("scrollEnd");function Oi(e,i){Jm.set(e,i),K(i,[e])}var Zl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},yi=[],_r=0,pf=0;function Kl(){for(var e=_r,i=pf=_r=0;i<e;){var r=yi[i];yi[i++]=null;var l=yi[i];yi[i++]=null;var f=yi[i];yi[i++]=null;var d=yi[i];if(yi[i++]=null,l!==null&&f!==null){var y=l.pending;y===null?f.next=f:(f.next=y.next,y.next=f),l.pending=f}d!==0&&jm(r,f,d)}}function Jl(e,i,r,l){yi[_r++]=e,yi[_r++]=i,yi[_r++]=r,yi[_r++]=l,pf|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function mf(e,i,r,l){return Jl(e,i,r,l),jl(e)}function zs(e,i){return Jl(e,null,null,i),jl(e)}function jm(e,i,r){e.lanes|=r;var l=e.alternate;l!==null&&(l.lanes|=r);for(var f=!1,d=e.return;d!==null;)d.childLanes|=r,l=d.alternate,l!==null&&(l.childLanes|=r),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(f=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,f&&i!==null&&(f=31-Wt(r),e=d.hiddenUpdates,l=e[f],l===null?e[f]=[i]:l.push(i),i.lane=r|536870912),d):null}function jl(e){if(50<tl)throw tl=0,Eh=null,Error(a(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var xr={};function VS(e,i,r,l){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fi(e,i,r,l){return new VS(e,i,r,l)}function gf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function fa(e,i){var r=e.alternate;return r===null?(r=fi(e.tag,i,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=i,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&65011712,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,i=e.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function Qm(e,i){e.flags&=65011714;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,i=r.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function Ql(e,i,r,l,f,d){var y=0;if(l=e,typeof e=="function")gf(e)&&(y=1);else if(typeof e=="string")y=YM(e,r,Rt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case O:return e=fi(31,r,i,f),e.elementType=O,e.lanes=d,e;case w:return Is(r.children,f,d,i);case M:y=8,f|=24;break;case S:return e=fi(12,r,i,f|2),e.elementType=S,e.lanes=d,e;case I:return e=fi(13,r,i,f),e.elementType=I,e.lanes=d,e;case L:return e=fi(19,r,i,f),e.elementType=L,e.lanes=d,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case N:y=10;break t;case B:y=9;break t;case A:y=11;break t;case P:y=14;break t;case T:y=16,l=null;break t}y=29,r=Error(a(130,e===null?"null":typeof e,"")),l=null}return i=fi(y,r,i,f),i.elementType=e,i.type=l,i.lanes=d,i}function Is(e,i,r,l){return e=fi(7,e,l,i),e.lanes=r,e}function vf(e,i,r){return e=fi(6,e,null,i),e.lanes=r,e}function $m(e){var i=fi(18,null,null,0);return i.stateNode=e,i}function _f(e,i,r){return i=fi(4,e.children!==null?e.children:[],e.key,i),i.lanes=r,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var tg=new WeakMap;function Si(e,i){if(typeof e=="object"&&e!==null){var r=tg.get(e);return r!==void 0?r:(i={value:e,source:i,stack:Bt(i)},tg.set(e,i),i)}return{value:e,source:i,stack:Bt(i)}}var yr=[],Sr=0,$l=null,Lo=0,Mi=[],bi=0,ka=null,Xi=1,Wi="";function ha(e,i){yr[Sr++]=Lo,yr[Sr++]=$l,$l=e,Lo=i}function eg(e,i,r){Mi[bi++]=Xi,Mi[bi++]=Wi,Mi[bi++]=ka,ka=e;var l=Xi;e=Wi;var f=32-Wt(l)-1;l&=~(1<<f),r+=1;var d=32-Wt(i)+f;if(30<d){var y=f-f%5;d=(l&(1<<y)-1).toString(32),l>>=y,f-=y,Xi=1<<32-Wt(i)+f|r<<f|l,Wi=d+e}else Xi=1<<d|r<<f|l,Wi=e}function xf(e){e.return!==null&&(ha(e,1),eg(e,1,0))}function yf(e){for(;e===$l;)$l=yr[--Sr],yr[Sr]=null,Lo=yr[--Sr],yr[Sr]=null;for(;e===ka;)ka=Mi[--bi],Mi[bi]=null,Wi=Mi[--bi],Mi[bi]=null,Xi=Mi[--bi],Mi[bi]=null}function ng(e,i){Mi[bi++]=Xi,Mi[bi++]=Wi,Mi[bi++]=ka,Xi=i.id,Wi=i.overflow,ka=e}var On=null,nn=null,Le=!1,Xa=null,Ei=!1,Sf=Error(a(519));function Wa(e){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oo(Si(i,e)),Sf}function ig(e){var i=e.stateNode,r=e.type,l=e.memoizedProps;switch(i[_n]=e,i[Ln]=l,r){case"dialog":Ce("cancel",i),Ce("close",i);break;case"iframe":case"object":case"embed":Ce("load",i);break;case"video":case"audio":for(r=0;r<nl.length;r++)Ce(nl[r],i);break;case"source":Ce("error",i);break;case"img":case"image":case"link":Ce("error",i),Ce("load",i);break;case"details":Ce("toggle",i);break;case"input":Ce("invalid",i),Fn(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Ce("invalid",i);break;case"textarea":Ce("invalid",i),Ui(i,l.value,l.defaultValue,l.children)}r=l.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||i.textContent===""+r||l.suppressHydrationWarning===!0||yv(i.textContent,r)?(l.popover!=null&&(Ce("beforetoggle",i),Ce("toggle",i)),l.onScroll!=null&&Ce("scroll",i),l.onScrollEnd!=null&&Ce("scrollend",i),l.onClick!=null&&(i.onclick=ca),i=!0):i=!1,i||Wa(e,!0)}function ag(e){for(On=e.return;On;)switch(On.tag){case 5:case 31:case 13:Ei=!1;return;case 27:case 3:Ei=!0;return;default:On=On.return}}function Mr(e){if(e!==On)return!1;if(!Le)return ag(e),Le=!0,!1;var i=e.tag,r;if((r=i!==3&&i!==27)&&((r=i===5)&&(r=e.type,r=!(r!=="form"&&r!=="button")||Fh(e.type,e.memoizedProps)),r=!r),r&&nn&&Wa(e),ag(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));nn=Cv(e)}else if(i===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));nn=Cv(e)}else i===27?(i=nn,ss(e.type)?(e=Xh,Xh=null,nn=e):nn=i):nn=On?Ai(e.stateNode.nextSibling):null;return!0}function Bs(){nn=On=null,Le=!1}function Mf(){var e=Xa;return e!==null&&(ei===null?ei=e:ei.push.apply(ei,e),Xa=null),e}function Oo(e){Xa===null?Xa=[e]:Xa.push(e)}var bf=U(null),Fs=null,da=null;function qa(e,i,r){yt(bf,i._currentValue),i._currentValue=r}function pa(e){e._currentValue=bf.current,j(bf)}function Ef(e,i,r){for(;e!==null;){var l=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),e===r)break;e=e.return}}function Tf(e,i,r,l){var f=e.child;for(f!==null&&(f.return=e);f!==null;){var d=f.dependencies;if(d!==null){var y=f.child;d=d.firstContext;t:for(;d!==null;){var C=d;d=f;for(var H=0;H<i.length;H++)if(C.context===i[H]){d.lanes|=r,C=d.alternate,C!==null&&(C.lanes|=r),Ef(d.return,r,e),l||(y=null);break t}d=C.next}}else if(f.tag===18){if(y=f.return,y===null)throw Error(a(341));y.lanes|=r,d=y.alternate,d!==null&&(d.lanes|=r),Ef(y,r,e),y=null}else y=f.child;if(y!==null)y.return=f;else for(y=f;y!==null;){if(y===e){y=null;break}if(f=y.sibling,f!==null){f.return=y.return,y=f;break}y=y.return}f=y}}function br(e,i,r,l){e=null;for(var f=i,d=!1;f!==null;){if(!d){if((f.flags&524288)!==0)d=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var y=f.alternate;if(y===null)throw Error(a(387));if(y=y.memoizedProps,y!==null){var C=f.type;ui(f.pendingProps.value,y.value)||(e!==null?e.push(C):e=[C])}}else if(f===Mt.current){if(y=f.alternate,y===null)throw Error(a(387));y.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(e!==null?e.push(ol):e=[ol])}f=f.return}e!==null&&Tf(i,e,r,l),i.flags|=262144}function tc(e){for(e=e.firstContext;e!==null;){if(!ui(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Hs(e){Fs=e,da=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pn(e){return sg(Fs,e)}function ec(e,i){return Fs===null&&Hs(e),sg(e,i)}function sg(e,i){var r=i._currentValue;if(i={context:i,memoizedValue:r,next:null},da===null){if(e===null)throw Error(a(308));da=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else da=da.next=i;return r}var kS=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(r,l){e.push(l)}};this.abort=function(){i.aborted=!0,e.forEach(function(r){return r()})}},XS=s.unstable_scheduleCallback,WS=s.unstable_NormalPriority,yn={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Af(){return{controller:new kS,data:new Map,refCount:0}}function Po(e){e.refCount--,e.refCount===0&&XS(WS,function(){e.controller.abort()})}var zo=null,wf=0,Er=0,Tr=null;function qS(e,i){if(zo===null){var r=zo=[];wf=0,Er=Dh(),Tr={status:"pending",value:void 0,then:function(l){r.push(l)}}}return wf++,i.then(rg,rg),i}function rg(){if(--wf===0&&zo!==null){Tr!==null&&(Tr.status="fulfilled");var e=zo;zo=null,Er=0,Tr=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function YS(e,i){var r=[],l={status:"pending",value:null,reason:null,then:function(f){r.push(f)}};return e.then(function(){l.status="fulfilled",l.value=i;for(var f=0;f<r.length;f++)(0,r[f])(i)},function(f){for(l.status="rejected",l.reason=f,f=0;f<r.length;f++)(0,r[f])(void 0)}),l}var og=z.S;z.S=function(e,i){X0=xe(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&qS(e,i),og!==null&&og(e,i)};var Gs=U(null);function Rf(){var e=Gs.current;return e!==null?e:tn.pooledCache}function nc(e,i){i===null?yt(Gs,Gs.current):yt(Gs,i.pool)}function lg(){var e=Rf();return e===null?null:{parent:yn._currentValue,pool:e}}var Ar=Error(a(460)),Cf=Error(a(474)),ic=Error(a(542)),ac={then:function(){}};function cg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ug(e,i,r){switch(r=e[r],r===void 0?e.push(i):r!==i&&(i.then(ca,ca),i=r),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,hg(e),e;default:if(typeof i.status=="string")i.then(ca,ca);else{if(e=tn,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=i,e.status="pending",e.then(function(l){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=l}},function(l){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,hg(e),e}throw ks=i,Ar}}function Vs(e){try{var i=e._init;return i(e._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(ks=r,Ar):r}}var ks=null;function fg(){if(ks===null)throw Error(a(459));var e=ks;return ks=null,e}function hg(e){if(e===Ar||e===ic)throw Error(a(483))}var wr=null,Io=0;function sc(e){var i=Io;return Io+=1,wr===null&&(wr=[]),ug(wr,e,i)}function Bo(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function rc(e,i){throw i.$$typeof===v?Error(a(525)):(e=Object.prototype.toString.call(i),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function dg(e){function i(Q,W){if(e){var et=Q.deletions;et===null?(Q.deletions=[W],Q.flags|=16):et.push(W)}}function r(Q,W){if(!e)return null;for(;W!==null;)i(Q,W),W=W.sibling;return null}function l(Q){for(var W=new Map;Q!==null;)Q.key!==null?W.set(Q.key,Q):W.set(Q.index,Q),Q=Q.sibling;return W}function f(Q,W){return Q=fa(Q,W),Q.index=0,Q.sibling=null,Q}function d(Q,W,et){return Q.index=et,e?(et=Q.alternate,et!==null?(et=et.index,et<W?(Q.flags|=67108866,W):et):(Q.flags|=67108866,W)):(Q.flags|=1048576,W)}function y(Q){return e&&Q.alternate===null&&(Q.flags|=67108866),Q}function C(Q,W,et,_t){return W===null||W.tag!==6?(W=vf(et,Q.mode,_t),W.return=Q,W):(W=f(W,et),W.return=Q,W)}function H(Q,W,et,_t){var le=et.type;return le===w?gt(Q,W,et.props.children,_t,et.key):W!==null&&(W.elementType===le||typeof le=="object"&&le!==null&&le.$$typeof===T&&Vs(le)===W.type)?(W=f(W,et.props),Bo(W,et),W.return=Q,W):(W=Ql(et.type,et.key,et.props,null,Q.mode,_t),Bo(W,et),W.return=Q,W)}function nt(Q,W,et,_t){return W===null||W.tag!==4||W.stateNode.containerInfo!==et.containerInfo||W.stateNode.implementation!==et.implementation?(W=_f(et,Q.mode,_t),W.return=Q,W):(W=f(W,et.children||[]),W.return=Q,W)}function gt(Q,W,et,_t,le){return W===null||W.tag!==7?(W=Is(et,Q.mode,_t,le),W.return=Q,W):(W=f(W,et),W.return=Q,W)}function xt(Q,W,et){if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return W=vf(""+W,Q.mode,et),W.return=Q,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case x:return et=Ql(W.type,W.key,W.props,null,Q.mode,et),Bo(et,W),et.return=Q,et;case b:return W=_f(W,Q.mode,et),W.return=Q,W;case T:return W=Vs(W),xt(Q,W,et)}if(J(W)||Z(W))return W=Is(W,Q.mode,et,null),W.return=Q,W;if(typeof W.then=="function")return xt(Q,sc(W),et);if(W.$$typeof===N)return xt(Q,ec(Q,W),et);rc(Q,W)}return null}function lt(Q,W,et,_t){var le=W!==null?W.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return le!==null?null:C(Q,W,""+et,_t);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case x:return et.key===le?H(Q,W,et,_t):null;case b:return et.key===le?nt(Q,W,et,_t):null;case T:return et=Vs(et),lt(Q,W,et,_t)}if(J(et)||Z(et))return le!==null?null:gt(Q,W,et,_t,null);if(typeof et.then=="function")return lt(Q,W,sc(et),_t);if(et.$$typeof===N)return lt(Q,W,ec(Q,et),_t);rc(Q,et)}return null}function ct(Q,W,et,_t,le){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return Q=Q.get(et)||null,C(W,Q,""+_t,le);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case x:return Q=Q.get(_t.key===null?et:_t.key)||null,H(W,Q,_t,le);case b:return Q=Q.get(_t.key===null?et:_t.key)||null,nt(W,Q,_t,le);case T:return _t=Vs(_t),ct(Q,W,et,_t,le)}if(J(_t)||Z(_t))return Q=Q.get(et)||null,gt(W,Q,_t,le,null);if(typeof _t.then=="function")return ct(Q,W,et,sc(_t),le);if(_t.$$typeof===N)return ct(Q,W,et,ec(W,_t),le);rc(W,_t)}return null}function Qt(Q,W,et,_t){for(var le=null,Ie=null,ee=W,Me=W=0,Ne=null;ee!==null&&Me<et.length;Me++){ee.index>Me?(Ne=ee,ee=null):Ne=ee.sibling;var Be=lt(Q,ee,et[Me],_t);if(Be===null){ee===null&&(ee=Ne);break}e&&ee&&Be.alternate===null&&i(Q,ee),W=d(Be,W,Me),Ie===null?le=Be:Ie.sibling=Be,Ie=Be,ee=Ne}if(Me===et.length)return r(Q,ee),Le&&ha(Q,Me),le;if(ee===null){for(;Me<et.length;Me++)ee=xt(Q,et[Me],_t),ee!==null&&(W=d(ee,W,Me),Ie===null?le=ee:Ie.sibling=ee,Ie=ee);return Le&&ha(Q,Me),le}for(ee=l(ee);Me<et.length;Me++)Ne=ct(ee,Q,Me,et[Me],_t),Ne!==null&&(e&&Ne.alternate!==null&&ee.delete(Ne.key===null?Me:Ne.key),W=d(Ne,W,Me),Ie===null?le=Ne:Ie.sibling=Ne,Ie=Ne);return e&&ee.forEach(function(us){return i(Q,us)}),Le&&ha(Q,Me),le}function fe(Q,W,et,_t){if(et==null)throw Error(a(151));for(var le=null,Ie=null,ee=W,Me=W=0,Ne=null,Be=et.next();ee!==null&&!Be.done;Me++,Be=et.next()){ee.index>Me?(Ne=ee,ee=null):Ne=ee.sibling;var us=lt(Q,ee,Be.value,_t);if(us===null){ee===null&&(ee=Ne);break}e&&ee&&us.alternate===null&&i(Q,ee),W=d(us,W,Me),Ie===null?le=us:Ie.sibling=us,Ie=us,ee=Ne}if(Be.done)return r(Q,ee),Le&&ha(Q,Me),le;if(ee===null){for(;!Be.done;Me++,Be=et.next())Be=xt(Q,Be.value,_t),Be!==null&&(W=d(Be,W,Me),Ie===null?le=Be:Ie.sibling=Be,Ie=Be);return Le&&ha(Q,Me),le}for(ee=l(ee);!Be.done;Me++,Be=et.next())Be=ct(ee,Q,Me,Be.value,_t),Be!==null&&(e&&Be.alternate!==null&&ee.delete(Be.key===null?Me:Be.key),W=d(Be,W,Me),Ie===null?le=Be:Ie.sibling=Be,Ie=Be);return e&&ee.forEach(function(ab){return i(Q,ab)}),Le&&ha(Q,Me),le}function Qe(Q,W,et,_t){if(typeof et=="object"&&et!==null&&et.type===w&&et.key===null&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case x:t:{for(var le=et.key;W!==null;){if(W.key===le){if(le=et.type,le===w){if(W.tag===7){r(Q,W.sibling),_t=f(W,et.props.children),_t.return=Q,Q=_t;break t}}else if(W.elementType===le||typeof le=="object"&&le!==null&&le.$$typeof===T&&Vs(le)===W.type){r(Q,W.sibling),_t=f(W,et.props),Bo(_t,et),_t.return=Q,Q=_t;break t}r(Q,W);break}else i(Q,W);W=W.sibling}et.type===w?(_t=Is(et.props.children,Q.mode,_t,et.key),_t.return=Q,Q=_t):(_t=Ql(et.type,et.key,et.props,null,Q.mode,_t),Bo(_t,et),_t.return=Q,Q=_t)}return y(Q);case b:t:{for(le=et.key;W!==null;){if(W.key===le)if(W.tag===4&&W.stateNode.containerInfo===et.containerInfo&&W.stateNode.implementation===et.implementation){r(Q,W.sibling),_t=f(W,et.children||[]),_t.return=Q,Q=_t;break t}else{r(Q,W);break}else i(Q,W);W=W.sibling}_t=_f(et,Q.mode,_t),_t.return=Q,Q=_t}return y(Q);case T:return et=Vs(et),Qe(Q,W,et,_t)}if(J(et))return Qt(Q,W,et,_t);if(Z(et)){if(le=Z(et),typeof le!="function")throw Error(a(150));return et=le.call(et),fe(Q,W,et,_t)}if(typeof et.then=="function")return Qe(Q,W,sc(et),_t);if(et.$$typeof===N)return Qe(Q,W,ec(Q,et),_t);rc(Q,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,W!==null&&W.tag===6?(r(Q,W.sibling),_t=f(W,et),_t.return=Q,Q=_t):(r(Q,W),_t=vf(et,Q.mode,_t),_t.return=Q,Q=_t),y(Q)):r(Q,W)}return function(Q,W,et,_t){try{Io=0;var le=Qe(Q,W,et,_t);return wr=null,le}catch(ee){if(ee===Ar||ee===ic)throw ee;var Ie=fi(29,ee,null,Q.mode);return Ie.lanes=_t,Ie.return=Q,Ie}}}var Xs=dg(!0),pg=dg(!1),Ya=!1;function Df(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Nf(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Za(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ka(e,i,r){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Fe&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,i=jl(e),jm(e,null,r),i}return Jl(e,l,i,r),jl(e)}function Fo(e,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194048)!==0)){var l=i.lanes;l&=e.pendingLanes,r|=l,i.lanes=r,ri(e,r)}}function Uf(e,i){var r=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,r===l)){var f=null,d=null;if(r=r.firstBaseUpdate,r!==null){do{var y={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};d===null?f=d=y:d=d.next=y,r=r.next}while(r!==null);d===null?f=d=i:d=d.next=i}else f=d=i;r={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:d,shared:l.shared,callbacks:l.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=i:e.next=i,r.lastBaseUpdate=i}var Lf=!1;function Ho(){if(Lf){var e=Tr;if(e!==null)throw e}}function Go(e,i,r,l){Lf=!1;var f=e.updateQueue;Ya=!1;var d=f.firstBaseUpdate,y=f.lastBaseUpdate,C=f.shared.pending;if(C!==null){f.shared.pending=null;var H=C,nt=H.next;H.next=null,y===null?d=nt:y.next=nt,y=H;var gt=e.alternate;gt!==null&&(gt=gt.updateQueue,C=gt.lastBaseUpdate,C!==y&&(C===null?gt.firstBaseUpdate=nt:C.next=nt,gt.lastBaseUpdate=H))}if(d!==null){var xt=f.baseState;y=0,gt=nt=H=null,C=d;do{var lt=C.lane&-536870913,ct=lt!==C.lane;if(ct?(De&lt)===lt:(l&lt)===lt){lt!==0&&lt===Er&&(Lf=!0),gt!==null&&(gt=gt.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});t:{var Qt=e,fe=C;lt=i;var Qe=r;switch(fe.tag){case 1:if(Qt=fe.payload,typeof Qt=="function"){xt=Qt.call(Qe,xt,lt);break t}xt=Qt;break t;case 3:Qt.flags=Qt.flags&-65537|128;case 0:if(Qt=fe.payload,lt=typeof Qt=="function"?Qt.call(Qe,xt,lt):Qt,lt==null)break t;xt=_({},xt,lt);break t;case 2:Ya=!0}}lt=C.callback,lt!==null&&(e.flags|=64,ct&&(e.flags|=8192),ct=f.callbacks,ct===null?f.callbacks=[lt]:ct.push(lt))}else ct={lane:lt,tag:C.tag,payload:C.payload,callback:C.callback,next:null},gt===null?(nt=gt=ct,H=xt):gt=gt.next=ct,y|=lt;if(C=C.next,C===null){if(C=f.shared.pending,C===null)break;ct=C,C=ct.next,ct.next=null,f.lastBaseUpdate=ct,f.shared.pending=null}}while(!0);gt===null&&(H=xt),f.baseState=H,f.firstBaseUpdate=nt,f.lastBaseUpdate=gt,d===null&&(f.shared.lanes=0),ts|=y,e.lanes=y,e.memoizedState=xt}}function mg(e,i){if(typeof e!="function")throw Error(a(191,e));e.call(i)}function gg(e,i){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)mg(r[e],i)}var Rr=U(null),oc=U(0);function vg(e,i){e=ba,yt(oc,e),yt(Rr,i),ba=e|i.baseLanes}function Of(){yt(oc,ba),yt(Rr,Rr.current)}function Pf(){ba=oc.current,j(Rr),j(oc)}var hi=U(null),Ti=null;function Ja(e){var i=e.alternate;yt(gn,gn.current&1),yt(hi,e),Ti===null&&(i===null||Rr.current!==null||i.memoizedState!==null)&&(Ti=e)}function zf(e){yt(gn,gn.current),yt(hi,e),Ti===null&&(Ti=e)}function _g(e){e.tag===22?(yt(gn,gn.current),yt(hi,e),Ti===null&&(Ti=e)):ja()}function ja(){yt(gn,gn.current),yt(hi,hi.current)}function di(e){j(hi),Ti===e&&(Ti=null),j(gn)}var gn=U(0);function lc(e){for(var i=e;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Vh(r)||kh(r)))return i}else if(i.tag===19&&(i.memoizedProps.revealOrder==="forwards"||i.memoizedProps.revealOrder==="backwards"||i.memoizedProps.revealOrder==="unstable_legacy-backwards"||i.memoizedProps.revealOrder==="together")){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var ma=0,Se=null,Je=null,Sn=null,cc=!1,Cr=!1,Ws=!1,uc=0,Vo=0,Dr=null,ZS=0;function pn(){throw Error(a(321))}function If(e,i){if(i===null)return!1;for(var r=0;r<i.length&&r<e.length;r++)if(!ui(e[r],i[r]))return!1;return!0}function Bf(e,i,r,l,f,d){return ma=d,Se=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,z.H=e===null||e.memoizedState===null?e0:$f,Ws=!1,d=r(l,f),Ws=!1,Cr&&(d=yg(i,r,l,f)),xg(e),d}function xg(e){z.H=Wo;var i=Je!==null&&Je.next!==null;if(ma=0,Sn=Je=Se=null,cc=!1,Vo=0,Dr=null,i)throw Error(a(300));e===null||Mn||(e=e.dependencies,e!==null&&tc(e)&&(Mn=!0))}function yg(e,i,r,l){Se=e;var f=0;do{if(Cr&&(Dr=null),Vo=0,Cr=!1,25<=f)throw Error(a(301));if(f+=1,Sn=Je=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}z.H=n0,d=i(r,l)}while(Cr);return d}function KS(){var e=z.H,i=e.useState()[0];return i=typeof i.then=="function"?ko(i):i,e=e.useState()[0],(Je!==null?Je.memoizedState:null)!==e&&(Se.flags|=1024),i}function Ff(){var e=uc!==0;return uc=0,e}function Hf(e,i,r){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~r}function Gf(e){if(cc){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}cc=!1}ma=0,Sn=Je=Se=null,Cr=!1,Vo=uc=0,Dr=null}function Wn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?Se.memoizedState=Sn=e:Sn=Sn.next=e,Sn}function vn(){if(Je===null){var e=Se.alternate;e=e!==null?e.memoizedState:null}else e=Je.next;var i=Sn===null?Se.memoizedState:Sn.next;if(i!==null)Sn=i,Je=e;else{if(e===null)throw Se.alternate===null?Error(a(467)):Error(a(310));Je=e,e={memoizedState:Je.memoizedState,baseState:Je.baseState,baseQueue:Je.baseQueue,queue:Je.queue,next:null},Sn===null?Se.memoizedState=Sn=e:Sn=Sn.next=e}return Sn}function fc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ko(e){var i=Vo;return Vo+=1,Dr===null&&(Dr=[]),e=ug(Dr,e,i),i=Se,(Sn===null?i.memoizedState:Sn.next)===null&&(i=i.alternate,z.H=i===null||i.memoizedState===null?e0:$f),e}function hc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ko(e);if(e.$$typeof===N)return Pn(e)}throw Error(a(438,String(e)))}function Vf(e){var i=null,r=Se.updateQueue;if(r!==null&&(i=r.memoCache),i==null){var l=Se.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),r===null&&(r=fc(),Se.updateQueue=r),r.memoCache=i,r=i.data[i.index],r===void 0)for(r=i.data[i.index]=Array(e),l=0;l<e;l++)r[l]=X;return i.index++,r}function ga(e,i){return typeof i=="function"?i(e):i}function dc(e){var i=vn();return kf(i,Je,e)}function kf(e,i,r){var l=e.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var f=e.baseQueue,d=l.pending;if(d!==null){if(f!==null){var y=f.next;f.next=d.next,d.next=y}i.baseQueue=f=d,l.pending=null}if(d=e.baseState,f===null)e.memoizedState=d;else{i=f.next;var C=y=null,H=null,nt=i,gt=!1;do{var xt=nt.lane&-536870913;if(xt!==nt.lane?(De&xt)===xt:(ma&xt)===xt){var lt=nt.revertLane;if(lt===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:nt.action,hasEagerState:nt.hasEagerState,eagerState:nt.eagerState,next:null}),xt===Er&&(gt=!0);else if((ma&lt)===lt){nt=nt.next,lt===Er&&(gt=!0);continue}else xt={lane:0,revertLane:nt.revertLane,gesture:null,action:nt.action,hasEagerState:nt.hasEagerState,eagerState:nt.eagerState,next:null},H===null?(C=H=xt,y=d):H=H.next=xt,Se.lanes|=lt,ts|=lt;xt=nt.action,Ws&&r(d,xt),d=nt.hasEagerState?nt.eagerState:r(d,xt)}else lt={lane:xt,revertLane:nt.revertLane,gesture:nt.gesture,action:nt.action,hasEagerState:nt.hasEagerState,eagerState:nt.eagerState,next:null},H===null?(C=H=lt,y=d):H=H.next=lt,Se.lanes|=xt,ts|=xt;nt=nt.next}while(nt!==null&&nt!==i);if(H===null?y=d:H.next=C,!ui(d,e.memoizedState)&&(Mn=!0,gt&&(r=Tr,r!==null)))throw r;e.memoizedState=d,e.baseState=y,e.baseQueue=H,l.lastRenderedState=d}return f===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Xf(e){var i=vn(),r=i.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var l=r.dispatch,f=r.pending,d=i.memoizedState;if(f!==null){r.pending=null;var y=f=f.next;do d=e(d,y.action),y=y.next;while(y!==f);ui(d,i.memoizedState)||(Mn=!0),i.memoizedState=d,i.baseQueue===null&&(i.baseState=d),r.lastRenderedState=d}return[d,l]}function Sg(e,i,r){var l=Se,f=vn(),d=Le;if(d){if(r===void 0)throw Error(a(407));r=r()}else r=i();var y=!ui((Je||f).memoizedState,r);if(y&&(f.memoizedState=r,Mn=!0),f=f.queue,Yf(Eg.bind(null,l,f,e),[e]),f.getSnapshot!==i||y||Sn!==null&&Sn.memoizedState.tag&1){if(l.flags|=2048,Nr(9,{destroy:void 0},bg.bind(null,l,f,r,i),null),tn===null)throw Error(a(349));d||(ma&127)!==0||Mg(l,i,r)}return r}function Mg(e,i,r){e.flags|=16384,e={getSnapshot:i,value:r},i=Se.updateQueue,i===null?(i=fc(),Se.updateQueue=i,i.stores=[e]):(r=i.stores,r===null?i.stores=[e]:r.push(e))}function bg(e,i,r,l){i.value=r,i.getSnapshot=l,Tg(i)&&Ag(e)}function Eg(e,i,r){return r(function(){Tg(i)&&Ag(e)})}function Tg(e){var i=e.getSnapshot;e=e.value;try{var r=i();return!ui(e,r)}catch{return!0}}function Ag(e){var i=zs(e,2);i!==null&&ni(i,e,2)}function Wf(e){var i=Wn();if(typeof e=="function"){var r=e;if(e=r(),Ws){Nt(!0);try{r()}finally{Nt(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:e},i}function wg(e,i,r,l){return e.baseState=r,kf(e,Je,typeof l=="function"?l:ga)}function JS(e,i,r,l,f){if(gc(e))throw Error(a(485));if(e=i.action,e!==null){var d={payload:f,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){d.listeners.push(y)}};z.T!==null?r(!0):d.isTransition=!1,l(d),r=i.pending,r===null?(d.next=i.pending=d,Rg(i,d)):(d.next=r.next,i.pending=r.next=d)}}function Rg(e,i){var r=i.action,l=i.payload,f=e.state;if(i.isTransition){var d=z.T,y={};z.T=y;try{var C=r(f,l),H=z.S;H!==null&&H(y,C),Cg(e,i,C)}catch(nt){qf(e,i,nt)}finally{d!==null&&y.types!==null&&(d.types=y.types),z.T=d}}else try{d=r(f,l),Cg(e,i,d)}catch(nt){qf(e,i,nt)}}function Cg(e,i,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(l){Dg(e,i,l)},function(l){return qf(e,i,l)}):Dg(e,i,r)}function Dg(e,i,r){i.status="fulfilled",i.value=r,Ng(i),e.state=r,i=e.pending,i!==null&&(r=i.next,r===i?e.pending=null:(r=r.next,i.next=r,Rg(e,r)))}function qf(e,i,r){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=r,Ng(i),i=i.next;while(i!==l)}e.action=null}function Ng(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function Ug(e,i){return i}function Lg(e,i){if(Le){var r=tn.formState;if(r!==null){t:{var l=Se;if(Le){if(nn){e:{for(var f=nn,d=Ei;f.nodeType!==8;){if(!d){f=null;break e}if(f=Ai(f.nextSibling),f===null){f=null;break e}}d=f.data,f=d==="F!"||d==="F"?f:null}if(f){nn=Ai(f.nextSibling),l=f.data==="F!";break t}}Wa(l)}l=!1}l&&(i=r[0])}}return r=Wn(),r.memoizedState=r.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ug,lastRenderedState:i},r.queue=l,r=Qg.bind(null,Se,l),l.dispatch=r,l=Wf(!1),d=Qf.bind(null,Se,!1,l.queue),l=Wn(),f={state:i,dispatch:null,action:e,pending:null},l.queue=f,r=JS.bind(null,Se,f,d,r),f.dispatch=r,l.memoizedState=e,[i,r,!1]}function Og(e){var i=vn();return Pg(i,Je,e)}function Pg(e,i,r){if(i=kf(e,i,Ug)[0],e=dc(ga)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=ko(i)}catch(y){throw y===Ar?ic:y}else l=i;i=vn();var f=i.queue,d=f.dispatch;return r!==i.memoizedState&&(Se.flags|=2048,Nr(9,{destroy:void 0},jS.bind(null,f,r),null)),[l,d,e]}function jS(e,i){e.action=i}function zg(e){var i=vn(),r=Je;if(r!==null)return Pg(i,r,e);vn(),i=i.memoizedState,r=vn();var l=r.queue.dispatch;return r.memoizedState=e,[i,l,!1]}function Nr(e,i,r,l){return e={tag:e,create:r,deps:l,inst:i,next:null},i=Se.updateQueue,i===null&&(i=fc(),Se.updateQueue=i),r=i.lastEffect,r===null?i.lastEffect=e.next=e:(l=r.next,r.next=e,e.next=l,i.lastEffect=e),e}function Ig(){return vn().memoizedState}function pc(e,i,r,l){var f=Wn();Se.flags|=e,f.memoizedState=Nr(1|i,{destroy:void 0},r,l===void 0?null:l)}function mc(e,i,r,l){var f=vn();l=l===void 0?null:l;var d=f.memoizedState.inst;Je!==null&&l!==null&&If(l,Je.memoizedState.deps)?f.memoizedState=Nr(i,d,r,l):(Se.flags|=e,f.memoizedState=Nr(1|i,d,r,l))}function Bg(e,i){pc(8390656,8,e,i)}function Yf(e,i){mc(2048,8,e,i)}function QS(e){Se.flags|=4;var i=Se.updateQueue;if(i===null)i=fc(),Se.updateQueue=i,i.events=[e];else{var r=i.events;r===null?i.events=[e]:r.push(e)}}function Fg(e){var i=vn().memoizedState;return QS({ref:i,nextImpl:e}),function(){if((Fe&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function Hg(e,i){return mc(4,2,e,i)}function Gg(e,i){return mc(4,4,e,i)}function Vg(e,i){if(typeof i=="function"){e=e();var r=i(e);return function(){typeof r=="function"?r():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function kg(e,i,r){r=r!=null?r.concat([e]):null,mc(4,4,Vg.bind(null,i,e),r)}function Zf(){}function Xg(e,i){var r=vn();i=i===void 0?null:i;var l=r.memoizedState;return i!==null&&If(i,l[1])?l[0]:(r.memoizedState=[e,i],e)}function Wg(e,i){var r=vn();i=i===void 0?null:i;var l=r.memoizedState;if(i!==null&&If(i,l[1]))return l[0];if(l=e(),Ws){Nt(!0);try{e()}finally{Nt(!1)}}return r.memoizedState=[l,i],l}function Kf(e,i,r){return r===void 0||(ma&1073741824)!==0&&(De&261930)===0?e.memoizedState=i:(e.memoizedState=r,e=q0(),Se.lanes|=e,ts|=e,r)}function qg(e,i,r,l){return ui(r,i)?r:Rr.current!==null?(e=Kf(e,r,l),ui(e,i)||(Mn=!0),e):(ma&42)===0||(ma&1073741824)!==0&&(De&261930)===0?(Mn=!0,e.memoizedState=r):(e=q0(),Se.lanes|=e,ts|=e,i)}function Yg(e,i,r,l,f){var d=F.p;F.p=d!==0&&8>d?d:8;var y=z.T,C={};z.T=C,Qf(e,!1,i,r);try{var H=f(),nt=z.S;if(nt!==null&&nt(C,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var gt=YS(H,l);Xo(e,i,gt,gi(e))}else Xo(e,i,l,gi(e))}catch(xt){Xo(e,i,{then:function(){},status:"rejected",reason:xt},gi())}finally{F.p=d,y!==null&&C.types!==null&&(y.types=C.types),z.T=y}}function $S(){}function Jf(e,i,r,l){if(e.tag!==5)throw Error(a(476));var f=Zg(e).queue;Yg(e,f,i,Y,r===null?$S:function(){return Kg(e),r(l)})}function Zg(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:Y,baseState:Y,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:Y},next:null};var r={};return i.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:r},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function Kg(e){var i=Zg(e);i.next===null&&(i=e.alternate.memoizedState),Xo(e,i.next.queue,{},gi())}function jf(){return Pn(ol)}function Jg(){return vn().memoizedState}function jg(){return vn().memoizedState}function tM(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var r=gi();e=Za(r);var l=Ka(i,e,r);l!==null&&(ni(l,i,r),Fo(l,i,r)),i={cache:Af()},e.payload=i;return}i=i.return}}function eM(e,i,r){var l=gi();r={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},gc(e)?$g(i,r):(r=mf(e,i,r,l),r!==null&&(ni(r,e,l),t0(r,i,l)))}function Qg(e,i,r){var l=gi();Xo(e,i,r,l)}function Xo(e,i,r,l){var f={lane:l,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(gc(e))$g(i,f);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=i.lastRenderedReducer,d!==null))try{var y=i.lastRenderedState,C=d(y,r);if(f.hasEagerState=!0,f.eagerState=C,ui(C,y))return Jl(e,i,f,0),tn===null&&Kl(),!1}catch{}if(r=mf(e,i,f,l),r!==null)return ni(r,e,l),t0(r,i,l),!0}return!1}function Qf(e,i,r,l){if(l={lane:2,revertLane:Dh(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},gc(e)){if(i)throw Error(a(479))}else i=mf(e,r,l,2),i!==null&&ni(i,e,2)}function gc(e){var i=e.alternate;return e===Se||i!==null&&i===Se}function $g(e,i){Cr=cc=!0;var r=e.pending;r===null?i.next=i:(i.next=r.next,r.next=i),e.pending=i}function t0(e,i,r){if((r&4194048)!==0){var l=i.lanes;l&=e.pendingLanes,r|=l,i.lanes=r,ri(e,r)}}var Wo={readContext:Pn,use:hc,useCallback:pn,useContext:pn,useEffect:pn,useImperativeHandle:pn,useLayoutEffect:pn,useInsertionEffect:pn,useMemo:pn,useReducer:pn,useRef:pn,useState:pn,useDebugValue:pn,useDeferredValue:pn,useTransition:pn,useSyncExternalStore:pn,useId:pn,useHostTransitionStatus:pn,useFormState:pn,useActionState:pn,useOptimistic:pn,useMemoCache:pn,useCacheRefresh:pn};Wo.useEffectEvent=pn;var e0={readContext:Pn,use:hc,useCallback:function(e,i){return Wn().memoizedState=[e,i===void 0?null:i],e},useContext:Pn,useEffect:Bg,useImperativeHandle:function(e,i,r){r=r!=null?r.concat([e]):null,pc(4194308,4,Vg.bind(null,i,e),r)},useLayoutEffect:function(e,i){return pc(4194308,4,e,i)},useInsertionEffect:function(e,i){pc(4,2,e,i)},useMemo:function(e,i){var r=Wn();i=i===void 0?null:i;var l=e();if(Ws){Nt(!0);try{e()}finally{Nt(!1)}}return r.memoizedState=[l,i],l},useReducer:function(e,i,r){var l=Wn();if(r!==void 0){var f=r(i);if(Ws){Nt(!0);try{r(i)}finally{Nt(!1)}}}else f=i;return l.memoizedState=l.baseState=f,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:f},l.queue=e,e=e.dispatch=eM.bind(null,Se,e),[l.memoizedState,e]},useRef:function(e){var i=Wn();return e={current:e},i.memoizedState=e},useState:function(e){e=Wf(e);var i=e.queue,r=Qg.bind(null,Se,i);return i.dispatch=r,[e.memoizedState,r]},useDebugValue:Zf,useDeferredValue:function(e,i){var r=Wn();return Kf(r,e,i)},useTransition:function(){var e=Wf(!1);return e=Yg.bind(null,Se,e.queue,!0,!1),Wn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,r){var l=Se,f=Wn();if(Le){if(r===void 0)throw Error(a(407));r=r()}else{if(r=i(),tn===null)throw Error(a(349));(De&127)!==0||Mg(l,i,r)}f.memoizedState=r;var d={value:r,getSnapshot:i};return f.queue=d,Bg(Eg.bind(null,l,d,e),[e]),l.flags|=2048,Nr(9,{destroy:void 0},bg.bind(null,l,d,r,i),null),r},useId:function(){var e=Wn(),i=tn.identifierPrefix;if(Le){var r=Wi,l=Xi;r=(l&~(1<<32-Wt(l)-1)).toString(32)+r,i="_"+i+"R_"+r,r=uc++,0<r&&(i+="H"+r.toString(32)),i+="_"}else r=ZS++,i="_"+i+"r_"+r.toString(32)+"_";return e.memoizedState=i},useHostTransitionStatus:jf,useFormState:Lg,useActionState:Lg,useOptimistic:function(e){var i=Wn();i.memoizedState=i.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=r,i=Qf.bind(null,Se,!0,r),r.dispatch=i,[e,i]},useMemoCache:Vf,useCacheRefresh:function(){return Wn().memoizedState=tM.bind(null,Se)},useEffectEvent:function(e){var i=Wn(),r={impl:e};return i.memoizedState=r,function(){if((Fe&2)!==0)throw Error(a(440));return r.impl.apply(void 0,arguments)}}},$f={readContext:Pn,use:hc,useCallback:Xg,useContext:Pn,useEffect:Yf,useImperativeHandle:kg,useInsertionEffect:Hg,useLayoutEffect:Gg,useMemo:Wg,useReducer:dc,useRef:Ig,useState:function(){return dc(ga)},useDebugValue:Zf,useDeferredValue:function(e,i){var r=vn();return qg(r,Je.memoizedState,e,i)},useTransition:function(){var e=dc(ga)[0],i=vn().memoizedState;return[typeof e=="boolean"?e:ko(e),i]},useSyncExternalStore:Sg,useId:Jg,useHostTransitionStatus:jf,useFormState:Og,useActionState:Og,useOptimistic:function(e,i){var r=vn();return wg(r,Je,e,i)},useMemoCache:Vf,useCacheRefresh:jg};$f.useEffectEvent=Fg;var n0={readContext:Pn,use:hc,useCallback:Xg,useContext:Pn,useEffect:Yf,useImperativeHandle:kg,useInsertionEffect:Hg,useLayoutEffect:Gg,useMemo:Wg,useReducer:Xf,useRef:Ig,useState:function(){return Xf(ga)},useDebugValue:Zf,useDeferredValue:function(e,i){var r=vn();return Je===null?Kf(r,e,i):qg(r,Je.memoizedState,e,i)},useTransition:function(){var e=Xf(ga)[0],i=vn().memoizedState;return[typeof e=="boolean"?e:ko(e),i]},useSyncExternalStore:Sg,useId:Jg,useHostTransitionStatus:jf,useFormState:zg,useActionState:zg,useOptimistic:function(e,i){var r=vn();return Je!==null?wg(r,Je,e,i):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:Vf,useCacheRefresh:jg};n0.useEffectEvent=Fg;function th(e,i,r,l){i=e.memoizedState,r=r(l,i),r=r==null?i:_({},i,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var eh={enqueueSetState:function(e,i,r){e=e._reactInternals;var l=gi(),f=Za(l);f.payload=i,r!=null&&(f.callback=r),i=Ka(e,f,l),i!==null&&(ni(i,e,l),Fo(i,e,l))},enqueueReplaceState:function(e,i,r){e=e._reactInternals;var l=gi(),f=Za(l);f.tag=1,f.payload=i,r!=null&&(f.callback=r),i=Ka(e,f,l),i!==null&&(ni(i,e,l),Fo(i,e,l))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var r=gi(),l=Za(r);l.tag=2,i!=null&&(l.callback=i),i=Ka(e,l,r),i!==null&&(ni(i,e,r),Fo(i,e,r))}};function i0(e,i,r,l,f,d,y){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,d,y):i.prototype&&i.prototype.isPureReactComponent?!No(r,l)||!No(f,d):!0}function a0(e,i,r,l){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,l),i.state!==e&&eh.enqueueReplaceState(i,i.state,null)}function qs(e,i){var r=i;if("ref"in i){r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}if(e=e.defaultProps){r===i&&(r=_({},r));for(var f in e)r[f]===void 0&&(r[f]=e[f])}return r}function s0(e){Zl(e)}function r0(e){console.error(e)}function o0(e){Zl(e)}function vc(e,i){try{var r=e.onUncaughtError;r(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function l0(e,i,r){try{var l=e.onCaughtError;l(r.value,{componentStack:r.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function nh(e,i,r){return r=Za(r),r.tag=3,r.payload={element:null},r.callback=function(){vc(e,i)},r}function c0(e){return e=Za(e),e.tag=3,e}function u0(e,i,r,l){var f=r.type.getDerivedStateFromError;if(typeof f=="function"){var d=l.value;e.payload=function(){return f(d)},e.callback=function(){l0(i,r,l)}}var y=r.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(e.callback=function(){l0(i,r,l),typeof f!="function"&&(es===null?es=new Set([this]):es.add(this));var C=l.stack;this.componentDidCatch(l.value,{componentStack:C!==null?C:""})})}function nM(e,i,r,l,f){if(r.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=r.alternate,i!==null&&br(i,r,f,!0),r=hi.current,r!==null){switch(r.tag){case 31:case 13:return Ti===null?Cc():r.alternate===null&&mn===0&&(mn=3),r.flags&=-257,r.flags|=65536,r.lanes=f,l===ac?r.flags|=16384:(i=r.updateQueue,i===null?r.updateQueue=new Set([l]):i.add(l),wh(e,l,f)),!1;case 22:return r.flags|=65536,l===ac?r.flags|=16384:(i=r.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},r.updateQueue=i):(r=i.retryQueue,r===null?i.retryQueue=new Set([l]):r.add(l)),wh(e,l,f)),!1}throw Error(a(435,r.tag))}return wh(e,l,f),Cc(),!1}if(Le)return i=hi.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,l!==Sf&&(e=Error(a(422),{cause:l}),Oo(Si(e,r)))):(l!==Sf&&(i=Error(a(423),{cause:l}),Oo(Si(i,r))),e=e.current.alternate,e.flags|=65536,f&=-f,e.lanes|=f,l=Si(l,r),f=nh(e.stateNode,l,f),Uf(e,f),mn!==4&&(mn=2)),!1;var d=Error(a(520),{cause:l});if(d=Si(d,r),$o===null?$o=[d]:$o.push(d),mn!==4&&(mn=2),i===null)return!0;l=Si(l,r),r=i;do{switch(r.tag){case 3:return r.flags|=65536,e=f&-f,r.lanes|=e,e=nh(r.stateNode,l,e),Uf(r,e),!1;case 1:if(i=r.type,d=r.stateNode,(r.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(es===null||!es.has(d))))return r.flags|=65536,f&=-f,r.lanes|=f,f=c0(f),u0(f,e,r,l),Uf(r,f),!1}r=r.return}while(r!==null);return!1}var ih=Error(a(461)),Mn=!1;function zn(e,i,r,l){i.child=e===null?pg(i,null,r,l):Xs(i,e.child,r,l)}function f0(e,i,r,l,f){r=r.render;var d=i.ref;if("ref"in l){var y={};for(var C in l)C!=="ref"&&(y[C]=l[C])}else y=l;return Hs(i),l=Bf(e,i,r,y,d,f),C=Ff(),e!==null&&!Mn?(Hf(e,i,f),va(e,i,f)):(Le&&C&&xf(i),i.flags|=1,zn(e,i,l,f),i.child)}function h0(e,i,r,l,f){if(e===null){var d=r.type;return typeof d=="function"&&!gf(d)&&d.defaultProps===void 0&&r.compare===null?(i.tag=15,i.type=d,d0(e,i,d,l,f)):(e=Ql(r.type,null,l,i,i.mode,f),e.ref=i.ref,e.return=i,i.child=e)}if(d=e.child,!fh(e,f)){var y=d.memoizedProps;if(r=r.compare,r=r!==null?r:No,r(y,l)&&e.ref===i.ref)return va(e,i,f)}return i.flags|=1,e=fa(d,l),e.ref=i.ref,e.return=i,i.child=e}function d0(e,i,r,l,f){if(e!==null){var d=e.memoizedProps;if(No(d,l)&&e.ref===i.ref)if(Mn=!1,i.pendingProps=l=d,fh(e,f))(e.flags&131072)!==0&&(Mn=!0);else return i.lanes=e.lanes,va(e,i,f)}return ah(e,i,r,l,f)}function p0(e,i,r,l){var f=l.children,d=e!==null?e.memoizedState:null;if(e===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(d=d!==null?d.baseLanes|r:r,e!==null){for(l=i.child=e.child,f=0;l!==null;)f=f|l.lanes|l.childLanes,l=l.sibling;l=f&~d}else l=0,i.child=null;return m0(e,i,d,r,l)}if((r&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&nc(i,d!==null?d.cachePool:null),d!==null?vg(i,d):Of(),_g(i);else return l=i.lanes=536870912,m0(e,i,d!==null?d.baseLanes|r:r,r,l)}else d!==null?(nc(i,d.cachePool),vg(i,d),ja(),i.memoizedState=null):(e!==null&&nc(i,null),Of(),ja());return zn(e,i,f,r),i.child}function qo(e,i){return e!==null&&e.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function m0(e,i,r,l,f){var d=Rf();return d=d===null?null:{parent:yn._currentValue,pool:d},i.memoizedState={baseLanes:r,cachePool:d},e!==null&&nc(i,null),Of(),_g(i),e!==null&&br(e,i,l,!0),i.childLanes=f,null}function _c(e,i){return i=yc({mode:i.mode,children:i.children},e.mode),i.ref=e.ref,e.child=i,i.return=e,i}function g0(e,i,r){return Xs(i,e.child,null,r),e=_c(i,i.pendingProps),e.flags|=2,di(i),i.memoizedState=null,e}function iM(e,i,r){var l=i.pendingProps,f=(i.flags&128)!==0;if(i.flags&=-129,e===null){if(Le){if(l.mode==="hidden")return e=_c(i,l),i.lanes=536870912,qo(null,e);if(zf(i),(e=nn)?(e=Rv(e,Ei),e=e!==null&&e.data==="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:ka!==null?{id:Xi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},r=$m(e),r.return=i,i.child=r,On=i,nn=null)):e=null,e===null)throw Wa(i);return i.lanes=536870912,null}return _c(i,l)}var d=e.memoizedState;if(d!==null){var y=d.dehydrated;if(zf(i),f)if(i.flags&256)i.flags&=-257,i=g0(e,i,r);else if(i.memoizedState!==null)i.child=e.child,i.flags|=128,i=null;else throw Error(a(558));else if(Mn||br(e,i,r,!1),f=(r&e.childLanes)!==0,Mn||f){if(l=tn,l!==null&&(y=oi(l,r),y!==0&&y!==d.retryLane))throw d.retryLane=y,zs(e,y),ni(l,e,y),ih;Cc(),i=g0(e,i,r)}else e=d.treeContext,nn=Ai(y.nextSibling),On=i,Le=!0,Xa=null,Ei=!1,e!==null&&ng(i,e),i=_c(i,l),i.flags|=4096;return i}return e=fa(e.child,{mode:l.mode,children:l.children}),e.ref=i.ref,i.child=e,e.return=i,e}function xc(e,i){var r=i.ref;if(r===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(e===null||e.ref!==r)&&(i.flags|=4194816)}}function ah(e,i,r,l,f){return Hs(i),r=Bf(e,i,r,l,void 0,f),l=Ff(),e!==null&&!Mn?(Hf(e,i,f),va(e,i,f)):(Le&&l&&xf(i),i.flags|=1,zn(e,i,r,f),i.child)}function v0(e,i,r,l,f,d){return Hs(i),i.updateQueue=null,r=yg(i,l,r,f),xg(e),l=Ff(),e!==null&&!Mn?(Hf(e,i,d),va(e,i,d)):(Le&&l&&xf(i),i.flags|=1,zn(e,i,r,d),i.child)}function _0(e,i,r,l,f){if(Hs(i),i.stateNode===null){var d=xr,y=r.contextType;typeof y=="object"&&y!==null&&(d=Pn(y)),d=new r(l,d),i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=eh,i.stateNode=d,d._reactInternals=i,d=i.stateNode,d.props=l,d.state=i.memoizedState,d.refs={},Df(i),y=r.contextType,d.context=typeof y=="object"&&y!==null?Pn(y):xr,d.state=i.memoizedState,y=r.getDerivedStateFromProps,typeof y=="function"&&(th(i,r,y,l),d.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(y=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),y!==d.state&&eh.enqueueReplaceState(d,d.state,null),Go(i,l,d,f),Ho(),d.state=i.memoizedState),typeof d.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(e===null){d=i.stateNode;var C=i.memoizedProps,H=qs(r,C);d.props=H;var nt=d.context,gt=r.contextType;y=xr,typeof gt=="object"&&gt!==null&&(y=Pn(gt));var xt=r.getDerivedStateFromProps;gt=typeof xt=="function"||typeof d.getSnapshotBeforeUpdate=="function",C=i.pendingProps!==C,gt||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(C||nt!==y)&&a0(i,d,l,y),Ya=!1;var lt=i.memoizedState;d.state=lt,Go(i,l,d,f),Ho(),nt=i.memoizedState,C||lt!==nt||Ya?(typeof xt=="function"&&(th(i,r,xt,l),nt=i.memoizedState),(H=Ya||i0(i,r,H,l,lt,nt,y))?(gt||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(i.flags|=4194308)):(typeof d.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=nt),d.props=l,d.state=nt,d.context=y,l=H):(typeof d.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{d=i.stateNode,Nf(e,i),y=i.memoizedProps,gt=qs(r,y),d.props=gt,xt=i.pendingProps,lt=d.context,nt=r.contextType,H=xr,typeof nt=="object"&&nt!==null&&(H=Pn(nt)),C=r.getDerivedStateFromProps,(nt=typeof C=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(y!==xt||lt!==H)&&a0(i,d,l,H),Ya=!1,lt=i.memoizedState,d.state=lt,Go(i,l,d,f),Ho();var ct=i.memoizedState;y!==xt||lt!==ct||Ya||e!==null&&e.dependencies!==null&&tc(e.dependencies)?(typeof C=="function"&&(th(i,r,C,l),ct=i.memoizedState),(gt=Ya||i0(i,r,gt,l,lt,ct,H)||e!==null&&e.dependencies!==null&&tc(e.dependencies))?(nt||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(l,ct,H),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(l,ct,H)),typeof d.componentDidUpdate=="function"&&(i.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof d.componentDidUpdate!="function"||y===e.memoizedProps&&lt===e.memoizedState||(i.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&lt===e.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ct),d.props=l,d.state=ct,d.context=H,l=gt):(typeof d.componentDidUpdate!="function"||y===e.memoizedProps&&lt===e.memoizedState||(i.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&lt===e.memoizedState||(i.flags|=1024),l=!1)}return d=l,xc(e,i),l=(i.flags&128)!==0,d||l?(d=i.stateNode,r=l&&typeof r.getDerivedStateFromError!="function"?null:d.render(),i.flags|=1,e!==null&&l?(i.child=Xs(i,e.child,null,f),i.child=Xs(i,null,r,f)):zn(e,i,r,f),i.memoizedState=d.state,e=i.child):e=va(e,i,f),e}function x0(e,i,r,l){return Bs(),i.flags|=256,zn(e,i,r,l),i.child}var sh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function rh(e){return{baseLanes:e,cachePool:lg()}}function oh(e,i,r){return e=e!==null?e.childLanes&~r:0,i&&(e|=mi),e}function y0(e,i,r){var l=i.pendingProps,f=!1,d=(i.flags&128)!==0,y;if((y=d)||(y=e!==null&&e.memoizedState===null?!1:(gn.current&2)!==0),y&&(f=!0,i.flags&=-129),y=(i.flags&32)!==0,i.flags&=-33,e===null){if(Le){if(f?Ja(i):ja(),(e=nn)?(e=Rv(e,Ei),e=e!==null&&e.data!=="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:ka!==null?{id:Xi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},r=$m(e),r.return=i,i.child=r,On=i,nn=null)):e=null,e===null)throw Wa(i);return kh(e)?i.lanes=32:i.lanes=536870912,null}var C=l.children;return l=l.fallback,f?(ja(),f=i.mode,C=yc({mode:"hidden",children:C},f),l=Is(l,f,r,null),C.return=i,l.return=i,C.sibling=l,i.child=C,l=i.child,l.memoizedState=rh(r),l.childLanes=oh(e,y,r),i.memoizedState=sh,qo(null,l)):(Ja(i),lh(i,C))}var H=e.memoizedState;if(H!==null&&(C=H.dehydrated,C!==null)){if(d)i.flags&256?(Ja(i),i.flags&=-257,i=ch(e,i,r)):i.memoizedState!==null?(ja(),i.child=e.child,i.flags|=128,i=null):(ja(),C=l.fallback,f=i.mode,l=yc({mode:"visible",children:l.children},f),C=Is(C,f,r,null),C.flags|=2,l.return=i,C.return=i,l.sibling=C,i.child=l,Xs(i,e.child,null,r),l=i.child,l.memoizedState=rh(r),l.childLanes=oh(e,y,r),i.memoizedState=sh,i=qo(null,l));else if(Ja(i),kh(C)){if(y=C.nextSibling&&C.nextSibling.dataset,y)var nt=y.dgst;y=nt,l=Error(a(419)),l.stack="",l.digest=y,Oo({value:l,source:null,stack:null}),i=ch(e,i,r)}else if(Mn||br(e,i,r,!1),y=(r&e.childLanes)!==0,Mn||y){if(y=tn,y!==null&&(l=oi(y,r),l!==0&&l!==H.retryLane))throw H.retryLane=l,zs(e,l),ni(y,e,l),ih;Vh(C)||Cc(),i=ch(e,i,r)}else Vh(C)?(i.flags|=192,i.child=e.child,i=null):(e=H.treeContext,nn=Ai(C.nextSibling),On=i,Le=!0,Xa=null,Ei=!1,e!==null&&ng(i,e),i=lh(i,l.children),i.flags|=4096);return i}return f?(ja(),C=l.fallback,f=i.mode,H=e.child,nt=H.sibling,l=fa(H,{mode:"hidden",children:l.children}),l.subtreeFlags=H.subtreeFlags&65011712,nt!==null?C=fa(nt,C):(C=Is(C,f,r,null),C.flags|=2),C.return=i,l.return=i,l.sibling=C,i.child=l,qo(null,l),l=i.child,C=e.child.memoizedState,C===null?C=rh(r):(f=C.cachePool,f!==null?(H=yn._currentValue,f=f.parent!==H?{parent:H,pool:H}:f):f=lg(),C={baseLanes:C.baseLanes|r,cachePool:f}),l.memoizedState=C,l.childLanes=oh(e,y,r),i.memoizedState=sh,qo(e.child,l)):(Ja(i),r=e.child,e=r.sibling,r=fa(r,{mode:"visible",children:l.children}),r.return=i,r.sibling=null,e!==null&&(y=i.deletions,y===null?(i.deletions=[e],i.flags|=16):y.push(e)),i.child=r,i.memoizedState=null,r)}function lh(e,i){return i=yc({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function yc(e,i){return e=fi(22,e,null,i),e.lanes=0,e}function ch(e,i,r){return Xs(i,e.child,null,r),e=lh(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function S0(e,i,r){e.lanes|=i;var l=e.alternate;l!==null&&(l.lanes|=i),Ef(e.return,i,r)}function uh(e,i,r,l,f,d){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:r,tailMode:f,treeForkCount:d}:(y.isBackwards=i,y.rendering=null,y.renderingStartTime=0,y.last=l,y.tail=r,y.tailMode=f,y.treeForkCount=d)}function M0(e,i,r){var l=i.pendingProps,f=l.revealOrder,d=l.tail;l=l.children;var y=gn.current,C=(y&2)!==0;if(C?(y=y&1|2,i.flags|=128):y&=1,yt(gn,y),zn(e,i,l,r),l=Le?Lo:0,!C&&e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&S0(e,r,i);else if(e.tag===19)S0(e,r,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(f){case"forwards":for(r=i.child,f=null;r!==null;)e=r.alternate,e!==null&&lc(e)===null&&(f=r),r=r.sibling;r=f,r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null),uh(i,!1,f,r,d,l);break;case"backwards":case"unstable_legacy-backwards":for(r=null,f=i.child,i.child=null;f!==null;){if(e=f.alternate,e!==null&&lc(e)===null){i.child=f;break}e=f.sibling,f.sibling=r,r=f,f=e}uh(i,!0,r,null,d,l);break;case"together":uh(i,!1,null,null,void 0,l);break;default:i.memoizedState=null}return i.child}function va(e,i,r){if(e!==null&&(i.dependencies=e.dependencies),ts|=i.lanes,(r&i.childLanes)===0)if(e!==null){if(br(e,i,r,!1),(r&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(a(153));if(i.child!==null){for(e=i.child,r=fa(e,e.pendingProps),i.child=r,r.return=i;e.sibling!==null;)e=e.sibling,r=r.sibling=fa(e,e.pendingProps),r.return=i;r.sibling=null}return i.child}function fh(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&tc(e)))}function aM(e,i,r){switch(i.tag){case 3:Et(i,i.stateNode.containerInfo),qa(i,yn,e.memoizedState.cache),Bs();break;case 27:case 5:ce(i);break;case 4:Et(i,i.stateNode.containerInfo);break;case 10:qa(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,zf(i),null;break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(Ja(i),i.flags|=128,null):(r&i.child.childLanes)!==0?y0(e,i,r):(Ja(i),e=va(e,i,r),e!==null?e.sibling:null);Ja(i);break;case 19:var f=(e.flags&128)!==0;if(l=(r&i.childLanes)!==0,l||(br(e,i,r,!1),l=(r&i.childLanes)!==0),f){if(l)return M0(e,i,r);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),yt(gn,gn.current),l)break;return null;case 22:return i.lanes=0,p0(e,i,r,i.pendingProps);case 24:qa(i,yn,e.memoizedState.cache)}return va(e,i,r)}function b0(e,i,r){if(e!==null)if(e.memoizedProps!==i.pendingProps)Mn=!0;else{if(!fh(e,r)&&(i.flags&128)===0)return Mn=!1,aM(e,i,r);Mn=(e.flags&131072)!==0}else Mn=!1,Le&&(i.flags&1048576)!==0&&eg(i,Lo,i.index);switch(i.lanes=0,i.tag){case 16:t:{var l=i.pendingProps;if(e=Vs(i.elementType),i.type=e,typeof e=="function")gf(e)?(l=qs(e,l),i.tag=1,i=_0(null,i,e,l,r)):(i.tag=0,i=ah(null,i,e,l,r));else{if(e!=null){var f=e.$$typeof;if(f===A){i.tag=11,i=f0(null,i,e,l,r);break t}else if(f===P){i.tag=14,i=h0(null,i,e,l,r);break t}}throw i=dt(e)||e,Error(a(306,i,""))}}return i;case 0:return ah(e,i,i.type,i.pendingProps,r);case 1:return l=i.type,f=qs(l,i.pendingProps),_0(e,i,l,f,r);case 3:t:{if(Et(i,i.stateNode.containerInfo),e===null)throw Error(a(387));l=i.pendingProps;var d=i.memoizedState;f=d.element,Nf(e,i),Go(i,l,null,r);var y=i.memoizedState;if(l=y.cache,qa(i,yn,l),l!==d.cache&&Tf(i,[yn],r,!0),Ho(),l=y.element,d.isDehydrated)if(d={element:l,isDehydrated:!1,cache:y.cache},i.updateQueue.baseState=d,i.memoizedState=d,i.flags&256){i=x0(e,i,l,r);break t}else if(l!==f){f=Si(Error(a(424)),i),Oo(f),i=x0(e,i,l,r);break t}else for(e=i.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,nn=Ai(e.firstChild),On=i,Le=!0,Xa=null,Ei=!0,r=pg(i,null,l,r),i.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(Bs(),l===f){i=va(e,i,r);break t}zn(e,i,l,r)}i=i.child}return i;case 26:return xc(e,i),e===null?(r=Ov(i.type,null,i.pendingProps,null))?i.memoizedState=r:Le||(r=i.type,e=i.pendingProps,l=zc(st.current).createElement(r),l[_n]=i,l[Ln]=e,In(l,r,e),xn(l),i.stateNode=l):i.memoizedState=Ov(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return ce(i),e===null&&Le&&(l=i.stateNode=Nv(i.type,i.pendingProps,st.current),On=i,Ei=!0,f=nn,ss(i.type)?(Xh=f,nn=Ai(l.firstChild)):nn=f),zn(e,i,i.pendingProps.children,r),xc(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&Le&&((f=l=nn)&&(l=OM(l,i.type,i.pendingProps,Ei),l!==null?(i.stateNode=l,On=i,nn=Ai(l.firstChild),Ei=!1,f=!0):f=!1),f||Wa(i)),ce(i),f=i.type,d=i.pendingProps,y=e!==null?e.memoizedProps:null,l=d.children,Fh(f,d)?l=null:y!==null&&Fh(f,y)&&(i.flags|=32),i.memoizedState!==null&&(f=Bf(e,i,KS,null,null,r),ol._currentValue=f),xc(e,i),zn(e,i,l,r),i.child;case 6:return e===null&&Le&&((e=r=nn)&&(r=PM(r,i.pendingProps,Ei),r!==null?(i.stateNode=r,On=i,nn=null,e=!0):e=!1),e||Wa(i)),null;case 13:return y0(e,i,r);case 4:return Et(i,i.stateNode.containerInfo),l=i.pendingProps,e===null?i.child=Xs(i,null,l,r):zn(e,i,l,r),i.child;case 11:return f0(e,i,i.type,i.pendingProps,r);case 7:return zn(e,i,i.pendingProps,r),i.child;case 8:return zn(e,i,i.pendingProps.children,r),i.child;case 12:return zn(e,i,i.pendingProps.children,r),i.child;case 10:return l=i.pendingProps,qa(i,i.type,l.value),zn(e,i,l.children,r),i.child;case 9:return f=i.type._context,l=i.pendingProps.children,Hs(i),f=Pn(f),l=l(f),i.flags|=1,zn(e,i,l,r),i.child;case 14:return h0(e,i,i.type,i.pendingProps,r);case 15:return d0(e,i,i.type,i.pendingProps,r);case 19:return M0(e,i,r);case 31:return iM(e,i,r);case 22:return p0(e,i,r,i.pendingProps);case 24:return Hs(i),l=Pn(yn),e===null?(f=Rf(),f===null&&(f=tn,d=Af(),f.pooledCache=d,d.refCount++,d!==null&&(f.pooledCacheLanes|=r),f=d),i.memoizedState={parent:l,cache:f},Df(i),qa(i,yn,f)):((e.lanes&r)!==0&&(Nf(e,i),Go(i,null,null,r),Ho()),f=e.memoizedState,d=i.memoizedState,f.parent!==l?(f={parent:l,cache:l},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),qa(i,yn,l)):(l=d.cache,qa(i,yn,l),l!==f.cache&&Tf(i,[yn],r,!0))),zn(e,i,i.pendingProps.children,r),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function _a(e){e.flags|=4}function hh(e,i,r,l,f){if((i=(e.mode&32)!==0)&&(i=!1),i){if(e.flags|=16777216,(f&335544128)===f)if(e.stateNode.complete)e.flags|=8192;else if(J0())e.flags|=8192;else throw ks=ac,Cf}else e.flags&=-16777217}function E0(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Fv(i))if(J0())e.flags|=8192;else throw ks=ac,Cf}function Sc(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?Tt():536870912,e.lanes|=i,Pr|=i)}function Yo(e,i){if(!Le)switch(e.tailMode){case"hidden":i=e.tail;for(var r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function an(e){var i=e.alternate!==null&&e.alternate.child===e.child,r=0,l=0;if(i)for(var f=e.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags&65011712,l|=f.flags&65011712,f.return=e,f=f.sibling;else for(f=e.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=e,f=f.sibling;return e.subtreeFlags|=l,e.childLanes=r,i}function sM(e,i,r){var l=i.pendingProps;switch(yf(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(i),null;case 1:return an(i),null;case 3:return r=i.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),pa(yn),It(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Mr(i)?_a(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Mf())),an(i),null;case 26:var f=i.type,d=i.memoizedState;return e===null?(_a(i),d!==null?(an(i),E0(i,d)):(an(i),hh(i,f,null,l,r))):d?d!==e.memoizedState?(_a(i),an(i),E0(i,d)):(an(i),i.flags&=-16777217):(e=e.memoizedProps,e!==l&&_a(i),an(i),hh(i,f,e,l,r)),null;case 27:if(ie(i),r=st.current,f=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&_a(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return an(i),null}e=Rt.current,Mr(i)?ig(i):(e=Nv(f,l,r),i.stateNode=e,_a(i))}return an(i),null;case 5:if(ie(i),f=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&_a(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return an(i),null}if(d=Rt.current,Mr(i))ig(i);else{var y=zc(st.current);switch(d){case 1:d=y.createElementNS("http://www.w3.org/2000/svg",f);break;case 2:d=y.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;default:switch(f){case"svg":d=y.createElementNS("http://www.w3.org/2000/svg",f);break;case"math":d=y.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;case"script":d=y.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof l.is=="string"?y.createElement("select",{is:l.is}):y.createElement("select"),l.multiple?d.multiple=!0:l.size&&(d.size=l.size);break;default:d=typeof l.is=="string"?y.createElement(f,{is:l.is}):y.createElement(f)}}d[_n]=i,d[Ln]=l;t:for(y=i.child;y!==null;){if(y.tag===5||y.tag===6)d.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===i)break t;for(;y.sibling===null;){if(y.return===null||y.return===i)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}i.stateNode=d;t:switch(In(d,f,l),f){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&_a(i)}}return an(i),hh(i,i.type,e===null?null:e.memoizedProps,i.pendingProps,r),null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==l&&_a(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(e=st.current,Mr(i)){if(e=i.stateNode,r=i.memoizedProps,l=null,f=On,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}e[_n]=i,e=!!(e.nodeValue===r||l!==null&&l.suppressHydrationWarning===!0||yv(e.nodeValue,r)),e||Wa(i,!0)}else e=zc(e).createTextNode(l),e[_n]=i,i.stateNode=e}return an(i),null;case 31:if(r=i.memoizedState,e===null||e.memoizedState!==null){if(l=Mr(i),r!==null){if(e===null){if(!l)throw Error(a(318));if(e=i.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(557));e[_n]=i}else Bs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;an(i),e=!1}else r=Mf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),e=!0;if(!e)return i.flags&256?(di(i),i):(di(i),null);if((i.flags&128)!==0)throw Error(a(558))}return an(i),null;case 13:if(l=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(f=Mr(i),l!==null&&l.dehydrated!==null){if(e===null){if(!f)throw Error(a(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));f[_n]=i}else Bs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;an(i),f=!1}else f=Mf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(di(i),i):(di(i),null)}return di(i),(i.flags&128)!==0?(i.lanes=r,i):(r=l!==null,e=e!==null&&e.memoizedState!==null,r&&(l=i.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool),d=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(d=l.memoizedState.cachePool.pool),d!==f&&(l.flags|=2048)),r!==e&&r&&(i.child.flags|=8192),Sc(i,i.updateQueue),an(i),null);case 4:return It(),e===null&&Oh(i.stateNode.containerInfo),an(i),null;case 10:return pa(i.type),an(i),null;case 19:if(j(gn),l=i.memoizedState,l===null)return an(i),null;if(f=(i.flags&128)!==0,d=l.rendering,d===null)if(f)Yo(l,!1);else{if(mn!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(d=lc(e),d!==null){for(i.flags|=128,Yo(l,!1),e=d.updateQueue,i.updateQueue=e,Sc(i,e),i.subtreeFlags=0,e=r,r=i.child;r!==null;)Qm(r,e),r=r.sibling;return yt(gn,gn.current&1|2),Le&&ha(i,l.treeForkCount),i.child}e=e.sibling}l.tail!==null&&xe()>Ac&&(i.flags|=128,f=!0,Yo(l,!1),i.lanes=4194304)}else{if(!f)if(e=lc(d),e!==null){if(i.flags|=128,f=!0,e=e.updateQueue,i.updateQueue=e,Sc(i,e),Yo(l,!0),l.tail===null&&l.tailMode==="hidden"&&!d.alternate&&!Le)return an(i),null}else 2*xe()-l.renderingStartTime>Ac&&r!==536870912&&(i.flags|=128,f=!0,Yo(l,!1),i.lanes=4194304);l.isBackwards?(d.sibling=i.child,i.child=d):(e=l.last,e!==null?e.sibling=d:i.child=d,l.last=d)}return l.tail!==null?(e=l.tail,l.rendering=e,l.tail=e.sibling,l.renderingStartTime=xe(),e.sibling=null,r=gn.current,yt(gn,f?r&1|2:r&1),Le&&ha(i,l.treeForkCount),e):(an(i),null);case 22:case 23:return di(i),Pf(),l=i.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(r&536870912)!==0&&(i.flags&128)===0&&(an(i),i.subtreeFlags&6&&(i.flags|=8192)):an(i),r=i.updateQueue,r!==null&&Sc(i,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==r&&(i.flags|=2048),e!==null&&j(Gs),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),i.memoizedState.cache!==r&&(i.flags|=2048),pa(yn),an(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function rM(e,i){switch(yf(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return pa(yn),It(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return ie(i),null;case 31:if(i.memoizedState!==null){if(di(i),i.alternate===null)throw Error(a(340));Bs()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 13:if(di(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(a(340));Bs()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return j(gn),null;case 4:return It(),null;case 10:return pa(i.type),null;case 22:case 23:return di(i),Pf(),e!==null&&j(Gs),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return pa(yn),null;case 25:return null;default:return null}}function T0(e,i){switch(yf(i),i.tag){case 3:pa(yn),It();break;case 26:case 27:case 5:ie(i);break;case 4:It();break;case 31:i.memoizedState!==null&&di(i);break;case 13:di(i);break;case 19:j(gn);break;case 10:pa(i.type);break;case 22:case 23:di(i),Pf(),e!==null&&j(Gs);break;case 24:pa(yn)}}function Zo(e,i){try{var r=i.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var f=l.next;r=f;do{if((r.tag&e)===e){l=void 0;var d=r.create,y=r.inst;l=d(),y.destroy=l}r=r.next}while(r!==f)}}catch(C){Ze(i,i.return,C)}}function Qa(e,i,r){try{var l=i.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var d=f.next;l=d;do{if((l.tag&e)===e){var y=l.inst,C=y.destroy;if(C!==void 0){y.destroy=void 0,f=i;var H=r,nt=C;try{nt()}catch(gt){Ze(f,H,gt)}}}l=l.next}while(l!==d)}}catch(gt){Ze(i,i.return,gt)}}function A0(e){var i=e.updateQueue;if(i!==null){var r=e.stateNode;try{gg(i,r)}catch(l){Ze(e,e.return,l)}}}function w0(e,i,r){r.props=qs(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(l){Ze(e,i,l)}}function Ko(e,i){try{var r=e.ref;if(r!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof r=="function"?e.refCleanup=r(l):r.current=l}}catch(f){Ze(e,i,f)}}function qi(e,i){var r=e.ref,l=e.refCleanup;if(r!==null)if(typeof l=="function")try{l()}catch(f){Ze(e,i,f)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(f){Ze(e,i,f)}else r.current=null}function R0(e){var i=e.type,r=e.memoizedProps,l=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":r.autoFocus&&l.focus();break t;case"img":r.src?l.src=r.src:r.srcSet&&(l.srcset=r.srcSet)}}catch(f){Ze(e,e.return,f)}}function dh(e,i,r){try{var l=e.stateNode;RM(l,e.type,r,i),l[Ln]=i}catch(f){Ze(e,e.return,f)}}function C0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ss(e.type)||e.tag===4}function ph(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||C0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ss(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function mh(e,i,r){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(e,i):(i=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,i.appendChild(e),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=ca));else if(l!==4&&(l===27&&ss(e.type)&&(r=e.stateNode,i=null),e=e.child,e!==null))for(mh(e,i,r),e=e.sibling;e!==null;)mh(e,i,r),e=e.sibling}function Mc(e,i,r){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?r.insertBefore(e,i):r.appendChild(e);else if(l!==4&&(l===27&&ss(e.type)&&(r=e.stateNode),e=e.child,e!==null))for(Mc(e,i,r),e=e.sibling;e!==null;)Mc(e,i,r),e=e.sibling}function D0(e){var i=e.stateNode,r=e.memoizedProps;try{for(var l=e.type,f=i.attributes;f.length;)i.removeAttributeNode(f[0]);In(i,l,r),i[_n]=e,i[Ln]=r}catch(d){Ze(e,e.return,d)}}var xa=!1,bn=!1,gh=!1,N0=typeof WeakSet=="function"?WeakSet:Set,Cn=null;function oM(e,i){if(e=e.containerInfo,Ih=kc,e=km(e),cf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var f=l.anchorOffset,d=l.focusNode;l=l.focusOffset;try{r.nodeType,d.nodeType}catch{r=null;break t}var y=0,C=-1,H=-1,nt=0,gt=0,xt=e,lt=null;e:for(;;){for(var ct;xt!==r||f!==0&&xt.nodeType!==3||(C=y+f),xt!==d||l!==0&&xt.nodeType!==3||(H=y+l),xt.nodeType===3&&(y+=xt.nodeValue.length),(ct=xt.firstChild)!==null;)lt=xt,xt=ct;for(;;){if(xt===e)break e;if(lt===r&&++nt===f&&(C=y),lt===d&&++gt===l&&(H=y),(ct=xt.nextSibling)!==null)break;xt=lt,lt=xt.parentNode}xt=ct}r=C===-1||H===-1?null:{start:C,end:H}}else r=null}r=r||{start:0,end:0}}else r=null;for(Bh={focusedElem:e,selectionRange:r},kc=!1,Cn=i;Cn!==null;)if(i=Cn,e=i.child,(i.subtreeFlags&1028)!==0&&e!==null)e.return=i,Cn=e;else for(;Cn!==null;){switch(i=Cn,d=i.alternate,e=i.flags,i.tag){case 0:if((e&4)!==0&&(e=i.updateQueue,e=e!==null?e.events:null,e!==null))for(r=0;r<e.length;r++)f=e[r],f.ref.impl=f.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&d!==null){e=void 0,r=i,f=d.memoizedProps,d=d.memoizedState,l=r.stateNode;try{var Qt=qs(r.type,f);e=l.getSnapshotBeforeUpdate(Qt,d),l.__reactInternalSnapshotBeforeUpdate=e}catch(fe){Ze(r,r.return,fe)}}break;case 3:if((e&1024)!==0){if(e=i.stateNode.containerInfo,r=e.nodeType,r===9)Gh(e);else if(r===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Gh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(a(163))}if(e=i.sibling,e!==null){e.return=i.return,Cn=e;break}Cn=i.return}}function U0(e,i,r){var l=r.flags;switch(r.tag){case 0:case 11:case 15:Sa(e,r),l&4&&Zo(5,r);break;case 1:if(Sa(e,r),l&4)if(e=r.stateNode,i===null)try{e.componentDidMount()}catch(y){Ze(r,r.return,y)}else{var f=qs(r.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(f,i,e.__reactInternalSnapshotBeforeUpdate)}catch(y){Ze(r,r.return,y)}}l&64&&A0(r),l&512&&Ko(r,r.return);break;case 3:if(Sa(e,r),l&64&&(e=r.updateQueue,e!==null)){if(i=null,r.child!==null)switch(r.child.tag){case 27:case 5:i=r.child.stateNode;break;case 1:i=r.child.stateNode}try{gg(e,i)}catch(y){Ze(r,r.return,y)}}break;case 27:i===null&&l&4&&D0(r);case 26:case 5:Sa(e,r),i===null&&l&4&&R0(r),l&512&&Ko(r,r.return);break;case 12:Sa(e,r);break;case 31:Sa(e,r),l&4&&P0(e,r);break;case 13:Sa(e,r),l&4&&z0(e,r),l&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(r=gM.bind(null,r),zM(e,r))));break;case 22:if(l=r.memoizedState!==null||xa,!l){i=i!==null&&i.memoizedState!==null||bn,f=xa;var d=bn;xa=l,(bn=i)&&!d?Ma(e,r,(r.subtreeFlags&8772)!==0):Sa(e,r),xa=f,bn=d}break;case 30:break;default:Sa(e,r)}}function L0(e){var i=e.alternate;i!==null&&(e.alternate=null,L0(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&Fa(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var cn=null,Qn=!1;function ya(e,i,r){for(r=r.child;r!==null;)O0(e,i,r),r=r.sibling}function O0(e,i,r){if(pt&&typeof pt.onCommitFiberUnmount=="function")try{pt.onCommitFiberUnmount(ft,r)}catch{}switch(r.tag){case 26:bn||qi(r,i),ya(e,i,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:bn||qi(r,i);var l=cn,f=Qn;ss(r.type)&&(cn=r.stateNode,Qn=!1),ya(e,i,r),al(r.stateNode),cn=l,Qn=f;break;case 5:bn||qi(r,i);case 6:if(l=cn,f=Qn,cn=null,ya(e,i,r),cn=l,Qn=f,cn!==null)if(Qn)try{(cn.nodeType===9?cn.body:cn.nodeName==="HTML"?cn.ownerDocument.body:cn).removeChild(r.stateNode)}catch(d){Ze(r,i,d)}else try{cn.removeChild(r.stateNode)}catch(d){Ze(r,i,d)}break;case 18:cn!==null&&(Qn?(e=cn,Av(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,r.stateNode),kr(e)):Av(cn,r.stateNode));break;case 4:l=cn,f=Qn,cn=r.stateNode.containerInfo,Qn=!0,ya(e,i,r),cn=l,Qn=f;break;case 0:case 11:case 14:case 15:Qa(2,r,i),bn||Qa(4,r,i),ya(e,i,r);break;case 1:bn||(qi(r,i),l=r.stateNode,typeof l.componentWillUnmount=="function"&&w0(r,i,l)),ya(e,i,r);break;case 21:ya(e,i,r);break;case 22:bn=(l=bn)||r.memoizedState!==null,ya(e,i,r),bn=l;break;default:ya(e,i,r)}}function P0(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{kr(e)}catch(r){Ze(i,i.return,r)}}}function z0(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{kr(e)}catch(r){Ze(i,i.return,r)}}function lM(e){switch(e.tag){case 31:case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new N0),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new N0),i;default:throw Error(a(435,e.tag))}}function bc(e,i){var r=lM(e);i.forEach(function(l){if(!r.has(l)){r.add(l);var f=vM.bind(null,e,l);l.then(f,f)}})}function $n(e,i){var r=i.deletions;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l],d=e,y=i,C=y;t:for(;C!==null;){switch(C.tag){case 27:if(ss(C.type)){cn=C.stateNode,Qn=!1;break t}break;case 5:cn=C.stateNode,Qn=!1;break t;case 3:case 4:cn=C.stateNode.containerInfo,Qn=!0;break t}C=C.return}if(cn===null)throw Error(a(160));O0(d,y,f),cn=null,Qn=!1,d=f.alternate,d!==null&&(d.return=null),f.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)I0(i,e),i=i.sibling}var Pi=null;function I0(e,i){var r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:$n(i,e),ti(e),l&4&&(Qa(3,e,e.return),Zo(3,e),Qa(5,e,e.return));break;case 1:$n(i,e),ti(e),l&512&&(bn||r===null||qi(r,r.return)),l&64&&xa&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?l:r.concat(l))));break;case 26:var f=Pi;if($n(i,e),ti(e),l&512&&(bn||r===null||qi(r,r.return)),l&4){var d=r!==null?r.memoizedState:null;if(l=e.memoizedState,r===null)if(l===null)if(e.stateNode===null){t:{l=e.type,r=e.memoizedProps,f=f.ownerDocument||f;e:switch(l){case"title":d=f.getElementsByTagName("title")[0],(!d||d[Ba]||d[_n]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=f.createElement(l),f.head.insertBefore(d,f.querySelector("head > title"))),In(d,l,r),d[_n]=e,xn(d),l=d;break t;case"link":var y=Iv("link","href",f).get(l+(r.href||""));if(y){for(var C=0;C<y.length;C++)if(d=y[C],d.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&d.getAttribute("rel")===(r.rel==null?null:r.rel)&&d.getAttribute("title")===(r.title==null?null:r.title)&&d.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){y.splice(C,1);break e}}d=f.createElement(l),In(d,l,r),f.head.appendChild(d);break;case"meta":if(y=Iv("meta","content",f).get(l+(r.content||""))){for(C=0;C<y.length;C++)if(d=y[C],d.getAttribute("content")===(r.content==null?null:""+r.content)&&d.getAttribute("name")===(r.name==null?null:r.name)&&d.getAttribute("property")===(r.property==null?null:r.property)&&d.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&d.getAttribute("charset")===(r.charSet==null?null:r.charSet)){y.splice(C,1);break e}}d=f.createElement(l),In(d,l,r),f.head.appendChild(d);break;default:throw Error(a(468,l))}d[_n]=e,xn(d),l=d}e.stateNode=l}else Bv(f,e.type,e.stateNode);else e.stateNode=zv(f,l,e.memoizedProps);else d!==l?(d===null?r.stateNode!==null&&(r=r.stateNode,r.parentNode.removeChild(r)):d.count--,l===null?Bv(f,e.type,e.stateNode):zv(f,l,e.memoizedProps)):l===null&&e.stateNode!==null&&dh(e,e.memoizedProps,r.memoizedProps)}break;case 27:$n(i,e),ti(e),l&512&&(bn||r===null||qi(r,r.return)),r!==null&&l&4&&dh(e,e.memoizedProps,r.memoizedProps);break;case 5:if($n(i,e),ti(e),l&512&&(bn||r===null||qi(r,r.return)),e.flags&32){f=e.stateNode;try{ci(f,"")}catch(Qt){Ze(e,e.return,Qt)}}l&4&&e.stateNode!=null&&(f=e.memoizedProps,dh(e,f,r!==null?r.memoizedProps:f)),l&1024&&(gh=!0);break;case 6:if($n(i,e),ti(e),l&4){if(e.stateNode===null)throw Error(a(162));l=e.memoizedProps,r=e.stateNode;try{r.nodeValue=l}catch(Qt){Ze(e,e.return,Qt)}}break;case 3:if(Fc=null,f=Pi,Pi=Ic(i.containerInfo),$n(i,e),Pi=f,ti(e),l&4&&r!==null&&r.memoizedState.isDehydrated)try{kr(i.containerInfo)}catch(Qt){Ze(e,e.return,Qt)}gh&&(gh=!1,B0(e));break;case 4:l=Pi,Pi=Ic(e.stateNode.containerInfo),$n(i,e),ti(e),Pi=l;break;case 12:$n(i,e),ti(e);break;case 31:$n(i,e),ti(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,bc(e,l)));break;case 13:$n(i,e),ti(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Tc=xe()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,bc(e,l)));break;case 22:f=e.memoizedState!==null;var H=r!==null&&r.memoizedState!==null,nt=xa,gt=bn;if(xa=nt||f,bn=gt||H,$n(i,e),bn=gt,xa=nt,ti(e),l&8192)t:for(i=e.stateNode,i._visibility=f?i._visibility&-2:i._visibility|1,f&&(r===null||H||xa||bn||Ys(e)),r=null,i=e;;){if(i.tag===5||i.tag===26){if(r===null){H=r=i;try{if(d=H.stateNode,f)y=d.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";else{C=H.stateNode;var xt=H.memoizedProps.style,lt=xt!=null&&xt.hasOwnProperty("display")?xt.display:null;C.style.display=lt==null||typeof lt=="boolean"?"":(""+lt).trim()}}catch(Qt){Ze(H,H.return,Qt)}}}else if(i.tag===6){if(r===null){H=i;try{H.stateNode.nodeValue=f?"":H.memoizedProps}catch(Qt){Ze(H,H.return,Qt)}}}else if(i.tag===18){if(r===null){H=i;try{var ct=H.stateNode;f?wv(ct,!0):wv(H.stateNode,!1)}catch(Qt){Ze(H,H.return,Qt)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===e)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;r===i&&(r=null),i=i.return}r===i&&(r=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=e.updateQueue,l!==null&&(r=l.retryQueue,r!==null&&(l.retryQueue=null,bc(e,r))));break;case 19:$n(i,e),ti(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,bc(e,l)));break;case 30:break;case 21:break;default:$n(i,e),ti(e)}}function ti(e){var i=e.flags;if(i&2){try{for(var r,l=e.return;l!==null;){if(C0(l)){r=l;break}l=l.return}if(r==null)throw Error(a(160));switch(r.tag){case 27:var f=r.stateNode,d=ph(e);Mc(e,d,f);break;case 5:var y=r.stateNode;r.flags&32&&(ci(y,""),r.flags&=-33);var C=ph(e);Mc(e,C,y);break;case 3:case 4:var H=r.stateNode.containerInfo,nt=ph(e);mh(e,nt,H);break;default:throw Error(a(161))}}catch(gt){Ze(e,e.return,gt)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function B0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;B0(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),e=e.sibling}}function Sa(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)U0(e,i.alternate,i),i=i.sibling}function Ys(e){for(e=e.child;e!==null;){var i=e;switch(i.tag){case 0:case 11:case 14:case 15:Qa(4,i,i.return),Ys(i);break;case 1:qi(i,i.return);var r=i.stateNode;typeof r.componentWillUnmount=="function"&&w0(i,i.return,r),Ys(i);break;case 27:al(i.stateNode);case 26:case 5:qi(i,i.return),Ys(i);break;case 22:i.memoizedState===null&&Ys(i);break;case 30:Ys(i);break;default:Ys(i)}e=e.sibling}}function Ma(e,i,r){for(r=r&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,f=e,d=i,y=d.flags;switch(d.tag){case 0:case 11:case 15:Ma(f,d,r),Zo(4,d);break;case 1:if(Ma(f,d,r),l=d,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(nt){Ze(l,l.return,nt)}if(l=d,f=l.updateQueue,f!==null){var C=l.stateNode;try{var H=f.shared.hiddenCallbacks;if(H!==null)for(f.shared.hiddenCallbacks=null,f=0;f<H.length;f++)mg(H[f],C)}catch(nt){Ze(l,l.return,nt)}}r&&y&64&&A0(d),Ko(d,d.return);break;case 27:D0(d);case 26:case 5:Ma(f,d,r),r&&l===null&&y&4&&R0(d),Ko(d,d.return);break;case 12:Ma(f,d,r);break;case 31:Ma(f,d,r),r&&y&4&&P0(f,d);break;case 13:Ma(f,d,r),r&&y&4&&z0(f,d);break;case 22:d.memoizedState===null&&Ma(f,d,r),Ko(d,d.return);break;case 30:break;default:Ma(f,d,r)}i=i.sibling}}function vh(e,i){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==r&&(e!=null&&e.refCount++,r!=null&&Po(r))}function _h(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&Po(e))}function zi(e,i,r,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)F0(e,i,r,l),i=i.sibling}function F0(e,i,r,l){var f=i.flags;switch(i.tag){case 0:case 11:case 15:zi(e,i,r,l),f&2048&&Zo(9,i);break;case 1:zi(e,i,r,l);break;case 3:zi(e,i,r,l),f&2048&&(e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&Po(e)));break;case 12:if(f&2048){zi(e,i,r,l),e=i.stateNode;try{var d=i.memoizedProps,y=d.id,C=d.onPostCommit;typeof C=="function"&&C(y,i.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(H){Ze(i,i.return,H)}}else zi(e,i,r,l);break;case 31:zi(e,i,r,l);break;case 13:zi(e,i,r,l);break;case 23:break;case 22:d=i.stateNode,y=i.alternate,i.memoizedState!==null?d._visibility&2?zi(e,i,r,l):Jo(e,i):d._visibility&2?zi(e,i,r,l):(d._visibility|=2,Ur(e,i,r,l,(i.subtreeFlags&10256)!==0||!1)),f&2048&&vh(y,i);break;case 24:zi(e,i,r,l),f&2048&&_h(i.alternate,i);break;default:zi(e,i,r,l)}}function Ur(e,i,r,l,f){for(f=f&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var d=e,y=i,C=r,H=l,nt=y.flags;switch(y.tag){case 0:case 11:case 15:Ur(d,y,C,H,f),Zo(8,y);break;case 23:break;case 22:var gt=y.stateNode;y.memoizedState!==null?gt._visibility&2?Ur(d,y,C,H,f):Jo(d,y):(gt._visibility|=2,Ur(d,y,C,H,f)),f&&nt&2048&&vh(y.alternate,y);break;case 24:Ur(d,y,C,H,f),f&&nt&2048&&_h(y.alternate,y);break;default:Ur(d,y,C,H,f)}i=i.sibling}}function Jo(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var r=e,l=i,f=l.flags;switch(l.tag){case 22:Jo(r,l),f&2048&&vh(l.alternate,l);break;case 24:Jo(r,l),f&2048&&_h(l.alternate,l);break;default:Jo(r,l)}i=i.sibling}}var jo=8192;function Lr(e,i,r){if(e.subtreeFlags&jo)for(e=e.child;e!==null;)H0(e,i,r),e=e.sibling}function H0(e,i,r){switch(e.tag){case 26:Lr(e,i,r),e.flags&jo&&e.memoizedState!==null&&ZM(r,Pi,e.memoizedState,e.memoizedProps);break;case 5:Lr(e,i,r);break;case 3:case 4:var l=Pi;Pi=Ic(e.stateNode.containerInfo),Lr(e,i,r),Pi=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=jo,jo=16777216,Lr(e,i,r),jo=l):Lr(e,i,r));break;default:Lr(e,i,r)}}function G0(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function Qo(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Cn=l,k0(l,e)}G0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)V0(e),e=e.sibling}function V0(e){switch(e.tag){case 0:case 11:case 15:Qo(e),e.flags&2048&&Qa(9,e,e.return);break;case 3:Qo(e);break;case 12:Qo(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,Ec(e)):Qo(e);break;default:Qo(e)}}function Ec(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Cn=l,k0(l,e)}G0(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:Qa(8,i,i.return),Ec(i);break;case 22:r=i.stateNode,r._visibility&2&&(r._visibility&=-3,Ec(i));break;default:Ec(i)}e=e.sibling}}function k0(e,i){for(;Cn!==null;){var r=Cn;switch(r.tag){case 0:case 11:case 15:Qa(8,r,i);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var l=r.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Po(r.memoizedState.cache)}if(l=r.child,l!==null)l.return=r,Cn=l;else t:for(r=e;Cn!==null;){l=Cn;var f=l.sibling,d=l.return;if(L0(l),l===r){Cn=null;break t}if(f!==null){f.return=d,Cn=f;break t}Cn=d}}}var cM={getCacheForType:function(e){var i=Pn(yn),r=i.data.get(e);return r===void 0&&(r=e(),i.data.set(e,r)),r},cacheSignal:function(){return Pn(yn).controller.signal}},uM=typeof WeakMap=="function"?WeakMap:Map,Fe=0,tn=null,Re=null,De=0,Ye=0,pi=null,$a=!1,Or=!1,xh=!1,ba=0,mn=0,ts=0,Zs=0,yh=0,mi=0,Pr=0,$o=null,ei=null,Sh=!1,Tc=0,X0=0,Ac=1/0,wc=null,es=null,An=0,ns=null,zr=null,Ea=0,Mh=0,bh=null,W0=null,tl=0,Eh=null;function gi(){return(Fe&2)!==0&&De!==0?De&-De:z.T!==null?Dh():bo()}function q0(){if(mi===0)if((De&536870912)===0||Le){var e=me;me<<=1,(me&3932160)===0&&(me=262144),mi=e}else mi=536870912;return e=hi.current,e!==null&&(e.flags|=32),mi}function ni(e,i,r){(e===tn&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)&&(Ir(e,0),is(e,De,mi,!1)),Zt(e,r),((Fe&2)===0||e!==tn)&&(e===tn&&((Fe&2)===0&&(Zs|=r),mn===4&&is(e,De,mi,!1)),Yi(e))}function Y0(e,i,r){if((Fe&6)!==0)throw Error(a(327));var l=!r&&(i&127)===0&&(i&e.expiredLanes)===0||Lt(e,i),f=l?dM(e,i):Ah(e,i,!0),d=l;do{if(f===0){Or&&!l&&is(e,i,0,!1);break}else{if(r=e.current.alternate,d&&!fM(r)){f=Ah(e,i,!1),d=!1;continue}if(f===2){if(d=i,e.errorRecoveryDisabledLanes&d)var y=0;else y=e.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){i=y;t:{var C=e;f=$o;var H=C.current.memoizedState.isDehydrated;if(H&&(Ir(C,y).flags|=256),y=Ah(C,y,!1),y!==2){if(xh&&!H){C.errorRecoveryDisabledLanes|=d,Zs|=d,f=4;break t}d=ei,ei=f,d!==null&&(ei===null?ei=d:ei.push.apply(ei,d))}f=y}if(d=!1,f!==2)continue}}if(f===1){Ir(e,0),is(e,i,0,!0);break}t:{switch(l=e,d=f,d){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:is(l,i,mi,!$a);break t;case 2:ei=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(f=Tc+300-xe(),10<f)){if(is(l,i,mi,!$a),vt(l,0,!0)!==0)break t;Ea=i,l.timeoutHandle=Ev(Z0.bind(null,l,r,ei,wc,Sh,i,mi,Zs,Pr,$a,d,"Throttled",-0,0),f);break t}Z0(l,r,ei,wc,Sh,i,mi,Zs,Pr,$a,d,null,-0,0)}}break}while(!0);Yi(e)}function Z0(e,i,r,l,f,d,y,C,H,nt,gt,xt,lt,ct){if(e.timeoutHandle=-1,xt=i.subtreeFlags,xt&8192||(xt&16785408)===16785408){xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ca},H0(i,d,xt);var Qt=(d&62914560)===d?Tc-xe():(d&4194048)===d?X0-xe():0;if(Qt=KM(xt,Qt),Qt!==null){Ea=d,e.cancelPendingCommit=Qt(nv.bind(null,e,i,d,r,l,f,y,C,H,gt,xt,null,lt,ct)),is(e,d,y,!nt);return}}nv(e,i,d,r,l,f,y,C,H)}function fM(e){for(var i=e;;){var r=i.tag;if((r===0||r===11||r===15)&&i.flags&16384&&(r=i.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var l=0;l<r.length;l++){var f=r[l],d=f.getSnapshot;f=f.value;try{if(!ui(d(),f))return!1}catch{return!1}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function is(e,i,r,l){i&=~yh,i&=~Zs,e.suspendedLanes|=i,e.pingedLanes&=~i,l&&(e.warmLanes|=i),l=e.expirationTimes;for(var f=i;0<f;){var d=31-Wt(f),y=1<<d;l[d]=-1,f&=~y}r!==0&&ke(e,r,i)}function Rc(){return(Fe&6)===0?(el(0),!1):!0}function Th(){if(Re!==null){if(Ye===0)var e=Re.return;else e=Re,da=Fs=null,Gf(e),wr=null,Io=0,e=Re;for(;e!==null;)T0(e.alternate,e),e=e.return;Re=null}}function Ir(e,i){var r=e.timeoutHandle;r!==-1&&(e.timeoutHandle=-1,NM(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),Ea=0,Th(),tn=e,Re=r=fa(e.current,null),De=i,Ye=0,pi=null,$a=!1,Or=Lt(e,i),xh=!1,Pr=mi=yh=Zs=ts=mn=0,ei=$o=null,Sh=!1,(i&8)!==0&&(i|=i&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=i;0<l;){var f=31-Wt(l),d=1<<f;i|=e[f],l&=~d}return ba=i,Kl(),r}function K0(e,i){Se=null,z.H=Wo,i===Ar||i===ic?(i=fg(),Ye=3):i===Cf?(i=fg(),Ye=4):Ye=i===ih?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,pi=i,Re===null&&(mn=1,vc(e,Si(i,e.current)))}function J0(){var e=hi.current;return e===null?!0:(De&4194048)===De?Ti===null:(De&62914560)===De||(De&536870912)!==0?e===Ti:!1}function j0(){var e=z.H;return z.H=Wo,e===null?Wo:e}function Q0(){var e=z.A;return z.A=cM,e}function Cc(){mn=4,$a||(De&4194048)!==De&&hi.current!==null||(Or=!0),(ts&134217727)===0&&(Zs&134217727)===0||tn===null||is(tn,De,mi,!1)}function Ah(e,i,r){var l=Fe;Fe|=2;var f=j0(),d=Q0();(tn!==e||De!==i)&&(wc=null,Ir(e,i)),i=!1;var y=mn;t:do try{if(Ye!==0&&Re!==null){var C=Re,H=pi;switch(Ye){case 8:Th(),y=6;break t;case 3:case 2:case 9:case 6:hi.current===null&&(i=!0);var nt=Ye;if(Ye=0,pi=null,Br(e,C,H,nt),r&&Or){y=0;break t}break;default:nt=Ye,Ye=0,pi=null,Br(e,C,H,nt)}}hM(),y=mn;break}catch(gt){K0(e,gt)}while(!0);return i&&e.shellSuspendCounter++,da=Fs=null,Fe=l,z.H=f,z.A=d,Re===null&&(tn=null,De=0,Kl()),y}function hM(){for(;Re!==null;)$0(Re)}function dM(e,i){var r=Fe;Fe|=2;var l=j0(),f=Q0();tn!==e||De!==i?(wc=null,Ac=xe()+500,Ir(e,i)):Or=Lt(e,i);t:do try{if(Ye!==0&&Re!==null){i=Re;var d=pi;e:switch(Ye){case 1:Ye=0,pi=null,Br(e,i,d,1);break;case 2:case 9:if(cg(d)){Ye=0,pi=null,tv(i);break}i=function(){Ye!==2&&Ye!==9||tn!==e||(Ye=7),Yi(e)},d.then(i,i);break t;case 3:Ye=7;break t;case 4:Ye=5;break t;case 7:cg(d)?(Ye=0,pi=null,tv(i)):(Ye=0,pi=null,Br(e,i,d,7));break;case 5:var y=null;switch(Re.tag){case 26:y=Re.memoizedState;case 5:case 27:var C=Re;if(y?Fv(y):C.stateNode.complete){Ye=0,pi=null;var H=C.sibling;if(H!==null)Re=H;else{var nt=C.return;nt!==null?(Re=nt,Dc(nt)):Re=null}break e}}Ye=0,pi=null,Br(e,i,d,5);break;case 6:Ye=0,pi=null,Br(e,i,d,6);break;case 8:Th(),mn=6;break t;default:throw Error(a(462))}}pM();break}catch(gt){K0(e,gt)}while(!0);return da=Fs=null,z.H=l,z.A=f,Fe=r,Re!==null?0:(tn=null,De=0,Kl(),mn)}function pM(){for(;Re!==null&&!ge();)$0(Re)}function $0(e){var i=b0(e.alternate,e,ba);e.memoizedProps=e.pendingProps,i===null?Dc(e):Re=i}function tv(e){var i=e,r=i.alternate;switch(i.tag){case 15:case 0:i=v0(r,i,i.pendingProps,i.type,void 0,De);break;case 11:i=v0(r,i,i.pendingProps,i.type.render,i.ref,De);break;case 5:Gf(i);default:T0(r,i),i=Re=Qm(i,ba),i=b0(r,i,ba)}e.memoizedProps=e.pendingProps,i===null?Dc(e):Re=i}function Br(e,i,r,l){da=Fs=null,Gf(i),wr=null,Io=0;var f=i.return;try{if(nM(e,f,i,r,De)){mn=1,vc(e,Si(r,e.current)),Re=null;return}}catch(d){if(f!==null)throw Re=f,d;mn=1,vc(e,Si(r,e.current)),Re=null;return}i.flags&32768?(Le||l===1?e=!0:Or||(De&536870912)!==0?e=!1:($a=e=!0,(l===2||l===9||l===3||l===6)&&(l=hi.current,l!==null&&l.tag===13&&(l.flags|=16384))),ev(i,e)):Dc(i)}function Dc(e){var i=e;do{if((i.flags&32768)!==0){ev(i,$a);return}e=i.return;var r=sM(i.alternate,i,ba);if(r!==null){Re=r;return}if(i=i.sibling,i!==null){Re=i;return}Re=i=e}while(i!==null);mn===0&&(mn=5)}function ev(e,i){do{var r=rM(e.alternate,e);if(r!==null){r.flags&=32767,Re=r;return}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!i&&(e=e.sibling,e!==null)){Re=e;return}Re=e=r}while(e!==null);mn=6,Re=null}function nv(e,i,r,l,f,d,y,C,H){e.cancelPendingCommit=null;do Nc();while(An!==0);if((Fe&6)!==0)throw Error(a(327));if(i!==null){if(i===e.current)throw Error(a(177));if(d=i.lanes|i.childLanes,d|=pf,rn(e,r,d,y,C,H),e===tn&&(Re=tn=null,De=0),zr=i,ns=e,Ea=r,Mh=d,bh=f,W0=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,_M($,function(){return ov(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=z.T,z.T=null,f=F.p,F.p=2,y=Fe,Fe|=4;try{oM(e,i,r)}finally{Fe=y,F.p=f,z.T=l}}An=1,iv(),av(),sv()}}function iv(){if(An===1){An=0;var e=ns,i=zr,r=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||r){r=z.T,z.T=null;var l=F.p;F.p=2;var f=Fe;Fe|=4;try{I0(i,e);var d=Bh,y=km(e.containerInfo),C=d.focusedElem,H=d.selectionRange;if(y!==C&&C&&C.ownerDocument&&Vm(C.ownerDocument.documentElement,C)){if(H!==null&&cf(C)){var nt=H.start,gt=H.end;if(gt===void 0&&(gt=nt),"selectionStart"in C)C.selectionStart=nt,C.selectionEnd=Math.min(gt,C.value.length);else{var xt=C.ownerDocument||document,lt=xt&&xt.defaultView||window;if(lt.getSelection){var ct=lt.getSelection(),Qt=C.textContent.length,fe=Math.min(H.start,Qt),Qe=H.end===void 0?fe:Math.min(H.end,Qt);!ct.extend&&fe>Qe&&(y=Qe,Qe=fe,fe=y);var Q=Gm(C,fe),W=Gm(C,Qe);if(Q&&W&&(ct.rangeCount!==1||ct.anchorNode!==Q.node||ct.anchorOffset!==Q.offset||ct.focusNode!==W.node||ct.focusOffset!==W.offset)){var et=xt.createRange();et.setStart(Q.node,Q.offset),ct.removeAllRanges(),fe>Qe?(ct.addRange(et),ct.extend(W.node,W.offset)):(et.setEnd(W.node,W.offset),ct.addRange(et))}}}}for(xt=[],ct=C;ct=ct.parentNode;)ct.nodeType===1&&xt.push({element:ct,left:ct.scrollLeft,top:ct.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<xt.length;C++){var _t=xt[C];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}kc=!!Ih,Bh=Ih=null}finally{Fe=f,F.p=l,z.T=r}}e.current=i,An=2}}function av(){if(An===2){An=0;var e=ns,i=zr,r=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||r){r=z.T,z.T=null;var l=F.p;F.p=2;var f=Fe;Fe|=4;try{U0(e,i.alternate,i)}finally{Fe=f,F.p=l,z.T=r}}An=3}}function sv(){if(An===4||An===3){An=0,k();var e=ns,i=zr,r=Ea,l=W0;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?An=5:(An=0,zr=ns=null,rv(e,e.pendingLanes));var f=e.pendingLanes;if(f===0&&(es=null),Mo(r),i=i.stateNode,pt&&typeof pt.onCommitFiberRoot=="function")try{pt.onCommitFiberRoot(ft,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=z.T,f=F.p,F.p=2,z.T=null;try{for(var d=e.onRecoverableError,y=0;y<l.length;y++){var C=l[y];d(C.value,{componentStack:C.stack})}}finally{z.T=i,F.p=f}}(Ea&3)!==0&&Nc(),Yi(e),f=e.pendingLanes,(r&261930)!==0&&(f&42)!==0?e===Eh?tl++:(tl=0,Eh=e):tl=0,el(0)}}function rv(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,Po(i)))}function Nc(){return iv(),av(),sv(),ov()}function ov(){if(An!==5)return!1;var e=ns,i=Mh;Mh=0;var r=Mo(Ea),l=z.T,f=F.p;try{F.p=32>r?32:r,z.T=null,r=bh,bh=null;var d=ns,y=Ea;if(An=0,zr=ns=null,Ea=0,(Fe&6)!==0)throw Error(a(331));var C=Fe;if(Fe|=4,V0(d.current),F0(d,d.current,y,r),Fe=C,el(0,!1),pt&&typeof pt.onPostCommitFiberRoot=="function")try{pt.onPostCommitFiberRoot(ft,d)}catch{}return!0}finally{F.p=f,z.T=l,rv(e,i)}}function lv(e,i,r){i=Si(r,i),i=nh(e.stateNode,i,2),e=Ka(e,i,2),e!==null&&(Zt(e,2),Yi(e))}function Ze(e,i,r){if(e.tag===3)lv(e,e,r);else for(;i!==null;){if(i.tag===3){lv(i,e,r);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(es===null||!es.has(l))){e=Si(r,e),r=c0(2),l=Ka(i,r,2),l!==null&&(u0(r,l,i,e),Zt(l,2),Yi(l));break}}i=i.return}}function wh(e,i,r){var l=e.pingCache;if(l===null){l=e.pingCache=new uM;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(r)||(xh=!0,f.add(r),e=mM.bind(null,e,i,r),i.then(e,e))}function mM(e,i,r){var l=e.pingCache;l!==null&&l.delete(i),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,tn===e&&(De&r)===r&&(mn===4||mn===3&&(De&62914560)===De&&300>xe()-Tc?(Fe&2)===0&&Ir(e,0):yh|=r,Pr===De&&(Pr=0)),Yi(e)}function cv(e,i){i===0&&(i=Tt()),e=zs(e,i),e!==null&&(Zt(e,i),Yi(e))}function gM(e){var i=e.memoizedState,r=0;i!==null&&(r=i.retryLane),cv(e,r)}function vM(e,i){var r=0;switch(e.tag){case 31:case 13:var l=e.stateNode,f=e.memoizedState;f!==null&&(r=f.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),cv(e,r)}function _M(e,i){return te(e,i)}var Uc=null,Fr=null,Rh=!1,Lc=!1,Ch=!1,as=0;function Yi(e){e!==Fr&&e.next===null&&(Fr===null?Uc=Fr=e:Fr=Fr.next=e),Lc=!0,Rh||(Rh=!0,yM())}function el(e,i){if(!Ch&&Lc){Ch=!0;do for(var r=!1,l=Uc;l!==null;){if(e!==0){var f=l.pendingLanes;if(f===0)var d=0;else{var y=l.suspendedLanes,C=l.pingedLanes;d=(1<<31-Wt(42|e)+1)-1,d&=f&~(y&~C),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(r=!0,dv(l,d))}else d=De,d=vt(l,l===tn?d:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(d&3)===0||Lt(l,d)||(r=!0,dv(l,d));l=l.next}while(r);Ch=!1}}function xM(){uv()}function uv(){Lc=Rh=!1;var e=0;as!==0&&DM()&&(e=as);for(var i=xe(),r=null,l=Uc;l!==null;){var f=l.next,d=fv(l,i);d===0?(l.next=null,r===null?Uc=f:r.next=f,f===null&&(Fr=r)):(r=l,(e!==0||(d&3)!==0)&&(Lc=!0)),l=f}An!==0&&An!==5||el(e),as!==0&&(as=0)}function fv(e,i){for(var r=e.suspendedLanes,l=e.pingedLanes,f=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var y=31-Wt(d),C=1<<y,H=f[y];H===-1?((C&r)===0||(C&l)!==0)&&(f[y]=Xt(C,i)):H<=i&&(e.expiredLanes|=C),d&=~C}if(i=tn,r=De,r=vt(e,e===i?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,r===0||e===i&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&ue(l),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||Lt(e,r)){if(i=r&-r,i===e.callbackPriority)return i;switch(l!==null&&ue(l),Mo(r)){case 2:case 8:r=E;break;case 32:r=$;break;case 268435456:r=ht;break;default:r=$}return l=hv.bind(null,e),r=te(r,l),e.callbackPriority=i,e.callbackNode=r,i}return l!==null&&l!==null&&ue(l),e.callbackPriority=2,e.callbackNode=null,2}function hv(e,i){if(An!==0&&An!==5)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(Nc()&&e.callbackNode!==r)return null;var l=De;return l=vt(e,e===tn?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Y0(e,l,i),fv(e,xe()),e.callbackNode!=null&&e.callbackNode===r?hv.bind(null,e):null)}function dv(e,i){if(Nc())return null;Y0(e,i,!0)}function yM(){UM(function(){(Fe&6)!==0?te(D,xM):uv()})}function Dh(){if(as===0){var e=Er;e===0&&(e=re,re<<=1,(re&261888)===0&&(re=256)),as=e}return as}function pv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Us(""+e)}function mv(e,i){var r=i.ownerDocument.createElement("input");return r.name=i.name,r.value=i.value,e.id&&r.setAttribute("form",e.id),i.parentNode.insertBefore(r,i),e=new FormData(e),r.parentNode.removeChild(r),e}function SM(e,i,r,l,f){if(i==="submit"&&r&&r.stateNode===f){var d=pv((f[Ln]||null).action),y=l.submitter;y&&(i=(i=y[Ln]||null)?pv(i.formAction):y.getAttribute("formAction"),i!==null&&(d=i,y=null));var C=new Wl("action","action",null,l,f);e.push({event:C,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(as!==0){var H=y?mv(f,y):new FormData(f);Jf(r,{pending:!0,data:H,method:f.method,action:d},null,H)}}else typeof d=="function"&&(C.preventDefault(),H=y?mv(f,y):new FormData(f),Jf(r,{pending:!0,data:H,method:f.method,action:d},d,H))},currentTarget:f}]})}}for(var Nh=0;Nh<df.length;Nh++){var Uh=df[Nh],MM=Uh.toLowerCase(),bM=Uh[0].toUpperCase()+Uh.slice(1);Oi(MM,"on"+bM)}Oi(qm,"onAnimationEnd"),Oi(Ym,"onAnimationIteration"),Oi(Zm,"onAnimationStart"),Oi("dblclick","onDoubleClick"),Oi("focusin","onFocus"),Oi("focusout","onBlur"),Oi(FS,"onTransitionRun"),Oi(HS,"onTransitionStart"),Oi(GS,"onTransitionCancel"),Oi(Km,"onTransitionEnd"),ot("onMouseEnter",["mouseout","mouseover"]),ot("onMouseLeave",["mouseout","mouseover"]),ot("onPointerEnter",["pointerout","pointerover"]),ot("onPointerLeave",["pointerout","pointerover"]),K("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),K("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),K("onBeforeInput",["compositionend","keypress","textInput","paste"]),K("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),K("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),K("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),EM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nl));function gv(e,i){i=(i&4)!==0;for(var r=0;r<e.length;r++){var l=e[r],f=l.event;l=l.listeners;t:{var d=void 0;if(i)for(var y=l.length-1;0<=y;y--){var C=l[y],H=C.instance,nt=C.currentTarget;if(C=C.listener,H!==d&&f.isPropagationStopped())break t;d=C,f.currentTarget=nt;try{d(f)}catch(gt){Zl(gt)}f.currentTarget=null,d=H}else for(y=0;y<l.length;y++){if(C=l[y],H=C.instance,nt=C.currentTarget,C=C.listener,H!==d&&f.isPropagationStopped())break t;d=C,f.currentTarget=nt;try{d(f)}catch(gt){Zl(gt)}f.currentTarget=null,d=H}}}}function Ce(e,i){var r=i[Cs];r===void 0&&(r=i[Cs]=new Set);var l=e+"__bubble";r.has(l)||(vv(i,e,2,!1),r.add(l))}function Lh(e,i,r){var l=0;i&&(l|=4),vv(r,e,l,i)}var Oc="_reactListening"+Math.random().toString(36).slice(2);function Oh(e){if(!e[Oc]){e[Oc]=!0,Gl.forEach(function(r){r!=="selectionchange"&&(EM.has(r)||Lh(r,!1,e),Lh(r,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[Oc]||(i[Oc]=!0,Lh("selectionchange",!1,i))}}function vv(e,i,r,l){switch(qv(i)){case 2:var f=QM;break;case 8:f=$M;break;default:f=Kh}r=f.bind(null,i,r,e),f=void 0,!$u||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?e.addEventListener(i,r,{capture:!0,passive:f}):e.addEventListener(i,r,!0):f!==void 0?e.addEventListener(i,r,{passive:f}):e.addEventListener(i,r,!1)}function Ph(e,i,r,l,f){var d=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var y=l.tag;if(y===3||y===4){var C=l.stateNode.containerInfo;if(C===f)break;if(y===4)for(y=l.return;y!==null;){var H=y.tag;if((H===3||H===4)&&y.stateNode.containerInfo===f)return;y=y.return}for(;C!==null;){if(y=oa(C),y===null)return;if(H=y.tag,H===5||H===6||H===26||H===27){l=d=y;continue t}C=C.parentNode}}l=l.return}Mm(function(){var nt=d,gt=ju(r),xt=[];t:{var lt=Jm.get(e);if(lt!==void 0){var ct=Wl,Qt=e;switch(e){case"keypress":if(kl(r)===0)break t;case"keydown":case"keyup":ct=vS;break;case"focusin":Qt="focus",ct=af;break;case"focusout":Qt="blur",ct=af;break;case"beforeblur":case"afterblur":ct=af;break;case"click":if(r.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ct=Tm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ct=sS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ct=yS;break;case qm:case Ym:case Zm:ct=lS;break;case Km:ct=MS;break;case"scroll":case"scrollend":ct=iS;break;case"wheel":ct=ES;break;case"copy":case"cut":case"paste":ct=uS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ct=wm;break;case"toggle":case"beforetoggle":ct=AS}var fe=(i&4)!==0,Qe=!fe&&(e==="scroll"||e==="scrollend"),Q=fe?lt!==null?lt+"Capture":null:lt;fe=[];for(var W=nt,et;W!==null;){var _t=W;if(et=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||et===null||Q===null||(_t=Eo(W,Q),_t!=null&&fe.push(il(W,_t,et))),Qe)break;W=W.return}0<fe.length&&(lt=new ct(lt,Qt,null,r,gt),xt.push({event:lt,listeners:fe}))}}if((i&7)===0){t:{if(lt=e==="mouseover"||e==="pointerover",ct=e==="mouseout"||e==="pointerout",lt&&r!==Ju&&(Qt=r.relatedTarget||r.fromElement)&&(oa(Qt)||Qt[Jn]))break t;if((ct||lt)&&(lt=gt.window===gt?gt:(lt=gt.ownerDocument)?lt.defaultView||lt.parentWindow:window,ct?(Qt=r.relatedTarget||r.toElement,ct=nt,Qt=Qt?oa(Qt):null,Qt!==null&&(Qe=c(Qt),fe=Qt.tag,Qt!==Qe||fe!==5&&fe!==27&&fe!==6)&&(Qt=null)):(ct=null,Qt=nt),ct!==Qt)){if(fe=Tm,_t="onMouseLeave",Q="onMouseEnter",W="mouse",(e==="pointerout"||e==="pointerover")&&(fe=wm,_t="onPointerLeave",Q="onPointerEnter",W="pointer"),Qe=ct==null?lt:Ns(ct),et=Qt==null?lt:Ns(Qt),lt=new fe(_t,W+"leave",ct,r,gt),lt.target=Qe,lt.relatedTarget=et,_t=null,oa(gt)===nt&&(fe=new fe(Q,W+"enter",Qt,r,gt),fe.target=et,fe.relatedTarget=Qe,_t=fe),Qe=_t,ct&&Qt)e:{for(fe=TM,Q=ct,W=Qt,et=0,_t=Q;_t;_t=fe(_t))et++;_t=0;for(var le=W;le;le=fe(le))_t++;for(;0<et-_t;)Q=fe(Q),et--;for(;0<_t-et;)W=fe(W),_t--;for(;et--;){if(Q===W||W!==null&&Q===W.alternate){fe=Q;break e}Q=fe(Q),W=fe(W)}fe=null}else fe=null;ct!==null&&_v(xt,lt,ct,fe,!1),Qt!==null&&Qe!==null&&_v(xt,Qe,Qt,fe,!0)}}t:{if(lt=nt?Ns(nt):window,ct=lt.nodeName&&lt.nodeName.toLowerCase(),ct==="select"||ct==="input"&&lt.type==="file")var Ie=Pm;else if(Lm(lt))if(zm)Ie=zS;else{Ie=OS;var ee=LS}else ct=lt.nodeName,!ct||ct.toLowerCase()!=="input"||lt.type!=="checkbox"&&lt.type!=="radio"?nt&&He(nt.elementType)&&(Ie=Pm):Ie=PS;if(Ie&&(Ie=Ie(e,nt))){Om(xt,Ie,r,gt);break t}ee&&ee(e,lt,nt),e==="focusout"&&nt&&lt.type==="number"&&nt.memoizedProps.value!=null&&we(lt,"number",lt.value)}switch(ee=nt?Ns(nt):window,e){case"focusin":(Lm(ee)||ee.contentEditable==="true")&&(gr=ee,uf=nt,Uo=null);break;case"focusout":Uo=uf=gr=null;break;case"mousedown":ff=!0;break;case"contextmenu":case"mouseup":case"dragend":ff=!1,Xm(xt,r,gt);break;case"selectionchange":if(BS)break;case"keydown":case"keyup":Xm(xt,r,gt)}var Me;if(rf)t:{switch(e){case"compositionstart":var Ne="onCompositionStart";break t;case"compositionend":Ne="onCompositionEnd";break t;case"compositionupdate":Ne="onCompositionUpdate";break t}Ne=void 0}else mr?Nm(e,r)&&(Ne="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(Ne="onCompositionStart");Ne&&(Rm&&r.locale!=="ko"&&(mr||Ne!=="onCompositionStart"?Ne==="onCompositionEnd"&&mr&&(Me=bm()):(Va=gt,tf="value"in Va?Va.value:Va.textContent,mr=!0)),ee=Pc(nt,Ne),0<ee.length&&(Ne=new Am(Ne,e,null,r,gt),xt.push({event:Ne,listeners:ee}),Me?Ne.data=Me:(Me=Um(r),Me!==null&&(Ne.data=Me)))),(Me=RS?CS(e,r):DS(e,r))&&(Ne=Pc(nt,"onBeforeInput"),0<Ne.length&&(ee=new Am("onBeforeInput","beforeinput",null,r,gt),xt.push({event:ee,listeners:Ne}),ee.data=Me)),SM(xt,e,nt,r,gt)}gv(xt,i)})}function il(e,i,r){return{instance:e,listener:i,currentTarget:r}}function Pc(e,i){for(var r=i+"Capture",l=[];e!==null;){var f=e,d=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||d===null||(f=Eo(e,r),f!=null&&l.unshift(il(e,f,d)),f=Eo(e,i),f!=null&&l.push(il(e,f,d))),e.tag===3)return l;e=e.return}return[]}function TM(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _v(e,i,r,l,f){for(var d=i._reactName,y=[];r!==null&&r!==l;){var C=r,H=C.alternate,nt=C.stateNode;if(C=C.tag,H!==null&&H===l)break;C!==5&&C!==26&&C!==27||nt===null||(H=nt,f?(nt=Eo(r,d),nt!=null&&y.unshift(il(r,nt,H))):f||(nt=Eo(r,d),nt!=null&&y.push(il(r,nt,H)))),r=r.return}y.length!==0&&e.push({event:i,listeners:y})}var AM=/\r\n?/g,wM=/\u0000|\uFFFD/g;function xv(e){return(typeof e=="string"?e:""+e).replace(AM,`
`).replace(wM,"")}function yv(e,i){return i=xv(i),xv(e)===i}function je(e,i,r,l,f,d){switch(r){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||ci(e,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&ci(e,""+l);break;case"className":jt(e,"class",l);break;case"tabIndex":jt(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":jt(e,r,l);break;case"style":Li(e,l,d);break;case"data":if(i!=="object"){jt(e,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||r!=="href")){e.removeAttribute(r);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(r);break}l=Us(""+l),e.setAttribute(r,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(r==="formAction"?(i!=="input"&&je(e,i,"name",f.name,f,null),je(e,i,"formEncType",f.formEncType,f,null),je(e,i,"formMethod",f.formMethod,f,null),je(e,i,"formTarget",f.formTarget,f,null)):(je(e,i,"encType",f.encType,f,null),je(e,i,"method",f.method,f,null),je(e,i,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(r);break}l=Us(""+l),e.setAttribute(r,l);break;case"onClick":l!=null&&(e.onclick=ca);break;case"onScroll":l!=null&&Ce("scroll",e);break;case"onScrollEnd":l!=null&&Ce("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));e.innerHTML=r}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}r=Us(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,""+l):e.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":l===!0?e.setAttribute(r,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,l):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(r,l):e.removeAttribute(r);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(r):e.setAttribute(r,l);break;case"popover":Ce("beforetoggle",e),Ce("toggle",e),Pt(e,"popover",l);break;case"xlinkActuate":Kt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Kt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Kt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Kt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Kt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Kt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Kt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Kt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Kt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Pt(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(r=ki.get(r)||r,Pt(e,r,l))}}function zh(e,i,r,l,f,d){switch(r){case"style":Li(e,l,d);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));e.innerHTML=r}}break;case"children":typeof l=="string"?ci(e,l):(typeof l=="number"||typeof l=="bigint")&&ci(e,""+l);break;case"onScroll":l!=null&&Ce("scroll",e);break;case"onScrollEnd":l!=null&&Ce("scrollend",e);break;case"onClick":l!=null&&(e.onclick=ca);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!R.hasOwnProperty(r))t:{if(r[0]==="o"&&r[1]==="n"&&(f=r.endsWith("Capture"),i=r.slice(2,f?r.length-7:void 0),d=e[Ln]||null,d=d!=null?d[r]:null,typeof d=="function"&&e.removeEventListener(i,d,f),typeof l=="function")){typeof d!="function"&&d!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(i,l,f);break t}r in e?e[r]=l:l===!0?e.setAttribute(r,""):Pt(e,r,l)}}}function In(e,i,r){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ce("error",e),Ce("load",e);var l=!1,f=!1,d;for(d in r)if(r.hasOwnProperty(d)){var y=r[d];if(y!=null)switch(d){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:je(e,i,d,y,r,null)}}f&&je(e,i,"srcSet",r.srcSet,r,null),l&&je(e,i,"src",r.src,r,null);return;case"input":Ce("invalid",e);var C=d=y=f=null,H=null,nt=null;for(l in r)if(r.hasOwnProperty(l)){var gt=r[l];if(gt!=null)switch(l){case"name":f=gt;break;case"type":y=gt;break;case"checked":H=gt;break;case"defaultChecked":nt=gt;break;case"value":d=gt;break;case"defaultValue":C=gt;break;case"children":case"dangerouslySetInnerHTML":if(gt!=null)throw Error(a(137,i));break;default:je(e,i,l,gt,r,null)}}Fn(e,d,C,H,nt,y,f,!1);return;case"select":Ce("invalid",e),l=y=d=null;for(f in r)if(r.hasOwnProperty(f)&&(C=r[f],C!=null))switch(f){case"value":d=C;break;case"defaultValue":y=C;break;case"multiple":l=C;default:je(e,i,f,C,r,null)}i=d,r=y,e.multiple=!!l,i!=null?Tn(e,!!l,i,!1):r!=null&&Tn(e,!!l,r,!0);return;case"textarea":Ce("invalid",e),d=f=l=null;for(y in r)if(r.hasOwnProperty(y)&&(C=r[y],C!=null))switch(y){case"value":l=C;break;case"defaultValue":f=C;break;case"children":d=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(a(91));break;default:je(e,i,y,C,r,null)}Ui(e,l,f,d);return;case"option":for(H in r)r.hasOwnProperty(H)&&(l=r[H],l!=null)&&(H==="selected"?e.selected=l&&typeof l!="function"&&typeof l!="symbol":je(e,i,H,l,r,null));return;case"dialog":Ce("beforetoggle",e),Ce("toggle",e),Ce("cancel",e),Ce("close",e);break;case"iframe":case"object":Ce("load",e);break;case"video":case"audio":for(l=0;l<nl.length;l++)Ce(nl[l],e);break;case"image":Ce("error",e),Ce("load",e);break;case"details":Ce("toggle",e);break;case"embed":case"source":case"link":Ce("error",e),Ce("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(nt in r)if(r.hasOwnProperty(nt)&&(l=r[nt],l!=null))switch(nt){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:je(e,i,nt,l,r,null)}return;default:if(He(i)){for(gt in r)r.hasOwnProperty(gt)&&(l=r[gt],l!==void 0&&zh(e,i,gt,l,r,void 0));return}}for(C in r)r.hasOwnProperty(C)&&(l=r[C],l!=null&&je(e,i,C,l,r,null))}function RM(e,i,r,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,d=null,y=null,C=null,H=null,nt=null,gt=null;for(ct in r){var xt=r[ct];if(r.hasOwnProperty(ct)&&xt!=null)switch(ct){case"checked":break;case"value":break;case"defaultValue":H=xt;default:l.hasOwnProperty(ct)||je(e,i,ct,null,l,xt)}}for(var lt in l){var ct=l[lt];if(xt=r[lt],l.hasOwnProperty(lt)&&(ct!=null||xt!=null))switch(lt){case"type":d=ct;break;case"name":f=ct;break;case"checked":nt=ct;break;case"defaultChecked":gt=ct;break;case"value":y=ct;break;case"defaultValue":C=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(a(137,i));break;default:ct!==xt&&je(e,i,lt,ct,l,xt)}}qt(e,y,C,H,nt,gt,d,f);return;case"select":ct=y=C=lt=null;for(d in r)if(H=r[d],r.hasOwnProperty(d)&&H!=null)switch(d){case"value":break;case"multiple":ct=H;default:l.hasOwnProperty(d)||je(e,i,d,null,l,H)}for(f in l)if(d=l[f],H=r[f],l.hasOwnProperty(f)&&(d!=null||H!=null))switch(f){case"value":lt=d;break;case"defaultValue":C=d;break;case"multiple":y=d;default:d!==H&&je(e,i,f,d,l,H)}i=C,r=y,l=ct,lt!=null?Tn(e,!!r,lt,!1):!!l!=!!r&&(i!=null?Tn(e,!!r,i,!0):Tn(e,!!r,r?[]:"",!1));return;case"textarea":ct=lt=null;for(C in r)if(f=r[C],r.hasOwnProperty(C)&&f!=null&&!l.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:je(e,i,C,null,l,f)}for(y in l)if(f=l[y],d=r[y],l.hasOwnProperty(y)&&(f!=null||d!=null))switch(y){case"value":lt=f;break;case"defaultValue":ct=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(a(91));break;default:f!==d&&je(e,i,y,f,l,d)}li(e,lt,ct);return;case"option":for(var Qt in r)lt=r[Qt],r.hasOwnProperty(Qt)&&lt!=null&&!l.hasOwnProperty(Qt)&&(Qt==="selected"?e.selected=!1:je(e,i,Qt,null,l,lt));for(H in l)lt=l[H],ct=r[H],l.hasOwnProperty(H)&&lt!==ct&&(lt!=null||ct!=null)&&(H==="selected"?e.selected=lt&&typeof lt!="function"&&typeof lt!="symbol":je(e,i,H,lt,l,ct));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var fe in r)lt=r[fe],r.hasOwnProperty(fe)&&lt!=null&&!l.hasOwnProperty(fe)&&je(e,i,fe,null,l,lt);for(nt in l)if(lt=l[nt],ct=r[nt],l.hasOwnProperty(nt)&&lt!==ct&&(lt!=null||ct!=null))switch(nt){case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(a(137,i));break;default:je(e,i,nt,lt,l,ct)}return;default:if(He(i)){for(var Qe in r)lt=r[Qe],r.hasOwnProperty(Qe)&&lt!==void 0&&!l.hasOwnProperty(Qe)&&zh(e,i,Qe,void 0,l,lt);for(gt in l)lt=l[gt],ct=r[gt],!l.hasOwnProperty(gt)||lt===ct||lt===void 0&&ct===void 0||zh(e,i,gt,lt,l,ct);return}}for(var Q in r)lt=r[Q],r.hasOwnProperty(Q)&&lt!=null&&!l.hasOwnProperty(Q)&&je(e,i,Q,null,l,lt);for(xt in l)lt=l[xt],ct=r[xt],!l.hasOwnProperty(xt)||lt===ct||lt==null&&ct==null||je(e,i,xt,lt,l,ct)}function Sv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function CM(){if(typeof performance.getEntriesByType=="function"){for(var e=0,i=0,r=performance.getEntriesByType("resource"),l=0;l<r.length;l++){var f=r[l],d=f.transferSize,y=f.initiatorType,C=f.duration;if(d&&C&&Sv(y)){for(y=0,C=f.responseEnd,l+=1;l<r.length;l++){var H=r[l],nt=H.startTime;if(nt>C)break;var gt=H.transferSize,xt=H.initiatorType;gt&&Sv(xt)&&(H=H.responseEnd,y+=gt*(H<C?1:(C-nt)/(H-nt)))}if(--l,i+=8*(d+y)/(f.duration/1e3),e++,10<e)break}}if(0<e)return i/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ih=null,Bh=null;function zc(e){return e.nodeType===9?e:e.ownerDocument}function Mv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function bv(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function Fh(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Hh=null;function DM(){var e=window.event;return e&&e.type==="popstate"?e===Hh?!1:(Hh=e,!0):(Hh=null,!1)}var Ev=typeof setTimeout=="function"?setTimeout:void 0,NM=typeof clearTimeout=="function"?clearTimeout:void 0,Tv=typeof Promise=="function"?Promise:void 0,UM=typeof queueMicrotask=="function"?queueMicrotask:typeof Tv<"u"?function(e){return Tv.resolve(null).then(e).catch(LM)}:Ev;function LM(e){setTimeout(function(){throw e})}function ss(e){return e==="head"}function Av(e,i){var r=i,l=0;do{var f=r.nextSibling;if(e.removeChild(r),f&&f.nodeType===8)if(r=f.data,r==="/$"||r==="/&"){if(l===0){e.removeChild(f),kr(i);return}l--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")l++;else if(r==="html")al(e.ownerDocument.documentElement);else if(r==="head"){r=e.ownerDocument.head,al(r);for(var d=r.firstChild;d;){var y=d.nextSibling,C=d.nodeName;d[Ba]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&d.rel.toLowerCase()==="stylesheet"||r.removeChild(d),d=y}}else r==="body"&&al(e.ownerDocument.body);r=f}while(r);kr(i)}function wv(e,i){var r=e;e=0;do{var l=r.nextSibling;if(r.nodeType===1?i?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(i?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(e===0)break;e--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||e++;r=l}while(r)}function Gh(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var r=i;switch(i=i.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":Gh(r),Fa(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}e.removeChild(r)}}function OM(e,i,r,l){for(;e.nodeType===1;){var f=r;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Ba])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==f.rel||e.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||e.getAttribute("title")!==(f.title==null?null:f.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(f.src==null?null:f.src)||e.getAttribute("type")!==(f.type==null?null:f.type)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var d=f.name==null?null:""+f.name;if(f.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=Ai(e.nextSibling),e===null)break}return null}function PM(e,i,r){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!r||(e=Ai(e.nextSibling),e===null))return null;return e}function Rv(e,i){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=Ai(e.nextSibling),e===null))return null;return e}function Vh(e){return e.data==="$?"||e.data==="$~"}function kh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function zM(e,i){var r=e.ownerDocument;if(e.data==="$~")e._reactRetry=i;else if(e.data!=="$?"||r.readyState!=="loading")i();else{var l=function(){i(),r.removeEventListener("DOMContentLoaded",l)};r.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ai(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return e}var Xh=null;function Cv(e){e=e.nextSibling;for(var i=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"||r==="/&"){if(i===0)return Ai(e.nextSibling);i--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||i++}e=e.nextSibling}return null}function Dv(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(i===0)return e;i--}else r!=="/$"&&r!=="/&"||i++}e=e.previousSibling}return null}function Nv(e,i,r){switch(i=zc(r),e){case"html":if(e=i.documentElement,!e)throw Error(a(452));return e;case"head":if(e=i.head,!e)throw Error(a(453));return e;case"body":if(e=i.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function al(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Fa(e)}var wi=new Map,Uv=new Set;function Ic(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ta=F.d;F.d={f:IM,r:BM,D:FM,C:HM,L:GM,m:VM,X:XM,S:kM,M:WM};function IM(){var e=Ta.f(),i=Rc();return e||i}function BM(e){var i=la(e);i!==null&&i.tag===5&&i.type==="form"?Kg(i):Ta.r(e)}var Hr=typeof document>"u"?null:document;function Lv(e,i,r){var l=Hr;if(l&&typeof i=="string"&&i){var f=We(i);f='link[rel="'+e+'"][href="'+f+'"]',typeof r=="string"&&(f+='[crossorigin="'+r+'"]'),Uv.has(f)||(Uv.add(f),e={rel:e,crossOrigin:r,href:i},l.querySelector(f)===null&&(i=l.createElement("link"),In(i,"link",e),xn(i),l.head.appendChild(i)))}}function FM(e){Ta.D(e),Lv("dns-prefetch",e,null)}function HM(e,i){Ta.C(e,i),Lv("preconnect",e,i)}function GM(e,i,r){Ta.L(e,i,r);var l=Hr;if(l&&e&&i){var f='link[rel="preload"][as="'+We(i)+'"]';i==="image"&&r&&r.imageSrcSet?(f+='[imagesrcset="'+We(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(f+='[imagesizes="'+We(r.imageSizes)+'"]')):f+='[href="'+We(e)+'"]';var d=f;switch(i){case"style":d=Gr(e);break;case"script":d=Vr(e)}wi.has(d)||(e=_({rel:"preload",href:i==="image"&&r&&r.imageSrcSet?void 0:e,as:i},r),wi.set(d,e),l.querySelector(f)!==null||i==="style"&&l.querySelector(sl(d))||i==="script"&&l.querySelector(rl(d))||(i=l.createElement("link"),In(i,"link",e),xn(i),l.head.appendChild(i)))}}function VM(e,i){Ta.m(e,i);var r=Hr;if(r&&e){var l=i&&typeof i.as=="string"?i.as:"script",f='link[rel="modulepreload"][as="'+We(l)+'"][href="'+We(e)+'"]',d=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Vr(e)}if(!wi.has(d)&&(e=_({rel:"modulepreload",href:e},i),wi.set(d,e),r.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(rl(d)))return}l=r.createElement("link"),In(l,"link",e),xn(l),r.head.appendChild(l)}}}function kM(e,i,r){Ta.S(e,i,r);var l=Hr;if(l&&e){var f=Ha(l).hoistableStyles,d=Gr(e);i=i||"default";var y=f.get(d);if(!y){var C={loading:0,preload:null};if(y=l.querySelector(sl(d)))C.loading=5;else{e=_({rel:"stylesheet",href:e,"data-precedence":i},r),(r=wi.get(d))&&Wh(e,r);var H=y=l.createElement("link");xn(H),In(H,"link",e),H._p=new Promise(function(nt,gt){H.onload=nt,H.onerror=gt}),H.addEventListener("load",function(){C.loading|=1}),H.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Bc(y,i,l)}y={type:"stylesheet",instance:y,count:1,state:C},f.set(d,y)}}}function XM(e,i){Ta.X(e,i);var r=Hr;if(r&&e){var l=Ha(r).hoistableScripts,f=Vr(e),d=l.get(f);d||(d=r.querySelector(rl(f)),d||(e=_({src:e,async:!0},i),(i=wi.get(f))&&qh(e,i),d=r.createElement("script"),xn(d),In(d,"link",e),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(f,d))}}function WM(e,i){Ta.M(e,i);var r=Hr;if(r&&e){var l=Ha(r).hoistableScripts,f=Vr(e),d=l.get(f);d||(d=r.querySelector(rl(f)),d||(e=_({src:e,async:!0,type:"module"},i),(i=wi.get(f))&&qh(e,i),d=r.createElement("script"),xn(d),In(d,"link",e),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(f,d))}}function Ov(e,i,r,l){var f=(f=st.current)?Ic(f):null;if(!f)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(i=Gr(r.href),r=Ha(f).hoistableStyles,l=r.get(i),l||(l={type:"style",instance:null,count:0,state:null},r.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){e=Gr(r.href);var d=Ha(f).hoistableStyles,y=d.get(e);if(y||(f=f.ownerDocument||f,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,y),(d=f.querySelector(sl(e)))&&!d._p&&(y.instance=d,y.state.loading=5),wi.has(e)||(r={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},wi.set(e,r),d||qM(f,e,r,y.state))),i&&l===null)throw Error(a(528,""));return y}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=r.async,r=r.src,typeof r=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=Vr(r),r=Ha(f).hoistableScripts,l=r.get(i),l||(l={type:"script",instance:null,count:0,state:null},r.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Gr(e){return'href="'+We(e)+'"'}function sl(e){return'link[rel="stylesheet"]['+e+"]"}function Pv(e){return _({},e,{"data-precedence":e.precedence,precedence:null})}function qM(e,i,r,l){e.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=e.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),In(i,"link",r),xn(i),e.head.appendChild(i))}function Vr(e){return'[src="'+We(e)+'"]'}function rl(e){return"script[async]"+e}function zv(e,i,r){if(i.count++,i.instance===null)switch(i.type){case"style":var l=e.querySelector('style[data-href~="'+We(r.href)+'"]');if(l)return i.instance=l,xn(l),l;var f=_({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),xn(l),In(l,"style",f),Bc(l,r.precedence,e),i.instance=l;case"stylesheet":f=Gr(r.href);var d=e.querySelector(sl(f));if(d)return i.state.loading|=4,i.instance=d,xn(d),d;l=Pv(r),(f=wi.get(f))&&Wh(l,f),d=(e.ownerDocument||e).createElement("link"),xn(d);var y=d;return y._p=new Promise(function(C,H){y.onload=C,y.onerror=H}),In(d,"link",l),i.state.loading|=4,Bc(d,r.precedence,e),i.instance=d;case"script":return d=Vr(r.src),(f=e.querySelector(rl(d)))?(i.instance=f,xn(f),f):(l=r,(f=wi.get(d))&&(l=_({},r),qh(l,f)),e=e.ownerDocument||e,f=e.createElement("script"),xn(f),In(f,"link",l),e.head.appendChild(f),i.instance=f);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,Bc(l,r.precedence,e));return i.instance}function Bc(e,i,r){for(var l=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,d=f,y=0;y<l.length;y++){var C=l[y];if(C.dataset.precedence===i)d=C;else if(d!==f)break}d?d.parentNode.insertBefore(e,d.nextSibling):(i=r.nodeType===9?r.head:r,i.insertBefore(e,i.firstChild))}function Wh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function qh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var Fc=null;function Iv(e,i,r){if(Fc===null){var l=new Map,f=Fc=new Map;f.set(r,l)}else f=Fc,l=f.get(r),l||(l=new Map,f.set(r,l));if(l.has(e))return l;for(l.set(e,null),r=r.getElementsByTagName(e),f=0;f<r.length;f++){var d=r[f];if(!(d[Ba]||d[_n]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var y=d.getAttribute(i)||"";y=e+y;var C=l.get(y);C?C.push(d):l.set(y,[d])}}return l}function Bv(e,i,r){e=e.ownerDocument||e,e.head.insertBefore(r,i==="title"?e.querySelector("head > title"):null)}function YM(e,i,r){if(r===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;return i.rel==="stylesheet"?(e=i.disabled,typeof i.precedence=="string"&&e==null):!0;case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function Fv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ZM(e,i,r,l){if(r.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var f=Gr(l.href),d=i.querySelector(sl(f));if(d){i=d._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(e.count++,e=Hc.bind(e),i.then(e,e)),r.state.loading|=4,r.instance=d,xn(d);return}d=i.ownerDocument||i,l=Pv(l),(f=wi.get(f))&&Wh(l,f),d=d.createElement("link"),xn(d);var y=d;y._p=new Promise(function(C,H){y.onload=C,y.onerror=H}),In(d,"link",l),r.instance=d}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(e.count++,r=Hc.bind(e),i.addEventListener("load",r),i.addEventListener("error",r))}}var Yh=0;function KM(e,i){return e.stylesheets&&e.count===0&&Vc(e,e.stylesheets),0<e.count||0<e.imgCount?function(r){var l=setTimeout(function(){if(e.stylesheets&&Vc(e,e.stylesheets),e.unsuspend){var d=e.unsuspend;e.unsuspend=null,d()}},6e4+i);0<e.imgBytes&&Yh===0&&(Yh=62500*CM());var f=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Vc(e,e.stylesheets),e.unsuspend)){var d=e.unsuspend;e.unsuspend=null,d()}},(e.imgBytes>Yh?50:800)+i);return e.unsuspend=r,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(f)}}:null}function Hc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Vc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Gc=null;function Vc(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Gc=new Map,i.forEach(JM,e),Gc=null,Hc.call(e))}function JM(e,i){if(!(i.state.loading&4)){var r=Gc.get(e);if(r)var l=r.get(null);else{r=new Map,Gc.set(e,r);for(var f=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<f.length;d++){var y=f[d];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(r.set(y.dataset.precedence,y),l=y)}l&&r.set(null,l)}f=i.instance,y=f.getAttribute("data-precedence"),d=r.get(y)||l,d===l&&r.set(null,f),r.set(y,f),this.count++,l=Hc.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),d?d.parentNode.insertBefore(f,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(f,e.firstChild)),i.state.loading|=4}}var ol={$$typeof:N,Provider:null,Consumer:null,_currentValue:Y,_currentValue2:Y,_threadCount:0};function jM(e,i,r,l,f,d,y,C,H){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=$t(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$t(0),this.hiddenUpdates=$t(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=d,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.incompleteTransitions=new Map}function Hv(e,i,r,l,f,d,y,C,H,nt,gt,xt){return e=new jM(e,i,r,y,H,nt,gt,xt,C),i=1,d===!0&&(i|=24),d=fi(3,null,null,i),e.current=d,d.stateNode=e,i=Af(),i.refCount++,e.pooledCache=i,i.refCount++,d.memoizedState={element:l,isDehydrated:r,cache:i},Df(d),e}function Gv(e){return e?(e=xr,e):xr}function Vv(e,i,r,l,f,d){f=Gv(f),l.context===null?l.context=f:l.pendingContext=f,l=Za(i),l.payload={element:r},d=d===void 0?null:d,d!==null&&(l.callback=d),r=Ka(e,l,i),r!==null&&(ni(r,e,i),Fo(r,e,i))}function kv(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<i?r:i}}function Zh(e,i){kv(e,i),(e=e.alternate)&&kv(e,i)}function Xv(e){if(e.tag===13||e.tag===31){var i=zs(e,67108864);i!==null&&ni(i,e,67108864),Zh(e,67108864)}}function Wv(e){if(e.tag===13||e.tag===31){var i=gi();i=So(i);var r=zs(e,i);r!==null&&ni(r,e,i),Zh(e,i)}}var kc=!0;function QM(e,i,r,l){var f=z.T;z.T=null;var d=F.p;try{F.p=2,Kh(e,i,r,l)}finally{F.p=d,z.T=f}}function $M(e,i,r,l){var f=z.T;z.T=null;var d=F.p;try{F.p=8,Kh(e,i,r,l)}finally{F.p=d,z.T=f}}function Kh(e,i,r,l){if(kc){var f=Jh(l);if(f===null)Ph(e,i,l,Xc,r),Yv(e,l);else if(eb(f,e,i,r,l))l.stopPropagation();else if(Yv(e,l),i&4&&-1<tb.indexOf(e)){for(;f!==null;){var d=la(f);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var y=Dt(d.pendingLanes);if(y!==0){var C=d;for(C.pendingLanes|=2,C.entangledLanes|=2;y;){var H=1<<31-Wt(y);C.entanglements[1]|=H,y&=~H}Yi(d),(Fe&6)===0&&(Ac=xe()+500,el(0))}}break;case 31:case 13:C=zs(d,2),C!==null&&ni(C,d,2),Rc(),Zh(d,2)}if(d=Jh(l),d===null&&Ph(e,i,l,Xc,r),d===f)break;f=d}f!==null&&l.stopPropagation()}else Ph(e,i,l,null,r)}}function Jh(e){return e=ju(e),jh(e)}var Xc=null;function jh(e){if(Xc=null,e=oa(e),e!==null){var i=c(e);if(i===null)e=null;else{var r=i.tag;if(r===13){if(e=u(i),e!==null)return e;e=null}else if(r===31){if(e=h(i),e!==null)return e;e=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return Xc=e,null}function qv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Te()){case D:return 2;case E:return 8;case $:case rt:return 32;case ht:return 268435456;default:return 32}default:return 32}}var Qh=!1,rs=null,os=null,ls=null,ll=new Map,cl=new Map,cs=[],tb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Yv(e,i){switch(e){case"focusin":case"focusout":rs=null;break;case"dragenter":case"dragleave":os=null;break;case"mouseover":case"mouseout":ls=null;break;case"pointerover":case"pointerout":ll.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":cl.delete(i.pointerId)}}function ul(e,i,r,l,f,d){return e===null||e.nativeEvent!==d?(e={blockedOn:i,domEventName:r,eventSystemFlags:l,nativeEvent:d,targetContainers:[f]},i!==null&&(i=la(i),i!==null&&Xv(i)),e):(e.eventSystemFlags|=l,i=e.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),e)}function eb(e,i,r,l,f){switch(i){case"focusin":return rs=ul(rs,e,i,r,l,f),!0;case"dragenter":return os=ul(os,e,i,r,l,f),!0;case"mouseover":return ls=ul(ls,e,i,r,l,f),!0;case"pointerover":var d=f.pointerId;return ll.set(d,ul(ll.get(d)||null,e,i,r,l,f)),!0;case"gotpointercapture":return d=f.pointerId,cl.set(d,ul(cl.get(d)||null,e,i,r,l,f)),!0}return!1}function Zv(e){var i=oa(e.target);if(i!==null){var r=c(i);if(r!==null){if(i=r.tag,i===13){if(i=u(r),i!==null){e.blockedOn=i,hr(e.priority,function(){Wv(r)});return}}else if(i===31){if(i=h(r),i!==null){e.blockedOn=i,hr(e.priority,function(){Wv(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Wc(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var r=Jh(e.nativeEvent);if(r===null){r=e.nativeEvent;var l=new r.constructor(r.type,r);Ju=l,r.target.dispatchEvent(l),Ju=null}else return i=la(r),i!==null&&Xv(i),e.blockedOn=r,!1;i.shift()}return!0}function Kv(e,i,r){Wc(e)&&r.delete(i)}function nb(){Qh=!1,rs!==null&&Wc(rs)&&(rs=null),os!==null&&Wc(os)&&(os=null),ls!==null&&Wc(ls)&&(ls=null),ll.forEach(Kv),cl.forEach(Kv)}function qc(e,i){e.blockedOn===i&&(e.blockedOn=null,Qh||(Qh=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,nb)))}var Yc=null;function Jv(e){Yc!==e&&(Yc=e,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Yc===e&&(Yc=null);for(var i=0;i<e.length;i+=3){var r=e[i],l=e[i+1],f=e[i+2];if(typeof l!="function"){if(jh(l||r)===null)continue;break}var d=la(r);d!==null&&(e.splice(i,3),i-=3,Jf(d,{pending:!0,data:f,method:r.method,action:l},l,f))}}))}function kr(e){function i(H){return qc(H,e)}rs!==null&&qc(rs,e),os!==null&&qc(os,e),ls!==null&&qc(ls,e),ll.forEach(i),cl.forEach(i);for(var r=0;r<cs.length;r++){var l=cs[r];l.blockedOn===e&&(l.blockedOn=null)}for(;0<cs.length&&(r=cs[0],r.blockedOn===null);)Zv(r),r.blockedOn===null&&cs.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(l=0;l<r.length;l+=3){var f=r[l],d=r[l+1],y=f[Ln]||null;if(typeof d=="function")y||Jv(r);else if(y){var C=null;if(d&&d.hasAttribute("formAction")){if(f=d,y=d[Ln]||null)C=y.formAction;else if(jh(f)!==null)continue}else C=y.action;typeof C=="function"?r[l+1]=C:(r.splice(l,3),l-=3),Jv(r)}}}function jv(){function e(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(y){return f=y})},focusReset:"manual",scroll:"manual"})}function i(){f!==null&&(f(),f=null),l||setTimeout(r,20)}function r(){if(!l&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,f=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(r,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),f!==null&&(f(),f=null)}}}function $h(e){this._internalRoot=e}Zc.prototype.render=$h.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(a(409));var r=i.current,l=gi();Vv(r,l,e,i,null,null)},Zc.prototype.unmount=$h.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;Vv(e.current,2,null,e,null,null),Rc(),i[Jn]=null}};function Zc(e){this._internalRoot=e}Zc.prototype.unstable_scheduleHydration=function(e){if(e){var i=bo();e={blockedOn:null,target:e,priority:i};for(var r=0;r<cs.length&&i!==0&&i<cs[r].priority;r++);cs.splice(r,0,e),r===0&&Zv(e)}};var Qv=t.version;if(Qv!=="19.2.8")throw Error(a(527,Qv,"19.2.8"));F.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=p(i),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var ib={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Kc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Kc.isDisabled&&Kc.supportsFiber)try{ft=Kc.inject(ib),pt=Kc}catch{}}return hl.createRoot=function(e,i){if(!o(e))throw Error(a(299));var r=!1,l="",f=s0,d=r0,y=o0;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(f=i.onUncaughtError),i.onCaughtError!==void 0&&(d=i.onCaughtError),i.onRecoverableError!==void 0&&(y=i.onRecoverableError)),i=Hv(e,1,!1,null,null,r,l,null,f,d,y,jv),e[Jn]=i.current,Oh(e),new $h(i)},hl.hydrateRoot=function(e,i,r){if(!o(e))throw Error(a(299));var l=!1,f="",d=s0,y=r0,C=o0,H=null;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onUncaughtError!==void 0&&(d=r.onUncaughtError),r.onCaughtError!==void 0&&(y=r.onCaughtError),r.onRecoverableError!==void 0&&(C=r.onRecoverableError),r.formState!==void 0&&(H=r.formState)),i=Hv(e,1,!0,i,r??null,l,f,H,d,y,C,jv),i.context=Gv(null),r=i.current,l=gi(),l=So(l),f=Za(l),f.callback=null,Ka(r,f,l),r=l,i.current.lanes=r,Zt(i,r),Yi(i),e[Jn]=i.current,Oh(e),new Zc(i)},hl.version="19.2.8",hl}var l_;function db(){if(l_)return nd.exports;l_=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),nd.exports=hb(),nd.exports}var pb=db();const c_="DigitalGears",Rs=.3,fn=.5,mb=[8,12,16,24,32],kn=12,gb=1,kd=1.1,vb=.02,u_=.06,_b=1.2,xb=.2,yb=4,en={gear:["#ef5f5f","#4fa3f0","#f5b23c","#5fc98a","#a97ce8","#f07ec0"],compound:"#ff8a3d",bevel:"#37bfc0",pulley:"#8c6ff0",belt:"#3d4757",crank:"#2f3b4c",crankHandle:"#f5d33c",hub:"#33404f",table:"#f4f7fa",grid:"#c3d3e2",background:"#eaf4fb",highlight:"#ffe066",invalid:"#ff5252",jam:"#ff8a80"},Ri={unlocked:"digitalgears.unlocked",builds:"digitalgears.builds",lessonProgress:"digitalgears.lessonProgress",settings:"digitalgears.settings",draft:"digitalgears.draft"},Xd=1,Jt={appName:c_,tagline:"Oficina de engrenagens",paywall:{titulo:`Bem-vindo à ${c_}!`,subtitulo:"Monte máquinas de engrenagens em 3D e veja elas funcionarem.",bullets:["Engrenagens, eixos duplos, cônicas, polias e correias","Uma lição nova por dia, com desafios de verdade","Modo livre: mesa vazia, invente o que quiser"],comprar:"Desbloquear tudo",comprando:"Desbloqueando…",restaurar:"Já comprei",compraUnica:"Compra única. Sem assinatura.",aviso:"Nesta versão de desenvolvimento a compra é simulada: nada é cobrado e o desbloqueio fica só neste aparelho.",semCompra:"Não achamos uma compra neste aparelho."},menu:{licaoDoDia:"Lição do dia",modoLivre:"Modo livre",voltar:"Voltar",concluida:"Concluída",bloqueada:"Termine a anterior",hoje:"Hoje"},hud:{brincar:"Brincar",pausar:"Pausar",velocidade:"Velocidade",mover:"Mover",manivela:"Manivela",correia:"Correia",apagar:"Apagar",limpar:"Limpar mesa",confirmarLimpar:"Limpar tudo?",salvar:"Salvar",abrir:"Abrir",som:"Som",ligado:"ligado",desligado:"desligado",menu:"Menu",menuPrincipal:"Lições e modos",pecas:"Peças",esconderPecas:"Esconder peças",enquadrar:"Centralizar",ferramentas:"Ferramentas",faltaManivela:"Primeiro escolha a Manivela e toque numa engrenagem."},travou:{titulo:"A máquina travou! 🛑",motivo:"Um círculo de engrenagens não consegue girar. Tire uma peça."},licao:{objetivo:"Desafio",verDica:"Ver dica",recomecar:"Recomeçar",proxima:"Próxima lição",conseguiu:"Você conseguiu! 🎉",jaFeita:"Você já tinha resolvido esta. Boa!",sair:"Outras lições",minimizar:"Esconder o desafio"},livre:{minhasMaquinas:"Minhas máquinas",nenhuma:"Nenhuma máquina salva ainda.",nome:"Nome da máquina",salvar:"Salvar",abrir:"Abrir",apagar:"Apagar",confirmarApagar:"Apagar?",cancelar:"Cancelar"},dicas:{comecar:"Toque numa peça para colocar na mesa.",gestos:"Um dedo gira a mesa. Dois dedos movem, aproximam e giram.",manivela:"Agora escolha a Manivela e toque numa engrenagem.",instalar:"No iPad, toque em Compartilhar e em Adicionar à Tela de Início: o app abre em tela cheia e suas máquinas ficam guardadas."}};const Zp="185",Sb=0,f_=1,Mb=2,Tu=1,Qx=2,Ml=3,Es=0,ai=1,Na=2,Oa=0,ro=1,h_=2,d_=3,p_=4,bb=5,er=100,Eb=101,Tb=102,Ab=103,wb=104,Rb=200,Cb=201,Db=202,Nb=203,Wd=204,qd=205,Ub=206,Lb=207,Ob=208,Pb=209,zb=210,Ib=211,Bb=212,Fb=213,Hb=214,Yd=0,Zd=1,Kd=2,co=3,Jd=4,jd=5,Qd=6,$d=7,$x=0,Gb=1,Vb=2,ea=0,ty=1,ey=2,ny=3,iy=4,ay=5,sy=6,ry=7,oy=300,sr=301,uo=302,rd=303,od=304,ku=306,tp=1e3,Ua=1001,ep=1002,Bn=1003,kb=1004,Jc=1005,Xn=1006,ld=1007,ir=1008,xi=1009,ly=1010,cy=1011,Dl=1012,Kp=1013,aa=1014,Qi=1015,za=1016,Jp=1017,jp=1018,Nl=1020,uy=35902,fy=35899,hy=1021,dy=1022,Gi=1023,Ia=1026,ar=1027,py=1028,Qp=1029,rr=1030,$p=1031,tm=1033,Au=33776,wu=33777,Ru=33778,Cu=33779,np=35840,ip=35841,ap=35842,sp=35843,rp=36196,op=37492,lp=37496,cp=37488,up=37489,Lu=37490,fp=37491,hp=37808,dp=37809,pp=37810,mp=37811,gp=37812,vp=37813,_p=37814,xp=37815,yp=37816,Sp=37817,Mp=37818,bp=37819,Ep=37820,Tp=37821,Ap=36492,wp=36494,Rp=36495,Cp=36283,Dp=36284,Ou=36285,Np=36286,Xb=3200,Up=0,Wb=1,xs="",Di="srgb",Pu="srgb-linear",zu="linear",Ke="srgb",Xr=7680,m_=519,qb=512,Yb=513,Zb=514,em=515,Kb=516,Jb=517,nm=518,jb=519,g_=35044,v_="300 es",$i=2e3,Ul=2001;function Qb(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Iu(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $b(){const s=Iu("canvas");return s.style.display="block",s}const __={};function x_(...s){const t="THREE."+s.shift();console.log(t,...s)}function my(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const n=s[1];n&&n.isStackTrace?s[0]+=" "+n.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function he(...s){s=my(s);const t="THREE."+s.shift();{const n=s[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...s)}}function Oe(...s){s=my(s);const t="THREE."+s.shift();{const n=s[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...s)}}function oo(...s){const t=s.join(" ");t in __||(__[t]=!0,he(...s))}function tE(s,t,n){return new Promise(function(a,o){function c(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:a()}}setTimeout(c,n)})}const eE={[Yd]:Zd,[Kd]:Qd,[Jd]:$d,[co]:jd,[Zd]:Yd,[Qd]:Kd,[$d]:Jd,[jd]:co};class cr{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(n)===-1&&a[t].push(n)}hasEventListener(t,n){const a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(n)!==-1}removeEventListener(t,n){const a=this._listeners;if(a===void 0)return;const o=a[t];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const a=n[t.type];if(a!==void 0){t.target=this;const o=a.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,t);t.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let y_=1234567;const Tl=Math.PI/180,Ll=180/Math.PI;function ur(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Gn[s&255]+Gn[s>>8&255]+Gn[s>>16&255]+Gn[s>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[n&63|128]+Gn[n>>8&255]+"-"+Gn[n>>16&255]+Gn[n>>24&255]+Gn[a&255]+Gn[a>>8&255]+Gn[a>>16&255]+Gn[a>>24&255]).toLowerCase()}function Ae(s,t,n){return Math.max(t,Math.min(n,s))}function im(s,t){return(s%t+t)%t}function nE(s,t,n,a,o){return a+(s-t)*(o-a)/(n-t)}function iE(s,t,n){return s!==t?(n-s)/(t-s):0}function Al(s,t,n){return(1-n)*s+n*t}function aE(s,t,n,a){return Al(s,t,1-Math.exp(-n*a))}function sE(s,t=1){return t-Math.abs(im(s,t*2)-t)}function rE(s,t,n){return s<=t?0:s>=n?1:(s=(s-t)/(n-t),s*s*(3-2*s))}function oE(s,t,n){return s<=t?0:s>=n?1:(s=(s-t)/(n-t),s*s*s*(s*(s*6-15)+10))}function lE(s,t){return s+Math.floor(Math.random()*(t-s+1))}function cE(s,t){return s+Math.random()*(t-s)}function uE(s){return s*(.5-Math.random())}function fE(s){s!==void 0&&(y_=s);let t=y_+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hE(s){return s*Tl}function dE(s){return s*Ll}function pE(s){return(s&s-1)===0&&s!==0}function mE(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function gE(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vE(s,t,n,a,o){const c=Math.cos,u=Math.sin,h=c(n/2),m=u(n/2),p=c((t+a)/2),g=u((t+a)/2),_=c((t-a)/2),v=u((t-a)/2),x=c((a-t)/2),b=u((a-t)/2);switch(o){case"XYX":s.set(h*g,m*_,m*v,h*p);break;case"YZY":s.set(m*v,h*g,m*_,h*p);break;case"ZXZ":s.set(m*_,m*v,h*g,h*p);break;case"XZX":s.set(h*g,m*b,m*x,h*p);break;case"YXY":s.set(m*x,h*g,m*b,h*p);break;case"ZYZ":s.set(m*b,m*x,h*g,h*p);break;default:he("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function ao(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function qn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Ts={DEG2RAD:Tl,RAD2DEG:Ll,generateUUID:ur,clamp:Ae,euclideanModulo:im,mapLinear:nE,inverseLerp:iE,lerp:Al,damp:aE,pingpong:sE,smoothstep:rE,smootherstep:oE,randInt:lE,randFloat:cE,randFloatSpread:uE,seededRandom:fE,degToRad:hE,radToDeg:dE,isPowerOfTwo:pE,ceilPowerOfTwo:mE,floorPowerOfTwo:gE,setQuaternionFromProperEuler:vE,normalize:qn,denormalize:ao},gm=class gm{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,a=this.y,o=t.elements;return this.x=o[0]*n+o[3]*a+o[6],this.y=o[1]*n+o[4]*a+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Ae(this.x,t.x,n.x),this.y=Ae(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Ae(this.x,t,n),this.y=Ae(this.y,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ae(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(Ae(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y;return n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const a=Math.cos(n),o=Math.sin(n),c=this.x-t.x,u=this.y-t.y;return this.x=c*a-u*o+t.x,this.y=c*o+u*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gm.prototype.isVector2=!0;let zt=gm;class ii{constructor(t=0,n=0,a=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=a,this._w=o}static slerpFlat(t,n,a,o,c,u,h){let m=a[o+0],p=a[o+1],g=a[o+2],_=a[o+3],v=c[u+0],x=c[u+1],b=c[u+2],w=c[u+3];if(_!==w||m!==v||p!==x||g!==b){let M=m*v+p*x+g*b+_*w;M<0&&(v=-v,x=-x,b=-b,w=-w,M=-M);let S=1-h;if(M<.9995){const B=Math.acos(M),N=Math.sin(B);S=Math.sin(S*B)/N,h=Math.sin(h*B)/N,m=m*S+v*h,p=p*S+x*h,g=g*S+b*h,_=_*S+w*h}else{m=m*S+v*h,p=p*S+x*h,g=g*S+b*h,_=_*S+w*h;const B=1/Math.sqrt(m*m+p*p+g*g+_*_);m*=B,p*=B,g*=B,_*=B}}t[n]=m,t[n+1]=p,t[n+2]=g,t[n+3]=_}static multiplyQuaternionsFlat(t,n,a,o,c,u){const h=a[o],m=a[o+1],p=a[o+2],g=a[o+3],_=c[u],v=c[u+1],x=c[u+2],b=c[u+3];return t[n]=h*b+g*_+m*x-p*v,t[n+1]=m*b+g*v+p*_-h*x,t[n+2]=p*b+g*x+h*v-m*_,t[n+3]=g*b-h*_-m*v-p*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,a,o){return this._x=t,this._y=n,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const a=t._x,o=t._y,c=t._z,u=t._order,h=Math.cos,m=Math.sin,p=h(a/2),g=h(o/2),_=h(c/2),v=m(a/2),x=m(o/2),b=m(c/2);switch(u){case"XYZ":this._x=v*g*_+p*x*b,this._y=p*x*_-v*g*b,this._z=p*g*b+v*x*_,this._w=p*g*_-v*x*b;break;case"YXZ":this._x=v*g*_+p*x*b,this._y=p*x*_-v*g*b,this._z=p*g*b-v*x*_,this._w=p*g*_+v*x*b;break;case"ZXY":this._x=v*g*_-p*x*b,this._y=p*x*_+v*g*b,this._z=p*g*b+v*x*_,this._w=p*g*_-v*x*b;break;case"ZYX":this._x=v*g*_-p*x*b,this._y=p*x*_+v*g*b,this._z=p*g*b-v*x*_,this._w=p*g*_+v*x*b;break;case"YZX":this._x=v*g*_+p*x*b,this._y=p*x*_+v*g*b,this._z=p*g*b-v*x*_,this._w=p*g*_-v*x*b;break;case"XZY":this._x=v*g*_-p*x*b,this._y=p*x*_-v*g*b,this._z=p*g*b+v*x*_,this._w=p*g*_+v*x*b;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const a=n/2,o=Math.sin(a);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,a=n[0],o=n[4],c=n[8],u=n[1],h=n[5],m=n[9],p=n[2],g=n[6],_=n[10],v=a+h+_;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(g-m)*x,this._y=(c-p)*x,this._z=(u-o)*x}else if(a>h&&a>_){const x=2*Math.sqrt(1+a-h-_);this._w=(g-m)/x,this._x=.25*x,this._y=(o+u)/x,this._z=(c+p)/x}else if(h>_){const x=2*Math.sqrt(1+h-a-_);this._w=(c-p)/x,this._x=(o+u)/x,this._y=.25*x,this._z=(m+g)/x}else{const x=2*Math.sqrt(1+_-a-h);this._w=(u-o)/x,this._x=(c+p)/x,this._y=(m+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let a=t.dot(n)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,n){const a=this.angleTo(t);if(a===0)return this;const o=Math.min(1,n/a);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const a=t._x,o=t._y,c=t._z,u=t._w,h=n._x,m=n._y,p=n._z,g=n._w;return this._x=a*g+u*h+o*p-c*m,this._y=o*g+u*m+c*h-a*p,this._z=c*g+u*p+a*m-o*h,this._w=u*g-a*h-o*m-c*p,this._onChangeCallback(),this}slerp(t,n){let a=t._x,o=t._y,c=t._z,u=t._w,h=this.dot(t);h<0&&(a=-a,o=-o,c=-c,u=-u,h=-h);let m=1-n;if(h<.9995){const p=Math.acos(h),g=Math.sin(p);m=Math.sin(m*p)/g,n=Math.sin(n*p)/g,this._x=this._x*m+a*n,this._y=this._y*m+o*n,this._z=this._z*m+c*n,this._w=this._w*m+u*n,this._onChangeCallback()}else this._x=this._x*m+a*n,this._y=this._y*m+o*n,this._z=this._z*m+c*n,this._w=this._w*m+u*n,this.normalize();return this}slerpQuaternions(t,n,a){return this.copy(t).slerp(n,a)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(o*Math.sin(t),o*Math.cos(t),c*Math.sin(n),c*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vm=class vm{constructor(t=0,n=0,a=0){this.x=t,this.y=n,this.z=a}set(t,n,a){return a===void 0&&(a=this.z),this.x=t,this.y=n,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(S_.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(S_.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[3]*a+c[6]*o,this.y=c[1]*n+c[4]*a+c[7]*o,this.z=c[2]*n+c[5]*a+c[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=t.elements,u=1/(c[3]*n+c[7]*a+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*a+c[8]*o+c[12])*u,this.y=(c[1]*n+c[5]*a+c[9]*o+c[13])*u,this.z=(c[2]*n+c[6]*a+c[10]*o+c[14])*u,this}applyQuaternion(t){const n=this.x,a=this.y,o=this.z,c=t.x,u=t.y,h=t.z,m=t.w,p=2*(u*o-h*a),g=2*(h*n-c*o),_=2*(c*a-u*n);return this.x=n+m*p+u*_-h*g,this.y=a+m*g+h*p-c*_,this.z=o+m*_+c*g-u*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[4]*a+c[8]*o,this.y=c[1]*n+c[5]*a+c[9]*o,this.z=c[2]*n+c[6]*a+c[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Ae(this.x,t.x,n.x),this.y=Ae(this.y,t.y,n.y),this.z=Ae(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Ae(this.x,t,n),this.y=Ae(this.y,t,n),this.z=Ae(this.z,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ae(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const a=t.x,o=t.y,c=t.z,u=n.x,h=n.y,m=n.z;return this.x=o*m-c*h,this.y=c*u-a*m,this.z=a*h-o*u,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const a=t.dot(this)/n;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return cd.copy(this).projectOnVector(t),this.sub(cd)}reflect(t){return this.sub(cd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(Ae(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y,o=this.z-t.z;return n*n+a*a+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,a){const o=Math.sin(n)*t;return this.x=o*Math.sin(a),this.y=Math.cos(n)*t,this.z=o*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,a){return this.x=t*Math.sin(n),this.y=a,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=a,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(t),this.y=n,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vm.prototype.isVector3=!0;let V=vm;const cd=new V,S_=new ii,_m=class _m{constructor(t,n,a,o,c,u,h,m,p){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,u,h,m,p)}set(t,n,a,o,c,u,h,m,p){const g=this.elements;return g[0]=t,g[1]=o,g[2]=h,g[3]=n,g[4]=c,g[5]=m,g[6]=a,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(t,n,a){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,u=a[0],h=a[3],m=a[6],p=a[1],g=a[4],_=a[7],v=a[2],x=a[5],b=a[8],w=o[0],M=o[3],S=o[6],B=o[1],N=o[4],A=o[7],I=o[2],L=o[5],P=o[8];return c[0]=u*w+h*B+m*I,c[3]=u*M+h*N+m*L,c[6]=u*S+h*A+m*P,c[1]=p*w+g*B+_*I,c[4]=p*M+g*N+_*L,c[7]=p*S+g*A+_*P,c[2]=v*w+x*B+b*I,c[5]=v*M+x*N+b*L,c[8]=v*S+x*A+b*P,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],h=t[5],m=t[6],p=t[7],g=t[8];return n*u*g-n*h*p-a*c*g+a*h*m+o*c*p-o*u*m}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],h=t[5],m=t[6],p=t[7],g=t[8],_=g*u-h*p,v=h*m-g*c,x=p*c-u*m,b=n*_+a*v+o*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/b;return t[0]=_*w,t[1]=(o*p-g*a)*w,t[2]=(h*a-o*u)*w,t[3]=v*w,t[4]=(g*n-o*m)*w,t[5]=(o*c-h*n)*w,t[6]=x*w,t[7]=(a*m-p*n)*w,t[8]=(u*n-a*c)*w,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,a,o,c,u,h){const m=Math.cos(c),p=Math.sin(c);return this.set(a*m,a*p,-a*(m*u+p*h)+u+t,-o*p,o*m,-o*(-p*u+m*h)+h+n,0,0,1),this}scale(t,n){return oo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ud.makeScale(t,n)),this}rotate(t){return oo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ud.makeRotation(-t)),this}translate(t,n){return oo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ud.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<9;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<9;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_m.prototype.isMatrix3=!0;let _e=_m;const ud=new _e,M_=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b_=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _E(){const s={enabled:!0,workingColorSpace:Pu,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===Ke&&(o.r=Pa(o.r),o.g=Pa(o.g),o.b=Pa(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ke&&(o.r=lo(o.r),o.g=lo(o.g),o.b=lo(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===xs?zu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[c].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,c){return oo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(o,c)},toWorkingColorSpace:function(o,c){return oo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(o,c)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return s.define({[Pu]:{primaries:t,whitePoint:a,transfer:zu,toXYZ:M_,fromXYZ:b_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:t,whitePoint:a,transfer:Ke,toXYZ:M_,fromXYZ:b_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),s}const Pe=_E();function Pa(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Wr;class xE{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{Wr===void 0&&(Wr=Iu("canvas")),Wr.width=t.width,Wr.height=t.height;const o=Wr.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),a=Wr}return a.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Iu("canvas");n.width=t.width,n.height=t.height;const a=n.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const o=a.getImageData(0,0,t.width,t.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=Pa(c[u]/255)*255;return a.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(Pa(n[a]/255)*255):n[a]=Pa(n[a]);return{data:n,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yE=0;class am{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yE++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,h=o.length;u<h;u++)o[u].isDataTexture?c.push(fd(o[u].image)):c.push(fd(o[u]))}else c=fd(o);a.url=c}return n||(t.images[this.uuid]=a),a}}function fd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xE.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}let SE=0;const hd=new V;class Zn extends cr{constructor(t=Zn.DEFAULT_IMAGE,n=Zn.DEFAULT_MAPPING,a=Ua,o=Ua,c=Xn,u=ir,h=Gi,m=xi,p=Zn.DEFAULT_ANISOTROPY,g=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:SE++}),this.uuid=ur(),this.name="",this.source=new am(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(hd).x}get height(){return this.source.getSize(hd).y}get depth(){return this.source.getSize(hd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const a=t[n];if(a===void 0){he(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){he(`Texture.setValues(): property '${n}' does not exist.`);continue}o&&a&&o.isVector2&&a.isVector2||o&&a&&o.isVector3&&a.isVector3||o&&a&&o.isMatrix3&&a.isMatrix3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oy)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tp:t.x=t.x-Math.floor(t.x);break;case Ua:t.x=t.x<0?0:1;break;case ep:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tp:t.y=t.y-Math.floor(t.y);break;case Ua:t.y=t.y<0?0:1;break;case ep:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=oy;Zn.DEFAULT_ANISOTROPY=1;const xm=class xm{constructor(t=0,n=0,a=0,o=1){this.x=t,this.y=n,this.z=a,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,a,o){return this.x=t,this.y=n,this.z=a,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=this.w,u=t.elements;return this.x=u[0]*n+u[4]*a+u[8]*o+u[12]*c,this.y=u[1]*n+u[5]*a+u[9]*o+u[13]*c,this.z=u[2]*n+u[6]*a+u[10]*o+u[14]*c,this.w=u[3]*n+u[7]*a+u[11]*o+u[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,a,o,c;const m=t.elements,p=m[0],g=m[4],_=m[8],v=m[1],x=m[5],b=m[9],w=m[2],M=m[6],S=m[10];if(Math.abs(g-v)<.01&&Math.abs(_-w)<.01&&Math.abs(b-M)<.01){if(Math.abs(g+v)<.1&&Math.abs(_+w)<.1&&Math.abs(b+M)<.1&&Math.abs(p+x+S-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const N=(p+1)/2,A=(x+1)/2,I=(S+1)/2,L=(g+v)/4,P=(_+w)/4,T=(b+M)/4;return N>A&&N>I?N<.01?(a=0,o=.707106781,c=.707106781):(a=Math.sqrt(N),o=L/a,c=P/a):A>I?A<.01?(a=.707106781,o=0,c=.707106781):(o=Math.sqrt(A),a=L/o,c=T/o):I<.01?(a=.707106781,o=.707106781,c=0):(c=Math.sqrt(I),a=P/c,o=T/c),this.set(a,o,c,n),this}let B=Math.sqrt((M-b)*(M-b)+(_-w)*(_-w)+(v-g)*(v-g));return Math.abs(B)<.001&&(B=1),this.x=(M-b)/B,this.y=(_-w)/B,this.z=(v-g)/B,this.w=Math.acos((p+x+S-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Ae(this.x,t.x,n.x),this.y=Ae(this.y,t.y,n.y),this.z=Ae(this.z,t.z,n.z),this.w=Ae(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Ae(this.x,t,n),this.y=Ae(this.y,t,n),this.z=Ae(this.z,t,n),this.w=Ae(this.w,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ae(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this.w=t.w+(n.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xm.prototype.isVector4=!0;let hn=xm;class ME extends cr{constructor(t=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=a.depth,this.scissor=new hn(0,0,t,n),this.scissorTest=!1,this.viewport=new hn(0,0,t,n),this.textures=[];const o={width:t,height:n,depth:a.depth},c=new Zn(o),u=a.count;for(let h=0;h<u;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(t={}){const n={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,a=1){if(this.width!==t||this.height!==n||this.depth!==a){this.width=t,this.height=n,this.depth=a;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=a,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},t.textures[n].image);this.textures[n].source=new am(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class na extends ME{constructor(t=1,n=1,a={}){super(t,n,a),this.isWebGLRenderTarget=!0}}class gy extends Zn{constructor(t=null,n=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bE extends Zn{constructor(t=null,n=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vu=class Vu{constructor(t,n,a,o,c,u,h,m,p,g,_,v,x,b,w,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,u,h,m,p,g,_,v,x,b,w,M)}set(t,n,a,o,c,u,h,m,p,g,_,v,x,b,w,M){const S=this.elements;return S[0]=t,S[4]=n,S[8]=a,S[12]=o,S[1]=c,S[5]=u,S[9]=h,S[13]=m,S[2]=p,S[6]=g,S[10]=_,S[14]=v,S[3]=x,S[7]=b,S[11]=w,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vu().fromArray(this.elements)}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(t){const n=this.elements,a=t.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,a){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,n,a){return this.set(t.x,n.x,a.x,0,t.y,n.y,a.y,0,t.z,n.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const n=this.elements,a=t.elements,o=1/qr.setFromMatrixColumn(t,0).length(),c=1/qr.setFromMatrixColumn(t,1).length(),u=1/qr.setFromMatrixColumn(t,2).length();return n[0]=a[0]*o,n[1]=a[1]*o,n[2]=a[2]*o,n[3]=0,n[4]=a[4]*c,n[5]=a[5]*c,n[6]=a[6]*c,n[7]=0,n[8]=a[8]*u,n[9]=a[9]*u,n[10]=a[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,a=t.x,o=t.y,c=t.z,u=Math.cos(a),h=Math.sin(a),m=Math.cos(o),p=Math.sin(o),g=Math.cos(c),_=Math.sin(c);if(t.order==="XYZ"){const v=u*g,x=u*_,b=h*g,w=h*_;n[0]=m*g,n[4]=-m*_,n[8]=p,n[1]=x+b*p,n[5]=v-w*p,n[9]=-h*m,n[2]=w-v*p,n[6]=b+x*p,n[10]=u*m}else if(t.order==="YXZ"){const v=m*g,x=m*_,b=p*g,w=p*_;n[0]=v+w*h,n[4]=b*h-x,n[8]=u*p,n[1]=u*_,n[5]=u*g,n[9]=-h,n[2]=x*h-b,n[6]=w+v*h,n[10]=u*m}else if(t.order==="ZXY"){const v=m*g,x=m*_,b=p*g,w=p*_;n[0]=v-w*h,n[4]=-u*_,n[8]=b+x*h,n[1]=x+b*h,n[5]=u*g,n[9]=w-v*h,n[2]=-u*p,n[6]=h,n[10]=u*m}else if(t.order==="ZYX"){const v=u*g,x=u*_,b=h*g,w=h*_;n[0]=m*g,n[4]=b*p-x,n[8]=v*p+w,n[1]=m*_,n[5]=w*p+v,n[9]=x*p-b,n[2]=-p,n[6]=h*m,n[10]=u*m}else if(t.order==="YZX"){const v=u*m,x=u*p,b=h*m,w=h*p;n[0]=m*g,n[4]=w-v*_,n[8]=b*_+x,n[1]=_,n[5]=u*g,n[9]=-h*g,n[2]=-p*g,n[6]=x*_+b,n[10]=v-w*_}else if(t.order==="XZY"){const v=u*m,x=u*p,b=h*m,w=h*p;n[0]=m*g,n[4]=-_,n[8]=p*g,n[1]=v*_+w,n[5]=u*g,n[9]=x*_-b,n[2]=b*_-x,n[6]=h*g,n[10]=w*_+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(EE,t,TE)}lookAt(t,n,a){const o=this.elements;return vi.subVectors(t,n),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),fs.crossVectors(a,vi),fs.lengthSq()===0&&(Math.abs(a.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),fs.crossVectors(a,vi)),fs.normalize(),jc.crossVectors(vi,fs),o[0]=fs.x,o[4]=jc.x,o[8]=vi.x,o[1]=fs.y,o[5]=jc.y,o[9]=vi.y,o[2]=fs.z,o[6]=jc.z,o[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,u=a[0],h=a[4],m=a[8],p=a[12],g=a[1],_=a[5],v=a[9],x=a[13],b=a[2],w=a[6],M=a[10],S=a[14],B=a[3],N=a[7],A=a[11],I=a[15],L=o[0],P=o[4],T=o[8],O=o[12],X=o[1],G=o[5],Z=o[9],ut=o[13],dt=o[2],J=o[6],z=o[10],F=o[14],Y=o[3],mt=o[7],bt=o[11],U=o[15];return c[0]=u*L+h*X+m*dt+p*Y,c[4]=u*P+h*G+m*J+p*mt,c[8]=u*T+h*Z+m*z+p*bt,c[12]=u*O+h*ut+m*F+p*U,c[1]=g*L+_*X+v*dt+x*Y,c[5]=g*P+_*G+v*J+x*mt,c[9]=g*T+_*Z+v*z+x*bt,c[13]=g*O+_*ut+v*F+x*U,c[2]=b*L+w*X+M*dt+S*Y,c[6]=b*P+w*G+M*J+S*mt,c[10]=b*T+w*Z+M*z+S*bt,c[14]=b*O+w*ut+M*F+S*U,c[3]=B*L+N*X+A*dt+I*Y,c[7]=B*P+N*G+A*J+I*mt,c[11]=B*T+N*Z+A*z+I*bt,c[15]=B*O+N*ut+A*F+I*U,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[4],o=t[8],c=t[12],u=t[1],h=t[5],m=t[9],p=t[13],g=t[2],_=t[6],v=t[10],x=t[14],b=t[3],w=t[7],M=t[11],S=t[15],B=m*x-p*v,N=h*x-p*_,A=h*v-m*_,I=u*x-p*g,L=u*v-m*g,P=u*_-h*g;return n*(w*B-M*N+S*A)-a*(b*B-M*I+S*L)+o*(b*N-w*I+S*P)-c*(b*A-w*L+M*P)}determinantAffine(){const t=this.elements,n=t[0],a=t[4],o=t[8],c=t[1],u=t[5],h=t[9],m=t[2],p=t[6],g=t[10];return n*(u*g-h*p)-a*(c*g-h*m)+o*(c*p-u*m)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,a){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=a),this}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],h=t[5],m=t[6],p=t[7],g=t[8],_=t[9],v=t[10],x=t[11],b=t[12],w=t[13],M=t[14],S=t[15],B=n*h-a*u,N=n*m-o*u,A=n*p-c*u,I=a*m-o*h,L=a*p-c*h,P=o*p-c*m,T=g*w-_*b,O=g*M-v*b,X=g*S-x*b,G=_*M-v*w,Z=_*S-x*w,ut=v*S-x*M,dt=B*ut-N*Z+A*G+I*X-L*O+P*T;if(dt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const J=1/dt;return t[0]=(h*ut-m*Z+p*G)*J,t[1]=(o*Z-a*ut-c*G)*J,t[2]=(w*P-M*L+S*I)*J,t[3]=(v*L-_*P-x*I)*J,t[4]=(m*X-u*ut-p*O)*J,t[5]=(n*ut-o*X+c*O)*J,t[6]=(M*A-b*P-S*N)*J,t[7]=(g*P-v*A+x*N)*J,t[8]=(u*Z-h*X+p*T)*J,t[9]=(a*X-n*Z-c*T)*J,t[10]=(b*L-w*A+S*B)*J,t[11]=(_*A-g*L-x*B)*J,t[12]=(h*O-u*G-m*T)*J,t[13]=(n*G-a*O+o*T)*J,t[14]=(w*N-b*I-M*B)*J,t[15]=(g*I-_*N+v*B)*J,this}scale(t){const n=this.elements,a=t.x,o=t.y,c=t.z;return n[0]*=a,n[4]*=o,n[8]*=c,n[1]*=a,n[5]*=o,n[9]*=c,n[2]*=a,n[6]*=o,n[10]*=c,n[3]*=a,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,a,o))}makeTranslation(t,n,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const a=Math.cos(n),o=Math.sin(n),c=1-a,u=t.x,h=t.y,m=t.z,p=c*u,g=c*h;return this.set(p*u+a,p*h-o*m,p*m+o*h,0,p*h+o*m,g*h+a,g*m-o*u,0,p*m-o*h,g*m+o*u,c*m*m+a,0,0,0,0,1),this}makeScale(t,n,a){return this.set(t,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,n,a,o,c,u){return this.set(1,a,c,0,t,1,u,0,n,o,1,0,0,0,0,1),this}compose(t,n,a){const o=this.elements,c=n._x,u=n._y,h=n._z,m=n._w,p=c+c,g=u+u,_=h+h,v=c*p,x=c*g,b=c*_,w=u*g,M=u*_,S=h*_,B=m*p,N=m*g,A=m*_,I=a.x,L=a.y,P=a.z;return o[0]=(1-(w+S))*I,o[1]=(x+A)*I,o[2]=(b-N)*I,o[3]=0,o[4]=(x-A)*L,o[5]=(1-(v+S))*L,o[6]=(M+B)*L,o[7]=0,o[8]=(b+N)*P,o[9]=(M-B)*P,o[10]=(1-(v+w))*P,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,a){const o=this.elements;t.x=o[12],t.y=o[13],t.z=o[14];const c=this.determinantAffine();if(c===0)return a.set(1,1,1),n.identity(),this;let u=qr.set(o[0],o[1],o[2]).length();const h=qr.set(o[4],o[5],o[6]).length(),m=qr.set(o[8],o[9],o[10]).length();c<0&&(u=-u),Ii.copy(this);const p=1/u,g=1/h,_=1/m;return Ii.elements[0]*=p,Ii.elements[1]*=p,Ii.elements[2]*=p,Ii.elements[4]*=g,Ii.elements[5]*=g,Ii.elements[6]*=g,Ii.elements[8]*=_,Ii.elements[9]*=_,Ii.elements[10]*=_,n.setFromRotationMatrix(Ii),a.x=u,a.y=h,a.z=m,this}makePerspective(t,n,a,o,c,u,h=$i,m=!1){const p=this.elements,g=2*c/(n-t),_=2*c/(a-o),v=(n+t)/(n-t),x=(a+o)/(a-o);let b,w;if(m)b=c/(u-c),w=u*c/(u-c);else if(h===$i)b=-(u+c)/(u-c),w=-2*u*c/(u-c);else if(h===Ul)b=-u/(u-c),w=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=_,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=w,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,n,a,o,c,u,h=$i,m=!1){const p=this.elements,g=2/(n-t),_=2/(a-o),v=-(n+t)/(n-t),x=-(a+o)/(a-o);let b,w;if(m)b=1/(u-c),w=u/(u-c);else if(h===$i)b=-2/(u-c),w=-(u+c)/(u-c);else if(h===Ul)b=-1/(u-c),w=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=_,p[9]=0,p[13]=x,p[2]=0,p[6]=0,p[10]=b,p[14]=w,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<16;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<16;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t[n+9]=a[9],t[n+10]=a[10],t[n+11]=a[11],t[n+12]=a[12],t[n+13]=a[13],t[n+14]=a[14],t[n+15]=a[15],t}};Vu.prototype.isMatrix4=!0;let sn=Vu;const qr=new V,Ii=new sn,EE=new V(0,0,0),TE=new V(1,1,1),fs=new V,jc=new V,vi=new V,E_=new sn,T_=new ii;class As{constructor(t=0,n=0,a=0,o=As.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=a,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,a,o=this._order){return this._x=t,this._y=n,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,a=!0){const o=t.elements,c=o[0],u=o[4],h=o[8],m=o[1],p=o[5],g=o[9],_=o[2],v=o[6],x=o[10];switch(n){case"XYZ":this._y=Math.asin(Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,x),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Ae(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(Ae(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,x));break;case"XZY":this._z=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,x),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,a){return E_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(E_,n,a)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return T_.setFromEuler(this),this.setFromQuaternion(T_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}As.DEFAULT_ORDER="XYZ";class sm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let AE=0;const A_=new V,Yr=new ii,Aa=new sn,Qc=new V,dl=new V,wE=new V,RE=new ii,w_=new V(1,0,0),R_=new V(0,1,0),C_=new V(0,0,1),D_={type:"added"},CE={type:"removed"},Zr={type:"childadded",child:null},dd={type:"childremoved",child:null};class Un extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:AE++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Un.DEFAULT_UP.clone();const t=new V,n=new As,a=new ii,o=new V(1,1,1);function c(){a.setFromEuler(n,!1)}function u(){n.setFromQuaternion(a,void 0,!1)}n._onChange(c),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new sn},normalMatrix:{value:new _e}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=Un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Yr.setFromAxisAngle(t,n),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(t,n){return Yr.setFromAxisAngle(t,n),this.quaternion.premultiply(Yr),this}rotateX(t){return this.rotateOnAxis(w_,t)}rotateY(t){return this.rotateOnAxis(R_,t)}rotateZ(t){return this.rotateOnAxis(C_,t)}translateOnAxis(t,n){return A_.copy(t).applyQuaternion(this.quaternion),this.position.add(A_.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(w_,t)}translateY(t){return this.translateOnAxis(R_,t)}translateZ(t){return this.translateOnAxis(C_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Aa.copy(this.matrixWorld).invert())}lookAt(t,n,a){t.isVector3?Qc.copy(t):Qc.set(t,n,a);const o=this.parent;this.updateWorldMatrix(!0,!1),dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Aa.lookAt(dl,Qc,this.up):Aa.lookAt(Qc,dl,this.up),this.quaternion.setFromRotationMatrix(Aa),o&&(Aa.extractRotation(o.matrixWorld),Yr.setFromRotationMatrix(Aa),this.quaternion.premultiply(Yr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(D_),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(CE),dd.child=t,this.dispatchEvent(dd),dd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Aa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Aa.multiply(t.parent.matrixWorld)),t.applyMatrix4(Aa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(D_),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let a=0,o=this.children.length;a<o;a++){const u=this.children[a].getObjectByProperty(t,n);if(u!==void 0)return u}}getObjectsByProperty(t,n,a=[]){this[t]===n&&a.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(t,n,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,t,wE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,RE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const n=t.x,a=t.y,o=t.z,c=this.matrix.elements;c[12]+=n-c[0]*n-c[4]*a-c[8]*o,c[13]+=a-c[1]*n-c[5]*a-c[9]*o,c[14]+=o-c[2]*n-c[6]*a-c[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateMatrixWorld(t)}updateWorldMatrix(t,n,a=!1){const o=this.parent;if(t===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),n===!0){const c=this.children;for(let u=0,h=c.length;u<h;u++)c[u].updateWorldMatrix(!1,!0,a)}}toJSON(t){const n=t===void 0||typeof t=="string",a={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),this.static!==!1&&(o.static=this.static),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,g=m.length;p<g;p++){const _=m[p];c(t.shapes,_)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(t.materials,this.material[m]));o.material=h}else o.material=c(t.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];o.animations.push(c(t.animations,m))}}if(n){const h=u(t.geometries),m=u(t.materials),p=u(t.textures),g=u(t.images),_=u(t.shapes),v=u(t.skeletons),x=u(t.animations),b=u(t.nodes);h.length>0&&(a.geometries=h),m.length>0&&(a.materials=m),p.length>0&&(a.textures=p),g.length>0&&(a.images=g),_.length>0&&(a.shapes=_),v.length>0&&(a.skeletons=v),x.length>0&&(a.animations=x),b.length>0&&(a.nodes=b)}return a.object=o,a;function u(h){const m=[];for(const p in h){const g=h[p];delete g.metadata,m.push(g)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let a=0;a<t.children.length;a++){const o=t.children[a];this.add(o.clone())}return this}}Un.DEFAULT_UP=new V(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ji extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const DE={type:"move"};class pd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const a of t.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,a){let o=null,c=null,u=null;const h=this._targetRay,m=this._grip,p=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(p&&t.hand){u=!0;for(const w of t.hand.values()){const M=n.getJointPose(w,a),S=this._getHandJoint(p,w);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const g=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],v=g.position.distanceTo(_.position),x=.02,b=.005;p.inputState.pinching&&v>x+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&v<=x-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=n.getPose(t.gripSpace,a),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(o=n.getPose(t.targetRaySpace,a),o===null&&c!==null&&(o=c),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(DE)))}return h!==null&&(h.visible=o!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const a=new ji;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[n.jointName]=a,t.add(a)}return t.joints[n.jointName]}}const vy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},$c={h:0,s:0,l:0};function md(s,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(t-s)*6*n:n<1/2?t:n<2/3?s+(t-s)*6*(2/3-n):s}class pe{constructor(t,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,a)}set(t,n,a){if(n===void 0&&a===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,n),this}setRGB(t,n,a,o=Pe.workingColorSpace){return this.r=t,this.g=n,this.b=a,Pe.colorSpaceToWorking(this,o),this}setHSL(t,n,a,o=Pe.workingColorSpace){if(t=im(t,1),n=Ae(n,0,1),a=Ae(a,0,1),n===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+n):a+n-a*n,u=2*a-c;this.r=md(u,c,t+1/3),this.g=md(u,c,t),this.b=md(u,c,t-1/3)}return Pe.colorSpaceToWorking(this,o),this}setStyle(t,n=Di){function a(c){c!==void 0&&parseFloat(c)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const u=o[1],h=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:he("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(c,16),n);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Di){const a=vy[t.toLowerCase()];return a!==void 0?this.setHex(a,n):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Di){return Pe.workingToColorSpace(Vn.copy(this),t),Math.round(Ae(Vn.r*255,0,255))*65536+Math.round(Ae(Vn.g*255,0,255))*256+Math.round(Ae(Vn.b*255,0,255))}getHexString(t=Di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Pe.workingColorSpace){Pe.workingToColorSpace(Vn.copy(this),n);const a=Vn.r,o=Vn.g,c=Vn.b,u=Math.max(a,o,c),h=Math.min(a,o,c);let m,p;const g=(h+u)/2;if(h===u)m=0,p=0;else{const _=u-h;switch(p=g<=.5?_/(u+h):_/(2-u-h),u){case a:m=(o-c)/_+(o<c?6:0);break;case o:m=(c-a)/_+2;break;case c:m=(a-o)/_+4;break}m/=6}return t.h=m,t.s=p,t.l=g,t}getRGB(t,n=Pe.workingColorSpace){return Pe.workingToColorSpace(Vn.copy(this),n),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Di){Pe.workingToColorSpace(Vn.copy(this),t);const n=Vn.r,a=Vn.g,o=Vn.b;return t!==Di?`color(${t} ${n.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(t,n,a){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+n,hs.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,a){return this.r=t.r+(n.r-t.r)*a,this.g=t.g+(n.g-t.g)*a,this.b=t.b+(n.b-t.b)*a,this}lerpHSL(t,n){this.getHSL(hs),t.getHSL($c);const a=Al(hs.h,$c.h,n),o=Al(hs.s,$c.s,n),c=Al(hs.l,$c.l,n);return this.setHSL(a,o,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,a=this.g,o=this.b,c=t.elements;return this.r=c[0]*n+c[3]*a+c[6]*o,this.g=c[1]*n+c[4]*a+c[7]*o,this.b=c[2]*n+c[5]*a+c[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new pe;pe.NAMES=vy;class NE extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new As,this.environmentIntensity=1,this.environmentRotation=new As,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Bi=new V,wa=new V,gd=new V,Ra=new V,Kr=new V,Jr=new V,N_=new V,vd=new V,_d=new V,xd=new V,yd=new hn,Sd=new hn,Md=new hn;class Hi{constructor(t=new V,n=new V,a=new V){this.a=t,this.b=n,this.c=a}static getNormal(t,n,a,o){o.subVectors(a,n),Bi.subVectors(t,n),o.cross(Bi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(t,n,a,o,c){Bi.subVectors(o,n),wa.subVectors(a,n),gd.subVectors(t,n);const u=Bi.dot(Bi),h=Bi.dot(wa),m=Bi.dot(gd),p=wa.dot(wa),g=wa.dot(gd),_=u*p-h*h;if(_===0)return c.set(0,0,0),null;const v=1/_,x=(p*m-h*g)*v,b=(u*g-h*m)*v;return c.set(1-x-b,b,x)}static containsPoint(t,n,a,o){return this.getBarycoord(t,n,a,o,Ra)===null?!1:Ra.x>=0&&Ra.y>=0&&Ra.x+Ra.y<=1}static getInterpolation(t,n,a,o,c,u,h,m){return this.getBarycoord(t,n,a,o,Ra)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ra.x),m.addScaledVector(u,Ra.y),m.addScaledVector(h,Ra.z),m)}static getInterpolatedAttribute(t,n,a,o,c,u){return yd.setScalar(0),Sd.setScalar(0),Md.setScalar(0),yd.fromBufferAttribute(t,n),Sd.fromBufferAttribute(t,a),Md.fromBufferAttribute(t,o),u.setScalar(0),u.addScaledVector(yd,c.x),u.addScaledVector(Sd,c.y),u.addScaledVector(Md,c.z),u}static isFrontFacing(t,n,a,o){return Bi.subVectors(a,n),wa.subVectors(t,n),Bi.cross(wa).dot(o)<0}set(t,n,a){return this.a.copy(t),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(t,n,a,o){return this.a.copy(t[n]),this.b.copy(t[a]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,a,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),Bi.cross(wa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Hi.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,a,o,c){return Hi.getInterpolation(t,this.a,this.b,this.c,n,a,o,c)}containsPoint(t){return Hi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const a=this.a,o=this.b,c=this.c;let u,h;Kr.subVectors(o,a),Jr.subVectors(c,a),vd.subVectors(t,a);const m=Kr.dot(vd),p=Jr.dot(vd);if(m<=0&&p<=0)return n.copy(a);_d.subVectors(t,o);const g=Kr.dot(_d),_=Jr.dot(_d);if(g>=0&&_<=g)return n.copy(o);const v=m*_-g*p;if(v<=0&&m>=0&&g<=0)return u=m/(m-g),n.copy(a).addScaledVector(Kr,u);xd.subVectors(t,c);const x=Kr.dot(xd),b=Jr.dot(xd);if(b>=0&&x<=b)return n.copy(c);const w=x*p-m*b;if(w<=0&&p>=0&&b<=0)return h=p/(p-b),n.copy(a).addScaledVector(Jr,h);const M=g*b-x*_;if(M<=0&&_-g>=0&&x-b>=0)return N_.subVectors(c,o),h=(_-g)/(_-g+(x-b)),n.copy(o).addScaledVector(N_,h);const S=1/(M+w+v);return u=w*S,h=v*S,n.copy(a).addScaledVector(Kr,u).addScaledVector(Jr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class fr{constructor(t=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n+=3)this.expandByPoint(Fi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,a=t.count;n<a;n++)this.expandByPoint(Fi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const a=Fi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const c=a.getAttribute("position");if(n===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let u=0,h=c.count;u<h;u++)t.isMesh===!0?t.getVertexPosition(u,Fi):Fi.fromBufferAttribute(c,u),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tu.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),tu.copy(a.boundingBox)),tu.applyMatrix4(t.matrixWorld),this.union(tu)}const o=t.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,a;return t.normal.x>0?(n=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),n<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pl),eu.subVectors(this.max,pl),jr.subVectors(t.a,pl),Qr.subVectors(t.b,pl),$r.subVectors(t.c,pl),ds.subVectors(Qr,jr),ps.subVectors($r,Qr),Ks.subVectors(jr,$r);let n=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Ks.z,Ks.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Ks.z,0,-Ks.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Ks.y,Ks.x,0];return!bd(n,jr,Qr,$r,eu)||(n=[1,0,0,0,1,0,0,0,1],!bd(n,jr,Qr,$r,eu))?!1:(nu.crossVectors(ds,ps),n=[nu.x,nu.y,nu.z],bd(n,jr,Qr,$r,eu))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ca),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ca=[new V,new V,new V,new V,new V,new V,new V,new V],Fi=new V,tu=new fr,jr=new V,Qr=new V,$r=new V,ds=new V,ps=new V,Ks=new V,pl=new V,eu=new V,nu=new V,Js=new V;function bd(s,t,n,a,o){for(let c=0,u=s.length-3;c<=u;c+=3){Js.fromArray(s,c);const h=o.x*Math.abs(Js.x)+o.y*Math.abs(Js.y)+o.z*Math.abs(Js.z),m=t.dot(Js),p=n.dot(Js),g=a.dot(Js);if(Math.max(-Math.max(m,p,g),Math.min(m,p,g))>h)return!1}return!0}const En=new V,iu=new zt;let UE=0;class ia extends cr{constructor(t,n,a=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:UE++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=a,this.usage=g_,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,a){t*=this.itemSize,a*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[t+o]=n.array[a+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)iu.fromBufferAttribute(this,n),iu.applyMatrix3(t),this.setXY(n,iu.x,iu.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)En.fromBufferAttribute(this,n),En.applyMatrix3(t),this.setXYZ(n,En.x,En.y,En.z);return this}applyMatrix4(t){for(let n=0,a=this.count;n<a;n++)En.fromBufferAttribute(this,n),En.applyMatrix4(t),this.setXYZ(n,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)En.fromBufferAttribute(this,n),En.applyNormalMatrix(t),this.setXYZ(n,En.x,En.y,En.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)En.fromBufferAttribute(this,n),En.transformDirection(t),this.setXYZ(n,En.x,En.y,En.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let a=this.array[t*this.itemSize+n];return this.normalized&&(a=ao(a,this.array)),a}setComponent(t,n,a){return this.normalized&&(a=qn(a,this.array)),this.array[t*this.itemSize+n]=a,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=ao(n,this.array)),n}setX(t,n){return this.normalized&&(n=qn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=ao(n,this.array)),n}setY(t,n){return this.normalized&&(n=qn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=ao(n,this.array)),n}setZ(t,n){return this.normalized&&(n=qn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=ao(n,this.array)),n}setW(t,n){return this.normalized&&(n=qn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,a){return t*=this.itemSize,this.normalized&&(n=qn(n,this.array),a=qn(a,this.array)),this.array[t+0]=n,this.array[t+1]=a,this}setXYZ(t,n,a,o){return t*=this.itemSize,this.normalized&&(n=qn(n,this.array),a=qn(a,this.array),o=qn(o,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this}setXYZW(t,n,a,o,c){return t*=this.itemSize,this.normalized&&(n=qn(n,this.array),a=qn(a,this.array),o=qn(o,this.array),c=qn(c,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==g_&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class _y extends ia{constructor(t,n,a){super(new Uint16Array(t),n,a)}}class xy extends ia{constructor(t,n,a){super(new Uint32Array(t),n,a)}}class un extends ia{constructor(t,n,a){super(new Float32Array(t),n,a)}}const LE=new fr,ml=new V,Ed=new V;class Xu{constructor(t=new V,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const a=this.center;n!==void 0?a.copy(n):LE.setFromPoints(t).getCenter(a);let o=0;for(let c=0,u=t.length;c<u;c++)o=Math.max(o,a.distanceToSquared(t[c]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const a=this.center.distanceToSquared(t);return n.copy(t),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ml.subVectors(t,this.center);const n=ml.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),o=(a-this.radius)*.5;this.center.addScaledVector(ml,o/a),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ed.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ml.copy(t.center).add(Ed)),this.expandByPoint(ml.copy(t.center).sub(Ed))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let OE=0;const Ci=new sn,Td=new Un,to=new V,_i=new fr,gl=new fr,Dn=new V;class Kn extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qb(t)?xy:_y)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,a=0){this.groups.push({start:t,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new _e().getNormalMatrix(t);a.applyNormalMatrix(c),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,n,a){return Ci.makeTranslation(t,n,a),this.applyMatrix4(Ci),this}scale(t,n,a){return Ci.makeScale(t,n,a),this.applyMatrix4(Ci),this}lookAt(t){return Td.lookAt(t),Td.updateMatrix(),this.applyMatrix4(Td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let o=0,c=t.length;o<c;o++){const u=t[o];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new un(a,3))}else{const a=Math.min(t.length,n.count);for(let o=0;o<a;o++){const c=t[o];n.setXYZ(o,c.x,c.y,c.z||0)}t.length>n.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fr);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let a=0,o=n.length;a<o;a++){const c=n[a];_i.setFromBufferAttribute(c),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xu);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const a=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),n)for(let c=0,u=n.length;c<u;c++){const h=n[c];gl.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(_i.min,gl.min),_i.expandByPoint(Dn),Dn.addVectors(_i.max,gl.max),_i.expandByPoint(Dn)):(_i.expandByPoint(gl.min),_i.expandByPoint(gl.max))}_i.getCenter(a);let o=0;for(let c=0,u=t.count;c<u;c++)Dn.fromBufferAttribute(t,c),o=Math.max(o,a.distanceToSquared(Dn));if(n)for(let c=0,u=n.length;c<u;c++){const h=n[c],m=this.morphTargetsRelative;for(let p=0,g=h.count;p<g;p++)Dn.fromBufferAttribute(h,p),m&&(to.fromBufferAttribute(t,p),Dn.add(to)),o=Math.max(o,a.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,o=n.normal,c=n.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==a.count)&&(u=new ia(new Float32Array(4*a.count),4),this.setAttribute("tangent",u));const h=[],m=[];for(let T=0;T<a.count;T++)h[T]=new V,m[T]=new V;const p=new V,g=new V,_=new V,v=new zt,x=new zt,b=new zt,w=new V,M=new V;function S(T,O,X){p.fromBufferAttribute(a,T),g.fromBufferAttribute(a,O),_.fromBufferAttribute(a,X),v.fromBufferAttribute(c,T),x.fromBufferAttribute(c,O),b.fromBufferAttribute(c,X),g.sub(p),_.sub(p),x.sub(v),b.sub(v);const G=1/(x.x*b.y-b.x*x.y);isFinite(G)&&(w.copy(g).multiplyScalar(b.y).addScaledVector(_,-x.y).multiplyScalar(G),M.copy(_).multiplyScalar(x.x).addScaledVector(g,-b.x).multiplyScalar(G),h[T].add(w),h[O].add(w),h[X].add(w),m[T].add(M),m[O].add(M),m[X].add(M))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let T=0,O=B.length;T<O;++T){const X=B[T],G=X.start,Z=X.count;for(let ut=G,dt=G+Z;ut<dt;ut+=3)S(t.getX(ut+0),t.getX(ut+1),t.getX(ut+2))}const N=new V,A=new V,I=new V,L=new V;function P(T){I.fromBufferAttribute(o,T),L.copy(I);const O=h[T];N.copy(O),N.sub(I.multiplyScalar(I.dot(O))).normalize(),A.crossVectors(L,O);const G=A.dot(m[T])<0?-1:1;u.setXYZW(T,N.x,N.y,N.z,G)}for(let T=0,O=B.length;T<O;++T){const X=B[T],G=X.start,Z=X.count;for(let ut=G,dt=G+Z;ut<dt;ut+=3)P(t.getX(ut+0)),P(t.getX(ut+1)),P(t.getX(ut+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==n.count)a=new ia(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let v=0,x=a.count;v<x;v++)a.setXYZ(v,0,0,0);const o=new V,c=new V,u=new V,h=new V,m=new V,p=new V,g=new V,_=new V;if(t)for(let v=0,x=t.count;v<x;v+=3){const b=t.getX(v+0),w=t.getX(v+1),M=t.getX(v+2);o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),g.subVectors(u,c),_.subVectors(o,c),g.cross(_),h.fromBufferAttribute(a,b),m.fromBufferAttribute(a,w),p.fromBufferAttribute(a,M),h.add(g),m.add(g),p.add(g),a.setXYZ(b,h.x,h.y,h.z),a.setXYZ(w,m.x,m.y,m.z),a.setXYZ(M,p.x,p.y,p.z)}else for(let v=0,x=n.count;v<x;v+=3)o.fromBufferAttribute(n,v+0),c.fromBufferAttribute(n,v+1),u.fromBufferAttribute(n,v+2),g.subVectors(u,c),_.subVectors(o,c),g.cross(_),a.setXYZ(v+0,g.x,g.y,g.z),a.setXYZ(v+1,g.x,g.y,g.z),a.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,a=t.count;n<a;n++)Dn.fromBufferAttribute(t,n),Dn.normalize(),t.setXYZ(n,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(h,m){const p=h.array,g=h.itemSize,_=h.normalized,v=new p.constructor(m.length*g);let x=0,b=0;for(let w=0,M=m.length;w<M;w++){h.isInterleavedBufferAttribute?x=m[w]*h.data.stride+h.offset:x=m[w]*g;for(let S=0;S<g;S++)v[b++]=p[x++]}return new ia(v,g,_)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Kn,a=this.index.array,o=this.attributes;for(const h in o){const m=o[h],p=t(m,a);n.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let g=0,_=p.length;g<_;g++){const v=p[g],x=t(v,a);m.push(x)}n.morphAttributes[h]=m}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,m=u.length;h<m;h++){const p=u[h];n.addGroup(p.start,p.count,p.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const m in a){const p=a[m];t.data.attributes[m]=p.toJSON(t.data)}const o={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],g=[];for(let _=0,v=p.length;_<v;_++){const x=p[_];g.push(x.toJSON(t.data))}g.length>0&&(o[m]=g,c=!0)}c&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(t.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone());const o=t.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(n))}const c=t.morphAttributes;for(const p in c){const g=[],_=c[p];for(let v=0,x=_.length;v<x;v++)g.push(_[v].clone(n));this.morphAttributes[p]=g}this.morphTargetsRelative=t.morphTargetsRelative;const u=t.groups;for(let p=0,g=u.length;p<g;p++){const _=u[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let PE=0;class vo extends cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:PE++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=ro,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wd,this.blendDst=qd,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const a=t[n];if(a===void 0){he(`Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){he(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector2&&a&&a.isVector2||o&&o.isEuler&&a&&a.isEuler||o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==ro&&(a.blending=this.blending),this.side!==Es&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Wd&&(a.blendSrc=this.blendSrc),this.blendDst!==qd&&(a.blendDst=this.blendDst),this.blendEquation!==er&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==m_&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.allowOverride===!1&&(a.allowOverride=!1),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(c){const u=[];for(const h in c){const m=c[h];delete m.metadata,u.push(m)}return u}if(n){const c=o(t.textures),u=o(t.images);c.length>0&&(a.textures=c),u.length>0&&(a.images=u)}return a}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let a=t.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new zt().fromArray(a)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let a=null;if(n!==null){const o=n.length;a=new Array(o);for(let c=0;c!==o;++c)a[c]=n[c].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Da=new V,Ad=new V,au=new V,ms=new V,wd=new V,su=new V,Rd=new V;class rm{constructor(t=new V,n=new V(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Da)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=Da.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Da.copy(this.origin).addScaledVector(this.direction,n),Da.distanceToSquared(t))}distanceSqToSegment(t,n,a,o){Ad.copy(t).add(n).multiplyScalar(.5),au.copy(n).sub(t).normalize(),ms.copy(this.origin).sub(Ad);const c=t.distanceTo(n)*.5,u=-this.direction.dot(au),h=ms.dot(this.direction),m=-ms.dot(au),p=ms.lengthSq(),g=Math.abs(1-u*u);let _,v,x,b;if(g>0)if(_=u*m-h,v=u*h-m,b=c*g,_>=0)if(v>=-b)if(v<=b){const w=1/g;_*=w,v*=w,x=_*(_+u*v+2*h)+v*(u*_+v+2*m)+p}else v=c,_=Math.max(0,-(u*v+h)),x=-_*_+v*(v+2*m)+p;else v=-c,_=Math.max(0,-(u*v+h)),x=-_*_+v*(v+2*m)+p;else v<=-b?(_=Math.max(0,-(-u*c+h)),v=_>0?-c:Math.min(Math.max(-c,-m),c),x=-_*_+v*(v+2*m)+p):v<=b?(_=0,v=Math.min(Math.max(-c,-m),c),x=v*(v+2*m)+p):(_=Math.max(0,-(u*c+h)),v=_>0?c:Math.min(Math.max(-c,-m),c),x=-_*_+v*(v+2*m)+p);else v=u>0?-c:c,_=Math.max(0,-(u*v+h)),x=-_*_+v*(v+2*m)+p;return a&&a.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(Ad).addScaledVector(au,v),x}intersectSphere(t,n){Da.subVectors(t.center,this.origin);const a=Da.dot(this.direction),o=Da.dot(Da)-a*a,c=t.radius*t.radius;if(o>c)return null;const u=Math.sqrt(c-o),h=a-u,m=a+u;return m<0?null:h<0?this.at(m,n):this.at(h,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/n;return a>=0?a:null}intersectPlane(t,n){const a=this.distanceToPlane(t);return a===null?null:this.at(a,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let a,o,c,u,h,m;const p=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,v=this.origin;return p>=0?(a=(t.min.x-v.x)*p,o=(t.max.x-v.x)*p):(a=(t.max.x-v.x)*p,o=(t.min.x-v.x)*p),g>=0?(c=(t.min.y-v.y)*g,u=(t.max.y-v.y)*g):(c=(t.max.y-v.y)*g,u=(t.min.y-v.y)*g),a>u||c>o||((c>a||isNaN(a))&&(a=c),(u<o||isNaN(o))&&(o=u),_>=0?(h=(t.min.z-v.z)*_,m=(t.max.z-v.z)*_):(h=(t.max.z-v.z)*_,m=(t.min.z-v.z)*_),a>m||h>o)||((h>a||a!==a)&&(a=h),(m<o||o!==o)&&(o=m),o<0)?null:this.at(a>=0?a:o,n)}intersectsBox(t){return this.intersectBox(t,Da)!==null}intersectTriangle(t,n,a,o,c){wd.subVectors(n,t),su.subVectors(a,t),Rd.crossVectors(wd,su);let u=this.direction.dot(Rd),h;if(u>0){if(o)return null;h=1}else if(u<0)h=-1,u=-u;else return null;ms.subVectors(this.origin,t);const m=h*this.direction.dot(su.crossVectors(ms,su));if(m<0)return null;const p=h*this.direction.dot(wd.cross(ms));if(p<0||m+p>u)return null;const g=-h*ms.dot(Rd);return g<0?null:this.at(g/u,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yy extends vo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=$x,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const U_=new sn,js=new rm,ru=new Xu,L_=new V,ou=new V,lu=new V,cu=new V,Cd=new V,uu=new V,O_=new V,fu=new V;class Ge extends Un{constructor(t=new Kn,n=new yy){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,n){const a=this.geometry,o=a.attributes.position,c=a.morphAttributes.position,u=a.morphTargetsRelative;n.fromBufferAttribute(o,t);const h=this.morphTargetInfluences;if(c&&h){uu.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const g=h[m],_=c[m];g!==0&&(Cd.fromBufferAttribute(_,t),u?uu.addScaledVector(Cd,g):uu.addScaledVector(Cd.sub(n),g))}n.add(uu)}return n}raycast(t,n){const a=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),ru.copy(a.boundingSphere),ru.applyMatrix4(c),js.copy(t.ray).recast(t.near),!(ru.containsPoint(js.origin)===!1&&(js.intersectSphere(ru,L_)===null||js.origin.distanceToSquared(L_)>(t.far-t.near)**2))&&(U_.copy(c).invert(),js.copy(t.ray).applyMatrix4(U_),!(a.boundingBox!==null&&js.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,n,js)))}_computeIntersections(t,n,a){let o;const c=this.geometry,u=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,g=c.attributes.uv1,_=c.attributes.normal,v=c.groups,x=c.drawRange;if(h!==null)if(Array.isArray(u))for(let b=0,w=v.length;b<w;b++){const M=v[b],S=u[M.materialIndex],B=Math.max(M.start,x.start),N=Math.min(h.count,Math.min(M.start+M.count,x.start+x.count));for(let A=B,I=N;A<I;A+=3){const L=h.getX(A),P=h.getX(A+1),T=h.getX(A+2);o=hu(this,S,t,a,p,g,_,L,P,T),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=M.materialIndex,n.push(o))}}else{const b=Math.max(0,x.start),w=Math.min(h.count,x.start+x.count);for(let M=b,S=w;M<S;M+=3){const B=h.getX(M),N=h.getX(M+1),A=h.getX(M+2);o=hu(this,u,t,a,p,g,_,B,N,A),o&&(o.faceIndex=Math.floor(M/3),n.push(o))}}else if(m!==void 0)if(Array.isArray(u))for(let b=0,w=v.length;b<w;b++){const M=v[b],S=u[M.materialIndex],B=Math.max(M.start,x.start),N=Math.min(m.count,Math.min(M.start+M.count,x.start+x.count));for(let A=B,I=N;A<I;A+=3){const L=A,P=A+1,T=A+2;o=hu(this,S,t,a,p,g,_,L,P,T),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=M.materialIndex,n.push(o))}}else{const b=Math.max(0,x.start),w=Math.min(m.count,x.start+x.count);for(let M=b,S=w;M<S;M+=3){const B=M,N=M+1,A=M+2;o=hu(this,u,t,a,p,g,_,B,N,A),o&&(o.faceIndex=Math.floor(M/3),n.push(o))}}}}function zE(s,t,n,a,o,c,u,h){let m;if(t.side===ai?m=a.intersectTriangle(u,c,o,!0,h):m=a.intersectTriangle(o,c,u,t.side===Es,h),m===null)return null;fu.copy(h),fu.applyMatrix4(s.matrixWorld);const p=n.ray.origin.distanceTo(fu);return p<n.near||p>n.far?null:{distance:p,point:fu.clone(),object:s}}function hu(s,t,n,a,o,c,u,h,m,p){s.getVertexPosition(h,ou),s.getVertexPosition(m,lu),s.getVertexPosition(p,cu);const g=zE(s,t,n,a,ou,lu,cu,O_);if(g){const _=new V;Hi.getBarycoord(O_,ou,lu,cu,_),o&&(g.uv=Hi.getInterpolatedAttribute(o,h,m,p,_,new zt)),c&&(g.uv1=Hi.getInterpolatedAttribute(c,h,m,p,_,new zt)),u&&(g.normal=Hi.getInterpolatedAttribute(u,h,m,p,_,new V),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const v={a:h,b:m,c:p,normal:new V,materialIndex:0};Hi.getNormal(ou,lu,cu,v.normal),g.face=v,g.barycoord=_}return g}class IE extends Zn{constructor(t=null,n=1,a=1,o,c,u,h,m,p=Bn,g=Bn,_,v){super(null,u,h,m,p,g,o,c,_,v),this.isDataTexture=!0,this.image={data:t,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Dd=new V,BE=new V,FE=new _e;class _s{constructor(t=new V(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,a,o){return this.normal.set(t,n,a),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,a){const o=Dd.subVectors(a,n).cross(BE.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,a=!0){const o=t.delta(Dd),c=this.normal.dot(o);if(c===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const u=-(t.start.dot(this.normal)+this.constant)/c;return a===!0&&(u<0||u>1)?null:n.copy(t.start).addScaledVector(o,u)}intersectsLine(t){const n=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return n<0&&a>0||a<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const a=n||FE.getNormalMatrix(t),o=this.coplanarPoint(Dd).applyMatrix4(t),c=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qs=new Xu,HE=new zt(.5,.5),du=new V;class om{constructor(t=new _s,n=new _s,a=new _s,o=new _s,c=new _s,u=new _s){this.planes=[t,n,a,o,c,u]}set(t,n,a,o,c,u){const h=this.planes;return h[0].copy(t),h[1].copy(n),h[2].copy(a),h[3].copy(o),h[4].copy(c),h[5].copy(u),this}copy(t){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,n=$i,a=!1){const o=this.planes,c=t.elements,u=c[0],h=c[1],m=c[2],p=c[3],g=c[4],_=c[5],v=c[6],x=c[7],b=c[8],w=c[9],M=c[10],S=c[11],B=c[12],N=c[13],A=c[14],I=c[15];if(o[0].setComponents(p-u,x-g,S-b,I-B).normalize(),o[1].setComponents(p+u,x+g,S+b,I+B).normalize(),o[2].setComponents(p+h,x+_,S+w,I+N).normalize(),o[3].setComponents(p-h,x-_,S-w,I-N).normalize(),a)o[4].setComponents(m,v,M,A).normalize(),o[5].setComponents(p-m,x-v,S-M,I-A).normalize();else if(o[4].setComponents(p-m,x-v,S-M,I-A).normalize(),n===$i)o[5].setComponents(p+m,x+v,S+M,I+A).normalize();else if(n===Ul)o[5].setComponents(m,v,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);const n=HE.distanceTo(t.center);return Qs.radius=.7071067811865476+n,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){const n=this.planes,a=t.center,o=-t.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(a)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let a=0;a<6;a++){const o=n[a];if(du.x=o.normal.x>0?t.max.x:t.min.x,du.y=o.normal.y>0?t.max.y:t.min.y,du.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(du)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Sy extends vo{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Bu=new V,Fu=new V,P_=new sn,vl=new rm,pu=new Xu,Nd=new V,z_=new V;class GE extends Un{constructor(t=new Kn,n=new Sy){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[0];for(let o=1,c=n.count;o<c;o++)Bu.fromBufferAttribute(n,o-1),Fu.fromBufferAttribute(n,o),a[o]=a[o-1],a[o]+=Bu.distanceTo(Fu);t.setAttribute("lineDistance",new un(a,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const a=this.geometry,o=this.matrixWorld,c=t.params.Line.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),pu.copy(a.boundingSphere),pu.applyMatrix4(o),pu.radius+=c,t.ray.intersectsSphere(pu)===!1)return;P_.copy(o).invert(),vl.copy(t.ray).applyMatrix4(P_);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=this.isLineSegments?2:1,g=a.index,v=a.attributes.position;if(g!==null){const x=Math.max(0,u.start),b=Math.min(g.count,u.start+u.count);for(let w=x,M=b-1;w<M;w+=p){const S=g.getX(w),B=g.getX(w+1),N=mu(this,t,vl,m,S,B,w);N&&n.push(N)}if(this.isLineLoop){const w=g.getX(b-1),M=g.getX(x),S=mu(this,t,vl,m,w,M,b-1);S&&n.push(S)}}else{const x=Math.max(0,u.start),b=Math.min(v.count,u.start+u.count);for(let w=x,M=b-1;w<M;w+=p){const S=mu(this,t,vl,m,w,w+1,w);S&&n.push(S)}if(this.isLineLoop){const w=mu(this,t,vl,m,b-1,x,b-1);w&&n.push(w)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function mu(s,t,n,a,o,c,u){const h=s.geometry.attributes.position;if(Bu.fromBufferAttribute(h,o),Fu.fromBufferAttribute(h,c),n.distanceSqToSegment(Bu,Fu,Nd,z_)>a)return;Nd.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Nd);if(!(p<t.near||p>t.far))return{distance:p,point:z_.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}const I_=new V,B_=new V;class VE extends GE{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[];for(let o=0,c=n.count;o<c;o+=2)I_.fromBufferAttribute(n,o),B_.fromBufferAttribute(n,o+1),a[o]=o===0?0:a[o-1],a[o+1]=a[o]+I_.distanceTo(B_);t.setAttribute("lineDistance",new un(a,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class My extends Zn{constructor(t=[],n=sr,a,o,c,u,h,m,p,g){super(t,n,a,o,c,u,h,m,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fo extends Zn{constructor(t,n,a=aa,o,c,u,h=Bn,m=Bn,p,g=Ia,_=1){if(g!==Ia&&g!==ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:n,depth:_};super(v,o,c,u,h,m,g,a,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new am(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class kE extends fo{constructor(t,n=aa,a=sr,o,c,u=Bn,h=Bn,m,p=Ia){const g={width:t,height:t,depth:1},_=[g,g,g,g,g,g];super(t,t,n,a,o,c,u,h,m,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class by extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ws extends Kn{constructor(t=1,n=1,a=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:a,widthSegments:o,heightSegments:c,depthSegments:u};const h=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const m=[],p=[],g=[],_=[];let v=0,x=0;b("z","y","x",-1,-1,a,n,t,u,c,0),b("z","y","x",1,-1,a,n,-t,u,c,1),b("x","z","y",1,1,t,a,n,o,u,2),b("x","z","y",1,-1,t,a,-n,o,u,3),b("x","y","z",1,-1,t,n,a,o,c,4),b("x","y","z",-1,-1,t,n,-a,o,c,5),this.setIndex(m),this.setAttribute("position",new un(p,3)),this.setAttribute("normal",new un(g,3)),this.setAttribute("uv",new un(_,2));function b(w,M,S,B,N,A,I,L,P,T,O){const X=A/P,G=I/T,Z=A/2,ut=I/2,dt=L/2,J=P+1,z=T+1;let F=0,Y=0;const mt=new V;for(let bt=0;bt<z;bt++){const U=bt*G-ut;for(let j=0;j<J;j++){const yt=j*X-Z;mt[w]=yt*B,mt[M]=U*N,mt[S]=dt,p.push(mt.x,mt.y,mt.z),mt[w]=0,mt[M]=0,mt[S]=L>0?1:-1,g.push(mt.x,mt.y,mt.z),_.push(j/P),_.push(1-bt/T),F+=1}}for(let bt=0;bt<T;bt++)for(let U=0;U<P;U++){const j=v+U+J*bt,yt=v+U+J*(bt+1),Rt=v+(U+1)+J*(bt+1),Ft=v+(U+1)+J*bt;m.push(j,yt,Ft),m.push(yt,Rt,Ft),Y+=6}h.addGroup(x,Y,O),x+=Y,v+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ws(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class _o extends Kn{constructor(t=1,n=1,a=1,o=32,c=1,u=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:a,radialSegments:o,heightSegments:c,openEnded:u,thetaStart:h,thetaLength:m};const p=this;o=Math.floor(o),c=Math.floor(c);const g=[],_=[],v=[],x=[];let b=0;const w=[],M=a/2;let S=0;B(),u===!1&&(t>0&&N(!0),n>0&&N(!1)),this.setIndex(g),this.setAttribute("position",new un(_,3)),this.setAttribute("normal",new un(v,3)),this.setAttribute("uv",new un(x,2));function B(){const A=new V,I=new V;let L=0;const P=(n-t)/a;for(let T=0;T<=c;T++){const O=[],X=T/c,G=X*(n-t)+t;for(let Z=0;Z<=o;Z++){const ut=Z/o,dt=ut*m+h,J=Math.sin(dt),z=Math.cos(dt);I.x=G*J,I.y=-X*a+M,I.z=G*z,_.push(I.x,I.y,I.z),A.set(J,P,z).normalize(),v.push(A.x,A.y,A.z),x.push(ut,1-X),O.push(b++)}w.push(O)}for(let T=0;T<o;T++)for(let O=0;O<c;O++){const X=w[O][T],G=w[O+1][T],Z=w[O+1][T+1],ut=w[O][T+1];(t>0||O!==0)&&(g.push(X,G,ut),L+=3),(n>0||O!==c-1)&&(g.push(G,Z,ut),L+=3)}p.addGroup(S,L,0),S+=L}function N(A){const I=b,L=new zt,P=new V;let T=0;const O=A===!0?t:n,X=A===!0?1:-1;for(let Z=1;Z<=o;Z++)_.push(0,M*X,0),v.push(0,X,0),x.push(.5,.5),b++;const G=b;for(let Z=0;Z<=o;Z++){const dt=Z/o*m+h,J=Math.cos(dt),z=Math.sin(dt);P.x=O*z,P.y=M*X,P.z=O*J,_.push(P.x,P.y,P.z),v.push(0,X,0),L.x=J*.5+.5,L.y=z*.5*X+.5,x.push(L.x,L.y),b++}for(let Z=0;Z<o;Z++){const ut=I+Z,dt=G+Z;A===!0?g.push(dt,dt+1,ut):g.push(dt+1,dt,ut),T+=3}p.addGroup(S,T,A===!0?1:2),S+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ra{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,n){const a=this.getUtoTmapping(t);return this.getPoint(a,n)}getPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return n}getSpacedPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPointAt(a/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let a,o=this.getPoint(0),c=0;n.push(0);for(let u=1;u<=t;u++)a=this.getPoint(u/t),c+=a.distanceTo(o),n.push(c),o=a;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const a=this.getLengths();let o=0;const c=a.length;let u;n?u=n:u=t*a[c-1];let h=0,m=c-1,p;for(;h<=m;)if(o=Math.floor(h+(m-h)/2),p=a[o]-u,p<0)h=o+1;else if(p>0)m=o-1;else{m=o;break}if(o=m,a[o]===u)return o/(c-1);const g=a[o],v=a[o+1]-g,x=(u-g)/v;return(o+x)/(c-1)}getTangent(t,n){let o=t-1e-4,c=t+1e-4;o<0&&(o=0),c>1&&(c=1);const u=this.getPoint(o),h=this.getPoint(c),m=n||(u.isVector2?new zt:new V);return m.copy(h).sub(u).normalize(),m}getTangentAt(t,n){const a=this.getUtoTmapping(t);return this.getTangent(a,n)}computeFrenetFrames(t,n=!1){const a=new V,o=[],c=[],u=[],h=new V,m=new sn;for(let x=0;x<=t;x++){const b=x/t;o[x]=this.getTangentAt(b,new V)}c[0]=new V,u[0]=new V;let p=Number.MAX_VALUE;const g=Math.abs(o[0].x),_=Math.abs(o[0].y),v=Math.abs(o[0].z);g<=p&&(p=g,a.set(1,0,0)),_<=p&&(p=_,a.set(0,1,0)),v<=p&&a.set(0,0,1),h.crossVectors(o[0],a).normalize(),c[0].crossVectors(o[0],h),u[0].crossVectors(o[0],c[0]);for(let x=1;x<=t;x++){if(c[x]=c[x-1].clone(),u[x]=u[x-1].clone(),h.crossVectors(o[x-1],o[x]),h.length()>Number.EPSILON){h.normalize();const b=Math.acos(Ae(o[x-1].dot(o[x]),-1,1));c[x].applyMatrix4(m.makeRotationAxis(h,b))}u[x].crossVectors(o[x],c[x])}if(n===!0){let x=Math.acos(Ae(c[0].dot(c[t]),-1,1));x/=t,o[0].dot(h.crossVectors(c[0],c[t]))>0&&(x=-x);for(let b=1;b<=t;b++)c[b].applyMatrix4(m.makeRotationAxis(o[b],x*b)),u[b].crossVectors(o[b],c[b])}return{tangents:o,normals:c,binormals:u}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class lm extends ra{constructor(t=0,n=0,a=1,o=1,c=0,u=Math.PI*2,h=!1,m=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=a,this.yRadius=o,this.aStartAngle=c,this.aEndAngle=u,this.aClockwise=h,this.aRotation=m}getPoint(t,n=new zt){const a=n,o=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const u=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=o;for(;c>o;)c-=o;c<Number.EPSILON&&(u?c=0:c=o),this.aClockwise===!0&&!u&&(c===o?c=-o:c=c-o);const h=this.aStartAngle+t*c;let m=this.aX+this.xRadius*Math.cos(h),p=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const g=Math.cos(this.aRotation),_=Math.sin(this.aRotation),v=m-this.aX,x=p-this.aY;m=v*g-x*_+this.aX,p=v*_+x*g+this.aY}return a.set(m,p)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class XE extends lm{constructor(t,n,a,o,c,u){super(t,n,a,a,o,c,u),this.isArcCurve=!0,this.type="ArcCurve"}}function cm(){let s=0,t=0,n=0,a=0;function o(c,u,h,m){s=c,t=h,n=-3*c+3*u-2*h-m,a=2*c-2*u+h+m}return{initCatmullRom:function(c,u,h,m,p){o(u,h,p*(h-c),p*(m-u))},initNonuniformCatmullRom:function(c,u,h,m,p,g,_){let v=(u-c)/p-(h-c)/(p+g)+(h-u)/g,x=(h-u)/g-(m-u)/(g+_)+(m-h)/_;v*=g,x*=g,o(u,h,v,x)},calc:function(c){const u=c*c,h=u*c;return s+t*c+n*u+a*h}}}const F_=new V,H_=new V,Ud=new cm,Ld=new cm,Od=new cm;class Ey extends ra{constructor(t=[],n=!1,a="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=a,this.tension=o}getPoint(t,n=new V){const a=n,o=this.points,c=o.length,u=(c-(this.closed?0:1))*t;let h=Math.floor(u),m=u-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/c)+1)*c:m===0&&h===c-1&&(h=c-2,m=1);let p,g;this.closed||h>0?p=o[(h-1)%c]:(H_.subVectors(o[0],o[1]).add(o[0]),p=H_);const _=o[h%c],v=o[(h+1)%c];if(this.closed||h+2<c?g=o[(h+2)%c]:(F_.subVectors(o[c-1],o[c-2]).add(o[c-1]),g=F_),this.curveType==="centripetal"||this.curveType==="chordal"){const x=this.curveType==="chordal"?.5:.25;let b=Math.pow(p.distanceToSquared(_),x),w=Math.pow(_.distanceToSquared(v),x),M=Math.pow(v.distanceToSquared(g),x);w<1e-4&&(w=1),b<1e-4&&(b=w),M<1e-4&&(M=w),Ud.initNonuniformCatmullRom(p.x,_.x,v.x,g.x,b,w,M),Ld.initNonuniformCatmullRom(p.y,_.y,v.y,g.y,b,w,M),Od.initNonuniformCatmullRom(p.z,_.z,v.z,g.z,b,w,M)}else this.curveType==="catmullrom"&&(Ud.initCatmullRom(p.x,_.x,v.x,g.x,this.tension),Ld.initCatmullRom(p.y,_.y,v.y,g.y,this.tension),Od.initCatmullRom(p.z,_.z,v.z,g.z,this.tension));return a.set(Ud.calc(m),Ld.calc(m),Od.calc(m)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new V().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function G_(s,t,n,a,o){const c=(a-t)*.5,u=(o-n)*.5,h=s*s,m=s*h;return(2*n-2*a+c+u)*m+(-3*n+3*a-2*c-u)*h+c*s+n}function WE(s,t){const n=1-s;return n*n*t}function qE(s,t){return 2*(1-s)*s*t}function YE(s,t){return s*s*t}function wl(s,t,n,a){return WE(s,t)+qE(s,n)+YE(s,a)}function ZE(s,t){const n=1-s;return n*n*n*t}function KE(s,t){const n=1-s;return 3*n*n*s*t}function JE(s,t){return 3*(1-s)*s*s*t}function jE(s,t){return s*s*s*t}function Rl(s,t,n,a,o){return ZE(s,t)+KE(s,n)+JE(s,a)+jE(s,o)}class Ty extends ra{constructor(t=new zt,n=new zt,a=new zt,o=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new zt){const a=n,o=this.v0,c=this.v1,u=this.v2,h=this.v3;return a.set(Rl(t,o.x,c.x,u.x,h.x),Rl(t,o.y,c.y,u.y,h.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class QE extends ra{constructor(t=new V,n=new V,a=new V,o=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new V){const a=n,o=this.v0,c=this.v1,u=this.v2,h=this.v3;return a.set(Rl(t,o.x,c.x,u.x,h.x),Rl(t,o.y,c.y,u.y,h.y),Rl(t,o.z,c.z,u.z,h.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ay extends ra{constructor(t=new zt,n=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new zt){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new zt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $E extends ra{constructor(t=new V,n=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new V){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new V){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wy extends ra{constructor(t=new zt,n=new zt,a=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new zt){const a=n,o=this.v0,c=this.v1,u=this.v2;return a.set(wl(t,o.x,c.x,u.x),wl(t,o.y,c.y,u.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ry extends ra{constructor(t=new V,n=new V,a=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new V){const a=n,o=this.v0,c=this.v1,u=this.v2;return a.set(wl(t,o.x,c.x,u.x),wl(t,o.y,c.y,u.y),wl(t,o.z,c.z,u.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cy extends ra{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new zt){const a=n,o=this.points,c=(o.length-1)*t,u=Math.floor(c),h=c-u,m=o[u===0?u:u-1],p=o[u],g=o[u>o.length-2?o.length-1:u+1],_=o[u>o.length-3?o.length-1:u+2];return a.set(G_(h,m.x,p.x,g.x,_.x),G_(h,m.y,p.y,g.y,_.y)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new zt().fromArray(o))}return this}}var Hu=Object.freeze({__proto__:null,ArcCurve:XE,CatmullRomCurve3:Ey,CubicBezierCurve:Ty,CubicBezierCurve3:QE,EllipseCurve:lm,LineCurve:Ay,LineCurve3:$E,QuadraticBezierCurve:wy,QuadraticBezierCurve3:Ry,SplineCurve:Cy});class tT extends ra{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const a=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hu[a](n,t))}return this}getPoint(t,n){const a=t*this.getLength(),o=this.getCurveLengths();let c=0;for(;c<o.length;){if(o[c]>=a){const u=o[c]-a,h=this.curves[c],m=h.getLength(),p=m===0?0:1-u/m;return h.getPointAt(p,n)}c++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let a=0,o=this.curves.length;a<o;a++)n+=this.curves[a].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let a;for(let o=0,c=this.curves;o<c.length;o++){const u=c[o],h=u.isEllipseCurve?t*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?t*u.points.length:t,m=u.getPoints(h);for(let p=0;p<m.length;p++){const g=m[p];a&&a.equals(g)||(n.push(g),a=g)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,a=t.curves.length;n<a;n++){const o=t.curves[n];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,a=this.curves.length;n<a;n++){const o=this.curves[n];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,a=t.curves.length;n<a;n++){const o=t.curves[n];this.curves.push(new Hu[o.type]().fromJSON(o))}return this}}class Lp extends tT{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,a=t.length;n<a;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const a=new Ay(this.currentPoint.clone(),new zt(t,n));return this.curves.push(a),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,a,o){const c=new wy(this.currentPoint.clone(),new zt(t,n),new zt(a,o));return this.curves.push(c),this.currentPoint.set(a,o),this}bezierCurveTo(t,n,a,o,c,u){const h=new Ty(this.currentPoint.clone(),new zt(t,n),new zt(a,o),new zt(c,u));return this.curves.push(h),this.currentPoint.set(c,u),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),a=new Cy(n);return this.curves.push(a),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,a,o,c,u){const h=this.currentPoint.x,m=this.currentPoint.y;return this.absarc(t+h,n+m,a,o,c,u),this}absarc(t,n,a,o,c,u){return this.absellipse(t,n,a,a,o,c,u),this}ellipse(t,n,a,o,c,u,h,m){const p=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+p,n+g,a,o,c,u,h,m),this}absellipse(t,n,a,o,c,u,h,m){const p=new lm(t,n,a,o,c,u,h,m);if(this.curves.length>0){const _=p.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(p);const g=p.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class um extends Lp{constructor(t){super(t),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let a=0,o=this.holes.length;a<o;a++)n[a]=this.holes[a].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,a=t.holes.length;n<a;n++){const o=t.holes[n];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,a=this.holes.length;n<a;n++){const o=this.holes[n];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,a=t.holes.length;n<a;n++){const o=t.holes[n];this.holes.push(new Lp().fromJSON(o))}return this}}function eT(s,t,n=2){const a=t&&t.length,o=a?t[0]*n:s.length;let c=Dy(s,0,o,n,!0);const u=[];if(!c||c.next===c.prev)return u;let h,m,p;if(a&&(c=rT(s,t,c,n)),s.length>80*n){h=s[0],m=s[1];let g=h,_=m;for(let v=n;v<o;v+=n){const x=s[v],b=s[v+1];x<h&&(h=x),b<m&&(m=b),x>g&&(g=x),b>_&&(_=b)}p=Math.max(g-h,_-m),p=p!==0?32767/p:0}return Ol(c,u,n,h,m,p,0),u}function Dy(s,t,n,a,o){let c;if(o===vT(s,t,n,a)>0)for(let u=t;u<n;u+=a)c=V_(u/a|0,s[u],s[u+1],c);else for(let u=n-a;u>=t;u-=a)c=V_(u/a|0,s[u],s[u+1],c);return c&&ho(c,c.next)&&(zl(c),c=c.next),c}function or(s,t){if(!s)return s;t||(t=s);let n=s,a;do if(a=!1,!n.steiner&&(ho(n,n.next)||dn(n.prev,n,n.next)===0)){if(zl(n),n=t=n.prev,n===n.next)break;a=!0}else n=n.next;while(a||n!==t);return t}function Ol(s,t,n,a,o,c,u){if(!s)return;!u&&c&&fT(s,a,o,c);let h=s;for(;s.prev!==s.next;){const m=s.prev,p=s.next;if(c?iT(s,a,o,c):nT(s)){t.push(m.i,s.i,p.i),zl(s),s=p.next,h=p.next;continue}if(s=p,s===h){u?u===1?(s=aT(or(s),t),Ol(s,t,n,a,o,c,2)):u===2&&sT(s,t,n,a,o,c):Ol(or(s),t,n,a,o,c,1);break}}}function nT(s){const t=s.prev,n=s,a=s.next;if(dn(t,n,a)>=0)return!1;const o=t.x,c=n.x,u=a.x,h=t.y,m=n.y,p=a.y,g=Math.min(o,c,u),_=Math.min(h,m,p),v=Math.max(o,c,u),x=Math.max(h,m,p);let b=a.next;for(;b!==t;){if(b.x>=g&&b.x<=v&&b.y>=_&&b.y<=x&&bl(o,h,c,m,u,p,b.x,b.y)&&dn(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function iT(s,t,n,a){const o=s.prev,c=s,u=s.next;if(dn(o,c,u)>=0)return!1;const h=o.x,m=c.x,p=u.x,g=o.y,_=c.y,v=u.y,x=Math.min(h,m,p),b=Math.min(g,_,v),w=Math.max(h,m,p),M=Math.max(g,_,v),S=Op(x,b,t,n,a),B=Op(w,M,t,n,a);let N=s.prevZ,A=s.nextZ;for(;N&&N.z>=S&&A&&A.z<=B;){if(N.x>=x&&N.x<=w&&N.y>=b&&N.y<=M&&N!==o&&N!==u&&bl(h,g,m,_,p,v,N.x,N.y)&&dn(N.prev,N,N.next)>=0||(N=N.prevZ,A.x>=x&&A.x<=w&&A.y>=b&&A.y<=M&&A!==o&&A!==u&&bl(h,g,m,_,p,v,A.x,A.y)&&dn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;N&&N.z>=S;){if(N.x>=x&&N.x<=w&&N.y>=b&&N.y<=M&&N!==o&&N!==u&&bl(h,g,m,_,p,v,N.x,N.y)&&dn(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;A&&A.z<=B;){if(A.x>=x&&A.x<=w&&A.y>=b&&A.y<=M&&A!==o&&A!==u&&bl(h,g,m,_,p,v,A.x,A.y)&&dn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function aT(s,t){let n=s;do{const a=n.prev,o=n.next.next;!ho(a,o)&&Uy(a,n,n.next,o)&&Pl(a,o)&&Pl(o,a)&&(t.push(a.i,n.i,o.i),zl(n),zl(n.next),n=s=o),n=n.next}while(n!==s);return or(n)}function sT(s,t,n,a,o,c){let u=s;do{let h=u.next.next;for(;h!==u.prev;){if(u.i!==h.i&&pT(u,h)){let m=Ly(u,h);u=or(u,u.next),m=or(m,m.next),Ol(u,t,n,a,o,c,0),Ol(m,t,n,a,o,c,0);return}h=h.next}u=u.next}while(u!==s)}function rT(s,t,n,a){const o=[];for(let c=0,u=t.length;c<u;c++){const h=t[c]*a,m=c<u-1?t[c+1]*a:s.length,p=Dy(s,h,m,a,!1);p===p.next&&(p.steiner=!0),o.push(dT(p))}o.sort(oT);for(let c=0;c<o.length;c++)n=lT(o[c],n);return n}function oT(s,t){let n=s.x-t.x;if(n===0&&(n=s.y-t.y,n===0)){const a=(s.next.y-s.y)/(s.next.x-s.x),o=(t.next.y-t.y)/(t.next.x-t.x);n=a-o}return n}function lT(s,t){const n=cT(s,t);if(!n)return t;const a=Ly(n,s);return or(a,a.next),or(n,n.next)}function cT(s,t){let n=t;const a=s.x,o=s.y;let c=-1/0,u;if(ho(s,n))return n;do{if(ho(s,n.next))return n.next;if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){const _=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(_<=a&&_>c&&(c=_,u=n.x<n.next.x?n:n.next,_===a))return u}n=n.next}while(n!==t);if(!u)return null;const h=u,m=u.x,p=u.y;let g=1/0;n=u;do{if(a>=n.x&&n.x>=m&&a!==n.x&&Ny(o<p?a:c,o,m,p,o<p?c:a,o,n.x,n.y)){const _=Math.abs(o-n.y)/(a-n.x);Pl(n,s)&&(_<g||_===g&&(n.x>u.x||n.x===u.x&&uT(u,n)))&&(u=n,g=_)}n=n.next}while(n!==h);return u}function uT(s,t){return dn(s.prev,s,t.prev)<0&&dn(t.next,s,s.next)<0}function fT(s,t,n,a){let o=s;do o.z===0&&(o.z=Op(o.x,o.y,t,n,a)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,hT(o)}function hT(s){let t,n=1;do{let a=s,o;s=null;let c=null;for(t=0;a;){t++;let u=a,h=0;for(let p=0;p<n&&(h++,u=u.nextZ,!!u);p++);let m=n;for(;h>0||m>0&&u;)h!==0&&(m===0||!u||a.z<=u.z)?(o=a,a=a.nextZ,h--):(o=u,u=u.nextZ,m--),c?c.nextZ=o:s=o,o.prevZ=c,c=o;a=u}c.nextZ=null,n*=2}while(t>1);return s}function Op(s,t,n,a,o){return s=(s-n)*o|0,t=(t-a)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function dT(s){let t=s,n=s;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==s);return n}function Ny(s,t,n,a,o,c,u,h){return(o-u)*(t-h)>=(s-u)*(c-h)&&(s-u)*(a-h)>=(n-u)*(t-h)&&(n-u)*(c-h)>=(o-u)*(a-h)}function bl(s,t,n,a,o,c,u,h){return!(s===u&&t===h)&&Ny(s,t,n,a,o,c,u,h)}function pT(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!mT(s,t)&&(Pl(s,t)&&Pl(t,s)&&gT(s,t)&&(dn(s.prev,s,t.prev)||dn(s,t.prev,t))||ho(s,t)&&dn(s.prev,s,s.next)>0&&dn(t.prev,t,t.next)>0)}function dn(s,t,n){return(t.y-s.y)*(n.x-t.x)-(t.x-s.x)*(n.y-t.y)}function ho(s,t){return s.x===t.x&&s.y===t.y}function Uy(s,t,n,a){const o=vu(dn(s,t,n)),c=vu(dn(s,t,a)),u=vu(dn(n,a,s)),h=vu(dn(n,a,t));return!!(o!==c&&u!==h||o===0&&gu(s,n,t)||c===0&&gu(s,a,t)||u===0&&gu(n,s,a)||h===0&&gu(n,t,a))}function gu(s,t,n){return t.x<=Math.max(s.x,n.x)&&t.x>=Math.min(s.x,n.x)&&t.y<=Math.max(s.y,n.y)&&t.y>=Math.min(s.y,n.y)}function vu(s){return s>0?1:s<0?-1:0}function mT(s,t){let n=s;do{if(n.i!==s.i&&n.next.i!==s.i&&n.i!==t.i&&n.next.i!==t.i&&Uy(n,n.next,s,t))return!0;n=n.next}while(n!==s);return!1}function Pl(s,t){return dn(s.prev,s,s.next)<0?dn(s,t,s.next)>=0&&dn(s,s.prev,t)>=0:dn(s,t,s.prev)<0||dn(s,s.next,t)<0}function gT(s,t){let n=s,a=!1;const o=(s.x+t.x)/2,c=(s.y+t.y)/2;do n.y>c!=n.next.y>c&&n.next.y!==n.y&&o<(n.next.x-n.x)*(c-n.y)/(n.next.y-n.y)+n.x&&(a=!a),n=n.next;while(n!==s);return a}function Ly(s,t){const n=Pp(s.i,s.x,s.y),a=Pp(t.i,t.x,t.y),o=s.next,c=t.prev;return s.next=t,t.prev=s,n.next=o,o.prev=n,a.next=n,n.prev=a,c.next=a,a.prev=c,a}function V_(s,t,n,a){const o=Pp(s,t,n);return a?(o.next=a.next,o.prev=a,a.next.prev=o,a.next=o):(o.prev=o,o.next=o),o}function zl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Pp(s,t,n){return{i:s,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vT(s,t,n,a){let o=0;for(let c=t,u=n-a;c<n;c+=a)o+=(s[u]-s[c])*(s[c+1]+s[u+1]),u=c;return o}class _T{static triangulate(t,n,a=2){return eT(t,n,a)}}class so{static area(t){const n=t.length;let a=0;for(let o=n-1,c=0;c<n;o=c++)a+=t[o].x*t[c].y-t[c].x*t[o].y;return a*.5}static isClockWise(t){return so.area(t)<0}static triangulateShape(t,n){const a=[],o=[],c=[];k_(t),X_(a,t);let u=t.length;n.forEach(k_);for(let m=0;m<n.length;m++)o.push(u),u+=n[m].length,X_(a,n[m]);const h=_T.triangulate(a,o);for(let m=0;m<h.length;m+=3)c.push(h.slice(m,m+3));return c}}function k_(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function X_(s,t){for(let n=0;n<t.length;n++)s.push(t[n].x),s.push(t[n].y)}class Wu extends Kn{constructor(t=new um([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];const a=this,o=[],c=[];for(let h=0,m=t.length;h<m;h++){const p=t[h];u(p)}this.setAttribute("position",new un(o,3)),this.setAttribute("uv",new un(c,2)),this.computeVertexNormals();function u(h){const m=[],p=n.curveSegments!==void 0?n.curveSegments:12,g=n.steps!==void 0?n.steps:1,_=n.depth!==void 0?n.depth:1;let v=n.bevelEnabled!==void 0?n.bevelEnabled:!0,x=n.bevelThickness!==void 0?n.bevelThickness:.2,b=n.bevelSize!==void 0?n.bevelSize:x-.1,w=n.bevelOffset!==void 0?n.bevelOffset:0,M=n.bevelSegments!==void 0?n.bevelSegments:3;const S=n.extrudePath,B=n.UVGenerator!==void 0?n.UVGenerator:xT;let N,A=!1,I,L,P,T;if(S){N=S.getSpacedPoints(g),A=!0,v=!1;const St=S.isCatmullRomCurve3?S.closed:!1;I=S.computeFrenetFrames(g,St),L=new V,P=new V,T=new V}v||(M=0,x=0,b=0,w=0);const O=h.extractPoints(p);let X=O.shape;const G=O.holes;if(!so.isClockWise(X)){X=X.reverse();for(let St=0,wt=G.length;St<wt;St++){const At=G[St];so.isClockWise(At)&&(G[St]=At.reverse())}}function ut(St){const At=10000000000000001e-36;let Gt=St[0];for(let Bt=1;Bt<=St.length;Bt++){const se=Bt%St.length,te=St[se],ue=te.x-Gt.x,ge=te.y-Gt.y,k=ue*ue+ge*ge,xe=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(Gt.x),Math.abs(Gt.y)),Te=At*xe*xe;if(k<=Te){St.splice(se,1),Bt--;continue}Gt=te}}ut(X),G.forEach(ut);const dt=G.length,J=X;for(let St=0;St<dt;St++){const wt=G[St];X=X.concat(wt)}function z(St,wt,At){return wt||Oe("ExtrudeGeometry: vec does not exist"),St.clone().addScaledVector(wt,At)}const F=X.length;function Y(St,wt,At){let Gt,Bt,se;const te=St.x-wt.x,ue=St.y-wt.y,ge=At.x-St.x,k=At.y-St.y,xe=te*te+ue*ue,Te=te*k-ue*ge;if(Math.abs(Te)>Number.EPSILON){const D=Math.sqrt(xe),E=Math.sqrt(ge*ge+k*k),$=wt.x-ue/D,rt=wt.y+te/D,ht=At.x-k/E,Ct=At.y+ge/E,Ut=((ht-$)*k-(Ct-rt)*ge)/(te*k-ue*ge);Gt=$+te*Ut-St.x,Bt=rt+ue*Ut-St.y;const ft=Gt*Gt+Bt*Bt;if(ft<=2)return new zt(Gt,Bt);se=Math.sqrt(ft/2)}else{let D=!1;te>Number.EPSILON?ge>Number.EPSILON&&(D=!0):te<-Number.EPSILON?ge<-Number.EPSILON&&(D=!0):Math.sign(ue)===Math.sign(k)&&(D=!0),D?(Gt=-ue,Bt=te,se=Math.sqrt(xe)):(Gt=te,Bt=ue,se=Math.sqrt(xe/2))}return new zt(Gt/se,Bt/se)}const mt=[];for(let St=0,wt=J.length,At=wt-1,Gt=St+1;St<wt;St++,At++,Gt++)At===wt&&(At=0),Gt===wt&&(Gt=0),mt[St]=Y(J[St],J[At],J[Gt]);const bt=[];let U,j=mt.concat();for(let St=0,wt=dt;St<wt;St++){const At=G[St];U=[];for(let Gt=0,Bt=At.length,se=Bt-1,te=Gt+1;Gt<Bt;Gt++,se++,te++)se===Bt&&(se=0),te===Bt&&(te=0),U[Gt]=Y(At[Gt],At[se],At[te]);bt.push(U),j=j.concat(U)}let yt;if(M===0)yt=so.triangulateShape(J,G);else{const St=[],wt=[];for(let At=0;At<M;At++){const Gt=At/M,Bt=x*Math.cos(Gt*Math.PI/2),se=b*Math.sin(Gt*Math.PI/2)+w;for(let te=0,ue=J.length;te<ue;te++){const ge=z(J[te],mt[te],se);It(ge.x,ge.y,-Bt),Gt===0&&St.push(ge)}for(let te=0,ue=dt;te<ue;te++){const ge=G[te];U=bt[te];const k=[];for(let xe=0,Te=ge.length;xe<Te;xe++){const D=z(ge[xe],U[xe],se);It(D.x,D.y,-Bt),Gt===0&&k.push(D)}Gt===0&&wt.push(k)}}yt=so.triangulateShape(St,wt)}const Rt=yt.length,Ft=b+w;for(let St=0;St<F;St++){const wt=v?z(X[St],j[St],Ft):X[St];A?(P.copy(I.normals[0]).multiplyScalar(wt.x),L.copy(I.binormals[0]).multiplyScalar(wt.y),T.copy(N[0]).add(P).add(L),It(T.x,T.y,T.z)):It(wt.x,wt.y,0)}for(let St=1;St<=g;St++)for(let wt=0;wt<F;wt++){const At=v?z(X[wt],j[wt],Ft):X[wt];A?(P.copy(I.normals[St]).multiplyScalar(At.x),L.copy(I.binormals[St]).multiplyScalar(At.y),T.copy(N[St]).add(P).add(L),It(T.x,T.y,T.z)):It(At.x,At.y,_/g*St)}for(let St=M-1;St>=0;St--){const wt=St/M,At=x*Math.cos(wt*Math.PI/2),Gt=b*Math.sin(wt*Math.PI/2)+w;for(let Bt=0,se=J.length;Bt<se;Bt++){const te=z(J[Bt],mt[Bt],Gt);It(te.x,te.y,_+At)}for(let Bt=0,se=G.length;Bt<se;Bt++){const te=G[Bt];U=bt[Bt];for(let ue=0,ge=te.length;ue<ge;ue++){const k=z(te[ue],U[ue],Gt);A?It(k.x,k.y+N[g-1].y,N[g-1].x+At):It(k.x,k.y,_+At)}}}st(),Mt();function st(){const St=o.length/3;if(v){let wt=0,At=F*wt;for(let Gt=0;Gt<Rt;Gt++){const Bt=yt[Gt];ce(Bt[2]+At,Bt[1]+At,Bt[0]+At)}wt=g+M*2,At=F*wt;for(let Gt=0;Gt<Rt;Gt++){const Bt=yt[Gt];ce(Bt[0]+At,Bt[1]+At,Bt[2]+At)}}else{for(let wt=0;wt<Rt;wt++){const At=yt[wt];ce(At[2],At[1],At[0])}for(let wt=0;wt<Rt;wt++){const At=yt[wt];ce(At[0]+F*g,At[1]+F*g,At[2]+F*g)}}a.addGroup(St,o.length/3-St,0)}function Mt(){const St=o.length/3;let wt=0;Et(J,wt),wt+=J.length;for(let At=0,Gt=G.length;At<Gt;At++){const Bt=G[At];Et(Bt,wt),wt+=Bt.length}a.addGroup(St,o.length/3-St,1)}function Et(St,wt){let At=St.length;for(;--At>=0;){const Gt=At;let Bt=At-1;Bt<0&&(Bt=St.length-1);for(let se=0,te=g+M*2;se<te;se++){const ue=F*se,ge=F*(se+1),k=wt+Gt+ue,xe=wt+Bt+ue,Te=wt+Bt+ge,D=wt+Gt+ge;ie(k,xe,Te,D)}}}function It(St,wt,At){m.push(St),m.push(wt),m.push(At)}function ce(St,wt,At){Ue(St),Ue(wt),Ue(At);const Gt=o.length/3,Bt=B.generateTopUV(a,o,Gt-3,Gt-2,Gt-1);de(Bt[0]),de(Bt[1]),de(Bt[2])}function ie(St,wt,At,Gt){Ue(St),Ue(wt),Ue(Gt),Ue(wt),Ue(At),Ue(Gt);const Bt=o.length/3,se=B.generateSideWallUV(a,o,Bt-6,Bt-3,Bt-2,Bt-1);de(se[0]),de(se[1]),de(se[3]),de(se[1]),de(se[2]),de(se[3])}function Ue(St){o.push(m[St*3+0]),o.push(m[St*3+1]),o.push(m[St*3+2])}function de(St){c.push(St.x),c.push(St.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes,a=this.parameters.options;return yT(n,a,t)}static fromJSON(t,n){const a=[];for(let c=0,u=t.shapes.length;c<u;c++){const h=n[t.shapes[c]];a.push(h)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new Hu[o.type]().fromJSON(o)),new Wu(a,t.options)}}const xT={generateTopUV:function(s,t,n,a,o){const c=t[n*3],u=t[n*3+1],h=t[a*3],m=t[a*3+1],p=t[o*3],g=t[o*3+1];return[new zt(c,u),new zt(h,m),new zt(p,g)]},generateSideWallUV:function(s,t,n,a,o,c){const u=t[n*3],h=t[n*3+1],m=t[n*3+2],p=t[a*3],g=t[a*3+1],_=t[a*3+2],v=t[o*3],x=t[o*3+1],b=t[o*3+2],w=t[c*3],M=t[c*3+1],S=t[c*3+2];return Math.abs(h-g)<Math.abs(u-p)?[new zt(u,1-m),new zt(p,1-_),new zt(v,1-b),new zt(w,1-S)]:[new zt(h,1-m),new zt(g,1-_),new zt(x,1-b),new zt(M,1-S)]}};function yT(s,t,n){if(n.shapes=[],Array.isArray(s))for(let a=0,o=s.length;a<o;a++){const c=s[a];n.shapes.push(c.uuid)}else n.shapes.push(s.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}class qu extends Kn{constructor(t=1,n=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:a,heightSegments:o};const c=t/2,u=n/2,h=Math.floor(a),m=Math.floor(o),p=h+1,g=m+1,_=t/h,v=n/m,x=[],b=[],w=[],M=[];for(let S=0;S<g;S++){const B=S*v-u;for(let N=0;N<p;N++){const A=N*_-c;b.push(A,-B,0),w.push(0,0,1),M.push(N/h),M.push(1-S/m)}}for(let S=0;S<m;S++)for(let B=0;B<h;B++){const N=B+p*S,A=B+p*(S+1),I=B+1+p*(S+1),L=B+1+p*S;x.push(N,A,L),x.push(A,I,L)}this.setIndex(x),this.setAttribute("position",new un(b,3)),this.setAttribute("normal",new un(w,3)),this.setAttribute("uv",new un(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qu(t.width,t.height,t.widthSegments,t.heightSegments)}}class fm extends Kn{constructor(t=1,n=.4,a=12,o=48,c=Math.PI*2,u=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:a,tubularSegments:o,arc:c,thetaStart:u,thetaLength:h},a=Math.floor(a),o=Math.floor(o);const m=[],p=[],g=[],_=[],v=new V,x=new V,b=new V;for(let w=0;w<=a;w++){const M=u+w/a*h;for(let S=0;S<=o;S++){const B=S/o*c;x.x=(t+n*Math.cos(M))*Math.cos(B),x.y=(t+n*Math.cos(M))*Math.sin(B),x.z=n*Math.sin(M),p.push(x.x,x.y,x.z),v.x=t*Math.cos(B),v.y=t*Math.sin(B),b.subVectors(x,v).normalize(),g.push(b.x,b.y,b.z),_.push(S/o),_.push(w/a)}}for(let w=1;w<=a;w++)for(let M=1;M<=o;M++){const S=(o+1)*w+M-1,B=(o+1)*(w-1)+M-1,N=(o+1)*(w-1)+M,A=(o+1)*w+M;m.push(S,B,A),m.push(B,N,A)}this.setIndex(m),this.setAttribute("position",new un(p,3)),this.setAttribute("normal",new un(g,3)),this.setAttribute("uv",new un(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fm(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class hm extends Kn{constructor(t=new Ry(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),n=64,a=1,o=8,c=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:a,radialSegments:o,closed:c};const u=t.computeFrenetFrames(n,c);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const h=new V,m=new V,p=new zt;let g=new V;const _=[],v=[],x=[],b=[];w(),this.setIndex(b),this.setAttribute("position",new un(_,3)),this.setAttribute("normal",new un(v,3)),this.setAttribute("uv",new un(x,2));function w(){for(let N=0;N<n;N++)M(N);M(c===!1?n:0),B(),S()}function M(N){g=t.getPointAt(N/n,g);const A=u.normals[N],I=u.binormals[N];for(let L=0;L<=o;L++){const P=L/o*Math.PI*2,T=Math.sin(P),O=-Math.cos(P);m.x=O*A.x+T*I.x,m.y=O*A.y+T*I.y,m.z=O*A.z+T*I.z,m.normalize(),v.push(m.x,m.y,m.z),h.x=g.x+a*m.x,h.y=g.y+a*m.y,h.z=g.z+a*m.z,_.push(h.x,h.y,h.z)}}function S(){for(let N=1;N<=n;N++)for(let A=1;A<=o;A++){const I=(o+1)*(N-1)+(A-1),L=(o+1)*N+(A-1),P=(o+1)*N+A,T=(o+1)*(N-1)+A;b.push(I,L,T),b.push(L,P,T)}}function B(){for(let N=0;N<=n;N++)for(let A=0;A<=o;A++)p.x=N/n,p.y=A/o,x.push(p.x,p.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new hm(new Hu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function po(s){const t={};for(const n in s){t[n]={};for(const a in s[n]){const o=s[n][a];if(W_(o))o.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][a]=null):t[n][a]=o.clone();else if(Array.isArray(o))if(W_(o[0])){const c=[];for(let u=0,h=o.length;u<h;u++)c[u]=o[u].clone();t[n][a]=c}else t[n][a]=o.slice();else t[n][a]=o}}return t}function Yn(s){const t={};for(let n=0;n<s.length;n++){const a=po(s[n]);for(const o in a)t[o]=a[o]}return t}function W_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ST(s){const t=[];for(let n=0;n<s.length;n++)t.push(s[n].clone());return t}function Oy(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}const MT={clone:po,merge:Yn};var bT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ET=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sa extends vo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bT,this.fragmentShader=ET,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=po(t.uniforms),this.uniformsGroups=ST(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?n.uniforms[o]={type:"t",value:u.toJSON(t).uuid}:u&&u.isColor?n.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[o]={type:"m4",value:u.toArray()}:n.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(const a in t.uniforms){const o=t.uniforms[a];switch(this.uniforms[a]={},o.type){case"t":this.uniforms[a].value=n[o.value]||null;break;case"c":this.uniforms[a].value=new pe().setHex(o.value);break;case"v2":this.uniforms[a].value=new zt().fromArray(o.value);break;case"v3":this.uniforms[a].value=new V().fromArray(o.value);break;case"v4":this.uniforms[a].value=new hn().fromArray(o.value);break;case"m3":this.uniforms[a].value=new _e().fromArray(o.value);break;case"m4":this.uniforms[a].value=new sn().fromArray(o.value);break;default:this.uniforms[a].value=o.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const a in t.extensions)this.extensions[a]=t.extensions[a];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class TT extends sa{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zp extends vo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Up,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class AT extends vo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wT extends vo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Py extends Un{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class RT extends Py{constructor(t,n,a){super(t,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){const n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}}const Pd=new sn,q_=new V,Y_=new V;class CT{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new om,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,a=this.matrix;q_.setFromMatrixPosition(t.matrixWorld),n.position.copy(q_),Y_.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Y_),n.updateMatrixWorld(),Pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd,n.coordinateSystem,n.reversedDepth),n.coordinateSystem===Ul||n.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Pd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const _u=new V,xu=new ii,Zi=new V;class zy extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_u,xu,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,xu,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,n,a=!1){super.updateWorldMatrix(t,n,a),this.matrixWorld.decompose(_u,xu,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,xu,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gs=new V,Z_=new zt,K_=new zt;class Ni extends zy{constructor(t=50,n=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Ll*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,a){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,n){return this.getViewBounds(t,Z_,K_),n.subVectors(K_,Z_)}setViewOffset(t,n,a,o,c,u){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Tl*.5*this.fov)/this.zoom,a=2*n,o=this.aspect*a,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const m=u.fullWidth,p=u.fullHeight;c+=u.offsetX*o/m,n-=u.offsetY*a/p,o*=u.width/m,a*=u.height/p}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class dm extends zy{constructor(t=-1,n=1,a=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=a,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,a,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=a-t,u=a+t,h=o+n,m=o-n;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,u=c+p*this.view.width,h-=g*this.view.offsetY,m=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,u,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class DT extends CT{constructor(){super(new dm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class J_ extends Py{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new DT}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const eo=-90,no=1;class NT extends Un{constructor(t,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Ni(eo,no,t,n);o.layers=this.layers,this.add(o);const c=new Ni(eo,no,t,n);c.layers=this.layers,this.add(c);const u=new Ni(eo,no,t,n);u.layers=this.layers,this.add(u);const h=new Ni(eo,no,t,n);h.layers=this.layers,this.add(h);const m=new Ni(eo,no,t,n);m.layers=this.layers,this.add(m);const p=new Ni(eo,no,t,n);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[a,o,c,u,h,m]=n;for(const p of n)this.remove(p);if(t===$i)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Ul)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of n)this.add(p),p.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,u,h,m,p,g]=this.children,_=t.getRenderTarget(),v=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const w=a.texture.generateMipmaps;a.texture.generateMipmaps=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(a,0,o),M&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(a,1,o),M&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(a,2,o),M&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(a,3,o),M&&t.autoClear===!1&&t.clearDepth(),t.render(n,m),t.setRenderTarget(a,4,o),M&&t.autoClear===!1&&t.clearDepth(),t.render(n,p),a.texture.generateMipmaps=w,t.setRenderTarget(a,5,o),M&&t.autoClear===!1&&t.clearDepth(),t.render(n,g),t.setRenderTarget(_,v,x),t.xr.enabled=b,a.texture.needsPMREMUpdate=!0}}class UT extends Ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const j_=new sn;class LT{constructor(t,n,a=0,o=1/0){this.ray=new rm(t,n),this.near=a,this.far=o,this.camera=null,this.layers=new sm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Oe("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return j_.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(j_),this}intersectObject(t,n=!0,a=[]){return Ip(t,this,a,n),a.sort(Q_),a}intersectObjects(t,n=!0,a=[]){for(let o=0,c=t.length;o<c;o++)Ip(t[o],this,a,n);return a.sort(Q_),a}}function Q_(s,t){return s.distance-t.distance}function Ip(s,t,n,a){let o=!0;if(s.layers.test(t.layers)&&s.raycast(t,n)===!1&&(o=!1),o===!0&&a===!0){const c=s.children;for(let u=0,h=c.length;u<h;u++)Ip(c[u],t,n,!0)}}const ym=class ym{constructor(t,n,a,o){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,a,o)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let a=0;a<4;a++)this.elements[a]=t[a+n];return this}set(t,n,a,o){const c=this.elements;return c[0]=t,c[2]=n,c[1]=a,c[3]=o,this}};ym.prototype.isMatrix2=!0;let $_=ym;class OT extends VE{constructor(t=10,n=10,a=4473924,o=8947848){a=new pe(a),o=new pe(o);const c=n/2,u=t/n,h=t/2,m=[],p=[];for(let v=0,x=0,b=-h;v<=n;v++,b+=u){m.push(-h,0,b,h,0,b),m.push(b,0,-h,b,0,h);const w=v===c?a:o;w.toArray(p,x),x+=3,w.toArray(p,x),x+=3,w.toArray(p,x),x+=3,w.toArray(p,x),x+=3}const g=new Kn;g.setAttribute("position",new un(m,3)),g.setAttribute("color",new un(p,3));const _=new Sy({vertexColors:!0,toneMapped:!1});super(g,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function tx(s,t,n,a){const o=PT(a);switch(n){case hy:return s*t;case py:return s*t/o.components*o.byteLength;case Qp:return s*t/o.components*o.byteLength;case rr:return s*t*2/o.components*o.byteLength;case $p:return s*t*2/o.components*o.byteLength;case dy:return s*t*3/o.components*o.byteLength;case Gi:return s*t*4/o.components*o.byteLength;case tm:return s*t*4/o.components*o.byteLength;case Au:case wu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ru:case Cu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ip:case sp:return Math.max(s,16)*Math.max(t,8)/4;case np:case ap:return Math.max(s,8)*Math.max(t,8)/2;case rp:case op:case cp:case up:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case lp:case Lu:case fp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dp:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case pp:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case mp:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case gp:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case vp:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _p:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xp:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case yp:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Sp:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Mp:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case bp:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ep:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Tp:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ap:case wp:case Rp:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Cp:case Dp:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ou:case Np:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function PT(s){switch(s){case xi:case ly:return{byteLength:1,components:1};case Dl:case cy:case za:return{byteLength:2,components:1};case Jp:case jp:return{byteLength:2,components:4};case aa:case Kp:case Qi:return{byteLength:4,components:1};case uy:case fy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zp}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zp);function Iy(){let s=null,t=!1,n=null,a=null;function o(c,u){n(c,u),a=s.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&s!==null&&(a=s.requestAnimationFrame(o),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(c){n=c},setContext:function(c){s=c}}}function zT(s){const t=new WeakMap;function n(h,m){const p=h.array,g=h.usage,_=p.byteLength,v=s.createBuffer();s.bindBuffer(m,v),s.bufferData(m,p,g),h.onUploadCallback();let x;if(p instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)x=s.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?x=s.HALF_FLOAT:x=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)x=s.SHORT;else if(p instanceof Uint32Array)x=s.UNSIGNED_INT;else if(p instanceof Int32Array)x=s.INT;else if(p instanceof Int8Array)x=s.BYTE;else if(p instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:x,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function a(h,m,p){const g=m.array,_=m.updateRanges;if(s.bindBuffer(p,h),_.length===0)s.bufferSubData(p,0,g);else{_.sort((x,b)=>x.start-b.start);let v=0;for(let x=1;x<_.length;x++){const b=_[v],w=_[x];w.start<=b.start+b.count+1?b.count=Math.max(b.count,w.start+w.count-b.start):(++v,_[v]=w)}_.length=v+1;for(let x=0,b=_.length;x<b;x++){const w=_[x];s.bufferSubData(p,w.start*g.BYTES_PER_ELEMENT,g,w.start,w.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(s.deleteBuffer(m.buffer),t.delete(h))}function u(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=t.get(h);if(p===void 0)t.set(h,n(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(p.buffer,h,m),p.version=h.version}}return{get:o,remove:c,update:u}}var IT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,BT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,FT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,HT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,VT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,XT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,qT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,KT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,JT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,jT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,QT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$T=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,r1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,o1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,l1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,c1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d1="gl_FragColor = linearToOutputTexel( gl_FragColor );",p1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,T1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,C1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,D1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,P1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,z1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,I1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,B1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F1=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,H1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Y1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,tA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,iA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,oA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,dA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_A=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,SA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,MA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,EA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,TA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,wA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,RA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,DA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,NA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,UA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,LA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,OA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,PA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const IA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,BA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,XA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,WA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,YA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ZA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,JA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,QA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$A=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ew=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,aw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ow=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,hw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ee={alphahash_fragment:IT,alphahash_pars_fragment:BT,alphamap_fragment:FT,alphamap_pars_fragment:HT,alphatest_fragment:GT,alphatest_pars_fragment:VT,aomap_fragment:kT,aomap_pars_fragment:XT,batching_pars_vertex:WT,batching_vertex:qT,begin_vertex:YT,beginnormal_vertex:ZT,bsdfs:KT,iridescence_fragment:JT,bumpmap_pars_fragment:jT,clipping_planes_fragment:QT,clipping_planes_pars_fragment:$T,clipping_planes_pars_vertex:t1,clipping_planes_vertex:e1,color_fragment:n1,color_pars_fragment:i1,color_pars_vertex:a1,color_vertex:s1,common:r1,cube_uv_reflection_fragment:o1,defaultnormal_vertex:l1,displacementmap_pars_vertex:c1,displacementmap_vertex:u1,emissivemap_fragment:f1,emissivemap_pars_fragment:h1,colorspace_fragment:d1,colorspace_pars_fragment:p1,envmap_fragment:m1,envmap_common_pars_fragment:g1,envmap_pars_fragment:v1,envmap_pars_vertex:_1,envmap_physical_pars_fragment:C1,envmap_vertex:x1,fog_vertex:y1,fog_pars_vertex:S1,fog_fragment:M1,fog_pars_fragment:b1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:T1,lights_lambert_fragment:A1,lights_lambert_pars_fragment:w1,lights_pars_begin:R1,lights_toon_fragment:D1,lights_toon_pars_fragment:N1,lights_phong_fragment:U1,lights_phong_pars_fragment:L1,lights_physical_fragment:O1,lights_physical_pars_fragment:P1,lights_fragment_begin:z1,lights_fragment_maps:I1,lights_fragment_end:B1,lightprobes_pars_fragment:F1,logdepthbuf_fragment:H1,logdepthbuf_pars_fragment:G1,logdepthbuf_pars_vertex:V1,logdepthbuf_vertex:k1,map_fragment:X1,map_pars_fragment:W1,map_particle_fragment:q1,map_particle_pars_fragment:Y1,metalnessmap_fragment:Z1,metalnessmap_pars_fragment:K1,morphinstance_vertex:J1,morphcolor_vertex:j1,morphnormal_vertex:Q1,morphtarget_pars_vertex:$1,morphtarget_vertex:tA,normal_fragment_begin:eA,normal_fragment_maps:nA,normal_pars_fragment:iA,normal_pars_vertex:aA,normal_vertex:sA,normalmap_pars_fragment:rA,clearcoat_normal_fragment_begin:oA,clearcoat_normal_fragment_maps:lA,clearcoat_pars_fragment:cA,iridescence_pars_fragment:uA,opaque_fragment:fA,packing:hA,premultiplied_alpha_fragment:dA,project_vertex:pA,dithering_fragment:mA,dithering_pars_fragment:gA,roughnessmap_fragment:vA,roughnessmap_pars_fragment:_A,shadowmap_pars_fragment:xA,shadowmap_pars_vertex:yA,shadowmap_vertex:SA,shadowmask_pars_fragment:MA,skinbase_vertex:bA,skinning_pars_vertex:EA,skinning_vertex:TA,skinnormal_vertex:AA,specularmap_fragment:wA,specularmap_pars_fragment:RA,tonemapping_fragment:CA,tonemapping_pars_fragment:DA,transmission_fragment:NA,transmission_pars_fragment:UA,uv_pars_fragment:LA,uv_pars_vertex:OA,uv_vertex:PA,worldpos_vertex:zA,background_vert:IA,background_frag:BA,backgroundCube_vert:FA,backgroundCube_frag:HA,cube_vert:GA,cube_frag:VA,depth_vert:kA,depth_frag:XA,distance_vert:WA,distance_frag:qA,equirect_vert:YA,equirect_frag:ZA,linedashed_vert:KA,linedashed_frag:JA,meshbasic_vert:jA,meshbasic_frag:QA,meshlambert_vert:$A,meshlambert_frag:tw,meshmatcap_vert:ew,meshmatcap_frag:nw,meshnormal_vert:iw,meshnormal_frag:aw,meshphong_vert:sw,meshphong_frag:rw,meshphysical_vert:ow,meshphysical_frag:lw,meshtoon_vert:cw,meshtoon_frag:uw,points_vert:fw,points_frag:hw,shadow_vert:dw,shadow_frag:pw,sprite_vert:mw,sprite_frag:gw},kt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Ji={basic:{uniforms:Yn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Yn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Yn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Yn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Yn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Yn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Yn([kt.points,kt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Yn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Yn([kt.common,kt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Yn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Yn([kt.sprite,kt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Yn([kt.common,kt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Yn([kt.lights,kt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Ji.physical={uniforms:Yn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};const yu={r:0,b:0,g:0},vw=new sn,By=new _e;By.set(-1,0,0,0,1,0,0,0,1);function _w(s,t,n,a,o,c){const u=new pe(0);let h=o===!0?0:1,m,p,g=null,_=0,v=null;function x(B){let N=B.isScene===!0?B.background:null;if(N&&N.isTexture){const A=B.backgroundBlurriness>0;N=t.get(N,A)}return N}function b(B){let N=!1;const A=x(B);A===null?M(u,h):A&&A.isColor&&(M(A,1),N=!0);const I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,c):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,c),(s.autoClear||N)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function w(B,N){const A=x(N);A&&(A.isCubeTexture||A.mapping===ku)?(p===void 0&&(p=new Ge(new ws(1,1,1),new sa({name:"BackgroundCubeMaterial",uniforms:po(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(I,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p)),p.material.uniforms.envMap.value=A,p.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(vw.makeRotationFromEuler(N.backgroundRotation)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(By),p.material.toneMapped=Pe.getTransfer(A.colorSpace)!==Ke,(g!==A||_!==A.version||v!==s.toneMapping)&&(p.material.needsUpdate=!0,g=A,_=A.version,v=s.toneMapping),p.layers.enableAll(),B.unshift(p,p.geometry,p.material,0,0,null)):A&&A.isTexture&&(m===void 0&&(m=new Ge(new qu(2,2),new sa({name:"BackgroundMaterial",uniforms:po(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=A,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.toneMapped=Pe.getTransfer(A.colorSpace)!==Ke,A.matrixAutoUpdate===!0&&A.updateMatrix(),m.material.uniforms.uvTransform.value.copy(A.matrix),(g!==A||_!==A.version||v!==s.toneMapping)&&(m.material.needsUpdate=!0,g=A,_=A.version,v=s.toneMapping),m.layers.enableAll(),B.unshift(m,m.geometry,m.material,0,0,null))}function M(B,N){B.getRGB(yu,Oy(s)),n.buffers.color.setClear(yu.r,yu.g,yu.b,N,c)}function S(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return u},setClearColor:function(B,N=1){u.set(B),h=N,M(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(B){h=B,M(u,h)},render:b,addToRenderList:w,dispose:S}}function xw(s,t){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),a={},o=v(null);let c=o,u=!1;function h(G,Z,ut,dt,J){let z=!1;const F=_(G,dt,ut,Z);c!==F&&(c=F,p(c.object)),z=x(G,dt,ut,J),z&&b(G,dt,ut,J),J!==null&&t.update(J,s.ELEMENT_ARRAY_BUFFER),(z||u)&&(u=!1,A(G,Z,ut,dt),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function m(){return s.createVertexArray()}function p(G){return s.bindVertexArray(G)}function g(G){return s.deleteVertexArray(G)}function _(G,Z,ut,dt){const J=dt.wireframe===!0;let z=a[Z.id];z===void 0&&(z={},a[Z.id]=z);const F=G.isInstancedMesh===!0?G.id:0;let Y=z[F];Y===void 0&&(Y={},z[F]=Y);let mt=Y[ut.id];mt===void 0&&(mt={},Y[ut.id]=mt);let bt=mt[J];return bt===void 0&&(bt=v(m()),mt[J]=bt),bt}function v(G){const Z=[],ut=[],dt=[];for(let J=0;J<n;J++)Z[J]=0,ut[J]=0,dt[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:ut,attributeDivisors:dt,object:G,attributes:{},index:null}}function x(G,Z,ut,dt){const J=c.attributes,z=Z.attributes;let F=0;const Y=ut.getAttributes();for(const mt in Y)if(Y[mt].location>=0){const U=J[mt];let j=z[mt];if(j===void 0&&(mt==="instanceMatrix"&&G.instanceMatrix&&(j=G.instanceMatrix),mt==="instanceColor"&&G.instanceColor&&(j=G.instanceColor)),U===void 0||U.attribute!==j||j&&U.data!==j.data)return!0;F++}return c.attributesNum!==F||c.index!==dt}function b(G,Z,ut,dt){const J={},z=Z.attributes;let F=0;const Y=ut.getAttributes();for(const mt in Y)if(Y[mt].location>=0){let U=z[mt];U===void 0&&(mt==="instanceMatrix"&&G.instanceMatrix&&(U=G.instanceMatrix),mt==="instanceColor"&&G.instanceColor&&(U=G.instanceColor));const j={};j.attribute=U,U&&U.data&&(j.data=U.data),J[mt]=j,F++}c.attributes=J,c.attributesNum=F,c.index=dt}function w(){const G=c.newAttributes;for(let Z=0,ut=G.length;Z<ut;Z++)G[Z]=0}function M(G){S(G,0)}function S(G,Z){const ut=c.newAttributes,dt=c.enabledAttributes,J=c.attributeDivisors;ut[G]=1,dt[G]===0&&(s.enableVertexAttribArray(G),dt[G]=1),J[G]!==Z&&(s.vertexAttribDivisor(G,Z),J[G]=Z)}function B(){const G=c.newAttributes,Z=c.enabledAttributes;for(let ut=0,dt=Z.length;ut<dt;ut++)Z[ut]!==G[ut]&&(s.disableVertexAttribArray(ut),Z[ut]=0)}function N(G,Z,ut,dt,J,z,F){F===!0?s.vertexAttribIPointer(G,Z,ut,J,z):s.vertexAttribPointer(G,Z,ut,dt,J,z)}function A(G,Z,ut,dt){w();const J=dt.attributes,z=ut.getAttributes(),F=Z.defaultAttributeValues;for(const Y in z){const mt=z[Y];if(mt.location>=0){let bt=J[Y];if(bt===void 0&&(Y==="instanceMatrix"&&G.instanceMatrix&&(bt=G.instanceMatrix),Y==="instanceColor"&&G.instanceColor&&(bt=G.instanceColor)),bt!==void 0){const U=bt.normalized,j=bt.itemSize,yt=t.get(bt);if(yt===void 0)continue;const Rt=yt.buffer,Ft=yt.type,st=yt.bytesPerElement,Mt=Ft===s.INT||Ft===s.UNSIGNED_INT||bt.gpuType===Kp;if(bt.isInterleavedBufferAttribute){const Et=bt.data,It=Et.stride,ce=bt.offset;if(Et.isInstancedInterleavedBuffer){for(let ie=0;ie<mt.locationSize;ie++)S(mt.location+ie,Et.meshPerAttribute);G.isInstancedMesh!==!0&&dt._maxInstanceCount===void 0&&(dt._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let ie=0;ie<mt.locationSize;ie++)M(mt.location+ie);s.bindBuffer(s.ARRAY_BUFFER,Rt);for(let ie=0;ie<mt.locationSize;ie++)N(mt.location+ie,j/mt.locationSize,Ft,U,It*st,(ce+j/mt.locationSize*ie)*st,Mt)}else{if(bt.isInstancedBufferAttribute){for(let Et=0;Et<mt.locationSize;Et++)S(mt.location+Et,bt.meshPerAttribute);G.isInstancedMesh!==!0&&dt._maxInstanceCount===void 0&&(dt._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Et=0;Et<mt.locationSize;Et++)M(mt.location+Et);s.bindBuffer(s.ARRAY_BUFFER,Rt);for(let Et=0;Et<mt.locationSize;Et++)N(mt.location+Et,j/mt.locationSize,Ft,U,j*st,j/mt.locationSize*Et*st,Mt)}}else if(F!==void 0){const U=F[Y];if(U!==void 0)switch(U.length){case 2:s.vertexAttrib2fv(mt.location,U);break;case 3:s.vertexAttrib3fv(mt.location,U);break;case 4:s.vertexAttrib4fv(mt.location,U);break;default:s.vertexAttrib1fv(mt.location,U)}}}}B()}function I(){O();for(const G in a){const Z=a[G];for(const ut in Z){const dt=Z[ut];for(const J in dt){const z=dt[J];for(const F in z)g(z[F].object),delete z[F];delete dt[J]}}delete a[G]}}function L(G){if(a[G.id]===void 0)return;const Z=a[G.id];for(const ut in Z){const dt=Z[ut];for(const J in dt){const z=dt[J];for(const F in z)g(z[F].object),delete z[F];delete dt[J]}}delete a[G.id]}function P(G){for(const Z in a){const ut=a[Z];for(const dt in ut){const J=ut[dt];if(J[G.id]===void 0)continue;const z=J[G.id];for(const F in z)g(z[F].object),delete z[F];delete J[G.id]}}}function T(G){for(const Z in a){const ut=a[Z],dt=G.isInstancedMesh===!0?G.id:0,J=ut[dt];if(J!==void 0){for(const z in J){const F=J[z];for(const Y in F)g(F[Y].object),delete F[Y];delete J[z]}delete ut[dt],Object.keys(ut).length===0&&delete a[Z]}}}function O(){X(),u=!0,c!==o&&(c=o,p(c.object))}function X(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:O,resetDefaultState:X,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfObject:T,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:M,disableUnusedAttributes:B}}function yw(s,t,n){let a;function o(m){a=m}function c(m,p){s.drawArrays(a,m,p),n.update(p,a,1)}function u(m,p,g){g!==0&&(s.drawArraysInstanced(a,m,p,g),n.update(p,a,g))}function h(m,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,m,0,p,0,g);let v=0;for(let x=0;x<g;x++)v+=p[x];n.update(v,a,1)}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=h}function Sw(s,t,n,a){let o;function c(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");o=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(P){return!(P!==Gi&&a.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(P){const T=P===za&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==xi&&a.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Qi&&!T)}function m(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=n.precision!==void 0?n.precision:"highp";const g=m(p);g!==p&&(he("WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const _=n.logarithmicDepthBuffer===!0,v=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control");n.reversedDepthBuffer===!0&&v===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const x=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),B=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=s.getParameter(s.MAX_SAMPLES),L=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:u,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:v,maxTextures:x,maxVertexTextures:b,maxTextureSize:w,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:B,maxVaryings:N,maxFragmentUniforms:A,maxSamples:I,samples:L}}function Mw(s){const t=this;let n=null,a=0,o=!1,c=!1;const u=new _s,h=new _e,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const x=_.length!==0||v||a!==0||o;return o=v,a=_.length,x},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,v){n=g(_,v,0)},this.setState=function(_,v,x){const b=_.clippingPlanes,w=_.clipIntersection,M=_.clipShadows,S=s.get(_);if(!o||b===null||b.length===0||c&&!M)c?g(null):p();else{const B=c?0:a,N=B*4;let A=S.clippingState||null;m.value=A,A=g(b,v,N,x);for(let I=0;I!==N;++I)A[I]=n[I];S.clippingState=A,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=B}};function p(){m.value!==n&&(m.value=n,m.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function g(_,v,x,b){const w=_!==null?_.length:0;let M=null;if(w!==0){if(M=m.value,b!==!0||M===null){const S=x+w*4,B=v.matrixWorldInverse;h.getNormalMatrix(B),(M===null||M.length<S)&&(M=new Float32Array(S));for(let N=0,A=x;N!==w;++N,A+=4)u.copy(_[N]).applyMatrix4(B,h),u.normal.toArray(M,A),M[A+3]=u.constant}m.value=M,m.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,M}}const Ss=4,ex=[.125,.215,.35,.446,.526,.582],nr=20,bw=256,_l=new dm,nx=new pe;let zd=null,Id=0,Bd=0,Fd=!1;const Ew=new V;class ix{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,a=.1,o=100,c={}){const{size:u=256,position:h=Ew}=c;zd=this._renderer.getRenderTarget(),Id=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(t,a,o,m,h),n>0&&this._blur(m,0,0,n),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(zd,Id,Bd),this._renderer.xr.enabled=Fd,t.scissorTest=!1,io(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===sr||t.mapping===uo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zd=this._renderer.getRenderTarget(),Id=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:za,format:Gi,colorSpace:Pu,depthBuffer:!1},o=ax(t,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ax(t,n,a);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Tw(c)),this._blurMaterial=ww(c,t,n),this._ggxMaterial=Aw(c,t,n)}return o}_compileMaterial(t){const n=new Ge(new Kn,t);this._renderer.compile(n,_l)}_sceneToCubeUV(t,n,a,o,c){const m=new Ni(90,1,n,a),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],_=this._renderer,v=_.autoClear,x=_.toneMapping;_.getClearColor(nx),_.toneMapping=ea,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(o),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ge(new ws,new yy({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1})));const w=this._backgroundBox,M=w.material;let S=!1;const B=t.background;B?B.isColor&&(M.color.copy(B),t.background=null,S=!0):(M.color.copy(nx),S=!0);for(let N=0;N<6;N++){const A=N%3;A===0?(m.up.set(0,p[N],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+g[N],c.y,c.z)):A===1?(m.up.set(0,0,p[N]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+g[N],c.z)):(m.up.set(0,p[N],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+g[N]));const I=this._cubeSize;io(o,A*I,N>2?I:0,I,I),_.setRenderTarget(o),S&&_.render(w,m),_.render(t,m)}_.toneMapping=x,_.autoClear=v,t.background=B}_textureToCubeUV(t,n){const a=this._renderer,o=t.mapping===sr||t.mapping===uo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=rx()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sx());const c=o?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=c;const h=c.uniforms;h.envMap.value=t;const m=this._cubeSize;io(n,0,0,3*m,2*m),a.setRenderTarget(n),a.render(u,_l)}_applyPMREM(t){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const o=this._lodMeshes.length;for(let c=1;c<o;c++)this._applyGGXFilter(t,c-1,c);n.autoClear=a}_applyGGXFilter(t,n,a){const o=this._renderer,c=this._pingPongRenderTarget,u=this._ggxMaterial,h=this._lodMeshes[a];h.material=u;const m=u.uniforms,p=a/(this._lodMeshes.length-1),g=n/(this._lodMeshes.length-1),_=Math.sqrt(p*p-g*g),v=0+p*1.25,x=_*v,{_lodMax:b}=this,w=this._sizeLods[a],M=3*w*(a>b-Ss?a-b+Ss:0),S=4*(this._cubeSize-w);m.envMap.value=t.texture,m.roughness.value=x,m.mipInt.value=b-n,io(c,M,S,3*w,2*w),o.setRenderTarget(c),o.render(h,_l),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=b-a,io(t,M,S,3*w,2*w),o.setRenderTarget(t),o.render(h,_l)}_blur(t,n,a,o,c){const u=this._pingPongRenderTarget;this._halfBlur(t,u,n,a,o,"latitudinal",c),this._halfBlur(u,t,a,a,o,"longitudinal",c)}_halfBlur(t,n,a,o,c,u,h){const m=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&Oe("blur direction must be either latitudinal or longitudinal!");const g=3,_=this._lodMeshes[o];_.material=p;const v=p.uniforms,x=this._sizeLods[a]-1,b=isFinite(c)?Math.PI/(2*x):2*Math.PI/(2*nr-1),w=c/b,M=isFinite(c)?1+Math.floor(g*w):nr;M>nr&&he(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${nr}`);const S=[];let B=0;for(let P=0;P<nr;++P){const T=P/w,O=Math.exp(-T*T/2);S.push(O),P===0?B+=O:P<M&&(B+=2*O)}for(let P=0;P<S.length;P++)S[P]=S[P]/B;v.envMap.value=t.texture,v.samples.value=M,v.weights.value=S,v.latitudinal.value=u==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:N}=this;v.dTheta.value=b,v.mipInt.value=N-a;const A=this._sizeLods[o],I=3*A*(o>N-Ss?o-N+Ss:0),L=4*(this._cubeSize-A);io(n,I,L,3*A,2*A),m.setRenderTarget(n),m.render(_,_l)}}function Tw(s){const t=[],n=[],a=[];let o=s;const c=s-Ss+1+ex.length;for(let u=0;u<c;u++){const h=Math.pow(2,o);t.push(h);let m=1/h;u>s-Ss?m=ex[u-s+Ss-1]:u===0&&(m=0),n.push(m);const p=1/(h-2),g=-p,_=1+p,v=[g,g,_,g,_,_,g,g,_,_,g,_],x=6,b=6,w=3,M=2,S=1,B=new Float32Array(w*b*x),N=new Float32Array(M*b*x),A=new Float32Array(S*b*x);for(let L=0;L<x;L++){const P=L%3*2/3-1,T=L>2?0:-1,O=[P,T,0,P+2/3,T,0,P+2/3,T+1,0,P,T,0,P+2/3,T+1,0,P,T+1,0];B.set(O,w*b*L),N.set(v,M*b*L);const X=[L,L,L,L,L,L];A.set(X,S*b*L)}const I=new Kn;I.setAttribute("position",new ia(B,w)),I.setAttribute("uv",new ia(N,M)),I.setAttribute("faceIndex",new ia(A,S)),a.push(new Ge(I,null)),o>Ss&&o--}return{lodMeshes:a,sizeLods:t,sigmas:n}}function ax(s,t,n){const a=new na(s,t,n);return a.texture.mapping=ku,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function io(s,t,n,a,o){s.viewport.set(t,n,a,o),s.scissor.set(t,n,a,o)}function Aw(s,t,n){return new sa({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:bw,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Oa,depthTest:!1,depthWrite:!1})}function ww(s,t,n){const a=new Float32Array(nr),o=new V(0,1,0);return new sa({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Oa,depthTest:!1,depthWrite:!1})}function sx(){return new sa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Oa,depthTest:!1,depthWrite:!1})}function rx(){return new sa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oa,depthTest:!1,depthWrite:!1})}function Yu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class Fy extends na{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},o=[a,a,a,a,a,a];this.texture=new My(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new ws(5,5,5),c=new sa({name:"CubemapFromEquirect",uniforms:po(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:ai,blending:Oa});c.uniforms.tEquirect.value=n;const u=new Ge(o,c),h=n.minFilter;return n.minFilter===ir&&(n.minFilter=Xn),new NT(1,10,this).update(t,u),n.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(t,n=!0,a=!0,o=!0){const c=t.getRenderTarget();for(let u=0;u<6;u++)t.setRenderTarget(this,u),t.clear(n,a,o);t.setRenderTarget(c)}}function Rw(s){let t=new WeakMap,n=new WeakMap,a=null;function o(v,x=!1){return v==null?null:x?u(v):c(v)}function c(v){if(v&&v.isTexture){const x=v.mapping;if(x===rd||x===od)if(t.has(v)){const b=t.get(v).texture;return h(b,v.mapping)}else{const b=v.image;if(b&&b.height>0){const w=new Fy(b.height);return w.fromEquirectangularTexture(s,v),t.set(v,w),v.addEventListener("dispose",p),h(w.texture,v.mapping)}else return null}}return v}function u(v){if(v&&v.isTexture){const x=v.mapping,b=x===rd||x===od,w=x===sr||x===uo;if(b||w){let M=n.get(v);const S=M!==void 0?M.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==S)return a===null&&(a=new ix(s)),M=b?a.fromEquirectangular(v,M):a.fromCubemap(v,M),M.texture.pmremVersion=v.pmremVersion,n.set(v,M),M.texture;if(M!==void 0)return M.texture;{const B=v.image;return b&&B&&B.height>0||w&&B&&m(B)?(a===null&&(a=new ix(s)),M=b?a.fromEquirectangular(v):a.fromCubemap(v),M.texture.pmremVersion=v.pmremVersion,n.set(v,M),v.addEventListener("dispose",g),M.texture):null}}}return v}function h(v,x){return x===rd?v.mapping=sr:x===od&&(v.mapping=uo),v}function m(v){let x=0;const b=6;for(let w=0;w<b;w++)v[w]!==void 0&&x++;return x===b}function p(v){const x=v.target;x.removeEventListener("dispose",p);const b=t.get(x);b!==void 0&&(t.delete(x),b.dispose())}function g(v){const x=v.target;x.removeEventListener("dispose",g);const b=n.get(x);b!==void 0&&(n.delete(x),b.dispose())}function _(){t=new WeakMap,n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:o,dispose:_}}function Cw(s){const t={};function n(a){if(t[a]!==void 0)return t[a];const o=s.getExtension(a);return t[a]=o,o}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const o=n(a);return o===null&&oo("WebGLRenderer: "+a+" extension not supported."),o}}}function Dw(s,t,n,a){const o={},c=new WeakMap;function u(_){const v=_.target;v.index!==null&&t.remove(v.index);for(const b in v.attributes)t.remove(v.attributes[b]);v.removeEventListener("dispose",u),delete o[v.id];const x=c.get(v);x&&(t.remove(x),c.delete(v)),a.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function h(_,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,n.memory.geometries++),v}function m(_){const v=_.attributes;for(const x in v)t.update(v[x],s.ARRAY_BUFFER)}function p(_){const v=[],x=_.index,b=_.attributes.position;let w=0;if(b===void 0)return;if(x!==null){const B=x.array;w=x.version;for(let N=0,A=B.length;N<A;N+=3){const I=B[N+0],L=B[N+1],P=B[N+2];v.push(I,L,L,P,P,I)}}else{const B=b.array;w=b.version;for(let N=0,A=B.length/3-1;N<A;N+=3){const I=N+0,L=N+1,P=N+2;v.push(I,L,L,P,P,I)}}const M=new(b.count>=65535?xy:_y)(v,1);M.version=w;const S=c.get(_);S&&t.remove(S),c.set(_,M)}function g(_){const v=c.get(_);if(v){const x=_.index;x!==null&&v.version<x.version&&p(_)}else p(_);return c.get(_)}return{get:h,update:m,getWireframeAttribute:g}}function Nw(s,t,n){let a;function o(_){a=_}let c,u;function h(_){c=_.type,u=_.bytesPerElement}function m(_,v){s.drawElements(a,v,c,_*u),n.update(v,a,1)}function p(_,v,x){x!==0&&(s.drawElementsInstanced(a,v,c,_*u,x),n.update(v,a,x))}function g(_,v,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,v,0,c,_,0,x);let w=0;for(let M=0;M<x;M++)w+=v[M];n.update(w,a,1)}this.setMode=o,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=g}function Uw(s){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,u,h){switch(n.calls++,u){case s.TRIANGLES:n.triangles+=h*(c/3);break;case s.LINES:n.lines+=h*(c/2);break;case s.LINE_STRIP:n.lines+=h*(c-1);break;case s.LINE_LOOP:n.lines+=h*c;break;case s.POINTS:n.points+=h*c;break;default:Oe("WebGLInfo: Unknown draw mode:",u);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:a}}function Lw(s,t,n){const a=new WeakMap,o=new hn;function c(u,h,m){const p=u.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let v=a.get(h);if(v===void 0||v.count!==_){let X=function(){T.dispose(),a.delete(h),h.removeEventListener("dispose",X)};var x=X;v!==void 0&&v.texture.dispose();const b=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],B=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let A=0;b===!0&&(A=1),w===!0&&(A=2),M===!0&&(A=3);let I=h.attributes.position.count*A,L=1;I>t.maxTextureSize&&(L=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const P=new Float32Array(I*L*4*_),T=new gy(P,I,L,_);T.type=Qi,T.needsUpdate=!0;const O=A*4;for(let G=0;G<_;G++){const Z=S[G],ut=B[G],dt=N[G],J=I*L*4*G;for(let z=0;z<Z.count;z++){const F=z*O;b===!0&&(o.fromBufferAttribute(Z,z),P[J+F+0]=o.x,P[J+F+1]=o.y,P[J+F+2]=o.z,P[J+F+3]=0),w===!0&&(o.fromBufferAttribute(ut,z),P[J+F+4]=o.x,P[J+F+5]=o.y,P[J+F+6]=o.z,P[J+F+7]=0),M===!0&&(o.fromBufferAttribute(dt,z),P[J+F+8]=o.x,P[J+F+9]=o.y,P[J+F+10]=o.z,P[J+F+11]=dt.itemSize===4?o.w:1)}}v={count:_,texture:T,size:new zt(I,L)},a.set(h,v),h.addEventListener("dispose",X)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",u.morphTexture,n);else{let b=0;for(let M=0;M<p.length;M++)b+=p[M];const w=h.morphTargetsRelative?1:1-b;m.getUniforms().setValue(s,"morphTargetBaseInfluence",w),m.getUniforms().setValue(s,"morphTargetInfluences",p)}m.getUniforms().setValue(s,"morphTargetsTexture",v.texture,n),m.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:c}}function Ow(s,t,n,a,o){let c=new WeakMap;function u(p){const g=o.render.frame,_=p.geometry,v=t.get(p,_);if(c.get(v)!==g&&(t.update(v),c.set(v,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),c.get(p)!==g&&(n.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,s.ARRAY_BUFFER),c.set(p,g))),p.isSkinnedMesh){const x=p.skeleton;c.get(x)!==g&&(x.update(),c.set(x,g))}return v}function h(){c=new WeakMap}function m(p){const g=p.target;g.removeEventListener("dispose",m),a.releaseStatesOfObject(g),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:u,dispose:h}}const Pw={[ty]:"LINEAR_TONE_MAPPING",[ey]:"REINHARD_TONE_MAPPING",[ny]:"CINEON_TONE_MAPPING",[iy]:"ACES_FILMIC_TONE_MAPPING",[sy]:"AGX_TONE_MAPPING",[ry]:"NEUTRAL_TONE_MAPPING",[ay]:"CUSTOM_TONE_MAPPING"};function zw(s,t,n,a,o,c){const u=new na(t,n,{type:s,depthBuffer:o,stencilBuffer:c,samples:a?4:0,depthTexture:o?new fo(t,n):void 0}),h=new na(t,n,{type:za,depthBuffer:!1,stencilBuffer:!1}),m=new Kn;m.setAttribute("position",new un([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new un([0,2,0,0,2,0],2));const p=new TT({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new Ge(m,p),_=new dm(-1,1,1,-1,0,1);let v=null,x=null,b=!1,w,M=null,S=[],B=!1;this.setSize=function(N,A){u.setSize(N,A),h.setSize(N,A);for(let I=0;I<S.length;I++){const L=S[I];L.setSize&&L.setSize(N,A)}},this.setEffects=function(N){S=N,B=S.length>0&&S[0].isRenderPass===!0;const A=u.width,I=u.height;for(let L=0;L<S.length;L++){const P=S[L];P.setSize&&P.setSize(A,I)}},this.begin=function(N,A){if(b||N.toneMapping===ea&&S.length===0)return!1;if(M=A,A!==null){const I=A.width,L=A.height;(u.width!==I||u.height!==L)&&this.setSize(I,L)}return B===!1&&N.setRenderTarget(u),w=N.toneMapping,N.toneMapping=ea,!0},this.hasRenderPass=function(){return B},this.end=function(N,A){N.toneMapping=w,b=!0;let I=u,L=h;for(let P=0;P<S.length;P++){const T=S[P];if(T.enabled!==!1&&(T.render(N,L,I,A),T.needsSwap!==!1)){const O=I;I=L,L=O}}if(v!==N.outputColorSpace||x!==N.toneMapping){v=N.outputColorSpace,x=N.toneMapping,p.defines={},Pe.getTransfer(v)===Ke&&(p.defines.SRGB_TRANSFER="");const P=Pw[x];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=I.texture,N.setRenderTarget(M),N.render(g,_),M=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){u.depthTexture&&u.depthTexture.dispose(),u.dispose(),h.dispose(),m.dispose(),p.dispose()}}const Hy=new Zn,Bp=new fo(1,1),Gy=new gy,Vy=new bE,ky=new My,ox=[],lx=[],cx=new Float32Array(16),ux=new Float32Array(9),fx=new Float32Array(4);function xo(s,t,n){const a=s[0];if(a<=0||a>0)return s;const o=t*n;let c=ox[o];if(c===void 0&&(c=new Float32Array(o),ox[o]=c),t!==0){a.toArray(c,0);for(let u=1,h=0;u!==t;++u)h+=n,s[u].toArray(c,h)}return c}function wn(s,t){if(s.length!==t.length)return!1;for(let n=0,a=s.length;n<a;n++)if(s[n]!==t[n])return!1;return!0}function Rn(s,t){for(let n=0,a=t.length;n<a;n++)s[n]=t[n]}function Zu(s,t){let n=lx[t];n===void 0&&(n=new Int32Array(t),lx[t]=n);for(let a=0;a!==t;++a)n[a]=s.allocateTextureUnit();return n}function Iw(s,t){const n=this.cache;n[0]!==t&&(s.uniform1f(this.addr,t),n[0]=t)}function Bw(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wn(n,t))return;s.uniform2fv(this.addr,t),Rn(n,t)}}function Fw(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wn(n,t))return;s.uniform3fv(this.addr,t),Rn(n,t)}}function Hw(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wn(n,t))return;s.uniform4fv(this.addr,t),Rn(n,t)}}function Gw(s,t){const n=this.cache,a=t.elements;if(a===void 0){if(wn(n,t))return;s.uniformMatrix2fv(this.addr,!1,t),Rn(n,t)}else{if(wn(n,a))return;fx.set(a),s.uniformMatrix2fv(this.addr,!1,fx),Rn(n,a)}}function Vw(s,t){const n=this.cache,a=t.elements;if(a===void 0){if(wn(n,t))return;s.uniformMatrix3fv(this.addr,!1,t),Rn(n,t)}else{if(wn(n,a))return;ux.set(a),s.uniformMatrix3fv(this.addr,!1,ux),Rn(n,a)}}function kw(s,t){const n=this.cache,a=t.elements;if(a===void 0){if(wn(n,t))return;s.uniformMatrix4fv(this.addr,!1,t),Rn(n,t)}else{if(wn(n,a))return;cx.set(a),s.uniformMatrix4fv(this.addr,!1,cx),Rn(n,a)}}function Xw(s,t){const n=this.cache;n[0]!==t&&(s.uniform1i(this.addr,t),n[0]=t)}function Ww(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wn(n,t))return;s.uniform2iv(this.addr,t),Rn(n,t)}}function qw(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wn(n,t))return;s.uniform3iv(this.addr,t),Rn(n,t)}}function Yw(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wn(n,t))return;s.uniform4iv(this.addr,t),Rn(n,t)}}function Zw(s,t){const n=this.cache;n[0]!==t&&(s.uniform1ui(this.addr,t),n[0]=t)}function Kw(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wn(n,t))return;s.uniform2uiv(this.addr,t),Rn(n,t)}}function Jw(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wn(n,t))return;s.uniform3uiv(this.addr,t),Rn(n,t)}}function jw(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wn(n,t))return;s.uniform4uiv(this.addr,t),Rn(n,t)}}function Qw(s,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?(Bp.compareFunction=n.isReversedDepthBuffer()?nm:em,c=Bp):c=Hy,n.setTexture2D(t||c,o)}function $w(s,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),n.setTexture3D(t||Vy,o)}function tR(s,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),n.setTextureCube(t||ky,o)}function eR(s,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),n.setTexture2DArray(t||Gy,o)}function nR(s){switch(s){case 5126:return Iw;case 35664:return Bw;case 35665:return Fw;case 35666:return Hw;case 35674:return Gw;case 35675:return Vw;case 35676:return kw;case 5124:case 35670:return Xw;case 35667:case 35671:return Ww;case 35668:case 35672:return qw;case 35669:case 35673:return Yw;case 5125:return Zw;case 36294:return Kw;case 36295:return Jw;case 36296:return jw;case 35678:case 36198:case 36298:case 36306:case 35682:return Qw;case 35679:case 36299:case 36307:return $w;case 35680:case 36300:case 36308:case 36293:return tR;case 36289:case 36303:case 36311:case 36292:return eR}}function iR(s,t){s.uniform1fv(this.addr,t)}function aR(s,t){const n=xo(t,this.size,2);s.uniform2fv(this.addr,n)}function sR(s,t){const n=xo(t,this.size,3);s.uniform3fv(this.addr,n)}function rR(s,t){const n=xo(t,this.size,4);s.uniform4fv(this.addr,n)}function oR(s,t){const n=xo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function lR(s,t){const n=xo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function cR(s,t){const n=xo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function uR(s,t){s.uniform1iv(this.addr,t)}function fR(s,t){s.uniform2iv(this.addr,t)}function hR(s,t){s.uniform3iv(this.addr,t)}function dR(s,t){s.uniform4iv(this.addr,t)}function pR(s,t){s.uniform1uiv(this.addr,t)}function mR(s,t){s.uniform2uiv(this.addr,t)}function gR(s,t){s.uniform3uiv(this.addr,t)}function vR(s,t){s.uniform4uiv(this.addr,t)}function _R(s,t,n){const a=this.cache,o=t.length,c=Zu(n,o);wn(a,c)||(s.uniform1iv(this.addr,c),Rn(a,c));let u;this.type===s.SAMPLER_2D_SHADOW?u=Bp:u=Hy;for(let h=0;h!==o;++h)n.setTexture2D(t[h]||u,c[h])}function xR(s,t,n){const a=this.cache,o=t.length,c=Zu(n,o);wn(a,c)||(s.uniform1iv(this.addr,c),Rn(a,c));for(let u=0;u!==o;++u)n.setTexture3D(t[u]||Vy,c[u])}function yR(s,t,n){const a=this.cache,o=t.length,c=Zu(n,o);wn(a,c)||(s.uniform1iv(this.addr,c),Rn(a,c));for(let u=0;u!==o;++u)n.setTextureCube(t[u]||ky,c[u])}function SR(s,t,n){const a=this.cache,o=t.length,c=Zu(n,o);wn(a,c)||(s.uniform1iv(this.addr,c),Rn(a,c));for(let u=0;u!==o;++u)n.setTexture2DArray(t[u]||Gy,c[u])}function MR(s){switch(s){case 5126:return iR;case 35664:return aR;case 35665:return sR;case 35666:return rR;case 35674:return oR;case 35675:return lR;case 35676:return cR;case 5124:case 35670:return uR;case 35667:case 35671:return fR;case 35668:case 35672:return hR;case 35669:case 35673:return dR;case 5125:return pR;case 36294:return mR;case 36295:return gR;case 36296:return vR;case 35678:case 36198:case 36298:case 36306:case 35682:return _R;case 35679:case 36299:case 36307:return xR;case 35680:case 36300:case 36308:case 36293:return yR;case 36289:case 36303:case 36311:case 36292:return SR}}class bR{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.setValue=nR(n.type)}}class ER{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=MR(n.type)}}class TR{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,a){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const h=o[c];h.setValue(t,n[h.id],a)}}}const Hd=/(\w+)(\])?(\[|\.)?/g;function hx(s,t){s.seq.push(t),s.map[t.id]=t}function AR(s,t,n){const a=s.name,o=a.length;for(Hd.lastIndex=0;;){const c=Hd.exec(a),u=Hd.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&u+2===o){hx(n,p===void 0?new bR(h,s,t):new ER(h,s,t));break}else{let _=n.map[h];_===void 0&&(_=new TR(h),hx(n,_)),n=_}}}class Du{constructor(t,n){this.seq=[],this.map={};const a=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let u=0;u<a;++u){const h=t.getActiveUniform(n,u),m=t.getUniformLocation(n,h.name);AR(h,m,this)}const o=[],c=[];for(const u of this.seq)u.type===t.SAMPLER_2D_SHADOW||u.type===t.SAMPLER_CUBE_SHADOW||u.type===t.SAMPLER_2D_ARRAY_SHADOW?o.push(u):c.push(u);o.length>0&&(this.seq=o.concat(c))}setValue(t,n,a,o){const c=this.map[n];c!==void 0&&c.setValue(t,a,o)}setOptional(t,n,a){const o=n[a];o!==void 0&&this.setValue(t,a,o)}static upload(t,n,a,o){for(let c=0,u=n.length;c!==u;++c){const h=n[c],m=a[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,o)}}static seqWithValue(t,n){const a=[];for(let o=0,c=t.length;o!==c;++o){const u=t[o];u.id in n&&a.push(u)}return a}}function dx(s,t,n){const a=s.createShader(t);return s.shaderSource(a,n),s.compileShader(a),a}const wR=37297;let RR=0;function CR(s,t){const n=s.split(`
`),a=[],o=Math.max(t-6,0),c=Math.min(t+6,n.length);for(let u=o;u<c;u++){const h=u+1;a.push(`${h===t?">":" "} ${h}: ${n[u]}`)}return a.join(`
`)}const px=new _e;function DR(s){Pe._getMatrix(px,Pe.workingColorSpace,s);const t=`mat3( ${px.elements.map(n=>n.toFixed(4))} )`;switch(Pe.getTransfer(s)){case zu:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function mx(s,t,n){const a=s.getShaderParameter(t,s.COMPILE_STATUS),c=(s.getShaderInfoLog(t)||"").trim();if(a&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const h=parseInt(u[1]);return n.toUpperCase()+`

`+c+`

`+CR(s.getShaderSource(t),h)}else return c}function NR(s,t){const n=DR(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const UR={[ty]:"Linear",[ey]:"Reinhard",[ny]:"Cineon",[iy]:"ACESFilmic",[sy]:"AgX",[ry]:"Neutral",[ay]:"Custom"};function LR(s,t){const n=UR[t];return n===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Su=new V;function OR(){Pe.getLuminanceCoefficients(Su);const s=Su.x.toFixed(4),t=Su.y.toFixed(4),n=Su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PR(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function zR(s){const t=[];for(const n in s){const a=s[n];a!==!1&&t.push("#define "+n+" "+a)}return t.join(`
`)}function IR(s,t){const n={},a=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const c=s.getActiveAttrib(t,o),u=c.name;let h=1;c.type===s.FLOAT_MAT2&&(h=2),c.type===s.FLOAT_MAT3&&(h=3),c.type===s.FLOAT_MAT4&&(h=4),n[u]={type:c.type,location:s.getAttribLocation(t,u),locationSize:h}}return n}function El(s){return s!==""}function gx(s,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vx(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const BR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(s){return s.replace(BR,HR)}const FR=new Map;function HR(s,t){let n=Ee[t];if(n===void 0){const a=FR.get(t);if(a!==void 0)n=Ee[a],he('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Fp(n)}const GR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _x(s){return s.replace(GR,VR)}function VR(s,t,n,a){let o="";for(let c=parseInt(t);c<parseInt(n);c++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function xx(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const kR={[Tu]:"SHADOWMAP_TYPE_PCF",[Ml]:"SHADOWMAP_TYPE_VSM"};function XR(s){return kR[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const WR={[sr]:"ENVMAP_TYPE_CUBE",[uo]:"ENVMAP_TYPE_CUBE",[ku]:"ENVMAP_TYPE_CUBE_UV"};function qR(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":WR[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const YR={[uo]:"ENVMAP_MODE_REFRACTION"};function ZR(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":YR[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const KR={[$x]:"ENVMAP_BLENDING_MULTIPLY",[Gb]:"ENVMAP_BLENDING_MIX",[Vb]:"ENVMAP_BLENDING_ADD"};function JR(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":KR[s.combine]||"ENVMAP_BLENDING_NONE"}function jR(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:a,maxMip:n}}function QR(s,t,n,a){const o=s.getContext(),c=n.defines;let u=n.vertexShader,h=n.fragmentShader;const m=XR(n),p=qR(n),g=ZR(n),_=JR(n),v=jR(n),x=PR(n),b=zR(c),w=o.createProgram();let M,S,B=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(El).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(El).join(`
`),S.length>0&&(S+=`
`)):(M=[xx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),S=[xx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ea?"#define TONE_MAPPING":"",n.toneMapping!==ea?Ee.tonemapping_pars_fragment:"",n.toneMapping!==ea?LR("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,NR("linearToOutputTexel",n.outputColorSpace),OR(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(El).join(`
`)),u=Fp(u),u=gx(u,n),u=vx(u,n),h=Fp(h),h=gx(h,n),h=vx(h,n),u=_x(u),h=_x(h),n.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,M=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",n.glslVersion===v_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===v_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const N=B+M+u,A=B+S+h,I=dx(o,o.VERTEX_SHADER,N),L=dx(o,o.FRAGMENT_SHADER,A);o.attachShader(w,I),o.attachShader(w,L),n.index0AttributeName!==void 0?o.bindAttribLocation(w,0,n.index0AttributeName):n.hasPositionAttribute===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function P(G){if(s.debug.checkShaderErrors){const Z=o.getProgramInfoLog(w)||"",ut=o.getShaderInfoLog(I)||"",dt=o.getShaderInfoLog(L)||"",J=Z.trim(),z=ut.trim(),F=dt.trim();let Y=!0,mt=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,I,L);else{const bt=mx(o,I,"vertex"),U=mx(o,L,"fragment");Oe("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+J+`
`+bt+`
`+U)}else J!==""?he("WebGLProgram: Program Info Log:",J):(z===""||F==="")&&(mt=!1);mt&&(G.diagnostics={runnable:Y,programLog:J,vertexShader:{log:z,prefix:M},fragmentShader:{log:F,prefix:S}})}o.deleteShader(I),o.deleteShader(L),T=new Du(o,w),O=IR(o,w)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let O;this.getAttributes=function(){return O===void 0&&P(this),O};let X=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=o.getProgramParameter(w,wR)),X},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=RR++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=I,this.fragmentShader=L,this}let $R=0;class t2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,a){const o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let a=n.get(t);return a===void 0&&(a=new Set,n.set(t,a)),a}_getShaderStage(t){const n=this.shaderCache;let a=n.get(t);return a===void 0&&(a=new e2(t),n.set(t,a)),a}}class e2{constructor(t){this.id=$R++,this.code=t,this.usedTimes=0}}function n2(s){return s===rr||s===Lu||s===Ou}function i2(s,t,n,a,o,c){const u=new sm,h=new t2,m=new Set,p=[],g=new Map,_=a.logarithmicDepthBuffer;let v=a.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return m.add(T),T===0?"uv":`uv${T}`}function w(T,O,X,G,Z,ut){const dt=G.fog,J=Z.geometry,z=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,F=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,Y=t.get(T.envMap||z,F),mt=Y&&Y.mapping===ku?Y.image.height:null,bt=x[T.type];T.precision!==null&&(v=a.getMaxPrecision(T.precision),v!==T.precision&&he("WebGLProgram.getParameters:",T.precision,"not supported, using",v,"instead."));const U=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,j=U!==void 0?U.length:0;let yt=0;J.morphAttributes.position!==void 0&&(yt=1),J.morphAttributes.normal!==void 0&&(yt=2),J.morphAttributes.color!==void 0&&(yt=3);let Rt,Ft,st,Mt;if(bt){const Zt=Ji[bt];Rt=Zt.vertexShader,Ft=Zt.fragmentShader}else{Rt=T.vertexShader,Ft=T.fragmentShader;const Zt=h.getVertexShaderStage(T),rn=h.getFragmentShaderStage(T);h.update(T,Zt,rn),st=Zt.id,Mt=rn.id}const Et=s.getRenderTarget(),It=s.state.buffers.depth.getReversed(),ce=Z.isInstancedMesh===!0,ie=Z.isBatchedMesh===!0,Ue=!!T.map,de=!!T.matcap,St=!!Y,wt=!!T.aoMap,At=!!T.lightMap,Gt=!!T.bumpMap&&T.wireframe===!1,Bt=!!T.normalMap,se=!!T.displacementMap,te=!!T.emissiveMap,ue=!!T.metalnessMap,ge=!!T.roughnessMap,k=T.anisotropy>0,xe=T.clearcoat>0,Te=T.dispersion>0,D=T.iridescence>0,E=T.sheen>0,$=T.transmission>0,rt=k&&!!T.anisotropyMap,ht=xe&&!!T.clearcoatMap,Ct=xe&&!!T.clearcoatNormalMap,Ut=xe&&!!T.clearcoatRoughnessMap,ft=D&&!!T.iridescenceMap,pt=D&&!!T.iridescenceThicknessMap,Nt=E&&!!T.sheenColorMap,Wt=E&&!!T.sheenRoughnessMap,Ht=!!T.specularMap,Ot=!!T.specularColorMap,ae=!!T.specularIntensityMap,re=$&&!!T.transmissionMap,me=$&&!!T.thicknessMap,q=!!T.gradientMap,Dt=!!T.alphaMap,vt=T.alphaTest>0,Lt=!!T.alphaHash,Xt=!!T.extensions;let Tt=ea;T.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Tt=s.toneMapping);const $t={shaderID:bt,shaderType:T.type,shaderName:T.name,vertexShader:Rt,fragmentShader:Ft,defines:T.defines,customVertexShaderID:st,customFragmentShaderID:Mt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:v,batching:ie,batchingColor:ie&&Z._colorsTexture!==null,instancing:ce,instancingColor:ce&&Z.instanceColor!==null,instancingMorph:ce&&Z.morphTexture!==null,outputColorSpace:Et===null?s.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:Ue,matcap:de,envMap:St,envMapMode:St&&Y.mapping,envMapCubeUVHeight:mt,aoMap:wt,lightMap:At,bumpMap:Gt,normalMap:Bt,displacementMap:se,emissiveMap:te,normalMapObjectSpace:Bt&&T.normalMapType===Wb,normalMapTangentSpace:Bt&&T.normalMapType===Up,packedNormalMap:Bt&&T.normalMapType===Up&&n2(T.normalMap.format),metalnessMap:ue,roughnessMap:ge,anisotropy:k,anisotropyMap:rt,clearcoat:xe,clearcoatMap:ht,clearcoatNormalMap:Ct,clearcoatRoughnessMap:Ut,dispersion:Te,iridescence:D,iridescenceMap:ft,iridescenceThicknessMap:pt,sheen:E,sheenColorMap:Nt,sheenRoughnessMap:Wt,specularMap:Ht,specularColorMap:Ot,specularIntensityMap:ae,transmission:$,transmissionMap:re,thicknessMap:me,gradientMap:q,opaque:T.transparent===!1&&T.blending===ro&&T.alphaToCoverage===!1,alphaMap:Dt,alphaTest:vt,alphaHash:Lt,combine:T.combine,mapUv:Ue&&b(T.map.channel),aoMapUv:wt&&b(T.aoMap.channel),lightMapUv:At&&b(T.lightMap.channel),bumpMapUv:Gt&&b(T.bumpMap.channel),normalMapUv:Bt&&b(T.normalMap.channel),displacementMapUv:se&&b(T.displacementMap.channel),emissiveMapUv:te&&b(T.emissiveMap.channel),metalnessMapUv:ue&&b(T.metalnessMap.channel),roughnessMapUv:ge&&b(T.roughnessMap.channel),anisotropyMapUv:rt&&b(T.anisotropyMap.channel),clearcoatMapUv:ht&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&b(T.sheenRoughnessMap.channel),specularMapUv:Ht&&b(T.specularMap.channel),specularColorMapUv:Ot&&b(T.specularColorMap.channel),specularIntensityMapUv:ae&&b(T.specularIntensityMap.channel),transmissionMapUv:re&&b(T.transmissionMap.channel),thicknessMapUv:me&&b(T.thicknessMap.channel),alphaMapUv:Dt&&b(T.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Bt||k),vertexNormals:!!J.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!J.attributes.uv&&(Ue||Dt),fog:!!dt,useFog:T.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||J.attributes.normal===void 0&&Bt===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:It,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:J.attributes.position!==void 0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:yt,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbes:O.numLightProbes,numLightProbeGrids:ut.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&X.length>0,shadowMapType:s.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Ue&&T.map.isVideoTexture===!0&&Pe.getTransfer(T.map.colorSpace)===Ke,decodeVideoTextureEmissive:te&&T.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(T.emissiveMap.colorSpace)===Ke,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Na,flipSided:T.side===ai,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Xt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&T.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return $t.vertexUv1s=m.has(1),$t.vertexUv2s=m.has(2),$t.vertexUv3s=m.has(3),m.clear(),$t}function M(T){const O=[];if(T.shaderID?O.push(T.shaderID):(O.push(T.customVertexShaderID),O.push(T.customFragmentShaderID)),T.defines!==void 0)for(const X in T.defines)O.push(X),O.push(T.defines[X]);return T.isRawShaderMaterial===!1&&(S(O,T),B(O,T),O.push(s.outputColorSpace)),O.push(T.customProgramCacheKey),O.join()}function S(T,O){T.push(O.precision),T.push(O.outputColorSpace),T.push(O.envMapMode),T.push(O.envMapCubeUVHeight),T.push(O.mapUv),T.push(O.alphaMapUv),T.push(O.lightMapUv),T.push(O.aoMapUv),T.push(O.bumpMapUv),T.push(O.normalMapUv),T.push(O.displacementMapUv),T.push(O.emissiveMapUv),T.push(O.metalnessMapUv),T.push(O.roughnessMapUv),T.push(O.anisotropyMapUv),T.push(O.clearcoatMapUv),T.push(O.clearcoatNormalMapUv),T.push(O.clearcoatRoughnessMapUv),T.push(O.iridescenceMapUv),T.push(O.iridescenceThicknessMapUv),T.push(O.sheenColorMapUv),T.push(O.sheenRoughnessMapUv),T.push(O.specularMapUv),T.push(O.specularColorMapUv),T.push(O.specularIntensityMapUv),T.push(O.transmissionMapUv),T.push(O.thicknessMapUv),T.push(O.combine),T.push(O.fogExp2),T.push(O.sizeAttenuation),T.push(O.morphTargetsCount),T.push(O.morphAttributeCount),T.push(O.numDirLights),T.push(O.numPointLights),T.push(O.numSpotLights),T.push(O.numSpotLightMaps),T.push(O.numHemiLights),T.push(O.numRectAreaLights),T.push(O.numDirLightShadows),T.push(O.numPointLightShadows),T.push(O.numSpotLightShadows),T.push(O.numSpotLightShadowsWithMaps),T.push(O.numLightProbes),T.push(O.shadowMapType),T.push(O.toneMapping),T.push(O.numClippingPlanes),T.push(O.numClipIntersection),T.push(O.depthPacking)}function B(T,O){u.disableAll(),O.instancing&&u.enable(0),O.instancingColor&&u.enable(1),O.instancingMorph&&u.enable(2),O.matcap&&u.enable(3),O.envMap&&u.enable(4),O.normalMapObjectSpace&&u.enable(5),O.normalMapTangentSpace&&u.enable(6),O.clearcoat&&u.enable(7),O.iridescence&&u.enable(8),O.alphaTest&&u.enable(9),O.vertexColors&&u.enable(10),O.vertexAlphas&&u.enable(11),O.vertexUv1s&&u.enable(12),O.vertexUv2s&&u.enable(13),O.vertexUv3s&&u.enable(14),O.vertexTangents&&u.enable(15),O.anisotropy&&u.enable(16),O.alphaHash&&u.enable(17),O.batching&&u.enable(18),O.dispersion&&u.enable(19),O.batchingColor&&u.enable(20),O.gradientMap&&u.enable(21),O.packedNormalMap&&u.enable(22),O.vertexNormals&&u.enable(23),T.push(u.mask),u.disableAll(),O.fog&&u.enable(0),O.useFog&&u.enable(1),O.flatShading&&u.enable(2),O.logarithmicDepthBuffer&&u.enable(3),O.reversedDepthBuffer&&u.enable(4),O.skinning&&u.enable(5),O.morphTargets&&u.enable(6),O.morphNormals&&u.enable(7),O.morphColors&&u.enable(8),O.premultipliedAlpha&&u.enable(9),O.shadowMapEnabled&&u.enable(10),O.doubleSided&&u.enable(11),O.flipSided&&u.enable(12),O.useDepthPacking&&u.enable(13),O.dithering&&u.enable(14),O.transmission&&u.enable(15),O.sheen&&u.enable(16),O.opaque&&u.enable(17),O.pointsUvs&&u.enable(18),O.decodeVideoTexture&&u.enable(19),O.decodeVideoTextureEmissive&&u.enable(20),O.alphaToCoverage&&u.enable(21),O.numLightProbeGrids>0&&u.enable(22),O.hasPositionAttribute&&u.enable(23),T.push(u.mask)}function N(T){const O=x[T.type];let X;if(O){const G=Ji[O];X=MT.clone(G.uniforms)}else X=T.uniforms;return X}function A(T,O){let X=g.get(O);return X!==void 0?++X.usedTimes:(X=new QR(s,O,T,o),p.push(X),g.set(O,X)),X}function I(T){if(--T.usedTimes===0){const O=p.indexOf(T);p[O]=p[p.length-1],p.pop(),g.delete(T.cacheKey),T.destroy()}}function L(T){h.remove(T)}function P(){h.dispose()}return{getParameters:w,getProgramCacheKey:M,getUniforms:N,acquireProgram:A,releaseProgram:I,releaseShaderCache:L,programs:p,dispose:P}}function a2(){let s=new WeakMap;function t(u){return s.has(u)}function n(u){let h=s.get(u);return h===void 0&&(h={},s.set(u,h)),h}function a(u){s.delete(u)}function o(u,h,m){s.get(u)[h]=m}function c(){s=new WeakMap}return{has:t,get:n,remove:a,update:o,dispose:c}}function s2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function yx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Sx(){const s=[];let t=0;const n=[],a=[],o=[];function c(){t=0,n.length=0,a.length=0,o.length=0}function u(v){let x=0;return v.isInstancedMesh&&(x+=2),v.isSkinnedMesh&&(x+=1),x}function h(v,x,b,w,M,S){let B=s[t];return B===void 0?(B={id:v.id,object:v,geometry:x,material:b,materialVariant:u(v),groupOrder:w,renderOrder:v.renderOrder,z:M,group:S},s[t]=B):(B.id=v.id,B.object=v,B.geometry=x,B.material=b,B.materialVariant=u(v),B.groupOrder=w,B.renderOrder=v.renderOrder,B.z=M,B.group=S),t++,B}function m(v,x,b,w,M,S){const B=h(v,x,b,w,M,S);b.transmission>0?a.push(B):b.transparent===!0?o.push(B):n.push(B)}function p(v,x,b,w,M,S){const B=h(v,x,b,w,M,S);b.transmission>0?a.unshift(B):b.transparent===!0?o.unshift(B):n.unshift(B)}function g(v,x,b){n.length>1&&n.sort(v||s2),a.length>1&&a.sort(x||yx),o.length>1&&o.sort(x||yx),b&&(n.reverse(),a.reverse(),o.reverse())}function _(){for(let v=t,x=s.length;v<x;v++){const b=s[v];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:n,transmissive:a,transparent:o,init:c,push:m,unshift:p,finish:_,sort:g}}function r2(){let s=new WeakMap;function t(a,o){const c=s.get(a);let u;return c===void 0?(u=new Sx,s.set(a,[u])):o>=c.length?(u=new Sx,c.push(u)):u=c[o],u}function n(){s=new WeakMap}return{get:t,dispose:n}}function o2(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new V,color:new pe};break;case"SpotLight":n={position:new V,direction:new V,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new pe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":n={color:new pe,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=n,n}}}function l2(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=n,n}}}let c2=0;function u2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function f2(s){const t=new o2,n=l2(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)a.probe.push(new V);const o=new V,c=new sn,u=new sn;function h(p){let g=0,_=0,v=0;for(let O=0;O<9;O++)a.probe[O].set(0,0,0);let x=0,b=0,w=0,M=0,S=0,B=0,N=0,A=0,I=0,L=0,P=0;p.sort(u2);for(let O=0,X=p.length;O<X;O++){const G=p[O],Z=G.color,ut=G.intensity,dt=G.distance;let J=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===rr?J=G.shadow.map.texture:J=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)g+=Z.r*ut,_+=Z.g*ut,v+=Z.b*ut;else if(G.isLightProbe){for(let z=0;z<9;z++)a.probe[z].addScaledVector(G.sh.coefficients[z],ut);P++}else if(G.isDirectionalLight){const z=t.get(G);if(z.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const F=G.shadow,Y=n.get(G);Y.shadowIntensity=F.intensity,Y.shadowBias=F.bias,Y.shadowNormalBias=F.normalBias,Y.shadowRadius=F.radius,Y.shadowMapSize=F.mapSize,a.directionalShadow[x]=Y,a.directionalShadowMap[x]=J,a.directionalShadowMatrix[x]=G.shadow.matrix,B++}a.directional[x]=z,x++}else if(G.isSpotLight){const z=t.get(G);z.position.setFromMatrixPosition(G.matrixWorld),z.color.copy(Z).multiplyScalar(ut),z.distance=dt,z.coneCos=Math.cos(G.angle),z.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),z.decay=G.decay,a.spot[w]=z;const F=G.shadow;if(G.map&&(a.spotLightMap[I]=G.map,I++,F.updateMatrices(G),G.castShadow&&L++),a.spotLightMatrix[w]=F.matrix,G.castShadow){const Y=n.get(G);Y.shadowIntensity=F.intensity,Y.shadowBias=F.bias,Y.shadowNormalBias=F.normalBias,Y.shadowRadius=F.radius,Y.shadowMapSize=F.mapSize,a.spotShadow[w]=Y,a.spotShadowMap[w]=J,A++}w++}else if(G.isRectAreaLight){const z=t.get(G);z.color.copy(Z).multiplyScalar(ut),z.halfWidth.set(G.width*.5,0,0),z.halfHeight.set(0,G.height*.5,0),a.rectArea[M]=z,M++}else if(G.isPointLight){const z=t.get(G);if(z.color.copy(G.color).multiplyScalar(G.intensity),z.distance=G.distance,z.decay=G.decay,G.castShadow){const F=G.shadow,Y=n.get(G);Y.shadowIntensity=F.intensity,Y.shadowBias=F.bias,Y.shadowNormalBias=F.normalBias,Y.shadowRadius=F.radius,Y.shadowMapSize=F.mapSize,Y.shadowCameraNear=F.camera.near,Y.shadowCameraFar=F.camera.far,a.pointShadow[b]=Y,a.pointShadowMap[b]=J,a.pointShadowMatrix[b]=G.shadow.matrix,N++}a.point[b]=z,b++}else if(G.isHemisphereLight){const z=t.get(G);z.skyColor.copy(G.color).multiplyScalar(ut),z.groundColor.copy(G.groundColor).multiplyScalar(ut),a.hemi[S]=z,S++}}M>0&&(s.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=kt.LTC_FLOAT_1,a.rectAreaLTC2=kt.LTC_FLOAT_2):(a.rectAreaLTC1=kt.LTC_HALF_1,a.rectAreaLTC2=kt.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=_,a.ambient[2]=v;const T=a.hash;(T.directionalLength!==x||T.pointLength!==b||T.spotLength!==w||T.rectAreaLength!==M||T.hemiLength!==S||T.numDirectionalShadows!==B||T.numPointShadows!==N||T.numSpotShadows!==A||T.numSpotMaps!==I||T.numLightProbes!==P)&&(a.directional.length=x,a.spot.length=w,a.rectArea.length=M,a.point.length=b,a.hemi.length=S,a.directionalShadow.length=B,a.directionalShadowMap.length=B,a.pointShadow.length=N,a.pointShadowMap.length=N,a.spotShadow.length=A,a.spotShadowMap.length=A,a.directionalShadowMatrix.length=B,a.pointShadowMatrix.length=N,a.spotLightMatrix.length=A+I-L,a.spotLightMap.length=I,a.numSpotLightShadowsWithMaps=L,a.numLightProbes=P,T.directionalLength=x,T.pointLength=b,T.spotLength=w,T.rectAreaLength=M,T.hemiLength=S,T.numDirectionalShadows=B,T.numPointShadows=N,T.numSpotShadows=A,T.numSpotMaps=I,T.numLightProbes=P,a.version=c2++)}function m(p,g){let _=0,v=0,x=0,b=0,w=0;const M=g.matrixWorldInverse;for(let S=0,B=p.length;S<B;S++){const N=p[S];if(N.isDirectionalLight){const A=a.directional[_];A.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(M),_++}else if(N.isSpotLight){const A=a.spot[x];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(M),A.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(M),x++}else if(N.isRectAreaLight){const A=a.rectArea[b];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(M),u.identity(),c.copy(N.matrixWorld),c.premultiply(M),u.extractRotation(c),A.halfWidth.set(N.width*.5,0,0),A.halfHeight.set(0,N.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),b++}else if(N.isPointLight){const A=a.point[v];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(M),v++}else if(N.isHemisphereLight){const A=a.hemi[w];A.direction.setFromMatrixPosition(N.matrixWorld),A.direction.transformDirection(M),w++}}}return{setup:h,setupView:m,state:a}}function Mx(s){const t=new f2(s),n=[],a=[],o=[];function c(v){_.camera=v,n.length=0,a.length=0,o.length=0}function u(v){n.push(v)}function h(v){a.push(v)}function m(v){o.push(v)}function p(){t.setup(n)}function g(v){t.setupView(n,v)}const _={lightsArray:n,shadowsArray:a,lightProbeGridArray:o,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:_,setupLights:p,setupLightsView:g,pushLight:u,pushShadow:h,pushLightProbeGrid:m}}function h2(s){let t=new WeakMap;function n(o,c=0){const u=t.get(o);let h;return u===void 0?(h=new Mx(s),t.set(o,[h])):c>=u.length?(h=new Mx(s),u.push(h)):h=u[c],h}function a(){t=new WeakMap}return{get:n,dispose:a}}const d2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,m2=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],g2=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],bx=new sn,xl=new V,Gd=new V;function v2(s,t,n){let a=new om;const o=new zt,c=new zt,u=new hn,h=new AT,m=new wT,p={},g=n.maxTextureSize,_={[Es]:ai,[ai]:Es,[Na]:Na},v=new sa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:d2,fragmentShader:p2}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const b=new Kn;b.setAttribute("position",new ia(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Ge(b,v),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let S=this.type;this.render=function(L,P,T){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||L.length===0)return;this.type===Qx&&(he("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Tu);const O=s.getRenderTarget(),X=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(Oa),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const ut=S!==this.type;ut&&P.traverse(function(dt){dt.material&&(Array.isArray(dt.material)?dt.material.forEach(J=>J.needsUpdate=!0):dt.material.needsUpdate=!0)});for(let dt=0,J=L.length;dt<J;dt++){const z=L[dt],F=z.shadow;if(F===void 0){he("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;o.copy(F.mapSize);const Y=F.getFrameExtents();o.multiply(Y),c.copy(F.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/Y.x),o.x=c.x*Y.x,F.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/Y.y),o.y=c.y*Y.y,F.mapSize.y=c.y));const mt=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=mt,F.map===null||ut===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ml){if(z.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new na(o.x,o.y,{format:rr,type:za,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new fo(o.x,o.y,Qi),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=Ia,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Bn,F.map.depthTexture.magFilter=Bn}else z.isPointLight?(F.map=new Fy(o.x),F.map.depthTexture=new kE(o.x,aa)):(F.map=new na(o.x,o.y),F.map.depthTexture=new fo(o.x,o.y,aa)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=Ia,this.type===Tu?(F.map.depthTexture.compareFunction=mt?nm:em,F.map.depthTexture.minFilter=Xn,F.map.depthTexture.magFilter=Xn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Bn,F.map.depthTexture.magFilter=Bn);F.camera.updateProjectionMatrix()}const bt=F.map.isWebGLCubeRenderTarget?6:1;for(let U=0;U<bt;U++){if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,U),s.clear();else{U===0&&(s.setRenderTarget(F.map),s.clear());const j=F.getViewport(U);u.set(c.x*j.x,c.y*j.y,c.x*j.z,c.y*j.w),Z.viewport(u)}if(z.isPointLight){const j=F.camera,yt=F.matrix,Rt=z.distance||j.far;Rt!==j.far&&(j.far=Rt,j.updateProjectionMatrix()),xl.setFromMatrixPosition(z.matrixWorld),j.position.copy(xl),Gd.copy(j.position),Gd.add(m2[U]),j.up.copy(g2[U]),j.lookAt(Gd),j.updateMatrixWorld(),yt.makeTranslation(-xl.x,-xl.y,-xl.z),bx.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),F._frustum.setFromProjectionMatrix(bx,j.coordinateSystem,j.reversedDepth)}else F.updateMatrices(z);a=F.getFrustum(),A(P,T,F.camera,z,this.type)}F.isPointLightShadow!==!0&&this.type===Ml&&B(F,T),F.needsUpdate=!1}S=this.type,M.needsUpdate=!1,s.setRenderTarget(O,X,G)};function B(L,P){const T=t.update(w);v.defines.VSM_SAMPLES!==L.blurSamples&&(v.defines.VSM_SAMPLES=L.blurSamples,x.defines.VSM_SAMPLES=L.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new na(o.x,o.y,{format:rr,type:za})),v.uniforms.shadow_pass.value=L.map.depthTexture,v.uniforms.resolution.value=L.mapSize,v.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(P,null,T,v,w,null),x.uniforms.shadow_pass.value=L.mapPass.texture,x.uniforms.resolution.value=L.mapSize,x.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(P,null,T,x,w,null)}function N(L,P,T,O){let X=null;const G=T.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(G!==void 0)X=G;else if(X=T.isPointLight===!0?m:h,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const Z=X.uuid,ut=P.uuid;let dt=p[Z];dt===void 0&&(dt={},p[Z]=dt);let J=dt[ut];J===void 0&&(J=X.clone(),dt[ut]=J,P.addEventListener("dispose",I)),X=J}if(X.visible=P.visible,X.wireframe=P.wireframe,O===Ml?X.side=P.shadowSide!==null?P.shadowSide:P.side:X.side=P.shadowSide!==null?P.shadowSide:_[P.side],X.alphaMap=P.alphaMap,X.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,X.map=P.map,X.clipShadows=P.clipShadows,X.clippingPlanes=P.clippingPlanes,X.clipIntersection=P.clipIntersection,X.displacementMap=P.displacementMap,X.displacementScale=P.displacementScale,X.displacementBias=P.displacementBias,X.wireframeLinewidth=P.wireframeLinewidth,X.linewidth=P.linewidth,T.isPointLight===!0&&X.isMeshDistanceMaterial===!0){const Z=s.properties.get(X);Z.light=T}return X}function A(L,P,T,O,X){if(L.visible===!1)return;if(L.layers.test(P.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&X===Ml)&&(!L.frustumCulled||a.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,L.matrixWorld);const ut=t.update(L),dt=L.material;if(Array.isArray(dt)){const J=ut.groups;for(let z=0,F=J.length;z<F;z++){const Y=J[z],mt=dt[Y.materialIndex];if(mt&&mt.visible){const bt=N(L,mt,O,X);L.onBeforeShadow(s,L,P,T,ut,bt,Y),s.renderBufferDirect(T,null,ut,bt,L,Y),L.onAfterShadow(s,L,P,T,ut,bt,Y)}}}else if(dt.visible){const J=N(L,dt,O,X);L.onBeforeShadow(s,L,P,T,ut,J,null),s.renderBufferDirect(T,null,ut,J,L,null),L.onAfterShadow(s,L,P,T,ut,J,null)}}const Z=L.children;for(let ut=0,dt=Z.length;ut<dt;ut++)A(Z[ut],P,T,O,X)}function I(L){L.target.removeEventListener("dispose",I);for(const T in p){const O=p[T],X=L.target.uuid;X in O&&(O[X].dispose(),delete O[X])}}}function _2(s,t){function n(){let q=!1;const Dt=new hn;let vt=null;const Lt=new hn(0,0,0,0);return{setMask:function(Xt){vt!==Xt&&!q&&(s.colorMask(Xt,Xt,Xt,Xt),vt=Xt)},setLocked:function(Xt){q=Xt},setClear:function(Xt,Tt,$t,Zt,rn){rn===!0&&(Xt*=Zt,Tt*=Zt,$t*=Zt),Dt.set(Xt,Tt,$t,Zt),Lt.equals(Dt)===!1&&(s.clearColor(Xt,Tt,$t,Zt),Lt.copy(Dt))},reset:function(){q=!1,vt=null,Lt.set(-1,0,0,0)}}}function a(){let q=!1,Dt=!1,vt=null,Lt=null,Xt=null;return{setReversed:function(Tt){if(Dt!==Tt){const $t=t.get("EXT_clip_control");Tt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),Dt=Tt;const Zt=Xt;Xt=null,this.setClear(Zt)}},getReversed:function(){return Dt},setTest:function(Tt){Tt?Et(s.DEPTH_TEST):It(s.DEPTH_TEST)},setMask:function(Tt){vt!==Tt&&!q&&(s.depthMask(Tt),vt=Tt)},setFunc:function(Tt){if(Dt&&(Tt=eE[Tt]),Lt!==Tt){switch(Tt){case Yd:s.depthFunc(s.NEVER);break;case Zd:s.depthFunc(s.ALWAYS);break;case Kd:s.depthFunc(s.LESS);break;case co:s.depthFunc(s.LEQUAL);break;case Jd:s.depthFunc(s.EQUAL);break;case jd:s.depthFunc(s.GEQUAL);break;case Qd:s.depthFunc(s.GREATER);break;case $d:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Lt=Tt}},setLocked:function(Tt){q=Tt},setClear:function(Tt){Xt!==Tt&&(Xt=Tt,Dt&&(Tt=1-Tt),s.clearDepth(Tt))},reset:function(){q=!1,vt=null,Lt=null,Xt=null,Dt=!1}}}function o(){let q=!1,Dt=null,vt=null,Lt=null,Xt=null,Tt=null,$t=null,Zt=null,rn=null;return{setTest:function(ke){q||(ke?Et(s.STENCIL_TEST):It(s.STENCIL_TEST))},setMask:function(ke){Dt!==ke&&!q&&(s.stencilMask(ke),Dt=ke)},setFunc:function(ke,ri,oi){(vt!==ke||Lt!==ri||Xt!==oi)&&(s.stencilFunc(ke,ri,oi),vt=ke,Lt=ri,Xt=oi)},setOp:function(ke,ri,oi){(Tt!==ke||$t!==ri||Zt!==oi)&&(s.stencilOp(ke,ri,oi),Tt=ke,$t=ri,Zt=oi)},setLocked:function(ke){q=ke},setClear:function(ke){rn!==ke&&(s.clearStencil(ke),rn=ke)},reset:function(){q=!1,Dt=null,vt=null,Lt=null,Xt=null,Tt=null,$t=null,Zt=null,rn=null}}}const c=new n,u=new a,h=new o,m=new WeakMap,p=new WeakMap;let g={},_={},v={},x=new WeakMap,b=[],w=null,M=!1,S=null,B=null,N=null,A=null,I=null,L=null,P=null,T=new pe(0,0,0),O=0,X=!1,G=null,Z=null,ut=null,dt=null,J=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,Y=0;const mt=s.getParameter(s.VERSION);mt.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(mt)[1]),F=Y>=1):mt.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(mt)[1]),F=Y>=2);let bt=null,U={};const j=s.getParameter(s.SCISSOR_BOX),yt=s.getParameter(s.VIEWPORT),Rt=new hn().fromArray(j),Ft=new hn().fromArray(yt);function st(q,Dt,vt,Lt){const Xt=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(q,Tt),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<vt;$t++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Dt,0,s.RGBA,1,1,Lt,0,s.RGBA,s.UNSIGNED_BYTE,Xt):s.texImage2D(Dt+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Xt);return Tt}const Mt={};Mt[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),h.setClear(0),Et(s.DEPTH_TEST),u.setFunc(co),Gt(!1),Bt(f_),Et(s.CULL_FACE),wt(Oa);function Et(q){g[q]!==!0&&(s.enable(q),g[q]=!0)}function It(q){g[q]!==!1&&(s.disable(q),g[q]=!1)}function ce(q,Dt){return v[q]!==Dt?(s.bindFramebuffer(q,Dt),v[q]=Dt,q===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Dt),q===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Dt),!0):!1}function ie(q,Dt){let vt=b,Lt=!1;if(q){vt=x.get(Dt),vt===void 0&&(vt=[],x.set(Dt,vt));const Xt=q.textures;if(vt.length!==Xt.length||vt[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,$t=Xt.length;Tt<$t;Tt++)vt[Tt]=s.COLOR_ATTACHMENT0+Tt;vt.length=Xt.length,Lt=!0}}else vt[0]!==s.BACK&&(vt[0]=s.BACK,Lt=!0);Lt&&s.drawBuffers(vt)}function Ue(q){return w!==q?(s.useProgram(q),w=q,!0):!1}const de={[er]:s.FUNC_ADD,[Eb]:s.FUNC_SUBTRACT,[Tb]:s.FUNC_REVERSE_SUBTRACT};de[Ab]=s.MIN,de[wb]=s.MAX;const St={[Rb]:s.ZERO,[Cb]:s.ONE,[Db]:s.SRC_COLOR,[Wd]:s.SRC_ALPHA,[zb]:s.SRC_ALPHA_SATURATE,[Ob]:s.DST_COLOR,[Ub]:s.DST_ALPHA,[Nb]:s.ONE_MINUS_SRC_COLOR,[qd]:s.ONE_MINUS_SRC_ALPHA,[Pb]:s.ONE_MINUS_DST_COLOR,[Lb]:s.ONE_MINUS_DST_ALPHA,[Ib]:s.CONSTANT_COLOR,[Bb]:s.ONE_MINUS_CONSTANT_COLOR,[Fb]:s.CONSTANT_ALPHA,[Hb]:s.ONE_MINUS_CONSTANT_ALPHA};function wt(q,Dt,vt,Lt,Xt,Tt,$t,Zt,rn,ke){if(q===Oa){M===!0&&(It(s.BLEND),M=!1);return}if(M===!1&&(Et(s.BLEND),M=!0),q!==bb){if(q!==S||ke!==X){if((B!==er||I!==er)&&(s.blendEquation(s.FUNC_ADD),B=er,I=er),ke)switch(q){case ro:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case h_:s.blendFunc(s.ONE,s.ONE);break;case d_:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case p_:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Oe("WebGLState: Invalid blending: ",q);break}else switch(q){case ro:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case h_:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case d_:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case p_:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",q);break}N=null,A=null,L=null,P=null,T.set(0,0,0),O=0,S=q,X=ke}return}Xt=Xt||Dt,Tt=Tt||vt,$t=$t||Lt,(Dt!==B||Xt!==I)&&(s.blendEquationSeparate(de[Dt],de[Xt]),B=Dt,I=Xt),(vt!==N||Lt!==A||Tt!==L||$t!==P)&&(s.blendFuncSeparate(St[vt],St[Lt],St[Tt],St[$t]),N=vt,A=Lt,L=Tt,P=$t),(Zt.equals(T)===!1||rn!==O)&&(s.blendColor(Zt.r,Zt.g,Zt.b,rn),T.copy(Zt),O=rn),S=q,X=!1}function At(q,Dt){q.side===Na?It(s.CULL_FACE):Et(s.CULL_FACE);let vt=q.side===ai;Dt&&(vt=!vt),Gt(vt),q.blending===ro&&q.transparent===!1?wt(Oa):wt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),u.setFunc(q.depthFunc),u.setTest(q.depthTest),u.setMask(q.depthWrite),c.setMask(q.colorWrite);const Lt=q.stencilWrite;h.setTest(Lt),Lt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),te(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Et(s.SAMPLE_ALPHA_TO_COVERAGE):It(s.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(q){G!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),G=q)}function Bt(q){q!==Sb?(Et(s.CULL_FACE),q!==Z&&(q===f_?s.cullFace(s.BACK):q===Mb?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):It(s.CULL_FACE),Z=q}function se(q){q!==ut&&(F&&s.lineWidth(q),ut=q)}function te(q,Dt,vt){q?(Et(s.POLYGON_OFFSET_FILL),(dt!==Dt||J!==vt)&&(dt=Dt,J=vt,u.getReversed()&&(Dt=-Dt),s.polygonOffset(Dt,vt))):It(s.POLYGON_OFFSET_FILL)}function ue(q){q?Et(s.SCISSOR_TEST):It(s.SCISSOR_TEST)}function ge(q){q===void 0&&(q=s.TEXTURE0+z-1),bt!==q&&(s.activeTexture(q),bt=q)}function k(q,Dt,vt){vt===void 0&&(bt===null?vt=s.TEXTURE0+z-1:vt=bt);let Lt=U[vt];Lt===void 0&&(Lt={type:void 0,texture:void 0},U[vt]=Lt),(Lt.type!==q||Lt.texture!==Dt)&&(bt!==vt&&(s.activeTexture(vt),bt=vt),s.bindTexture(q,Dt||Mt[q]),Lt.type=q,Lt.texture=Dt)}function xe(){const q=U[bt];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Te(){try{s.compressedTexImage2D(...arguments)}catch(q){Oe("WebGLState:",q)}}function D(){try{s.compressedTexImage3D(...arguments)}catch(q){Oe("WebGLState:",q)}}function E(){try{s.texSubImage2D(...arguments)}catch(q){Oe("WebGLState:",q)}}function $(){try{s.texSubImage3D(...arguments)}catch(q){Oe("WebGLState:",q)}}function rt(){try{s.compressedTexSubImage2D(...arguments)}catch(q){Oe("WebGLState:",q)}}function ht(){try{s.compressedTexSubImage3D(...arguments)}catch(q){Oe("WebGLState:",q)}}function Ct(){try{s.texStorage2D(...arguments)}catch(q){Oe("WebGLState:",q)}}function Ut(){try{s.texStorage3D(...arguments)}catch(q){Oe("WebGLState:",q)}}function ft(){try{s.texImage2D(...arguments)}catch(q){Oe("WebGLState:",q)}}function pt(){try{s.texImage3D(...arguments)}catch(q){Oe("WebGLState:",q)}}function Nt(q){return _[q]!==void 0?_[q]:s.getParameter(q)}function Wt(q,Dt){_[q]!==Dt&&(s.pixelStorei(q,Dt),_[q]=Dt)}function Ht(q){Rt.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),Rt.copy(q))}function Ot(q){Ft.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),Ft.copy(q))}function ae(q,Dt){let vt=p.get(Dt);vt===void 0&&(vt=new WeakMap,p.set(Dt,vt));let Lt=vt.get(q);Lt===void 0&&(Lt=s.getUniformBlockIndex(Dt,q.name),vt.set(q,Lt))}function re(q,Dt){const Lt=p.get(Dt).get(q);m.get(Dt)!==Lt&&(s.uniformBlockBinding(Dt,Lt,q.__bindingPointIndex),m.set(Dt,Lt))}function me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},_={},bt=null,U={},v={},x=new WeakMap,b=[],w=null,M=!1,S=null,B=null,N=null,A=null,I=null,L=null,P=null,T=new pe(0,0,0),O=0,X=!1,G=null,Z=null,ut=null,dt=null,J=null,Rt.set(0,0,s.canvas.width,s.canvas.height),Ft.set(0,0,s.canvas.width,s.canvas.height),c.reset(),u.reset(),h.reset()}return{buffers:{color:c,depth:u,stencil:h},enable:Et,disable:It,bindFramebuffer:ce,drawBuffers:ie,useProgram:Ue,setBlending:wt,setMaterial:At,setFlipSided:Gt,setCullFace:Bt,setLineWidth:se,setPolygonOffset:te,setScissorTest:ue,activeTexture:ge,bindTexture:k,unbindTexture:xe,compressedTexImage2D:Te,compressedTexImage3D:D,texImage2D:ft,texImage3D:pt,pixelStorei:Wt,getParameter:Nt,updateUBOMapping:ae,uniformBlockBinding:re,texStorage2D:Ct,texStorage3D:Ut,texSubImage2D:E,texSubImage3D:$,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:Ht,viewport:Ot,reset:me}}function x2(s,t,n,a,o,c,u){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new zt,g=new WeakMap,_=new Set;let v;const x=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(D,E){return b?new OffscreenCanvas(D,E):Iu("canvas")}function M(D,E,$){let rt=1;const ht=Te(D);if((ht.width>$||ht.height>$)&&(rt=$/Math.max(ht.width,ht.height)),rt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Ct=Math.floor(rt*ht.width),Ut=Math.floor(rt*ht.height);v===void 0&&(v=w(Ct,Ut));const ft=E?w(Ct,Ut):v;return ft.width=Ct,ft.height=Ut,ft.getContext("2d").drawImage(D,0,0,Ct,Ut),he("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Ct+"x"+Ut+")."),ft}else return"data"in D&&he("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),D;return D}function S(D){return D.generateMipmaps}function B(D){s.generateMipmap(D)}function N(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(D,E,$,rt,ht,Ct=!1){if(D!==null){if(s[D]!==void 0)return s[D];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ut;rt&&(Ut=t.get("EXT_texture_norm16"),Ut||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=E;if(E===s.RED&&($===s.FLOAT&&(ft=s.R32F),$===s.HALF_FLOAT&&(ft=s.R16F),$===s.UNSIGNED_BYTE&&(ft=s.R8),$===s.UNSIGNED_SHORT&&Ut&&(ft=Ut.R16_EXT),$===s.SHORT&&Ut&&(ft=Ut.R16_SNORM_EXT)),E===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(ft=s.R8UI),$===s.UNSIGNED_SHORT&&(ft=s.R16UI),$===s.UNSIGNED_INT&&(ft=s.R32UI),$===s.BYTE&&(ft=s.R8I),$===s.SHORT&&(ft=s.R16I),$===s.INT&&(ft=s.R32I)),E===s.RG&&($===s.FLOAT&&(ft=s.RG32F),$===s.HALF_FLOAT&&(ft=s.RG16F),$===s.UNSIGNED_BYTE&&(ft=s.RG8),$===s.UNSIGNED_SHORT&&Ut&&(ft=Ut.RG16_EXT),$===s.SHORT&&Ut&&(ft=Ut.RG16_SNORM_EXT)),E===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(ft=s.RG8UI),$===s.UNSIGNED_SHORT&&(ft=s.RG16UI),$===s.UNSIGNED_INT&&(ft=s.RG32UI),$===s.BYTE&&(ft=s.RG8I),$===s.SHORT&&(ft=s.RG16I),$===s.INT&&(ft=s.RG32I)),E===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(ft=s.RGB8UI),$===s.UNSIGNED_SHORT&&(ft=s.RGB16UI),$===s.UNSIGNED_INT&&(ft=s.RGB32UI),$===s.BYTE&&(ft=s.RGB8I),$===s.SHORT&&(ft=s.RGB16I),$===s.INT&&(ft=s.RGB32I)),E===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(ft=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(ft=s.RGBA16UI),$===s.UNSIGNED_INT&&(ft=s.RGBA32UI),$===s.BYTE&&(ft=s.RGBA8I),$===s.SHORT&&(ft=s.RGBA16I),$===s.INT&&(ft=s.RGBA32I)),E===s.RGB&&($===s.UNSIGNED_SHORT&&Ut&&(ft=Ut.RGB16_EXT),$===s.SHORT&&Ut&&(ft=Ut.RGB16_SNORM_EXT),$===s.UNSIGNED_INT_5_9_9_9_REV&&(ft=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(ft=s.R11F_G11F_B10F)),E===s.RGBA){const pt=Ct?zu:Pe.getTransfer(ht);$===s.FLOAT&&(ft=s.RGBA32F),$===s.HALF_FLOAT&&(ft=s.RGBA16F),$===s.UNSIGNED_BYTE&&(ft=pt===Ke?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT&&Ut&&(ft=Ut.RGBA16_EXT),$===s.SHORT&&Ut&&(ft=Ut.RGBA16_SNORM_EXT),$===s.UNSIGNED_SHORT_4_4_4_4&&(ft=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(ft=s.RGB5_A1)}return(ft===s.R16F||ft===s.R32F||ft===s.RG16F||ft===s.RG32F||ft===s.RGBA16F||ft===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function I(D,E){let $;return D?E===null||E===aa||E===Nl?$=s.DEPTH24_STENCIL8:E===Qi?$=s.DEPTH32F_STENCIL8:E===Dl&&($=s.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===aa||E===Nl?$=s.DEPTH_COMPONENT24:E===Qi?$=s.DEPTH_COMPONENT32F:E===Dl&&($=s.DEPTH_COMPONENT16),$}function L(D,E){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Bn&&D.minFilter!==Xn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function P(D){const E=D.target;E.removeEventListener("dispose",P),O(E),E.isVideoTexture&&g.delete(E),E.isHTMLTexture&&_.delete(E)}function T(D){const E=D.target;E.removeEventListener("dispose",T),G(E)}function O(D){const E=a.get(D);if(E.__webglInit===void 0)return;const $=D.source,rt=x.get($);if(rt){const ht=rt[E.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&X(D),Object.keys(rt).length===0&&x.delete($)}a.remove(D)}function X(D){const E=a.get(D);s.deleteTexture(E.__webglTexture);const $=D.source,rt=x.get($);delete rt[E.__cacheKey],u.memory.textures--}function G(D){const E=a.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),a.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let ht=0;ht<E.__webglFramebuffer[rt].length;ht++)s.deleteFramebuffer(E.__webglFramebuffer[rt][ht]);else s.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)s.deleteFramebuffer(E.__webglFramebuffer[rt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=D.textures;for(let rt=0,ht=$.length;rt<ht;rt++){const Ct=a.get($[rt]);Ct.__webglTexture&&(s.deleteTexture(Ct.__webglTexture),u.memory.textures--),a.remove($[rt])}a.remove(D)}let Z=0;function ut(){Z=0}function dt(){return Z}function J(D){Z=D}function z(){const D=Z;return D>=o.maxTextures&&he("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),Z+=1,D}function F(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function Y(D,E){const $=a.get(D);if(D.isVideoTexture&&k(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){const rt=D.image;if(rt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{It($,D,E);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+E)}function mt(D,E){const $=a.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){It($,D,E);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+E)}function bt(D,E){const $=a.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){It($,D,E);return}n.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+E)}function U(D,E){const $=a.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&$.__version!==D.version){ce($,D,E);return}n.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+E)}const j={[tp]:s.REPEAT,[Ua]:s.CLAMP_TO_EDGE,[ep]:s.MIRRORED_REPEAT},yt={[Bn]:s.NEAREST,[kb]:s.NEAREST_MIPMAP_NEAREST,[Jc]:s.NEAREST_MIPMAP_LINEAR,[Xn]:s.LINEAR,[ld]:s.LINEAR_MIPMAP_NEAREST,[ir]:s.LINEAR_MIPMAP_LINEAR},Rt={[qb]:s.NEVER,[jb]:s.ALWAYS,[Yb]:s.LESS,[em]:s.LEQUAL,[Zb]:s.EQUAL,[nm]:s.GEQUAL,[Kb]:s.GREATER,[Jb]:s.NOTEQUAL};function Ft(D,E){if(E.type===Qi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Xn||E.magFilter===ld||E.magFilter===Jc||E.magFilter===ir||E.minFilter===Xn||E.minFilter===ld||E.minFilter===Jc||E.minFilter===ir)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,j[E.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,j[E.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,j[E.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,yt[E.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,yt[E.minFilter]),E.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Rt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Bn||E.minFilter!==Jc&&E.minFilter!==ir||E.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||a.get(E).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,o.getMaxAnisotropy())),a.get(E).__currentAnisotropy=E.anisotropy}}}function st(D,E){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",P));const rt=E.source;let ht=x.get(rt);ht===void 0&&(ht={},x.set(rt,ht));const Ct=F(E);if(Ct!==D.__cacheKey){ht[Ct]===void 0&&(ht[Ct]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,$=!0),ht[Ct].usedTimes++;const Ut=ht[D.__cacheKey];Ut!==void 0&&(ht[D.__cacheKey].usedTimes--,Ut.usedTimes===0&&X(E)),D.__cacheKey=Ct,D.__webglTexture=ht[Ct].texture}return $}function Mt(D,E,$){return Math.floor(Math.floor(D/$)/E)}function Et(D,E,$,rt){const Ct=D.updateRanges;if(Ct.length===0)n.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,$,rt,E.data);else{Ct.sort((Wt,Ht)=>Wt.start-Ht.start);let Ut=0;for(let Wt=1;Wt<Ct.length;Wt++){const Ht=Ct[Ut],Ot=Ct[Wt],ae=Ht.start+Ht.count,re=Mt(Ot.start,E.width,4),me=Mt(Ht.start,E.width,4);Ot.start<=ae+1&&re===me&&Mt(Ot.start+Ot.count-1,E.width,4)===re?Ht.count=Math.max(Ht.count,Ot.start+Ot.count-Ht.start):(++Ut,Ct[Ut]=Ot)}Ct.length=Ut+1;const ft=n.getParameter(s.UNPACK_ROW_LENGTH),pt=n.getParameter(s.UNPACK_SKIP_PIXELS),Nt=n.getParameter(s.UNPACK_SKIP_ROWS);n.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Wt=0,Ht=Ct.length;Wt<Ht;Wt++){const Ot=Ct[Wt],ae=Math.floor(Ot.start/4),re=Math.ceil(Ot.count/4),me=ae%E.width,q=Math.floor(ae/E.width),Dt=re,vt=1;n.pixelStorei(s.UNPACK_SKIP_PIXELS,me),n.pixelStorei(s.UNPACK_SKIP_ROWS,q),n.texSubImage2D(s.TEXTURE_2D,0,me,q,Dt,vt,$,rt,E.data)}D.clearUpdateRanges(),n.pixelStorei(s.UNPACK_ROW_LENGTH,ft),n.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),n.pixelStorei(s.UNPACK_SKIP_ROWS,Nt)}}function It(D,E,$){let rt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=s.TEXTURE_3D);const ht=st(D,E),Ct=E.source;n.bindTexture(rt,D.__webglTexture,s.TEXTURE0+$);const Ut=a.get(Ct);if(Ct.version!==Ut.__version||ht===!0){if(n.activeTexture(s.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const vt=Pe.getPrimaries(Pe.workingColorSpace),Lt=E.colorSpace===xs?null:Pe.getPrimaries(E.colorSpace),Xt=E.colorSpace===xs||vt===Lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;n.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}n.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let pt=M(E.image,!1,o.maxTextureSize);pt=xe(E,pt);const Nt=c.convert(E.format,E.colorSpace),Wt=c.convert(E.type);let Ht=A(E.internalFormat,Nt,Wt,E.normalized,E.colorSpace,E.isVideoTexture);Ft(rt,E);let Ot;const ae=E.mipmaps,re=E.isVideoTexture!==!0,me=Ut.__version===void 0||ht===!0,q=Ct.dataReady,Dt=L(E,pt);if(E.isDepthTexture)Ht=I(E.format===ar,E.type),me&&(re?n.texStorage2D(s.TEXTURE_2D,1,Ht,pt.width,pt.height):n.texImage2D(s.TEXTURE_2D,0,Ht,pt.width,pt.height,0,Nt,Wt,null));else if(E.isDataTexture)if(ae.length>0){re&&me&&n.texStorage2D(s.TEXTURE_2D,Dt,Ht,ae[0].width,ae[0].height);for(let vt=0,Lt=ae.length;vt<Lt;vt++)Ot=ae[vt],re?q&&n.texSubImage2D(s.TEXTURE_2D,vt,0,0,Ot.width,Ot.height,Nt,Wt,Ot.data):n.texImage2D(s.TEXTURE_2D,vt,Ht,Ot.width,Ot.height,0,Nt,Wt,Ot.data);E.generateMipmaps=!1}else re?(me&&n.texStorage2D(s.TEXTURE_2D,Dt,Ht,pt.width,pt.height),q&&Et(E,pt,Nt,Wt)):n.texImage2D(s.TEXTURE_2D,0,Ht,pt.width,pt.height,0,Nt,Wt,pt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){re&&me&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,Ht,ae[0].width,ae[0].height,pt.depth);for(let vt=0,Lt=ae.length;vt<Lt;vt++)if(Ot=ae[vt],E.format!==Gi)if(Nt!==null)if(re){if(q)if(E.layerUpdates.size>0){const Xt=tx(Ot.width,Ot.height,E.format,E.type);for(const Tt of E.layerUpdates){const $t=Ot.data.subarray(Tt*Xt/Ot.data.BYTES_PER_ELEMENT,(Tt+1)*Xt/Ot.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,Tt,Ot.width,Ot.height,1,Nt,$t)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,0,Ot.width,Ot.height,pt.depth,Nt,Ot.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,vt,Ht,Ot.width,Ot.height,pt.depth,0,Ot.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?q&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,0,Ot.width,Ot.height,pt.depth,Nt,Wt,Ot.data):n.texImage3D(s.TEXTURE_2D_ARRAY,vt,Ht,Ot.width,Ot.height,pt.depth,0,Nt,Wt,Ot.data)}else{re&&me&&n.texStorage2D(s.TEXTURE_2D,Dt,Ht,ae[0].width,ae[0].height);for(let vt=0,Lt=ae.length;vt<Lt;vt++)Ot=ae[vt],E.format!==Gi?Nt!==null?re?q&&n.compressedTexSubImage2D(s.TEXTURE_2D,vt,0,0,Ot.width,Ot.height,Nt,Ot.data):n.compressedTexImage2D(s.TEXTURE_2D,vt,Ht,Ot.width,Ot.height,0,Ot.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?q&&n.texSubImage2D(s.TEXTURE_2D,vt,0,0,Ot.width,Ot.height,Nt,Wt,Ot.data):n.texImage2D(s.TEXTURE_2D,vt,Ht,Ot.width,Ot.height,0,Nt,Wt,Ot.data)}else if(E.isDataArrayTexture)if(re){if(me&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,Ht,pt.width,pt.height,pt.depth),q)if(E.layerUpdates.size>0){const vt=tx(pt.width,pt.height,E.format,E.type);for(const Lt of E.layerUpdates){const Xt=pt.data.subarray(Lt*vt/pt.data.BYTES_PER_ELEMENT,(Lt+1)*vt/pt.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Lt,pt.width,pt.height,1,Nt,Wt,Xt)}E.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Nt,Wt,pt.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,pt.width,pt.height,pt.depth,0,Nt,Wt,pt.data);else if(E.isData3DTexture)re?(me&&n.texStorage3D(s.TEXTURE_3D,Dt,Ht,pt.width,pt.height,pt.depth),q&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Nt,Wt,pt.data)):n.texImage3D(s.TEXTURE_3D,0,Ht,pt.width,pt.height,pt.depth,0,Nt,Wt,pt.data);else if(E.isFramebufferTexture){if(me)if(re)n.texStorage2D(s.TEXTURE_2D,Dt,Ht,pt.width,pt.height);else{let vt=pt.width,Lt=pt.height;for(let Xt=0;Xt<Dt;Xt++)n.texImage2D(s.TEXTURE_2D,Xt,Ht,vt,Lt,0,Nt,Wt,null),vt>>=1,Lt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){const vt=s.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),pt.parentNode!==vt){vt.appendChild(pt),_.add(E),vt.onpaint=Lt=>{const Xt=Lt.changedElements;for(const Tt of _)Xt.includes(Tt.image)&&(Tt.needsUpdate=!0)},vt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,pt);else{const Xt=s.RGBA,Tt=s.RGBA,$t=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Xt,Tt,$t,pt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ae.length>0){if(re&&me){const vt=Te(ae[0]);n.texStorage2D(s.TEXTURE_2D,Dt,Ht,vt.width,vt.height)}for(let vt=0,Lt=ae.length;vt<Lt;vt++)Ot=ae[vt],re?q&&n.texSubImage2D(s.TEXTURE_2D,vt,0,0,Nt,Wt,Ot):n.texImage2D(s.TEXTURE_2D,vt,Ht,Nt,Wt,Ot);E.generateMipmaps=!1}else if(re){if(me){const vt=Te(pt);n.texStorage2D(s.TEXTURE_2D,Dt,Ht,vt.width,vt.height)}q&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Nt,Wt,pt)}else n.texImage2D(s.TEXTURE_2D,0,Ht,Nt,Wt,pt);S(E)&&B(rt),Ut.__version=Ct.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function ce(D,E,$){if(E.image.length!==6)return;const rt=st(D,E),ht=E.source;n.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+$);const Ct=a.get(ht);if(ht.version!==Ct.__version||rt===!0){n.activeTexture(s.TEXTURE0+$);const Ut=Pe.getPrimaries(Pe.workingColorSpace),ft=E.colorSpace===xs?null:Pe.getPrimaries(E.colorSpace),pt=E.colorSpace===xs||Ut===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;n.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Nt=E.isCompressedTexture||E.image[0].isCompressedTexture,Wt=E.image[0]&&E.image[0].isDataTexture,Ht=[];for(let Tt=0;Tt<6;Tt++)!Nt&&!Wt?Ht[Tt]=M(E.image[Tt],!0,o.maxCubemapSize):Ht[Tt]=Wt?E.image[Tt].image:E.image[Tt],Ht[Tt]=xe(E,Ht[Tt]);const Ot=Ht[0],ae=c.convert(E.format,E.colorSpace),re=c.convert(E.type),me=A(E.internalFormat,ae,re,E.normalized,E.colorSpace),q=E.isVideoTexture!==!0,Dt=Ct.__version===void 0||rt===!0,vt=ht.dataReady;let Lt=L(E,Ot);Ft(s.TEXTURE_CUBE_MAP,E);let Xt;if(Nt){q&&Dt&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Lt,me,Ot.width,Ot.height);for(let Tt=0;Tt<6;Tt++){Xt=Ht[Tt].mipmaps;for(let $t=0;$t<Xt.length;$t++){const Zt=Xt[$t];E.format!==Gi?ae!==null?q?vt&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,0,0,Zt.width,Zt.height,ae,Zt.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,me,Zt.width,Zt.height,0,Zt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?vt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,0,0,Zt.width,Zt.height,ae,re,Zt.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t,me,Zt.width,Zt.height,0,ae,re,Zt.data)}}}else{if(Xt=E.mipmaps,q&&Dt){Xt.length>0&&Lt++;const Tt=Te(Ht[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Lt,me,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Wt){q?vt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Ht[Tt].width,Ht[Tt].height,ae,re,Ht[Tt].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,me,Ht[Tt].width,Ht[Tt].height,0,ae,re,Ht[Tt].data);for(let $t=0;$t<Xt.length;$t++){const rn=Xt[$t].image[Tt].image;q?vt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,0,0,rn.width,rn.height,ae,re,rn.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,me,rn.width,rn.height,0,ae,re,rn.data)}}else{q?vt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ae,re,Ht[Tt]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,me,ae,re,Ht[Tt]);for(let $t=0;$t<Xt.length;$t++){const Zt=Xt[$t];q?vt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,0,0,ae,re,Zt.image[Tt]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,$t+1,me,ae,re,Zt.image[Tt])}}}S(E)&&B(s.TEXTURE_CUBE_MAP),Ct.__version=ht.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function ie(D,E,$,rt,ht,Ct){const Ut=c.convert($.format,$.colorSpace),ft=c.convert($.type),pt=A($.internalFormat,Ut,ft,$.normalized,$.colorSpace),Nt=a.get(E),Wt=a.get($);if(Wt.__renderTarget=E,!Nt.__hasExternalTextures){const Ht=Math.max(1,E.width>>Ct),Ot=Math.max(1,E.height>>Ct);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?n.texImage3D(ht,Ct,pt,Ht,Ot,E.depth,0,Ut,ft,null):n.texImage2D(ht,Ct,pt,Ht,Ot,0,Ut,ft,null)}n.bindFramebuffer(s.FRAMEBUFFER,D),ge(E)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,ht,Wt.__webglTexture,0,ue(E)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,ht,Wt.__webglTexture,Ct),n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(D,E,$){if(s.bindRenderbuffer(s.RENDERBUFFER,D),E.depthBuffer){const rt=E.depthTexture,ht=rt&&rt.isDepthTexture?rt.type:null,Ct=I(E.stencilBuffer,ht),Ut=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ge(E)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue(E),Ct,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue(E),Ct,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ut,s.RENDERBUFFER,D)}else{const rt=E.textures;for(let ht=0;ht<rt.length;ht++){const Ct=rt[ht],Ut=c.convert(Ct.format,Ct.colorSpace),ft=c.convert(Ct.type),pt=A(Ct.internalFormat,Ut,ft,Ct.normalized,Ct.colorSpace);ge(E)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue(E),pt,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue(E),pt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,pt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function de(D,E,$){const rt=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(s.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ht=a.get(E.depthTexture);if(ht.__renderTarget=E,(!ht.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),rt){if(ht.__webglInit===void 0&&(ht.__webglInit=!0,E.depthTexture.addEventListener("dispose",P)),ht.__webglTexture===void 0){ht.__webglTexture=s.createTexture(),n.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),Ft(s.TEXTURE_CUBE_MAP,E.depthTexture);const Nt=c.convert(E.depthTexture.format),Wt=c.convert(E.depthTexture.type);let Ht;E.depthTexture.format===Ia?Ht=s.DEPTH_COMPONENT24:E.depthTexture.format===ar&&(Ht=s.DEPTH24_STENCIL8);for(let Ot=0;Ot<6;Ot++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Ht,E.width,E.height,0,Nt,Wt,null)}}else Y(E.depthTexture,0);const Ct=ht.__webglTexture,Ut=ue(E),ft=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+$:s.TEXTURE_2D,pt=E.depthTexture.format===ar?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ia)ge(E)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,ft,Ct,0,Ut):s.framebufferTexture2D(s.FRAMEBUFFER,pt,ft,Ct,0);else if(E.depthTexture.format===ar)ge(E)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,ft,Ct,0,Ut):s.framebufferTexture2D(s.FRAMEBUFFER,pt,ft,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(D){const E=a.get(D),$=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const rt=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){const ht=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",ht)};rt.addEventListener("dispose",ht),E.__depthDisposeCallback=ht}E.__boundDepthTexture=rt}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let rt=0;rt<6;rt++)de(E.__webglFramebuffer[rt],D,rt);else{const rt=D.texture.mipmaps;rt&&rt.length>0?de(E.__webglFramebuffer[0],D,0):de(E.__webglFramebuffer,D,0)}else if($){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(n.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=s.createRenderbuffer(),Ue(E.__webglDepthbuffer[rt],D,!1);else{const ht=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=E.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,Ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,Ct)}}else{const rt=D.texture.mipmaps;if(rt&&rt.length>0?n.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ue(E.__webglDepthbuffer,D,!1);else{const ht=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,Ct)}}n.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(D,E,$){const rt=a.get(D);E!==void 0&&ie(rt.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&St(D)}function At(D){const E=D.texture,$=a.get(D),rt=a.get(E);D.addEventListener("dispose",T);const ht=D.textures,Ct=D.isWebGLCubeRenderTarget===!0,Ut=ht.length>1;if(Ut||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=E.version,u.memory.textures++),Ct){$.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[ft]=[];for(let pt=0;pt<E.mipmaps.length;pt++)$.__webglFramebuffer[ft][pt]=s.createFramebuffer()}else $.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)$.__webglFramebuffer[ft]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Ut)for(let ft=0,pt=ht.length;ft<pt;ft++){const Nt=a.get(ht[ft]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&ge(D)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ft=0;ft<ht.length;ft++){const pt=ht[ft];$.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[ft]);const Nt=c.convert(pt.format,pt.colorSpace),Wt=c.convert(pt.type),Ht=A(pt.internalFormat,Nt,Wt,pt.normalized,pt.colorSpace,D.isXRRenderTarget===!0),Ot=ue(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,Ht,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,$.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue($.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ct){n.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),Ft(s.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let pt=0;pt<E.mipmaps.length;pt++)ie($.__webglFramebuffer[ft][pt],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,pt);else ie($.__webglFramebuffer[ft],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);S(E)&&B(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ut){for(let ft=0,pt=ht.length;ft<pt;ft++){const Nt=ht[ft],Wt=a.get(Nt);let Ht=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ht=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Ht,Wt.__webglTexture),Ft(Ht,Nt),ie($.__webglFramebuffer,D,Nt,s.COLOR_ATTACHMENT0+ft,Ht,0),S(Nt)&&B(Ht)}n.unbindTexture()}else{let ft=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ft=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(ft,rt.__webglTexture),Ft(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let pt=0;pt<E.mipmaps.length;pt++)ie($.__webglFramebuffer[pt],D,E,s.COLOR_ATTACHMENT0,ft,pt);else ie($.__webglFramebuffer,D,E,s.COLOR_ATTACHMENT0,ft,0);S(E)&&B(ft),n.unbindTexture()}D.depthBuffer&&St(D)}function Gt(D){const E=D.textures;for(let $=0,rt=E.length;$<rt;$++){const ht=E[$];if(S(ht)){const Ct=N(D),Ut=a.get(ht).__webglTexture;n.bindTexture(Ct,Ut),B(Ct),n.unbindTexture()}}}const Bt=[],se=[];function te(D){if(D.samples>0){if(ge(D)===!1){const E=D.textures,$=D.width,rt=D.height;let ht=s.COLOR_BUFFER_BIT;const Ct=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ut=a.get(D),ft=E.length>1;if(ft)for(let Nt=0;Nt<E.length;Nt++)n.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const pt=D.texture.mipmaps;pt&&pt.length>0?n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Nt=0;Nt<E.length;Nt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Nt]);const Wt=a.get(E[Nt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Wt,0)}s.blitFramebuffer(0,0,$,rt,0,0,$,rt,ht,s.NEAREST),m===!0&&(Bt.length=0,se.length=0,Bt.push(s.COLOR_ATTACHMENT0+Nt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Bt.push(Ct),se.push(Ct),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,se)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Bt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let Nt=0;Nt<E.length;Nt++){n.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Nt]);const Wt=a.get(E[Nt]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.TEXTURE_2D,Wt,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&m){const E=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function ue(D){return Math.min(o.maxSamples,D.samples)}function ge(D){const E=a.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function k(D){const E=u.render.frame;g.get(D)!==E&&(g.set(D,E),D.update())}function xe(D,E){const $=D.colorSpace,rt=D.format,ht=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Pu&&$!==xs&&(Pe.getTransfer($)===Ke?(rt!==Gi||ht!==xi)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",$)),E}function Te(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(p.width=D.naturalWidth||D.width,p.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(p.width=D.displayWidth,p.height=D.displayHeight):(p.width=D.width,p.height=D.height),p}this.allocateTextureUnit=z,this.resetTextureUnits=ut,this.getTextureUnits=dt,this.setTextureUnits=J,this.setTexture2D=Y,this.setTexture2DArray=mt,this.setTexture3D=bt,this.setTextureCube=U,this.rebindTextures=wt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ge,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function y2(s,t){function n(a,o=xs){let c;const u=Pe.getTransfer(o);if(a===xi)return s.UNSIGNED_BYTE;if(a===Jp)return s.UNSIGNED_SHORT_4_4_4_4;if(a===jp)return s.UNSIGNED_SHORT_5_5_5_1;if(a===uy)return s.UNSIGNED_INT_5_9_9_9_REV;if(a===fy)return s.UNSIGNED_INT_10F_11F_11F_REV;if(a===ly)return s.BYTE;if(a===cy)return s.SHORT;if(a===Dl)return s.UNSIGNED_SHORT;if(a===Kp)return s.INT;if(a===aa)return s.UNSIGNED_INT;if(a===Qi)return s.FLOAT;if(a===za)return s.HALF_FLOAT;if(a===hy)return s.ALPHA;if(a===dy)return s.RGB;if(a===Gi)return s.RGBA;if(a===Ia)return s.DEPTH_COMPONENT;if(a===ar)return s.DEPTH_STENCIL;if(a===py)return s.RED;if(a===Qp)return s.RED_INTEGER;if(a===rr)return s.RG;if(a===$p)return s.RG_INTEGER;if(a===tm)return s.RGBA_INTEGER;if(a===Au||a===wu||a===Ru||a===Cu)if(u===Ke)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===Au)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===wu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Ru)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Cu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===Au)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===wu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Ru)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Cu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===np||a===ip||a===ap||a===sp)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===np)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===ip)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===ap)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===sp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===rp||a===op||a===lp||a===cp||a===up||a===Lu||a===fp)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(a===rp||a===op)return u===Ke?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===lp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(a===cp)return c.COMPRESSED_R11_EAC;if(a===up)return c.COMPRESSED_SIGNED_R11_EAC;if(a===Lu)return c.COMPRESSED_RG11_EAC;if(a===fp)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===hp||a===dp||a===pp||a===mp||a===gp||a===vp||a===_p||a===xp||a===yp||a===Sp||a===Mp||a===bp||a===Ep||a===Tp)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(a===hp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===dp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===pp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===mp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===gp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===vp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===_p)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===xp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===yp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Sp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Mp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===bp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Ep)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Tp)return u===Ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Ap||a===wp||a===Rp)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(a===Ap)return u===Ke?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===wp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Rp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Cp||a===Dp||a===Ou||a===Np)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(a===Cp)return c.COMPRESSED_RED_RGTC1_EXT;if(a===Dp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Ou)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Np)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Nl?s.UNSIGNED_INT_24_8:s[a]!==void 0?s[a]:null}return{convert:n}}const S2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class b2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const a=new by(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,a=new sa({vertexShader:S2,fragmentShader:M2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ge(new qu(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class E2 extends cr{constructor(t,n){super();const a=this;let o=null,c=1,u=null,h="local-floor",m=1,p=null,g=null,_=null,v=null,x=null,b=null;const w=typeof XRWebGLBinding<"u",M=new b2,S={},B=n.getContextAttributes();let N=null,A=null;const I=[],L=[],P=new zt;let T=null;const O=new Ni;O.viewport=new hn;const X=new Ni;X.viewport=new hn;const G=[O,X],Z=new UT;let ut=null,dt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let Mt=I[st];return Mt===void 0&&(Mt=new pd,I[st]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(st){let Mt=I[st];return Mt===void 0&&(Mt=new pd,I[st]=Mt),Mt.getGripSpace()},this.getHand=function(st){let Mt=I[st];return Mt===void 0&&(Mt=new pd,I[st]=Mt),Mt.getHandSpace()};function J(st){const Mt=L.indexOf(st.inputSource);if(Mt===-1)return;const Et=I[Mt];Et!==void 0&&(Et.update(st.inputSource,st.frame,p||u),Et.dispatchEvent({type:st.type,data:st.inputSource}))}function z(){o.removeEventListener("select",J),o.removeEventListener("selectstart",J),o.removeEventListener("selectend",J),o.removeEventListener("squeeze",J),o.removeEventListener("squeezestart",J),o.removeEventListener("squeezeend",J),o.removeEventListener("end",z),o.removeEventListener("inputsourceschange",F);for(let st=0;st<I.length;st++){const Mt=L[st];Mt!==null&&(L[st]=null,I[st].disconnect(Mt))}ut=null,dt=null,M.reset();for(const st in S)delete S[st];t.setRenderTarget(N),x=null,v=null,_=null,o=null,A=null,Ft.stop(),a.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){c=st,a.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){h=st,a.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(st){p=st},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return _===null&&w&&(_=new XRWebGLBinding(o,n)),_},this.getFrame=function(){return b},this.getSession=function(){return o},this.setSession=async function(st){if(o=st,o!==null){if(N=t.getRenderTarget(),o.addEventListener("select",J),o.addEventListener("selectstart",J),o.addEventListener("selectend",J),o.addEventListener("squeeze",J),o.addEventListener("squeezestart",J),o.addEventListener("squeezeend",J),o.addEventListener("end",z),o.addEventListener("inputsourceschange",F),B.xrCompatible!==!0&&await n.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,It=null,ce=null;B.depth&&(ce=B.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Et=B.stencil?ar:Ia,It=B.stencil?Nl:aa);const ie={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:c};_=this.getBinding(),v=_.createProjectionLayer(ie),o.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),A=new na(v.textureWidth,v.textureHeight,{format:Gi,type:xi,depthTexture:new fo(v.textureWidth,v.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:B.stencil,colorSpace:t.outputColorSpace,samples:B.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const Et={antialias:B.antialias,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:c};x=new XRWebGLLayer(o,n,Et),o.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),A=new na(x.framebufferWidth,x.framebufferHeight,{format:Gi,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:B.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(m),p=null,u=await o.requestReferenceSpace(h),Ft.setContext(o),Ft.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function F(st){for(let Mt=0;Mt<st.removed.length;Mt++){const Et=st.removed[Mt],It=L.indexOf(Et);It>=0&&(L[It]=null,I[It].disconnect(Et))}for(let Mt=0;Mt<st.added.length;Mt++){const Et=st.added[Mt];let It=L.indexOf(Et);if(It===-1){for(let ie=0;ie<I.length;ie++)if(ie>=L.length){L.push(Et),It=ie;break}else if(L[ie]===null){L[ie]=Et,It=ie;break}if(It===-1)break}const ce=I[It];ce&&ce.connect(Et)}}const Y=new V,mt=new V;function bt(st,Mt,Et){Y.setFromMatrixPosition(Mt.matrixWorld),mt.setFromMatrixPosition(Et.matrixWorld);const It=Y.distanceTo(mt),ce=Mt.projectionMatrix.elements,ie=Et.projectionMatrix.elements,Ue=ce[14]/(ce[10]-1),de=ce[14]/(ce[10]+1),St=(ce[9]+1)/ce[5],wt=(ce[9]-1)/ce[5],At=(ce[8]-1)/ce[0],Gt=(ie[8]+1)/ie[0],Bt=Ue*At,se=Ue*Gt,te=It/(-At+Gt),ue=te*-At;if(Mt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(ue),st.translateZ(te),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),ce[10]===-1)st.projectionMatrix.copy(Mt.projectionMatrix),st.projectionMatrixInverse.copy(Mt.projectionMatrixInverse);else{const ge=Ue+te,k=de+te,xe=Bt-ue,Te=se+(It-ue),D=St*de/k*ge,E=wt*de/k*ge;st.projectionMatrix.makePerspective(xe,Te,D,E,ge,k),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function U(st,Mt){Mt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(Mt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(o===null)return;let Mt=st.near,Et=st.far;M.texture!==null&&(M.depthNear>0&&(Mt=M.depthNear),M.depthFar>0&&(Et=M.depthFar)),Z.near=X.near=O.near=Mt,Z.far=X.far=O.far=Et,(ut!==Z.near||dt!==Z.far)&&(o.updateRenderState({depthNear:Z.near,depthFar:Z.far}),ut=Z.near,dt=Z.far),Z.layers.mask=st.layers.mask|6,O.layers.mask=Z.layers.mask&-5,X.layers.mask=Z.layers.mask&-3;const It=st.parent,ce=Z.cameras;U(Z,It);for(let ie=0;ie<ce.length;ie++)U(ce[ie],It);ce.length===2?bt(Z,O,X):Z.projectionMatrix.copy(O.projectionMatrix),j(st,Z,It)};function j(st,Mt,Et){Et===null?st.matrix.copy(Mt.matrixWorld):(st.matrix.copy(Et.matrixWorld),st.matrix.invert(),st.matrix.multiply(Mt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(Mt.projectionMatrix),st.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Ll*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(v===null&&x===null))return m},this.setFoveation=function(st){m=st,v!==null&&(v.fixedFoveation=st),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=st)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(Z)},this.getCameraTexture=function(st){return S[st]};let yt=null;function Rt(st,Mt){if(g=Mt.getViewerPose(p||u),b=Mt,g!==null){const Et=g.views;x!==null&&(t.setRenderTargetFramebuffer(A,x.framebuffer),t.setRenderTarget(A));let It=!1;Et.length!==Z.cameras.length&&(Z.cameras.length=0,It=!0);for(let de=0;de<Et.length;de++){const St=Et[de];let wt=null;if(x!==null)wt=x.getViewport(St);else{const Gt=_.getViewSubImage(v,St);wt=Gt.viewport,de===0&&(t.setRenderTargetTextures(A,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(A))}let At=G[de];At===void 0&&(At=new Ni,At.layers.enable(de),At.viewport=new hn,G[de]=At),At.matrix.fromArray(St.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(St.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(wt.x,wt.y,wt.width,wt.height),de===0&&(Z.matrix.copy(At.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),It===!0&&Z.cameras.push(At)}const ce=o.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&w){_=a.getBinding();const de=_.getDepthInformation(Et[0]);de&&de.isValid&&de.texture&&M.init(de,o.renderState)}if(ce&&ce.includes("camera-access")&&w){t.state.unbindTexture(),_=a.getBinding();for(let de=0;de<Et.length;de++){const St=Et[de].camera;if(St){let wt=S[St];wt||(wt=new by,S[St]=wt);const At=_.getCameraImage(St);wt.sourceTexture=At}}}}for(let Et=0;Et<I.length;Et++){const It=L[Et],ce=I[Et];It!==null&&ce!==void 0&&ce.update(It,Mt,p||u)}yt&&yt(st,Mt),Mt.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:Mt}),b=null}const Ft=new Iy;Ft.setAnimationLoop(Rt),this.setAnimationLoop=function(st){yt=st},this.dispose=function(){}}}const T2=new sn,Xy=new _e;Xy.set(-1,0,0,0,1,0,0,0,1);function A2(s,t){function n(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function a(M,S){S.color.getRGB(M.fogColor.value,Oy(s)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function o(M,S,B,N,A){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?c(M,S):S.isMeshLambertMaterial?(c(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(c(M,S),_(M,S)):S.isMeshPhongMaterial?(c(M,S),g(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(c(M,S),v(M,S),S.isMeshPhysicalMaterial&&x(M,S,A)):S.isMeshMatcapMaterial?(c(M,S),b(M,S)):S.isMeshDepthMaterial?c(M,S):S.isMeshDistanceMaterial?(c(M,S),w(M,S)):S.isMeshNormalMaterial?c(M,S):S.isLineBasicMaterial?(u(M,S),S.isLineDashedMaterial&&h(M,S)):S.isPointsMaterial?m(M,S,B,N):S.isSpriteMaterial?p(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,n(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,n(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,n(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ai&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,n(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ai&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,n(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,n(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,n(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const B=t.get(S),N=B.envMap,A=B.envMapRotation;N&&(M.envMap.value=N,M.envMapRotation.value.setFromMatrix4(T2.makeRotationFromEuler(A)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(Xy),M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,n(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,n(S.aoMap,M.aoMapTransform))}function u(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,n(S.map,M.mapTransform))}function h(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function m(M,S,B,N){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*B,M.scale.value=N*.5,S.map&&(M.map.value=S.map,n(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,n(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function p(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,n(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,n(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function g(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function _(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function v(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,n(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,n(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function x(M,S,B){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,n(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,n(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,n(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,n(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,n(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ai&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,n(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,n(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=B.texture,M.transmissionSamplerSize.value.set(B.width,B.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,n(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,n(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,n(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,n(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,n(S.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,S){S.matcap&&(M.matcap.value=S.matcap)}function w(M,S){const B=t.get(S).light;M.referencePosition.value.setFromMatrixPosition(B.matrixWorld),M.nearDistance.value=B.shadow.camera.near,M.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function w2(s,t,n,a){let o={},c={},u=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(A,I){const L=I.program;a.uniformBlockBinding(A,L)}function p(A,I){let L=o[A.id];L===void 0&&(M(A),L=g(A),o[A.id]=L,A.addEventListener("dispose",B));const P=I.program;a.updateUBOMapping(A,P);const T=t.render.frame;c[A.id]!==T&&(v(A),c[A.id]=T)}function g(A){const I=_();A.__bindingPointIndex=I;const L=s.createBuffer(),P=A.__size,T=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,L),s.bufferData(s.UNIFORM_BUFFER,P,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,I,L),L}function _(){for(let A=0;A<h;A++)if(u.indexOf(A)===-1)return u.push(A),A;return Oe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(A){const I=o[A.id],L=A.uniforms,P=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,I);for(let T=0,O=L.length;T<O;T++){const X=L[T];if(Array.isArray(X))for(let G=0,Z=X.length;G<Z;G++)x(X[G],T,G,P);else x(X,T,0,P)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function x(A,I,L,P){if(w(A,I,L,P)===!0){const T=A.__offset,O=A.value;if(Array.isArray(O)){let X=0;for(let G=0;G<O.length;G++){const Z=O[G],ut=S(Z);b(Z,A.__data,X),typeof Z!="number"&&typeof Z!="boolean"&&!Z.isMatrix3&&!ArrayBuffer.isView(Z)&&(X+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}}else b(O,A.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,A.__data)}}function b(A,I,L){typeof A=="number"||typeof A=="boolean"?I[0]=A:A.isMatrix3?(I[0]=A.elements[0],I[1]=A.elements[1],I[2]=A.elements[2],I[3]=0,I[4]=A.elements[3],I[5]=A.elements[4],I[6]=A.elements[5],I[7]=0,I[8]=A.elements[6],I[9]=A.elements[7],I[10]=A.elements[8],I[11]=0):ArrayBuffer.isView(A)?I.set(new A.constructor(A.buffer,A.byteOffset,I.length)):A.toArray(I,L)}function w(A,I,L,P){const T=A.value,O=I+"_"+L;if(P[O]===void 0)return typeof T=="number"||typeof T=="boolean"?P[O]=T:ArrayBuffer.isView(T)?P[O]=T.slice():P[O]=T.clone(),!0;{const X=P[O];if(typeof T=="number"||typeof T=="boolean"){if(X!==T)return P[O]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(X.equals(T)===!1)return X.copy(T),!0}}return!1}function M(A){const I=A.uniforms;let L=0;const P=16;for(let O=0,X=I.length;O<X;O++){const G=Array.isArray(I[O])?I[O]:[I[O]];for(let Z=0,ut=G.length;Z<ut;Z++){const dt=G[Z],J=Array.isArray(dt.value)?dt.value:[dt.value];for(let z=0,F=J.length;z<F;z++){const Y=J[z],mt=S(Y),bt=L%P,U=bt%mt.boundary,j=bt+U;L+=U,j!==0&&P-j<mt.storage&&(L+=P-j),dt.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),dt.__offset=L,L+=mt.storage}}}const T=L%P;return T>0&&(L+=P-T),A.__size=L,A.__cache={},this}function S(A){const I={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(I.boundary=4,I.storage=4):A.isVector2?(I.boundary=8,I.storage=8):A.isVector3||A.isColor?(I.boundary=16,I.storage=12):A.isVector4?(I.boundary=16,I.storage=16):A.isMatrix3?(I.boundary=48,I.storage=48):A.isMatrix4?(I.boundary=64,I.storage=64):A.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(I.boundary=16,I.storage=A.byteLength):he("WebGLRenderer: Unsupported uniform value type.",A),I}function B(A){const I=A.target;I.removeEventListener("dispose",B);const L=u.indexOf(I.__bindingPointIndex);u.splice(L,1),s.deleteBuffer(o[I.id]),delete o[I.id],delete c[I.id]}function N(){for(const A in o)s.deleteBuffer(o[A]);u=[],o={},c={}}return{bind:m,update:p,dispose:N}}const R2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ki=null;function C2(){return Ki===null&&(Ki=new IE(R2,16,16,rr,za),Ki.name="DFG_LUT",Ki.minFilter=Xn,Ki.magFilter=Xn,Ki.wrapS=Ua,Ki.wrapT=Ua,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}class D2{constructor(t={}){const{canvas:n=$b(),context:a=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:x=xi}=t;this.isWebGLRenderer=!0;let b;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=a.getContextAttributes().alpha}else b=u;const w=x,M=new Set([tm,$p,Qp]),S=new Set([xi,aa,Dl,Nl,Jp,jp]),B=new Uint32Array(4),N=new Int32Array(4),A=new V;let I=null,L=null;const P=[],T=[];let O=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ea,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const X=this;let G=!1,Z=null,ut=null,dt=null,J=null;this._outputColorSpace=Di;let z=0,F=0,Y=null,mt=-1,bt=null;const U=new hn,j=new hn;let yt=null;const Rt=new pe(0);let Ft=0,st=n.width,Mt=n.height,Et=1,It=null,ce=null;const ie=new hn(0,0,st,Mt),Ue=new hn(0,0,st,Mt);let de=!1;const St=new om;let wt=!1,At=!1;const Gt=new sn,Bt=new V,se=new hn,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function ge(){return Y===null?Et:1}let k=a;function xe(R,K){return n.getContext(R,K)}try{const R={alpha:!0,depth:o,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Zp}`),n.addEventListener("webglcontextlost",rn,!1),n.addEventListener("webglcontextrestored",ke,!1),n.addEventListener("webglcontextcreationerror",ri,!1),k===null){const K="webgl2";if(k=xe(K,R),k===null)throw xe(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(R){throw Oe("WebGLRenderer: "+R.message),R}let Te,D,E,$,rt,ht,Ct,Ut,ft,pt,Nt,Wt,Ht,Ot,ae,re,me,q,Dt,vt,Lt,Xt,Tt;function $t(){Te=new Cw(k),Te.init(),Lt=new y2(k,Te),D=new Sw(k,Te,t,Lt),E=new _2(k,Te),D.reversedDepthBuffer&&v&&E.buffers.depth.setReversed(!0),ut=k.createFramebuffer(),dt=k.createFramebuffer(),J=k.createFramebuffer(),$=new Uw(k),rt=new a2,ht=new x2(k,Te,E,rt,D,Lt,$),Ct=new Rw(X),Ut=new zT(k),Xt=new xw(k,Ut),ft=new Dw(k,Ut,$,Xt),pt=new Ow(k,ft,Ut,Xt,$),q=new Lw(k,D,ht),ae=new Mw(rt),Nt=new i2(X,Ct,Te,D,Xt,ae),Wt=new A2(X,rt),Ht=new r2,Ot=new h2(Te),me=new _w(X,Ct,E,pt,b,m),re=new v2(X,pt,D),Tt=new w2(k,$,D,E),Dt=new yw(k,Te,$),vt=new Nw(k,Te,$),$.programs=Nt.programs,X.capabilities=D,X.extensions=Te,X.properties=rt,X.renderLists=Ht,X.shadowMap=re,X.state=E,X.info=$}$t(),w!==xi&&(O=new zw(w,n.width,n.height,h,o,c));const Zt=new E2(X,k);this.xr=Zt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=Te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(R){R!==void 0&&(Et=R,this.setSize(st,Mt,!1))},this.getSize=function(R){return R.set(st,Mt)},this.setSize=function(R,K,ot=!0){if(Zt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}st=R,Mt=K,n.width=Math.floor(R*Et),n.height=Math.floor(K*Et),ot===!0&&(n.style.width=R+"px",n.style.height=K+"px"),O!==null&&O.setSize(n.width,n.height),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(st*Et,Mt*Et).floor()},this.setDrawingBufferSize=function(R,K,ot){st=R,Mt=K,Et=ot,n.width=Math.floor(R*ot),n.height=Math.floor(K*ot),this.setViewport(0,0,R,K)},this.setEffects=function(R){if(w===xi){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let K=0;K<R.length;K++)if(R[K].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(U)},this.getViewport=function(R){return R.copy(ie)},this.setViewport=function(R,K,ot,it){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,K,ot,it),E.viewport(U.copy(ie).multiplyScalar(Et).round())},this.getScissor=function(R){return R.copy(Ue)},this.setScissor=function(R,K,ot,it){R.isVector4?Ue.set(R.x,R.y,R.z,R.w):Ue.set(R,K,ot,it),E.scissor(j.copy(Ue).multiplyScalar(Et).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){E.setScissorTest(de=R)},this.setOpaqueSort=function(R){It=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,ot=!0){let it=0;if(R){let at=!1;if(Y!==null){const Vt=Y.texture.format;at=M.has(Vt)}if(at){const Vt=Y.texture.type,Yt=S.has(Vt),Pt=me.getClearColor(),jt=me.getClearAlpha(),Kt=Pt.r,oe=Pt.g,ye=Pt.b;Yt?(B[0]=Kt,B[1]=oe,B[2]=ye,B[3]=jt,k.clearBufferuiv(k.COLOR,0,B)):(N[0]=Kt,N[1]=oe,N[2]=ye,N[3]=jt,k.clearBufferiv(k.COLOR,0,N))}else it|=k.COLOR_BUFFER_BIT}K&&(it|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(it|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&k.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),Z=R},this.dispose=function(){n.removeEventListener("webglcontextlost",rn,!1),n.removeEventListener("webglcontextrestored",ke,!1),n.removeEventListener("webglcontextcreationerror",ri,!1),me.dispose(),Ht.dispose(),Ot.dispose(),rt.dispose(),Ct.dispose(),pt.dispose(),Xt.dispose(),Tt.dispose(),Nt.dispose(),Zt.dispose(),Zt.removeEventListener("sessionstart",_n),Zt.removeEventListener("sessionend",Ln),Jn.stop()};function rn(R){R.preventDefault(),x_("WebGLRenderer: Context Lost."),G=!0}function ke(){x_("WebGLRenderer: Context Restored."),G=!1;const R=$.autoReset,K=re.enabled,ot=re.autoUpdate,it=re.needsUpdate,at=re.type;$t(),$.autoReset=R,re.enabled=K,re.autoUpdate=ot,re.needsUpdate=it,re.type=at}function ri(R){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oi(R){const K=R.target;K.removeEventListener("dispose",oi),So(K)}function So(R){Mo(R),rt.remove(R)}function Mo(R){const K=rt.get(R).programs;K!==void 0&&(K.forEach(function(ot){Nt.releaseProgram(ot)}),R.isShaderMaterial&&Nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,ot,it,at,Vt){K===null&&(K=te);const Yt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Pt=Ha(R,K,ot,it,at);E.setMaterial(it,Yt);let jt=ot.index,Kt=1;if(it.wireframe===!0){if(jt=ft.getWireframeAttribute(ot),jt===void 0)return;Kt=2}const oe=ot.drawRange,ye=ot.attributes.position;let ne=oe.start*Kt,ze=(oe.start+oe.count)*Kt;Vt!==null&&(ne=Math.max(ne,Vt.start*Kt),ze=Math.min(ze,(Vt.start+Vt.count)*Kt)),jt!==null?(ne=Math.max(ne,0),ze=Math.min(ze,jt.count)):ye!=null&&(ne=Math.max(ne,0),ze=Math.min(ze,ye.count));const on=ze-ne;if(on<0||on===1/0)return;Xt.setup(at,it,Pt,ot,jt);let $e,Xe=Dt;if(jt!==null&&($e=Ut.get(jt),Xe=vt,Xe.setIndex($e)),at.isMesh)it.wireframe===!0?(E.setLineWidth(it.wireframeLinewidth*ge()),Xe.setMode(k.LINES)):Xe.setMode(k.TRIANGLES);else if(at.isLine){let We=it.linewidth;We===void 0&&(We=1),E.setLineWidth(We*ge()),at.isLineSegments?Xe.setMode(k.LINES):at.isLineLoop?Xe.setMode(k.LINE_LOOP):Xe.setMode(k.LINE_STRIP)}else at.isPoints?Xe.setMode(k.POINTS):at.isSprite&&Xe.setMode(k.TRIANGLES);if(at.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))Xe.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const We=at._multiDrawStarts,qt=at._multiDrawCounts,Fn=at._multiDrawCount,we=jt?Ut.get(jt).bytesPerElement:1,Tn=rt.get(it).currentProgram.getUniforms();for(let li=0;li<Fn;li++)Tn.setValue(k,"_gl_DrawID",li),Xe.render(We[li]/we,qt[li])}else if(at.isInstancedMesh)Xe.renderInstances(ne,on,at.count);else if(ot.isInstancedBufferGeometry){const We=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,qt=Math.min(ot.instanceCount,We);Xe.renderInstances(ne,on,qt)}else Xe.render(ne,on)};function bo(R,K,ot){R.transparent===!0&&R.side===Na&&R.forceSinglePass===!1?(R.side=ai,R.needsUpdate=!0,Fa(R,K,ot),R.side=Es,R.needsUpdate=!0,Fa(R,K,ot),R.side=Na):Fa(R,K,ot)}this.compile=function(R,K,ot=null){ot===null&&(ot=R),L=Ot.get(ot),L.init(K),T.push(L),ot.traverseVisible(function(at){at.isLight&&at.layers.test(K.layers)&&(L.pushLight(at),at.castShadow&&L.pushShadow(at))}),R!==ot&&R.traverseVisible(function(at){at.isLight&&at.layers.test(K.layers)&&(L.pushLight(at),at.castShadow&&L.pushShadow(at))}),L.setupLights();const it=new Set;return R.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const Vt=at.material;if(Vt)if(Array.isArray(Vt))for(let Yt=0;Yt<Vt.length;Yt++){const Pt=Vt[Yt];bo(Pt,ot,at),it.add(Pt)}else bo(Vt,ot,at),it.add(Vt)}),L=T.pop(),it},this.compileAsync=function(R,K,ot=null){const it=this.compile(R,K,ot);return new Promise(at=>{function Vt(){if(it.forEach(function(Yt){rt.get(Yt).currentProgram.isReady()&&it.delete(Yt)}),it.size===0){at(R);return}setTimeout(Vt,10)}Te.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let hr=null;function Vi(R){hr&&hr(R)}function _n(){Jn.stop()}function Ln(){Jn.start()}const Jn=new Iy;Jn.setAnimationLoop(Vi),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(R){hr=R,Zt.setAnimationLoop(R),R===null?Jn.stop():Jn.start()},Zt.addEventListener("sessionstart",_n),Zt.addEventListener("sessionend",Ln),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;Z!==null&&Z.renderStart(R,K);const ot=Zt.enabled===!0&&Zt.isPresenting===!0,it=O!==null&&(Y===null||ot)&&O.begin(X,Y);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Zt.enabled===!0&&Zt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Zt.cameraAutoUpdate===!0&&Zt.updateCamera(K),K=Zt.getCamera()),R.isScene===!0&&R.onBeforeRender(X,R,K,Y),L=Ot.get(R,T.length),L.init(K),L.state.textureUnits=ht.getTextureUnits(),T.push(L),Gt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),St.setFromProjectionMatrix(Gt,$i,K.reversedDepth),At=this.localClippingEnabled,wt=ae.init(this.clippingPlanes,At),I=Ht.get(R,P.length),I.init(),P.push(I),Zt.enabled===!0&&Zt.isPresenting===!0){const Yt=X.xr.getDepthSensingMesh();Yt!==null&&Cs(Yt,K,-1/0,X.sortObjects)}Cs(R,K,0,X.sortObjects),I.finish(),X.sortObjects===!0&&I.sort(It,ce,K.reversedDepth),ue=Zt.enabled===!1||Zt.isPresenting===!1||Zt.hasDepthSensing()===!1,ue&&me.addToRenderList(I,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),wt===!0&&ae.beginShadows();const at=L.state.shadowsArray;if(re.render(at,R,K),wt===!0&&ae.endShadows(),(it&&O.hasRenderPass())===!1){const Yt=I.opaque,Pt=I.transmissive;if(L.setupLights(),K.isArrayCamera){const jt=K.cameras;if(Pt.length>0)for(let Kt=0,oe=jt.length;Kt<oe;Kt++){const ye=jt[Kt];Hl(Yt,Pt,R,ye)}ue&&me.render(R);for(let Kt=0,oe=jt.length;Kt<oe;Kt++){const ye=jt[Kt];Fl(I,R,ye,ye.viewport)}}else Pt.length>0&&Hl(Yt,Pt,R,K),ue&&me.render(R),Fl(I,R,K)}Y!==null&&F===0&&(ht.updateMultisampleRenderTarget(Y),ht.updateRenderTargetMipmap(Y)),it&&O.end(X),R.isScene===!0&&R.onAfterRender(X,R,K),Xt.resetDefaultState(),mt=-1,bt=null,T.pop(),T.length>0?(L=T[T.length-1],ht.setTextureUnits(L.state.textureUnits),wt===!0&&ae.setGlobalState(X.clippingPlanes,L.state.camera)):L=null,P.pop(),P.length>0?I=P[P.length-1]:I=null,Z!==null&&Z.renderEnd()};function Cs(R,K,ot,it){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLightProbeGrid)L.pushLightProbeGrid(R);else if(R.isLight)L.pushLight(R),R.castShadow&&L.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||St.intersectsSprite(R)){it&&se.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Gt);const Yt=pt.update(R),Pt=R.material;Pt.visible&&I.push(R,Yt,Pt,ot,se.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||St.intersectsObject(R))){const Yt=pt.update(R),Pt=R.material;if(it&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),se.copy(R.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),se.copy(Yt.boundingSphere.center)),se.applyMatrix4(R.matrixWorld).applyMatrix4(Gt)),Array.isArray(Pt)){const jt=Yt.groups;for(let Kt=0,oe=jt.length;Kt<oe;Kt++){const ye=jt[Kt],ne=Pt[ye.materialIndex];ne&&ne.visible&&I.push(R,Yt,ne,ot,se.z,ye)}}else Pt.visible&&I.push(R,Yt,Pt,ot,se.z,null)}}const Vt=R.children;for(let Yt=0,Pt=Vt.length;Yt<Pt;Yt++)Cs(Vt[Yt],K,ot,it)}function Fl(R,K,ot,it){const{opaque:at,transmissive:Vt,transparent:Yt}=R;L.setupLightsView(ot),wt===!0&&ae.setGlobalState(X.clippingPlanes,ot),it&&E.viewport(U.copy(it)),at.length>0&&Ds(at,K,ot),Vt.length>0&&Ds(Vt,K,ot),Yt.length>0&&Ds(Yt,K,ot),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Hl(R,K,ot,it){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[it.id]===void 0){const ne=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[it.id]=new na(1,1,{generateMipmaps:!0,type:ne?za:xi,minFilter:ir,samples:Math.max(4,D.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}const Vt=L.state.transmissionRenderTarget[it.id],Yt=it.viewport||U;Vt.setSize(Yt.z*X.transmissionResolutionScale,Yt.w*X.transmissionResolutionScale);const Pt=X.getRenderTarget(),jt=X.getActiveCubeFace(),Kt=X.getActiveMipmapLevel();X.setRenderTarget(Vt),X.getClearColor(Rt),Ft=X.getClearAlpha(),Ft<1&&X.setClearColor(16777215,.5),X.clear(),ue&&me.render(ot);const oe=X.toneMapping;X.toneMapping=ea;const ye=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),L.setupLightsView(it),wt===!0&&ae.setGlobalState(X.clippingPlanes,it),Ds(R,ot,it),ht.updateMultisampleRenderTarget(Vt),ht.updateRenderTargetMipmap(Vt),Te.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ze=0,on=K.length;ze<on;ze++){const $e=K[ze],{object:Xe,geometry:We,material:qt,group:Fn}=$e;if(qt.side===Na&&Xe.layers.test(it.layers)){const we=qt.side;qt.side=ai,qt.needsUpdate=!0,Ba(Xe,ot,it,We,qt,Fn),qt.side=we,qt.needsUpdate=!0,ne=!0}}ne===!0&&(ht.updateMultisampleRenderTarget(Vt),ht.updateRenderTargetMipmap(Vt))}X.setRenderTarget(Pt,jt,Kt),X.setClearColor(Rt,Ft),ye!==void 0&&(it.viewport=ye),X.toneMapping=oe}function Ds(R,K,ot){const it=K.isScene===!0?K.overrideMaterial:null;for(let at=0,Vt=R.length;at<Vt;at++){const Yt=R[at],{object:Pt,geometry:jt,group:Kt}=Yt;let oe=Yt.material;oe.allowOverride===!0&&it!==null&&(oe=it),Pt.layers.test(ot.layers)&&Ba(Pt,K,ot,jt,oe,Kt)}}function Ba(R,K,ot,it,at,Vt){R.onBeforeRender(X,K,ot,it,at,Vt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),at.onBeforeRender(X,K,ot,it,R,Vt),at.transparent===!0&&at.side===Na&&at.forceSinglePass===!1?(at.side=ai,at.needsUpdate=!0,X.renderBufferDirect(ot,K,it,at,R,Vt),at.side=Es,at.needsUpdate=!0,X.renderBufferDirect(ot,K,it,at,R,Vt),at.side=Na):X.renderBufferDirect(ot,K,it,at,R,Vt),R.onAfterRender(X,K,ot,it,at,Vt)}function Fa(R,K,ot){K.isScene!==!0&&(K=te);const it=rt.get(R),at=L.state.lights,Vt=L.state.shadowsArray,Yt=at.state.version,Pt=Nt.getParameters(R,at.state,Vt,K,ot,L.state.lightProbeGridArray),jt=Nt.getProgramCacheKey(Pt);let Kt=it.programs;it.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?K.environment:null,it.fog=K.fog;const oe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;it.envMap=Ct.get(R.envMap||it.environment,oe),it.envMapRotation=it.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,Kt===void 0&&(R.addEventListener("dispose",oi),Kt=new Map,it.programs=Kt);let ye=Kt.get(jt);if(ye!==void 0){if(it.currentProgram===ye&&it.lightsStateVersion===Yt)return la(R,Pt),ye}else Pt.uniforms=Nt.getUniforms(R),Z!==null&&R.isNodeMaterial&&Z.build(R,ot,Pt),R.onBeforeCompile(Pt,X),ye=Nt.acquireProgram(Pt,jt),Kt.set(jt,ye),it.uniforms=Pt.uniforms;const ne=it.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ne.clippingPlanes=ae.uniform),la(R,Pt),it.needsLights=Gl(R),it.lightsStateVersion=Yt,it.needsLights&&(ne.ambientLightColor.value=at.state.ambient,ne.lightProbe.value=at.state.probe,ne.directionalLights.value=at.state.directional,ne.directionalLightShadows.value=at.state.directionalShadow,ne.spotLights.value=at.state.spot,ne.spotLightShadows.value=at.state.spotShadow,ne.rectAreaLights.value=at.state.rectArea,ne.ltc_1.value=at.state.rectAreaLTC1,ne.ltc_2.value=at.state.rectAreaLTC2,ne.pointLights.value=at.state.point,ne.pointLightShadows.value=at.state.pointShadow,ne.hemisphereLights.value=at.state.hemi,ne.directionalShadowMatrix.value=at.state.directionalShadowMatrix,ne.spotLightMatrix.value=at.state.spotLightMatrix,ne.spotLightMap.value=at.state.spotLightMap,ne.pointShadowMatrix.value=at.state.pointShadowMatrix),it.lightProbeGrid=L.state.lightProbeGridArray.length>0,it.currentProgram=ye,it.uniformsList=null,ye}function oa(R){if(R.uniformsList===null){const K=R.currentProgram.getUniforms();R.uniformsList=Du.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function la(R,K){const ot=rt.get(R);ot.outputColorSpace=K.outputColorSpace,ot.batching=K.batching,ot.batchingColor=K.batchingColor,ot.instancing=K.instancing,ot.instancingColor=K.instancingColor,ot.instancingMorph=K.instancingMorph,ot.skinning=K.skinning,ot.morphTargets=K.morphTargets,ot.morphNormals=K.morphNormals,ot.morphColors=K.morphColors,ot.morphTargetsCount=K.morphTargetsCount,ot.numClippingPlanes=K.numClippingPlanes,ot.numIntersection=K.numClipIntersection,ot.vertexAlphas=K.vertexAlphas,ot.vertexTangents=K.vertexTangents,ot.toneMapping=K.toneMapping}function Ns(R,K){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;A.setFromMatrixPosition(K.matrixWorld);for(let ot=0,it=R.length;ot<it;ot++){const at=R[ot];if(at.texture!==null&&at.boundingBox.containsPoint(A))return at}return null}function Ha(R,K,ot,it,at){K.isScene!==!0&&(K=te),ht.resetTextureUnits();const Vt=K.fog,Yt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?K.environment:null,Pt=Y===null?X.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Pe.workingColorSpace,jt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,Kt=Ct.get(it.envMap||Yt,jt),oe=it.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ye=!!ot.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),ne=!!ot.morphAttributes.position,ze=!!ot.morphAttributes.normal,on=!!ot.morphAttributes.color;let $e=ea;it.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&($e=X.toneMapping);const Xe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,We=Xe!==void 0?Xe.length:0,qt=rt.get(it),Fn=L.state.lights;if(wt===!0&&(At===!0||R!==bt)){const He=R===bt&&it.id===mt;ae.setState(it,R,He)}let we=!1;it.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Fn.state.version||qt.outputColorSpace!==Pt||at.isBatchedMesh&&qt.batching===!1||!at.isBatchedMesh&&qt.batching===!0||at.isBatchedMesh&&qt.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&qt.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&qt.instancing===!1||!at.isInstancedMesh&&qt.instancing===!0||at.isSkinnedMesh&&qt.skinning===!1||!at.isSkinnedMesh&&qt.skinning===!0||at.isInstancedMesh&&qt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&qt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&qt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&qt.instancingMorph===!1&&at.morphTexture!==null||qt.envMap!==Kt||it.fog===!0&&qt.fog!==Vt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==ae.numPlanes||qt.numIntersection!==ae.numIntersection)||qt.vertexAlphas!==oe||qt.vertexTangents!==ye||qt.morphTargets!==ne||qt.morphNormals!==ze||qt.morphColors!==on||qt.toneMapping!==$e||qt.morphTargetsCount!==We||!!qt.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&(we=!0):(we=!0,qt.__version=it.version);let Tn=qt.currentProgram;we===!0&&(Tn=Fa(it,K,at),Z&&it.isNodeMaterial&&Z.onUpdateProgram(it,Tn,qt));let li=!1,Ui=!1,ci=!1;const qe=Tn.getUniforms(),ln=qt.uniforms;if(E.useProgram(Tn.program)&&(li=!0,Ui=!0,ci=!0),it.id!==mt&&(mt=it.id,Ui=!0),qt.needsLights){const He=Ns(L.state.lightProbeGridArray,at);qt.lightProbeGrid!==He&&(qt.lightProbeGrid=He,Ui=!0)}if(li||bt!==R){E.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),qe.setValue(k,"projectionMatrix",R.projectionMatrix),qe.setValue(k,"viewMatrix",R.matrixWorldInverse);const ki=qe.map.cameraPosition;ki!==void 0&&ki.setValue(k,Bt.setFromMatrixPosition(R.matrixWorld)),D.logarithmicDepthBuffer&&qe.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&qe.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),bt!==R&&(bt=R,Ui=!0,ci=!0)}if(qt.needsLights&&(Fn.state.directionalShadowMap.length>0&&qe.setValue(k,"directionalShadowMap",Fn.state.directionalShadowMap,ht),Fn.state.spotShadowMap.length>0&&qe.setValue(k,"spotShadowMap",Fn.state.spotShadowMap,ht),Fn.state.pointShadowMap.length>0&&qe.setValue(k,"pointShadowMap",Fn.state.pointShadowMap,ht)),at.isSkinnedMesh){qe.setOptional(k,at,"bindMatrix"),qe.setOptional(k,at,"bindMatrixInverse");const He=at.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),qe.setValue(k,"boneTexture",He.boneTexture,ht))}at.isBatchedMesh&&(qe.setOptional(k,at,"batchingTexture"),qe.setValue(k,"batchingTexture",at._matricesTexture,ht),qe.setOptional(k,at,"batchingIdTexture"),qe.setValue(k,"batchingIdTexture",at._indirectTexture,ht),qe.setOptional(k,at,"batchingColorTexture"),at._colorsTexture!==null&&qe.setValue(k,"batchingColorTexture",at._colorsTexture,ht));const Li=ot.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&q.update(at,ot,Tn),(Ui||qt.receiveShadow!==at.receiveShadow)&&(qt.receiveShadow=at.receiveShadow,qe.setValue(k,"receiveShadow",at.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&K.environment!==null&&(ln.envMapIntensity.value=K.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=C2()),Ui){if(qe.setValue(k,"toneMappingExposure",X.toneMappingExposure),qt.needsLights&&xn(ln,ci),Vt&&it.fog===!0&&Wt.refreshFogUniforms(ln,Vt),Wt.refreshMaterialUniforms(ln,it,Et,Mt,L.state.transmissionRenderTarget[R.id]),qt.needsLights&&qt.lightProbeGrid){const He=qt.lightProbeGrid;ln.probesSH.value=He.texture,ln.probesMin.value.copy(He.boundingBox.min),ln.probesMax.value.copy(He.boundingBox.max),ln.probesResolution.value.copy(He.resolution)}Du.upload(k,oa(qt),ln,ht)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Du.upload(k,oa(qt),ln,ht),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&qe.setValue(k,"center",at.center),qe.setValue(k,"modelViewMatrix",at.modelViewMatrix),qe.setValue(k,"normalMatrix",at.normalMatrix),qe.setValue(k,"modelMatrix",at.matrixWorld),it.uniformsGroups!==void 0){const He=it.uniformsGroups;for(let ki=0,Ga=He.length;ki<Ga;ki++){const Us=He[ki];Tt.update(Us,Tn),Tt.bind(Us,Tn)}}return Tn}function xn(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function Gl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(R,K,ot){const it=rt.get(R);it.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),rt.get(R.texture).__webglTexture=K,rt.get(R.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ot,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){const ot=rt.get(R);ot.__webglFramebuffer=K,ot.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,ot=0){Y=R,z=K,F=ot;let it=null,at=!1,Vt=!1;if(R){const Pt=rt.get(R);if(Pt.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(k.FRAMEBUFFER,Pt.__webglFramebuffer),U.copy(R.viewport),j.copy(R.scissor),yt=R.scissorTest,E.viewport(U),E.scissor(j),E.setScissorTest(yt),mt=-1;return}else if(Pt.__webglFramebuffer===void 0)ht.setupRenderTarget(R);else if(Pt.__hasExternalTextures)ht.rebindTextures(R,rt.get(R.texture).__webglTexture,rt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const oe=R.depthTexture;if(Pt.__boundDepthTexture!==oe){if(oe!==null&&rt.has(oe)&&(R.width!==oe.image.width||R.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(R)}}const jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Vt=!0);const Kt=rt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Kt[K])?it=Kt[K][ot]:it=Kt[K],at=!0):R.samples>0&&ht.useMultisampledRTT(R)===!1?it=rt.get(R).__webglMultisampledFramebuffer:Array.isArray(Kt)?it=Kt[ot]:it=Kt,U.copy(R.viewport),j.copy(R.scissor),yt=R.scissorTest}else U.copy(ie).multiplyScalar(Et).floor(),j.copy(Ue).multiplyScalar(Et).floor(),yt=de;if(ot!==0&&(it=ut),E.bindFramebuffer(k.FRAMEBUFFER,it)&&E.drawBuffers(R,it),E.viewport(U),E.scissor(j),E.setScissorTest(yt),at){const Pt=rt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt.__webglTexture,ot)}else if(Vt){const Pt=K;for(let jt=0;jt<R.textures.length;jt++){const Kt=rt.get(R.textures[jt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+jt,Kt.__webglTexture,ot,Pt)}}else if(R!==null&&ot!==0){const Pt=rt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pt.__webglTexture,ot)}mt=-1},this.readRenderTargetPixels=function(R,K,ot,it,at,Vt,Yt,Pt=0){if(!(R&&R.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Yt!==void 0&&(jt=jt[Yt]),jt){E.bindFramebuffer(k.FRAMEBUFFER,jt);try{const Kt=R.textures[Pt],oe=Kt.format,ye=Kt.type;if(R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pt),!D.textureFormatReadable(oe)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!D.textureTypeReadable(ye)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-it&&ot>=0&&ot<=R.height-at&&k.readPixels(K,ot,it,at,Lt.convert(oe),Lt.convert(ye),Vt)}finally{const Kt=Y!==null?rt.get(Y).__webglFramebuffer:null;E.bindFramebuffer(k.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(R,K,ot,it,at,Vt,Yt,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Yt!==void 0&&(jt=jt[Yt]),jt)if(K>=0&&K<=R.width-it&&ot>=0&&ot<=R.height-at){E.bindFramebuffer(k.FRAMEBUFFER,jt);const Kt=R.textures[Pt],oe=Kt.format,ye=Kt.type;if(R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pt),!D.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ne),k.bufferData(k.PIXEL_PACK_BUFFER,Vt.byteLength,k.STREAM_READ),k.readPixels(K,ot,it,at,Lt.convert(oe),Lt.convert(ye),0);const ze=Y!==null?rt.get(Y).__webglFramebuffer:null;E.bindFramebuffer(k.FRAMEBUFFER,ze);const on=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await tE(k,on,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ne),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Vt),k.deleteBuffer(ne),k.deleteSync(on),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,ot=0){const it=Math.pow(2,-ot),at=Math.floor(R.image.width*it),Vt=Math.floor(R.image.height*it),Yt=K!==null?K.x:0,Pt=K!==null?K.y:0;ht.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,ot,0,0,Yt,Pt,at,Vt),E.unbindTexture()},this.copyTextureToTexture=function(R,K,ot=null,it=null,at=0,Vt=0){let Yt,Pt,jt,Kt,oe,ye,ne,ze,on;const $e=R.isCompressedTexture?R.mipmaps[Vt]:R.image;if(ot!==null)Yt=ot.max.x-ot.min.x,Pt=ot.max.y-ot.min.y,jt=ot.isBox3?ot.max.z-ot.min.z:1,Kt=ot.min.x,oe=ot.min.y,ye=ot.isBox3?ot.min.z:0;else{const ln=Math.pow(2,-at);Yt=Math.floor($e.width*ln),Pt=Math.floor($e.height*ln),R.isDataArrayTexture?jt=$e.depth:R.isData3DTexture?jt=Math.floor($e.depth*ln):jt=1,Kt=0,oe=0,ye=0}it!==null?(ne=it.x,ze=it.y,on=it.z):(ne=0,ze=0,on=0);const Xe=Lt.convert(K.format),We=Lt.convert(K.type);let qt;K.isData3DTexture?(ht.setTexture3D(K,0),qt=k.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ht.setTexture2DArray(K,0),qt=k.TEXTURE_2D_ARRAY):(ht.setTexture2D(K,0),qt=k.TEXTURE_2D),E.activeTexture(k.TEXTURE0),E.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,K.flipY),E.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),E.pixelStorei(k.UNPACK_ALIGNMENT,K.unpackAlignment);const Fn=E.getParameter(k.UNPACK_ROW_LENGTH),we=E.getParameter(k.UNPACK_IMAGE_HEIGHT),Tn=E.getParameter(k.UNPACK_SKIP_PIXELS),li=E.getParameter(k.UNPACK_SKIP_ROWS),Ui=E.getParameter(k.UNPACK_SKIP_IMAGES);E.pixelStorei(k.UNPACK_ROW_LENGTH,$e.width),E.pixelStorei(k.UNPACK_IMAGE_HEIGHT,$e.height),E.pixelStorei(k.UNPACK_SKIP_PIXELS,Kt),E.pixelStorei(k.UNPACK_SKIP_ROWS,oe),E.pixelStorei(k.UNPACK_SKIP_IMAGES,ye);const ci=R.isDataArrayTexture||R.isData3DTexture,qe=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){const ln=rt.get(R),Li=rt.get(K),He=rt.get(ln.__renderTarget),ki=rt.get(Li.__renderTarget);E.bindFramebuffer(k.READ_FRAMEBUFFER,He.__webglFramebuffer),E.bindFramebuffer(k.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Ga=0;Ga<jt;Ga++)ci&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rt.get(R).__webglTexture,at,ye+Ga),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rt.get(K).__webglTexture,Vt,on+Ga)),k.blitFramebuffer(Kt,oe,Yt,Pt,ne,ze,Yt,Pt,k.DEPTH_BUFFER_BIT,k.NEAREST);E.bindFramebuffer(k.READ_FRAMEBUFFER,null),E.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(at!==0||R.isRenderTargetTexture||rt.has(R)){const ln=rt.get(R),Li=rt.get(K);E.bindFramebuffer(k.READ_FRAMEBUFFER,dt),E.bindFramebuffer(k.DRAW_FRAMEBUFFER,J);for(let He=0;He<jt;He++)ci?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ln.__webglTexture,at,ye+He):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ln.__webglTexture,at),qe?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Li.__webglTexture,Vt,on+He):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Li.__webglTexture,Vt),at!==0?k.blitFramebuffer(Kt,oe,Yt,Pt,ne,ze,Yt,Pt,k.COLOR_BUFFER_BIT,k.NEAREST):qe?k.copyTexSubImage3D(qt,Vt,ne,ze,on+He,Kt,oe,Yt,Pt):k.copyTexSubImage2D(qt,Vt,ne,ze,Kt,oe,Yt,Pt);E.bindFramebuffer(k.READ_FRAMEBUFFER,null),E.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else qe?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(qt,Vt,ne,ze,on,Yt,Pt,jt,Xe,We,$e.data):K.isCompressedArrayTexture?k.compressedTexSubImage3D(qt,Vt,ne,ze,on,Yt,Pt,jt,Xe,$e.data):k.texSubImage3D(qt,Vt,ne,ze,on,Yt,Pt,jt,Xe,We,$e):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Vt,ne,ze,Yt,Pt,Xe,We,$e.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Vt,ne,ze,$e.width,$e.height,Xe,$e.data):k.texSubImage2D(k.TEXTURE_2D,Vt,ne,ze,Yt,Pt,Xe,We,$e);E.pixelStorei(k.UNPACK_ROW_LENGTH,Fn),E.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we),E.pixelStorei(k.UNPACK_SKIP_PIXELS,Tn),E.pixelStorei(k.UNPACK_SKIP_ROWS,li),E.pixelStorei(k.UNPACK_SKIP_IMAGES,Ui),Vt===0&&K.generateMipmaps&&k.generateMipmap(qt),E.unbindTexture()},this.initRenderTarget=function(R){rt.get(R).__webglFramebuffer===void 0&&ht.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ht.setTextureCube(R,0):R.isData3DTexture?ht.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ht.setTexture2DArray(R,0):ht.setTexture2D(R,0),E.unbindTexture()},this.resetState=function(){z=0,F=0,Y=null,E.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),n.unpackColorSpace=Pe._getUnpackColorSpace()}}const yo={x:0,y:1,z:0};function Wy(s,t){return{x:s.x-t.x,z:s.z-t.z}}function N2(s){return Math.hypot(s.x,s.z)}function bs(s,t){return Math.hypot(s.x-t.x,s.z-t.z)}function U2(s,t){return{x:s.x*t,z:s.z*t}}function L2(s){const t=N2(s);return t<1e-9?{x:1,z:0}:{x:s.x/t,z:s.z/t}}function qy(s,t){return Math.atan2(-(t.z-s.z),t.x-s.x)}function O2(s,t,n){return{x:s.x+Math.cos(t)*n,z:s.z-Math.sin(t)*n}}function P2(s,t){return s.x*t.x+s.y*t.y+s.z*t.z}function z2(s,t,n=.2){return Math.abs(P2(s,t))<Math.sin(n)}const Il=Math.PI*2;function Ve(s,t=Rs){return t*s/2}function La(s,t=Rs){return Ve(s,t)+t}function Yy(s,t=Rs){return Math.max(Ve(s,t)-1.25*t,t*.6)}function Ku(s,t,n=Rs){return Ve(s,n)+Ve(t,n)}function I2(s){const t=s%Il;return t<0?t+Il:t}function Ex(s,t){let n=I2(t-s);return n>Math.PI&&(n-=Il),n}function B2(s,t,n,a,o){const c=qy(a,o);return c+Math.PI+(Math.PI-s*(t-c))/n}function F2(s,t,n,a,o=24){const c=bs(s,n);if(c<t+a)return null;const u=qy(s,n),h=Math.acos(H2((t-a)/c,-1,1)),m=[];Tx(m,s,t,u-h,u+h-Il,o),Tx(m,n,a,u+h,u-h,o);const p=2*Math.sqrt(Math.max(c*c-(t-a)**2,0)),g=t*(Il-2*h),_=a*(2*h);return{points:m,length:p+g+_,restLength:Math.PI*(t+a)}}function Tx(s,t,n,a,o,c){for(let u=0;u<=c;u++){const h=a+(o-a)*u/c;s.push(O2(t,h,n))}}function H2(s,t,n){return Math.min(n,Math.max(t,s))}const G2={mouse:5,touch:10},V2=250,k2=Ts.degToRad(7),Ax=16;class X2{constructor(t){this.workshop=t,this.canvas=t.scene.renderer.domElement,this.canvas.addEventListener("pointerdown",this.onDown),this.canvas.addEventListener("pointermove",this.onMove),this.canvas.addEventListener("pointerup",this.onUp),this.canvas.addEventListener("pointercancel",this.onUp),this.canvas.addEventListener("wheel",this.onWheel,{passive:!1}),this.canvas.addEventListener("contextmenu",wx)}workshop;canvas;pointers=new Map;gesture={type:"none"};dispose(){this.canvas.removeEventListener("pointerdown",this.onDown),this.canvas.removeEventListener("pointermove",this.onMove),this.canvas.removeEventListener("pointerup",this.onUp),this.canvas.removeEventListener("pointercancel",this.onUp),this.canvas.removeEventListener("wheel",this.onWheel),this.canvas.removeEventListener("contextmenu",wx)}get rig(){return this.workshop.scene.rig}onDown=t=>{const n=this.locate(t);this.pointers.set(t.pointerId,n);try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.rig.stop(),this.pointers.size===2){this.beginPinch();return}if(this.pointers.size>2)return;if(t.pointerType==="mouse"&&(t.button!==0||t.shiftKey)){this.gesture={type:"pan",pointerId:t.pointerId,last:n};return}const a=t.pointerType==="mouse"?"mouse":"touch";this.gesture={type:"pending",pointerId:t.pointerId,start:n,hit:this.pick(n,a==="touch"),threshold:G2[a]}};onMove=t=>{if(!this.pointers.has(t.pointerId))return;const n=this.locate(t);if(this.pointers.set(t.pointerId,n),this.gesture.type==="pinch"){this.movePinch(this.gesture);return}if(!(this.gesture.type==="none"||t.pointerId!==this.gesture.pointerId)){if(this.gesture.type==="pending"){const{start:a,threshold:o}=this.gesture;if(Math.hypot(n.x-a.x,n.y-a.y)<o)return;this.beginDrag(this.gesture,t.timeStamp)}switch(this.gesture.type){case"orbit":{const a=this.gesture,o=n.x-a.last.x,c=n.y-a.last.y,u=Math.max((t.timeStamp-a.time)/1e3,.001);a.velocity={x:a.velocity.x*.6+o/u*.4,y:a.velocity.y*.6+c/u*.4},a.last=n,a.time=t.timeStamp,this.moveCamera(()=>this.rig.orbit(o,c));break}case"pan":{const a=this.gesture.last;this.gesture.last=n,this.moveCamera(()=>this.rig.pan(a,n));break}case"part":{const a=this.dragTarget(this.gesture,n);a&&this.workshop.dragTo(this.gesture.partId,a);break}case"crank":{const a=this.gesture,o=this.angleAround(a.center,a.planeY,n);if(o===null)break;a.angle+=Ex(a.lastPointerAngle,o),a.lastPointerAngle=o,this.workshop.setDriverAngle(a.angle);break}}}};onUp=t=>{const n=this.pointers.get(t.pointerId);if(!n)return;this.pointers.delete(t.pointerId);const a=this.gesture;if(a.type!=="none"){if(a.type==="pinch"){a.ids.includes(t.pointerId)&&(this.gesture={type:"none"});return}if(a.pointerId===t.pointerId)switch(this.gesture={type:"none"},a.type){case"pending":t.type==="pointerup"&&this.tap(a.hit);break;case"orbit":t.timeStamp-a.time<60&&this.rig.fling(a.velocity.x,a.velocity.y);break;case"part":{const o=t.type==="pointerup"?this.locate(t):n,c=this.dragTarget(a,o)??a.origin.position;this.workshop.dropAt(a.partId,c,a.origin);break}}}};onWheel=t=>{t.preventDefault(),this.rig.stop();const n=t.deltaMode===WheelEvent.DOM_DELTA_LINE?16:1,a=Ts.clamp(t.deltaY*n,-120,120),o=Math.exp(-a*(t.ctrlKey?.01:.0015)),c=this.locate(t);this.moveCamera(()=>this.rig.transformAt(c,c,o,0))};moveCamera(t){this.workshop.scene.releaseFraming(),t()}beginPinch(){const t=this.gesture;if(t.type==="part"||t.type==="crank"){if(performance.now()-t.startedAt>V2)return;t.type==="part"&&this.workshop.cancelDrag(t.partId,t.origin)}const[[n,a],[o,c]]=[...this.pointers.entries()];this.gesture={type:"pinch",ids:[n,o],a,b:c,heldTwist:0}}movePinch(t){const n=this.pointers.get(t.ids[0]),a=this.pointers.get(t.ids[1]);if(!n||!a)return;const o=Math.max(Math.hypot(t.b.x-t.a.x,t.b.y-t.a.y),1),c=Math.max(Math.hypot(a.x-n.x,a.y-n.y),1);let u=Ex(Math.atan2(t.b.y-t.a.y,t.b.x-t.a.x),Math.atan2(a.y-n.y,a.x-n.x));t.heldTwist!==null&&(t.heldTwist+=u,u=0,Math.abs(t.heldTwist)>k2&&(t.heldTwist=null));const h={x:(t.a.x+t.b.x)/2,y:(t.a.y+t.b.y)/2},m={x:(n.x+a.x)/2,y:(n.y+a.y)/2};t.a=n,t.b=a,this.moveCamera(()=>this.rig.transformAt(h,m,c/o,u))}beginDrag(t,n){const{pointerId:a,start:o,hit:c}=t;if(this.gesture={type:"orbit",pointerId:a,last:o,velocity:{x:0,y:0},time:n},!c||this.workshop.getState().tool!=="move")return;const u=this.workshop.assembly.parts.get(c.partId);if(!u)return;if(c.role==="crankHandle"){const g=this.workshop.views.crankHandle(u.id)?.position.y??0,_=this.angleAround(u.position,g,o);if(_===null)return;this.workshop.setPlaying(!1),this.gesture={type:"crank",pointerId:a,startedAt:performance.now(),center:{...u.position},planeY:g,lastPointerAngle:_,angle:this.workshop.assembly.driverAngle};return}if(u.locked||u.kind==="belt"||u.kind==="crank")return;const h=u.wheels[0]?.height??0,m=this.rig.pointAtHeight(o,h);m&&(this.gesture={type:"part",pointerId:a,partId:u.id,startedAt:performance.now(),grabOffset:{x:u.position.x-m.x,z:u.position.z-m.z},origin:{position:{...u.position},level:this.workshop.levelOf(u)},planeY:h},this.workshop.beginDrag(u.id))}tap(t){const{tool:n}=this.workshop.getState();if(!t){this.workshop.select(null);return}switch(n){case"delete":this.workshop.delete(t.partId);return;case"crank":this.workshop.mountCrank(t.partId)&&this.workshop.setTool("move");return;case"belt":this.workshop.tapForBelt(t.partId);return;case"move":{const a=this.workshop.assembly.parts.get(t.partId);this.workshop.select(a?.kind==="crank"?a.mountedOn??null:t.partId)}}}dragTarget(t,n){const a=this.rig.pointAtHeight(n,t.planeY);return a&&{x:a.x+t.grabOffset.x,z:a.z+t.grabOffset.z}}angleAround(t,n,a){const o=this.rig.pointAtHeight(a,n);return o&&Math.atan2(-(o.z-t.z),o.x-t.x)}locate(t){const n=this.canvas.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}}pick(t,n){if(this.workshop.getState().tool==="move"){const o=this.pickCrankHandle(t,n);if(o)return o}const a=this.workshop.views.pick(this.rig.rayAt(t));if(a||!n)return a;for(let o=0;o<8;o++){const c=o/8*Math.PI*2,u={x:t.x+Math.cos(c)*Ax,y:t.y+Math.sin(c)*Ax},h=this.workshop.views.pick(this.rig.rayAt(u));if(h)return h}return null}pickCrankHandle(t,n){const a=this.workshop.crank(),o=a&&this.workshop.views.crankHandle(a.id);if(!a||!o)return null;const c=this.rig.toScreen(o.position),u=this.rig.toScreen(new V(a.position.x,o.position.y,a.position.z)),h=Math.hypot(c.x-u.x,c.y-u.y),m=Math.min(n?32:16,Math.max(h*.6,12));return Math.hypot(t.x-c.x,t.y-c.y)>m?null:{partId:a.id,role:"crankHandle"}}}function wx(s){s.preventDefault()}function yl(s,t){try{const n=localStorage.getItem(s);return n===null?t:JSON.parse(n)}catch{return t}}function $s(s,t){try{return localStorage.setItem(s,JSON.stringify(t)),!0}catch{return!1}}const W2={soundOn:!0},Nn={isUnlocked(){return yl(Ri.unlocked,!1)===!0},setUnlocked(s){$s(Ri.unlocked,s)},listBuilds(){const s=yl(Ri.builds,[]);return Array.isArray(s)?s.filter(t=>t&&typeof t=="object"&&t.v<=Xd):[]},saveBuild(s){const t=Nn.listBuilds().filter(n=>n.name!==s.name);return t.unshift(s),$s(Ri.builds,t)},draft(){const s=yl(Ri.draft,null);return s&&Array.isArray(s.parts)&&s.v<=Xd?s:null},saveDraft(s){$s(Ri.draft,s)},deleteBuild(s){$s(Ri.builds,Nn.listBuilds().filter(t=>t.name!==s))},completedLessons(){const s=yl(Ri.lessonProgress,[]);return Array.isArray(s)?s.filter(t=>typeof t=="string"):[]},markLessonComplete(s){const t=new Set(Nn.completedLessons());t.add(s),$s(Ri.lessonProgress,[...t])},resetLessonProgress(){$s(Ri.lessonProgress,[])},settings(){return{...W2,...yl(Ri.settings,{})}},saveSettings(s){$s(Ri.settings,s)}};class q2{constructor(t){this.workshop=t}workshop;active=!1;enter(){if(this.active)return;const t=Nn.draft();t?this.workshop.load(t):this.workshop.clear(),this.workshop.scene.frameOn("maquina"),this.active=!0}leave(){this.active=!1}autosave(){this.active&&Nn.saveDraft(this.workshop.serialize(""))}list(){return Nn.listBuilds()}save(t){const n=t.trim();if(!n)return!1;const a=Nn.saveBuild(this.workshop.serialize(n));return this.workshop.toast(a?`"${n}" salva!`:"Não deu para salvar."),a}open(t){const n=this.list().find(a=>a.name===t);return n?(this.workshop.load(n),this.workshop.toast(`"${t}" carregada.`),!0):!1}remove(t){Nn.deleteBuild(t)}suggestName(){const t=new Set(this.list().map(n=>n.name));for(let n=1;n<100;n++){const a=`Máquina ${n}`;if(!t.has(a))return a}return`Máquina ${Date.now()}`}}const Y2=1e-9;function Zy(s){const t=new Map,n=(a,o)=>{const c=t.get(a);c?c.push(o):t.set(a,[o])};for(const a of s)a.f===0||!Number.isFinite(a.f)||(n(a.a,{to:a.b,f:a.f,kind:a.kind}),n(a.b,{to:a.a,f:1/a.f,kind:a.kind}));return t}function Z2(s){const{bodies:t,connections:n,driverBodyId:a,driverAngle:o,driverOmega:c}=s;for(const v of t.values())v.omega=0,v.ratio=0,v.phase=v.angle,v.driven=!1;if(!a||!t.has(a))return{jammed:!1,jammedBodies:[],drivenBodies:[]};const u=Zy(n.values()),h=new Map([[a,1]]),m=[a],p=[a];let g=!1;for(;p.length>0;){const v=p.shift(),x=h.get(v);for(const b of u.get(v)??[]){const w=x*b.f,M=h.get(b.to);if(M===void 0){h.set(b.to,w),m.push(b.to),p.push(b.to);continue}const S=Y2*Math.max(1,Math.abs(M),Math.abs(w));Math.abs(M-w)>S&&(g=!0)}}const _=m.filter(v=>t.has(v));if(g){for(const v of _){const x=t.get(v);x.omega=0,x.ratio=0,x.phase=x.angle,x.driven=!0}return{jammed:!0,jammedBodies:_,drivenBodies:_}}for(const v of _){const x=t.get(v),b=h.get(v);x.ratio=b,x.omega=b*c,x.phase=x.angle-b*o,x.driven=!0}return{jammed:!1,jammedBodies:[],drivenBodies:_}}function Vd(s,t){s.driverAngle=t;for(const n of s.bodies.values())n.driven&&(n.angle=n.phase+n.ratio*t)}function K2(s,t,n,a){if(t===n)return!0;const o=new Set(a),c=Zy(s.connections.values()),u=new Set([t]),h=[t];for(;h.length>0;){const m=h.shift();for(const p of c.get(m)??[])if(!(!o.has(p.kind)||u.has(p.to))){if(p.to===n)return!0;u.add(p.to),h.push(p.to)}}return!1}function J2(){return{bodies:new Map,connections:new Map,parts:new Map,driverBodyId:null,driverAngle:0,driverOmega:0}}function mo(s,t,n=0){return{id:s,axis:t,angle:n,omega:0,ratio:0,phase:n,driven:!1}}const lr=fn+1.1;function Bl(s){return fn/2+s*lr}let Ky=1;function si(s){return`${s}${Ky++}`}function j2(){Ky=1}function Q2(s,t,n,a=0,o){const c=mo(si("b"),yo);s.bodies.set(c.id,c);const u={id:si("p"),kind:"spur",position:t,bodies:[c.id],wheels:[go(c.id,"gear",n,a)],color:o??sC(s)};return s.parts.set(u.id,u),u}function $2(s,t,n,a,o=0){const c=mo(si("b"),yo);s.bodies.set(c.id,c);const u={id:si("p"),kind:"compound",position:t,bodies:[c.id],wheels:[go(c.id,"gear",n,o),go(c.id,"gear",a,o+1)],color:en.compound};return s.parts.set(u.id,u),u}function tC(s,t,n,a,o=0){const c=mo(si("b"),yo),u={x:Math.cos(o),y:0,z:-Math.sin(o)},h=mo(si("b"),u);s.bodies.set(c.id,c),s.bodies.set(h.id,h),pm(s,c.id,h.id,"bevel",n/a);const m={id:si("p"),kind:"bevel",position:t,bodies:[c.id,h.id],wheels:[go(c.id,"gear",n,0),go(h.id,"bevelOut",a,0)],color:en.bevel,outAxisAngle:o};return s.parts.set(m.id,m),m}function eC(s,t,n,a=0){const o=mo(si("b"),yo);s.bodies.set(o.id,o);const c={id:si("p"),kind:"pulley",position:t,bodies:[o.id],wheels:[{bodyId:o.id,kind:"pulley",teeth:0,radius:n,height:Bl(a)}],color:en.pulley};return s.parts.set(c.id,c),c}function nC(s,t,n,a,o=0){const c=mo(si("b"),yo);s.bodies.set(c.id,c);const u={id:si("p"),kind:"gearPulley",position:t,bodies:[c.id],wheels:[go(c.id,"gear",n,o),{bodyId:c.id,kind:"pulley",teeth:0,radius:a,height:Bl(o+1)}],color:en.pulley};return s.parts.set(u.id,u),u}function Rx(s){return s.wheels.find(t=>t.kind==="pulley")}function Hp(s,t,n){const a=s.parts.get(t),o=s.parts.get(n);if(!a||!o||a.id===o.id)return null;const c=Rx(a),u=Rx(o);if(!c||!u||Jy(s,t,n))return null;pm(s,c.bodyId,u.bodyId,"belt",c.radius/u.radius);const h={id:si("p"),kind:"belt",position:{x:(a.position.x+o.position.x)/2,z:(a.position.z+o.position.z)/2},bodies:[],wheels:[],color:en.belt,ends:[t,n]};return s.parts.set(h.id,h),h}function Jy(s,t,n){for(const a of s.parts.values()){if(a.kind!=="belt"||!a.ends)continue;const[o,c]=a.ends;if(o===t&&c===n||o===n&&c===t)return a}}function Gp(s,t){const n=s.parts.get(t);if(!n||n.kind==="belt"||n.kind==="crank")return null;const a=n.bodies[0],o=s.bodies.get(a);if(!o)return null;jy(s);const c={id:si("p"),kind:"crank",position:n.position,bodies:[],wheels:[],color:en.crank,mountedOn:t};return s.parts.set(c.id,c),s.driverBodyId=a,s.driverAngle=o.angle,c}function Gu(s){for(const t of s.parts.values())if(t.kind==="crank")return t}function jy(s){const t=Gu(s);t&&s.parts.delete(t.id),s.driverBodyId=null}function Nu(s,t){const n=s.parts.get(t);if(n){for(const a of[...s.parts.values()])(a.kind==="belt"&&a.ends?.includes(t)||a.kind==="crank"&&a.mountedOn===t)&&Nu(s,a.id);for(const a of n.bodies){s.bodies.delete(a);for(const[o,c]of s.connections)(c.a===a||c.b===a)&&s.connections.delete(o);s.driverBodyId===a&&(s.driverBodyId=null,jy(s))}s.parts.delete(t)}}function pm(s,t,n,a,o,c){const u={id:si("c"),a:t,b:n,kind:a,f:o,mesh:c};return s.connections.set(u.id,u),u}function iC(s){rC(s),oC(s)}function*mm(s,t){for(const n of s.parts.values())if(!(n.id===t||n.kind==="belt"||n.kind==="crank"))for(const a of n.wheels)yield{part:n,wheel:a}}function Cx(s,t,n,a){let o=null,c=null;for(const p of n){if(p.kind!=="gear")continue;const g=Math.round((p.height-fn/2)/lr),_=[];for(const{part:v,wheel:x}of mm(s,t??"")){if(x.kind!=="gear")continue;const b=Math.round((x.height-fn/2)/lr),w=Ku(p.teeth,x.teeth),M=bs(v.position,a),S=M-w;if(S>kd)continue;_.push({center:v.position,radius:w,level:b-g});const B=Math.abs(S);if(o&&B>=o.error)continue;const N=M<1e-6?{x:1,z:0}:L2(Wy(a,v.position));o={position:{x:v.position.x+N.x*w,z:v.position.z+N.z*w},level:b-g,error:B}}for(let v=0;v<_.length;v++)for(let x=v+1;x<_.length;x++){const b=_[v],w=_[x];if(b.level!==w.level)continue;const M=aC(b.center,b.radius,w.center,w.radius,a);if(!M)continue;const S=bs(M,a);c&&S>=c.error||(c={position:M,level:b.level,error:S})}}const u=c??o,h=u?.position??a,m=u?.level??0;return{position:h,level:m,snapped:u!==null,valid:Vp(s,t,n,h,m)}}function aC(s,t,n,a,o){const c=bs(s,n),u=t+a,h=Math.abs(t-a);if(c<1e-9||c>u+kd||c<h-kd)return null;const m=(t*t-a*a+c*c)/(2*c),p=Math.sqrt(Math.max(t*t-m*m,0)),g=U2(Wy(n,s),1/c),_={x:s.x+g.x*m,z:s.z+g.z*m},v={x:-g.z,z:g.x},x={x:_.x+v.x*p,z:_.z+v.z*p},b={x:_.x-v.x*p,z:_.z-v.z*p};return bs(x,o)<=bs(b,o)?x:b}function Vp(s,t,n,a,o){for(const c of n){if(c.kind==="bevelOut")continue;const u=Math.round((c.height-fn/2)/lr),h=Bl(o+u);for(const{part:m,wheel:p}of mm(s,t??"")){if(p.kind==="bevelOut"||Math.abs(p.height-h)>1e-6)continue;const g=bs(m.position,a),v=c.kind==="gear"&&p.kind==="gear"?Ku(c.teeth,p.teeth)-u_:c.radius+p.radius+u_;if(g<v)return!1}}return!0}function go(s,t,n,a){return{bodyId:s,kind:t,teeth:n,radius:Ve(n),height:Bl(a)}}function sC(s){const t=[...s.parts.values()].filter(n=>n.kind==="spur").length;return en.gear[t%en.gear.length]}function Mu(s,t,n,a){const o=s.parts.get(t);if(!o)return;const c=Math.round((o.wheels[0].height-fn/2)/lr),u=a-c;if(o.position=n,u!==0)for(const m of o.wheels)m.height+=u*lr;const h=Gu(s);h?.mountedOn===t&&(h.position=n)}function rC(s){for(const[n,a]of s.connections)a.kind==="mesh"&&s.connections.delete(n);const t=new Set;for(const n of s.parts.values())if(!(n.kind==="belt"||n.kind==="crank")){for(const a of n.wheels)if(a.kind==="gear")for(const{part:o,wheel:c}of mm(s,n.id)){if(c.kind!=="gear"||Math.abs(c.height-a.height)>1e-6)continue;const u=Ku(a.teeth,c.teeth);if(Math.abs(bs(o.position,n.position)-u)>vb)continue;const h=[`${o.id}:${c.teeth}`,`${n.id}:${a.teeth}`].sort().join("|");t.has(h)||(t.add(h),pm(s,c.bodyId,a.bodyId,"mesh",-(c.teeth/a.teeth),{aPart:o.id,bPart:n.id,aTeeth:c.teeth,bTeeth:a.teeth}))}}}function oC(s){const t=[...s.connections.values()].filter(c=>c.kind==="mesh"&&c.mesh);if(t.length===0)return;const n=new Map;for(const c of t)for(const u of[c.a,c.b]){const h=n.get(u);h?h.push(c):n.set(u,[c])}const a=[];s.driverBodyId&&n.has(s.driverBodyId)&&a.push(s.driverBodyId);for(const c of s.parts.values())for(const u of c.bodies)n.has(u)&&a.push(u);const o=new Set;for(const c of a){if(o.has(c))continue;o.add(c);const u=[c];for(;u.length>0;){const h=u.shift();for(const m of n.get(h)??[]){const p=m.a===h?m.b:m.a;if(o.has(p))continue;const g=m.mesh,_=m.a===h,v=s.parts.get(_?g.aPart:g.bPart),x=s.parts.get(_?g.bPart:g.aPart),b=s.bodies.get(h),w=s.bodies.get(p);v&&x&&b&&w&&(w.angle=B2(_?g.aTeeth:g.bTeeth,b.angle,_?g.bTeeth:g.aTeeth,v.position,x.position),w.phase=w.angle),o.add(p),u.push(p)}}}}const tr=1e-6;function lC(s,t,n,a){switch(t.tipo){case"gira":return Math.abs(bu(s,n,t.alvo))>tr;case"sentido":{const o=bu(s,n,t.alvo);return Math.abs(o)<=tr?!1:t.sentido==="mesmo"?o>0:o<0}case"razaoQualquer":{const o=Math.abs(bu(s,n,t.referencia));if(o<=tr)return!1;const c=o*t.fator;return Dx(s,u=>Math.abs(Math.abs(u)-c)<=t.tolerancia)}case"velocidadeQualquer":return Dx(s,o=>Math.abs(o)>=t.fator-1e-9);case"eixoPerpendicular":return[...s.bodies.values()].some(o=>Math.abs(o.ratio)>tr&&z2(yo,o.axis));case"correia":{const o=kp(s,n,t.a),c=kp(s,n,t.b);if(!o||!c)return!1;const u=K2(s,o,c,["belt","crossedBelt"]),h=Math.abs(s.bodies.get(c)?.ratio??0)>tr;return u&&h}case"destravou":return!a&&Math.abs(bu(s,n,t.alvo))>tr}}function kp(s,t,n){const a=t.get(n);return a?s.parts.get(a)?.bodies[0]??null:null}function bu(s,t,n){const a=kp(s,t,n);return a?s.bodies.get(a)?.ratio??0:0}function Dx(s,t){for(const n of s.bodies.values())if(Math.abs(n.ratio)>tr&&t(n.ratio))return!0;return!1}const cC=Ve(8),uC=Ve(20),ta=[{id:"encaixe",titulo:"Encaixe",explicacao:"Duas engrenagens só empurram uma à outra quando os dentes se tocam. Complete o caminho entre a manivela e a bandeira.",dica:"Falta uma engrenagem no meio. Experimente a maior que você tem.",montagemInicial:[{tag:"motor",spec:{kind:"spur",teeth:12},x:-5.4,z:0,locked:!0},{tag:"bandeira",spec:{kind:"spur",teeth:12},x:5.4,z:0,locked:!0,alvo:!0}],manivelaEm:"motor",pecasDisponiveis:["spur-24","spur-12"],objetivo:{tipo:"gira",alvo:"bandeira"}},{id:"sentido",titulo:"Para que lado?",explicacao:"Cada par de dentes que se toca INVERTE o sentido. Faça a bandeira girar para o lado contrário ao da manivela.",dica:"Uma engrenagem no meio dá o mesmo sentido. E se você usar duas?",montagemInicial:[{tag:"motor",spec:{kind:"spur",teeth:12},x:-5.4,z:0,locked:!0},{tag:"bandeira",spec:{kind:"spur",teeth:12},x:5.4,z:0,locked:!0,alvo:!0}],manivelaEm:"motor",pecasDisponiveis:["spur-24","spur-12"],objetivo:{tipo:"sentido",alvo:"bandeira",sentido:"contrario"}},{id:"rapido",titulo:"Mais rápido",explicacao:"Quem tem menos dentes gira mais rápido. Encaixe uma engrenagem que gire o DOBRO da velocidade desta aqui.",dica:"Esta tem 24 dentes. Metade de 24 é 12.",montagemInicial:[{tag:"grande",spec:{kind:"spur",teeth:24},x:0,z:0,locked:!0}],manivelaEm:"grande",pecasDisponiveis:["spur-8","spur-12","spur-16","spur-24"],objetivo:{tipo:"razaoQualquer",referencia:"grande",fator:2,tolerancia:.02}},{id:"compound",titulo:"Eixo duplo",explicacao:"Duas engrenagens no mesmo eixo giram juntas. Entrando pela pequena e saindo pela grande, a aceleração se MULTIPLICA. Consiga 8 vezes a velocidade da manivela.",dica:"Encaixe a peça de eixo duplo na manivela e depois encaixe uma engrenagem pequena na roda de cima dela.",montagemInicial:[{tag:"motor",spec:{kind:"spur",teeth:32},x:-4,z:0,locked:!0}],manivelaEm:"motor",pecasDisponiveis:["compound-8-24","spur-8","spur-12"],objetivo:{tipo:"velocidadeQualquer",fator:8}},{id:"correia",titulo:"Lá longe",explicacao:"Quando as rodas estão longe demais para os dentes se tocarem, uma correia leva o movimento. E ela mantém o MESMO sentido.",dica:"Escolha a ferramenta de correia, toque numa polia e depois na outra.",montagemInicial:[{tag:"motor",spec:{kind:"pulley",radius:cC},x:-7,z:0,locked:!0},{tag:"bandeira",spec:{kind:"pulley",radius:uC},x:7,z:0,locked:!0,alvo:!0}],manivelaEm:"motor",pecasDisponiveis:[],ferramentas:["belt"],objetivo:{tipo:"correia",a:"motor",b:"bandeira"}},{id:"travou",titulo:"Travou!",explicacao:"Três engrenagens num círculo fechado não conseguem girar: cada uma manda a vizinha para um lado diferente. Descubra o que tirar para a máquina voltar a andar.",dica:"Um círculo com três engrenagens trava. Com duas, não. Apague uma delas.",montagemInicial:[{tag:"motor",spec:{kind:"spur",teeth:12},x:0,z:-2.078,locked:!0},{tag:"bandeira",spec:{kind:"spur",teeth:12},x:-1.8,z:1.039,alvo:!0},{tag:"terceira",spec:{kind:"spur",teeth:12},x:1.8,z:1.039}],manivelaEm:"motor",pecasDisponiveis:["spur-12"],ferramentas:["delete"],objetivo:{tipo:"destravou",alvo:"bandeira"}}];function fC(s){return ta.find(t=>t.id===s)}function Qy(s=new Date){const t=Math.floor(new Date(s.getFullYear(),s.getMonth(),s.getDate()).getTime()/864e5);return ta[(t%ta.length+ta.length)%ta.length]}function hC(s,t=Qy()){const n=new Set(s),a=new Set(n);a.add(t.id);for(const o of ta)if(a.add(o.id),!n.has(o.id))break;return a}class dC{context=null;purr=null;enabled=Nn.settings().soundOn;setEnabled(t){this.enabled=t,t||this.stopPurr()}isEnabled(){return this.enabled}ensureContext(){if(!this.enabled)return null;if(!this.context){const t=window.AudioContext??window.webkitAudioContext;if(!t)return null;this.context=new t}return this.context.state==="suspended"&&this.context.resume(),this.context}click(t=620){const n=this.ensureContext();if(!n)return;const a=n.createOscillator(),o=n.createGain();a.type="triangle",a.frequency.setValueAtTime(t,n.currentTime),a.frequency.exponentialRampToValueAtTime(t*.6,n.currentTime+.09),o.gain.setValueAtTime(.14,n.currentTime),o.gain.exponentialRampToValueAtTime(1e-4,n.currentTime+.12),a.connect(o).connect(n.destination),a.start(),a.stop(n.currentTime+.13)}success(){this.ensureContext()&&[523.25,659.25,783.99].forEach((n,a)=>{window.setTimeout(()=>this.click(n),a*90)})}thud(){const t=this.ensureContext();if(!t)return;const n=t.createOscillator(),a=t.createGain();n.type="sawtooth",n.frequency.setValueAtTime(150,t.currentTime),n.frequency.exponentialRampToValueAtTime(60,t.currentTime+.25),a.gain.setValueAtTime(.12,t.currentTime),a.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.3),n.connect(a).connect(t.destination),n.start(),n.stop(t.currentTime+.31)}setPurr(t){if(t<=0){this.stopPurr();return}const n=this.ensureContext();if(n){if(!this.purr){const a=n.createOscillator(),o=n.createGain();a.type="sawtooth",o.gain.setValueAtTime(1e-4,n.currentTime),o.gain.linearRampToValueAtTime(.022,n.currentTime+.2),a.connect(o).connect(n.destination),a.start(),this.purr={osc:a,gain:o}}this.purr.osc.frequency.setTargetAtTime(52+t*18,n.currentTime,.1)}}stopPurr(){if(!this.purr||!this.context)return;const{osc:t,gain:n}=this.purr;n.gain.setTargetAtTime(1e-4,this.context.currentTime,.08),t.stop(this.context.currentTime+.4),this.purr=null}}const ys=new dC;class pC{constructor(t){this.workshop=t}workshop;current=null;tags=new Map;solved=!1;onStateChange=null;get lesson(){return this.current}load(t){const n=fC(t);if(n){this.workshop.clear(),this.tags=new Map,this.current=n,this.solved=!1;for(const a of n.montagemInicial){const o=this.workshop.createPart(a.spec,{x:a.x,z:a.z},a.level??0,{locked:a.locked,marker:a.alvo?"alvo":void 0});this.tags.set(a.tag,o.id)}for(const a of n.correias??[]){const o=this.tags.get(a.a),c=this.tags.get(a.b);o&&c&&Hp(this.workshop.assembly,o,c)}if(n.manivelaEm){const a=this.tags.get(n.manivelaEm);a&&Gp(this.workshop.assembly,a)}this.workshop.setTool("move"),this.workshop.resolve(),this.workshop.scene.frameOn("maquina"),this.emit()}}check(){if(!this.current||this.solved)return;const t=this.workshop.getState();if(!lC(this.workshop.assembly,this.current.objetivo,this.tags,t.jammed))return;this.solved=!0;const a=Nn.completedLessons().includes(this.current.id);Nn.markLessonComplete(this.current.id),ys.success(),this.emit(a)}restart(){this.current&&this.load(this.current.id)}next(){if(!this.current)return null;const t=ta.findIndex(n=>n.id===this.current.id);return t>=0&&t+1<ta.length?ta[t+1]:null}exit(){this.current=null,this.tags=new Map,this.solved=!1,this.emit()}emit(t=!1){this.onStateChange?.(this.current?{lesson:this.current,completed:this.solved,alreadyDone:t}:null)}}class mC{isUnlocked(){return Nn.isUnlocked()}async purchase(){return await new Promise(t=>setTimeout(t,600)),Nn.setUnlocked(!0),!0}async restore(){return Nn.isUnlocked()}}const Xp=new mC,Nx=[...mb.map(s=>({id:`spur-${s}`,label:`${s}`,hint:`${s} dentes`,spec:{kind:"spur",teeth:s}})),{id:"compound-8-24",label:"8▸24",hint:"acelera",spec:{kind:"compound",bottomTeeth:8,topTeeth:24}},{id:"compound-24-8",label:"24▸8",hint:"freia",spec:{kind:"compound",bottomTeeth:24,topTeeth:8}},{id:"pulley-small",label:"ø1",hint:"polia",spec:{kind:"pulley",radius:Ve(8)}},{id:"pulley-big",label:"ø2",hint:"polia",spec:{kind:"pulley",radius:Ve(20)}},{id:"gear-pulley-small",label:"12·ø1",hint:"polia c/ dentes",spec:{kind:"gearPulley",teeth:12,pulleyRadius:Ve(8)}},{id:"gear-pulley-big",label:"12·ø2",hint:"polia c/ dentes",spec:{kind:"gearPulley",teeth:12,pulleyRadius:Ve(20)}}];function gC(s){switch(s.kind){case"spur":return Ve(s.teeth);case"compound":return Ve(Math.max(s.bottomTeeth,s.topTeeth));case"bevel":return Ve(s.inTeeth);case"pulley":return s.radius;case"gearPulley":return Math.max(Ve(s.teeth),s.pulleyRadius);default:return 1}}const vC=.09;function _C(s,t){const n=F2(s.center,s.radius,t.center,t.radius);if(!n)return null;const a=n.points.length/2,o=n.points.map((m,p)=>new V(m.x,p<a?s.height:t.height,m.z)),c=new Ey(o,!0,"centripetal",0),u=Math.max(1,n.length/n.restLength);return{geometry:new hm(c,Math.max(64,o.length*2),vC,6,!0),path:n,stretch:u}}const Ux=.3,Lx=.25,Ox=.17,Px=3,zx=new Map,Ix=new Map;function Cl(s,t=Rs){return Math.max(t*1.1,Yy(s,t)*.26)}function Ms(s,t){return new zt(Math.cos(t)*s,Math.sin(t)*s)}function $y(s,t=Rs){const n=Yy(s,t),a=Ve(s,t),o=La(s,t),c=Math.PI*2/s,u=[];for(let h=0;h<s;h++){const m=h*c;Wp(u,n,m-c/2,m-Ux*c),u.push(Ms(a,m-Lx*c)),Wp(u,o,m-Ox*c,m+Ox*c),u.push(Ms(a,m+Lx*c)),u.push(Ms(n,m+Ux*c))}return u}function Wp(s,t,n,a){for(let o=0;o<=Px;o++)s.push(Ms(t,n+(a-n)*o/Px))}function Uu(s,t=Rs,n=fn){const a=`${s}|${t}|${n}`,o=zx.get(a);if(o)return o;const c=new um($y(s,t)),u=new Lp;u.absarc(0,0,Cl(s,t),0,Math.PI*2,!0),c.holes.push(u);const h=Math.min(.05,n*.12),m=new Wu(c,{depth:n-h*2,bevelEnabled:!0,bevelThickness:h,bevelSize:h*.7,bevelSegments:2,curveSegments:6});return m.translate(0,0,-n/2+h),m.rotateX(-Math.PI/2),m.computeVertexNormals(),m.userData.shared=!0,zx.set(a,m),m}function Bx(s,t=Rs,n=fn*1.4,a=.45){const o=`${s}|${t}|${n}|${a}`,c=Ix.get(o);if(c)return c;const u=Uu(s,t,n).clone(),h=u.attributes.position;for(let m=0;m<h.count;m++){const g=(h.getY(m)+n/2)/n,_=1-a*g;h.setX(m,h.getX(m)*_),h.setZ(m,h.getZ(m)*_)}return h.needsUpdate=!0,u.computeVertexNormals(),u.userData.shared=!0,Ix.set(o,u),u}function Fx(s,t=fn){return new _o(s,s,t,32)}function Hx(s,t=fn){return new _o(s*1.12,s*1.12,t*.16,32)}function Eu(s,t){return new _o(s,s,t,20)}function xC(s,t){const n=s*.26,a=s*1.05,o=Math.PI*2/t,c=o*.16,u=[];for(let h=0;h<t;h++){const m=h*o;Wp(u,n,m-o/2,m-c),u.push(Ms(n,m-c)),u.push(Ms(a,m-c)),u.push(Ms(a,m+c)),u.push(Ms(n,m+c))}return u}const Gx=new Map;function Vx(s,t=5,n=fn*.16+.02){const a=`${s}|${t}|${n}`,o=Gx.get(a);if(o)return o;const c=new um(xC(s,t)),u=new Wu(c,{depth:n,bevelEnabled:!1,curveSegments:4});return u.translate(0,0,-n/2),u.rotateX(-Math.PI/2),u.computeVertexNormals(),u.userData.shared=!0,Gx.set(a,u),u}const vs=new V(0,1,0),yC=.72,SC=.9;class MC{constructor(t){this.scene=t,t.add(this.group)}scene;views=new Map;group=new ji;pickable=[];sync(t){for(const[n,a]of this.views)t.parts.has(n)||(this.disposeView(a),this.views.delete(n));for(const n of t.parts.values()){const a=EC(t,n),o=this.views.get(n.id);if(o&&o.signature===a){this.place(o,t,n);continue}o&&(this.disposeView(o),this.views.delete(n.id));const c=this.buildView(t,n);c.signature=a,this.place(c,t,n),this.views.set(n.id,c),this.group.add(c.root)}this.pickable.length=0;for(const n of this.views.values())this.pickable.push(n.root)}updateAngles(t){for(const n of this.views.values())for(const a of n.rotating){const o=t.bodies.get(a.bodyId);o&&a.object.quaternion.setFromAxisAngle(a.axis,o.angle).multiply(a.base)}}setHighlight(t,n){const a=this.views.get(t);if(!a)return;const o=bC(n);for(const c of a.materials)c.emissive.set(o),c.emissiveIntensity=n==="none"?0:.3}clearHighlights(){for(const t of this.views.keys())this.setHighlight(t,"none")}crankHandle(t){const n=this.views.get(t);if(!n?.handle||n.armLength===void 0)return null;const a=new V;return n.handle.getWorldPosition(a),{position:a,armLength:n.armLength}}pick(t){const n=t.intersectObjects(this.pickable,!0);for(const a of n){let o=a.object;for(;o;){const c=o.userData.partId;if(c)return{partId:c,role:a.object.userData.role??"body",point:a.point};o=o.parent}}return null}dispose(){for(const t of this.views.values())this.disposeView(t);this.views.clear(),this.scene.remove(this.group)}disposeView(t){t.root.removeFromParent(),t.root.traverse(n=>{const a=n;if(!a.isMesh)return;a.geometry.userData.shared||a.geometry.dispose();const o=a.material;Array.isArray(o)?o.forEach(c=>c.dispose()):o.dispose()})}place(t,n,a){if(a.kind==="belt")return;const o=a.mountedOn&&n.parts.get(a.mountedOn)||a;t.root.position.set(o.position.x,0,o.position.z)}buildView(t,n){const a={root:new ji,rotating:[],materials:[],signature:""};switch(a.root.userData.partId=n.id,n.kind){case"spur":this.buildSpur(a,n);break;case"compound":this.buildCompound(a,n);break;case"bevel":this.buildBevel(a,n);break;case"pulley":this.buildPulley(a,n);break;case"gearPulley":this.buildGearPulley(a,n);break;case"belt":this.buildBelt(a,t,n);break;case"crank":this.buildCrank(a,t,n);break}return n.marker==="alvo"&&this.addFlag(a,n),a}addFlag(t,n){const a=Math.max(...n.wheels.map(h=>h.height),0)+fn,o=1.5,c=new Ge(Eu(.06,o),this.material(t,en.hub,{roughness:.6}));c.position.y=a+o/2,c.userData.partId=n.id,t.root.add(c);const u=new Ge(new ws(.75,.5,.06),this.material(t,en.highlight,{roughness:.5,emissiveIntensity:0}));u.position.set(.4,a+o-.3,0),u.castShadow=!0,u.userData.partId=n.id,t.root.add(u)}material(t,n,a){const o=new zp({color:n,roughness:.42,metalness:.06,...a});return t.materials.push(o),o}buildSpur(t,n){const a=n.wheels[0],o=new Ge(Uu(a.teeth),this.material(t,n.color));o.position.y=a.height,o.castShadow=!0,o.receiveShadow=!0,o.userData.partId=n.id,t.root.add(o),t.rotating.push({object:o,bodyId:a.bodyId,base:new ii,axis:vs.clone()}),this.addAxle(t,n,[{height:a.height,radius:Cl(a.teeth)}])}buildCompound(t,n){for(const a of n.wheels){const o=a===n.wheels[1]?new pe(n.color).offsetHSL(0,0,.14):n.color,c=new Ge(Uu(a.teeth),this.material(t,o));c.position.y=a.height,c.castShadow=!0,c.receiveShadow=!0,c.userData.partId=n.id,t.root.add(c),t.rotating.push({object:c,bodyId:a.bodyId,base:new ii,axis:vs.clone()})}this.addAxle(t,n,n.wheels.map(a=>({height:a.height,radius:Cl(a.teeth)})))}buildBevel(t,n){const[a,o]=n.wheels,c=n.outAxisAngle??0,u=new V(Math.cos(c),0,-Math.sin(c)),h=new Ge(Bx(a.teeth),this.material(t,n.color));h.position.y=a.height,h.castShadow=!0,h.receiveShadow=!0,h.userData.partId=n.id,t.root.add(h),t.rotating.push({object:h,bodyId:a.bodyId,base:new ii,axis:vs.clone()});const m=Ve(o.teeth),p=new Ge(Bx(o.teeth),this.material(t,new pe(n.color).offsetHSL(0,0,-.1))),g=new ii().setFromUnitVectors(vs,u.clone().negate());p.quaternion.copy(g),p.position.set(Math.cos(c)*Ve(a.teeth),a.height+m,-Math.sin(c)*Ve(a.teeth)),p.castShadow=!0,p.userData.partId=n.id,t.root.add(p),t.rotating.push({object:p,bodyId:o.bodyId,base:g,axis:u.clone()});const _=new Ge(Eu(.16,a.height+m),this.material(t,en.hub,{roughness:.6}));_.position.set(Math.cos(c)*(Ve(a.teeth)+La(o.teeth)*.55),(a.height+m)/2,-Math.sin(c)*(Ve(a.teeth)+La(o.teeth)*.55)),_.castShadow=!0,_.userData.partId=n.id,t.root.add(_),this.addAxle(t,n,[{height:a.height,radius:.18}])}buildPulley(t,n){const a=n.wheels[0],o=new ji;o.position.y=a.height;const c=new Ge(Fx(a.radius),this.material(t,n.color));c.castShadow=!0,c.receiveShadow=!0,c.userData.partId=n.id,o.add(c);const u=this.material(t,new pe(n.color).offsetHSL(0,0,-.14));for(const m of[-1,1]){const p=new Ge(Hx(a.radius),u);p.position.y=m*fn/2,p.userData.partId=n.id,o.add(p)}const h=new Ge(Vx(a.radius),this.material(t,new pe(n.color).offsetHSL(0,0,-.32)));h.position.y=fn/2,h.userData.partId=n.id,o.add(h),t.root.add(o),t.rotating.push({object:o,bodyId:a.bodyId,base:new ii,axis:vs.clone()}),this.addAxle(t,n,[{height:a.height,radius:.16}])}buildGearPulley(t,n){const[a,o]=n.wheels,c=new Ge(Uu(a.teeth),this.material(t,n.color));c.position.y=a.height,c.castShadow=!0,c.receiveShadow=!0,c.userData.partId=n.id,t.root.add(c),t.rotating.push({object:c,bodyId:a.bodyId,base:new ii,axis:vs.clone()});const u=new ji;u.position.y=o.height;const h=new pe(n.color).offsetHSL(0,0,.14),m=new Ge(Fx(o.radius),this.material(t,h));m.castShadow=!0,m.receiveShadow=!0,m.userData.partId=n.id,u.add(m);const p=this.material(t,new pe(h).offsetHSL(0,0,-.14));for(const _ of[-1,1]){const v=new Ge(Hx(o.radius),p);v.position.y=_*fn/2,v.userData.partId=n.id,u.add(v)}const g=new Ge(Vx(o.radius),this.material(t,new pe(h).offsetHSL(0,0,-.32)));g.position.y=fn/2,g.userData.partId=n.id,u.add(g),t.root.add(u),t.rotating.push({object:u,bodyId:o.bodyId,base:new ii,axis:vs.clone()}),this.addAxle(t,n,[{height:a.height,radius:Cl(a.teeth)},{height:o.height,radius:.16}])}buildBelt(t,n,a){if(!a.ends)return;const[o,c]=a.ends,u=n.parts.get(o),h=n.parts.get(c),m=u&&qp(u),p=h&&qp(h);if(!u||!h||!m||!p)return;const g=_C({center:u.position,radius:m.radius,height:m.height},{center:h.position,radius:p.radius,height:p.height});if(!g)return;const _=new Ge(g.geometry,this.material(t,a.color,{roughness:.6,metalness:0}));_.castShadow=!0,_.userData.partId=a.id,t.root.add(_)}buildCrank(t,n,a){const o=a.mountedOn?n.parts.get(a.mountedOn):void 0;if(!o||!n.driverBodyId)return;const c=o.wheels[o.wheels.length-1],u=Math.max(SC,c.radius*yC),h=c.height+fn*.9,m=new ji;m.position.set(0,h,0);const p=new Ge(Eu(.13,fn*1.6),this.material(t,en.crank,{roughness:.5}));p.position.y=-fn*.5,p.userData.partId=a.id,m.add(p);const g=new Ge(new ws(u,.16,.28),this.material(t,en.crank,{roughness:.5}));g.position.set(u/2,.18,0),g.castShadow=!0,g.userData.partId=a.id,m.add(g);const _=new Ge(new _o(.24,.24,.6,20),this.material(t,en.crankHandle,{roughness:.35}));_.position.set(u,.5,0),_.castShadow=!0,_.userData.partId=a.id,_.userData.role="crankHandle",m.add(_),t.root.add(m),t.handle=_,t.armLength=u,t.rotating.push({object:m,bodyId:n.driverBodyId,base:new ii,axis:vs.clone()})}addAxle(t,n,a){const o=this.material(t,en.hub,{roughness:.55,metalness:.2}),c=(m,p,g)=>{const _=new Ge(Eu(m,p),o);_.position.y=g,_.castShadow=!0,_.userData.partId=n.id,t.root.add(_)};for(const m of a)c(m.radius*.92,fn*1.25,m.height);const h=Math.max(...a.map(m=>m.height))-fn/2;h>.01&&c(Math.min(...a.map(m=>m.radius))*.72,h,h/2)}}function bC(s){switch(s){case"selected":return new pe(en.highlight).getHex();case"invalid":return new pe(en.invalid).getHex();case"jam":return new pe(en.jam).getHex();case"target":return new pe(en.highlight).getHex();default:return 0}}function EC(s,t){const n=[t.kind,t.color,t.marker??"",t.bodies.join(","),t.outAxisAngle?.toFixed(4)??"",t.wheels.map(a=>`${a.kind}:${a.teeth}:${a.radius.toFixed(3)}:${a.height.toFixed(3)}`).join(",")];if(t.kind==="belt"&&t.ends)for(const a of t.ends){const o=s.parts.get(a),c=o&&qp(o);n.push(o&&c?`${o.position.x.toFixed(4)},${o.position.z.toFixed(4)},${c.radius},${c.height}`:"x")}if(t.kind==="crank"){const a=t.mountedOn?s.parts.get(t.mountedOn):void 0;n.push(t.mountedOn??""),n.push(s.driverBodyId??"");const o=a?.wheels[a.wheels.length-1];n.push(o?`${o.height},${o.radius}`:"x")}return n.join("|")}function qp(s){return s.wheels.find(t=>t.kind==="pulley")}const TC=.05,AC=Ts.degToRad(80),kx=5,Xx=90,Wx=Ts.degToRad(38),qx=.0055,Yx=.004,wC=.38,Zx=14;class RC{camera=new Ni(45,1,.1,250);view={x:0,z:0,azimuth:0,polar:Wx,distance:30};width=1;height=1;insets={top:0,right:0,bottom:0,left:0};tween=null;spin={azimuth:0,polar:0};raycaster=new LT;ground=new _s(new V(0,1,0),0);constructor(){this.apply()}getView(){return{...this.view}}setViewport(t,n){this.width=Math.max(1,t),this.height=Math.max(1,n),this.applyProjection()}setInsets(t){this.insets=t,this.applyProjection()}applyProjection(){const t=(this.insets.left-this.insets.right)/2,n=(this.insets.top-this.insets.bottom)/2;this.camera.setViewOffset(this.width,this.height,-t,-n,this.width,this.height),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.apply()}apply(){const{x:t,z:n,azimuth:a,polar:o,distance:c}=this.view,u=Math.sin(o)*c;this.camera.position.set(t+Math.sin(a)*u,Math.cos(o)*c,n+Math.cos(a)*u),this.camera.lookAt(t,0,n),this.camera.updateMatrixWorld(!0)}rayAt(t){return this.raycaster.setFromCamera(new zt(t.x/this.width*2-1,1-t.y/this.height*2),this.camera),this.raycaster}pointAtHeight(t,n=0){return this.ground.constant=-n,this.rayAt(t).ray.intersectPlane(this.ground,new V)}toScreen(t){const n=t.clone().project(this.camera);return{x:(n.x+1)/2*this.width,y:(1-n.y)/2*this.height}}freeCenter(){const{top:t,right:n,bottom:a,left:o}=this.insets;return{x:(o+this.width-n)/2,y:(t+this.height-a)/2}}orbit(t,n){this.set({...this.view,azimuth:this.view.azimuth-t*qx,polar:this.view.polar-n*Yx})}pan(t,n){this.transformAt(t,n,1,0)}transformAt(t,n,a,o){const c=this.nearGroundPoint(t),u={...this.view,distance:this.view.distance/a,azimuth:this.view.azimuth+o};this.set(u);const h=this.nearGroundPoint(n);!c||!h||this.set({...this.view,x:this.view.x+c.x-h.x,z:this.view.z+c.z-h.z})}nearGroundPoint(t){const n=this.pointAtHeight(t);return n?Math.hypot(n.x-this.view.x,n.z-this.view.z)>this.view.distance*3?null:n:null}fling(t,n){this.spin={azimuth:-t*qx,polar:-n*Yx}}stop(){this.tween=null,this.spin={azimuth:0,polar:0}}viewFitting(t){const n=this.view;let a=kx,o=Xx;for(let u=0;u<16;u++){const h=(a+o)/2;this.centerOn(t,h)?o=h:a=h}this.centerOn(t,o);const c=this.view;return this.view=n,this.apply(),c}centerOn(t,n){const a=new fr().setFromPoints(t).getCenter(new V);this.view={x:a.x,z:a.z,azimuth:0,polar:Wx,distance:n},this.apply();const o=this.freeCenter();for(let g=0;g<4;g++){const _=this.screenBounds(t);if(!_)return!1;const v=this.pointAtHeight({x:(_.left+_.right)/2,y:(_.top+_.bottom)/2}),x=this.pointAtHeight(o);if(!v||!x)return!1;this.view.x+=v.x-x.x,this.view.z+=v.z-x.z,this.apply()}const c=this.screenBounds(t);if(!c)return!1;const{left:u,right:h,top:m,bottom:p}=this.insets;return c.right-c.left<=this.width-u-h-Zx*2&&c.bottom-c.top<=this.height-m-p-Zx*2}screenBounds(t){const n={left:1/0,right:-1/0,top:1/0,bottom:-1/0},a=new V;for(const o of t){if(a.copy(o).applyMatrix4(this.camera.matrixWorldInverse).z>-this.camera.near)return null;const c=this.toScreen(o);n.left=Math.min(n.left,c.x),n.right=Math.max(n.right,c.x),n.top=Math.min(n.top,c.y),n.bottom=Math.max(n.bottom,c.y)}return n}sees(t){const n=this.screenBounds(t);if(!n)return!1;const{left:a,right:o,top:c,bottom:u}=this.insets;return n.left>=a&&n.right<=this.width-o&&n.top>=c&&n.bottom<=this.height-u}goTo(t,n=!0){if(this.stop(),!n){this.set(t);return}const a=Math.PI*2,o={...this.view};o.azimuth=t.azimuth+Ts.euclideanModulo(o.azimuth-t.azimuth+Math.PI,a)-Math.PI,this.tween={from:o,to:t,elapsed:0}}update(t){if(this.tween){const{from:a,to:o}=this.tween;this.tween.elapsed+=t;const c=Math.min(this.tween.elapsed/wC,1),u=1-(1-c)**3,h=(m,p)=>m+(p-m)*u;this.set({x:h(a.x,o.x),z:h(a.z,o.z),azimuth:h(a.azimuth,o.azimuth),polar:h(a.polar,o.polar),distance:h(a.distance,o.distance)}),c>=1&&(this.tween=null);return}if(Math.abs(this.spin.azimuth)+Math.abs(this.spin.polar)<.01)return;this.set({...this.view,azimuth:this.view.azimuth+this.spin.azimuth*t,polar:this.view.polar+this.spin.polar*t});const n=Math.exp(-t*6);this.spin.azimuth*=n,this.spin.polar*=n}set(t){const n=Ts.clamp;this.view={x:n(t.x,-kn,kn),z:n(t.z,-kn,kn),azimuth:t.azimuth,polar:n(t.polar,TC,AC),distance:n(t.distance,kx,Xx)},this.apply()}}function CC(){const s=new ji,t=new Ge(new ws(kn*2,.4,kn*2),new zp({color:en.table,roughness:.9,metalness:0}));t.position.y=-.2,t.receiveShadow=!0,s.add(t);const n=new OT(kn*2,kn*2/gb,en.grid,en.grid),a=n.material;a.transparent=!0,a.opacity=.55,n.position.y=.002,s.add(n);const o=new Ge(new fm(kn*Math.SQRT2,.12,8,4),new zp({color:en.grid,roughness:.8}));return o.rotation.x=Math.PI/2,o.rotation.z=Math.PI/4,o.position.y=.02,s.add(o),s}const DC=1/20;class NC{constructor(t){this.container=t,this.scene.background=new pe(en.background),this.renderer=new D2({antialias:!0,alpha:!1}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Qx,this.renderer.domElement.style.touchAction="none",this.renderer.domElement.style.display="block",t.appendChild(this.renderer.domElement),this.setupLights(),this.scene.add(CC()),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t),this.resize()}container;scene=new NE;renderer;rig=new RC;frame=0;lastTime=0;framing=null;onFrame=[];resizeObserver;machinePoints=()=>[];setupLights(){this.scene.add(new RT(16777215,13359590,1.15));const t=new J_(16774368,1.5);t.position.set(8,16,10),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.radius=3,t.shadow.bias=-6e-4;const n=kn*1.4;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.camera.near=1,t.shadow.camera.far=60,this.scene.add(t);const a=new J_(14674687,.45);a.position.set(-10,8,-8),this.scene.add(a)}addFrameListener(t){this.onFrame.push(t)}start(){this.lastTime=performance.now();const t=n=>{this.frame=requestAnimationFrame(t);const a=Math.min((n-this.lastTime)/1e3,DC);this.lastTime=n;for(const o of this.onFrame)o(a);this.rig.update(a),this.renderer.render(this.scene,this.rig.camera)};this.frame=requestAnimationFrame(t)}resize(){const t=this.container.clientWidth||window.innerWidth,n=this.container.clientHeight||window.innerHeight;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(t,n),this.rig.setViewport(t,n),this.reframe(),this.renderer.render(this.scene,this.rig.camera)}setInsets(t){this.rig.setInsets(t),this.reframe()}releaseFraming(){this.framing=null}center(){this.frameOn(this.framing==="maquina"?"mesa":"maquina")}frameOn(t,n=!0){const a=t==="mesa"?UC():this.machineArea();this.rig.goTo(this.rig.viewFitting(a),n),this.framing=t}reveal(t){(this.framing==="maquina"||!this.rig.sees(t))&&this.frameOn("maquina")}reframe(){this.framing&&this.frameOn(this.framing,!1)}machineArea(){const t=this.machinePoints(),n=new fr;t.length>0?n.setFromPoints(t):n.set(new V,new V);const a=n.getCenter(new V);return[...t,...tS(a.x,a.z,9,5.5)]}dispose(){cancelAnimationFrame(this.frame),this.resizeObserver.disconnect(),this.renderer.dispose(),this.renderer.domElement.remove()}}function tS(s,t,n,a){return[-1,1].flatMap(o=>[-1,1].map(c=>new V(s+o*n,0,t+c*a)))}function UC(){return tS(0,0,kn,kn)}class LC{assembly=J2();scene;views;state={playing:!1,speed:_b,jammed:!1,tool:"move",selectedPartId:null,beltAnchor:null,hasCrank:!1,partCount:0,dragging:!1,message:null,messageKey:0};listeners=new Set;jammedParts=new Set;onAssemblyChanged=null;constructor(t){this.scene=new NC(t),this.views=new MC(this.scene.scene),this.scene.machinePoints=()=>this.pointsOf(this.assembly.parts.values()),this.scene.frameOn("maquina",!1),this.scene.addFrameListener(n=>this.tick(n)),this.scene.start()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}getState(){return this.state}patch(t){this.state={...this.state,...t};for(const n of this.listeners)n(this.state)}toast(t){this.patch({message:t,messageKey:this.state.messageKey+1})}setTool(t){this.patch({tool:t,beltAnchor:null,selectedPartId:null}),this.refreshHighlights()}setPlaying(t){this.patch({playing:t}),this.syncDriverOmega()}setSpeed(t){this.patch({speed:t}),this.syncDriverOmega()}syncDriverOmega(){const t=this.state.playing&&!this.state.jammed?this.state.speed:0;this.assembly.driverOmega=t;for(const n of this.assembly.bodies.values())n.omega=n.driven?n.ratio*t:0}select(t){this.patch({selectedPartId:t}),this.refreshHighlights()}tick(t){const{playing:n,speed:a,jammed:o}=this.state;n&&!o&&this.assembly.driverBodyId&&Vd(this.assembly,this.assembly.driverAngle+a*t),this.views.updateAngles(this.assembly)}resolve(){iC(this.assembly);const t=Z2(this.assembly);Vd(this.assembly,this.assembly.driverAngle);const n=this.state.jammed;this.jammedParts=new Set([...this.assembly.parts.values()].filter(a=>a.bodies.some(o=>t.jammedBodies.includes(o))).map(a=>a.id)),this.views.sync(this.assembly),this.views.updateAngles(this.assembly),this.patch({jammed:t.jammed,hasCrank:Gu(this.assembly)!==void 0,partCount:this.assembly.parts.size}),this.syncDriverOmega(),this.refreshHighlights(),t.jammed&&!n&&(this.toast("A máquina travou! 🛑"),ys.thud()),this.onAssemblyChanged?.()}refreshHighlights(){this.views.clearHighlights();for(const t of this.jammedParts)this.views.setHighlight(t,"jam");this.state.beltAnchor&&this.views.setHighlight(this.state.beltAnchor,"target"),this.state.selectedPartId&&this.views.setHighlight(this.state.selectedPartId,"selected")}spawn(t,n){if(t.kind==="belt"||t.kind==="crank")return null;const a=PC(t,0),o=n??this.findSpotBesideGear(a)??this.findFreeSpot(a,gC(t));if(!o)return this.toast("A mesa está cheia!"),null;const c=this.createPart(t,o,0);return this.resolve(),this.select(c.id),this.scene.reveal(this.pointsOf([c])),c}createPart(t,n,a=0,o={}){const c=(()=>{switch(t.kind){case"spur":return Q2(this.assembly,n,t.teeth,a);case"compound":return $2(this.assembly,n,t.bottomTeeth,t.topTeeth,a);case"bevel":return tC(this.assembly,n,t.inTeeth,t.outTeeth);case"pulley":return eC(this.assembly,n,t.radius,a);case"gearPulley":return nC(this.assembly,n,t.teeth,t.pulleyRadius,a);default:throw new Error(`peça sem construtor: ${t.kind}`)}})();return o.locked&&(c.locked=!0),o.marker&&(c.marker=o.marker),c}findSpotBesideGear(t){const n=t.find(o=>o.kind==="gear");if(!n)return null;const a=[...this.assembly.parts.values()].filter(o=>o.kind!=="belt"&&o.kind!=="crank").reverse();for(const o of a)for(const c of o.wheels){if(c.kind!=="gear"||c.height!==n.height)continue;const u=Ku(n.teeth,c.teeth);for(let h=0;h<24;h++){const m=h/24*Math.PI*2,p={x:o.position.x+Math.cos(m)*u,z:o.position.z-Math.sin(m)*u},g=Math.max(...t.map(_=>_.radius))+.4;if(!(Math.abs(p.x)>kn-g)&&!(Math.abs(p.z)>kn-g)&&Vp(this.assembly,null,t,p,0))return p}}return null}findFreeSpot(t,n){const a=Math.max(kn-n-.4,0),o=.7,c=[];for(let u=-a;u<=a+1e-9;u+=o)for(let h=-a;h<=a+1e-9;h+=o)c.push({x:u,z:h});c.sort((u,h)=>Math.hypot(u.x,u.z)-Math.hypot(h.x,h.z));for(const u of c)if(Vp(this.assembly,null,t,u,0))return u;return null}delete(t){if(this.assembly.parts.get(t)?.locked){this.toast("Essa peça faz parte do desafio.");return}Nu(this.assembly,t),this.patch({selectedPartId:null,beltAnchor:null}),this.resolve()}clear(){for(const t of[...this.assembly.parts.keys()])Nu(this.assembly,t);this.assembly.driverAngle=0,this.patch({selectedPartId:null,beltAnchor:null,playing:!1,tool:"move"}),this.resolve()}mountCrank(t){const n=this.assembly.parts.get(t);return!n||n.kind==="belt"||n.kind==="crank"?(this.toast("A manivela vai numa engrenagem ou polia."),!1):(Gp(this.assembly,t),this.resolve(),this.toast("Manivela colocada! Gire o punho amarelo."),!0)}tapForBelt(t){const n=this.assembly.parts.get(t);if(!n||!n.wheels.some(c=>c.kind==="pulley")){this.toast("Correias ligam duas polias.");return}const a=this.state.beltAnchor;if(!a){this.patch({beltAnchor:t}),this.refreshHighlights(),this.toast("Agora toque na outra polia.");return}if(a===t){this.patch({beltAnchor:null}),this.refreshHighlights();return}if(Jy(this.assembly,a,t)){this.toast("Essas polias já estão ligadas."),this.patch({beltAnchor:null}),this.refreshHighlights();return}const o=Hp(this.assembly,a,t);this.patch({beltAnchor:null}),this.resolve(),o||this.toast("Não deu para ligar essas duas.")}crank(){return Gu(this.assembly)}pointsOf(t){const n=[];for(const a of t)for(const o of a.wheels){const c=o.kind==="gear"?La(o.teeth):o.radius*1.12;for(let u=0;u<8;u++){const h=u/8*Math.PI*2,m=a.position.x+Math.cos(h)*c,p=a.position.z+Math.sin(h)*c;n.push(new V(m,0,p)),n.push(new V(m,o.height+fn,p))}}return n}beginDrag(t){this.select(t),this.patch({dragging:!0})}cancelDrag(t,n){Mu(this.assembly,t,n.position,n.level),this.patch({dragging:!1}),this.resolve()}dragTo(t,n){const a=this.assembly.parts.get(t);if(!a||a.kind==="belt"||a.kind==="crank"||a.locked)return;const o=Cx(this.assembly,t,a.wheels,Kx(n,a));Mu(this.assembly,t,o.position,o.level),this.views.sync(this.assembly),this.views.updateAngles(this.assembly),this.views.clearHighlights(),this.views.setHighlight(t,o.valid?o.snapped?"target":"selected":"invalid")}dropAt(t,n,a){this.patch({dragging:!1});const o=this.assembly.parts.get(t);if(!o||o.locked)return;const c=Cx(this.assembly,t,o.wheels,Kx(n,o));c.valid?(Mu(this.assembly,t,c.position,c.level),c.snapped&&ys.click()):(Mu(this.assembly,t,a.position,a.level),this.toast("Aí não cabe!")),this.resolve(),this.select(t)}setDriverAngle(t){this.state.jammed||(Vd(this.assembly,t),this.views.updateAngles(this.assembly))}levelOf(t){return Math.round((t.wheels[0].height-fn/2)/lr)}serialize(t){const n=[];for(const a of this.assembly.parts.values()){const o=a.wheels.length>0?this.levelOf(a):0,c={id:a.id,kind:a.kind,x:a.position.x,z:a.position.z,level:o,color:a.color};a.kind==="spur"&&(c.teeth=a.wheels[0].teeth),a.kind==="compound"&&(c.teeth=a.wheels[0].teeth,c.smallTeeth=a.wheels[1].teeth),a.kind==="bevel"&&(c.teeth=a.wheels[0].teeth,c.outTeeth=a.wheels[1].teeth,c.outAxisAngle=a.outAxisAngle),a.kind==="pulley"&&(c.radius=a.wheels[0].radius),a.kind==="gearPulley"&&(c.teeth=a.wheels[0].teeth,c.radius=a.wheels[1].radius),a.kind==="belt"&&(c.ends=a.ends),a.kind==="crank"&&(c.mountedOn=a.mountedOn),n.push(c)}return{v:Xd,name:t,savedAt:Date.now(),parts:n,driverAngle:this.assembly.driverAngle}}load(t){for(const a of[...this.assembly.parts.keys()])Nu(this.assembly,a);j2(),this.assembly.driverAngle=t.driverAngle??0;const n=new Map;for(const a of t.parts){if(a.kind==="belt"||a.kind==="crank")continue;const o=OC(a);if(!o)continue;const c=this.createPart(o,{x:a.x,z:a.z},a.level);a.color&&(c.color=a.color),n.set(a.id,c.id)}for(const a of t.parts){if(a.kind!=="belt"||!a.ends)continue;const o=n.get(a.ends[0]),c=n.get(a.ends[1]);o&&c&&Hp(this.assembly,o,c)}for(const a of t.parts){if(a.kind!=="crank"||!a.mountedOn)continue;const o=n.get(a.mountedOn);o&&Gp(this.assembly,o)}this.patch({selectedPartId:null,beltAnchor:null,playing:!1,tool:"move"}),this.resolve(),this.scene.frameOn("maquina")}dispose(){this.views.dispose(),this.scene.dispose(),this.listeners.clear()}}function OC(s){switch(s.kind){case"spur":return{kind:"spur",teeth:s.teeth??12};case"compound":return{kind:"compound",bottomTeeth:s.teeth??24,topTeeth:s.smallTeeth??8};case"bevel":return{kind:"bevel",inTeeth:s.teeth??16,outTeeth:s.outTeeth??16};case"pulley":return{kind:"pulley",radius:s.radius??Ve(12)};case"gearPulley":return{kind:"gearPulley",teeth:s.teeth??12,pulleyRadius:s.radius??Ve(8)};default:return null}}function PC(s,t){const n=(a,o,c,u)=>({bodyId:"",kind:a,teeth:o,radius:c,height:Bl(u)});switch(s.kind){case"spur":return[n("gear",s.teeth,Ve(s.teeth),t)];case"compound":return[n("gear",s.bottomTeeth,Ve(s.bottomTeeth),t),n("gear",s.topTeeth,Ve(s.topTeeth),t+1)];case"bevel":return[n("gear",s.inTeeth,Ve(s.inTeeth),t),n("bevelOut",s.outTeeth,Ve(s.outTeeth),t)];case"pulley":return[n("pulley",0,s.radius,t)];case"gearPulley":return[n("gear",s.teeth,Ve(s.teeth),t),n("pulley",0,s.pulleyRadius,t+1)];default:return[]}}function Kx(s,t){const n=Math.max(...t.wheels.map(o=>o.radius),.5)+.3,a=kn-n;return{x:Ts.clamp(s.x,-a,a),z:Ts.clamp(s.z,-a,a)}}function eS({className:s,children:t,question:n,onConfirm:a,disabled:o,label:c}){const[u,h]=be.useState(!1);return be.useEffect(()=>{if(!u)return;const m=window.setTimeout(()=>h(!1),3e3);return()=>window.clearTimeout(m)},[u]),tt.jsx("button",{className:`${s} ${u?"confirmar":""}`,disabled:o,"aria-label":u?n:c,onClick:()=>{h(!u),u&&a()},children:u?tt.jsx("span",{children:n}):t})}function zC({mode:s,builds:t,suggestedName:n,onSave:a,onOpen:o,onDelete:c,onClose:u}){const[h,m]=be.useState(n);return tt.jsx("div",{className:"tela",children:tt.jsxs("div",{className:"cartao",children:[tt.jsx("h1",{children:Jt.livre.minhasMaquinas}),s==="save"&&tt.jsxs(tt.Fragment,{children:[tt.jsx("input",{className:"campo",value:h,onChange:p=>m(p.target.value),placeholder:Jt.livre.nome,maxLength:40,"aria-label":Jt.livre.nome}),tt.jsx("div",{className:"acoes",children:tt.jsxs("button",{className:"botao destaque",onClick:()=>a(h),disabled:!h.trim(),children:[tt.jsx("span",{className:"icone",children:"💾"}),tt.jsx("span",{children:Jt.livre.salvar})]})})]}),tt.jsxs("div",{className:"lista",children:[t.length===0&&tt.jsx("p",{className:"sub",children:Jt.livre.nenhuma}),t.map(p=>tt.jsxs("div",{className:"item-lista",children:[tt.jsxs("span",{children:[tt.jsx("span",{className:"titulo",children:p.name}),tt.jsx("br",{}),tt.jsxs("span",{className:"meta",children:[p.parts.length," peças · ",new Date(p.savedAt).toLocaleDateString("pt-BR")]})]}),tt.jsxs("span",{className:"acoes-item",children:[tt.jsx("button",{className:"botao",onClick:()=>o(p.name),children:Jt.livre.abrir}),tt.jsx(eS,{className:"botao",label:Jt.livre.apagar,question:Jt.livre.confirmarApagar,onConfirm:()=>c(p.name),children:tt.jsx("span",{className:"icone",children:"🗑️"})})]})]},p.name))]}),tt.jsx("div",{className:"rodape",children:tt.jsx("button",{className:"link",onClick:u,children:Jt.livre.cancelar})})]})})}const Jx={move:{icon:"✋",label:Jt.hud.mover},crank:{icon:"🎡",label:Jt.hud.manivela},belt:{icon:"🔗",label:Jt.hud.correia},delete:{icon:"🗑️",label:Jt.hud.apagar}};function IC({soundOn:s,empty:t,actions:n}){const[a,o]=be.useState(!1),c=be.useRef(null);be.useEffect(()=>{if(!a)return;const h=m=>{c.current?.contains(m.target)||o(!1)};return window.addEventListener("pointerdown",h),()=>window.removeEventListener("pointerdown",h)},[a]);const u=h=>()=>{o(!1),h()};return tt.jsxs("div",{className:"menu",ref:c,children:[tt.jsx("button",{className:"redondo",onClick:()=>o(!a),"aria-expanded":a,"aria-label":Jt.hud.menu,title:Jt.hud.menu,children:tt.jsx("span",{className:"icone",children:"☰"})}),a&&tt.jsxs("div",{className:"menu-lista",children:[tt.jsxs("button",{className:"menu-item",onClick:u(n.onMenu),children:[tt.jsx("span",{className:"icone",children:"📚"})," ",Jt.hud.menuPrincipal]}),n.onSave&&tt.jsxs("button",{className:"menu-item",onClick:u(n.onSave),disabled:t,children:[tt.jsx("span",{className:"icone",children:"💾"})," ",Jt.hud.salvar]}),n.onOpen&&tt.jsxs("button",{className:"menu-item",onClick:u(n.onOpen),children:[tt.jsx("span",{className:"icone",children:"📂"})," ",Jt.hud.abrir]}),n.onClear&&tt.jsxs(eS,{className:"menu-item",question:Jt.hud.confirmarLimpar,onConfirm:u(n.onClear),disabled:t,children:[tt.jsx("span",{className:"icone",children:"🧹"})," ",Jt.hud.limpar]}),tt.jsxs("button",{className:"menu-item",onClick:n.onToggleSound,"aria-pressed":s,children:[tt.jsx("span",{className:"icone",children:s?"🔊":"🔇"})," ",Jt.hud.som," ",s?Jt.hud.ligado:Jt.hud.desligado]})]})]})}function BC({tools:s,current:t,onTool:n}){return s.length===0?null:tt.jsx("div",{className:"ferramentas",role:"toolbar","aria-label":Jt.hud.ferramentas,children:["move",...s].map(a=>{const o=t===a;return tt.jsxs("button",{className:`ferramenta ${o?"ativo":""} ${a==="delete"?"perigo":""}`,onClick:()=>n(o?"move":a),"aria-pressed":o,children:[tt.jsx("span",{className:"icone",children:Jx[a].icon}),Jx[a].label]},a)})})}function FC({onFrame:s}){return tt.jsx("button",{className:"redondo",onClick:s,"aria-label":Jt.hud.enquadrar,title:Jt.hud.enquadrar,children:tt.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24","aria-hidden":!0,children:[tt.jsx("path",{d:"M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round"}),tt.jsx("circle",{cx:"12",cy:"12",r:"2.6",fill:"currentColor"})]})})}function HC({state:s,onTogglePlay:t,onSpeed:n}){const a=s.hasCrank&&!s.jammed,o=s.playing&&a;return tt.jsxs("div",{className:"tocador",children:[tt.jsxs("button",{className:`tocar ${a?"":"apagado"}`,onClick:t,children:[tt.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20","aria-hidden":!0,children:tt.jsx("path",{d:o?"M5 3h4v14H5zM11 3h4v14h-4z":"M5 2.5v15l12-7.5z",fill:"currentColor"})}),o?Jt.hud.pausar:Jt.hud.brincar]}),o&&tt.jsxs("label",{className:"velocidade",children:[tt.jsx("span",{"aria-hidden":!0,children:"🐢"}),tt.jsx("input",{type:"range",min:xb,max:yb,step:.1,value:s.speed,onChange:c=>n(Number(c.target.value)),"aria-label":Jt.hud.velocidade}),tt.jsx("span",{"aria-hidden":!0,children:"🐇"})]})]})}function GC({state:s,open:t,onOpen:n,hasNext:a,onRestart:o,onNext:c,onExit:u}){const[h,m]=be.useState(!1);return be.useEffect(()=>m(!1),[s.lesson.id]),s.completed?tt.jsxs("div",{className:"painel-licao pronto",children:[tt.jsx("strong",{children:s.alreadyDone?Jt.licao.jaFeita:Jt.licao.conseguiu}),tt.jsxs("div",{className:"acoes",children:[tt.jsx("button",{className:"botao",onClick:o,children:Jt.licao.recomecar}),tt.jsx("button",{className:`botao ${a?"":"destaque"}`,onClick:u,children:Jt.licao.sair}),a&&tt.jsx("button",{className:"botao destaque",onClick:c,children:Jt.licao.proxima})]})]}):t?tt.jsxs("div",{className:"painel-licao",children:[tt.jsx("button",{className:"fechar",onClick:()=>n(!1),"aria-label":Jt.licao.minimizar,children:"✕"}),tt.jsx("span",{className:"rotulo-secao",children:Jt.licao.objetivo}),tt.jsx("h2",{children:s.lesson.titulo}),tt.jsx("p",{children:s.lesson.explicacao}),h&&tt.jsxs("div",{className:"dica",children:["💡 ",s.lesson.dica]}),tt.jsxs("div",{className:"acoes",children:[!h&&tt.jsxs("button",{className:"botao",onClick:()=>m(!0),children:["💡 ",Jt.licao.verDica]}),tt.jsx("button",{className:"botao",onClick:o,children:Jt.licao.recomecar})]})]}):tt.jsxs("button",{className:"etiqueta",onClick:()=>n(!0),"aria-expanded":!1,children:[tt.jsx("span",{className:"rotulo-secao",children:Jt.licao.objetivo})," ",s.lesson.titulo]})}function VC(){return(/iPhone|iPad/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)&&!window.matchMedia("(display-mode: standalone)").matches}function kC({onLesson:s,onFreeMode:t,onClose:n,canClose:a}){const o=Nn.completedLessons(),c=Qy(),u=hC(o,c);return tt.jsx("div",{className:"tela",children:tt.jsxs("div",{className:"cartao largo",children:[tt.jsxs("div",{className:"topo",children:[tt.jsxs("div",{children:[tt.jsxs("h1",{children:[Jt.appName," ",tt.jsx("span",{"aria-hidden":!0,children:"⚙️"})]}),tt.jsx("p",{className:"sub",children:Jt.tagline})]}),a&&tt.jsx("button",{className:"link",onClick:n,children:Jt.menu.voltar})]}),tt.jsxs("div",{className:"acoes",children:[tt.jsxs("button",{className:"botao destaque",onClick:()=>s(c.id),children:[tt.jsx("span",{className:"icone",children:"📅"}),tt.jsxs("span",{children:[Jt.menu.licaoDoDia,": ",c.titulo]})]}),tt.jsxs("button",{className:"botao",onClick:t,children:[tt.jsx("span",{className:"icone",children:"🧰"}),tt.jsx("span",{children:Jt.menu.modoLivre})]})]}),tt.jsx("div",{className:"lista",children:ta.map((h,m)=>{const p=o.includes(h.id),g=u.has(h.id);return tt.jsxs("button",{className:`item-lista ${g?"":"bloqueado"}`,onClick:()=>g&&s(h.id),disabled:!g,children:[tt.jsxs("span",{children:[tt.jsxs("span",{className:"titulo",children:[m+1,". ",h.titulo]}),tt.jsx("br",{}),tt.jsx("span",{className:"meta",children:p?Jt.menu.concluida:g?h.explicacao.slice(0,52)+"…":Jt.menu.bloqueada})]}),h.id===c.id&&tt.jsx("span",{className:"emblema hoje",children:Jt.menu.hoje}),p&&tt.jsx("span",{className:"emblema",children:"✓"})]},h.id)})}),VC()&&tt.jsx("p",{className:"aviso",children:Jt.dicas.instalar})]})})}const XC=La(32);function WC({spec:s}){const t=qC(s),n=14+18*(t/XC),a=t*1.04;return tt.jsx("svg",{width:n,height:n,viewBox:`${-a} ${-a} ${a*2} ${a*2}`,"aria-hidden":!0,children:YC(s)})}function qC(s){switch(s.kind){case"spur":return La(s.teeth);case"compound":return La(Math.max(s.bottomTeeth,s.topTeeth));case"bevel":return La(s.inTeeth);case"pulley":return s.radius*1.12;case"gearPulley":return Math.max(La(s.teeth),s.pulleyRadius*1.12);default:return 1}}function YC(s){switch(s.kind){case"spur":return tt.jsx(Sl,{teeth:s.teeth,color:"#6f8aa5"});case"compound":{const t=tt.jsx(Sl,{teeth:s.bottomTeeth,color:"#d95f14"},"bottom"),n=tt.jsx(Sl,{teeth:s.topTeeth,color:"#ffb184"},"top");return s.bottomTeeth>s.topTeeth?[t,n]:[n,t]}case"bevel":return tt.jsx(Sl,{teeth:s.inTeeth,color:en.bevel});case"pulley":return tt.jsx(jx,{radius:s.radius});case"gearPulley":{const t=tt.jsx(Sl,{teeth:s.teeth,color:"#5b3fc4"},"gear"),n=tt.jsx(jx,{radius:s.pulleyRadius},"pulley");return s.pulleyRadius>Ve(s.teeth)?[n,t]:[t,n]}default:return null}}function Sl({teeth:s,color:t}){const n=$y(s).map(a=>`${a.x.toFixed(3)},${a.y.toFixed(3)}`).join(" ");return tt.jsxs(tt.Fragment,{children:[tt.jsx("polygon",{points:n,fill:t}),tt.jsx("circle",{r:Cl(s),fill:"#fff"})]})}function jx({radius:s}){return tt.jsxs(tt.Fragment,{children:[tt.jsx("circle",{r:s*1.12,fill:en.pulley}),tt.jsx("circle",{r:s*.86,fill:"none",stroke:"#fff",strokeWidth:s*.12}),tt.jsx("circle",{r:s*.24,fill:"#fff"})]})}function ZC({allowed:s,onPick:t}){const[n,a]=be.useState(!0),o=s===null?Nx:Nx.filter(c=>s.includes(c.id));return o.length===0?null:n?tt.jsxs("div",{className:"paleta",role:"toolbar","aria-label":Jt.hud.pecas,children:[tt.jsx("div",{className:"pecas",children:o.map(c=>tt.jsxs("button",{className:"peca",onClick:()=>t(c),title:c.hint,"aria-label":`${c.label}, ${c.hint}`,children:[tt.jsx("span",{className:"desenho",children:tt.jsx(WC,{spec:c.spec})}),tt.jsx("span",{className:"rotulo",children:c.label}),c.spec.kind==="compound"&&tt.jsx("span",{className:"hint",children:c.hint})]},c.id))}),tt.jsx("button",{className:"recolher",onClick:()=>a(!1),"aria-label":Jt.hud.esconderPecas,title:Jt.hud.esconderPecas,children:tt.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":!0,children:tt.jsx("path",{d:"M6 3l5 5-5 5",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round"})})})]}):tt.jsxs("button",{className:"redondo rotulado",onClick:()=>a(!0),children:[tt.jsx("span",{className:"icone","aria-hidden":!0,children:"⚙️"}),Jt.hud.pecas]})}function KC({onUnlocked:s}){const[t,n]=be.useState(!1),[a,o]=be.useState(null);async function c(){n(!0),o(null);const h=await Xp.purchase();n(!1),h&&s()}async function u(){n(!0),o(null);const h=await Xp.restore();n(!1),h?s():o(Jt.paywall.semCompra)}return tt.jsx("div",{className:"tela",children:tt.jsxs("div",{className:"cartao",children:[tt.jsx("h1",{children:Jt.paywall.titulo}),tt.jsx("p",{className:"sub",children:Jt.paywall.subtitulo}),tt.jsx("ul",{children:Jt.paywall.bullets.map(h=>tt.jsx("li",{children:h},h))}),tt.jsxs("button",{className:"botao destaque",onClick:c,disabled:t,children:[tt.jsx("span",{className:"icone",children:"🔓"}),tt.jsx("span",{children:t?Jt.paywall.comprando:Jt.paywall.comprar})]}),tt.jsxs("div",{className:"rodape",children:[tt.jsx("span",{className:"meta",children:Jt.paywall.compraUnica}),tt.jsx("button",{className:"link",onClick:u,disabled:t,children:Jt.paywall.restaurar})]}),a&&tt.jsx("p",{className:"aviso",children:a}),tt.jsx("p",{className:"aviso",children:Jt.paywall.aviso})]})})}function JC({message:s,messageKey:t}){const[n,a]=be.useState(!1);return be.useEffect(()=>{if(!s)return;a(!0);const o=window.setTimeout(()=>a(!1),2600);return()=>window.clearTimeout(o)},[s,t]),!n||!s?null:tt.jsx("div",{className:"toast",role:"status",children:s})}function jC(s){const[t,n]=be.useState(!1);be.useEffect(()=>{const a=navigator.serviceWorker;if(!a?.controller)return;const o=()=>n(!0);return a.addEventListener("controllerchange",o),()=>a.removeEventListener("controllerchange",o)},[]),be.useEffect(()=>{t&&s&&window.location.reload()},[t,s])}function QC(s,t,n){be.useLayoutEffect(()=>{const a=s.current;if(!a||!t||!n)return;let o="";const c=window.matchMedia("(orientation: portrait)"),u=()=>{const m={top:0,right:0,bottom:0,left:0};for(const g of a.querySelectorAll("[data-borda]")){const _=g.getBoundingClientRect();if(_.width===0||_.height===0)continue;const v=g.dataset.borda;v==="esquerda"?m.left=Math.max(m.left,_.right):v==="paleta"&&!c.matches?m.right=Math.max(m.right,window.innerWidth-_.left):m.bottom=Math.max(m.bottom,window.innerHeight-_.top)}const p=JSON.stringify(m);p!==o&&(o=p,t.scene.setInsets(m))},h=new ResizeObserver(u);h.observe(a);for(const m of a.querySelectorAll("[data-borda]"))h.observe(m);return u(),()=>h.disconnect()},[s,t,n])}const $C=["crank","belt","delete"];function t3(){const s=be.useRef(null),t=be.useRef(null),n=be.useRef(null),a=be.useRef(null),o=be.useRef(null),[c,u]=be.useState(()=>Xp.isUnlocked()),[h,m]=be.useState(!1),[p,g]=be.useState(null),[_,v]=be.useState("menu"),[x,b]=be.useState("free"),[w,M]=be.useState(null),[S,B]=be.useState(null),[N,A]=be.useState([]),[I,L]=be.useState(()=>Nn.settings().soundOn),[P,T]=be.useState(!0);jC(!c||_==="menu"&&S===null),QC(t,n.current,h&&_==="play"),be.useEffect(()=>{if(!c||!s.current||n.current)return;const Y=new LC(s.current),mt=new pC(Y),bt=new q2(Y);Y.onAssemblyChanged=()=>{mt.check(),bt.autosave()},mt.onStateChange=M,n.current=Y,a.current=mt,o.current=bt;const U=Y.subscribe(g),j=new X2(Y);return g(Y.getState()),m(!0),()=>{U(),j.dispose(),Y.dispose(),n.current=null,a.current=null,o.current=null,m(!1)}},[c]),be.useEffect(()=>{if(!p)return;const Y=_==="play"&&p.playing&&p.hasCrank&&!p.jammed;ys.setPurr(Y?p.speed:0)},[p,_,I]),be.useEffect(()=>()=>ys.stopPurr(),[]);const O=be.useCallback(Y=>{o.current?.leave(),a.current?.load(Y),T(!0),b("lesson"),v("play")},[]),X=be.useCallback(()=>{a.current?.exit(),o.current?.enter(),M(null),b("free"),v("play")},[]),G=be.useCallback(Y=>{T(!1),n.current?.spawn(Y.spec)&&ys.click(700)},[]),Z=be.useMemo(()=>x==="free"?$C:w?.lesson.ferramentas??[],[x,w?.lesson.ferramentas]),ut=be.useMemo(()=>x==="free"?null:w?.lesson.pecasDisponiveis??[],[x,w?.lesson.pecasDisponiveis]);function dt(){const Y=!I;L(Y),ys.setEnabled(Y),Nn.saveSettings({...Nn.settings(),soundOn:Y}),Y&&ys.click()}function J(Y){A(o.current?.list()??[]),B(Y)}if(!c)return tt.jsx(KC,{onUnlocked:()=>u(!0)});const z=n.current;function F(){!z||!p||(p.hasCrank?p.jammed||z.setPlaying(!p.playing):z.toast(Jt.hud.faltaManivela))}return tt.jsxs(tt.Fragment,{children:[tt.jsx("div",{className:"palco",ref:s,onPointerDown:()=>T(!1)}),h&&z&&p&&_==="play"&&tt.jsxs("div",{className:`ui ${p.dragging?"arrastando":""}`,ref:t,children:[tt.jsxs("div",{className:"lateral","data-borda":"esquerda",children:[tt.jsx(IC,{soundOn:I,empty:p.partCount===0,actions:{onMenu:()=>v("menu"),onToggleSound:dt,...x==="free"&&{onClear:()=>z.clear(),onSave:()=>J("save"),onOpen:()=>J("open")}}}),tt.jsx(BC,{tools:Z,current:p.tool,onTool:Y=>z.setTool(Y)}),tt.jsx(FC,{onFrame:()=>z.scene.center()})]}),tt.jsxs("div",{className:"alto",children:[x==="lesson"&&w&&tt.jsx(GC,{state:w,open:P,onOpen:T,hasNext:a.current?.next()!==null,onRestart:()=>a.current?.restart(),onNext:()=>{const Y=a.current?.next();Y&&O(Y.id)},onExit:()=>v("menu")}),p.jammed&&!(x==="lesson"&&P)&&tt.jsxs("div",{className:"faixa travou",role:"alert",children:[tt.jsx("strong",{children:Jt.travou.titulo}),tt.jsx("small",{children:Jt.travou.motivo})]}),x==="free"&&p.partCount===0&&tt.jsxs("div",{className:"faixa",children:[tt.jsx("strong",{children:Jt.dicas.comecar}),tt.jsx("small",{children:Jt.dicas.gestos})]}),x==="free"&&p.partCount>1&&!p.hasCrank&&p.tool!=="crank"&&tt.jsx("div",{className:"faixa",children:tt.jsx("strong",{children:Jt.dicas.manivela})})]}),tt.jsx("div",{className:"base","data-borda":"base",children:tt.jsx(HC,{state:p,onTogglePlay:F,onSpeed:Y=>z.setSpeed(Y)})}),tt.jsx("div",{className:"lado-pecas","data-borda":"paleta",children:tt.jsx(ZC,{allowed:ut,onPick:G})})]}),p&&tt.jsx(JC,{message:p.message,messageKey:p.messageKey}),_==="menu"&&tt.jsx(kC,{onLesson:O,onFreeMode:X,onClose:()=>v("play"),canClose:h&&(x==="free"?!0:w!==null)}),S&&tt.jsx(zC,{mode:S,builds:N,suggestedName:o.current?.suggestName()??"Máquina 1",onSave:Y=>{o.current?.save(Y),B(null)},onOpen:Y=>{o.current?.open(Y),B(null)},onDelete:Y=>{o.current?.remove(Y),A(o.current?.list()??[])},onClose:()=>B(null)})]})}const nS=document.getElementById("root");if(!nS)throw new Error("#root não encontrado");pb.createRoot(nS).render(tt.jsx(be.StrictMode,{children:tt.jsx(t3,{})}));
