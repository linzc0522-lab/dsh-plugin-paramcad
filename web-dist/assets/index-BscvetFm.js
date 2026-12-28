(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function Xg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Yu={exports:{}},Ya={},Ku={exports:{}},St={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xm;function Mx(){if(xm)return St;xm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),x=Symbol.iterator;function S(B){return B===null||typeof B!="object"?null:(B=x&&B[x]||B["@@iterator"],typeof B=="function"?B:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,w={};function M(B,Q,ee){this.props=B,this.context=Q,this.refs=w,this.updater=ee||y}M.prototype.isReactComponent={},M.prototype.setState=function(B,Q){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,Q,"setState")},M.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function g(){}g.prototype=M.prototype;function D(B,Q,ee){this.props=B,this.context=Q,this.refs=w,this.updater=ee||y}var N=D.prototype=new g;N.constructor=D,b(N,M.prototype),N.isPureReactComponent=!0;var R=Array.isArray,O=Object.prototype.hasOwnProperty,L={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function z(B,Q,ee){var X,se={},ae=null,he=null;if(Q!=null)for(X in Q.ref!==void 0&&(he=Q.ref),Q.key!==void 0&&(ae=""+Q.key),Q)O.call(Q,X)&&!k.hasOwnProperty(X)&&(se[X]=Q[X]);var Se=arguments.length-2;if(Se===1)se.children=ee;else if(1<Se){for(var Pe=Array(Se),Ge=0;Ge<Se;Ge++)Pe[Ge]=arguments[Ge+2];se.children=Pe}if(B&&B.defaultProps)for(X in Se=B.defaultProps,Se)se[X]===void 0&&(se[X]=Se[X]);return{$$typeof:s,type:B,key:ae,ref:he,props:se,_owner:L.current}}function E(B,Q){return{$$typeof:s,type:B.type,key:Q,ref:B.ref,props:B.props,_owner:B._owner}}function T(B){return typeof B=="object"&&B!==null&&B.$$typeof===s}function U(B){var Q={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(ee){return Q[ee]})}var j=/\/+/g;function Z(B,Q){return typeof B=="object"&&B!==null&&B.key!=null?U(""+B.key):Q.toString(36)}function le(B,Q,ee,X,se){var ae=typeof B;(ae==="undefined"||ae==="boolean")&&(B=null);var he=!1;if(B===null)he=!0;else switch(ae){case"string":case"number":he=!0;break;case"object":switch(B.$$typeof){case s:case e:he=!0}}if(he)return he=B,se=se(he),B=X===""?"."+Z(he,0):X,R(se)?(ee="",B!=null&&(ee=B.replace(j,"$&/")+"/"),le(se,Q,ee,"",function(Ge){return Ge})):se!=null&&(T(se)&&(se=E(se,ee+(!se.key||he&&he.key===se.key?"":(""+se.key).replace(j,"$&/")+"/")+B)),Q.push(se)),1;if(he=0,X=X===""?".":X+":",R(B))for(var Se=0;Se<B.length;Se++){ae=B[Se];var Pe=X+Z(ae,Se);he+=le(ae,Q,ee,Pe,se)}else if(Pe=S(B),typeof Pe=="function")for(B=Pe.call(B),Se=0;!(ae=B.next()).done;)ae=ae.value,Pe=X+Z(ae,Se++),he+=le(ae,Q,ee,Pe,se);else if(ae==="object")throw Q=String(B),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return he}function pe(B,Q,ee){if(B==null)return B;var X=[],se=0;return le(B,X,"","",function(ae){return Q.call(ee,ae,se++)}),X}function re(B){if(B._status===-1){var Q=B._result;Q=Q(),Q.then(function(ee){(B._status===0||B._status===-1)&&(B._status=1,B._result=ee)},function(ee){(B._status===0||B._status===-1)&&(B._status=2,B._result=ee)}),B._status===-1&&(B._status=0,B._result=Q)}if(B._status===1)return B._result.default;throw B._result}var _e={current:null},H={transition:null},q={ReactCurrentDispatcher:_e,ReactCurrentBatchConfig:H,ReactCurrentOwner:L};function de(){throw Error("act(...) is not supported in production builds of React.")}return St.Children={map:pe,forEach:function(B,Q,ee){pe(B,function(){Q.apply(this,arguments)},ee)},count:function(B){var Q=0;return pe(B,function(){Q++}),Q},toArray:function(B){return pe(B,function(Q){return Q})||[]},only:function(B){if(!T(B))throw Error("React.Children.only expected to receive a single React element child.");return B}},St.Component=M,St.Fragment=t,St.Profiler=a,St.PureComponent=D,St.StrictMode=r,St.Suspense=f,St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q,St.act=de,St.cloneElement=function(B,Q,ee){if(B==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+B+".");var X=b({},B.props),se=B.key,ae=B.ref,he=B._owner;if(Q!=null){if(Q.ref!==void 0&&(ae=Q.ref,he=L.current),Q.key!==void 0&&(se=""+Q.key),B.type&&B.type.defaultProps)var Se=B.type.defaultProps;for(Pe in Q)O.call(Q,Pe)&&!k.hasOwnProperty(Pe)&&(X[Pe]=Q[Pe]===void 0&&Se!==void 0?Se[Pe]:Q[Pe])}var Pe=arguments.length-2;if(Pe===1)X.children=ee;else if(1<Pe){Se=Array(Pe);for(var Ge=0;Ge<Pe;Ge++)Se[Ge]=arguments[Ge+2];X.children=Se}return{$$typeof:s,type:B.type,key:se,ref:ae,props:X,_owner:he}},St.createContext=function(B){return B={$$typeof:c,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},B.Provider={$$typeof:l,_context:B},B.Consumer=B},St.createElement=z,St.createFactory=function(B){var Q=z.bind(null,B);return Q.type=B,Q},St.createRef=function(){return{current:null}},St.forwardRef=function(B){return{$$typeof:d,render:B}},St.isValidElement=T,St.lazy=function(B){return{$$typeof:_,_payload:{_status:-1,_result:B},_init:re}},St.memo=function(B,Q){return{$$typeof:p,type:B,compare:Q===void 0?null:Q}},St.startTransition=function(B){var Q=H.transition;H.transition={};try{B()}finally{H.transition=Q}},St.unstable_act=de,St.useCallback=function(B,Q){return _e.current.useCallback(B,Q)},St.useContext=function(B){return _e.current.useContext(B)},St.useDebugValue=function(){},St.useDeferredValue=function(B){return _e.current.useDeferredValue(B)},St.useEffect=function(B,Q){return _e.current.useEffect(B,Q)},St.useId=function(){return _e.current.useId()},St.useImperativeHandle=function(B,Q,ee){return _e.current.useImperativeHandle(B,Q,ee)},St.useInsertionEffect=function(B,Q){return _e.current.useInsertionEffect(B,Q)},St.useLayoutEffect=function(B,Q){return _e.current.useLayoutEffect(B,Q)},St.useMemo=function(B,Q){return _e.current.useMemo(B,Q)},St.useReducer=function(B,Q,ee){return _e.current.useReducer(B,Q,ee)},St.useRef=function(B){return _e.current.useRef(B)},St.useState=function(B){return _e.current.useState(B)},St.useSyncExternalStore=function(B,Q,ee){return _e.current.useSyncExternalStore(B,Q,ee)},St.useTransition=function(){return _e.current.useTransition()},St.version="18.3.1",St}var vm;function Th(){return vm||(vm=1,Ku.exports=Mx()),Ku.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ym;function Ex(){if(ym)return Ya;ym=1;var s=Th(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(d,f,p){var _,x={},S=null,y=null;p!==void 0&&(S=""+p),f.key!==void 0&&(S=""+f.key),f.ref!==void 0&&(y=f.ref);for(_ in f)r.call(f,_)&&!l.hasOwnProperty(_)&&(x[_]=f[_]);if(d&&d.defaultProps)for(_ in f=d.defaultProps,f)x[_]===void 0&&(x[_]=f[_]);return{$$typeof:e,type:d,key:S,ref:y,props:x,_owner:a.current}}return Ya.Fragment=t,Ya.jsx=c,Ya.jsxs=c,Ya}var Sm;function wx(){return Sm||(Sm=1,Yu.exports=Ex()),Yu.exports}var h=wx(),we=Th();const Ql=Xg(we);var Sl={},Zu={exports:{}},Fn={},Ju={exports:{}},Qu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mm;function bx(){return Mm||(Mm=1,(function(s){function e(H,q){var de=H.length;H.push(q);e:for(;0<de;){var B=de-1>>>1,Q=H[B];if(0<a(Q,q))H[B]=q,H[de]=Q,de=B;else break e}}function t(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var q=H[0],de=H.pop();if(de!==q){H[0]=de;e:for(var B=0,Q=H.length,ee=Q>>>1;B<ee;){var X=2*(B+1)-1,se=H[X],ae=X+1,he=H[ae];if(0>a(se,de))ae<Q&&0>a(he,se)?(H[B]=he,H[ae]=de,B=ae):(H[B]=se,H[X]=de,B=X);else if(ae<Q&&0>a(he,de))H[B]=he,H[ae]=de,B=ae;else break e}}return q}function a(H,q){var de=H.sortIndex-q.sortIndex;return de!==0?de:H.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,d=c.now();s.unstable_now=function(){return c.now()-d}}var f=[],p=[],_=1,x=null,S=3,y=!1,b=!1,w=!1,M=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(H){for(var q=t(p);q!==null;){if(q.callback===null)r(p);else if(q.startTime<=H)r(p),q.sortIndex=q.expirationTime,e(f,q);else break;q=t(p)}}function R(H){if(w=!1,N(H),!b)if(t(f)!==null)b=!0,re(O);else{var q=t(p);q!==null&&_e(R,q.startTime-H)}}function O(H,q){b=!1,w&&(w=!1,g(z),z=-1),y=!0;var de=S;try{for(N(q),x=t(f);x!==null&&(!(x.expirationTime>q)||H&&!U());){var B=x.callback;if(typeof B=="function"){x.callback=null,S=x.priorityLevel;var Q=B(x.expirationTime<=q);q=s.unstable_now(),typeof Q=="function"?x.callback=Q:x===t(f)&&r(f),N(q)}else r(f);x=t(f)}if(x!==null)var ee=!0;else{var X=t(p);X!==null&&_e(R,X.startTime-q),ee=!1}return ee}finally{x=null,S=de,y=!1}}var L=!1,k=null,z=-1,E=5,T=-1;function U(){return!(s.unstable_now()-T<E)}function j(){if(k!==null){var H=s.unstable_now();T=H;var q=!0;try{q=k(!0,H)}finally{q?Z():(L=!1,k=null)}}else L=!1}var Z;if(typeof D=="function")Z=function(){D(j)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,pe=le.port2;le.port1.onmessage=j,Z=function(){pe.postMessage(null)}}else Z=function(){M(j,0)};function re(H){k=H,L||(L=!0,Z())}function _e(H,q){z=M(function(){H(s.unstable_now())},q)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(H){H.callback=null},s.unstable_continueExecution=function(){b||y||(b=!0,re(O))},s.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<H?Math.floor(1e3/H):5},s.unstable_getCurrentPriorityLevel=function(){return S},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(H){switch(S){case 1:case 2:case 3:var q=3;break;default:q=S}var de=S;S=q;try{return H()}finally{S=de}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(H,q){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var de=S;S=H;try{return q()}finally{S=de}},s.unstable_scheduleCallback=function(H,q,de){var B=s.unstable_now();switch(typeof de=="object"&&de!==null?(de=de.delay,de=typeof de=="number"&&0<de?B+de:B):de=B,H){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=de+Q,H={id:_++,callback:q,priorityLevel:H,startTime:de,expirationTime:Q,sortIndex:-1},de>B?(H.sortIndex=de,e(p,H),t(f)===null&&H===t(p)&&(w?(g(z),z=-1):w=!0,_e(R,de-B))):(H.sortIndex=Q,e(f,H),b||y||(b=!0,re(O))),H},s.unstable_shouldYield=U,s.unstable_wrapCallback=function(H){var q=S;return function(){var de=S;S=q;try{return H.apply(this,arguments)}finally{S=de}}}})(Qu)),Qu}var Em;function Tx(){return Em||(Em=1,Ju.exports=bx()),Ju.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wm;function Cx(){if(wm)return Fn;wm=1;var s=Th(),e=Tx();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},x={};function S(n){return f.call(x,n)?!0:f.call(_,n)?!1:p.test(n)?x[n]=!0:(_[n]=!0,!1)}function y(n,i,o,u){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function b(n,i,o,u){if(i===null||typeof i>"u"||y(n,i,o,u))return!0;if(u)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,o,u,m,v,C){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=m,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=v,this.removeEmptyString=C}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){M[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];M[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){M[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){M[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){M[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){M[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){M[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){M[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){M[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var g=/[\-:]([a-z])/g;function D(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(g,D);M[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(g,D);M[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(g,D);M[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){M[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),M.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){M[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,o,u){var m=M.hasOwnProperty(i)?M[i]:null;(m!==null?m.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(b(i,o,m,u)&&(o=null),u||m===null?S(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):m.mustUseProperty?n[m.propertyName]=o===null?m.type===3?!1:"":o:(i=m.attributeName,u=m.attributeNamespace,o===null?n.removeAttribute(i):(m=m.type,o=m===3||m===4&&o===!0?"":""+o,u?n.setAttributeNS(u,i,o):n.setAttribute(i,o))))}var R=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),L=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),z=Symbol.for("react.strict_mode"),E=Symbol.for("react.profiler"),T=Symbol.for("react.provider"),U=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),re=Symbol.for("react.lazy"),_e=Symbol.for("react.offscreen"),H=Symbol.iterator;function q(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var de=Object.assign,B;function Q(n){if(B===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);B=i&&i[1]||""}return`
`+B+n}var ee=!1;function X(n,i){if(!n||ee)return"";ee=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(oe){var u=oe}Reflect.construct(n,[],i)}else{try{i.call()}catch(oe){u=oe}n.call(i.prototype)}else{try{throw Error()}catch(oe){u=oe}n()}}catch(oe){if(oe&&u&&typeof oe.stack=="string"){for(var m=oe.stack.split(`
`),v=u.stack.split(`
`),C=m.length-1,F=v.length-1;1<=C&&0<=F&&m[C]!==v[F];)F--;for(;1<=C&&0<=F;C--,F--)if(m[C]!==v[F]){if(C!==1||F!==1)do if(C--,F--,0>F||m[C]!==v[F]){var V=`
`+m[C].replace(" at new "," at ");return n.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",n.displayName)),V}while(1<=C&&0<=F);break}}}finally{ee=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?Q(n):""}function se(n){switch(n.tag){case 5:return Q(n.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return n=X(n.type,!1),n;case 11:return n=X(n.type.render,!1),n;case 1:return n=X(n.type,!0),n;default:return""}}function ae(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case k:return"Fragment";case L:return"Portal";case E:return"Profiler";case z:return"StrictMode";case Z:return"Suspense";case le:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case U:return(n.displayName||"Context")+".Consumer";case T:return(n._context.displayName||"Context")+".Provider";case j:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case pe:return i=n.displayName||null,i!==null?i:ae(n.type)||"Memo";case re:i=n._payload,n=n._init;try{return ae(n(i))}catch{}}return null}function he(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ae(i);case 8:return i===z?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Se(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Pe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ge(n){var i=Pe(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var m=o.get,v=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return m.call(this)},set:function(C){u=""+C,v.call(this,C)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return u},setValue:function(C){u=""+C},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Fe(n){n._valueTracker||(n._valueTracker=Ge(n))}function tt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),u="";return n&&(u=Pe(n)?n.checked?"true":"false":n.value),n=u,n!==o?(i.setValue(n),!0):!1}function pt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function W(n,i){var o=i.checked;return de({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function ve(n,i){var o=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;o=Se(i.value!=null?i.value:o),n._wrapperState={initialChecked:u,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ee(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function Re(n,i){Ee(n,i);var o=Se(i.value),u=i.type;if(o!=null)u==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Ye(n,i.type,o):i.hasOwnProperty("defaultValue")&&Ye(n,i.type,Se(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function be(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Ye(n,i,o){(i!=="number"||pt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Ie=Array.isArray;function I(n,i,o,u){if(n=n.options,i){i={};for(var m=0;m<o.length;m++)i["$"+o[m]]=!0;for(o=0;o<n.length;o++)m=i.hasOwnProperty("$"+n[o].value),n[o].selected!==m&&(n[o].selected=m),m&&u&&(n[o].defaultSelected=!0)}else{for(o=""+Se(o),i=null,m=0;m<n.length;m++){if(n[m].value===o){n[m].selected=!0,u&&(n[m].defaultSelected=!0);return}i!==null||n[m].disabled||(i=n[m])}i!==null&&(i.selected=!0)}}function A(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return de({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function te(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Ie(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Se(o)}}function ge(n,i){var o=Se(i.value),u=Se(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),u!=null&&(n.defaultValue=""+u)}function ye(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function me(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function We(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?me(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ke,je=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,u,m){MSApp.execUnsafeLocalFunction(function(){return n(i,o,u,m)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(ke=ke||document.createElement("div"),ke.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=ke.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ut(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Te={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ve=["Webkit","ms","Moz","O"];Object.keys(Te).forEach(function(n){Ve.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Te[i]=Te[n]})});function it(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Te.hasOwnProperty(n)&&Te[n]?(""+i).trim():i+"px"}function st(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var u=o.indexOf("--")===0,m=it(o,i[o],u);o==="float"&&(o="cssFloat"),u?n.setProperty(o,m):n[o]=m}}var $e=de({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yt(n,i){if(i){if($e[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ht(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lt=null;function $(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ue=null,fe=null,xe=null;function Be(n){if(n=Ia(n)){if(typeof Ue!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Uo(i),Ue(n.stateNode,n.type,i))}}function ze(n){fe?xe?xe.push(n):xe=[n]:fe=n}function ft(){if(fe){var n=fe,i=xe;if(xe=fe=null,Be(n),i)for(n=0;n<i.length;n++)Be(i[n])}}function Bt(n,i){return n(i)}function Jt(){}var bt=!1;function Nn(n,i,o){if(bt)return n(i,o);bt=!0;try{return Bt(n,i,o)}finally{bt=!1,(fe!==null||xe!==null)&&(Jt(),ft())}}function Mn(n,i){var o=n.stateNode;if(o===null)return null;var u=Uo(o);if(u===null)return null;o=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var ps=!1;if(d)try{var ir={};Object.defineProperty(ir,"passive",{get:function(){ps=!0}}),window.addEventListener("test",ir,ir),window.removeEventListener("test",ir,ir)}catch{ps=!1}function Ii(n,i,o,u,m,v,C,F,V){var oe=Array.prototype.slice.call(arguments,3);try{i.apply(o,oe)}catch(Ce){this.onError(Ce)}}var ki=!1,Fr=null,Or=!1,rr=null,go={onError:function(n){ki=!0,Fr=n}};function ms(n,i,o,u,m,v,C,F,V){ki=!1,Fr=null,Ii.apply(go,arguments)}function _o(n,i,o,u,m,v,C,F,V){if(ms.apply(this,arguments),ki){if(ki){var oe=Fr;ki=!1,Fr=null}else throw Error(t(198));Or||(Or=!0,rr=oe)}}function Ti(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function xo(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function vo(n){if(Ti(n)!==n)throw Error(t(188))}function _c(n){var i=n.alternate;if(!i){if(i=Ti(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,u=i;;){var m=o.return;if(m===null)break;var v=m.alternate;if(v===null){if(u=m.return,u!==null){o=u;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===o)return vo(m),n;if(v===u)return vo(m),i;v=v.sibling}throw Error(t(188))}if(o.return!==u.return)o=m,u=v;else{for(var C=!1,F=m.child;F;){if(F===o){C=!0,o=m,u=v;break}if(F===u){C=!0,u=m,o=v;break}F=F.sibling}if(!C){for(F=v.child;F;){if(F===o){C=!0,o=v,u=m;break}if(F===u){C=!0,u=v,o=m;break}F=F.sibling}if(!C)throw Error(t(189))}}if(o.alternate!==u)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function P(n){return n=_c(n),n!==null?Y(n):null}function Y(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Y(n);if(i!==null)return i;n=n.sibling}return null}var ce=e.unstable_scheduleCallback,ue=e.unstable_cancelCallback,K=e.unstable_shouldYield,Le=e.unstable_requestPaint,Ne=e.unstable_now,Je=e.unstable_getCurrentPriorityLevel,Ke=e.unstable_ImmediatePriority,lt=e.unstable_UserBlockingPriority,dt=e.unstable_NormalPriority,Qe=e.unstable_LowPriority,wt=e.unstable_IdlePriority,Dt=null,Et=null;function fn(n){if(Et&&typeof Et.onCommitFiberRoot=="function")try{Et.onCommitFiberRoot(Dt,n,void 0,(n.current.flags&128)===128)}catch{}}var mt=Math.clz32?Math.clz32:Rt,nt=Math.log,di=Math.LN2;function Rt(n){return n>>>=0,n===0?32:31-(nt(n)/di|0)|0}var pn=64,hi=4194304;function Qt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ci(n,i){var o=n.pendingLanes;if(o===0)return 0;var u=0,m=n.suspendedLanes,v=n.pingedLanes,C=o&268435455;if(C!==0){var F=C&~m;F!==0?u=Qt(F):(v&=C,v!==0&&(u=Qt(v)))}else C=o&~m,C!==0?u=Qt(C):v!==0&&(u=Qt(v));if(u===0)return 0;if(i!==0&&i!==u&&(i&m)===0&&(m=u&-u,v=i&-i,m>=v||m===16&&(v&4194240)!==0))return i;if((u&4)!==0&&(u|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)o=31-mt(i),m=1<<o,u|=n[o],i&=~m;return u}function Ft(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Kn(n,i){for(var o=n.suspendedLanes,u=n.pingedLanes,m=n.expirationTimes,v=n.pendingLanes;0<v;){var C=31-mt(v),F=1<<C,V=m[C];V===-1?((F&o)===0||(F&u)!==0)&&(m[C]=Ft(F,i)):V<=i&&(n.expiredLanes|=F),v&=~F}}function Ui(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function En(){var n=pn;return pn<<=1,(pn&4194240)===0&&(pn=64),n}function Zn(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Pn(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-mt(i),n[i]=o}function yo(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<o;){var m=31-mt(o),v=1<<m;i[m]=0,u[m]=-1,n[m]=-1,o&=~v}}function xc(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var u=31-mt(o),m=1<<u;m&i|n[u]&i&&(n[u]|=i),o&=~m}}var It=0;function Yh(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Kh,vc,Zh,Jh,Qh,yc=!1,So=[],sr=null,ar=null,or=null,xa=new Map,va=new Map,lr=[],G_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ef(n,i){switch(n){case"focusin":case"focusout":sr=null;break;case"dragenter":case"dragleave":ar=null;break;case"mouseover":case"mouseout":or=null;break;case"pointerover":case"pointerout":xa.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":va.delete(i.pointerId)}}function ya(n,i,o,u,m,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:o,eventSystemFlags:u,nativeEvent:v,targetContainers:[m]},i!==null&&(i=Ia(i),i!==null&&vc(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,m!==null&&i.indexOf(m)===-1&&i.push(m),n)}function W_(n,i,o,u,m){switch(i){case"focusin":return sr=ya(sr,n,i,o,u,m),!0;case"dragenter":return ar=ya(ar,n,i,o,u,m),!0;case"mouseover":return or=ya(or,n,i,o,u,m),!0;case"pointerover":var v=m.pointerId;return xa.set(v,ya(xa.get(v)||null,n,i,o,u,m)),!0;case"gotpointercapture":return v=m.pointerId,va.set(v,ya(va.get(v)||null,n,i,o,u,m)),!0}return!1}function tf(n){var i=zr(n.target);if(i!==null){var o=Ti(i);if(o!==null){if(i=o.tag,i===13){if(i=xo(o),i!==null){n.blockedOn=i,Qh(n.priority,function(){Zh(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Mo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=Mc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var u=new o.constructor(o.type,o);Lt=u,o.target.dispatchEvent(u),Lt=null}else return i=Ia(o),i!==null&&vc(i),n.blockedOn=o,!1;i.shift()}return!0}function nf(n,i,o){Mo(n)&&o.delete(i)}function X_(){yc=!1,sr!==null&&Mo(sr)&&(sr=null),ar!==null&&Mo(ar)&&(ar=null),or!==null&&Mo(or)&&(or=null),xa.forEach(nf),va.forEach(nf)}function Sa(n,i){n.blockedOn===i&&(n.blockedOn=null,yc||(yc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,X_)))}function Ma(n){function i(m){return Sa(m,n)}if(0<So.length){Sa(So[0],n);for(var o=1;o<So.length;o++){var u=So[o];u.blockedOn===n&&(u.blockedOn=null)}}for(sr!==null&&Sa(sr,n),ar!==null&&Sa(ar,n),or!==null&&Sa(or,n),xa.forEach(i),va.forEach(i),o=0;o<lr.length;o++)u=lr[o],u.blockedOn===n&&(u.blockedOn=null);for(;0<lr.length&&(o=lr[0],o.blockedOn===null);)tf(o),o.blockedOn===null&&lr.shift()}var gs=R.ReactCurrentBatchConfig,Eo=!0;function $_(n,i,o,u){var m=It,v=gs.transition;gs.transition=null;try{It=1,Sc(n,i,o,u)}finally{It=m,gs.transition=v}}function q_(n,i,o,u){var m=It,v=gs.transition;gs.transition=null;try{It=4,Sc(n,i,o,u)}finally{It=m,gs.transition=v}}function Sc(n,i,o,u){if(Eo){var m=Mc(n,i,o,u);if(m===null)zc(n,i,u,wo,o),ef(n,u);else if(W_(m,n,i,o,u))u.stopPropagation();else if(ef(n,u),i&4&&-1<G_.indexOf(n)){for(;m!==null;){var v=Ia(m);if(v!==null&&Kh(v),v=Mc(n,i,o,u),v===null&&zc(n,i,u,wo,o),v===m)break;m=v}m!==null&&u.stopPropagation()}else zc(n,i,u,null,o)}}var wo=null;function Mc(n,i,o,u){if(wo=null,n=$(u),n=zr(n),n!==null)if(i=Ti(n),i===null)n=null;else if(o=i.tag,o===13){if(n=xo(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return wo=n,null}function rf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Je()){case Ke:return 1;case lt:return 4;case dt:case Qe:return 16;case wt:return 536870912;default:return 16}default:return 16}}var cr=null,Ec=null,bo=null;function sf(){if(bo)return bo;var n,i=Ec,o=i.length,u,m="value"in cr?cr.value:cr.textContent,v=m.length;for(n=0;n<o&&i[n]===m[n];n++);var C=o-n;for(u=1;u<=C&&i[o-u]===m[v-u];u++);return bo=m.slice(n,1<u?1-u:void 0)}function To(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Co(){return!0}function af(){return!1}function jn(n){function i(o,u,m,v,C){this._reactName=o,this._targetInst=m,this.type=u,this.nativeEvent=v,this.target=C,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(o=n[F],this[F]=o?o(v):v[F]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Co:af,this.isPropagationStopped=af,this}return de(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Co)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Co)},persist:function(){},isPersistent:Co}),i}var _s={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wc=jn(_s),Ea=de({},_s,{view:0,detail:0}),Y_=jn(Ea),bc,Tc,wa,Ao=de({},Ea,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ac,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==wa&&(wa&&n.type==="mousemove"?(bc=n.screenX-wa.screenX,Tc=n.screenY-wa.screenY):Tc=bc=0,wa=n),bc)},movementY:function(n){return"movementY"in n?n.movementY:Tc}}),of=jn(Ao),K_=de({},Ao,{dataTransfer:0}),Z_=jn(K_),J_=de({},Ea,{relatedTarget:0}),Cc=jn(J_),Q_=de({},_s,{animationName:0,elapsedTime:0,pseudoElement:0}),e0=jn(Q_),t0=de({},_s,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),n0=jn(t0),i0=de({},_s,{data:0}),lf=jn(i0),r0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},s0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},a0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function o0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=a0[n])?!!i[n]:!1}function Ac(){return o0}var l0=de({},Ea,{key:function(n){if(n.key){var i=r0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=To(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?s0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ac,charCode:function(n){return n.type==="keypress"?To(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?To(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),c0=jn(l0),u0=de({},Ao,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cf=jn(u0),d0=de({},Ea,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ac}),h0=jn(d0),f0=de({},_s,{propertyName:0,elapsedTime:0,pseudoElement:0}),p0=jn(f0),m0=de({},Ao,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),g0=jn(m0),_0=[9,13,27,32],Rc=d&&"CompositionEvent"in window,ba=null;d&&"documentMode"in document&&(ba=document.documentMode);var x0=d&&"TextEvent"in window&&!ba,uf=d&&(!Rc||ba&&8<ba&&11>=ba),df=" ",hf=!1;function ff(n,i){switch(n){case"keyup":return _0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var xs=!1;function v0(n,i){switch(n){case"compositionend":return pf(i);case"keypress":return i.which!==32?null:(hf=!0,df);case"textInput":return n=i.data,n===df&&hf?null:n;default:return null}}function y0(n,i){if(xs)return n==="compositionend"||!Rc&&ff(n,i)?(n=sf(),bo=Ec=cr=null,xs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return uf&&i.locale!=="ko"?null:i.data;default:return null}}var S0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!S0[n.type]:i==="textarea"}function gf(n,i,o,u){ze(u),i=Lo(i,"onChange"),0<i.length&&(o=new wc("onChange","change",null,o,u),n.push({event:o,listeners:i}))}var Ta=null,Ca=null;function M0(n){If(n,0)}function Ro(n){var i=Es(n);if(tt(i))return n}function E0(n,i){if(n==="change")return i}var _f=!1;if(d){var Nc;if(d){var Pc="oninput"in document;if(!Pc){var xf=document.createElement("div");xf.setAttribute("oninput","return;"),Pc=typeof xf.oninput=="function"}Nc=Pc}else Nc=!1;_f=Nc&&(!document.documentMode||9<document.documentMode)}function vf(){Ta&&(Ta.detachEvent("onpropertychange",yf),Ca=Ta=null)}function yf(n){if(n.propertyName==="value"&&Ro(Ca)){var i=[];gf(i,Ca,n,$(n)),Nn(M0,i)}}function w0(n,i,o){n==="focusin"?(vf(),Ta=i,Ca=o,Ta.attachEvent("onpropertychange",yf)):n==="focusout"&&vf()}function b0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ro(Ca)}function T0(n,i){if(n==="click")return Ro(i)}function C0(n,i){if(n==="input"||n==="change")return Ro(i)}function A0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var fi=typeof Object.is=="function"?Object.is:A0;function Aa(n,i){if(fi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),u=Object.keys(i);if(o.length!==u.length)return!1;for(u=0;u<o.length;u++){var m=o[u];if(!f.call(i,m)||!fi(n[m],i[m]))return!1}return!0}function Sf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Mf(n,i){var o=Sf(n);n=0;for(var u;o;){if(o.nodeType===3){if(u=n+o.textContent.length,n<=i&&u>=i)return{node:o,offset:i-n};n=u}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Sf(o)}}function Ef(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Ef(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function wf(){for(var n=window,i=pt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=pt(n.document)}return i}function Dc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function R0(n){var i=wf(),o=n.focusedElem,u=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&Ef(o.ownerDocument.documentElement,o)){if(u!==null&&Dc(o)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var m=o.textContent.length,v=Math.min(u.start,m);u=u.end===void 0?v:Math.min(u.end,m),!n.extend&&v>u&&(m=u,u=v,v=m),m=Mf(o,v);var C=Mf(o,u);m&&C&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==C.node||n.focusOffset!==C.offset)&&(i=i.createRange(),i.setStart(m.node,m.offset),n.removeAllRanges(),v>u?(n.addRange(i),n.extend(C.node,C.offset)):(i.setEnd(C.node,C.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var N0=d&&"documentMode"in document&&11>=document.documentMode,vs=null,Lc=null,Ra=null,Ic=!1;function bf(n,i,o){var u=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Ic||vs==null||vs!==pt(u)||(u=vs,"selectionStart"in u&&Dc(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Ra&&Aa(Ra,u)||(Ra=u,u=Lo(Lc,"onSelect"),0<u.length&&(i=new wc("onSelect","select",null,i,o),n.push({event:i,listeners:u}),i.target=vs)))}function No(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var ys={animationend:No("Animation","AnimationEnd"),animationiteration:No("Animation","AnimationIteration"),animationstart:No("Animation","AnimationStart"),transitionend:No("Transition","TransitionEnd")},kc={},Tf={};d&&(Tf=document.createElement("div").style,"AnimationEvent"in window||(delete ys.animationend.animation,delete ys.animationiteration.animation,delete ys.animationstart.animation),"TransitionEvent"in window||delete ys.transitionend.transition);function Po(n){if(kc[n])return kc[n];if(!ys[n])return n;var i=ys[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in Tf)return kc[n]=i[o];return n}var Cf=Po("animationend"),Af=Po("animationiteration"),Rf=Po("animationstart"),Nf=Po("transitionend"),Pf=new Map,Df="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ur(n,i){Pf.set(n,i),l(i,[n])}for(var Uc=0;Uc<Df.length;Uc++){var Fc=Df[Uc],P0=Fc.toLowerCase(),D0=Fc[0].toUpperCase()+Fc.slice(1);ur(P0,"on"+D0)}ur(Cf,"onAnimationEnd"),ur(Af,"onAnimationIteration"),ur(Rf,"onAnimationStart"),ur("dblclick","onDoubleClick"),ur("focusin","onFocus"),ur("focusout","onBlur"),ur(Nf,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Na="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),L0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Na));function Lf(n,i,o){var u=n.type||"unknown-event";n.currentTarget=o,_o(u,i,void 0,n),n.currentTarget=null}function If(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var u=n[o],m=u.event;u=u.listeners;e:{var v=void 0;if(i)for(var C=u.length-1;0<=C;C--){var F=u[C],V=F.instance,oe=F.currentTarget;if(F=F.listener,V!==v&&m.isPropagationStopped())break e;Lf(m,F,oe),v=V}else for(C=0;C<u.length;C++){if(F=u[C],V=F.instance,oe=F.currentTarget,F=F.listener,V!==v&&m.isPropagationStopped())break e;Lf(m,F,oe),v=V}}}if(Or)throw n=rr,Or=!1,rr=null,n}function jt(n,i){var o=i[Wc];o===void 0&&(o=i[Wc]=new Set);var u=n+"__bubble";o.has(u)||(kf(i,n,2,!1),o.add(u))}function Oc(n,i,o){var u=0;i&&(u|=4),kf(o,n,u,i)}var Do="_reactListening"+Math.random().toString(36).slice(2);function Pa(n){if(!n[Do]){n[Do]=!0,r.forEach(function(o){o!=="selectionchange"&&(L0.has(o)||Oc(o,!1,n),Oc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Do]||(i[Do]=!0,Oc("selectionchange",!1,i))}}function kf(n,i,o,u){switch(rf(i)){case 1:var m=$_;break;case 4:m=q_;break;default:m=Sc}o=m.bind(null,i,o,n),m=void 0,!ps||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(m=!0),u?m!==void 0?n.addEventListener(i,o,{capture:!0,passive:m}):n.addEventListener(i,o,!0):m!==void 0?n.addEventListener(i,o,{passive:m}):n.addEventListener(i,o,!1)}function zc(n,i,o,u,m){var v=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var C=u.tag;if(C===3||C===4){var F=u.stateNode.containerInfo;if(F===m||F.nodeType===8&&F.parentNode===m)break;if(C===4)for(C=u.return;C!==null;){var V=C.tag;if((V===3||V===4)&&(V=C.stateNode.containerInfo,V===m||V.nodeType===8&&V.parentNode===m))return;C=C.return}for(;F!==null;){if(C=zr(F),C===null)return;if(V=C.tag,V===5||V===6){u=v=C;continue e}F=F.parentNode}}u=u.return}Nn(function(){var oe=v,Ce=$(o),Ae=[];e:{var Me=Pf.get(n);if(Me!==void 0){var He=wc,qe=n;switch(n){case"keypress":if(To(o)===0)break e;case"keydown":case"keyup":He=c0;break;case"focusin":qe="focus",He=Cc;break;case"focusout":qe="blur",He=Cc;break;case"beforeblur":case"afterblur":He=Cc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=of;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=Z_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=h0;break;case Cf:case Af:case Rf:He=e0;break;case Nf:He=p0;break;case"scroll":He=Y_;break;case"wheel":He=g0;break;case"copy":case"cut":case"paste":He=n0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=cf}var Ze=(i&4)!==0,Yt=!Ze&&n==="scroll",ne=Ze?Me!==null?Me+"Capture":null:Me;Ze=[];for(var G=oe,ie;G!==null;){ie=G;var De=ie.stateNode;if(ie.tag===5&&De!==null&&(ie=De,ne!==null&&(De=Mn(G,ne),De!=null&&Ze.push(Da(G,De,ie)))),Yt)break;G=G.return}0<Ze.length&&(Me=new He(Me,qe,null,o,Ce),Ae.push({event:Me,listeners:Ze}))}}if((i&7)===0){e:{if(Me=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",Me&&o!==Lt&&(qe=o.relatedTarget||o.fromElement)&&(zr(qe)||qe[Fi]))break e;if((He||Me)&&(Me=Ce.window===Ce?Ce:(Me=Ce.ownerDocument)?Me.defaultView||Me.parentWindow:window,He?(qe=o.relatedTarget||o.toElement,He=oe,qe=qe?zr(qe):null,qe!==null&&(Yt=Ti(qe),qe!==Yt||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(He=null,qe=oe),He!==qe)){if(Ze=of,De="onMouseLeave",ne="onMouseEnter",G="mouse",(n==="pointerout"||n==="pointerover")&&(Ze=cf,De="onPointerLeave",ne="onPointerEnter",G="pointer"),Yt=He==null?Me:Es(He),ie=qe==null?Me:Es(qe),Me=new Ze(De,G+"leave",He,o,Ce),Me.target=Yt,Me.relatedTarget=ie,De=null,zr(Ce)===oe&&(Ze=new Ze(ne,G+"enter",qe,o,Ce),Ze.target=ie,Ze.relatedTarget=Yt,De=Ze),Yt=De,He&&qe)t:{for(Ze=He,ne=qe,G=0,ie=Ze;ie;ie=Ss(ie))G++;for(ie=0,De=ne;De;De=Ss(De))ie++;for(;0<G-ie;)Ze=Ss(Ze),G--;for(;0<ie-G;)ne=Ss(ne),ie--;for(;G--;){if(Ze===ne||ne!==null&&Ze===ne.alternate)break t;Ze=Ss(Ze),ne=Ss(ne)}Ze=null}else Ze=null;He!==null&&Uf(Ae,Me,He,Ze,!1),qe!==null&&Yt!==null&&Uf(Ae,Yt,qe,Ze,!0)}}e:{if(Me=oe?Es(oe):window,He=Me.nodeName&&Me.nodeName.toLowerCase(),He==="select"||He==="input"&&Me.type==="file")var et=E0;else if(mf(Me))if(_f)et=C0;else{et=b0;var at=w0}else(He=Me.nodeName)&&He.toLowerCase()==="input"&&(Me.type==="checkbox"||Me.type==="radio")&&(et=T0);if(et&&(et=et(n,oe))){gf(Ae,et,o,Ce);break e}at&&at(n,Me,oe),n==="focusout"&&(at=Me._wrapperState)&&at.controlled&&Me.type==="number"&&Ye(Me,"number",Me.value)}switch(at=oe?Es(oe):window,n){case"focusin":(mf(at)||at.contentEditable==="true")&&(vs=at,Lc=oe,Ra=null);break;case"focusout":Ra=Lc=vs=null;break;case"mousedown":Ic=!0;break;case"contextmenu":case"mouseup":case"dragend":Ic=!1,bf(Ae,o,Ce);break;case"selectionchange":if(N0)break;case"keydown":case"keyup":bf(Ae,o,Ce)}var ot;if(Rc)e:{switch(n){case"compositionstart":var ct="onCompositionStart";break e;case"compositionend":ct="onCompositionEnd";break e;case"compositionupdate":ct="onCompositionUpdate";break e}ct=void 0}else xs?ff(n,o)&&(ct="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(ct="onCompositionStart");ct&&(uf&&o.locale!=="ko"&&(xs||ct!=="onCompositionStart"?ct==="onCompositionEnd"&&xs&&(ot=sf()):(cr=Ce,Ec="value"in cr?cr.value:cr.textContent,xs=!0)),at=Lo(oe,ct),0<at.length&&(ct=new lf(ct,n,null,o,Ce),Ae.push({event:ct,listeners:at}),ot?ct.data=ot:(ot=pf(o),ot!==null&&(ct.data=ot)))),(ot=x0?v0(n,o):y0(n,o))&&(oe=Lo(oe,"onBeforeInput"),0<oe.length&&(Ce=new lf("onBeforeInput","beforeinput",null,o,Ce),Ae.push({event:Ce,listeners:oe}),Ce.data=ot))}If(Ae,i)})}function Da(n,i,o){return{instance:n,listener:i,currentTarget:o}}function Lo(n,i){for(var o=i+"Capture",u=[];n!==null;){var m=n,v=m.stateNode;m.tag===5&&v!==null&&(m=v,v=Mn(n,o),v!=null&&u.unshift(Da(n,v,m)),v=Mn(n,i),v!=null&&u.push(Da(n,v,m))),n=n.return}return u}function Ss(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Uf(n,i,o,u,m){for(var v=i._reactName,C=[];o!==null&&o!==u;){var F=o,V=F.alternate,oe=F.stateNode;if(V!==null&&V===u)break;F.tag===5&&oe!==null&&(F=oe,m?(V=Mn(o,v),V!=null&&C.unshift(Da(o,V,F))):m||(V=Mn(o,v),V!=null&&C.push(Da(o,V,F)))),o=o.return}C.length!==0&&n.push({event:i,listeners:C})}var I0=/\r\n?/g,k0=/\u0000|\uFFFD/g;function Ff(n){return(typeof n=="string"?n:""+n).replace(I0,`
`).replace(k0,"")}function Io(n,i,o){if(i=Ff(i),Ff(n)!==i&&o)throw Error(t(425))}function ko(){}var Bc=null,jc=null;function Vc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Hc=typeof setTimeout=="function"?setTimeout:void 0,U0=typeof clearTimeout=="function"?clearTimeout:void 0,Of=typeof Promise=="function"?Promise:void 0,F0=typeof queueMicrotask=="function"?queueMicrotask:typeof Of<"u"?function(n){return Of.resolve(null).then(n).catch(O0)}:Hc;function O0(n){setTimeout(function(){throw n})}function Gc(n,i){var o=i,u=0;do{var m=o.nextSibling;if(n.removeChild(o),m&&m.nodeType===8)if(o=m.data,o==="/$"){if(u===0){n.removeChild(m),Ma(i);return}u--}else o!=="$"&&o!=="$?"&&o!=="$!"||u++;o=m}while(o);Ma(i)}function dr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function zf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var Ms=Math.random().toString(36).slice(2),Ai="__reactFiber$"+Ms,La="__reactProps$"+Ms,Fi="__reactContainer$"+Ms,Wc="__reactEvents$"+Ms,z0="__reactListeners$"+Ms,B0="__reactHandles$"+Ms;function zr(n){var i=n[Ai];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Fi]||o[Ai]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=zf(n);n!==null;){if(o=n[Ai])return o;n=zf(n)}return i}n=o,o=n.parentNode}return null}function Ia(n){return n=n[Ai]||n[Fi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Es(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Uo(n){return n[La]||null}var Xc=[],ws=-1;function hr(n){return{current:n}}function Vt(n){0>ws||(n.current=Xc[ws],Xc[ws]=null,ws--)}function Ot(n,i){ws++,Xc[ws]=n.current,n.current=i}var fr={},mn=hr(fr),Dn=hr(!1),Br=fr;function bs(n,i){var o=n.type.contextTypes;if(!o)return fr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var m={},v;for(v in o)m[v]=i[v];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=m),m}function Ln(n){return n=n.childContextTypes,n!=null}function Fo(){Vt(Dn),Vt(mn)}function Bf(n,i,o){if(mn.current!==fr)throw Error(t(168));Ot(mn,i),Ot(Dn,o)}function jf(n,i,o){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return o;u=u.getChildContext();for(var m in u)if(!(m in i))throw Error(t(108,he(n)||"Unknown",m));return de({},o,u)}function Oo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||fr,Br=mn.current,Ot(mn,n),Ot(Dn,Dn.current),!0}function Vf(n,i,o){var u=n.stateNode;if(!u)throw Error(t(169));o?(n=jf(n,i,Br),u.__reactInternalMemoizedMergedChildContext=n,Vt(Dn),Vt(mn),Ot(mn,n)):Vt(Dn),Ot(Dn,o)}var Oi=null,zo=!1,$c=!1;function Hf(n){Oi===null?Oi=[n]:Oi.push(n)}function j0(n){zo=!0,Hf(n)}function pr(){if(!$c&&Oi!==null){$c=!0;var n=0,i=It;try{var o=Oi;for(It=1;n<o.length;n++){var u=o[n];do u=u(!0);while(u!==null)}Oi=null,zo=!1}catch(m){throw Oi!==null&&(Oi=Oi.slice(n+1)),ce(Ke,pr),m}finally{It=i,$c=!1}}return null}var Ts=[],Cs=0,Bo=null,jo=0,Jn=[],Qn=0,jr=null,zi=1,Bi="";function Vr(n,i){Ts[Cs++]=jo,Ts[Cs++]=Bo,Bo=n,jo=i}function Gf(n,i,o){Jn[Qn++]=zi,Jn[Qn++]=Bi,Jn[Qn++]=jr,jr=n;var u=zi;n=Bi;var m=32-mt(u)-1;u&=~(1<<m),o+=1;var v=32-mt(i)+m;if(30<v){var C=m-m%5;v=(u&(1<<C)-1).toString(32),u>>=C,m-=C,zi=1<<32-mt(i)+m|o<<m|u,Bi=v+n}else zi=1<<v|o<<m|u,Bi=n}function qc(n){n.return!==null&&(Vr(n,1),Gf(n,1,0))}function Yc(n){for(;n===Bo;)Bo=Ts[--Cs],Ts[Cs]=null,jo=Ts[--Cs],Ts[Cs]=null;for(;n===jr;)jr=Jn[--Qn],Jn[Qn]=null,Bi=Jn[--Qn],Jn[Qn]=null,zi=Jn[--Qn],Jn[Qn]=null}var Vn=null,Hn=null,Gt=!1,pi=null;function Wf(n,i){var o=ii(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function Xf(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Vn=n,Hn=dr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Vn=n,Hn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=jr!==null?{id:zi,overflow:Bi}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=ii(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,Vn=n,Hn=null,!0):!1;default:return!1}}function Kc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Zc(n){if(Gt){var i=Hn;if(i){var o=i;if(!Xf(n,i)){if(Kc(n))throw Error(t(418));i=dr(o.nextSibling);var u=Vn;i&&Xf(n,i)?Wf(u,o):(n.flags=n.flags&-4097|2,Gt=!1,Vn=n)}}else{if(Kc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Gt=!1,Vn=n}}}function $f(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Vn=n}function Vo(n){if(n!==Vn)return!1;if(!Gt)return $f(n),Gt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Vc(n.type,n.memoizedProps)),i&&(i=Hn)){if(Kc(n))throw qf(),Error(t(418));for(;i;)Wf(n,i),i=dr(i.nextSibling)}if($f(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){Hn=dr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}Hn=null}}else Hn=Vn?dr(n.stateNode.nextSibling):null;return!0}function qf(){for(var n=Hn;n;)n=dr(n.nextSibling)}function As(){Hn=Vn=null,Gt=!1}function Jc(n){pi===null?pi=[n]:pi.push(n)}var V0=R.ReactCurrentBatchConfig;function ka(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var u=o.stateNode}if(!u)throw Error(t(147,n));var m=u,v=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===v?i.ref:(i=function(C){var F=m.refs;C===null?delete F[v]:F[v]=C},i._stringRef=v,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function Ho(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Yf(n){var i=n._init;return i(n._payload)}function Kf(n){function i(ne,G){if(n){var ie=ne.deletions;ie===null?(ne.deletions=[G],ne.flags|=16):ie.push(G)}}function o(ne,G){if(!n)return null;for(;G!==null;)i(ne,G),G=G.sibling;return null}function u(ne,G){for(ne=new Map;G!==null;)G.key!==null?ne.set(G.key,G):ne.set(G.index,G),G=G.sibling;return ne}function m(ne,G){return ne=Mr(ne,G),ne.index=0,ne.sibling=null,ne}function v(ne,G,ie){return ne.index=ie,n?(ie=ne.alternate,ie!==null?(ie=ie.index,ie<G?(ne.flags|=2,G):ie):(ne.flags|=2,G)):(ne.flags|=1048576,G)}function C(ne){return n&&ne.alternate===null&&(ne.flags|=2),ne}function F(ne,G,ie,De){return G===null||G.tag!==6?(G=Hu(ie,ne.mode,De),G.return=ne,G):(G=m(G,ie),G.return=ne,G)}function V(ne,G,ie,De){var et=ie.type;return et===k?Ce(ne,G,ie.props.children,De,ie.key):G!==null&&(G.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===re&&Yf(et)===G.type)?(De=m(G,ie.props),De.ref=ka(ne,G,ie),De.return=ne,De):(De=fl(ie.type,ie.key,ie.props,null,ne.mode,De),De.ref=ka(ne,G,ie),De.return=ne,De)}function oe(ne,G,ie,De){return G===null||G.tag!==4||G.stateNode.containerInfo!==ie.containerInfo||G.stateNode.implementation!==ie.implementation?(G=Gu(ie,ne.mode,De),G.return=ne,G):(G=m(G,ie.children||[]),G.return=ne,G)}function Ce(ne,G,ie,De,et){return G===null||G.tag!==7?(G=Kr(ie,ne.mode,De,et),G.return=ne,G):(G=m(G,ie),G.return=ne,G)}function Ae(ne,G,ie){if(typeof G=="string"&&G!==""||typeof G=="number")return G=Hu(""+G,ne.mode,ie),G.return=ne,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case O:return ie=fl(G.type,G.key,G.props,null,ne.mode,ie),ie.ref=ka(ne,null,G),ie.return=ne,ie;case L:return G=Gu(G,ne.mode,ie),G.return=ne,G;case re:var De=G._init;return Ae(ne,De(G._payload),ie)}if(Ie(G)||q(G))return G=Kr(G,ne.mode,ie,null),G.return=ne,G;Ho(ne,G)}return null}function Me(ne,G,ie,De){var et=G!==null?G.key:null;if(typeof ie=="string"&&ie!==""||typeof ie=="number")return et!==null?null:F(ne,G,""+ie,De);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case O:return ie.key===et?V(ne,G,ie,De):null;case L:return ie.key===et?oe(ne,G,ie,De):null;case re:return et=ie._init,Me(ne,G,et(ie._payload),De)}if(Ie(ie)||q(ie))return et!==null?null:Ce(ne,G,ie,De,null);Ho(ne,ie)}return null}function He(ne,G,ie,De,et){if(typeof De=="string"&&De!==""||typeof De=="number")return ne=ne.get(ie)||null,F(G,ne,""+De,et);if(typeof De=="object"&&De!==null){switch(De.$$typeof){case O:return ne=ne.get(De.key===null?ie:De.key)||null,V(G,ne,De,et);case L:return ne=ne.get(De.key===null?ie:De.key)||null,oe(G,ne,De,et);case re:var at=De._init;return He(ne,G,ie,at(De._payload),et)}if(Ie(De)||q(De))return ne=ne.get(ie)||null,Ce(G,ne,De,et,null);Ho(G,De)}return null}function qe(ne,G,ie,De){for(var et=null,at=null,ot=G,ct=G=0,ln=null;ot!==null&&ct<ie.length;ct++){ot.index>ct?(ln=ot,ot=null):ln=ot.sibling;var Nt=Me(ne,ot,ie[ct],De);if(Nt===null){ot===null&&(ot=ln);break}n&&ot&&Nt.alternate===null&&i(ne,ot),G=v(Nt,G,ct),at===null?et=Nt:at.sibling=Nt,at=Nt,ot=ln}if(ct===ie.length)return o(ne,ot),Gt&&Vr(ne,ct),et;if(ot===null){for(;ct<ie.length;ct++)ot=Ae(ne,ie[ct],De),ot!==null&&(G=v(ot,G,ct),at===null?et=ot:at.sibling=ot,at=ot);return Gt&&Vr(ne,ct),et}for(ot=u(ne,ot);ct<ie.length;ct++)ln=He(ot,ne,ct,ie[ct],De),ln!==null&&(n&&ln.alternate!==null&&ot.delete(ln.key===null?ct:ln.key),G=v(ln,G,ct),at===null?et=ln:at.sibling=ln,at=ln);return n&&ot.forEach(function(Er){return i(ne,Er)}),Gt&&Vr(ne,ct),et}function Ze(ne,G,ie,De){var et=q(ie);if(typeof et!="function")throw Error(t(150));if(ie=et.call(ie),ie==null)throw Error(t(151));for(var at=et=null,ot=G,ct=G=0,ln=null,Nt=ie.next();ot!==null&&!Nt.done;ct++,Nt=ie.next()){ot.index>ct?(ln=ot,ot=null):ln=ot.sibling;var Er=Me(ne,ot,Nt.value,De);if(Er===null){ot===null&&(ot=ln);break}n&&ot&&Er.alternate===null&&i(ne,ot),G=v(Er,G,ct),at===null?et=Er:at.sibling=Er,at=Er,ot=ln}if(Nt.done)return o(ne,ot),Gt&&Vr(ne,ct),et;if(ot===null){for(;!Nt.done;ct++,Nt=ie.next())Nt=Ae(ne,Nt.value,De),Nt!==null&&(G=v(Nt,G,ct),at===null?et=Nt:at.sibling=Nt,at=Nt);return Gt&&Vr(ne,ct),et}for(ot=u(ne,ot);!Nt.done;ct++,Nt=ie.next())Nt=He(ot,ne,ct,Nt.value,De),Nt!==null&&(n&&Nt.alternate!==null&&ot.delete(Nt.key===null?ct:Nt.key),G=v(Nt,G,ct),at===null?et=Nt:at.sibling=Nt,at=Nt);return n&&ot.forEach(function(Sx){return i(ne,Sx)}),Gt&&Vr(ne,ct),et}function Yt(ne,G,ie,De){if(typeof ie=="object"&&ie!==null&&ie.type===k&&ie.key===null&&(ie=ie.props.children),typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case O:e:{for(var et=ie.key,at=G;at!==null;){if(at.key===et){if(et=ie.type,et===k){if(at.tag===7){o(ne,at.sibling),G=m(at,ie.props.children),G.return=ne,ne=G;break e}}else if(at.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===re&&Yf(et)===at.type){o(ne,at.sibling),G=m(at,ie.props),G.ref=ka(ne,at,ie),G.return=ne,ne=G;break e}o(ne,at);break}else i(ne,at);at=at.sibling}ie.type===k?(G=Kr(ie.props.children,ne.mode,De,ie.key),G.return=ne,ne=G):(De=fl(ie.type,ie.key,ie.props,null,ne.mode,De),De.ref=ka(ne,G,ie),De.return=ne,ne=De)}return C(ne);case L:e:{for(at=ie.key;G!==null;){if(G.key===at)if(G.tag===4&&G.stateNode.containerInfo===ie.containerInfo&&G.stateNode.implementation===ie.implementation){o(ne,G.sibling),G=m(G,ie.children||[]),G.return=ne,ne=G;break e}else{o(ne,G);break}else i(ne,G);G=G.sibling}G=Gu(ie,ne.mode,De),G.return=ne,ne=G}return C(ne);case re:return at=ie._init,Yt(ne,G,at(ie._payload),De)}if(Ie(ie))return qe(ne,G,ie,De);if(q(ie))return Ze(ne,G,ie,De);Ho(ne,ie)}return typeof ie=="string"&&ie!==""||typeof ie=="number"?(ie=""+ie,G!==null&&G.tag===6?(o(ne,G.sibling),G=m(G,ie),G.return=ne,ne=G):(o(ne,G),G=Hu(ie,ne.mode,De),G.return=ne,ne=G),C(ne)):o(ne,G)}return Yt}var Rs=Kf(!0),Zf=Kf(!1),Go=hr(null),Wo=null,Ns=null,Qc=null;function eu(){Qc=Ns=Wo=null}function tu(n){var i=Go.current;Vt(Go),n._currentValue=i}function nu(n,i,o){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===o)break;n=n.return}}function Ps(n,i){Wo=n,Qc=Ns=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(In=!0),n.firstContext=null)}function ei(n){var i=n._currentValue;if(Qc!==n)if(n={context:n,memoizedValue:i,next:null},Ns===null){if(Wo===null)throw Error(t(308));Ns=n,Wo.dependencies={lanes:0,firstContext:n}}else Ns=Ns.next=n;return i}var Hr=null;function iu(n){Hr===null?Hr=[n]:Hr.push(n)}function Jf(n,i,o,u){var m=i.interleaved;return m===null?(o.next=o,iu(i)):(o.next=m.next,m.next=o),i.interleaved=o,ji(n,u)}function ji(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var mr=!1;function ru(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Qf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Vi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function gr(n,i,o){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Tt&2)!==0){var m=u.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),u.pending=i,ji(n,o)}return m=u.interleaved,m===null?(i.next=i,iu(u)):(i.next=m.next,m.next=i),u.interleaved=i,ji(n,o)}function Xo(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,xc(n,o)}}function ep(n,i){var o=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,o===u)){var m=null,v=null;if(o=o.firstBaseUpdate,o!==null){do{var C={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};v===null?m=v=C:v=v.next=C,o=o.next}while(o!==null);v===null?m=v=i:v=v.next=i}else m=v=i;o={baseState:u.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:u.shared,effects:u.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function $o(n,i,o,u){var m=n.updateQueue;mr=!1;var v=m.firstBaseUpdate,C=m.lastBaseUpdate,F=m.shared.pending;if(F!==null){m.shared.pending=null;var V=F,oe=V.next;V.next=null,C===null?v=oe:C.next=oe,C=V;var Ce=n.alternate;Ce!==null&&(Ce=Ce.updateQueue,F=Ce.lastBaseUpdate,F!==C&&(F===null?Ce.firstBaseUpdate=oe:F.next=oe,Ce.lastBaseUpdate=V))}if(v!==null){var Ae=m.baseState;C=0,Ce=oe=V=null,F=v;do{var Me=F.lane,He=F.eventTime;if((u&Me)===Me){Ce!==null&&(Ce=Ce.next={eventTime:He,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var qe=n,Ze=F;switch(Me=i,He=o,Ze.tag){case 1:if(qe=Ze.payload,typeof qe=="function"){Ae=qe.call(He,Ae,Me);break e}Ae=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=Ze.payload,Me=typeof qe=="function"?qe.call(He,Ae,Me):qe,Me==null)break e;Ae=de({},Ae,Me);break e;case 2:mr=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,Me=m.effects,Me===null?m.effects=[F]:Me.push(F))}else He={eventTime:He,lane:Me,tag:F.tag,payload:F.payload,callback:F.callback,next:null},Ce===null?(oe=Ce=He,V=Ae):Ce=Ce.next=He,C|=Me;if(F=F.next,F===null){if(F=m.shared.pending,F===null)break;Me=F,F=Me.next,Me.next=null,m.lastBaseUpdate=Me,m.shared.pending=null}}while(!0);if(Ce===null&&(V=Ae),m.baseState=V,m.firstBaseUpdate=oe,m.lastBaseUpdate=Ce,i=m.shared.interleaved,i!==null){m=i;do C|=m.lane,m=m.next;while(m!==i)}else v===null&&(m.shared.lanes=0);Xr|=C,n.lanes=C,n.memoizedState=Ae}}function tp(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],m=u.callback;if(m!==null){if(u.callback=null,u=o,typeof m!="function")throw Error(t(191,m));m.call(u)}}}var Ua={},Ri=hr(Ua),Fa=hr(Ua),Oa=hr(Ua);function Gr(n){if(n===Ua)throw Error(t(174));return n}function su(n,i){switch(Ot(Oa,i),Ot(Fa,n),Ot(Ri,Ua),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:We(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=We(i,n)}Vt(Ri),Ot(Ri,i)}function Ds(){Vt(Ri),Vt(Fa),Vt(Oa)}function np(n){Gr(Oa.current);var i=Gr(Ri.current),o=We(i,n.type);i!==o&&(Ot(Fa,n),Ot(Ri,o))}function au(n){Fa.current===n&&(Vt(Ri),Vt(Fa))}var Wt=hr(0);function qo(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var ou=[];function lu(){for(var n=0;n<ou.length;n++)ou[n]._workInProgressVersionPrimary=null;ou.length=0}var Yo=R.ReactCurrentDispatcher,cu=R.ReactCurrentBatchConfig,Wr=0,Xt=null,en=null,an=null,Ko=!1,za=!1,Ba=0,H0=0;function gn(){throw Error(t(321))}function uu(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!fi(n[o],i[o]))return!1;return!0}function du(n,i,o,u,m,v){if(Wr=v,Xt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Yo.current=n===null||n.memoizedState===null?$0:q0,n=o(u,m),za){v=0;do{if(za=!1,Ba=0,25<=v)throw Error(t(301));v+=1,an=en=null,i.updateQueue=null,Yo.current=Y0,n=o(u,m)}while(za)}if(Yo.current=Qo,i=en!==null&&en.next!==null,Wr=0,an=en=Xt=null,Ko=!1,i)throw Error(t(300));return n}function hu(){var n=Ba!==0;return Ba=0,n}function Ni(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?Xt.memoizedState=an=n:an=an.next=n,an}function ti(){if(en===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=en.next;var i=an===null?Xt.memoizedState:an.next;if(i!==null)an=i,en=n;else{if(n===null)throw Error(t(310));en=n,n={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},an===null?Xt.memoizedState=an=n:an=an.next=n}return an}function ja(n,i){return typeof i=="function"?i(n):i}function fu(n){var i=ti(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=en,m=u.baseQueue,v=o.pending;if(v!==null){if(m!==null){var C=m.next;m.next=v.next,v.next=C}u.baseQueue=m=v,o.pending=null}if(m!==null){v=m.next,u=u.baseState;var F=C=null,V=null,oe=v;do{var Ce=oe.lane;if((Wr&Ce)===Ce)V!==null&&(V=V.next={lane:0,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null}),u=oe.hasEagerState?oe.eagerState:n(u,oe.action);else{var Ae={lane:Ce,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null};V===null?(F=V=Ae,C=u):V=V.next=Ae,Xt.lanes|=Ce,Xr|=Ce}oe=oe.next}while(oe!==null&&oe!==v);V===null?C=u:V.next=F,fi(u,i.memoizedState)||(In=!0),i.memoizedState=u,i.baseState=C,i.baseQueue=V,o.lastRenderedState=u}if(n=o.interleaved,n!==null){m=n;do v=m.lane,Xt.lanes|=v,Xr|=v,m=m.next;while(m!==n)}else m===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function pu(n){var i=ti(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=o.dispatch,m=o.pending,v=i.memoizedState;if(m!==null){o.pending=null;var C=m=m.next;do v=n(v,C.action),C=C.next;while(C!==m);fi(v,i.memoizedState)||(In=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),o.lastRenderedState=v}return[v,u]}function ip(){}function rp(n,i){var o=Xt,u=ti(),m=i(),v=!fi(u.memoizedState,m);if(v&&(u.memoizedState=m,In=!0),u=u.queue,mu(op.bind(null,o,u,n),[n]),u.getSnapshot!==i||v||an!==null&&an.memoizedState.tag&1){if(o.flags|=2048,Va(9,ap.bind(null,o,u,m,i),void 0,null),on===null)throw Error(t(349));(Wr&30)!==0||sp(o,i,m)}return m}function sp(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=Xt.updateQueue,i===null?(i={lastEffect:null,stores:null},Xt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function ap(n,i,o,u){i.value=o,i.getSnapshot=u,lp(i)&&cp(n)}function op(n,i,o){return o(function(){lp(i)&&cp(n)})}function lp(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!fi(n,o)}catch{return!0}}function cp(n){var i=ji(n,1);i!==null&&xi(i,n,1,-1)}function up(n){var i=Ni();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ja,lastRenderedState:n},i.queue=n,n=n.dispatch=X0.bind(null,Xt,n),[i.memoizedState,n]}function Va(n,i,o,u){return n={tag:n,create:i,destroy:o,deps:u,next:null},i=Xt.updateQueue,i===null?(i={lastEffect:null,stores:null},Xt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(u=o.next,o.next=n,n.next=u,i.lastEffect=n)),n}function dp(){return ti().memoizedState}function Zo(n,i,o,u){var m=Ni();Xt.flags|=n,m.memoizedState=Va(1|i,o,void 0,u===void 0?null:u)}function Jo(n,i,o,u){var m=ti();u=u===void 0?null:u;var v=void 0;if(en!==null){var C=en.memoizedState;if(v=C.destroy,u!==null&&uu(u,C.deps)){m.memoizedState=Va(i,o,v,u);return}}Xt.flags|=n,m.memoizedState=Va(1|i,o,v,u)}function hp(n,i){return Zo(8390656,8,n,i)}function mu(n,i){return Jo(2048,8,n,i)}function fp(n,i){return Jo(4,2,n,i)}function pp(n,i){return Jo(4,4,n,i)}function mp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function gp(n,i,o){return o=o!=null?o.concat([n]):null,Jo(4,4,mp.bind(null,i,n),o)}function gu(){}function _p(n,i){var o=ti();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&uu(i,u[1])?u[0]:(o.memoizedState=[n,i],n)}function xp(n,i){var o=ti();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&uu(i,u[1])?u[0]:(n=n(),o.memoizedState=[n,i],n)}function vp(n,i,o){return(Wr&21)===0?(n.baseState&&(n.baseState=!1,In=!0),n.memoizedState=o):(fi(o,i)||(o=En(),Xt.lanes|=o,Xr|=o,n.baseState=!0),i)}function G0(n,i){var o=It;It=o!==0&&4>o?o:4,n(!0);var u=cu.transition;cu.transition={};try{n(!1),i()}finally{It=o,cu.transition=u}}function yp(){return ti().memoizedState}function W0(n,i,o){var u=yr(n);if(o={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null},Sp(n))Mp(i,o);else if(o=Jf(n,i,o,u),o!==null){var m=bn();xi(o,n,u,m),Ep(o,i,u)}}function X0(n,i,o){var u=yr(n),m={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null};if(Sp(n))Mp(i,m);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var C=i.lastRenderedState,F=v(C,o);if(m.hasEagerState=!0,m.eagerState=F,fi(F,C)){var V=i.interleaved;V===null?(m.next=m,iu(i)):(m.next=V.next,V.next=m),i.interleaved=m;return}}catch{}finally{}o=Jf(n,i,m,u),o!==null&&(m=bn(),xi(o,n,u,m),Ep(o,i,u))}}function Sp(n){var i=n.alternate;return n===Xt||i!==null&&i===Xt}function Mp(n,i){za=Ko=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function Ep(n,i,o){if((o&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,xc(n,o)}}var Qo={readContext:ei,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},$0={readContext:ei,useCallback:function(n,i){return Ni().memoizedState=[n,i===void 0?null:i],n},useContext:ei,useEffect:hp,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,Zo(4194308,4,mp.bind(null,i,n),o)},useLayoutEffect:function(n,i){return Zo(4194308,4,n,i)},useInsertionEffect:function(n,i){return Zo(4,2,n,i)},useMemo:function(n,i){var o=Ni();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var u=Ni();return i=o!==void 0?o(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=W0.bind(null,Xt,n),[u.memoizedState,n]},useRef:function(n){var i=Ni();return n={current:n},i.memoizedState=n},useState:up,useDebugValue:gu,useDeferredValue:function(n){return Ni().memoizedState=n},useTransition:function(){var n=up(!1),i=n[0];return n=G0.bind(null,n[1]),Ni().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var u=Xt,m=Ni();if(Gt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),on===null)throw Error(t(349));(Wr&30)!==0||sp(u,i,o)}m.memoizedState=o;var v={value:o,getSnapshot:i};return m.queue=v,hp(op.bind(null,u,v,n),[n]),u.flags|=2048,Va(9,ap.bind(null,u,v,o,i),void 0,null),o},useId:function(){var n=Ni(),i=on.identifierPrefix;if(Gt){var o=Bi,u=zi;o=(u&~(1<<32-mt(u)-1)).toString(32)+o,i=":"+i+"R"+o,o=Ba++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=H0++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},q0={readContext:ei,useCallback:_p,useContext:ei,useEffect:mu,useImperativeHandle:gp,useInsertionEffect:fp,useLayoutEffect:pp,useMemo:xp,useReducer:fu,useRef:dp,useState:function(){return fu(ja)},useDebugValue:gu,useDeferredValue:function(n){var i=ti();return vp(i,en.memoizedState,n)},useTransition:function(){var n=fu(ja)[0],i=ti().memoizedState;return[n,i]},useMutableSource:ip,useSyncExternalStore:rp,useId:yp,unstable_isNewReconciler:!1},Y0={readContext:ei,useCallback:_p,useContext:ei,useEffect:mu,useImperativeHandle:gp,useInsertionEffect:fp,useLayoutEffect:pp,useMemo:xp,useReducer:pu,useRef:dp,useState:function(){return pu(ja)},useDebugValue:gu,useDeferredValue:function(n){var i=ti();return en===null?i.memoizedState=n:vp(i,en.memoizedState,n)},useTransition:function(){var n=pu(ja)[0],i=ti().memoizedState;return[n,i]},useMutableSource:ip,useSyncExternalStore:rp,useId:yp,unstable_isNewReconciler:!1};function mi(n,i){if(n&&n.defaultProps){i=de({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function _u(n,i,o,u){i=n.memoizedState,o=o(u,i),o=o==null?i:de({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var el={isMounted:function(n){return(n=n._reactInternals)?Ti(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var u=bn(),m=yr(n),v=Vi(u,m);v.payload=i,o!=null&&(v.callback=o),i=gr(n,v,m),i!==null&&(xi(i,n,m,u),Xo(i,n,m))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var u=bn(),m=yr(n),v=Vi(u,m);v.tag=1,v.payload=i,o!=null&&(v.callback=o),i=gr(n,v,m),i!==null&&(xi(i,n,m,u),Xo(i,n,m))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=bn(),u=yr(n),m=Vi(o,u);m.tag=2,i!=null&&(m.callback=i),i=gr(n,m,u),i!==null&&(xi(i,n,u,o),Xo(i,n,u))}};function wp(n,i,o,u,m,v,C){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,v,C):i.prototype&&i.prototype.isPureReactComponent?!Aa(o,u)||!Aa(m,v):!0}function bp(n,i,o){var u=!1,m=fr,v=i.contextType;return typeof v=="object"&&v!==null?v=ei(v):(m=Ln(i)?Br:mn.current,u=i.contextTypes,v=(u=u!=null)?bs(n,m):fr),i=new i(o,v),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=el,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=v),i}function Tp(n,i,o,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,u),i.state!==n&&el.enqueueReplaceState(i,i.state,null)}function xu(n,i,o,u){var m=n.stateNode;m.props=o,m.state=n.memoizedState,m.refs={},ru(n);var v=i.contextType;typeof v=="object"&&v!==null?m.context=ei(v):(v=Ln(i)?Br:mn.current,m.context=bs(n,v)),m.state=n.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(_u(n,i,v,o),m.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(i=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),i!==m.state&&el.enqueueReplaceState(m,m.state,null),$o(n,o,m,u),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function Ls(n,i){try{var o="",u=i;do o+=se(u),u=u.return;while(u);var m=o}catch(v){m=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:i,stack:m,digest:null}}function vu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function yu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var K0=typeof WeakMap=="function"?WeakMap:Map;function Cp(n,i,o){o=Vi(-1,o),o.tag=3,o.payload={element:null};var u=i.value;return o.callback=function(){ol||(ol=!0,ku=u),yu(n,i)},o}function Ap(n,i,o){o=Vi(-1,o),o.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var m=i.value;o.payload=function(){return u(m)},o.callback=function(){yu(n,i)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(o.callback=function(){yu(n,i),typeof u!="function"&&(xr===null?xr=new Set([this]):xr.add(this));var C=i.stack;this.componentDidCatch(i.value,{componentStack:C!==null?C:""})}),o}function Rp(n,i,o){var u=n.pingCache;if(u===null){u=n.pingCache=new K0;var m=new Set;u.set(i,m)}else m=u.get(i),m===void 0&&(m=new Set,u.set(i,m));m.has(o)||(m.add(o),n=ux.bind(null,n,i,o),i.then(n,n))}function Np(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Pp(n,i,o,u,m){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Vi(-1,1),i.tag=2,gr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var Z0=R.ReactCurrentOwner,In=!1;function wn(n,i,o,u){i.child=n===null?Zf(i,null,o,u):Rs(i,n.child,o,u)}function Dp(n,i,o,u,m){o=o.render;var v=i.ref;return Ps(i,m),u=du(n,i,o,u,v,m),o=hu(),n!==null&&!In?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~m,Hi(n,i,m)):(Gt&&o&&qc(i),i.flags|=1,wn(n,i,u,m),i.child)}function Lp(n,i,o,u,m){if(n===null){var v=o.type;return typeof v=="function"&&!Vu(v)&&v.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=v,Ip(n,i,v,u,m)):(n=fl(o.type,null,u,i,i.mode,m),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,(n.lanes&m)===0){var C=v.memoizedProps;if(o=o.compare,o=o!==null?o:Aa,o(C,u)&&n.ref===i.ref)return Hi(n,i,m)}return i.flags|=1,n=Mr(v,u),n.ref=i.ref,n.return=i,i.child=n}function Ip(n,i,o,u,m){if(n!==null){var v=n.memoizedProps;if(Aa(v,u)&&n.ref===i.ref)if(In=!1,i.pendingProps=u=v,(n.lanes&m)!==0)(n.flags&131072)!==0&&(In=!0);else return i.lanes=n.lanes,Hi(n,i,m)}return Su(n,i,o,u,m)}function kp(n,i,o){var u=i.pendingProps,m=u.children,v=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(ks,Gn),Gn|=o;else{if((o&1073741824)===0)return n=v!==null?v.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ot(ks,Gn),Gn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=v!==null?v.baseLanes:o,Ot(ks,Gn),Gn|=u}else v!==null?(u=v.baseLanes|o,i.memoizedState=null):u=o,Ot(ks,Gn),Gn|=u;return wn(n,i,m,o),i.child}function Up(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function Su(n,i,o,u,m){var v=Ln(o)?Br:mn.current;return v=bs(i,v),Ps(i,m),o=du(n,i,o,u,v,m),u=hu(),n!==null&&!In?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~m,Hi(n,i,m)):(Gt&&u&&qc(i),i.flags|=1,wn(n,i,o,m),i.child)}function Fp(n,i,o,u,m){if(Ln(o)){var v=!0;Oo(i)}else v=!1;if(Ps(i,m),i.stateNode===null)nl(n,i),bp(i,o,u),xu(i,o,u,m),u=!0;else if(n===null){var C=i.stateNode,F=i.memoizedProps;C.props=F;var V=C.context,oe=o.contextType;typeof oe=="object"&&oe!==null?oe=ei(oe):(oe=Ln(o)?Br:mn.current,oe=bs(i,oe));var Ce=o.getDerivedStateFromProps,Ae=typeof Ce=="function"||typeof C.getSnapshotBeforeUpdate=="function";Ae||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(F!==u||V!==oe)&&Tp(i,C,u,oe),mr=!1;var Me=i.memoizedState;C.state=Me,$o(i,u,C,m),V=i.memoizedState,F!==u||Me!==V||Dn.current||mr?(typeof Ce=="function"&&(_u(i,o,Ce,u),V=i.memoizedState),(F=mr||wp(i,o,F,u,Me,V,oe))?(Ae||typeof C.UNSAFE_componentWillMount!="function"&&typeof C.componentWillMount!="function"||(typeof C.componentWillMount=="function"&&C.componentWillMount(),typeof C.UNSAFE_componentWillMount=="function"&&C.UNSAFE_componentWillMount()),typeof C.componentDidMount=="function"&&(i.flags|=4194308)):(typeof C.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=V),C.props=u,C.state=V,C.context=oe,u=F):(typeof C.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{C=i.stateNode,Qf(n,i),F=i.memoizedProps,oe=i.type===i.elementType?F:mi(i.type,F),C.props=oe,Ae=i.pendingProps,Me=C.context,V=o.contextType,typeof V=="object"&&V!==null?V=ei(V):(V=Ln(o)?Br:mn.current,V=bs(i,V));var He=o.getDerivedStateFromProps;(Ce=typeof He=="function"||typeof C.getSnapshotBeforeUpdate=="function")||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(F!==Ae||Me!==V)&&Tp(i,C,u,V),mr=!1,Me=i.memoizedState,C.state=Me,$o(i,u,C,m);var qe=i.memoizedState;F!==Ae||Me!==qe||Dn.current||mr?(typeof He=="function"&&(_u(i,o,He,u),qe=i.memoizedState),(oe=mr||wp(i,o,oe,u,Me,qe,V)||!1)?(Ce||typeof C.UNSAFE_componentWillUpdate!="function"&&typeof C.componentWillUpdate!="function"||(typeof C.componentWillUpdate=="function"&&C.componentWillUpdate(u,qe,V),typeof C.UNSAFE_componentWillUpdate=="function"&&C.UNSAFE_componentWillUpdate(u,qe,V)),typeof C.componentDidUpdate=="function"&&(i.flags|=4),typeof C.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof C.componentDidUpdate!="function"||F===n.memoizedProps&&Me===n.memoizedState||(i.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&Me===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=qe),C.props=u,C.state=qe,C.context=V,u=oe):(typeof C.componentDidUpdate!="function"||F===n.memoizedProps&&Me===n.memoizedState||(i.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&Me===n.memoizedState||(i.flags|=1024),u=!1)}return Mu(n,i,o,u,v,m)}function Mu(n,i,o,u,m,v){Up(n,i);var C=(i.flags&128)!==0;if(!u&&!C)return m&&Vf(i,o,!1),Hi(n,i,v);u=i.stateNode,Z0.current=i;var F=C&&typeof o.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&C?(i.child=Rs(i,n.child,null,v),i.child=Rs(i,null,F,v)):wn(n,i,F,v),i.memoizedState=u.state,m&&Vf(i,o,!0),i.child}function Op(n){var i=n.stateNode;i.pendingContext?Bf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Bf(n,i.context,!1),su(n,i.containerInfo)}function zp(n,i,o,u,m){return As(),Jc(m),i.flags|=256,wn(n,i,o,u),i.child}var Eu={dehydrated:null,treeContext:null,retryLane:0};function wu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Bp(n,i,o){var u=i.pendingProps,m=Wt.current,v=!1,C=(i.flags&128)!==0,F;if((F=C)||(F=n!==null&&n.memoizedState===null?!1:(m&2)!==0),F?(v=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),Ot(Wt,m&1),n===null)return Zc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(C=u.children,n=u.fallback,v?(u=i.mode,v=i.child,C={mode:"hidden",children:C},(u&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=C):v=pl(C,u,0,null),n=Kr(n,u,o,null),v.return=i,n.return=i,v.sibling=n,i.child=v,i.child.memoizedState=wu(o),i.memoizedState=Eu,n):bu(i,C));if(m=n.memoizedState,m!==null&&(F=m.dehydrated,F!==null))return J0(n,i,C,u,F,m,o);if(v){v=u.fallback,C=i.mode,m=n.child,F=m.sibling;var V={mode:"hidden",children:u.children};return(C&1)===0&&i.child!==m?(u=i.child,u.childLanes=0,u.pendingProps=V,i.deletions=null):(u=Mr(m,V),u.subtreeFlags=m.subtreeFlags&14680064),F!==null?v=Mr(F,v):(v=Kr(v,C,o,null),v.flags|=2),v.return=i,u.return=i,u.sibling=v,i.child=u,u=v,v=i.child,C=n.child.memoizedState,C=C===null?wu(o):{baseLanes:C.baseLanes|o,cachePool:null,transitions:C.transitions},v.memoizedState=C,v.childLanes=n.childLanes&~o,i.memoizedState=Eu,u}return v=n.child,n=v.sibling,u=Mr(v,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=o),u.return=i,u.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=u,i.memoizedState=null,u}function bu(n,i){return i=pl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function tl(n,i,o,u){return u!==null&&Jc(u),Rs(i,n.child,null,o),n=bu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function J0(n,i,o,u,m,v,C){if(o)return i.flags&256?(i.flags&=-257,u=vu(Error(t(422))),tl(n,i,C,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(v=u.fallback,m=i.mode,u=pl({mode:"visible",children:u.children},m,0,null),v=Kr(v,m,C,null),v.flags|=2,u.return=i,v.return=i,u.sibling=v,i.child=u,(i.mode&1)!==0&&Rs(i,n.child,null,C),i.child.memoizedState=wu(C),i.memoizedState=Eu,v);if((i.mode&1)===0)return tl(n,i,C,null);if(m.data==="$!"){if(u=m.nextSibling&&m.nextSibling.dataset,u)var F=u.dgst;return u=F,v=Error(t(419)),u=vu(v,u,void 0),tl(n,i,C,u)}if(F=(C&n.childLanes)!==0,In||F){if(u=on,u!==null){switch(C&-C){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(u.suspendedLanes|C))!==0?0:m,m!==0&&m!==v.retryLane&&(v.retryLane=m,ji(n,m),xi(u,n,m,-1))}return ju(),u=vu(Error(t(421))),tl(n,i,C,u)}return m.data==="$?"?(i.flags|=128,i.child=n.child,i=dx.bind(null,n),m._reactRetry=i,null):(n=v.treeContext,Hn=dr(m.nextSibling),Vn=i,Gt=!0,pi=null,n!==null&&(Jn[Qn++]=zi,Jn[Qn++]=Bi,Jn[Qn++]=jr,zi=n.id,Bi=n.overflow,jr=i),i=bu(i,u.children),i.flags|=4096,i)}function jp(n,i,o){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),nu(n.return,i,o)}function Tu(n,i,o,u,m){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:o,tailMode:m}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=u,v.tail=o,v.tailMode=m)}function Vp(n,i,o){var u=i.pendingProps,m=u.revealOrder,v=u.tail;if(wn(n,i,u.children,o),u=Wt.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&jp(n,o,i);else if(n.tag===19)jp(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Ot(Wt,u),(i.mode&1)===0)i.memoizedState=null;else switch(m){case"forwards":for(o=i.child,m=null;o!==null;)n=o.alternate,n!==null&&qo(n)===null&&(m=o),o=o.sibling;o=m,o===null?(m=i.child,i.child=null):(m=o.sibling,o.sibling=null),Tu(i,!1,m,o,v);break;case"backwards":for(o=null,m=i.child,i.child=null;m!==null;){if(n=m.alternate,n!==null&&qo(n)===null){i.child=m;break}n=m.sibling,m.sibling=o,o=m,m=n}Tu(i,!0,o,null,v);break;case"together":Tu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function nl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Hi(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Xr|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=Mr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=Mr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function Q0(n,i,o){switch(i.tag){case 3:Op(i),As();break;case 5:np(i);break;case 1:Ln(i.type)&&Oo(i);break;case 4:su(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,m=i.memoizedProps.value;Ot(Go,u._currentValue),u._currentValue=m;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Ot(Wt,Wt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?Bp(n,i,o):(Ot(Wt,Wt.current&1),n=Hi(n,i,o),n!==null?n.sibling:null);Ot(Wt,Wt.current&1);break;case 19:if(u=(o&i.childLanes)!==0,(n.flags&128)!==0){if(u)return Vp(n,i,o);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Ot(Wt,Wt.current),u)break;return null;case 22:case 23:return i.lanes=0,kp(n,i,o)}return Hi(n,i,o)}var Hp,Cu,Gp,Wp;Hp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Cu=function(){},Gp=function(n,i,o,u){var m=n.memoizedProps;if(m!==u){n=i.stateNode,Gr(Ri.current);var v=null;switch(o){case"input":m=W(n,m),u=W(n,u),v=[];break;case"select":m=de({},m,{value:void 0}),u=de({},u,{value:void 0}),v=[];break;case"textarea":m=A(n,m),u=A(n,u),v=[];break;default:typeof m.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=ko)}yt(o,u);var C;o=null;for(oe in m)if(!u.hasOwnProperty(oe)&&m.hasOwnProperty(oe)&&m[oe]!=null)if(oe==="style"){var F=m[oe];for(C in F)F.hasOwnProperty(C)&&(o||(o={}),o[C]="")}else oe!=="dangerouslySetInnerHTML"&&oe!=="children"&&oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&oe!=="autoFocus"&&(a.hasOwnProperty(oe)?v||(v=[]):(v=v||[]).push(oe,null));for(oe in u){var V=u[oe];if(F=m?.[oe],u.hasOwnProperty(oe)&&V!==F&&(V!=null||F!=null))if(oe==="style")if(F){for(C in F)!F.hasOwnProperty(C)||V&&V.hasOwnProperty(C)||(o||(o={}),o[C]="");for(C in V)V.hasOwnProperty(C)&&F[C]!==V[C]&&(o||(o={}),o[C]=V[C])}else o||(v||(v=[]),v.push(oe,o)),o=V;else oe==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,F=F?F.__html:void 0,V!=null&&F!==V&&(v=v||[]).push(oe,V)):oe==="children"?typeof V!="string"&&typeof V!="number"||(v=v||[]).push(oe,""+V):oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&(a.hasOwnProperty(oe)?(V!=null&&oe==="onScroll"&&jt("scroll",n),v||F===V||(v=[])):(v=v||[]).push(oe,V))}o&&(v=v||[]).push("style",o);var oe=v;(i.updateQueue=oe)&&(i.flags|=4)}},Wp=function(n,i,o,u){o!==u&&(i.flags|=4)};function Ha(n,i){if(!Gt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var u=null;o!==null;)o.alternate!==null&&(u=o),o=o.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function _n(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,u=0;if(i)for(var m=n.child;m!==null;)o|=m.lanes|m.childLanes,u|=m.subtreeFlags&14680064,u|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)o|=m.lanes|m.childLanes,u|=m.subtreeFlags,u|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=u,n.childLanes=o,i}function ex(n,i,o){var u=i.pendingProps;switch(Yc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(i),null;case 1:return Ln(i.type)&&Fo(),_n(i),null;case 3:return u=i.stateNode,Ds(),Vt(Dn),Vt(mn),lu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(Vo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,pi!==null&&(Ou(pi),pi=null))),Cu(n,i),_n(i),null;case 5:au(i);var m=Gr(Oa.current);if(o=i.type,n!==null&&i.stateNode!=null)Gp(n,i,o,u,m),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return _n(i),null}if(n=Gr(Ri.current),Vo(i)){u=i.stateNode,o=i.type;var v=i.memoizedProps;switch(u[Ai]=i,u[La]=v,n=(i.mode&1)!==0,o){case"dialog":jt("cancel",u),jt("close",u);break;case"iframe":case"object":case"embed":jt("load",u);break;case"video":case"audio":for(m=0;m<Na.length;m++)jt(Na[m],u);break;case"source":jt("error",u);break;case"img":case"image":case"link":jt("error",u),jt("load",u);break;case"details":jt("toggle",u);break;case"input":ve(u,v),jt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!v.multiple},jt("invalid",u);break;case"textarea":te(u,v),jt("invalid",u)}yt(o,v),m=null;for(var C in v)if(v.hasOwnProperty(C)){var F=v[C];C==="children"?typeof F=="string"?u.textContent!==F&&(v.suppressHydrationWarning!==!0&&Io(u.textContent,F,n),m=["children",F]):typeof F=="number"&&u.textContent!==""+F&&(v.suppressHydrationWarning!==!0&&Io(u.textContent,F,n),m=["children",""+F]):a.hasOwnProperty(C)&&F!=null&&C==="onScroll"&&jt("scroll",u)}switch(o){case"input":Fe(u),be(u,v,!0);break;case"textarea":Fe(u),ye(u);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(u.onclick=ko)}u=m,i.updateQueue=u,u!==null&&(i.flags|=4)}else{C=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=me(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=C.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=C.createElement(o,{is:u.is}):(n=C.createElement(o),o==="select"&&(C=n,u.multiple?C.multiple=!0:u.size&&(C.size=u.size))):n=C.createElementNS(n,o),n[Ai]=i,n[La]=u,Hp(n,i,!1,!1),i.stateNode=n;e:{switch(C=ht(o,u),o){case"dialog":jt("cancel",n),jt("close",n),m=u;break;case"iframe":case"object":case"embed":jt("load",n),m=u;break;case"video":case"audio":for(m=0;m<Na.length;m++)jt(Na[m],n);m=u;break;case"source":jt("error",n),m=u;break;case"img":case"image":case"link":jt("error",n),jt("load",n),m=u;break;case"details":jt("toggle",n),m=u;break;case"input":ve(n,u),m=W(n,u),jt("invalid",n);break;case"option":m=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},m=de({},u,{value:void 0}),jt("invalid",n);break;case"textarea":te(n,u),m=A(n,u),jt("invalid",n);break;default:m=u}yt(o,m),F=m;for(v in F)if(F.hasOwnProperty(v)){var V=F[v];v==="style"?st(n,V):v==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&je(n,V)):v==="children"?typeof V=="string"?(o!=="textarea"||V!=="")&&ut(n,V):typeof V=="number"&&ut(n,""+V):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(a.hasOwnProperty(v)?V!=null&&v==="onScroll"&&jt("scroll",n):V!=null&&N(n,v,V,C))}switch(o){case"input":Fe(n),be(n,u,!1);break;case"textarea":Fe(n),ye(n);break;case"option":u.value!=null&&n.setAttribute("value",""+Se(u.value));break;case"select":n.multiple=!!u.multiple,v=u.value,v!=null?I(n,!!u.multiple,v,!1):u.defaultValue!=null&&I(n,!!u.multiple,u.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=ko)}switch(o){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return _n(i),null;case 6:if(n&&i.stateNode!=null)Wp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(o=Gr(Oa.current),Gr(Ri.current),Vo(i)){if(u=i.stateNode,o=i.memoizedProps,u[Ai]=i,(v=u.nodeValue!==o)&&(n=Vn,n!==null))switch(n.tag){case 3:Io(u.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Io(u.nodeValue,o,(n.mode&1)!==0)}v&&(i.flags|=4)}else u=(o.nodeType===9?o:o.ownerDocument).createTextNode(u),u[Ai]=i,i.stateNode=u}return _n(i),null;case 13:if(Vt(Wt),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Gt&&Hn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)qf(),As(),i.flags|=98560,v=!1;else if(v=Vo(i),u!==null&&u.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=i.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[Ai]=i}else As(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;_n(i),v=!1}else pi!==null&&(Ou(pi),pi=null),v=!0;if(!v)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Wt.current&1)!==0?tn===0&&(tn=3):ju())),i.updateQueue!==null&&(i.flags|=4),_n(i),null);case 4:return Ds(),Cu(n,i),n===null&&Pa(i.stateNode.containerInfo),_n(i),null;case 10:return tu(i.type._context),_n(i),null;case 17:return Ln(i.type)&&Fo(),_n(i),null;case 19:if(Vt(Wt),v=i.memoizedState,v===null)return _n(i),null;if(u=(i.flags&128)!==0,C=v.rendering,C===null)if(u)Ha(v,!1);else{if(tn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(C=qo(n),C!==null){for(i.flags|=128,Ha(v,!1),u=C.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=o,o=i.child;o!==null;)v=o,n=u,v.flags&=14680066,C=v.alternate,C===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=C.childLanes,v.lanes=C.lanes,v.child=C.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=C.memoizedProps,v.memoizedState=C.memoizedState,v.updateQueue=C.updateQueue,v.type=C.type,n=C.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Ot(Wt,Wt.current&1|2),i.child}n=n.sibling}v.tail!==null&&Ne()>Us&&(i.flags|=128,u=!0,Ha(v,!1),i.lanes=4194304)}else{if(!u)if(n=qo(C),n!==null){if(i.flags|=128,u=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Ha(v,!0),v.tail===null&&v.tailMode==="hidden"&&!C.alternate&&!Gt)return _n(i),null}else 2*Ne()-v.renderingStartTime>Us&&o!==1073741824&&(i.flags|=128,u=!0,Ha(v,!1),i.lanes=4194304);v.isBackwards?(C.sibling=i.child,i.child=C):(o=v.last,o!==null?o.sibling=C:i.child=C,v.last=C)}return v.tail!==null?(i=v.tail,v.rendering=i,v.tail=i.sibling,v.renderingStartTime=Ne(),i.sibling=null,o=Wt.current,Ot(Wt,u?o&1|2:o&1),i):(_n(i),null);case 22:case 23:return Bu(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(Gn&1073741824)!==0&&(_n(i),i.subtreeFlags&6&&(i.flags|=8192)):_n(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function tx(n,i){switch(Yc(i),i.tag){case 1:return Ln(i.type)&&Fo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ds(),Vt(Dn),Vt(mn),lu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return au(i),null;case 13:if(Vt(Wt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));As()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Vt(Wt),null;case 4:return Ds(),null;case 10:return tu(i.type._context),null;case 22:case 23:return Bu(),null;case 24:return null;default:return null}}var il=!1,xn=!1,nx=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function Is(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(u){$t(n,i,u)}else o.current=null}function Au(n,i,o){try{o()}catch(u){$t(n,i,u)}}var Xp=!1;function ix(n,i){if(Bc=Eo,n=wf(),Dc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var m=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{o.nodeType,v.nodeType}catch{o=null;break e}var C=0,F=-1,V=-1,oe=0,Ce=0,Ae=n,Me=null;t:for(;;){for(var He;Ae!==o||m!==0&&Ae.nodeType!==3||(F=C+m),Ae!==v||u!==0&&Ae.nodeType!==3||(V=C+u),Ae.nodeType===3&&(C+=Ae.nodeValue.length),(He=Ae.firstChild)!==null;)Me=Ae,Ae=He;for(;;){if(Ae===n)break t;if(Me===o&&++oe===m&&(F=C),Me===v&&++Ce===u&&(V=C),(He=Ae.nextSibling)!==null)break;Ae=Me,Me=Ae.parentNode}Ae=He}o=F===-1||V===-1?null:{start:F,end:V}}else o=null}o=o||{start:0,end:0}}else o=null;for(jc={focusedElem:n,selectionRange:o},Eo=!1,Xe=i;Xe!==null;)if(i=Xe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Xe=n;else for(;Xe!==null;){i=Xe;try{var qe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var Ze=qe.memoizedProps,Yt=qe.memoizedState,ne=i.stateNode,G=ne.getSnapshotBeforeUpdate(i.elementType===i.type?Ze:mi(i.type,Ze),Yt);ne.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var ie=i.stateNode.containerInfo;ie.nodeType===1?ie.textContent="":ie.nodeType===9&&ie.documentElement&&ie.removeChild(ie.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(De){$t(i,i.return,De)}if(n=i.sibling,n!==null){n.return=i.return,Xe=n;break}Xe=i.return}return qe=Xp,Xp=!1,qe}function Ga(n,i,o){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var m=u=u.next;do{if((m.tag&n)===n){var v=m.destroy;m.destroy=void 0,v!==void 0&&Au(i,o,v)}m=m.next}while(m!==u)}}function rl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var u=o.create;o.destroy=u()}o=o.next}while(o!==i)}}function Ru(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function $p(n){var i=n.alternate;i!==null&&(n.alternate=null,$p(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ai],delete i[La],delete i[Wc],delete i[z0],delete i[B0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function qp(n){return n.tag===5||n.tag===3||n.tag===4}function Yp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||qp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Nu(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=ko));else if(u!==4&&(n=n.child,n!==null))for(Nu(n,i,o),n=n.sibling;n!==null;)Nu(n,i,o),n=n.sibling}function Pu(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(Pu(n,i,o),n=n.sibling;n!==null;)Pu(n,i,o),n=n.sibling}var dn=null,gi=!1;function _r(n,i,o){for(o=o.child;o!==null;)Kp(n,i,o),o=o.sibling}function Kp(n,i,o){if(Et&&typeof Et.onCommitFiberUnmount=="function")try{Et.onCommitFiberUnmount(Dt,o)}catch{}switch(o.tag){case 5:xn||Is(o,i);case 6:var u=dn,m=gi;dn=null,_r(n,i,o),dn=u,gi=m,dn!==null&&(gi?(n=dn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):dn.removeChild(o.stateNode));break;case 18:dn!==null&&(gi?(n=dn,o=o.stateNode,n.nodeType===8?Gc(n.parentNode,o):n.nodeType===1&&Gc(n,o),Ma(n)):Gc(dn,o.stateNode));break;case 4:u=dn,m=gi,dn=o.stateNode.containerInfo,gi=!0,_r(n,i,o),dn=u,gi=m;break;case 0:case 11:case 14:case 15:if(!xn&&(u=o.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){m=u=u.next;do{var v=m,C=v.destroy;v=v.tag,C!==void 0&&((v&2)!==0||(v&4)!==0)&&Au(o,i,C),m=m.next}while(m!==u)}_r(n,i,o);break;case 1:if(!xn&&(Is(o,i),u=o.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=o.memoizedProps,u.state=o.memoizedState,u.componentWillUnmount()}catch(F){$t(o,i,F)}_r(n,i,o);break;case 21:_r(n,i,o);break;case 22:o.mode&1?(xn=(u=xn)||o.memoizedState!==null,_r(n,i,o),xn=u):_r(n,i,o);break;default:_r(n,i,o)}}function Zp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new nx),i.forEach(function(u){var m=hx.bind(null,n,u);o.has(u)||(o.add(u),u.then(m,m))})}}function _i(n,i){var o=i.deletions;if(o!==null)for(var u=0;u<o.length;u++){var m=o[u];try{var v=n,C=i,F=C;e:for(;F!==null;){switch(F.tag){case 5:dn=F.stateNode,gi=!1;break e;case 3:dn=F.stateNode.containerInfo,gi=!0;break e;case 4:dn=F.stateNode.containerInfo,gi=!0;break e}F=F.return}if(dn===null)throw Error(t(160));Kp(v,C,m),dn=null,gi=!1;var V=m.alternate;V!==null&&(V.return=null),m.return=null}catch(oe){$t(m,i,oe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Jp(i,n),i=i.sibling}function Jp(n,i){var o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(_i(i,n),Pi(n),u&4){try{Ga(3,n,n.return),rl(3,n)}catch(Ze){$t(n,n.return,Ze)}try{Ga(5,n,n.return)}catch(Ze){$t(n,n.return,Ze)}}break;case 1:_i(i,n),Pi(n),u&512&&o!==null&&Is(o,o.return);break;case 5:if(_i(i,n),Pi(n),u&512&&o!==null&&Is(o,o.return),n.flags&32){var m=n.stateNode;try{ut(m,"")}catch(Ze){$t(n,n.return,Ze)}}if(u&4&&(m=n.stateNode,m!=null)){var v=n.memoizedProps,C=o!==null?o.memoizedProps:v,F=n.type,V=n.updateQueue;if(n.updateQueue=null,V!==null)try{F==="input"&&v.type==="radio"&&v.name!=null&&Ee(m,v),ht(F,C);var oe=ht(F,v);for(C=0;C<V.length;C+=2){var Ce=V[C],Ae=V[C+1];Ce==="style"?st(m,Ae):Ce==="dangerouslySetInnerHTML"?je(m,Ae):Ce==="children"?ut(m,Ae):N(m,Ce,Ae,oe)}switch(F){case"input":Re(m,v);break;case"textarea":ge(m,v);break;case"select":var Me=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!v.multiple;var He=v.value;He!=null?I(m,!!v.multiple,He,!1):Me!==!!v.multiple&&(v.defaultValue!=null?I(m,!!v.multiple,v.defaultValue,!0):I(m,!!v.multiple,v.multiple?[]:"",!1))}m[La]=v}catch(Ze){$t(n,n.return,Ze)}}break;case 6:if(_i(i,n),Pi(n),u&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,v=n.memoizedProps;try{m.nodeValue=v}catch(Ze){$t(n,n.return,Ze)}}break;case 3:if(_i(i,n),Pi(n),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Ma(i.containerInfo)}catch(Ze){$t(n,n.return,Ze)}break;case 4:_i(i,n),Pi(n);break;case 13:_i(i,n),Pi(n),m=n.child,m.flags&8192&&(v=m.memoizedState!==null,m.stateNode.isHidden=v,!v||m.alternate!==null&&m.alternate.memoizedState!==null||(Iu=Ne())),u&4&&Zp(n);break;case 22:if(Ce=o!==null&&o.memoizedState!==null,n.mode&1?(xn=(oe=xn)||Ce,_i(i,n),xn=oe):_i(i,n),Pi(n),u&8192){if(oe=n.memoizedState!==null,(n.stateNode.isHidden=oe)&&!Ce&&(n.mode&1)!==0)for(Xe=n,Ce=n.child;Ce!==null;){for(Ae=Xe=Ce;Xe!==null;){switch(Me=Xe,He=Me.child,Me.tag){case 0:case 11:case 14:case 15:Ga(4,Me,Me.return);break;case 1:Is(Me,Me.return);var qe=Me.stateNode;if(typeof qe.componentWillUnmount=="function"){u=Me,o=Me.return;try{i=u,qe.props=i.memoizedProps,qe.state=i.memoizedState,qe.componentWillUnmount()}catch(Ze){$t(u,o,Ze)}}break;case 5:Is(Me,Me.return);break;case 22:if(Me.memoizedState!==null){tm(Ae);continue}}He!==null?(He.return=Me,Xe=He):tm(Ae)}Ce=Ce.sibling}e:for(Ce=null,Ae=n;;){if(Ae.tag===5){if(Ce===null){Ce=Ae;try{m=Ae.stateNode,oe?(v=m.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(F=Ae.stateNode,V=Ae.memoizedProps.style,C=V!=null&&V.hasOwnProperty("display")?V.display:null,F.style.display=it("display",C))}catch(Ze){$t(n,n.return,Ze)}}}else if(Ae.tag===6){if(Ce===null)try{Ae.stateNode.nodeValue=oe?"":Ae.memoizedProps}catch(Ze){$t(n,n.return,Ze)}}else if((Ae.tag!==22&&Ae.tag!==23||Ae.memoizedState===null||Ae===n)&&Ae.child!==null){Ae.child.return=Ae,Ae=Ae.child;continue}if(Ae===n)break e;for(;Ae.sibling===null;){if(Ae.return===null||Ae.return===n)break e;Ce===Ae&&(Ce=null),Ae=Ae.return}Ce===Ae&&(Ce=null),Ae.sibling.return=Ae.return,Ae=Ae.sibling}}break;case 19:_i(i,n),Pi(n),u&4&&Zp(n);break;case 21:break;default:_i(i,n),Pi(n)}}function Pi(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(qp(o)){var u=o;break e}o=o.return}throw Error(t(160))}switch(u.tag){case 5:var m=u.stateNode;u.flags&32&&(ut(m,""),u.flags&=-33);var v=Yp(n);Pu(n,v,m);break;case 3:case 4:var C=u.stateNode.containerInfo,F=Yp(n);Nu(n,F,C);break;default:throw Error(t(161))}}catch(V){$t(n,n.return,V)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function rx(n,i,o){Xe=n,Qp(n)}function Qp(n,i,o){for(var u=(n.mode&1)!==0;Xe!==null;){var m=Xe,v=m.child;if(m.tag===22&&u){var C=m.memoizedState!==null||il;if(!C){var F=m.alternate,V=F!==null&&F.memoizedState!==null||xn;F=il;var oe=xn;if(il=C,(xn=V)&&!oe)for(Xe=m;Xe!==null;)C=Xe,V=C.child,C.tag===22&&C.memoizedState!==null?nm(m):V!==null?(V.return=C,Xe=V):nm(m);for(;v!==null;)Xe=v,Qp(v),v=v.sibling;Xe=m,il=F,xn=oe}em(n)}else(m.subtreeFlags&8772)!==0&&v!==null?(v.return=m,Xe=v):em(n)}}function em(n){for(;Xe!==null;){var i=Xe;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:xn||rl(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!xn)if(o===null)u.componentDidMount();else{var m=i.elementType===i.type?o.memoizedProps:mi(i.type,o.memoizedProps);u.componentDidUpdate(m,o.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var v=i.updateQueue;v!==null&&tp(i,v,u);break;case 3:var C=i.updateQueue;if(C!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}tp(i,C,o)}break;case 5:var F=i.stateNode;if(o===null&&i.flags&4){o=F;var V=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&o.focus();break;case"img":V.src&&(o.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var oe=i.alternate;if(oe!==null){var Ce=oe.memoizedState;if(Ce!==null){var Ae=Ce.dehydrated;Ae!==null&&Ma(Ae)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}xn||i.flags&512&&Ru(i)}catch(Me){$t(i,i.return,Me)}}if(i===n){Xe=null;break}if(o=i.sibling,o!==null){o.return=i.return,Xe=o;break}Xe=i.return}}function tm(n){for(;Xe!==null;){var i=Xe;if(i===n){Xe=null;break}var o=i.sibling;if(o!==null){o.return=i.return,Xe=o;break}Xe=i.return}}function nm(n){for(;Xe!==null;){var i=Xe;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{rl(4,i)}catch(V){$t(i,o,V)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var m=i.return;try{u.componentDidMount()}catch(V){$t(i,m,V)}}var v=i.return;try{Ru(i)}catch(V){$t(i,v,V)}break;case 5:var C=i.return;try{Ru(i)}catch(V){$t(i,C,V)}}}catch(V){$t(i,i.return,V)}if(i===n){Xe=null;break}var F=i.sibling;if(F!==null){F.return=i.return,Xe=F;break}Xe=i.return}}var sx=Math.ceil,sl=R.ReactCurrentDispatcher,Du=R.ReactCurrentOwner,ni=R.ReactCurrentBatchConfig,Tt=0,on=null,Kt=null,hn=0,Gn=0,ks=hr(0),tn=0,Wa=null,Xr=0,al=0,Lu=0,Xa=null,kn=null,Iu=0,Us=1/0,Gi=null,ol=!1,ku=null,xr=null,ll=!1,vr=null,cl=0,$a=0,Uu=null,ul=-1,dl=0;function bn(){return(Tt&6)!==0?Ne():ul!==-1?ul:ul=Ne()}function yr(n){return(n.mode&1)===0?1:(Tt&2)!==0&&hn!==0?hn&-hn:V0.transition!==null?(dl===0&&(dl=En()),dl):(n=It,n!==0||(n=window.event,n=n===void 0?16:rf(n.type)),n)}function xi(n,i,o,u){if(50<$a)throw $a=0,Uu=null,Error(t(185));Pn(n,o,u),((Tt&2)===0||n!==on)&&(n===on&&((Tt&2)===0&&(al|=o),tn===4&&Sr(n,hn)),Un(n,u),o===1&&Tt===0&&(i.mode&1)===0&&(Us=Ne()+500,zo&&pr()))}function Un(n,i){var o=n.callbackNode;Kn(n,i);var u=Ci(n,n===on?hn:0);if(u===0)o!==null&&ue(o),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(o!=null&&ue(o),i===1)n.tag===0?j0(rm.bind(null,n)):Hf(rm.bind(null,n)),F0(function(){(Tt&6)===0&&pr()}),o=null;else{switch(Yh(u)){case 1:o=Ke;break;case 4:o=lt;break;case 16:o=dt;break;case 536870912:o=wt;break;default:o=dt}o=hm(o,im.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function im(n,i){if(ul=-1,dl=0,(Tt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Fs()&&n.callbackNode!==o)return null;var u=Ci(n,n===on?hn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=hl(n,u);else{i=u;var m=Tt;Tt|=2;var v=am();(on!==n||hn!==i)&&(Gi=null,Us=Ne()+500,qr(n,i));do try{lx();break}catch(F){sm(n,F)}while(!0);eu(),sl.current=v,Tt=m,Kt!==null?i=0:(on=null,hn=0,i=tn)}if(i!==0){if(i===2&&(m=Ui(n),m!==0&&(u=m,i=Fu(n,m))),i===1)throw o=Wa,qr(n,0),Sr(n,u),Un(n,Ne()),o;if(i===6)Sr(n,u);else{if(m=n.current.alternate,(u&30)===0&&!ax(m)&&(i=hl(n,u),i===2&&(v=Ui(n),v!==0&&(u=v,i=Fu(n,v))),i===1))throw o=Wa,qr(n,0),Sr(n,u),Un(n,Ne()),o;switch(n.finishedWork=m,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Yr(n,kn,Gi);break;case 3:if(Sr(n,u),(u&130023424)===u&&(i=Iu+500-Ne(),10<i)){if(Ci(n,0)!==0)break;if(m=n.suspendedLanes,(m&u)!==u){bn(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=Hc(Yr.bind(null,n,kn,Gi),i);break}Yr(n,kn,Gi);break;case 4:if(Sr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,m=-1;0<u;){var C=31-mt(u);v=1<<C,C=i[C],C>m&&(m=C),u&=~v}if(u=m,u=Ne()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*sx(u/1960))-u,10<u){n.timeoutHandle=Hc(Yr.bind(null,n,kn,Gi),u);break}Yr(n,kn,Gi);break;case 5:Yr(n,kn,Gi);break;default:throw Error(t(329))}}}return Un(n,Ne()),n.callbackNode===o?im.bind(null,n):null}function Fu(n,i){var o=Xa;return n.current.memoizedState.isDehydrated&&(qr(n,i).flags|=256),n=hl(n,i),n!==2&&(i=kn,kn=o,i!==null&&Ou(i)),n}function Ou(n){kn===null?kn=n:kn.push.apply(kn,n)}function ax(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var u=0;u<o.length;u++){var m=o[u],v=m.getSnapshot;m=m.value;try{if(!fi(v(),m))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Sr(n,i){for(i&=~Lu,i&=~al,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-mt(i),u=1<<o;n[o]=-1,i&=~u}}function rm(n){if((Tt&6)!==0)throw Error(t(327));Fs();var i=Ci(n,0);if((i&1)===0)return Un(n,Ne()),null;var o=hl(n,i);if(n.tag!==0&&o===2){var u=Ui(n);u!==0&&(i=u,o=Fu(n,u))}if(o===1)throw o=Wa,qr(n,0),Sr(n,i),Un(n,Ne()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Yr(n,kn,Gi),Un(n,Ne()),null}function zu(n,i){var o=Tt;Tt|=1;try{return n(i)}finally{Tt=o,Tt===0&&(Us=Ne()+500,zo&&pr())}}function $r(n){vr!==null&&vr.tag===0&&(Tt&6)===0&&Fs();var i=Tt;Tt|=1;var o=ni.transition,u=It;try{if(ni.transition=null,It=1,n)return n()}finally{It=u,ni.transition=o,Tt=i,(Tt&6)===0&&pr()}}function Bu(){Gn=ks.current,Vt(ks)}function qr(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,U0(o)),Kt!==null)for(o=Kt.return;o!==null;){var u=o;switch(Yc(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Fo();break;case 3:Ds(),Vt(Dn),Vt(mn),lu();break;case 5:au(u);break;case 4:Ds();break;case 13:Vt(Wt);break;case 19:Vt(Wt);break;case 10:tu(u.type._context);break;case 22:case 23:Bu()}o=o.return}if(on=n,Kt=n=Mr(n.current,null),hn=Gn=i,tn=0,Wa=null,Lu=al=Xr=0,kn=Xa=null,Hr!==null){for(i=0;i<Hr.length;i++)if(o=Hr[i],u=o.interleaved,u!==null){o.interleaved=null;var m=u.next,v=o.pending;if(v!==null){var C=v.next;v.next=m,u.next=C}o.pending=u}Hr=null}return n}function sm(n,i){do{var o=Kt;try{if(eu(),Yo.current=Qo,Ko){for(var u=Xt.memoizedState;u!==null;){var m=u.queue;m!==null&&(m.pending=null),u=u.next}Ko=!1}if(Wr=0,an=en=Xt=null,za=!1,Ba=0,Du.current=null,o===null||o.return===null){tn=1,Wa=i,Kt=null;break}e:{var v=n,C=o.return,F=o,V=i;if(i=hn,F.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var oe=V,Ce=F,Ae=Ce.tag;if((Ce.mode&1)===0&&(Ae===0||Ae===11||Ae===15)){var Me=Ce.alternate;Me?(Ce.updateQueue=Me.updateQueue,Ce.memoizedState=Me.memoizedState,Ce.lanes=Me.lanes):(Ce.updateQueue=null,Ce.memoizedState=null)}var He=Np(C);if(He!==null){He.flags&=-257,Pp(He,C,F,v,i),He.mode&1&&Rp(v,oe,i),i=He,V=oe;var qe=i.updateQueue;if(qe===null){var Ze=new Set;Ze.add(V),i.updateQueue=Ze}else qe.add(V);break e}else{if((i&1)===0){Rp(v,oe,i),ju();break e}V=Error(t(426))}}else if(Gt&&F.mode&1){var Yt=Np(C);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),Pp(Yt,C,F,v,i),Jc(Ls(V,F));break e}}v=V=Ls(V,F),tn!==4&&(tn=2),Xa===null?Xa=[v]:Xa.push(v),v=C;do{switch(v.tag){case 3:v.flags|=65536,i&=-i,v.lanes|=i;var ne=Cp(v,V,i);ep(v,ne);break e;case 1:F=V;var G=v.type,ie=v.stateNode;if((v.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||ie!==null&&typeof ie.componentDidCatch=="function"&&(xr===null||!xr.has(ie)))){v.flags|=65536,i&=-i,v.lanes|=i;var De=Ap(v,F,i);ep(v,De);break e}}v=v.return}while(v!==null)}lm(o)}catch(et){i=et,Kt===o&&o!==null&&(Kt=o=o.return);continue}break}while(!0)}function am(){var n=sl.current;return sl.current=Qo,n===null?Qo:n}function ju(){(tn===0||tn===3||tn===2)&&(tn=4),on===null||(Xr&268435455)===0&&(al&268435455)===0||Sr(on,hn)}function hl(n,i){var o=Tt;Tt|=2;var u=am();(on!==n||hn!==i)&&(Gi=null,qr(n,i));do try{ox();break}catch(m){sm(n,m)}while(!0);if(eu(),Tt=o,sl.current=u,Kt!==null)throw Error(t(261));return on=null,hn=0,tn}function ox(){for(;Kt!==null;)om(Kt)}function lx(){for(;Kt!==null&&!K();)om(Kt)}function om(n){var i=dm(n.alternate,n,Gn);n.memoizedProps=n.pendingProps,i===null?lm(n):Kt=i,Du.current=null}function lm(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=ex(o,i,Gn),o!==null){Kt=o;return}}else{if(o=tx(o,i),o!==null){o.flags&=32767,Kt=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{tn=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=n}while(i!==null);tn===0&&(tn=5)}function Yr(n,i,o){var u=It,m=ni.transition;try{ni.transition=null,It=1,cx(n,i,o,u)}finally{ni.transition=m,It=u}return null}function cx(n,i,o,u){do Fs();while(vr!==null);if((Tt&6)!==0)throw Error(t(327));o=n.finishedWork;var m=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=o.lanes|o.childLanes;if(yo(n,v),n===on&&(Kt=on=null,hn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||ll||(ll=!0,hm(dt,function(){return Fs(),null})),v=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||v){v=ni.transition,ni.transition=null;var C=It;It=1;var F=Tt;Tt|=4,Du.current=null,ix(n,o),Jp(o,n),R0(jc),Eo=!!Bc,jc=Bc=null,n.current=o,rx(o),Le(),Tt=F,It=C,ni.transition=v}else n.current=o;if(ll&&(ll=!1,vr=n,cl=m),v=n.pendingLanes,v===0&&(xr=null),fn(o.stateNode),Un(n,Ne()),i!==null)for(u=n.onRecoverableError,o=0;o<i.length;o++)m=i[o],u(m.value,{componentStack:m.stack,digest:m.digest});if(ol)throw ol=!1,n=ku,ku=null,n;return(cl&1)!==0&&n.tag!==0&&Fs(),v=n.pendingLanes,(v&1)!==0?n===Uu?$a++:($a=0,Uu=n):$a=0,pr(),null}function Fs(){if(vr!==null){var n=Yh(cl),i=ni.transition,o=It;try{if(ni.transition=null,It=16>n?16:n,vr===null)var u=!1;else{if(n=vr,vr=null,cl=0,(Tt&6)!==0)throw Error(t(331));var m=Tt;for(Tt|=4,Xe=n.current;Xe!==null;){var v=Xe,C=v.child;if((Xe.flags&16)!==0){var F=v.deletions;if(F!==null){for(var V=0;V<F.length;V++){var oe=F[V];for(Xe=oe;Xe!==null;){var Ce=Xe;switch(Ce.tag){case 0:case 11:case 15:Ga(8,Ce,v)}var Ae=Ce.child;if(Ae!==null)Ae.return=Ce,Xe=Ae;else for(;Xe!==null;){Ce=Xe;var Me=Ce.sibling,He=Ce.return;if($p(Ce),Ce===oe){Xe=null;break}if(Me!==null){Me.return=He,Xe=Me;break}Xe=He}}}var qe=v.alternate;if(qe!==null){var Ze=qe.child;if(Ze!==null){qe.child=null;do{var Yt=Ze.sibling;Ze.sibling=null,Ze=Yt}while(Ze!==null)}}Xe=v}}if((v.subtreeFlags&2064)!==0&&C!==null)C.return=v,Xe=C;else e:for(;Xe!==null;){if(v=Xe,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:Ga(9,v,v.return)}var ne=v.sibling;if(ne!==null){ne.return=v.return,Xe=ne;break e}Xe=v.return}}var G=n.current;for(Xe=G;Xe!==null;){C=Xe;var ie=C.child;if((C.subtreeFlags&2064)!==0&&ie!==null)ie.return=C,Xe=ie;else e:for(C=G;Xe!==null;){if(F=Xe,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:rl(9,F)}}catch(et){$t(F,F.return,et)}if(F===C){Xe=null;break e}var De=F.sibling;if(De!==null){De.return=F.return,Xe=De;break e}Xe=F.return}}if(Tt=m,pr(),Et&&typeof Et.onPostCommitFiberRoot=="function")try{Et.onPostCommitFiberRoot(Dt,n)}catch{}u=!0}return u}finally{It=o,ni.transition=i}}return!1}function cm(n,i,o){i=Ls(o,i),i=Cp(n,i,1),n=gr(n,i,1),i=bn(),n!==null&&(Pn(n,1,i),Un(n,i))}function $t(n,i,o){if(n.tag===3)cm(n,n,o);else for(;i!==null;){if(i.tag===3){cm(i,n,o);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(xr===null||!xr.has(u))){n=Ls(o,n),n=Ap(i,n,1),i=gr(i,n,1),n=bn(),i!==null&&(Pn(i,1,n),Un(i,n));break}}i=i.return}}function ux(n,i,o){var u=n.pingCache;u!==null&&u.delete(i),i=bn(),n.pingedLanes|=n.suspendedLanes&o,on===n&&(hn&o)===o&&(tn===4||tn===3&&(hn&130023424)===hn&&500>Ne()-Iu?qr(n,0):Lu|=o),Un(n,i)}function um(n,i){i===0&&((n.mode&1)===0?i=1:(i=hi,hi<<=1,(hi&130023424)===0&&(hi=4194304)));var o=bn();n=ji(n,i),n!==null&&(Pn(n,i,o),Un(n,o))}function dx(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),um(n,o)}function hx(n,i){var o=0;switch(n.tag){case 13:var u=n.stateNode,m=n.memoizedState;m!==null&&(o=m.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),um(n,o)}var dm;dm=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Dn.current)In=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return In=!1,Q0(n,i,o);In=(n.flags&131072)!==0}else In=!1,Gt&&(i.flags&1048576)!==0&&Gf(i,jo,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;nl(n,i),n=i.pendingProps;var m=bs(i,mn.current);Ps(i,o),m=du(null,i,u,n,m,o);var v=hu();return i.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Ln(u)?(v=!0,Oo(i)):v=!1,i.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,ru(i),m.updater=el,i.stateNode=m,m._reactInternals=i,xu(i,u,n,o),i=Mu(null,i,u,!0,v,o)):(i.tag=0,Gt&&v&&qc(i),wn(null,i,m,o),i=i.child),i;case 16:u=i.elementType;e:{switch(nl(n,i),n=i.pendingProps,m=u._init,u=m(u._payload),i.type=u,m=i.tag=px(u),n=mi(u,n),m){case 0:i=Su(null,i,u,n,o);break e;case 1:i=Fp(null,i,u,n,o);break e;case 11:i=Dp(null,i,u,n,o);break e;case 14:i=Lp(null,i,u,mi(u.type,n),o);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,m=i.pendingProps,m=i.elementType===u?m:mi(u,m),Su(n,i,u,m,o);case 1:return u=i.type,m=i.pendingProps,m=i.elementType===u?m:mi(u,m),Fp(n,i,u,m,o);case 3:e:{if(Op(i),n===null)throw Error(t(387));u=i.pendingProps,v=i.memoizedState,m=v.element,Qf(n,i),$o(i,u,null,o);var C=i.memoizedState;if(u=C.element,v.isDehydrated)if(v={element:u,isDehydrated:!1,cache:C.cache,pendingSuspenseBoundaries:C.pendingSuspenseBoundaries,transitions:C.transitions},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){m=Ls(Error(t(423)),i),i=zp(n,i,u,o,m);break e}else if(u!==m){m=Ls(Error(t(424)),i),i=zp(n,i,u,o,m);break e}else for(Hn=dr(i.stateNode.containerInfo.firstChild),Vn=i,Gt=!0,pi=null,o=Zf(i,null,u,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(As(),u===m){i=Hi(n,i,o);break e}wn(n,i,u,o)}i=i.child}return i;case 5:return np(i),n===null&&Zc(i),u=i.type,m=i.pendingProps,v=n!==null?n.memoizedProps:null,C=m.children,Vc(u,m)?C=null:v!==null&&Vc(u,v)&&(i.flags|=32),Up(n,i),wn(n,i,C,o),i.child;case 6:return n===null&&Zc(i),null;case 13:return Bp(n,i,o);case 4:return su(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Rs(i,null,u,o):wn(n,i,u,o),i.child;case 11:return u=i.type,m=i.pendingProps,m=i.elementType===u?m:mi(u,m),Dp(n,i,u,m,o);case 7:return wn(n,i,i.pendingProps,o),i.child;case 8:return wn(n,i,i.pendingProps.children,o),i.child;case 12:return wn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(u=i.type._context,m=i.pendingProps,v=i.memoizedProps,C=m.value,Ot(Go,u._currentValue),u._currentValue=C,v!==null)if(fi(v.value,C)){if(v.children===m.children&&!Dn.current){i=Hi(n,i,o);break e}}else for(v=i.child,v!==null&&(v.return=i);v!==null;){var F=v.dependencies;if(F!==null){C=v.child;for(var V=F.firstContext;V!==null;){if(V.context===u){if(v.tag===1){V=Vi(-1,o&-o),V.tag=2;var oe=v.updateQueue;if(oe!==null){oe=oe.shared;var Ce=oe.pending;Ce===null?V.next=V:(V.next=Ce.next,Ce.next=V),oe.pending=V}}v.lanes|=o,V=v.alternate,V!==null&&(V.lanes|=o),nu(v.return,o,i),F.lanes|=o;break}V=V.next}}else if(v.tag===10)C=v.type===i.type?null:v.child;else if(v.tag===18){if(C=v.return,C===null)throw Error(t(341));C.lanes|=o,F=C.alternate,F!==null&&(F.lanes|=o),nu(C,o,i),C=v.sibling}else C=v.child;if(C!==null)C.return=v;else for(C=v;C!==null;){if(C===i){C=null;break}if(v=C.sibling,v!==null){v.return=C.return,C=v;break}C=C.return}v=C}wn(n,i,m.children,o),i=i.child}return i;case 9:return m=i.type,u=i.pendingProps.children,Ps(i,o),m=ei(m),u=u(m),i.flags|=1,wn(n,i,u,o),i.child;case 14:return u=i.type,m=mi(u,i.pendingProps),m=mi(u.type,m),Lp(n,i,u,m,o);case 15:return Ip(n,i,i.type,i.pendingProps,o);case 17:return u=i.type,m=i.pendingProps,m=i.elementType===u?m:mi(u,m),nl(n,i),i.tag=1,Ln(u)?(n=!0,Oo(i)):n=!1,Ps(i,o),bp(i,u,m),xu(i,u,m,o),Mu(null,i,u,!0,n,o);case 19:return Vp(n,i,o);case 22:return kp(n,i,o)}throw Error(t(156,i.tag))};function hm(n,i){return ce(n,i)}function fx(n,i,o,u){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(n,i,o,u){return new fx(n,i,o,u)}function Vu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function px(n){if(typeof n=="function")return Vu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===j)return 11;if(n===pe)return 14}return 2}function Mr(n,i){var o=n.alternate;return o===null?(o=ii(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function fl(n,i,o,u,m,v){var C=2;if(u=n,typeof n=="function")Vu(n)&&(C=1);else if(typeof n=="string")C=5;else e:switch(n){case k:return Kr(o.children,m,v,i);case z:C=8,m|=8;break;case E:return n=ii(12,o,i,m|2),n.elementType=E,n.lanes=v,n;case Z:return n=ii(13,o,i,m),n.elementType=Z,n.lanes=v,n;case le:return n=ii(19,o,i,m),n.elementType=le,n.lanes=v,n;case _e:return pl(o,m,v,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case T:C=10;break e;case U:C=9;break e;case j:C=11;break e;case pe:C=14;break e;case re:C=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ii(C,o,i,m),i.elementType=n,i.type=u,i.lanes=v,i}function Kr(n,i,o,u){return n=ii(7,n,u,i),n.lanes=o,n}function pl(n,i,o,u){return n=ii(22,n,u,i),n.elementType=_e,n.lanes=o,n.stateNode={isHidden:!1},n}function Hu(n,i,o){return n=ii(6,n,null,i),n.lanes=o,n}function Gu(n,i,o){return i=ii(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function mx(n,i,o,u,m){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zn(0),this.expirationTimes=Zn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zn(0),this.identifierPrefix=u,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function Wu(n,i,o,u,m,v,C,F,V){return n=new mx(n,i,o,F,V),i===1?(i=1,v===!0&&(i|=8)):i=0,v=ii(3,null,null,i),n.current=v,v.stateNode=n,v.memoizedState={element:u,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},ru(v),n}function gx(n,i,o){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:u==null?null:""+u,children:n,containerInfo:i,implementation:o}}function fm(n){if(!n)return fr;n=n._reactInternals;e:{if(Ti(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Ln(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(Ln(o))return jf(n,o,i)}return i}function pm(n,i,o,u,m,v,C,F,V){return n=Wu(o,u,!0,n,m,v,C,F,V),n.context=fm(null),o=n.current,u=bn(),m=yr(o),v=Vi(u,m),v.callback=i??null,gr(o,v,m),n.current.lanes=m,Pn(n,m,u),Un(n,u),n}function ml(n,i,o,u){var m=i.current,v=bn(),C=yr(m);return o=fm(o),i.context===null?i.context=o:i.pendingContext=o,i=Vi(v,C),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=gr(m,i,C),n!==null&&(xi(n,m,C,v),Xo(n,m,C)),C}function gl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function mm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Xu(n,i){mm(n,i),(n=n.alternate)&&mm(n,i)}function _x(){return null}var gm=typeof reportError=="function"?reportError:function(n){console.error(n)};function $u(n){this._internalRoot=n}_l.prototype.render=$u.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));ml(n,i,null,null)},_l.prototype.unmount=$u.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;$r(function(){ml(null,n,null,null)}),i[Fi]=null}};function _l(n){this._internalRoot=n}_l.prototype.unstable_scheduleHydration=function(n){if(n){var i=Jh();n={blockedOn:null,target:n,priority:i};for(var o=0;o<lr.length&&i!==0&&i<lr[o].priority;o++);lr.splice(o,0,n),o===0&&tf(n)}};function qu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function xl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function _m(){}function xx(n,i,o,u,m){if(m){if(typeof u=="function"){var v=u;u=function(){var oe=gl(C);v.call(oe)}}var C=pm(i,u,n,0,null,!1,!1,"",_m);return n._reactRootContainer=C,n[Fi]=C.current,Pa(n.nodeType===8?n.parentNode:n),$r(),C}for(;m=n.lastChild;)n.removeChild(m);if(typeof u=="function"){var F=u;u=function(){var oe=gl(V);F.call(oe)}}var V=Wu(n,0,!1,null,null,!1,!1,"",_m);return n._reactRootContainer=V,n[Fi]=V.current,Pa(n.nodeType===8?n.parentNode:n),$r(function(){ml(i,V,o,u)}),V}function vl(n,i,o,u,m){var v=o._reactRootContainer;if(v){var C=v;if(typeof m=="function"){var F=m;m=function(){var V=gl(C);F.call(V)}}ml(i,C,n,m)}else C=xx(o,i,n,m,u);return gl(C)}Kh=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=Qt(i.pendingLanes);o!==0&&(xc(i,o|1),Un(i,Ne()),(Tt&6)===0&&(Us=Ne()+500,pr()))}break;case 13:$r(function(){var u=ji(n,1);if(u!==null){var m=bn();xi(u,n,1,m)}}),Xu(n,1)}},vc=function(n){if(n.tag===13){var i=ji(n,134217728);if(i!==null){var o=bn();xi(i,n,134217728,o)}Xu(n,134217728)}},Zh=function(n){if(n.tag===13){var i=yr(n),o=ji(n,i);if(o!==null){var u=bn();xi(o,n,i,u)}Xu(n,i)}},Jh=function(){return It},Qh=function(n,i){var o=It;try{return It=n,i()}finally{It=o}},Ue=function(n,i,o){switch(i){case"input":if(Re(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var u=o[i];if(u!==n&&u.form===n.form){var m=Uo(u);if(!m)throw Error(t(90));tt(u),Re(u,m)}}}break;case"textarea":ge(n,o);break;case"select":i=o.value,i!=null&&I(n,!!o.multiple,i,!1)}},Bt=zu,Jt=$r;var vx={usingClientEntryPoint:!1,Events:[Ia,Es,Uo,ze,ft,zu]},qa={findFiberByHostInstance:zr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},yx={bundleType:qa.bundleType,version:qa.version,rendererPackageName:qa.rendererPackageName,rendererConfig:qa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=P(n),n===null?null:n.stateNode},findFiberByHostInstance:qa.findFiberByHostInstance||_x,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yl.isDisabled&&yl.supportsFiber)try{Dt=yl.inject(yx),Et=yl}catch{}}return Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vx,Fn.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!qu(i))throw Error(t(200));return gx(n,i,null,o)},Fn.createRoot=function(n,i){if(!qu(n))throw Error(t(299));var o=!1,u="",m=gm;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(m=i.onRecoverableError)),i=Wu(n,1,!1,null,null,o,!1,u,m),n[Fi]=i.current,Pa(n.nodeType===8?n.parentNode:n),new $u(i)},Fn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=P(i),n=n===null?null:n.stateNode,n},Fn.flushSync=function(n){return $r(n)},Fn.hydrate=function(n,i,o){if(!xl(i))throw Error(t(200));return vl(null,n,i,!0,o)},Fn.hydrateRoot=function(n,i,o){if(!qu(n))throw Error(t(405));var u=o!=null&&o.hydratedSources||null,m=!1,v="",C=gm;if(o!=null&&(o.unstable_strictMode===!0&&(m=!0),o.identifierPrefix!==void 0&&(v=o.identifierPrefix),o.onRecoverableError!==void 0&&(C=o.onRecoverableError)),i=pm(i,null,n,1,o??null,m,!1,v,C),n[Fi]=i.current,Pa(n),u)for(n=0;n<u.length;n++)o=u[n],m=o._getVersion,m=m(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,m]:i.mutableSourceEagerHydrationData.push(o,m);return new _l(i)},Fn.render=function(n,i,o){if(!xl(i))throw Error(t(200));return vl(null,n,i,!1,o)},Fn.unmountComponentAtNode=function(n){if(!xl(n))throw Error(t(40));return n._reactRootContainer?($r(function(){vl(null,null,n,!1,function(){n._reactRootContainer=null,n[Fi]=null})}),!0):!1},Fn.unstable_batchedUpdates=zu,Fn.unstable_renderSubtreeIntoContainer=function(n,i,o,u){if(!xl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return vl(n,i,o,!1,u)},Fn.version="18.3.1-next-f1338f8080-20240426",Fn}var bm;function Ax(){if(bm)return Zu.exports;bm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Zu.exports=Cx(),Zu.exports}var Tm;function Rx(){if(Tm)return Sl;Tm=1;var s=Ax();return Sl.createRoot=s.createRoot,Sl.hydrateRoot=s.hydrateRoot,Sl}var Nx=Rx();const Px=Xg(Nx);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dx=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),$g=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Lx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ix=we.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:a="",children:l,iconNode:c,...d},f)=>we.createElement("svg",{ref:f,...Lx,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:$g("lucide",a),...d},[...c.map(([p,_])=>we.createElement(p,_)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt=(s,e)=>{const t=we.forwardRef(({className:r,...a},l)=>we.createElement(Ix,{ref:l,iconNode:e,className:$g(`lucide-${Dx(s)}`,r),...a}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kx=rt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qg=rt("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=rt("BookmarkPlus",[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}],["line",{x1:"12",x2:"12",y1:"7",y2:"13",key:"1cppfj"}],["line",{x1:"15",x2:"9",y1:"10",y2:"10",key:"1gty7f"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ud=rt("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fx=rt("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ch=rt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ox=rt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zx=rt("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ah=rt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fd=rt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg=rt("Columns2",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg=rt("Columns3",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zg=rt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bx=rt("Cuboid",[["path",{d:"m21.12 6.4-6.05-4.06a2 2 0 0 0-2.17-.05L2.95 8.41a2 2 0 0 0-.95 1.7v5.82a2 2 0 0 0 .88 1.66l6.05 4.07a2 2 0 0 0 2.17.05l9.95-6.12a2 2 0 0 0 .95-1.7V8.06a2 2 0 0 0-.88-1.66Z",key:"1u2ovd"}],["path",{d:"M10 22v-8L2.25 9.15",key:"11pn4q"}],["path",{d:"m10 14 11.77-6.87",key:"1kt1wh"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const na=rt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=rt("Expand",[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8",key:"1c15vz"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6",key:"1fsnz2"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6",key:"hawz9i"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6",key:"u9ee12"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jg=rt("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Od=rt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qg=rt("FileCode2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=rt("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=rt("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gx=rt("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rh=rt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e_=rt("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=rt("ListTree",[["path",{d:"M21 12h-8",key:"1bmf0i"}],["path",{d:"M21 6H8",key:"1pqkrb"}],["path",{d:"M21 18h-8",key:"1tm79t"}],["path",{d:"M3 6v4c0 1.1.9 2 2 2h3",key:"1ywdgy"}],["path",{d:"M3 10v6c0 1.1.9 2 2 2h3",key:"2wc746"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qs=rt("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t_=rt("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xx=rt("Maximize",[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=rt("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=rt("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yx=rt("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=rt("PanelLeftClose",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m16 15-3-3 3-3",key:"14y99z"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=rt("PanelLeftOpen",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m14 9 3 3-3 3",key:"8010ee"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nh=rt("PenTool",[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=rt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lo=rt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=rt("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n_=rt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zd=rt("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=rt("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=rt("Scissors",[["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M8.12 8.12 12 12",key:"1alkpv"}],["path",{d:"M20 4 8.12 15.88",key:"xgtan2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M14.8 14.8 20 20",key:"ptml3r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i_=rt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=rt("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=rt("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=rt("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cs=rt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=rt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=rt("Table2",[["path",{d:"M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",key:"gugj83"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=rt("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const co=rt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=rt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=rt("WandSparkles",[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const us=rt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);class cv{constructor(){this.worker=null,this.seq=1,this.pending=new Map,this.readyPromise=null}ensureWorker(){return this.worker||(this.worker=new Worker(new URL(""+new URL("cadWorker-BgIezX5h.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=e=>{const{id:t,ok:r,data:a,error:l}=e.data,c=this.pending.get(t);c&&(this.pending.delete(t),r?c.resolve(a):c.reject(l))},this.worker.onerror=e=>{for(const t of this.pending.values())t.reject({ErrCau:e.message||"CAD Web Worker crashed",ErrLoc:"OpenCASCADE WASM Worker",CorrAct:"Reload the page or reduce geometric complexity."});this.pending.clear()}),this.worker}call(e,t={}){const r=this.ensureWorker(),a=this.seq++;return new Promise((l,c)=>{this.pending.set(a,{resolve:l,reject:c}),r.postMessage({id:a,type:e,payload:t})})}init(){return this.readyPromise||(this.readyPromise=this.call("INIT")),this.readyPromise}build(e){return this.call("BUILD",e)}async exportSTEP(e){const{buffer:t,mime:r}=await this.call("EXPORT_STEP",{docName:e});return new Blob([t],{type:r})}async exportSTL(e,t=.04){const{buffer:r,mime:a}=await this.call("EXPORT_STL",{docName:e,tolerance:t});return new Blob([r],{type:a})}async exportBlueprintSVG(e){const{svg:t}=await this.call("EXPORT_SVG",{docName:e});return t}}const os=new cv,Ph="paramcad_user_cases_v2",oa=[{id:"tool_cabinet",name:"工业移动工具柜 (Rolling Tool Cabinet)",category:"整机产品/工业家具",emoji:"🗄️",tags:["工具柜","抽屉柜","储物柜","柜子","tool","cabinet","drawer","推车","工具车","装配体"],description:"多零件参数化整机装配体：含钢板主柜体、N 层联动抽屉、铝合金拉手、顶部防滑围边工作台、侧推钢管扶手与 4 只重型万向脚轮，改尺寸或抽屉层数全自动重算，支持爆炸图与多实体 STEP 导出。",mode:"ecip",params:[{key:"cab_w",label:"柜体总宽 (X)",value:680,min:420,max:1200,step:20,unit:"mm"},{key:"cab_d",label:"柜体进深 (Y)",value:460,min:340,max:700,step:10,unit:"mm"},{key:"cab_h",label:"柜体箱高 (Z)",value:760,min:480,max:1100,step:20,unit:"mm"},{key:"drawer_n",label:"抽屉层数",value:5,min:2,max:8,step:1,unit:"cnt"},{key:"wall_t",label:"箱体侧壁厚",value:18,min:10,max:32,step:2,unit:"mm"},{key:"wheel_d",label:"万向脚轮直径",value:100,min:60,max:150,step:10,unit:"mm"},{key:"top_lip_h",label:"顶面围边高",value:24,min:10,max:50,step:2,unit:"mm"},{key:"handle_w",label:"拉手长度",value:360,min:160,max:600,step:20,unit:"mm"}],features:[],pipeCode:'box(cab_w, cab_d, cab_h) | shell("front", wall_t)',ecipCode:`// 工业移动工具柜 — 多零件参数化 B-Rep 装配体 (支持爆炸图 + 多实体 STEP AP214)
const asm = make_assembly("Industrial_Tool_Cabinet");
const z0 = wheel_d + 22; // 底部脚轮总抬升高度

// 1. 底部 4 只重型万向脚轮 + 支架底座
const wx = cab_w / 2 - 68;
const wy = cab_d / 2 - 64;
const wheel_pts = [[-wx, -wy], [wx, -wy], [-wx, wy], [wx, wy]];
const caster_mounts = [];
const caster_wheels = [];
for (const [px, py] of wheel_pts) {
  caster_mounts.push(make_box_rsolid(76, 76, 16, { origin: [px, py, z0 - 16] }));
  const fork = make_box_rsolid(34, 46, wheel_d * 0.55, { origin: [px, py, wheel_d / 2] });
  caster_mounts.push(fork);
  const wheel = rotate_shape(
    make_cylinder_rsolid(wheel_d / 2, 32, { centered: true }),
    90, "Y"
  );
  caster_wheels.push(translate_shape(wheel, px, py, wheel_d / 2));
}
asm.add(union_rsolidlist(caster_mounts), { name: "Caster_Brackets", color: "#64748b", material: "镀锌碳钢", explodeDir: [0, 0, -1] });
asm.add(union_rsolidlist(caster_wheels), { name: "Swivel_Casters_x4", color: "#111827", material: "聚氨酯脚轮", explodeDir: [0, 0, -1.6] });

// 2. 柜体主钢壳（前侧开口用于容纳抽屉组）
const outer_shell = make_box_rsolid(cab_w, cab_d, cab_h, { origin: [0, 0, z0] });
const cavity_w = cab_w - wall_t * 2;
const cavity_h = cab_h - wall_t * 2;
const cavity = make_box_rsolid(cavity_w, cab_d - wall_t + 10, cavity_h, {
  origin: [0, -wall_t / 2 - 5, z0 + wall_t],
});
const cabinet_body = cut_rsolidlist(outer_shell, cavity);
asm.add(cabinet_body, { name: "Cabinet_Steel_Shell", color: "#b91c1c", material: "SPCC 冷轧钢板", explodeDir: [0, 0.4, 0] });

// 3. 顶部防滑围边工作台 + 橡胶垫
const lip_outer = make_box_rsolid(cab_w, cab_d, top_lip_h, { origin: [0, 0, z0 + cab_h] });
const lip_inner = make_box_rsolid(cab_w - 28, cab_d - 28, top_lip_h + 4, { origin: [0, 0, z0 + cab_h + 6] });
const top_tray = cut_rsolidlist(lip_outer, lip_inner);
asm.add(top_tray, { name: "Top_Workbench_Tray", color: "#1e293b", material: "防滑钢质围边", explodeDir: [0, 0, 1.1] });

const rubber_mat = make_box_rsolid(cab_w - 34, cab_d - 34, 8, { origin: [0, 0, z0 + cab_h + 6] });
asm.add(rubber_mat, { name: "Top_Rubber_Mat", color: "#0f172a", material: "EVA 防滑胶垫", explodeDir: [0, 0, 1.5] });

// 4. 侧推钢管扶手（右侧壁）
const bar_y = cab_d * 0.62;
const bar_z = z0 + cab_h - 90;
const post1 = make_box_rsolid(56, 22, 22, { origin: [cab_w / 2 + 28, -bar_y / 2 + 12, bar_z] });
const post2 = make_box_rsolid(56, 22, 22, { origin: [cab_w / 2 + 28, bar_y / 2 - 12, bar_z] });
const grip = rotate_shape(make_cylinder_rsolid(13, bar_y, { centered: true }), 90, "X");
const push_handle = union_rsolidlist(post1, post2, translate_shape(grip, cab_w / 2 + 54, 0, bar_z + 11));
asm.add(push_handle, { name: "Side_Push_Handle", color: "#cbd5e1", material: "304 不锈钢管", explodeDir: [1.3, 0, 0] });

// 5. N 层联动参数化抽屉 + 铝合金拉手（底层加高用于大工具）
const n = Math.max(2, Math.round(drawer_n));
const gap = 8;
const usable_h = cavity_h - gap * (n + 1);
const weights = [];
for (let i = 0; i < n; i++) weights.push(i === 0 ? 1.55 : i === 1 && n >= 4 ? 1.25 : 1.0);
const wSum = weights.reduce((a, b) => a + b, 0);

let curZ = z0 + wall_t + gap;
const hw = Math.min(handle_w, cavity_w - 60);
for (let i = 0; i < n; i++) {
  const dh = (usable_h * weights[i]) / wSum;
  // 抽屉箱体 + 前面板
  const box_d = cab_d - wall_t - 26;
  const drawer_box = make_box_rsolid(cavity_w - 16, box_d, dh - 6, {
    origin: [0, 12, curZ + 3],
  });
  const front_face = make_box_rsolid(cavity_w - 8, 18, dh, {
    origin: [0, -cab_d / 2 + 10, curZ],
  });
  const drawer = union_rsolidlist(drawer_box, front_face);
  const pullFactor = 0.7 + (n - i) * 0.25;
  asm.add(drawer, {
    name: \`Drawer_\${i + 1}\`,
    color: "#334155",
    material: "冷轧钢抽屉",
    explodeDir: [0, -pullFactor, 0],
  });

  // 铝合金拉手条
  const pull = make_box_rsolid(hw, 16, 20, {
    origin: [0, -cab_d / 2 - 6, curZ + dh - 30],
  });
  asm.add(pull, {
    name: \`Drawer_Handle_\${i + 1}\`,
    color: "#e2e8f0",
    material: "阳极氧化铝合金",
    explodeDir: [0, -pullFactor - 0.35, 0],
  });

  curZ += dh + gap;
}

return asm;`},{id:"industrial_workbench",name:"钢木重型实验工作台 (Industrial Workbench)",category:"整机产品/工业家具",emoji:"🛠️",tags:["工作台","办公桌","实验台","桌子","workbench","desk","table","洞洞板","装配体"],description:"多零件参数化工业工作台：含圆角实木/防静电桌面、重型钢制 H 型桌腿与横梁、右侧吊柜双抽屉及后置工具洞洞背板。",mode:"ecip",params:[{key:"desk_w",label:"台面长度 (X)",value:1400,min:900,max:2200,step:50,unit:"mm"},{key:"desk_d",label:"台面宽度 (Y)",value:720,min:500,max:1e3,step:20,unit:"mm"},{key:"desk_h",label:"台面总高 (Z)",value:780,min:650,max:1e3,step:20,unit:"mm"},{key:"top_t",label:"桌面厚度",value:38,min:20,max:60,step:2,unit:"mm"},{key:"leg_w",label:"方管腿截面",value:50,min:35,max:80,step:5,unit:"mm"},{key:"back_h",label:"工具背板高",value:340,min:160,max:600,step:20,unit:"mm"}],features:[],pipeCode:"rbox(desk_w, desk_d, top_t, 8)",ecipCode:`// 钢木重型工业实验工作台 — 多零件参数化装配体
const asm = make_assembly("Industrial_Workbench");
const leg_h = desk_h - top_t;

// 1. 圆角厚桌面
const tabletop = make_rounded_box_rsolid(desk_w, desk_d, top_t, 12, {
  origin: [0, 0, leg_h],
});
asm.add(tabletop, { name: "Solid_Tabletop", color: "#b45309", material: "复合防静电木台面", explodeDir: [0, 0, 1.0] });

// 2. 钢制 H 型机架（4 根立柱 + 两侧横梁 + 后纵梁）
const lx = desk_w / 2 - leg_w / 2 - 45;
const ly = desk_d / 2 - leg_w / 2 - 45;
const legs = [
  make_box_rsolid(leg_w, leg_w, leg_h, { origin: [-lx, -ly, 0] }),
  make_box_rsolid(leg_w, leg_w, leg_h, { origin: [lx, -ly, 0] }),
  make_box_rsolid(leg_w, leg_w, leg_h, { origin: [-lx, ly, 0] }),
  make_box_rsolid(leg_w, leg_w, leg_h, { origin: [lx, ly, 0] }),
  make_box_rsolid(leg_w, ly * 2, leg_w, { origin: [-lx, 0, 160] }),
  make_box_rsolid(leg_w, ly * 2, leg_w, { origin: [lx, 0, 160] }),
  make_box_rsolid(lx * 2, leg_w, leg_w, { origin: [0, ly, 160] }),
  make_box_rsolid(lx * 2, leg_w, leg_w, { origin: [0, ly, leg_h - leg_w] }),
  make_box_rsolid(lx * 2, leg_w, leg_w, { origin: [0, -ly, leg_h - leg_w] }),
];
asm.add(union_rsolidlist(legs), { name: "Steel_H_Frame", color: "#1e293b", material: "方钢喷塑机架", explodeDir: [0, 0, -0.8] });

// 3. 桌下右侧双层吊柜
const cab_w = Math.min(420, desk_w * 0.34);
const cab_d = desk_d - 160;
const cab_h = 300;
const cab_x = lx - cab_w / 2 - leg_w / 2 - 12;
const cab_z = leg_h - cab_h - 10;
const cab_shell = make_box_rsolid(cab_w, cab_d, cab_h, { origin: [cab_x, 0, cab_z] });
asm.add(cab_shell, { name: "UnderDesk_Cabinet", color: "#334155", material: "冷轧钢吊柜", explodeDir: [0.6, 0, -0.4] });

for (let i = 0; i < 2; i++) {
  const dz = cab_z + 16 + i * (cab_h / 2 - 12);
  const face = make_box_rsolid(cab_w - 24, 18, cab_h / 2 - 26, { origin: [cab_x, -cab_d / 2 - 9, dz] });
  const pull = make_box_rsolid(cab_w * 0.45, 14, 16, { origin: [cab_x, -cab_d / 2 - 22, dz + cab_h / 4 - 22] });
  asm.add(face, { name: \`Desk_Drawer_\${i + 1}\`, color: "#475569", material: "抽屉面板", explodeDir: [0.6, -1.0, -0.4] });
  asm.add(pull, { name: \`Desk_Handle_\${i + 1}\`, color: "#e2e8f0", material: "铝合金拉手", explodeDir: [0.6, -1.3, -0.4] });
}

// 4. 后置工具背板与顶部置物搁板
const bp_post1 = make_box_rsolid(36, 36, back_h, { origin: [-lx, desk_d / 2 - 30, desk_h] });
const bp_post2 = make_box_rsolid(36, 36, back_h, { origin: [lx, desk_d / 2 - 30, desk_h] });
const bp_panel = make_box_rsolid(lx * 2 - 20, 18, back_h - 40, { origin: [0, desk_d / 2 - 30, desk_h + 20] });
const top_shelf = make_box_rsolid(desk_w - 60, 180, 22, { origin: [0, desk_d / 2 - 95, desk_h + back_h] });
asm.add(union_rsolidlist(bp_post1, bp_post2, bp_panel), { name: "Tool_Pegboard_Back", color: "#2563eb", material: "冲孔工具背板", explodeDir: [0, 0.8, 1.2] });
asm.add(top_shelf, { name: "Upper_Tool_Shelf", color: "#475569", material: "顶部钢搁板", explodeDir: [0, 0.6, 1.7] });

return asm;`},{id:"storage_rack",name:"重型多层仓储货架 (Industrial Storage Rack)",category:"整机产品/仓储设备",emoji:"🏗️",tags:["货架","置物架","物料架","rack","shelf","仓储","层架","装配体"],description:"多零件参数化重型仓储货架：支持自由调节货架宽深高与层数，自动联动重算 4 根立柱、安全橙横梁与钢制层板。",mode:"ecip",params:[{key:"rack_w",label:"货架总宽 (X)",value:1200,min:600,max:2400,step:50,unit:"mm"},{key:"rack_d",label:"货架进深 (Y)",value:500,min:300,max:900,step:25,unit:"mm"},{key:"rack_h",label:"货架总高 (Z)",value:1600,min:800,max:2600,step:50,unit:"mm"},{key:"tier_n",label:"层板数量",value:4,min:2,max:7,step:1,unit:"cnt"},{key:"post_w",label:"立柱方管宽",value:45,min:30,max:70,step:5,unit:"mm"},{key:"beam_h",label:"横梁高度",value:52,min:30,max:90,step:4,unit:"mm"}],features:[],pipeCode:"box(rack_w, rack_d, beam_h)",ecipCode:`// 重型多层工业仓储货架 — 多零件参数化装配体
const asm = make_assembly("Industrial_Storage_Rack");
const px = rack_w / 2 - post_w / 2;
const py = rack_d / 2 - post_w / 2;

// 1. 4 根蓝色重型立柱 + 底部地脚板
const posts = [
  make_box_rsolid(post_w, post_w, rack_h, { origin: [-px, -py, 0] }),
  make_box_rsolid(post_w, post_w, rack_h, { origin: [px, -py, 0] }),
  make_box_rsolid(post_w, post_w, rack_h, { origin: [-px, py, 0] }),
  make_box_rsolid(post_w, post_w, rack_h, { origin: [px, py, 0] }),
];
const feet = [
  make_box_rsolid(post_w + 30, post_w + 30, 12, { origin: [-px, -py, 0] }),
  make_box_rsolid(post_w + 30, post_w + 30, 12, { origin: [px, -py, 0] }),
  make_box_rsolid(post_w + 30, post_w + 30, 12, { origin: [-px, py, 0] }),
  make_box_rsolid(post_w + 30, post_w + 30, 12, { origin: [px, py, 0] }),
];
asm.add(union_rsolidlist(posts), { name: "Upright_Columns_x4", color: "#1d4ed8", material: "Q235 冷弯型钢", explodeDir: [0, 0, -0.5] });
asm.add(union_rsolidlist(feet), { name: "Base_Foot_Plates", color: "#334155", material: "加厚地脚钢板", explodeDir: [0, 0, -1.2] });

// 2. N 层横梁（安全橙）与钢制层板
const n = Math.max(2, Math.round(tier_n));
const startZ = 140;
const endZ = rack_h - beam_h - 30;
const stepZ = n > 1 ? (endZ - startZ) / (n - 1) : 0;

for (let i = 0; i < n; i++) {
  const z = startZ + i * stepZ;
  const front_beam = make_box_rsolid(rack_w - post_w * 2, 24, beam_h, { origin: [0, -py, z] });
  const back_beam = make_box_rsolid(rack_w - post_w * 2, 24, beam_h, { origin: [0, py, z] });
  const side_l = make_box_rsolid(24, rack_d - post_w * 2, beam_h, { origin: [-px, 0, z] });
  const side_r = make_box_rsolid(24, rack_d - post_w * 2, beam_h, { origin: [px, 0, z] });
  asm.add(union_rsolidlist(front_beam, back_beam, side_l, side_r), {
    name: \`Tier_\${i + 1}_Beams\`,
    color: "#ea580c",
    material: "P型横梁钢",
    explodeDir: [0, -0.6, (i - (n - 1) / 2) * 0.45],
  });

  const deck = make_box_rsolid(rack_w - post_w * 2 - 8, rack_d - 44, 18, {
    origin: [0, 0, z + beam_h - 14],
  });
  asm.add(deck, {
    name: \`Tier_\${i + 1}_Deck\`,
    color: "#cbd5e1",
    material: "镀锌钢层板",
    explodeDir: [0, 0.5, (i - (n - 1) / 2) * 0.55 + 0.3],
  });
}

return asm;`},{id:"control_cabinet",name:"工业配电控制机柜 (Control Cabinet)",category:"整机产品/电气机柜",emoji:"⚡",tags:["机柜","配电箱","控制柜","电气柜","机箱","cabinet","rack","panel","装配体"],description:"多零件参数化工业电气控制机柜：含主箱体、带 HMI 触控屏与门锁的前门板、内部安装背板、散热百叶及可调地脚。",mode:"ecip",params:[{key:"cab_w",label:"机柜宽度 (X)",value:600,min:350,max:1e3,step:20,unit:"mm"},{key:"cab_d",label:"机柜进深 (Y)",value:420,min:240,max:800,step:20,unit:"mm"},{key:"cab_h",label:"机柜高度 (Z)",value:960,min:500,max:1800,step:20,unit:"mm"},{key:"wall_t",label:"柜体壁厚",value:16,min:8,max:30,step:2,unit:"mm"},{key:"foot_h",label:"底座支脚高",value:70,min:30,max:140,step:10,unit:"mm"}],features:[],pipeCode:'box(cab_w, cab_d, cab_h) | shell("front", wall_t)',ecipCode:`// 工业配电/自动化控制机柜 — 多零件参数化装配体
const asm = make_assembly("Industrial_Control_Cabinet");

// 1. 底部防潮底座
const plinth = make_box_rsolid(cab_w - 24, cab_d - 24, foot_h, { origin: [0, 0, 0] });
asm.add(plinth, { name: "Cabinet_Plinth_Base", color: "#1e293b", material: "喷塑钢底座", explodeDir: [0, 0, -1.0] });

// 2. 主柜体（前开口 + 两侧散热风口）
const outer = make_box_rsolid(cab_w, cab_d, cab_h, { origin: [0, 0, foot_h] });
const inner = make_box_rsolid(cab_w - wall_t * 2, cab_d - wall_t + 10, cab_h - wall_t * 2, {
  origin: [0, -wall_t / 2 - 5, foot_h + wall_t],
});
let shell = cut_rsolidlist(outer, inner);
const louver = make_box_rsolid(cab_w + 20, cab_d * 0.48, 12, { origin: [0, 0, foot_h + cab_h * 0.22] });
for (let i = 0; i < 5; i++) {
  shell = cut_rsolidlist(shell, translate_shape(louver, 0, 0, i * 26));
}
asm.add(shell, { name: "Main_Enclosure_Body", color: "#cbd5e1", material: "RAL7035 喷塑冷轧钢", explodeDir: [0, 0.5, 0] });

// 3. 内部镀锌/橙色电气元件安装背板
const mount_plate = make_box_rsolid(cab_w - 70, 12, cab_h - 80, {
  origin: [0, cab_d / 2 - wall_t - 26, foot_h + 40],
});
asm.add(mount_plate, { name: "Internal_Mounting_Plate", color: "#f59e0b", material: "2.5mm 镀锌安装板", explodeDir: [0, 0.1, 0] });

// 4. 前门板 + HMI 触摸屏面板 + 门锁拉手
const door = make_box_rsolid(cab_w - 12, 22, cab_h - 12, {
  origin: [0, -cab_d / 2 - 11, foot_h + 6],
});
asm.add(door, { name: "Front_Hinged_Door", color: "#94a3b8", material: "冷轧钢前门", explodeDir: [0, -1.2, 0] });

const hmi_bezel = make_box_rsolid(Math.min(280, cab_w * 0.52), 18, Math.min(200, cab_h * 0.24), {
  origin: [0, -cab_d / 2 - 26, foot_h + cab_h * 0.6],
});
asm.add(hmi_bezel, { name: "HMI_Touch_Display", color: "#0284c7", material: "工业触控屏模组", explodeDir: [0, -1.7, 0] });

const lock_handle = make_box_rsolid(32, 26, 120, {
  origin: [cab_w / 2 - 58, -cab_d / 2 - 30, foot_h + cab_h * 0.45],
});
asm.add(lock_handle, { name: "Door_Lock_Handle", color: "#0f172a", material: "工业转舌门锁", explodeDir: [0, -1.8, 0] });

return asm;`},{id:"flange_8hole",name:"工业 8 孔法兰盘 (Bolt Flange)",category:"标准连接件",emoji:"⚙️",tags:["法兰","flange","螺栓孔","圆周阵列","管道","倒角","revolve"],description:"对应 CADDesigner Fig.1 经典案例：带中心凸台、通孔与均匀分布螺栓孔的工业法兰盘，可直接导出 STEP 至主流 CAD 装配。",mode:"timeline",params:[{key:"d_out",label:"法兰外径",value:120,min:60,max:240,step:2,unit:"mm"},{key:"d_in",label:"中心通孔径",value:46,min:16,max:110,step:2,unit:"mm"},{key:"flange_t",label:"法兰盘厚度",value:16,min:6,max:40,step:1,unit:"mm"},{key:"hub_d",label:"中心凸台外径",value:68,min:30,max:140,step:2,unit:"mm"},{key:"hub_h",label:"凸台总高",value:30,min:16,max:70,step:1,unit:"mm"},{key:"pcd",label:"螺栓分度圆",value:94,min:45,max:200,step:2,unit:"mm"},{key:"hole_d",label:"螺栓孔径",value:11,min:4,max:24,step:.5,unit:"mm"},{key:"hole_n",label:"螺栓孔数量",value:8,min:3,max:16,step:1,unit:"cnt"},{key:"chamfer_d",label:"顶部倒斜角",value:1.5,min:.4,max:4,step:.1,unit:"mm"}],features:[{id:"f1",name:"法兰底座盘",type:"cylinder",suppressed:!1,props:{radius:"d_out / 2",height:"flange_t",x:"0",y:"0",z:"0",operation:"union"}},{id:"f2",name:"中心加强凸台",type:"cylinder",suppressed:!1,props:{radius:"hub_d / 2",height:"hub_h",x:"0",y:"0",z:"0",operation:"union"}},{id:"f3",name:"中心轴通孔",type:"cylinder",suppressed:!1,props:{radius:"d_in / 2",height:"hub_h + 10",x:"0",y:"0",z:"-5",operation:"cut"}},{id:"f4",name:"圆周螺栓孔阵列",type:"hole_pattern",suppressed:!1,props:{patternType:"radial",diameter:"hole_d",count:"hole_n",pcd:"pcd"}},{id:"f5",name:"顶面边倒斜角",type:"chamfer",suppressed:!1,props:{selector:"top",distance:"chamfer_d"}}],pipeCode:`cyl(d_out / 2, flange_t)
  | add_cyl(hub_d / 2, hub_h, 0, 0, 0)
  | cut_cyl(d_in / 2, hub_h + 10, 0, 0, -5)
  | hole_circle(hole_d, hole_n, pcd)
  | chamfer("top", chamfer_d)`,ecipCode:`// 工业 8 孔法兰盘 (ECIP 显式上下文范式)
const disk = make_cylinder_rsolid(d_out / 2, flange_t, { name: "flange_disk" });
const hub = make_cylinder_rsolid(hub_d / 2, hub_h, { name: "center_hub" });
let model = union_rsolidlist(disk, hub);

const bore = make_cylinder_rsolid(d_in / 2, hub_h + 10, { origin: [0, 0, -5] });
model = cut_rsolidlist(model, bore);

const bolt_pts = circle_points(hole_n, pcd);
model = hole_rsolid(model, hole_d, bolt_pts);

const top_edges = ql.edges().where(ql.tag("top"));
model = chamfer_rsolid(model, top_edges, chamfer_d);

assert_volume(model, 1000);
return model;`},{id:"devboard_enclosure",name:"开发板参数化外壳 (Dev Board Box)",category:"硬件外壳",emoji:"📦",tags:["外壳","enclosure","树莓派","盒子","壳体","抽壳","安装柱","散热孔","box"],description:"对应 SolidCraft 典型场景：输入主板长宽、外壳高度与壁厚，自动重算抽壳腔体、四角安装柱、螺丝孔与侧壁接口开孔。",mode:"ecip",params:[{key:"board_w",label:"主板长度 (X)",value:92,min:50,max:180,step:2,unit:"mm"},{key:"board_d",label:"主板宽度 (Y)",value:64,min:40,max:140,step:2,unit:"mm"},{key:"box_h",label:"外壳总高 (Z)",value:26,min:14,max:60,step:1,unit:"mm"},{key:"wall_t",label:"壳体壁厚",value:2.5,min:1.5,max:6,step:.5,unit:"mm"},{key:"corner_r",label:"外角圆角 R",value:6,min:2,max:14,step:.5,unit:"mm"},{key:"boss_h",label:"安装柱高度",value:7,min:3,max:16,step:.5,unit:"mm"},{key:"hole_sx",label:"安装孔距 X",value:68,min:30,max:150,step:2,unit:"mm"},{key:"hole_sy",label:"安装孔距 Y",value:44,min:20,max:110,step:2,unit:"mm"},{key:"port_w",label:"侧壁接口宽",value:18,min:8,max:40,step:1,unit:"mm"}],features:[],pipeCode:`rbox(board_w + wall_t * 2, board_d + wall_t * 2, box_h, corner_r)
  | shell("top", wall_t)
  | cut_box(port_w, wall_t * 4, 10, 0, -(board_d / 2 + wall_t), boss_h + 2)
  | hole_grid(3.2, 2, 2, hole_sx, hole_sy)`,ecipCode:`// 开发板参数化外壳 (SolidCraft 场景 + ECIP)
const outer_w = board_w + wall_t * 2;
const outer_d = board_d + wall_t * 2;

const raw_body = make_rounded_box_rsolid(outer_w, outer_d, box_h, corner_r);
let enclosure = shell_rsolid(raw_body, "top", wall_t);

const mount_pts = grid_points(2, 2, hole_sx, hole_sy);
const bosses = mount_pts.map(([x, y]) =>
  make_cylinder_rsolid(3.8, boss_h, { origin: [x, y, wall_t] })
);
enclosure = union_rsolidlist(enclosure, bosses);

const screw_holes = mount_pts.map(([x, y]) =>
  make_cylinder_rsolid(1.6, wall_t + boss_h + 4, { origin: [x, y, -1] })
);
enclosure = cut_rsolidlist(enclosure, screw_holes);

const usb_cut = make_box_rsolid(port_w, wall_t * 4, 10, {
  origin: [-board_w * 0.18, -outer_d / 2, wall_t + boss_h],
});
const hdmi_cut = make_box_rsolid(14, wall_t * 4, 8, {
  origin: [board_w * 0.2, -outer_d / 2, wall_t + boss_h],
});
enclosure = cut_rsolidlist(enclosure, usb_cut, hdmi_cut);

const vent_slot = make_box_rsolid(3.5, wall_t * 4, box_h * 0.42, {
  origin: [0, outer_d / 2, wall_t + 5],
});
const vents = linear_pattern_rsolidlist(vent_slot, 6, 9, 1, 0);
enclosure = cut_rsolidlist(enclosure, vents);

assert_bbox(enclosure, { x: outer_w, y: outer_d, z: box_h });
return enclosure;`},{id:"l_bracket_rib",name:"L 型加强筋安装支架 (L-Bracket)",category:"结构支架",emoji:"📐",tags:["支架","bracket","L型","加强筋","安装板","腰型孔","圆角"],description:"对应 sand3d 经典支架案例升级版：带直角底板、立板、三角形加强筋、圆角与双向安装孔，修改参数即刻联动重算。",mode:"ecip",params:[{key:"w",label:"支架总宽 (X)",value:80,min:40,max:160,step:2,unit:"mm"},{key:"d",label:"底板深 (Y)",value:52,min:30,max:120,step:2,unit:"mm"},{key:"h",label:"立板总高 (Z)",value:58,min:30,max:130,step:2,unit:"mm"},{key:"t",label:"板材厚度",value:7,min:3,max:16,step:.5,unit:"mm"},{key:"hole_d",label:"安装孔径",value:6.6,min:3,max:14,step:.2,unit:"mm"},{key:"pitch",label:"安装孔间距",value:48,min:20,max:120,step:2,unit:"mm"},{key:"rib_t",label:"加强筋厚度",value:6,min:3,max:14,step:.5,unit:"mm"},{key:"fillet_r",label:"边缘圆角",value:2,min:.5,max:5,step:.5,unit:"mm"}],features:[],pipeCode:"rbox(w, d, t, 4) | add_box(w, t, h, 0, -(d - t) / 2, 0) | hole(hole_d, -pitch / 2, 8) | hole(hole_d, pitch / 2, 8)",ecipCode:`// L 型加强筋安装支架
const base_plate = make_rounded_box_rsolid(w, d, t, 5);
const back_plate = make_box_rsolid(w, t, h, { origin: [0, -(d - t) / 2, 0] });

const rib_profile = [
  [-(d / 2 - t), t],
  [d / 2 - 8, t],
  [-(d / 2 - t), h - 8],
];
const rib = translate_shape(extrude_rsolid(rib_profile, rib_t, { plane: "YZ" }), -rib_t / 2, 0, 0);
let bracket = union_rsolidlist(base_plate, back_plate, rib);

const base_holes = [[-pitch / 2, 8], [pitch / 2, 8]];
bracket = hole_rsolid(bracket, hole_d, base_holes);

const wall_hole_1 = rotate_shape(
  make_cylinder_rsolid(hole_d / 2, t + 10, { origin: [-pitch / 2, 0, h * 0.62] }),
  90, "X", [-pitch / 2, 0, h * 0.62]
);
const wall_hole_1_pos = translate_shape(wall_hole_1, 0, -(d / 2) + 2, 0);
const wall_hole_2_pos = translate_shape(wall_hole_1_pos, pitch, 0, 0);
bracket = cut_rsolidlist(bracket, wall_hole_1_pos, wall_hole_2_pos);

bracket = fillet_rsolid(bracket, ql.edges().where(ql.tag("top")), fillet_r);
assert_bbox(bracket, { x: w, y: d, z: h });
return bracket;`},{id:"stepped_shaft",name:"精密阶梯传动轴 (Stepped Shaft)",category:"轴类回转件",emoji:"🔩",tags:["轴","shaft","阶梯轴","旋转","revolve","键槽","传动"],description:"使用 revolve_rsolid 旋转成形的多级阶梯传动轴，集成平键槽切削与端部倒斜角。",mode:"ecip",params:[{key:"d1",label:"输入轴径 D1",value:24,min:12,max:50,step:1,unit:"mm"},{key:"l1",label:"输入段长 L1",value:36,min:15,max:80,step:2,unit:"mm"},{key:"d2",label:"轴承肩径 D2",value:36,min:20,max:70,step:1,unit:"mm"},{key:"l2",label:"中段长度 L2",value:44,min:15,max:90,step:2,unit:"mm"},{key:"d3",label:"输出轴径 D3",value:28,min:14,max:55,step:1,unit:"mm"},{key:"l3",label:"输出段长 L3",value:32,min:15,max:80,step:2,unit:"mm"},{key:"key_w",label:"键槽宽度",value:8,min:4,max:14,step:1,unit:"mm"},{key:"key_depth",label:"键槽深度",value:4,min:2,max:8,step:.5,unit:"mm"}],features:[],pipeCode:'cyl(d2 / 2, l2) | chamfer("top", 1.5)',ecipCode:`// 精密阶梯传动轴
const r1 = d1 / 2, r2 = d2 / 2, r3 = d3 / 2;
const total_l = l1 + l2 + l3;
const profile = [
  [0, 0], [r1 - 1.2, 0], [r1, 1.2], [r1, l1],
  [r2 - 1, l1], [r2, l1 + 1], [r2, l1 + l2 - 1], [r2 - 1, l1 + l2],
  [r3, l1 + l2], [r3, total_l - 1.2], [r3 - 1.2, total_l], [0, total_l],
];
let shaft = revolve_rsolid(profile, [0, 0, 1], { name: "stepped_shaft" });
const key_len = Math.max(12, l1 - 10);
const key_tool = make_box_rsolid(key_depth + 4, key_w, key_len, { origin: [r1 - key_depth + 2, 0, 5] });
shaft = cut_rsolidlist(shaft, key_tool);
shaft = rotate_shape(shaft, 90, "Y", [0, 0, 0]);
shaft = translate_shape(shaft, -total_l / 2, 0, r2);
assert_volume(shaft, 5000);
return shaft;`},{id:"finned_heatsink",name:"多翅片铝合金散热器 (Finned Heatsink)",category:"热管理/型材",emoji:"🌡️",tags:["散热器","heatsink","散热片","阵列","pattern","铝型材"],description:"利用 linear_pattern_rsolidlist 参数化生成任意数量散热翅片，自动均布间距并带四角安装孔。",mode:"ecip",params:[{key:"width",label:"底座宽度 (X)",value:90,min:40,max:180,step:2,unit:"mm"},{key:"depth",label:"底座长度 (Y)",value:70,min:40,max:160,step:2,unit:"mm"},{key:"base_h",label:"基板厚度",value:7,min:3,max:16,step:.5,unit:"mm"},{key:"fin_h",label:"翅片高度",value:24,min:10,max:60,step:1,unit:"mm"},{key:"fin_t",label:"单翅厚度",value:2.2,min:1.2,max:5,step:.2,unit:"mm"},{key:"fin_n",label:"翅片数量",value:11,min:4,max:22,step:1,unit:"cnt"},{key:"hole_d",label:"安装孔径",value:4.5,min:2.5,max:10,step:.5,unit:"mm"}],features:[],pipeCode:"box(width, depth, base_h) | hole_grid(hole_d, 2, 2, width - 16, depth - 16)",ecipCode:`// 多翅片铝合金散热器
const base = make_rounded_box_rsolid(width, depth, base_h, 3);
const usable_w = width - 18;
const pitch = fin_n > 1 ? usable_w / (fin_n - 1) : 0;
const single_fin = make_box_rsolid(fin_t, depth - 4, fin_h, { origin: [0, 0, base_h - 0.5] });
const fins = linear_pattern_rsolidlist(single_fin, fin_n, pitch, 1, 0);
let heatsink = union_rsolidlist(base, fins);
const mount_pts = grid_points(2, 2, width - 10, depth - 14);
heatsink = hole_rsolid(heatsink, hole_d, mount_pts);
assert_bbox(heatsink, { x: width, y: depth, z: base_h + fin_h - 0.5 });
return heatsink;`},{id:"socket_cap_screw",name:"内六角圆柱头螺钉 (Socket Cap Screw)",category:"标准紧固件",emoji:"🔧",tags:["螺钉","螺丝","screw","bolt","内六角","紧固件","六角"],description:"国标 DIN 912 内六角圆柱头螺钉，含六角沉孔、头部倒角、光杆与底端倒角。",mode:"ecip",params:[{key:"d_nom",label:"公称直径 M",value:12,min:6,max:24,step:1,unit:"mm"},{key:"shank_l",label:"螺杆总长 L",value:45,min:16,max:100,step:2,unit:"mm"},{key:"head_d",label:"螺头外径 Dk",value:18,min:10,max:36,step:1,unit:"mm"},{key:"head_h",label:"螺头高度 K",value:12,min:6,max:24,step:1,unit:"mm"},{key:"hex_s",label:"内六角对边 S",value:10,min:4,max:20,step:1,unit:"mm"},{key:"hex_t",label:"内六角孔深",value:6.5,min:3,max:14,step:.5,unit:"mm"}],features:[],pipeCode:'cyl(d_nom / 2, shank_l) | add_cyl(head_d / 2, head_h, 0, 0, shank_l) | chamfer("top", 1.0)',ecipCode:`// DIN 912 内六角圆柱头螺钉
const shank = make_cylinder_rsolid(d_nom / 2, shank_l, { name: "shank" });
const head = make_cylinder_rsolid(head_d / 2, head_h, { origin: [0, 0, shank_l] });
let screw = union_rsolidlist(shank, head);
screw = chamfer_rsolid(screw, ql.edges().where(ql.tag("top")), Math.min(1.5, head_h * 0.14));
const hex_r = hex_s / Math.sqrt(3);
const hex_tool = make_polygon_prism_rsolid(hex_r, 6, hex_t + 2, { origin: [0, 0, shank_l + head_h - hex_t] });
screw = cut_rsolidlist(screw, hex_tool);
screw = chamfer_rsolid(screw, ql.edges().where(ql.tag("bottom")), Math.min(1.2, d_nom * 0.12));
assert_volume(screw, 500);
return screw;`},{id:"loft_transition_duct",name:"天圆地方过渡管道 (Loft Transition Duct)",category:"管道/放样件",emoji:"🌀",tags:["放样","loft","管道","天圆地方","风管","抽壳","接头"],description:"多截面平滑放样 + 法兰安装底座 + 内腔贯通切除，常用于风机、进气道与工业管道转接。",mode:"ecip",params:[{key:"sq_w",label:"方形底座宽",value:74,min:40,max:140,step:2,unit:"mm"},{key:"sq_r",label:"方形圆角 R",value:8,min:2,max:20,step:1,unit:"mm"},{key:"out_d",label:"顶部圆管外径",value:44,min:20,max:90,step:2,unit:"mm"},{key:"total_h",label:"过渡总高度",value:62,min:30,max:140,step:2,unit:"mm"},{key:"wall_t",label:"管道壁厚",value:3.5,min:2,max:8,step:.5,unit:"mm"},{key:"flange_h",label:"底法兰厚度",value:8,min:4,max:16,step:1,unit:"mm"}],features:[],pipeCode:"rbox(sq_w + 18, sq_w + 18, flange_h, 6)",ecipCode:`// 天圆地方过渡接头
const outer_loft = loft_rsolid([
  { type: "rect", width: sq_w, depth: sq_w, r: sq_r, z: 0 },
  { type: "circle", radius: out_d / 2, z: total_h - 12 },
  { type: "circle", radius: out_d / 2, z: total_h },
]);
const base_flange = make_rounded_box_rsolid(sq_w + 22, sq_w + 22, flange_h, sq_r + 3);
let duct = union_rsolidlist(base_flange, outer_loft);
const inner_loft = loft_rsolid([
  { type: "rect", width: sq_w - wall_t * 2, depth: sq_w - wall_t * 2, r: Math.max(1, sq_r - wall_t), z: -2 },
  { type: "circle", radius: out_d / 2 - wall_t, z: total_h - 12 },
  { type: "circle", radius: out_d / 2 - wall_t, z: total_h + 2 },
]);
duct = cut_rsolidlist(duct, inner_loft);
const bolt_pts = grid_points(2, 2, sq_w + 8, sq_w + 8);
duct = hole_rsolid(duct, 5.5, bolt_pts);
assert_volume(duct, 1000);
return duct;`},{id:"helical_spring",name:"参数化螺旋压缩弹簧 (Helical Spring)",category:"弹性/扫掠件",emoji:"➰",tags:["弹簧","spring","螺旋","sweep","helix"],description:"通过 helical_sweep_rsolid 参数化控制中径、线径、节距与有效圈数。",mode:"ecip",params:[{key:"coil_r",label:"弹簧中径半径",value:18,min:8,max:40,step:1,unit:"mm"},{key:"wire_r",label:"钢丝半径",value:2.2,min:1,max:4.5,step:.2,unit:"mm"},{key:"pitch",label:"螺旋节距",value:10,min:5,max:22,step:.5,unit:"mm"},{key:"turns",label:"有效圈数",value:4,min:2,max:8,step:.5,unit:"cnt"}],features:[],pipeCode:"tube(coil_r + wire_r, coil_r - wire_r, pitch * turns)",ecipCode:`// 参数化螺旋压缩弹簧
const spring = helical_sweep_rsolid(coil_r, wire_r, pitch, turns, { name: "compression_spring" });
assert_volume(spring, 100);
return spring;`}];function Dh(){try{const s=localStorage.getItem(Ph);if(!s)return[];const e=JSON.parse(s);return Array.isArray(e)?e:[]}catch{return[]}}function uv(s){const e=Dh(),t={...s,id:s.id||`user_${Date.now()}`,isUserCase:!0,savedAt:new Date().toISOString()},r=[t,...e.filter(a=>a.id!==t.id)];return localStorage.setItem(Ph,JSON.stringify(r)),r}function dv(s){const t=Dh().filter(r=>r.id!==s);return localStorage.setItem(Ph,JSON.stringify(t)),t}function to(){return[...Dh(),...oa]}function hv(s,e=2){const t=String(s).toLowerCase(),a=to().map(l=>{let c=0;const d=`${l.name} ${l.category} ${l.description} ${(l.tags||[]).join(" ")}`.toLowerCase();for(const p of l.tags||[])t.includes(p.toLowerCase())&&(c+=4);const f=t.split(/[\s,，。、；;+-]+/).filter(p=>p.length>=2);for(const p of f)d.includes(p)&&(c+=2);return{item:l,score:c}});return a.sort((l,c)=>c.score-l.score),a.filter(l=>l.score>0).slice(0,e).map(l=>l.item)}const s_="paramcad_worktable_projects_v3",fv={tool_cabinet:"🗄️",industrial_workbench:"🛠️",storage_rack:"🏗️",control_cabinet:"⚡",flange_8hole:"⚙️",devboard_enclosure:"📦",l_bracket_rib:"📐",stepped_shaft:"🔩",finned_heatsink:"🌡️",socket_cap_screw:"🔧",loft_transition_duct:"🌀",helical_spring:"➰"},pv=[{id:"three_pane",label:"三栏工作台",desc:"左参数树 + 中 3D 视口 + 右 AI/代码"},{id:"quad_grid",label:"四窗格总览",desc:"2×2 同步查看 3D / 参数 / 代码 / 工程蓝图"},{id:"split_focus",label:"双屏设计",desc:"宽屏 3D 视口 + 可切换右侧工具窗"},{id:"zen_3d",label:"沉浸 3D",desc:"全屏 B-Rep 3D 渲染与剖切检查"}];function mv(){return oa.map((s,e)=>({id:`proj_${s.id}`,name:s.name.split(" ")[0],fullName:s.name,emoji:fv[s.id]||"🧊",category:s.category,description:s.description,mode:s.mode||"ecip",layout:e===0?"three_pane":e===1?"quad_grid":"three_pane",status:e===0||e===1?"ready":"idle",statusNote:e===0?"已生成精确 B-Rep 实体，可随时导出 SolidWorks STEP 与 VBA 宏":e===1?"开发板外壳参数就绪：修改主板长宽与壁厚可自动重算抽壳与安装柱":s.description,params:JSON.parse(JSON.stringify(s.params||[])),features:JSON.parse(JSON.stringify(s.features||[])),ecipCode:s.ecipCode||"",pipeCode:s.pipeCode||"",metrics:null,updatedAt:Date.now()-e*6e4,lastBuildMs:null}))}function gv(){try{const s=localStorage.getItem(s_);if(s){const e=JSON.parse(s);if(Array.isArray(e)&&e.length>0)return e}}catch{}return mv()}function _v(s){try{localStorage.setItem(s_,JSON.stringify(s))}catch{}}function Cm({name:s,emoji:e="🧊",templateId:t="blank",layout:r="three_pane"}){const a=oa.find(l=>l.id===t);return a?{id:`proj_${Date.now()}`,name:s.trim()||a.name.split(" ")[0],fullName:s.trim()||a.name,emoji:e,category:a.category,description:a.description,mode:a.mode||"ecip",layout:r,status:"attention",statusNote:"新项目已就绪，点击进入多窗口工作台调整参数或向 AI 助手描述需求",params:JSON.parse(JSON.stringify(a.params||[])),features:JSON.parse(JSON.stringify(a.features||[])),ecipCode:a.ecipCode||"",pipeCode:a.pipeCode||"",metrics:null,updatedAt:Date.now(),lastBuildMs:null}:{id:`proj_${Date.now()}`,name:s.trim()||"新建参数零件",fullName:s.trim()||"新建参数化零件",emoji:e,category:"自定义零件",description:"从空白参数化模板开始，支持滑块调参、特征时间线、ECIP 代码与 AI 智能体生成。",mode:"timeline",layout:r,status:"attention",statusNote:"空白项目已创建，待添加特征或通过 AI 智能体一句话生成",params:[{key:"width",label:"长度 X",value:80,min:20,max:200,step:2,unit:"mm"},{key:"depth",label:"宽度 Y",value:50,min:20,max:200,step:2,unit:"mm"},{key:"height",label:"高度 Z",value:16,min:4,max:100,step:1,unit:"mm"},{key:"fillet_r",label:"顶边圆角",value:2,min:.5,max:6,step:.5,unit:"mm"}],features:[{id:"f_init_1",name:"基础底座",type:"box",suppressed:!1,props:{width:"width",depth:"depth",height:"height",cornerRadius:"4",x:"0",y:"0",z:"0",operation:"union"}},{id:"f_init_2",name:"顶面圆角",type:"fillet",suppressed:!1,props:{selector:"top",radius:"fillet_r"}}],ecipCode:`const base = make_rounded_box_rsolid(width, depth, height, 4);
const model = fillet_rsolid(base, ql.edges().where(ql.tag("top")), fillet_r);
return model;`,pipeCode:'rbox(width, depth, height, 4) | fillet("top", fillet_r)',metrics:null,updatedAt:Date.now(),lastBuildMs:null}}function xv({projects:s,activeView:e,onSelectView:t,collapsed:r,onToggleCollapse:a,onOpenNewProject:l,onDeleteProject:c,onOpenCaseKB:d,onOpenExport:f,theme:p,onToggleTheme:_,dshConnected:x}){const[S,y]=we.useState(""),b=s.filter(g=>{if(!S.trim())return!0;const D=S.toLowerCase();return`${g.name} ${g.category} ${g.description}`.toLowerCase().includes(D)}),w=s.filter(g=>g.status==="working").length,M=s.filter(g=>g.status==="ready").length;return h.jsxs("aside",{className:`wt-sidebar ${r?"collapsed":""}`,children:[h.jsxs("div",{className:"wt-sidebar-header",children:[!r&&h.jsxs("div",{className:"wt-brand",children:[h.jsx("div",{className:"wt-brand-mark",children:h.jsx(Bx,{size:17})}),h.jsxs("div",{className:"wt-brand-text",children:[h.jsx("span",{className:"wt-brand-name",children:"ParamCAD"}),h.jsx("span",{className:"wt-brand-tag",children:"WORKTABLE · B-REP"})]})]}),h.jsx("button",{className:"btn btn-icon btn-ghost",onClick:a,title:r?"展开侧边栏":"收起为 56px 图标轨",style:r?{margin:"0 auto"}:void 0,children:r?h.jsx(Zx,{size:16}):h.jsx(Kx,{size:16})})]}),h.jsx("div",{className:"wt-new-btn-wrap",children:h.jsxs("button",{className:"wt-new-btn",onClick:l,title:"新建参数化 CAD 零件项目",children:[h.jsx(lo,{size:15}),!r&&h.jsx("span",{children:"新建零件项目"})]})}),!r&&h.jsx("div",{className:"wt-drawer-search",children:h.jsxs("div",{style:{position:"relative"},children:[h.jsx(i_,{size:12,style:{position:"absolute",left:9,top:8,color:"var(--text-2)"}}),h.jsx("input",{className:"input",style:{paddingLeft:27,fontSize:11.5,height:28},placeholder:"筛选工作台项目...",value:S,onChange:g=>y(g.target.value)})]})}),!r&&h.jsxs("div",{className:"wt-drawer-section",children:[h.jsxs("span",{children:["工作台 (",s.length,")"]}),h.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:10},children:w>0?`${w} 运行`:`${M} 就绪`})]}),h.jsxs("div",{className:"wt-project-list",children:[h.jsxs("div",{className:`wt-project-row ${e==="control_room"?"active":""}`,onClick:()=>t("control_room"),title:"控制室 — 实时总览所有 CAD 零件项目",children:[h.jsx("span",{className:"wt-proj-emoji",children:"🖥️"}),!r&&h.jsxs("div",{className:"wt-proj-meta",children:[h.jsx("span",{className:"wt-proj-title",children:"控制室"}),h.jsx("span",{className:"wt-proj-sub",children:"全局项目监控 · 蓝图网格"})]}),h.jsx("span",{className:`status-dot ${w>0?"working":"ready"}`})]}),h.jsx("div",{style:{height:1,background:"var(--border)",margin:"5px 4px"}}),b.map(g=>{const D=e===g.id;return h.jsxs("div",{className:`wt-project-row ${D?"active":""}`,onClick:()=>t(g.id),title:`${g.name} (${g.category})`,children:[h.jsx("span",{className:"wt-proj-emoji",children:g.emoji}),!r&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"wt-proj-meta",children:[h.jsx("span",{className:"wt-proj-title",children:g.name}),h.jsx("span",{className:"wt-proj-sub",children:g.metrics?`${g.metrics.bbox.x}×${g.metrics.bbox.y}×${g.metrics.bbox.z} mm`:g.category})]}),s.length>1&&h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2,opacity:.55},onClick:N=>{N.stopPropagation(),c(g.id)},title:"移除此项目",children:h.jsx(co,{size:11})})]}),h.jsx("span",{className:`status-dot ${g.status||"idle"}`})]},g.id)})]}),h.jsxs("div",{className:"wt-sidebar-footer",children:[!r&&x&&h.jsxs("div",{style:{padding:"5px 8px",borderRadius:7,background:"var(--purple-dim)",border:"1px solid rgba(167,139,250,0.35)",fontSize:11,color:"#ddd6fe",display:"flex",alignItems:"center",gap:6},children:[h.jsx("span",{className:"status-dot ready",style:{background:"#a78bfa"}}),h.jsx("span",{children:"DeepSeek Harness 已联动"})]}),h.jsxs("div",{style:{display:"flex",gap:4,flexDirection:r?"column":"row",alignItems:"center"},children:[h.jsxs("button",{className:"btn btn-xs btn-ghost",style:{flex:r?void 0:1,width:r?36:void 0},onClick:d,title:"案例知识库",children:[h.jsx(qg,{size:13}),!r&&h.jsx("span",{children:"案例库"})]}),h.jsx("button",{className:"btn btn-xs btn-ghost",style:{width:r?36:void 0},onClick:_,title:p==="dark"?"切换浅色工程主题":"切换深色蓝图主题",children:p==="dark"?h.jsx(rv,{size:13}):h.jsx(Yx,{size:13})}),e!=="control_room"&&h.jsx("button",{className:"btn btn-xs btn-sw",style:{width:r?36:void 0},onClick:f,title:"导出到 SolidWorks",children:h.jsx(na,{size:13})})]})]})]})}function Ct(s,e,t){for(const r of e){const a=s.match(r);if(a&&a[1]){const l=parseFloat(a[1]);if(Number.isFinite(l)&&l>0)return l}}return t}function ri(s,e={},t,r=[]){const a=oa.find(c=>c.id===s)||oa[0],l=a.params.map(c=>{if(e[c.key]!==void 0){const d=Number(e[c.key]);return{...c,value:d,min:Math.min(c.min,Math.max(1,Math.floor(d*.45))),max:Math.max(c.max,Math.ceil(d*1.8))}}return{...c}});return{caseId:a.id,docName:t||a.name.split(" ")[0],emoji:a.emoji||"🧊",category:a.category,summary:`已根据需求拆解「${a.name.split(" ")[0]}」的多零件参数化装配结构，支持滑块实时改尺寸、爆炸图查看与多实体 STEP 导出`,structureBreakdown:r.length>0?r:["主体参数化 B-Rep 实体结构","关键安装孔与倒角特征","多实体 STEP AP214 工程交付"],mode:"ecip",params:l,ecipCode:a.ecipCode,pipeCode:a.pipeCode}}function a_(s){const e=String(s||"").trim(),t=e.toLowerCase();if(/工具柜|抽屉柜|工具车|储物柜|tool\s*cabinet|drawer\s*cabinet|rolling\s*cabinet|柜子/.test(t)){const c=Ct(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/长[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/(\d{3,4})\s*[x×*]\s*\d+/],680),d=Ct(e,[/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d{3,4}\s*[x×*]\s*(\d{3,4})/],460),f=Ct(e,[/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d{3,4}\s*[x×*]\s*\d{3,4}\s*[x×*]\s*(\d{3,4})/],760),p=Math.min(8,Math.max(2,Math.round(Ct(e,[/(\d+)\s*[层个格]?\s*抽屉/,/(\d+)\s*层/,/(\d+)\s*drawers?/i],5)))),_=Ct(e,[/脚轮\s*[=:：]?\s*(\d+)/,/轮[子径]\s*(\d+)/],100);return ri("tool_cabinet",{cab_w:c,cab_d:d,cab_h:f,drawer_n:p,wheel_d:_,handle_w:Math.round(c*.52)},`${p}层移动工具柜_${c}x${d}`,[`SPCC 冷轧钢主柜体 (${c}×${d}×${f} mm)`,`${p} 层联动抽屉箱体与前门板（底层自动加高）`,`${p} 组阳极氧化铝合金抽屉拉手`,"顶部防滑围边工作台面 + EVA 防滑胶垫","右侧 304 不锈钢侧推扶手",`底部 4 只 Ø${_} mm 重型万向脚轮与支架`])}if(/工作台|实验台|办公桌|桌子|workbench|desk|table/.test(t)){const c=Ct(e,[/长[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/(\d{3,4})\s*[x×*]\s*\d+/],1400),d=Ct(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d{3,4}\s*[x×*]\s*(\d{3,4})/],720),f=Ct(e,[/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],780);return ri("industrial_workbench",{desk_w:c,desk_d:d,desk_h:f},`重型实验工作台_${c}x${d}`,[`圆角复合防静电台面 (${c}×${d} mm)`,"重型方钢喷塑 H 型桌腿与加强横梁","桌下右侧双层冷轧钢吊柜与铝合金拉手","后置冲孔工具洞洞背板与顶部置物搁板"])}if(/货架|置物架|物料架|层架|仓储架|rack|shelf/.test(t)){const c=Ct(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/长[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/(\d{3,4})\s*[x×*]\s*\d+/],1200),d=Ct(e,[/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d{3,4}\s*[x×*]\s*(\d{3,4})/],500),f=Ct(e,[/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],1600),p=Math.min(7,Math.max(2,Math.round(Ct(e,[/(\d+)\s*层/,/(\d+)\s*tiers?/i],4))));return ri("storage_rack",{rack_w:c,rack_d:d,rack_h:f,tier_n:p},`${p}层仓储货架_${c}x${f}`,[`4 根 Q235 冷弯型钢立柱 (高 ${f} mm) + 加厚地脚板`,`${p} 层安全橙 P 型横梁框架`,`${p} 块镀锌钢承重层板（层距随总高与层数自动均布）`])}if(/配电|控制柜|电气柜|机柜|机箱|control\s*cabinet|electrical\s*cabinet|server\s*rack/.test(t)){const c=Ct(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/(\d{3,4})\s*[x×*]\s*\d+/],600),d=Ct(e,[/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d{3,4}\s*[x×*]\s*(\d{3,4})/],420),f=Ct(e,[/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],960);return ri("control_cabinet",{cab_w:c,cab_d:d,cab_h:f},`工业控制机柜_${c}x${f}`,[`RAL7035 喷塑冷轧钢主柜体 (${c}×${d}×${f} mm) + 两侧百叶散热孔`,"底部防潮钢底座","内部 2.5mm 镀锌电气元件安装背板","前门板 + 工业 HMI 触控屏模组 + 转舌门锁拉手"])}if(/法兰|flange|螺栓盘|圆盘/.test(t)){const c=Ct(e,[/外径\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/d_out\s*[=:]?\s*(\d+(?:\.\d+)?)/i,/直径\s*(\d+(?:\.\d+)?)/],120),d=Ct(e,[/内径\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/通孔\s*[=:：]?\s*(\d+(?:\.\d+)?)/],Math.round(c*.38)),f=Math.round(Ct(e,[/(\d+)\s*孔/,/(\d+)\s*个.*孔/,/(\d+)\s*holes?/i],8)),p=Ct(e,[/孔径\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/m(\d+)/i],11),_=Ct(e,[/厚[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],16),x=Math.round((c+Math.max(d+20,c*.56))/2);return ri("flange_8hole",{d_out:c,d_in:d,hole_n:f,hole_d:p,flange_t:_,pcd:x,hub_d:Math.round(d+(x-d)*.45)},`${f}孔法兰盘_OD${c}`,[`法兰底座盘 (Ø${c}×${_} mm)`,"中心加强凸台与轴通孔",`${f} 孔圆周螺栓孔阵列 + 顶部倒斜角`])}if(/外壳|壳体|树莓派|盒|enclosure|housing|开发板/.test(t)){const c=Ct(e,[/长[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/(\d+)\s*[x×*]\s*\d+/],92),d=Ct(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d+\s*[x×*]\s*(\d+)/],64),f=Ct(e,[/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],26),p=Ct(e,[/壁厚\s*[=:：]?\s*(\d+(?:\.\d+)?)/],2.5);return ri("devboard_enclosure",{board_w:c,board_d:d,box_h:f,wall_t:p,hole_sx:Math.max(20,Math.round(c-20)),hole_sy:Math.max(16,Math.round(d-18))},`参数化外壳_${c}x${d}x${f}`,[`圆角抽壳主体 (${c}×${d}×${f} mm, 壁厚 ${p}mm)`,"四角 PCB 安装柱与 M3 孔","侧壁 USB/HDMI 接口窗与散热槽阵列"])}if(/支架|bracket|托架|角码|l型/.test(t)){const c=Ct(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],80),d=Ct(e,[/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],52),f=Ct(e,[/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],58),p=Ct(e,[/厚[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],7);return ri("l_bracket_rib",{w:c,d,h:f,t:p,pitch:Math.round(c*.6)},`L型支架_${c}x${f}`,["水平圆角底板 + 垂直立板","中央三角形加强筋","双向对称安装通孔 + 顶边圆角"])}if(/散热|翅片|heatsink/.test(t)){const c=Ct(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],90),d=Math.round(Ct(e,[/(\d+)\s*[片个条]/],11));return ri("finned_heatsink",{width:c,fin_n:d},`散热器_${d}翅`)}if(/轴|shaft|回转|阶梯/.test(t))return ri("stepped_shaft",{},"阶梯传动轴");if(/螺钉|螺丝|螺栓|screw|bolt/.test(t))return ri("socket_cap_screw",{},"内六角螺钉");if(/放样|loft|天圆地方|风管|管道/.test(t))return ri("loft_transition_duct",{},"天圆地方过渡接头");if(/弹簧|spring|螺旋|helix/.test(t))return ri("helical_spring",{},"螺旋压缩弹簧");const r=Ct(e,[/长[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/(\d+)\s*[x×*]\s*\d+/],100),a=Ct(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d+\s*[x×*]\s*(\d+)/],64),l=Ct(e,[/厚[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],12);return{caseId:"custom",docName:`定制参数化产品_${r}x${a}`,emoji:"🧊",category:"自定义结构件",summary:`已基于「${e.slice(0,48)}」生成可编辑参数化结构底座（在右侧 AI 智能体设置填入 DeepSeek API Key，即可自由生成任意全新复杂产品装配体！）`,structureBreakdown:[`主体圆角结构 (${r}×${a}×${l} mm)`,"中心定位孔与四角安装孔阵","顶部边缘倒斜角"],mode:"ecip",params:[{key:"w",label:"长度 (X)",value:r,min:30,max:500,step:2,unit:"mm"},{key:"d",label:"宽度 (Y)",value:a,min:24,max:400,step:2,unit:"mm"},{key:"t",label:"厚度 (Z)",value:l,min:3,max:120,step:1,unit:"mm"},{key:"corner_r",label:"四角圆角 R",value:6,min:1,max:20,step:.5,unit:"mm"},{key:"center_d",label:"中心孔径",value:Math.round(Math.min(r,a)*.34),min:6,max:120,step:1,unit:"mm"},{key:"hole_d",label:"安装孔径",value:6.5,min:3,max:20,step:.5,unit:"mm"}],pipeCode:"rbox(w, d, t, corner_r) | hole(center_d, 0, 0) | hole_grid(hole_d, 2, 2, w - 18, d - 18)",ecipCode:`// 定制参数化结构件
const plate = make_rounded_box_rsolid(w, d, t, corner_r, { name: "base_body" });
let model = hole_rsolid(plate, center_d, [[0, 0]]);
const corner_pts = grid_points(2, 2, w - 18, d - 18);
model = hole_rsolid(model, hole_d, corner_pts);
model = chamfer_rsolid(model, ql.edges().where(ql.tag("top")), 1.0);
return model;`}}const vv={working:"工作中",ready:"已完成",attention:"待你决定",idle:"空闲"},yv=[{label:"🗄️ 5抽屉移动工具柜",prompt:"设计一个 5 抽屉工业移动工具柜，宽 700mm 深 460mm 高 780mm，带顶部围边台面、侧推扶手和 100mm 万向脚轮"},{label:"🛠️ 钢木重型工作台",prompt:"设计一个钢木重型实验工作台，长 1400mm 宽 720mm 高 780mm，带吊柜抽屉和洞洞背板"},{label:"🏗️ 4层仓储货架",prompt:"设计一个 4 层重型工业仓储货架，宽 1200mm 深 500mm 高 1600mm"},{label:"⚡ 工业控制机柜",prompt:"设计一个工业电气控制机柜，宽 600mm 深 420mm 高 960mm，带前门触控屏和散热百叶"},{label:"📦 开发板外壳",prompt:"设计一个树莓派开发板参数化外壳，长 92 宽 64 高 26 壁厚 2.5"},{label:"⚙️ 8孔法兰盘",prompt:"设计一个 8 孔工业法兰盘，外径 120mm 内径 46mm 厚 16mm"}];function Sv(s){if(!s)return"--";const e=Math.max(1,Math.floor((Date.now()-s)/1e3));if(e<60)return`0:${String(e).padStart(2,"0")}`;const t=Math.floor(e/60);return t<60?`${t} 分钟前`:`${Math.floor(t/60)} 小时前`}function Mv({projects:s,onOpenProject:e,onQuickExportProject:t,onOpenNewProject:r,onGenerateFromRequirement:a}){const[l,c]=we.useState(3),[d,f]=we.useState(""),[p,_]=we.useState(null),x=s.filter(g=>g.status==="ready").length,S=s.filter(g=>g.status==="working").length,y=s.filter(g=>g.status==="attention").length,b=g=>{const D=(g??d).trim();if(!D)return;g&&f(g);const N=a_(D);_({...N,originalPrompt:D})},w=(g,D)=>{const N=Number(D);Number.isFinite(N)&&_(R=>({...R,params:R.params.map((O,L)=>L===g?{...O,value:N}:O)}))},M=()=>{p&&(a(p),_(null),f(""))};return h.jsxs("div",{className:"control-room blueprint-canvas",children:[h.jsxs("div",{style:{maxWidth:1280,margin:"0 auto 24px",borderRadius:18,padding:"20px 22px",background:"linear-gradient(135deg, rgba(14, 24, 46, 0.92), rgba(10, 17, 34, 0.88))",border:"1.5px solid rgba(56, 189, 248, 0.42)",boxShadow:"0 14px 40px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(125, 211, 252, 0.2)",backdropFilter:"blur(14px)"},children:[h.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10,marginBottom:12},children:h.jsxs("div",{children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:16.5,fontWeight:800,color:"#f8fafc"},children:[h.jsx(cs,{size:18,style:{color:"#38bdf8"}}),h.jsx("span",{children:"产品需求智能分析与参数化建模台"}),h.jsx("span",{className:"export-badge",style:{fontSize:10.5},children:"支持 SolidWorks / UG / Creo / Fusion 360 / AutoCAD"})]}),h.jsx("div",{style:{fontSize:12,color:"var(--text-2)",marginTop:4},children:"输入你的产品设计需求（如工具柜、工作台、货架、机柜、机械结构件），系统先拆解结构与驱动参数供你确认，一键生成可编辑多零件 B-Rep 3D 模型。"})]})}),h.jsxs("div",{style:{display:"flex",gap:8,alignItems:"stretch"},children:[h.jsx("input",{className:"input",style:{flex:1,height:42,fontSize:13.5,padding:"0 14px",background:"rgba(7, 11, 20, 0.85)",borderColor:"rgba(56, 189, 248, 0.35)"},placeholder:"输入你的产品需求，例如：设计一个 5 抽屉移动工具柜，宽 700mm 深 460mm 高 800mm，带侧推扶手和脚轮...",value:d,onChange:g=>f(g.target.value),onKeyDown:g=>{g.key==="Enter"&&b()}}),h.jsxs("button",{className:"btn btn-primary",style:{height:42,padding:"0 18px",fontSize:13,fontWeight:700},onClick:()=>b(),children:[h.jsx(lv,{size:15})," 分析需求并拆解方案"]})]}),h.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:6,marginTop:10,alignItems:"center"},children:[h.jsx("span",{style:{fontSize:11,color:"var(--text-2)"},children:"快速示例："}),yv.map((g,D)=>h.jsx("button",{className:"quick-chip",onClick:()=>b(g.prompt),children:g.label},D))]}),p&&h.jsxs("div",{style:{marginTop:16,padding:16,borderRadius:12,background:"rgba(7, 11, 20, 0.78)",border:"1px solid rgba(34, 197, 94, 0.45)",boxShadow:"0 0 24px rgba(34, 197, 94, 0.12)"},children:[h.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[h.jsx(Ah,{size:16,style:{color:"#4ade80"}}),h.jsxs("span",{style:{fontWeight:800,fontSize:14,color:"#f8fafc"},children:["需求分析完成：",p.emoji," ",p.docName]}),h.jsx("span",{className:"tag-chip",style:{color:"#86efac"},children:p.category})]}),h.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>_(null),children:h.jsx(us,{size:14})})]}),h.jsx("div",{style:{fontSize:12,color:"var(--text-1)",marginBottom:12},children:p.summary}),h.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1.5fr",gap:14},children:[h.jsxs("div",{style:{background:"var(--bg-2)",border:"1px solid var(--border)",borderRadius:9,padding:12},children:[h.jsxs("div",{style:{fontSize:11,fontWeight:700,color:"var(--accent)",marginBottom:8,display:"flex",alignItems:"center",gap:6},children:[h.jsx(Rh,{size:13})," 装配结构拆解（将作为多实体导出到 CAD）"]}),h.jsx("ul",{style:{listStyle:"none",display:"flex",flexDirection:"column",gap:6,fontSize:12,color:"var(--text-1)"},children:(p.structureBreakdown||[]).map((g,D)=>h.jsxs("li",{style:{display:"flex",gap:6,alignItems:"flex-start"},children:[h.jsxs("span",{style:{color:"#4ade80",fontWeight:700},children:[D+1,"."]}),h.jsx("span",{children:g})]},D))})]}),h.jsxs("div",{style:{background:"var(--bg-2)",border:"1px solid var(--border)",borderRadius:9,padding:12},children:[h.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#fcd34d",marginBottom:8},children:"核心驱动参数确认（生成前可直接修改数值，进入工作台后仍可实时拖动滑块）"}),h.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:8},children:p.params.map((g,D)=>h.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,background:"var(--bg-0)",padding:"5px 8px",borderRadius:6,border:"1px solid var(--border)"},children:[h.jsx("span",{style:{fontSize:11.5,color:"var(--text-1)"},children:g.label}),h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[h.jsx("input",{type:"number",className:"param-num-input",style:{width:64},value:g.value,step:g.step||1,onChange:N=>w(D,N.target.value)}),h.jsx("span",{style:{fontSize:10.5,color:"var(--text-2)",minWidth:20},children:g.unit==="cnt"?"层/个":g.unit||"mm"})]})]},g.key))})]})]}),h.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,marginTop:14},children:[h.jsx("button",{className:"btn btn-sm",onClick:()=>_(null),children:"重新输入需求"}),h.jsxs("button",{className:"btn btn-primary",style:{padding:"7px 18px",fontWeight:700},onClick:M,children:[h.jsx(cs,{size:14})," 确认方案 · 生成可编辑 3D 装配模型"]})]})]})]}),h.jsxs("div",{className:"cr-header",children:[h.jsxs("div",{children:[h.jsx("div",{className:"cr-title",children:h.jsx("span",{children:"🖥️ 控制室 · 我的参数化产品与零件库"})}),h.jsx("div",{className:"cr-subtitle",children:"点击任意卡片进入多窗口工作台实时改尺寸、拉动爆炸图，并一键导出多实体 STEP 到 SolidWorks / UG NX / Creo / Fusion 360 / AutoCAD。"})]}),h.jsxs("div",{className:"cr-stats-strip",children:[h.jsxs("div",{className:"cr-stat-pill",children:[h.jsx("span",{className:"status-dot working"})," 工作中 ",S]}),h.jsxs("div",{className:"cr-stat-pill",children:[h.jsx("span",{className:"status-dot ready"})," 已完成 ",x]}),h.jsxs("div",{className:"cr-stat-pill",children:[h.jsx("span",{className:"status-dot attention"})," 待决定 ",y]}),h.jsxs("div",{className:"layout-pills",title:"切换控制室网格列数",children:[h.jsxs("button",{className:`layout-pill ${l===2?"active":""}`,onClick:()=>c(2),children:[h.jsx(Yg,{size:12})," 2列"]}),h.jsxs("button",{className:`layout-pill ${l===3?"active":""}`,onClick:()=>c(3),children:[h.jsx(Kg,{size:12})," 3列"]}),h.jsxs("button",{className:`layout-pill ${l===4?"active":""}`,onClick:()=>c(4),children:[h.jsx(e_,{size:12})," 4列"]})]})]})]}),h.jsxs("div",{className:`cr-grid cols-${l}`,children:[s.map(g=>{const D=g.status||"idle";return h.jsxs("div",{className:`cr-card status-${D}`,onClick:()=>e(g.id),children:[h.jsxs("div",{className:"cr-card-top",children:[h.jsxs("div",{className:"cr-card-name",children:[h.jsx("span",{style:{fontSize:18},children:g.emoji}),h.jsx("span",{children:g.name})]}),h.jsx("span",{className:"tag-chip",children:g.category})]}),h.jsxs("div",{className:"cr-status-row",children:[h.jsx("span",{className:`cr-status-label ${D}`,children:vv[D]||"空闲"}),h.jsx("span",{className:"cr-timer",children:g.lastBuildMs?`${g.lastBuildMs} ms`:Sv(g.updatedAt)})]}),h.jsx("div",{className:"cr-card-desc",children:g.statusNote||g.description}),g.metrics&&h.jsxs("div",{className:"cr-metrics-bar",children:[h.jsxs("span",{children:[g.metrics.bbox.x,"×",g.metrics.bbox.y,"×",g.metrics.bbox.z," mm"]}),h.jsxs("span",{children:[g.metrics.partCount>1?`${g.metrics.partCount} 零件 · `:"",g.metrics.volumeCm3," cm³"]})]}),h.jsxs("div",{className:"cr-card-foot",children:[h.jsxs("div",{style:{display:"flex",gap:5},children:[h.jsxs("span",{className:"tag-chip",style:{color:"var(--accent)"},children:[g.params?.length||0," 参数"]}),h.jsx("span",{className:"tag-chip",children:(g.mode||"ecip").toUpperCase()})]}),h.jsxs("div",{style:{display:"flex",gap:5},children:[h.jsxs("button",{className:"btn btn-xs",onClick:N=>{N.stopPropagation(),t(g.id)},title:"打开并导出到主流 CAD 软件",children:[h.jsx(na,{size:11})," 导出 CAD"]}),h.jsxs("button",{className:"btn btn-xs btn-primary",onClick:N=>{N.stopPropagation(),e(g.id)},children:["编辑模型 ",h.jsx(kx,{size:11})]})]})]})]},g.id)}),h.jsxs("div",{className:"cr-add-card",onClick:r,children:[h.jsx("div",{style:{width:42,height:42,borderRadius:"50%",border:"1.5px dashed currentColor",display:"flex",alignItems:"center",justifyContent:"center"},children:h.jsx(lo,{size:22})}),h.jsx("span",{style:{fontWeight:700,fontSize:13.5},children:"添加零件/产品项目"}),h.jsx("span",{style:{fontSize:11.5,opacity:.75},children:"选择模板 / 布局预设 / 自定义构建"})]})]})]})}function vi({id:s,title:e,dotColor:t="#38bdf8",maximizedId:r,onToggleMax:a,extra:l,children:c}){const d=r===s;return h.jsxs("div",{className:"dock-window",children:[h.jsxs("div",{className:"dock-win-header",children:[h.jsxs("div",{className:"dock-win-title",children:[h.jsx("span",{className:"dock-win-dot",style:{background:t}}),h.jsx("span",{children:e})]}),h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[l,h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:3},onClick:()=>a(d?null:s),title:d?"还原分栏":"最大化此窗口",children:d?h.jsx($x,{size:12}):h.jsx(t_,{size:12})})]})]}),h.jsx("div",{className:"dock-win-body",children:c})]})}function Ml({docName:s,buildResult:e}){const[t,r]=we.useState(""),[a,l]=we.useState(!1),c=async()=>{if(e){l(!0);try{const d=await os.exportBlueprintSVG(s||"ParamCAD_Part");r(d)}catch{}finally{l(!1)}}};return we.useEffect(()=>{e&&!t&&c()},[e]),h.jsxs("div",{style:{display:"flex",flexDirection:"column",height:"100%",background:"#070a12"},children:[h.jsxs("div",{className:"code-toolbar",children:[h.jsx("span",{style:{fontSize:11.5,color:"var(--text-1)",fontWeight:600},children:"OpenCASCADE HLR 四视图精确工程蓝图"}),h.jsxs("button",{className:"btn btn-xs btn-primary",onClick:c,disabled:a||!e,children:[a?h.jsx(Qs,{size:11,className:"spin"}):h.jsx(Qx,{size:11})," 更新蓝图"]})]}),h.jsx("div",{style:{flex:1,overflow:"auto",display:"flex",alignItems:"center",justifyContent:"center",padding:8},children:t?h.jsx("div",{style:{width:"100%",maxWidth:920},dangerouslySetInnerHTML:{__html:t}}):h.jsx("span",{style:{color:"var(--text-2)",fontSize:12},children:"点击「更新蓝图」生成前/右/俯/等轴四视图矢量工程图"})})]})}function Ev({layout:s="three_pane",docName:e,buildResult:t,hasError:r,viewportNode:a,parameterNode:l,agentNode:c,codeNode:d}){const f=we.useRef(null),[p,_]=we.useState(null),[x,S]=we.useState("agent"),[y,b]=we.useState("params"),[w,M]=we.useState("agent"),[g,D]=we.useState(()=>Number(localStorage.getItem("wt_leftW"))||290),[N,R]=we.useState(()=>Number(localStorage.getItem("wt_rightW"))||390),[O,L]=we.useState(()=>Number(localStorage.getItem("wt_qx"))||54),[k,z]=we.useState(()=>Number(localStorage.getItem("wt_qy"))||56),E=T=>U=>{U.preventDefault();const j=U.clientX,Z=U.clientY,le=f.current?.getBoundingClientRect(),pe=g,re=N,_e=O,H=k,q=B=>{if(T==="left"){const Q=Math.max(220,Math.min(460,pe+(B.clientX-j)));D(Q),localStorage.setItem("wt_leftW",String(Math.round(Q)))}else if(T==="right"){const Q=Math.max(280,Math.min(580,re-(B.clientX-j)));R(Q),localStorage.setItem("wt_rightW",String(Math.round(Q)))}else if(T==="qx"&&le){const Q=Math.max(28,Math.min(74,_e+(B.clientX-j)/le.width*100));L(Q),localStorage.setItem("wt_qx",String(Math.round(Q)))}else if(T==="qy"&&le){const Q=Math.max(28,Math.min(74,H+(B.clientY-Z)/le.height*100));z(Q),localStorage.setItem("wt_qy",String(Math.round(Q)))}},de=()=>{window.removeEventListener("pointermove",q),window.removeEventListener("pointerup",de)};window.addEventListener("pointermove",q),window.addEventListener("pointerup",de)};if(p){const T={viewport:{title:"3D B-Rep 工程视口 (OpenCASCADE)",color:"#38bdf8",node:a},params:{title:"参数变量 & 特征时间线",color:"#22c55e",node:l},agent:{title:"CADDesigner AI 智能体",color:"#a78bfa",node:c},code:{title:"ECIP / Sculta-Pipe / SolidWorks VBA",color:"#f59e0b",node:d},blueprint:{title:"4 视图工程蓝图 (HLR SVG)",color:"#38bdf8",node:h.jsx(Ml,{docName:e,buildResult:t})}},U=T[p]||T.viewport;return h.jsx("div",{className:"dock-workspace blueprint-canvas",ref:f,children:h.jsx(vi,{id:p,title:U.title,dotColor:U.color,maximizedId:p,onToggleMax:_,children:U.node})})}return s==="zen_3d"?h.jsx("div",{className:"dock-workspace blueprint-canvas",ref:f,children:h.jsx(vi,{id:"viewport",title:"3D B-Rep 沉浸视口",dotColor:"#38bdf8",maximizedId:p,onToggleMax:_,children:a})}):s==="split_focus"?h.jsxs("div",{className:"dock-workspace blueprint-canvas",ref:f,children:[h.jsx("div",{className:"dock-col",style:{flex:1},children:h.jsx(vi,{id:"viewport",title:"3D B-Rep 工程视口",dotColor:"#38bdf8",maximizedId:p,onToggleMax:_,children:a})}),h.jsx("div",{className:"splitter-v",onPointerDown:E("right"),title:"拖动调整窗口宽度"}),h.jsx("div",{className:"dock-col",style:{width:N,flexShrink:0},children:h.jsxs(vi,{id:y,title:"统一工程面板",dotColor:"#a78bfa",maximizedId:p,onToggleMax:_,children:[h.jsxs("div",{className:"panel-tabs",children:[h.jsxs("button",{className:`panel-tab ${y==="params"?"active":""}`,onClick:()=>b("params"),children:[h.jsx(r_,{size:12})," 参数/树"]}),h.jsxs("button",{className:`panel-tab ${y==="agent"?"active":""}`,onClick:()=>b("agent"),children:[h.jsx(cs,{size:12})," AI 智能体"]}),h.jsxs("button",{className:`panel-tab ${y==="code"?"active":""}`,onClick:()=>b("code"),children:[h.jsx(Fd,{size:12})," 代码",r?" ●":""]}),h.jsxs("button",{className:`panel-tab ${y==="blueprint"?"active":""}`,onClick:()=>b("blueprint"),children:[h.jsx(zd,{size:12})," 蓝图"]})]}),h.jsx("div",{style:{flex:1,minHeight:0,display:y==="params"?"flex":"none",flexDirection:"column"},children:l}),h.jsx("div",{style:{flex:1,minHeight:0,display:y==="agent"?"flex":"none",flexDirection:"column"},children:c}),h.jsx("div",{style:{flex:1,minHeight:0,display:y==="code"?"flex":"none",flexDirection:"column"},children:d}),y==="blueprint"&&h.jsx("div",{style:{flex:1,minHeight:0,display:"flex",flexDirection:"column"},children:h.jsx(Ml,{docName:e,buildResult:t})})]})})]}):s==="quad_grid"?h.jsxs("div",{className:"dock-workspace blueprint-canvas",style:{flexDirection:"column"},ref:f,children:[h.jsxs("div",{className:"dock-row",style:{height:`${k}%`},children:[h.jsx("div",{className:"dock-col",style:{width:`${O}%`},children:h.jsx(vi,{id:"viewport",title:"窗口 1 · 3D B-Rep 实体视口",dotColor:"#38bdf8",maximizedId:p,onToggleMax:_,children:a})}),h.jsx("div",{className:"splitter-v",onPointerDown:E("qx")}),h.jsx("div",{className:"dock-col",style:{flex:1},children:h.jsxs(vi,{id:w,title:"窗口 2 · AI 智能体 / 四视图蓝图",dotColor:"#a78bfa",maximizedId:p,onToggleMax:_,extra:h.jsxs("div",{className:"layout-pills",children:[h.jsx("button",{className:`layout-pill ${w==="agent"?"active":""}`,onClick:()=>M("agent"),children:"AI"}),h.jsx("button",{className:`layout-pill ${w==="blueprint"?"active":""}`,onClick:()=>M("blueprint"),children:"4视图蓝图"})]}),children:[h.jsx("div",{style:{flex:1,minHeight:0,display:w==="agent"?"flex":"none",flexDirection:"column"},children:c}),w==="blueprint"&&h.jsx("div",{style:{flex:1,minHeight:0,display:"flex",flexDirection:"column"},children:h.jsx(Ml,{docName:e,buildResult:t})})]})})]}),h.jsx("div",{className:"splitter-h",onPointerDown:E("qy")}),h.jsxs("div",{className:"dock-row",style:{flex:1},children:[h.jsx("div",{className:"dock-col",style:{width:`${O}%`},children:h.jsx(vi,{id:"params",title:"窗口 3 · 全局参数 & 特征时间线",dotColor:"#22c55e",maximizedId:p,onToggleMax:_,children:l})}),h.jsx("div",{className:"splitter-v",onPointerDown:E("qx")}),h.jsx("div",{className:"dock-col",style:{flex:1},children:h.jsx(vi,{id:"code",title:"窗口 4 · ECIP / Sculta-Pipe / SolidWorks VBA",dotColor:r?"#f43f5e":"#f59e0b",maximizedId:p,onToggleMax:_,children:d})})]})]}):h.jsxs("div",{className:"dock-workspace blueprint-canvas",ref:f,children:[h.jsx("div",{className:"dock-col",style:{width:g,flexShrink:0},children:h.jsx(vi,{id:"params",title:"参数变量 & 特征树",dotColor:"#22c55e",maximizedId:p,onToggleMax:_,children:l})}),h.jsx("div",{className:"splitter-v",onPointerDown:E("left"),title:"拖动调整左侧面板宽度"}),h.jsx("div",{className:"dock-col",style:{flex:1},children:h.jsx(vi,{id:"viewport",title:"3D B-Rep 实体视口 (OpenCASCADE)",dotColor:"#38bdf8",maximizedId:p,onToggleMax:_,children:a})}),h.jsx("div",{className:"splitter-v",onPointerDown:E("right"),title:"拖动调整右侧面板宽度"}),h.jsx("div",{className:"dock-col",style:{width:N,flexShrink:0},children:h.jsxs(vi,{id:x,title:x==="agent"?"CADDesigner AI 智能体":x==="code"?"ECIP / Pipe / SolidWorks VBA":"4 视图工程蓝图",dotColor:x==="agent"?"#a78bfa":r?"#f43f5e":"#f59e0b",maximizedId:p,onToggleMax:_,children:[h.jsxs("div",{className:"panel-tabs",children:[h.jsxs("button",{className:`panel-tab ${x==="agent"?"active":""}`,onClick:()=>S("agent"),children:[h.jsx(cs,{size:12})," AI 智能体"]}),h.jsxs("button",{className:`panel-tab ${x==="code"?"active":""}`,onClick:()=>S("code"),children:[h.jsx(Fd,{size:12})," ECIP / Pipe / VBA",r&&h.jsx("span",{style:{width:6,height:6,borderRadius:"50%",background:"var(--danger)",marginLeft:3}})]}),h.jsxs("button",{className:`panel-tab ${x==="blueprint"?"active":""}`,onClick:()=>S("blueprint"),children:[h.jsx(zd,{size:12})," 工程图"]})]}),h.jsx("div",{style:{flex:1,minHeight:0,display:x==="agent"?"flex":"none",flexDirection:"column"},children:c}),h.jsx("div",{style:{flex:1,minHeight:0,display:x==="code"?"flex":"none",flexDirection:"column"},children:d}),x==="blueprint"&&h.jsx("div",{style:{flex:1,minHeight:0,display:"flex",flexDirection:"column"},children:h.jsx(Ml,{docName:e,buildResult:t})})]})})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cc="170",ia={ROTATE:0,DOLLY:1,PAN:2},ea={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wv=0,Am=1,bv=2,o_=1,Tv=2,Ki=3,Ir=0,zn=1,oi=2,Dr=0,ra=1,Rm=2,Nm=3,Pm=4,Cv=5,ss=100,Av=101,Rv=102,Nv=103,Pv=104,Dv=200,Lv=201,Iv=202,kv=203,Bd=204,jd=205,Uv=206,Fv=207,Ov=208,zv=209,Bv=210,jv=211,Vv=212,Hv=213,Gv=214,Vd=0,Hd=1,Gd=2,la=3,Wd=4,Xd=5,$d=6,qd=7,l_=0,Wv=1,Xv=2,Lr=0,$v=1,qv=2,Yv=3,c_=4,Kv=5,Zv=6,Jv=7,u_=300,ca=301,ua=302,Yd=303,Kd=304,uc=306,ec=1e3,Nr=1001,tc=1002,ui=1003,d_=1004,no=1005,bi=1006,Xl=1007,Pr=1008,nr=1009,h_=1010,f_=1011,uo=1012,Lh=1013,ds=1014,Qi=1015,fo=1016,Ih=1017,kh=1018,da=1020,p_=35902,m_=1021,g_=1022,li=1023,__=1024,x_=1025,sa=1026,ha=1027,v_=1028,Uh=1029,y_=1030,Fh=1031,Oh=1033,$l=33776,ql=33777,Yl=33778,Kl=33779,Zd=35840,Jd=35841,Qd=35842,eh=35843,th=36196,nh=37492,ih=37496,rh=37808,sh=37809,ah=37810,oh=37811,lh=37812,ch=37813,uh=37814,dh=37815,hh=37816,fh=37817,ph=37818,mh=37819,gh=37820,_h=37821,Zl=36492,xh=36494,vh=36495,S_=36283,yh=36284,Sh=36285,Mh=36286,Qv=2300,ey=2301,ty=3200,ny=3201,M_=0,iy=1,Ji="",$n="srgb",pa="srgb-linear",dc="linear",kt="srgb",Os=7680,Dm=519,ry=512,sy=513,ay=514,E_=515,oy=516,ly=517,cy=518,uy=519,Lm=35044,Im="300 es",er=2e3,nc=2001;class fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,c=a.length;l<c;l++)a[l].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let km=1234567;const ao=Math.PI/180,ho=180/Math.PI;function ma(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[r&255]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]).toLowerCase()}function Sn(s,e,t){return Math.max(e,Math.min(t,s))}function zh(s,e){return(s%e+e)%e}function dy(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function hy(s,e,t){return s!==e?(t-s)/(e-s):0}function oo(s,e,t){return(1-t)*s+t*e}function fy(s,e,t,r){return oo(s,e,1-Math.exp(-t*r))}function py(s,e=1){return e-Math.abs(zh(s,e*2)-e)}function my(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function gy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function _y(s,e){return s+Math.floor(Math.random()*(e-s+1))}function xy(s,e){return s+Math.random()*(e-s)}function vy(s){return s*(.5-Math.random())}function yy(s){s!==void 0&&(km=s);let e=km+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sy(s){return s*ao}function My(s){return s*ho}function Ey(s){return(s&s-1)===0&&s!==0}function wy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function by(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ty(s,e,t,r,a){const l=Math.cos,c=Math.sin,d=l(t/2),f=c(t/2),p=l((e+r)/2),_=c((e+r)/2),x=l((e-r)/2),S=c((e-r)/2),y=l((r-e)/2),b=c((r-e)/2);switch(a){case"XYX":s.set(d*_,f*x,f*S,d*p);break;case"YZY":s.set(f*S,d*_,f*x,d*p);break;case"ZXZ":s.set(f*x,f*S,d*_,d*p);break;case"XZX":s.set(d*_,f*b,f*y,d*p);break;case"YXY":s.set(f*y,d*_,f*b,d*p);break;case"ZYZ":s.set(f*b,f*y,d*_,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Js(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ic={DEG2RAD:ao,RAD2DEG:ho,generateUUID:ma,clamp:Sn,euclideanModulo:zh,mapLinear:dy,inverseLerp:hy,lerp:oo,damp:fy,pingpong:py,smoothstep:my,smootherstep:gy,randInt:_y,randFloat:xy,randFloatSpread:vy,seededRandom:yy,degToRad:Sy,radToDeg:My,isPowerOfTwo:Ey,ceilPowerOfTwo:wy,floorPowerOfTwo:by,setQuaternionFromProperEuler:Ty,normalize:Cn,denormalize:Js};class gt{constructor(e=0,t=0){gt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Sn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*a+e.x,this.y=l*a+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _t{constructor(e,t,r,a,l,c,d,f,p){_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,c,d,f,p)}set(e,t,r,a,l,c,d,f,p){const _=this.elements;return _[0]=e,_[1]=a,_[2]=d,_[3]=t,_[4]=l,_[5]=f,_[6]=r,_[7]=c,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,c=r[0],d=r[3],f=r[6],p=r[1],_=r[4],x=r[7],S=r[2],y=r[5],b=r[8],w=a[0],M=a[3],g=a[6],D=a[1],N=a[4],R=a[7],O=a[2],L=a[5],k=a[8];return l[0]=c*w+d*D+f*O,l[3]=c*M+d*N+f*L,l[6]=c*g+d*R+f*k,l[1]=p*w+_*D+x*O,l[4]=p*M+_*N+x*L,l[7]=p*g+_*R+x*k,l[2]=S*w+y*D+b*O,l[5]=S*M+y*N+b*L,l[8]=S*g+y*R+b*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],f=e[6],p=e[7],_=e[8];return t*c*_-t*d*p-r*l*_+r*d*f+a*l*p-a*c*f}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],f=e[6],p=e[7],_=e[8],x=_*c-d*p,S=d*f-_*l,y=p*l-c*f,b=t*x+r*S+a*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=x*w,e[1]=(a*p-_*r)*w,e[2]=(d*r-a*c)*w,e[3]=S*w,e[4]=(_*t-a*f)*w,e[5]=(a*l-d*t)*w,e[6]=y*w,e[7]=(r*f-p*t)*w,e[8]=(c*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,c,d){const f=Math.cos(l),p=Math.sin(l);return this.set(r*f,r*p,-r*(f*c+p*d)+c+e,-a*p,a*f,-a*(-p*c+f*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(ed.makeScale(e,t)),this}rotate(e){return this.premultiply(ed.makeRotation(-e)),this}translate(e,t){return this.premultiply(ed.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ed=new _t;function w_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function rc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Cy(){const s=rc("canvas");return s.style.display="block",s}const Um={};function io(s){s in Um||(Um[s]=!0,console.warn(s))}function Ay(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Ry(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ny(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const At={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===kt&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===kt&&(s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?dc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function tr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function aa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Fm=[.64,.33,.3,.6,.15,.06],Om=[.2126,.7152,.0722],zm=[.3127,.329],Bm=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jm=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At.define({[pa]:{primaries:Fm,whitePoint:zm,transfer:dc,toXYZ:Bm,fromXYZ:jm,luminanceCoefficients:Om,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:Fm,whitePoint:zm,transfer:kt,toXYZ:Bm,fromXYZ:jm,luminanceCoefficients:Om,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}});let zs;class Py{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=rc("canvas")),zs.width=e.width,zs.height=e.height;const r=zs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=rc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let c=0;c<l.length;c++)l[c]=tr(l[c]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(tr(t[r]/255)*255):t[r]=tr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Dy=0;class Bh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=ma(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let c=0,d=a.length;c<d;c++)a[c].isDataTexture?l.push(td(a[c].image)):l.push(td(a[c]))}else l=td(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function td(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Py.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ly=0;class Rn extends fs{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,r=Nr,a=Nr,l=bi,c=Pr,d=li,f=nr,p=Rn.DEFAULT_ANISOTROPY,_=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=ma(),this.name="",this.source=new Bh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==u_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ec:e.x=e.x-Math.floor(e.x);break;case Nr:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ec:e.y=e.y-Math.floor(e.y);break;case Nr:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=u_;Rn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,t=0,r=0,a=1){qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*a+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*a+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*a+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*a+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const f=e.elements,p=f[0],_=f[4],x=f[8],S=f[1],y=f[5],b=f[9],w=f[2],M=f[6],g=f[10];if(Math.abs(_-S)<.01&&Math.abs(x-w)<.01&&Math.abs(b-M)<.01){if(Math.abs(_+S)<.1&&Math.abs(x+w)<.1&&Math.abs(b+M)<.1&&Math.abs(p+y+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(p+1)/2,R=(y+1)/2,O=(g+1)/2,L=(_+S)/4,k=(x+w)/4,z=(b+M)/4;return N>R&&N>O?N<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(N),a=L/r,l=k/r):R>O?R<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(R),r=L/a,l=z/a):O<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(O),r=k/l,a=z/l),this.set(r,a,l,t),this}let D=Math.sqrt((M-b)*(M-b)+(x-w)*(x-w)+(S-_)*(S-_));return Math.abs(D)<.001&&(D=1),this.x=(M-b)/D,this.y=(x-w)/D,this.z=(S-_)/D,this.w=Math.acos((p+y+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iy extends fs{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Rn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const c=r.count;for(let d=0;d<c;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Bh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hs extends Iy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class b_ extends Rn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=ui,this.minFilter=ui,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ky extends Rn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=ui,this.minFilter=ui,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kr{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,c,d){let f=r[a+0],p=r[a+1],_=r[a+2],x=r[a+3];const S=l[c+0],y=l[c+1],b=l[c+2],w=l[c+3];if(d===0){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=x;return}if(d===1){e[t+0]=S,e[t+1]=y,e[t+2]=b,e[t+3]=w;return}if(x!==w||f!==S||p!==y||_!==b){let M=1-d;const g=f*S+p*y+_*b+x*w,D=g>=0?1:-1,N=1-g*g;if(N>Number.EPSILON){const O=Math.sqrt(N),L=Math.atan2(O,g*D);M=Math.sin(M*L)/O,d=Math.sin(d*L)/O}const R=d*D;if(f=f*M+S*R,p=p*M+y*R,_=_*M+b*R,x=x*M+w*R,M===1-d){const O=1/Math.sqrt(f*f+p*p+_*_+x*x);f*=O,p*=O,_*=O,x*=O}}e[t]=f,e[t+1]=p,e[t+2]=_,e[t+3]=x}static multiplyQuaternionsFlat(e,t,r,a,l,c){const d=r[a],f=r[a+1],p=r[a+2],_=r[a+3],x=l[c],S=l[c+1],y=l[c+2],b=l[c+3];return e[t]=d*b+_*x+f*y-p*S,e[t+1]=f*b+_*S+p*x-d*y,e[t+2]=p*b+_*y+d*S-f*x,e[t+3]=_*b-d*x-f*S-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,c=e._order,d=Math.cos,f=Math.sin,p=d(r/2),_=d(a/2),x=d(l/2),S=f(r/2),y=f(a/2),b=f(l/2);switch(c){case"XYZ":this._x=S*_*x+p*y*b,this._y=p*y*x-S*_*b,this._z=p*_*b+S*y*x,this._w=p*_*x-S*y*b;break;case"YXZ":this._x=S*_*x+p*y*b,this._y=p*y*x-S*_*b,this._z=p*_*b-S*y*x,this._w=p*_*x+S*y*b;break;case"ZXY":this._x=S*_*x-p*y*b,this._y=p*y*x+S*_*b,this._z=p*_*b+S*y*x,this._w=p*_*x-S*y*b;break;case"ZYX":this._x=S*_*x-p*y*b,this._y=p*y*x+S*_*b,this._z=p*_*b-S*y*x,this._w=p*_*x+S*y*b;break;case"YZX":this._x=S*_*x+p*y*b,this._y=p*y*x+S*_*b,this._z=p*_*b-S*y*x,this._w=p*_*x-S*y*b;break;case"XZY":this._x=S*_*x-p*y*b,this._y=p*y*x-S*_*b,this._z=p*_*b+S*y*x,this._w=p*_*x+S*y*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],c=t[1],d=t[5],f=t[9],p=t[2],_=t[6],x=t[10],S=r+d+x;if(S>0){const y=.5/Math.sqrt(S+1);this._w=.25/y,this._x=(_-f)*y,this._y=(l-p)*y,this._z=(c-a)*y}else if(r>d&&r>x){const y=2*Math.sqrt(1+r-d-x);this._w=(_-f)/y,this._x=.25*y,this._y=(a+c)/y,this._z=(l+p)/y}else if(d>x){const y=2*Math.sqrt(1+d-r-x);this._w=(l-p)/y,this._x=(a+c)/y,this._y=.25*y,this._z=(f+_)/y}else{const y=2*Math.sqrt(1+x-r-d);this._w=(c-a)/y,this._x=(l+p)/y,this._y=(f+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Sn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,c=e._w,d=t._x,f=t._y,p=t._z,_=t._w;return this._x=r*_+c*d+a*p-l*f,this._y=a*_+c*f+l*d-r*p,this._z=l*_+c*p+r*f-a*d,this._w=c*_-r*d-a*f-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,c=this._w;let d=c*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=c,this._x=r,this._y=a,this._z=l,this;const f=1-d*d;if(f<=Number.EPSILON){const y=1-t;return this._w=y*c+t*this._w,this._x=y*r+t*this._x,this._y=y*a+t*this._y,this._z=y*l+t*this._z,this.normalize(),this}const p=Math.sqrt(f),_=Math.atan2(p,d),x=Math.sin((1-t)*_)/p,S=Math.sin(t*_)/p;return this._w=c*x+this._w*S,this._x=r*x+this._x*S,this._y=a*x+this._y*S,this._z=l*x+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,t=0,r=0){J.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,c=e.y,d=e.z,f=e.w,p=2*(c*a-d*r),_=2*(d*t-l*a),x=2*(l*r-c*t);return this.x=t+f*p+c*x-d*_,this.y=r+f*_+d*p-l*x,this.z=a+f*x+l*_-c*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,c=t.x,d=t.y,f=t.z;return this.x=a*f-l*d,this.y=l*c-r*f,this.z=r*d-a*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return nd.copy(this).projectOnVector(e),this.sub(nd)}reflect(e){return this.sub(nd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Sn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nd=new J,Vm=new kr;class po{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,d=l.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,yi):yi.fromBufferAttribute(l,c),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),El.copy(r.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}const a=e.children;for(let l=0,c=a.length;l<c;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ka),wl.subVectors(this.max,Ka),Bs.subVectors(e.a,Ka),js.subVectors(e.b,Ka),Vs.subVectors(e.c,Ka),wr.subVectors(js,Bs),br.subVectors(Vs,js),Zr.subVectors(Bs,Vs);let t=[0,-wr.z,wr.y,0,-br.z,br.y,0,-Zr.z,Zr.y,wr.z,0,-wr.x,br.z,0,-br.x,Zr.z,0,-Zr.x,-wr.y,wr.x,0,-br.y,br.x,0,-Zr.y,Zr.x,0];return!id(t,Bs,js,Vs,wl)||(t=[1,0,0,0,1,0,0,0,1],!id(t,Bs,js,Vs,wl))?!1:(bl.crossVectors(wr,br),t=[bl.x,bl.y,bl.z],id(t,Bs,js,Vs,wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Wi=[new J,new J,new J,new J,new J,new J,new J,new J],yi=new J,El=new po,Bs=new J,js=new J,Vs=new J,wr=new J,br=new J,Zr=new J,Ka=new J,wl=new J,bl=new J,Jr=new J;function id(s,e,t,r,a){for(let l=0,c=s.length-3;l<=c;l+=3){Jr.fromArray(s,l);const d=a.x*Math.abs(Jr.x)+a.y*Math.abs(Jr.y)+a.z*Math.abs(Jr.z),f=e.dot(Jr),p=t.dot(Jr),_=r.dot(Jr);if(Math.max(-Math.max(f,p,_),Math.min(f,p,_))>d)return!1}return!0}const Uy=new po,Za=new J,rd=new J;class hc{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Uy.setFromPoints(e).getCenter(r);let a=0;for(let l=0,c=e.length;l<c;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);const t=Za.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Za,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(rd)),this.expandByPoint(Za.copy(e.center).sub(rd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xi=new J,sd=new J,Tl=new J,Tr=new J,ad=new J,Cl=new J,od=new J;class fc{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){sd.copy(e).add(t).multiplyScalar(.5),Tl.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(sd);const l=e.distanceTo(t)*.5,c=-this.direction.dot(Tl),d=Tr.dot(this.direction),f=-Tr.dot(Tl),p=Tr.lengthSq(),_=Math.abs(1-c*c);let x,S,y,b;if(_>0)if(x=c*f-d,S=c*d-f,b=l*_,x>=0)if(S>=-b)if(S<=b){const w=1/_;x*=w,S*=w,y=x*(x+c*S+2*d)+S*(c*x+S+2*f)+p}else S=l,x=Math.max(0,-(c*S+d)),y=-x*x+S*(S+2*f)+p;else S=-l,x=Math.max(0,-(c*S+d)),y=-x*x+S*(S+2*f)+p;else S<=-b?(x=Math.max(0,-(-c*l+d)),S=x>0?-l:Math.min(Math.max(-l,-f),l),y=-x*x+S*(S+2*f)+p):S<=b?(x=0,S=Math.min(Math.max(-l,-f),l),y=S*(S+2*f)+p):(x=Math.max(0,-(c*l+d)),S=x>0?l:Math.min(Math.max(-l,-f),l),y=-x*x+S*(S+2*f)+p);else S=c>0?-l:l,x=Math.max(0,-(c*S+d)),y=-x*x+S*(S+2*f)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,x),a&&a.copy(sd).addScaledVector(Tl,S),y}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);const r=Xi.dot(this.direction),a=Xi.dot(Xi)-r*r,l=e.radius*e.radius;if(a>l)return null;const c=Math.sqrt(l-a),d=r-c,f=r+c;return f<0?null:d<0?this.at(f,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,c,d,f;const p=1/this.direction.x,_=1/this.direction.y,x=1/this.direction.z,S=this.origin;return p>=0?(r=(e.min.x-S.x)*p,a=(e.max.x-S.x)*p):(r=(e.max.x-S.x)*p,a=(e.min.x-S.x)*p),_>=0?(l=(e.min.y-S.y)*_,c=(e.max.y-S.y)*_):(l=(e.max.y-S.y)*_,c=(e.min.y-S.y)*_),r>c||l>a||((l>r||isNaN(r))&&(r=l),(c<a||isNaN(a))&&(a=c),x>=0?(d=(e.min.z-S.z)*x,f=(e.max.z-S.z)*x):(d=(e.max.z-S.z)*x,f=(e.min.z-S.z)*x),r>f||d>a)||((d>r||r!==r)&&(r=d),(f<a||a!==a)&&(a=f),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,r,a,l){ad.subVectors(t,e),Cl.subVectors(r,e),od.crossVectors(ad,Cl);let c=this.direction.dot(od),d;if(c>0){if(a)return null;d=1}else if(c<0)d=-1,c=-c;else return null;Tr.subVectors(this.origin,e);const f=d*this.direction.dot(Cl.crossVectors(Tr,Cl));if(f<0)return null;const p=d*this.direction.dot(ad.cross(Tr));if(p<0||f+p>c)return null;const _=-d*Tr.dot(od);return _<0?null:this.at(_/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zt{constructor(e,t,r,a,l,c,d,f,p,_,x,S,y,b,w,M){zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,c,d,f,p,_,x,S,y,b,w,M)}set(e,t,r,a,l,c,d,f,p,_,x,S,y,b,w,M){const g=this.elements;return g[0]=e,g[4]=t,g[8]=r,g[12]=a,g[1]=l,g[5]=c,g[9]=d,g[13]=f,g[2]=p,g[6]=_,g[10]=x,g[14]=S,g[3]=y,g[7]=b,g[11]=w,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/Hs.setFromMatrixColumn(e,0).length(),l=1/Hs.setFromMatrixColumn(e,1).length(),c=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,c=Math.cos(r),d=Math.sin(r),f=Math.cos(a),p=Math.sin(a),_=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const S=c*_,y=c*x,b=d*_,w=d*x;t[0]=f*_,t[4]=-f*x,t[8]=p,t[1]=y+b*p,t[5]=S-w*p,t[9]=-d*f,t[2]=w-S*p,t[6]=b+y*p,t[10]=c*f}else if(e.order==="YXZ"){const S=f*_,y=f*x,b=p*_,w=p*x;t[0]=S+w*d,t[4]=b*d-y,t[8]=c*p,t[1]=c*x,t[5]=c*_,t[9]=-d,t[2]=y*d-b,t[6]=w+S*d,t[10]=c*f}else if(e.order==="ZXY"){const S=f*_,y=f*x,b=p*_,w=p*x;t[0]=S-w*d,t[4]=-c*x,t[8]=b+y*d,t[1]=y+b*d,t[5]=c*_,t[9]=w-S*d,t[2]=-c*p,t[6]=d,t[10]=c*f}else if(e.order==="ZYX"){const S=c*_,y=c*x,b=d*_,w=d*x;t[0]=f*_,t[4]=b*p-y,t[8]=S*p+w,t[1]=f*x,t[5]=w*p+S,t[9]=y*p-b,t[2]=-p,t[6]=d*f,t[10]=c*f}else if(e.order==="YZX"){const S=c*f,y=c*p,b=d*f,w=d*p;t[0]=f*_,t[4]=w-S*x,t[8]=b*x+y,t[1]=x,t[5]=c*_,t[9]=-d*_,t[2]=-p*_,t[6]=y*x+b,t[10]=S-w*x}else if(e.order==="XZY"){const S=c*f,y=c*p,b=d*f,w=d*p;t[0]=f*_,t[4]=-x,t[8]=p*_,t[1]=S*x+w,t[5]=c*_,t[9]=y*x-b,t[2]=b*x-y,t[6]=d*_,t[10]=w*x+S}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fy,e,Oy)}lookAt(e,t,r){const a=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Cr.crossVectors(r,Wn),Cr.lengthSq()===0&&(Math.abs(r.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Cr.crossVectors(r,Wn)),Cr.normalize(),Al.crossVectors(Wn,Cr),a[0]=Cr.x,a[4]=Al.x,a[8]=Wn.x,a[1]=Cr.y,a[5]=Al.y,a[9]=Wn.y,a[2]=Cr.z,a[6]=Al.z,a[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,c=r[0],d=r[4],f=r[8],p=r[12],_=r[1],x=r[5],S=r[9],y=r[13],b=r[2],w=r[6],M=r[10],g=r[14],D=r[3],N=r[7],R=r[11],O=r[15],L=a[0],k=a[4],z=a[8],E=a[12],T=a[1],U=a[5],j=a[9],Z=a[13],le=a[2],pe=a[6],re=a[10],_e=a[14],H=a[3],q=a[7],de=a[11],B=a[15];return l[0]=c*L+d*T+f*le+p*H,l[4]=c*k+d*U+f*pe+p*q,l[8]=c*z+d*j+f*re+p*de,l[12]=c*E+d*Z+f*_e+p*B,l[1]=_*L+x*T+S*le+y*H,l[5]=_*k+x*U+S*pe+y*q,l[9]=_*z+x*j+S*re+y*de,l[13]=_*E+x*Z+S*_e+y*B,l[2]=b*L+w*T+M*le+g*H,l[6]=b*k+w*U+M*pe+g*q,l[10]=b*z+w*j+M*re+g*de,l[14]=b*E+w*Z+M*_e+g*B,l[3]=D*L+N*T+R*le+O*H,l[7]=D*k+N*U+R*pe+O*q,l[11]=D*z+N*j+R*re+O*de,l[15]=D*E+N*Z+R*_e+O*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],c=e[1],d=e[5],f=e[9],p=e[13],_=e[2],x=e[6],S=e[10],y=e[14],b=e[3],w=e[7],M=e[11],g=e[15];return b*(+l*f*x-a*p*x-l*d*S+r*p*S+a*d*y-r*f*y)+w*(+t*f*y-t*p*S+l*c*S-a*c*y+a*p*_-l*f*_)+M*(+t*p*x-t*d*y-l*c*x+r*c*y+l*d*_-r*p*_)+g*(-a*d*_-t*f*x+t*d*S+a*c*x-r*c*S+r*f*_)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],f=e[6],p=e[7],_=e[8],x=e[9],S=e[10],y=e[11],b=e[12],w=e[13],M=e[14],g=e[15],D=x*M*p-w*S*p+w*f*y-d*M*y-x*f*g+d*S*g,N=b*S*p-_*M*p-b*f*y+c*M*y+_*f*g-c*S*g,R=_*w*p-b*x*p+b*d*y-c*w*y-_*d*g+c*x*g,O=b*x*f-_*w*f-b*d*S+c*w*S+_*d*M-c*x*M,L=t*D+r*N+a*R+l*O;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/L;return e[0]=D*k,e[1]=(w*S*l-x*M*l-w*a*y+r*M*y+x*a*g-r*S*g)*k,e[2]=(d*M*l-w*f*l+w*a*p-r*M*p-d*a*g+r*f*g)*k,e[3]=(x*f*l-d*S*l-x*a*p+r*S*p+d*a*y-r*f*y)*k,e[4]=N*k,e[5]=(_*M*l-b*S*l+b*a*y-t*M*y-_*a*g+t*S*g)*k,e[6]=(b*f*l-c*M*l-b*a*p+t*M*p+c*a*g-t*f*g)*k,e[7]=(c*S*l-_*f*l+_*a*p-t*S*p-c*a*y+t*f*y)*k,e[8]=R*k,e[9]=(b*x*l-_*w*l-b*r*y+t*w*y+_*r*g-t*x*g)*k,e[10]=(c*w*l-b*d*l+b*r*p-t*w*p-c*r*g+t*d*g)*k,e[11]=(_*d*l-c*x*l-_*r*p+t*x*p+c*r*y-t*d*y)*k,e[12]=O*k,e[13]=(_*w*a-b*x*a+b*r*S-t*w*S-_*r*M+t*x*M)*k,e[14]=(b*d*a-c*w*a-b*r*f+t*w*f+c*r*M-t*d*M)*k,e[15]=(c*x*a-_*d*a+_*r*f-t*x*f-c*r*S+t*d*S)*k,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,c=e.x,d=e.y,f=e.z,p=l*c,_=l*d;return this.set(p*c+r,p*d-a*f,p*f+a*d,0,p*d+a*f,_*d+r,_*f-a*c,0,p*f-a*d,_*f+a*c,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,c){return this.set(1,r,l,0,e,1,c,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,c=t._y,d=t._z,f=t._w,p=l+l,_=c+c,x=d+d,S=l*p,y=l*_,b=l*x,w=c*_,M=c*x,g=d*x,D=f*p,N=f*_,R=f*x,O=r.x,L=r.y,k=r.z;return a[0]=(1-(w+g))*O,a[1]=(y+R)*O,a[2]=(b-N)*O,a[3]=0,a[4]=(y-R)*L,a[5]=(1-(S+g))*L,a[6]=(M+D)*L,a[7]=0,a[8]=(b+N)*k,a[9]=(M-D)*k,a[10]=(1-(S+w))*k,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=Hs.set(a[0],a[1],a[2]).length();const c=Hs.set(a[4],a[5],a[6]).length(),d=Hs.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],Si.copy(this);const p=1/l,_=1/c,x=1/d;return Si.elements[0]*=p,Si.elements[1]*=p,Si.elements[2]*=p,Si.elements[4]*=_,Si.elements[5]*=_,Si.elements[6]*=_,Si.elements[8]*=x,Si.elements[9]*=x,Si.elements[10]*=x,t.setFromRotationMatrix(Si),r.x=l,r.y=c,r.z=d,this}makePerspective(e,t,r,a,l,c,d=er){const f=this.elements,p=2*l/(t-e),_=2*l/(r-a),x=(t+e)/(t-e),S=(r+a)/(r-a);let y,b;if(d===er)y=-(c+l)/(c-l),b=-2*c*l/(c-l);else if(d===nc)y=-c/(c-l),b=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=p,f[4]=0,f[8]=x,f[12]=0,f[1]=0,f[5]=_,f[9]=S,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,a,l,c,d=er){const f=this.elements,p=1/(t-e),_=1/(r-a),x=1/(c-l),S=(t+e)*p,y=(r+a)*_;let b,w;if(d===er)b=(c+l)*x,w=-2*x;else if(d===nc)b=l*x,w=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=2*p,f[4]=0,f[8]=0,f[12]=-S,f[1]=0,f[5]=2*_,f[9]=0,f[13]=-y,f[2]=0,f[6]=0,f[10]=w,f[14]=-b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Hs=new J,Si=new zt,Fy=new J(0,0,0),Oy=new J(1,1,1),Cr=new J,Al=new J,Wn=new J,Hm=new zt,Gm=new kr;class Li{constructor(e=0,t=0,r=0,a=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],c=a[4],d=a[8],f=a[1],p=a[5],_=a[9],x=a[2],S=a[6],y=a[10];switch(t){case"XYZ":this._y=Math.asin(Sn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Sn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(Sn(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-x,y),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-Sn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(S,y),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(Sn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Sn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-_,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Hm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gm.setFromEuler(this),this.setFromQuaternion(Gm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class jh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zy=0;const Wm=new J,Gs=new kr,$i=new zt,Rl=new J,Ja=new J,By=new J,jy=new kr,Xm=new J(1,0,0),$m=new J(0,1,0),qm=new J(0,0,1),Ym={type:"added"},Vy={type:"removed"},Ws={type:"childadded",child:null},ld={type:"childremoved",child:null};class un extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new J,t=new Li,r=new kr,a=new J(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new zt},normalMatrix:{value:new _t}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Xm,e)}rotateY(e){return this.rotateOnAxis($m,e)}rotateZ(e){return this.rotateOnAxis(qm,e)}translateOnAxis(e,t){return Wm.copy(e).applyQuaternion(this.quaternion),this.position.add(Wm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xm,e)}translateY(e){return this.translateOnAxis($m,e)}translateZ(e){return this.translateOnAxis(qm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Rl.copy(e):Rl.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Ja,Rl,this.up):$i.lookAt(Rl,Ja,this.up),this.quaternion.setFromRotationMatrix($i),a&&($i.extractRotation(a.matrixWorld),Gs.setFromRotationMatrix($i),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ym),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vy),ld.child=e,this.dispatchEvent(ld),ld.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ym),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,By),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,jy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let p=0,_=f.length;p<_;p++){const x=f[p];l(e.shapes,x)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,p=this.material.length;f<p;f++)d.push(l(e.materials,this.material[f]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];a.animations.push(l(e.animations,f))}}if(t){const d=c(e.geometries),f=c(e.materials),p=c(e.textures),_=c(e.images),x=c(e.shapes),S=c(e.skeletons),y=c(e.animations),b=c(e.nodes);d.length>0&&(r.geometries=d),f.length>0&&(r.materials=f),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),x.length>0&&(r.shapes=x),S.length>0&&(r.skeletons=S),y.length>0&&(r.animations=y),b.length>0&&(r.nodes=b)}return r.object=a,r;function c(d){const f=[];for(const p in d){const _=d[p];delete _.metadata,f.push(_)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}un.DEFAULT_UP=new J(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new J,qi=new J,cd=new J,Yi=new J,Xs=new J,$s=new J,Km=new J,ud=new J,dd=new J,hd=new J,fd=new qt,pd=new qt,md=new qt;class wi{constructor(e=new J,t=new J,r=new J){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),Mi.subVectors(e,t),a.cross(Mi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){Mi.subVectors(a,t),qi.subVectors(r,t),cd.subVectors(e,t);const c=Mi.dot(Mi),d=Mi.dot(qi),f=Mi.dot(cd),p=qi.dot(qi),_=qi.dot(cd),x=c*p-d*d;if(x===0)return l.set(0,0,0),null;const S=1/x,y=(p*f-d*_)*S,b=(c*_-d*f)*S;return l.set(1-y-b,b,y)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,r,a,l,c,d,f){return this.getBarycoord(e,t,r,a,Yi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,Yi.x),f.addScaledVector(c,Yi.y),f.addScaledVector(d,Yi.z),f)}static getInterpolatedAttribute(e,t,r,a,l,c){return fd.setScalar(0),pd.setScalar(0),md.setScalar(0),fd.fromBufferAttribute(e,t),pd.fromBufferAttribute(e,r),md.fromBufferAttribute(e,a),c.setScalar(0),c.addScaledVector(fd,l.x),c.addScaledVector(pd,l.y),c.addScaledVector(md,l.z),c}static isFrontFacing(e,t,r,a){return Mi.subVectors(r,t),qi.subVectors(e,t),Mi.cross(qi).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),Mi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return wi.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let c,d;Xs.subVectors(a,r),$s.subVectors(l,r),ud.subVectors(e,r);const f=Xs.dot(ud),p=$s.dot(ud);if(f<=0&&p<=0)return t.copy(r);dd.subVectors(e,a);const _=Xs.dot(dd),x=$s.dot(dd);if(_>=0&&x<=_)return t.copy(a);const S=f*x-_*p;if(S<=0&&f>=0&&_<=0)return c=f/(f-_),t.copy(r).addScaledVector(Xs,c);hd.subVectors(e,l);const y=Xs.dot(hd),b=$s.dot(hd);if(b>=0&&y<=b)return t.copy(l);const w=y*p-f*b;if(w<=0&&p>=0&&b<=0)return d=p/(p-b),t.copy(r).addScaledVector($s,d);const M=_*b-y*x;if(M<=0&&x-_>=0&&y-b>=0)return Km.subVectors(l,a),d=(x-_)/(x-_+(y-b)),t.copy(a).addScaledVector(Km,d);const g=1/(M+w+S);return c=w*g,d=S*g,t.copy(r).addScaledVector(Xs,c).addScaledVector($s,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const T_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function gd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class xt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=At.workingColorSpace){return this.r=e,this.g=t,this.b=r,At.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=At.workingColorSpace){if(e=zh(e,1),t=Sn(t,0,1),r=Sn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=gd(c,l,e+1/3),this.g=gd(c,l,e),this.b=gd(c,l,e-1/3)}return At.toWorkingColorSpace(this,a),this}setStyle(e,t=$n){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=a[1],d=a[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$n){const r=T_[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return At.fromWorkingColorSpace(yn.copy(this),e),Math.round(Sn(yn.r*255,0,255))*65536+Math.round(Sn(yn.g*255,0,255))*256+Math.round(Sn(yn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(yn.copy(this),t);const r=yn.r,a=yn.g,l=yn.b,c=Math.max(r,a,l),d=Math.min(r,a,l);let f,p;const _=(d+c)/2;if(d===c)f=0,p=0;else{const x=c-d;switch(p=_<=.5?x/(c+d):x/(2-c-d),c){case r:f=(a-l)/x+(a<l?6:0);break;case a:f=(l-r)/x+2;break;case l:f=(r-a)/x+4;break}f/=6}return e.h=f,e.s=p,e.l=_,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=$n){At.fromWorkingColorSpace(yn.copy(this),e);const t=yn.r,r=yn.g,a=yn.b;return e!==$n?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(Nl);const r=oo(Ar.h,Nl.h,t),a=oo(Ar.s,Nl.s,t),l=oo(Ar.l,Nl.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new xt;xt.NAMES=T_;let Hy=0;class ga extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=ma(),this.name="",this.blending=ra,this.side=Ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bd,this.blendDst=jd,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ra&&(r.blending=this.blending),this.side!==Ir&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Bd&&(r.blendSrc=this.blendSrc),this.blendDst!==jd&&(r.blendDst=this.blendDst),this.blendEquation!==ss&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==la&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const c=[];for(const d in l){const f=l[d];delete f.metadata,c.push(f)}return c}if(t){const l=a(e.textures),c=a(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Vh extends ga{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=l_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new J,Pl=new gt;class Ht{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Lm,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Pl.fromBufferAttribute(this,t),Pl.applyMatrix3(e),this.setXY(t,Pl.x,Pl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Js(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Cn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),r=Cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),r=Cn(r,this.array),a=Cn(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),r=Cn(r,this.array),a=Cn(a,this.array),l=Cn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lm&&(e.usage=this.usage),e}}class C_ extends Ht{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class A_ extends Ht{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Yn extends Ht{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Gy=0;const si=new zt,_d=new un,qs=new J,Xn=new po,Qa=new po,cn=new J;class Bn extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w_(e)?A_:C_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new _t().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,r){return si.makeTranslation(e,t,r),this.applyMatrix4(si),this}scale(e,t,r){return si.makeScale(e,t,r),this.applyMatrix4(si),this}lookAt(e){return _d.lookAt(e),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Yn(r,3))}else{for(let r=0,a=t.count;r<a;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Xn.setFromBufferAttribute(l),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const r=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const d=t[l];Qa.setFromBufferAttribute(d),this.morphTargetsRelative?(cn.addVectors(Xn.min,Qa.min),Xn.expandByPoint(cn),cn.addVectors(Xn.max,Qa.max),Xn.expandByPoint(cn)):(Xn.expandByPoint(Qa.min),Xn.expandByPoint(Qa.max))}Xn.getCenter(r);let a=0;for(let l=0,c=e.count;l<c;l++)cn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(cn));if(t)for(let l=0,c=t.length;l<c;l++){const d=t[l],f=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)cn.fromBufferAttribute(d,p),f&&(qs.fromBufferAttribute(e,p),cn.add(qs)),a=Math.max(a,r.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*r.count),4));const c=this.getAttribute("tangent"),d=[],f=[];for(let z=0;z<r.count;z++)d[z]=new J,f[z]=new J;const p=new J,_=new J,x=new J,S=new gt,y=new gt,b=new gt,w=new J,M=new J;function g(z,E,T){p.fromBufferAttribute(r,z),_.fromBufferAttribute(r,E),x.fromBufferAttribute(r,T),S.fromBufferAttribute(l,z),y.fromBufferAttribute(l,E),b.fromBufferAttribute(l,T),_.sub(p),x.sub(p),y.sub(S),b.sub(S);const U=1/(y.x*b.y-b.x*y.y);isFinite(U)&&(w.copy(_).multiplyScalar(b.y).addScaledVector(x,-y.y).multiplyScalar(U),M.copy(x).multiplyScalar(y.x).addScaledVector(_,-b.x).multiplyScalar(U),d[z].add(w),d[E].add(w),d[T].add(w),f[z].add(M),f[E].add(M),f[T].add(M))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let z=0,E=D.length;z<E;++z){const T=D[z],U=T.start,j=T.count;for(let Z=U,le=U+j;Z<le;Z+=3)g(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}const N=new J,R=new J,O=new J,L=new J;function k(z){O.fromBufferAttribute(a,z),L.copy(O);const E=d[z];N.copy(E),N.sub(O.multiplyScalar(O.dot(E))).normalize(),R.crossVectors(L,E);const U=R.dot(f[z])<0?-1:1;c.setXYZW(z,N.x,N.y,N.z,U)}for(let z=0,E=D.length;z<E;++z){const T=D[z],U=T.start,j=T.count;for(let Z=U,le=U+j;Z<le;Z+=3)k(e.getX(Z+0)),k(e.getX(Z+1)),k(e.getX(Z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let S=0,y=r.count;S<y;S++)r.setXYZ(S,0,0,0);const a=new J,l=new J,c=new J,d=new J,f=new J,p=new J,_=new J,x=new J;if(e)for(let S=0,y=e.count;S<y;S+=3){const b=e.getX(S+0),w=e.getX(S+1),M=e.getX(S+2);a.fromBufferAttribute(t,b),l.fromBufferAttribute(t,w),c.fromBufferAttribute(t,M),_.subVectors(c,l),x.subVectors(a,l),_.cross(x),d.fromBufferAttribute(r,b),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,M),d.add(_),f.add(_),p.add(_),r.setXYZ(b,d.x,d.y,d.z),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(M,p.x,p.y,p.z)}else for(let S=0,y=t.count;S<y;S+=3)a.fromBufferAttribute(t,S+0),l.fromBufferAttribute(t,S+1),c.fromBufferAttribute(t,S+2),_.subVectors(c,l),x.subVectors(a,l),_.cross(x),r.setXYZ(S+0,_.x,_.y,_.z),r.setXYZ(S+1,_.x,_.y,_.z),r.setXYZ(S+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(d,f){const p=d.array,_=d.itemSize,x=d.normalized,S=new p.constructor(f.length*_);let y=0,b=0;for(let w=0,M=f.length;w<M;w++){d.isInterleavedBufferAttribute?y=f[w]*d.data.stride+d.offset:y=f[w]*_;for(let g=0;g<_;g++)S[b++]=p[y++]}return new Ht(S,_,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bn,r=this.index.array,a=this.attributes;for(const d in a){const f=a[d],p=e(f,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const f=[],p=l[d];for(let _=0,x=p.length;_<x;_++){const S=p[_],y=e(S,r);f.push(y)}t.morphAttributes[d]=f}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,f=c.length;d<f;d++){const p=c[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const p=r[f];e.data.attributes[f]=p.toJSON(e.data)}const a={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],_=[];for(let x=0,S=p.length;x<S;x++){const y=p[x];_.push(y.toJSON(e.data))}_.length>0&&(a[f]=_,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const p in a){const _=a[p];this.setAttribute(p,_.clone(t))}const l=e.morphAttributes;for(const p in l){const _=[],x=l[p];for(let S=0,y=x.length;S<y;S++)_.push(x[S].clone(t));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let p=0,_=c.length;p<_;p++){const x=c[p];this.addGroup(x.start,x.count,x.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zm=new zt,Qr=new fc,Dl=new hc,Jm=new J,Ll=new J,Il=new J,kl=new J,xd=new J,Ul=new J,Qm=new J,Fl=new J;class ci extends un{constructor(e=new Bn,t=new Vh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){Ul.set(0,0,0);for(let f=0,p=l.length;f<p;f++){const _=d[f],x=l[f];_!==0&&(xd.fromBufferAttribute(x,e),c?Ul.addScaledVector(xd,_):Ul.addScaledVector(xd.sub(t),_))}t.add(Ul)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Dl.copy(r.boundingSphere),Dl.applyMatrix4(l),Qr.copy(e.ray).recast(e.near),!(Dl.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(Dl,Jm)===null||Qr.origin.distanceToSquared(Jm)>(e.far-e.near)**2))&&(Zm.copy(l).invert(),Qr.copy(e.ray).applyMatrix4(Zm),!(r.boundingBox!==null&&Qr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,r){let a;const l=this.geometry,c=this.material,d=l.index,f=l.attributes.position,p=l.attributes.uv,_=l.attributes.uv1,x=l.attributes.normal,S=l.groups,y=l.drawRange;if(d!==null)if(Array.isArray(c))for(let b=0,w=S.length;b<w;b++){const M=S[b],g=c[M.materialIndex],D=Math.max(M.start,y.start),N=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let R=D,O=N;R<O;R+=3){const L=d.getX(R),k=d.getX(R+1),z=d.getX(R+2);a=Ol(this,g,e,r,p,_,x,L,k,z),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{const b=Math.max(0,y.start),w=Math.min(d.count,y.start+y.count);for(let M=b,g=w;M<g;M+=3){const D=d.getX(M),N=d.getX(M+1),R=d.getX(M+2);a=Ol(this,c,e,r,p,_,x,D,N,R),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}else if(f!==void 0)if(Array.isArray(c))for(let b=0,w=S.length;b<w;b++){const M=S[b],g=c[M.materialIndex],D=Math.max(M.start,y.start),N=Math.min(f.count,Math.min(M.start+M.count,y.start+y.count));for(let R=D,O=N;R<O;R+=3){const L=R,k=R+1,z=R+2;a=Ol(this,g,e,r,p,_,x,L,k,z),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{const b=Math.max(0,y.start),w=Math.min(f.count,y.start+y.count);for(let M=b,g=w;M<g;M+=3){const D=M,N=M+1,R=M+2;a=Ol(this,c,e,r,p,_,x,D,N,R),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}}}function Wy(s,e,t,r,a,l,c,d){let f;if(e.side===zn?f=r.intersectTriangle(c,l,a,!0,d):f=r.intersectTriangle(a,l,c,e.side===Ir,d),f===null)return null;Fl.copy(d),Fl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Fl);return p<t.near||p>t.far?null:{distance:p,point:Fl.clone(),object:s}}function Ol(s,e,t,r,a,l,c,d,f,p){s.getVertexPosition(d,Ll),s.getVertexPosition(f,Il),s.getVertexPosition(p,kl);const _=Wy(s,e,t,r,Ll,Il,kl,Qm);if(_){const x=new J;wi.getBarycoord(Qm,Ll,Il,kl,x),a&&(_.uv=wi.getInterpolatedAttribute(a,d,f,p,x,new gt)),l&&(_.uv1=wi.getInterpolatedAttribute(l,d,f,p,x,new gt)),c&&(_.normal=wi.getInterpolatedAttribute(c,d,f,p,x,new J),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const S={a:d,b:f,c:p,normal:new J,materialIndex:0};wi.getNormal(Ll,Il,kl,S.normal),_.face=S,_.barycoord=x}return _}class mo extends Bn{constructor(e=1,t=1,r=1,a=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:c};const d=this;a=Math.floor(a),l=Math.floor(l),c=Math.floor(c);const f=[],p=[],_=[],x=[];let S=0,y=0;b("z","y","x",-1,-1,r,t,e,c,l,0),b("z","y","x",1,-1,r,t,-e,c,l,1),b("x","z","y",1,1,e,r,t,a,c,2),b("x","z","y",1,-1,e,r,-t,a,c,3),b("x","y","z",1,-1,e,t,r,a,l,4),b("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(f),this.setAttribute("position",new Yn(p,3)),this.setAttribute("normal",new Yn(_,3)),this.setAttribute("uv",new Yn(x,2));function b(w,M,g,D,N,R,O,L,k,z,E){const T=R/k,U=O/z,j=R/2,Z=O/2,le=L/2,pe=k+1,re=z+1;let _e=0,H=0;const q=new J;for(let de=0;de<re;de++){const B=de*U-Z;for(let Q=0;Q<pe;Q++){const ee=Q*T-j;q[w]=ee*D,q[M]=B*N,q[g]=le,p.push(q.x,q.y,q.z),q[w]=0,q[M]=0,q[g]=L>0?1:-1,_.push(q.x,q.y,q.z),x.push(Q/k),x.push(1-de/z),_e+=1}}for(let de=0;de<z;de++)for(let B=0;B<k;B++){const Q=S+B+pe*de,ee=S+B+pe*(de+1),X=S+(B+1)+pe*(de+1),se=S+(B+1)+pe*de;f.push(Q,ee,se),f.push(ee,X,se),H+=6}d.addGroup(y,H,E),y+=H,S+=_e}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fa(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function An(s){const e={};for(let t=0;t<s.length;t++){const r=fa(s[t]);for(const a in r)e[a]=r[a]}return e}function Xy(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function R_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const $y={clone:fa,merge:An};var qy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ur extends ga{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qy,this.fragmentShader=Yy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fa(e.uniforms),this.uniformsGroups=Xy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const c=this.uniforms[a].value;c&&c.isTexture?t.uniforms[a]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[a]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[a]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[a]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[a]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[a]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[a]={type:"m4",value:c.toArray()}:t.uniforms[a]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class N_ extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=er}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Rr=new J,eg=new gt,tg=new gt;class ai extends N_{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,eg,tg),t.subVectors(tg,eg)}setViewOffset(e,t,r,a,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ao*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const c=this.view;if(this.view!==null&&this.view.enabled){const f=c.fullWidth,p=c.fullHeight;l+=c.offsetX*a/f,t-=c.offsetY*r/p,a*=c.width/f,r*=c.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ys=-90,Ks=1;class Ky extends un{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new ai(Ys,Ks,e,t);a.layers=this.layers,this.add(a);const l=new ai(Ys,Ks,e,t);l.layers=this.layers,this.add(l);const c=new ai(Ys,Ks,e,t);c.layers=this.layers,this.add(c);const d=new ai(Ys,Ks,e,t);d.layers=this.layers,this.add(d);const f=new ai(Ys,Ks,e,t);f.layers=this.layers,this.add(f);const p=new ai(Ys,Ks,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,c,d,f]=t;for(const p of t)this.remove(p);if(e===er)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===nc)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,d,f,p,_]=this.children,x=e.getRenderTarget(),S=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,c),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,f),e.setRenderTarget(r,4,a),e.render(t,p),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,a),e.render(t,_),e.setRenderTarget(x,S,y),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class P_ extends Rn{constructor(e,t,r,a,l,c,d,f,p,_){e=e!==void 0?e:[],t=t!==void 0?t:ca,super(e,t,r,a,l,c,d,f,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zy extends hs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new P_(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new mo(5,5,5),l=new Ur({name:"CubemapFromEquirect",uniforms:fa(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:zn,blending:Dr});l.uniforms.tEquirect.value=t;const c=new ci(a,l),d=t.minFilter;return t.minFilter===Pr&&(t.minFilter=bi),new Ky(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,a);e.setRenderTarget(l)}}const vd=new J,Jy=new J,Qy=new _t;class Zi{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=vd.subVectors(r,t).cross(Jy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(vd),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Qy.getNormalMatrix(e),a=this.coplanarPoint(vd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new hc,zl=new J;class Hh{constructor(e=new Zi,t=new Zi,r=new Zi,a=new Zi,l=new Zi,c=new Zi){this.planes=[e,t,r,a,l,c]}set(e,t,r,a,l,c){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=er){const r=this.planes,a=e.elements,l=a[0],c=a[1],d=a[2],f=a[3],p=a[4],_=a[5],x=a[6],S=a[7],y=a[8],b=a[9],w=a[10],M=a[11],g=a[12],D=a[13],N=a[14],R=a[15];if(r[0].setComponents(f-l,S-p,M-y,R-g).normalize(),r[1].setComponents(f+l,S+p,M+y,R+g).normalize(),r[2].setComponents(f+c,S+_,M+b,R+D).normalize(),r[3].setComponents(f-c,S-_,M-b,R-D).normalize(),r[4].setComponents(f-d,S-x,M-w,R-N).normalize(),t===er)r[5].setComponents(f+d,S+x,M+w,R+N).normalize();else if(t===nc)r[5].setComponents(d,x,w,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(zl.x=a.normal.x>0?e.max.x:e.min.x,zl.y=a.normal.y>0?e.max.y:e.min.y,zl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function D_(){let s=null,e=!1,t=null,r=null;function a(l,c){t(l,c),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function e1(s){const e=new WeakMap;function t(d,f){const p=d.array,_=d.usage,x=p.byteLength,S=s.createBuffer();s.bindBuffer(f,S),s.bufferData(f,p,_),d.onUploadCallback();let y;if(p instanceof Float32Array)y=s.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=s.SHORT;else if(p instanceof Uint32Array)y=s.UNSIGNED_INT;else if(p instanceof Int32Array)y=s.INT;else if(p instanceof Int8Array)y=s.BYTE;else if(p instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:x}}function r(d,f,p){const _=f.array,x=f.updateRanges;if(s.bindBuffer(p,d),x.length===0)s.bufferSubData(p,0,_);else{x.sort((y,b)=>y.start-b.start);let S=0;for(let y=1;y<x.length;y++){const b=x[S],w=x[y];w.start<=b.start+b.count+1?b.count=Math.max(b.count,w.start+w.count-b.start):(++S,x[S]=w)}x.length=S+1;for(let y=0,b=x.length;y<b;y++){const w=x[y];s.bufferSubData(p,w.start*_.BYTES_PER_ELEMENT,_,w.start,w.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=e.get(d);f&&(s.deleteBuffer(f.buffer),e.delete(d))}function c(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,f));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,f),p.version=d.version}}return{get:a,remove:l,update:c}}class pc extends Bn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,c=t/2,d=Math.floor(r),f=Math.floor(a),p=d+1,_=f+1,x=e/d,S=t/f,y=[],b=[],w=[],M=[];for(let g=0;g<_;g++){const D=g*S-c;for(let N=0;N<p;N++){const R=N*x-l;b.push(R,-D,0),w.push(0,0,1),M.push(N/d),M.push(1-g/f)}}for(let g=0;g<f;g++)for(let D=0;D<d;D++){const N=D+p*g,R=D+p*(g+1),O=D+1+p*(g+1),L=D+1+p*g;y.push(N,R,L),y.push(R,O,L)}this.setIndex(y),this.setAttribute("position",new Yn(b,3)),this.setAttribute("normal",new Yn(w,3)),this.setAttribute("uv",new Yn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pc(e.width,e.height,e.widthSegments,e.heightSegments)}}var t1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n1=`#ifdef USE_ALPHAHASH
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
#endif`,i1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o1=`#ifdef USE_AOMAP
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
#endif`,l1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,u1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p1=`#ifdef USE_IRIDESCENCE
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
#endif`,m1=`#ifdef USE_BUMPMAP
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,w1=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,b1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T1=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P1="gl_FragColor = linearToOutputTexel( gl_FragColor );",D1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,O1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V1=`#ifdef USE_GRADIENTMAP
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
}`,H1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,$1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Q1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,eS=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,nS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uS=`#if defined( USE_POINTS_UV )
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
#endif`,dS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gS=`#ifdef USE_MORPHTARGETS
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
#endif`,_S=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ES=`#ifdef USE_NORMALMAP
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
#endif`,wS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,AS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,NS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,DS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,US=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,FS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,zS=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,BS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jS=`#ifdef USE_SKINNING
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
#endif`,VS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HS=`#ifdef USE_SKINNING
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
#endif`,GS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,WS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,XS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$S=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qS=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,YS=`#ifdef USE_TRANSMISSION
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
#endif`,KS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tM=`uniform sampler2D t2D;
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
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`#include <common>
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
}`,oM=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lM=`#define DISTANCE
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
}`,cM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,uM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hM=`uniform float scale;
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
}`,fM=`uniform vec3 diffuse;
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
}`,pM=`#include <common>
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
}`,mM=`uniform vec3 diffuse;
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
}`,gM=`#define LAMBERT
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
}`,_M=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,xM=`#define MATCAP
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
}`,vM=`#define MATCAP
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
}`,yM=`#define NORMAL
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
}`,SM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,MM=`#define PHONG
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
}`,EM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,wM=`#define STANDARD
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
}`,bM=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,TM=`#define TOON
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
}`,CM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,AM=`uniform float size;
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
}`,RM=`uniform vec3 diffuse;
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
}`,NM=`#include <common>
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
}`,PM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,DM=`uniform float rotation;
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
}`,LM=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:t1,alphahash_pars_fragment:n1,alphamap_fragment:i1,alphamap_pars_fragment:r1,alphatest_fragment:s1,alphatest_pars_fragment:a1,aomap_fragment:o1,aomap_pars_fragment:l1,batching_pars_vertex:c1,batching_vertex:u1,begin_vertex:d1,beginnormal_vertex:h1,bsdfs:f1,iridescence_fragment:p1,bumpmap_pars_fragment:m1,clipping_planes_fragment:g1,clipping_planes_pars_fragment:_1,clipping_planes_pars_vertex:x1,clipping_planes_vertex:v1,color_fragment:y1,color_pars_fragment:S1,color_pars_vertex:M1,color_vertex:E1,common:w1,cube_uv_reflection_fragment:b1,defaultnormal_vertex:T1,displacementmap_pars_vertex:C1,displacementmap_vertex:A1,emissivemap_fragment:R1,emissivemap_pars_fragment:N1,colorspace_fragment:P1,colorspace_pars_fragment:D1,envmap_fragment:L1,envmap_common_pars_fragment:I1,envmap_pars_fragment:k1,envmap_pars_vertex:U1,envmap_physical_pars_fragment:$1,envmap_vertex:F1,fog_vertex:O1,fog_pars_vertex:z1,fog_fragment:B1,fog_pars_fragment:j1,gradientmap_pars_fragment:V1,lightmap_pars_fragment:H1,lights_lambert_fragment:G1,lights_lambert_pars_fragment:W1,lights_pars_begin:X1,lights_toon_fragment:q1,lights_toon_pars_fragment:Y1,lights_phong_fragment:K1,lights_phong_pars_fragment:Z1,lights_physical_fragment:J1,lights_physical_pars_fragment:Q1,lights_fragment_begin:eS,lights_fragment_maps:tS,lights_fragment_end:nS,logdepthbuf_fragment:iS,logdepthbuf_pars_fragment:rS,logdepthbuf_pars_vertex:sS,logdepthbuf_vertex:aS,map_fragment:oS,map_pars_fragment:lS,map_particle_fragment:cS,map_particle_pars_fragment:uS,metalnessmap_fragment:dS,metalnessmap_pars_fragment:hS,morphinstance_vertex:fS,morphcolor_vertex:pS,morphnormal_vertex:mS,morphtarget_pars_vertex:gS,morphtarget_vertex:_S,normal_fragment_begin:xS,normal_fragment_maps:vS,normal_pars_fragment:yS,normal_pars_vertex:SS,normal_vertex:MS,normalmap_pars_fragment:ES,clearcoat_normal_fragment_begin:wS,clearcoat_normal_fragment_maps:bS,clearcoat_pars_fragment:TS,iridescence_pars_fragment:CS,opaque_fragment:AS,packing:RS,premultiplied_alpha_fragment:NS,project_vertex:PS,dithering_fragment:DS,dithering_pars_fragment:LS,roughnessmap_fragment:IS,roughnessmap_pars_fragment:kS,shadowmap_pars_fragment:US,shadowmap_pars_vertex:FS,shadowmap_vertex:OS,shadowmask_pars_fragment:zS,skinbase_vertex:BS,skinning_pars_vertex:jS,skinning_vertex:VS,skinnormal_vertex:HS,specularmap_fragment:GS,specularmap_pars_fragment:WS,tonemapping_fragment:XS,tonemapping_pars_fragment:$S,transmission_fragment:qS,transmission_pars_fragment:YS,uv_pars_fragment:KS,uv_pars_vertex:ZS,uv_vertex:JS,worldpos_vertex:QS,background_vert:eM,background_frag:tM,backgroundCube_vert:nM,backgroundCube_frag:iM,cube_vert:rM,cube_frag:sM,depth_vert:aM,depth_frag:oM,distanceRGBA_vert:lM,distanceRGBA_frag:cM,equirect_vert:uM,equirect_frag:dM,linedashed_vert:hM,linedashed_frag:fM,meshbasic_vert:pM,meshbasic_frag:mM,meshlambert_vert:gM,meshlambert_frag:_M,meshmatcap_vert:xM,meshmatcap_frag:vM,meshnormal_vert:yM,meshnormal_frag:SM,meshphong_vert:MM,meshphong_frag:EM,meshphysical_vert:wM,meshphysical_frag:bM,meshtoon_vert:TM,meshtoon_frag:CM,points_vert:AM,points_frag:RM,shadow_vert:NM,shadow_frag:PM,sprite_vert:DM,sprite_frag:LM},Oe={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Di={basic:{uniforms:An([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:An([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new xt(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:An([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:An([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:An([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new xt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:An([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:An([Oe.points,Oe.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:An([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:An([Oe.common,Oe.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:An([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:An([Oe.sprite,Oe.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:An([Oe.common,Oe.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:An([Oe.lights,Oe.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Di.physical={uniforms:An([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};const Bl={r:0,b:0,g:0},ts=new Li,IM=new zt;function kM(s,e,t,r,a,l,c){const d=new xt(0);let f=l===!0?0:1,p,_,x=null,S=0,y=null;function b(D){let N=D.isScene===!0?D.background:null;return N&&N.isTexture&&(N=(D.backgroundBlurriness>0?t:e).get(N)),N}function w(D){let N=!1;const R=b(D);R===null?g(d,f):R&&R.isColor&&(g(R,1),N=!0);const O=s.xr.getEnvironmentBlendMode();O==="additive"?r.buffers.color.setClear(0,0,0,1,c):O==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(s.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(D,N){const R=b(N);R&&(R.isCubeTexture||R.mapping===uc)?(_===void 0&&(_=new ci(new mo(1,1,1),new Ur({name:"BackgroundCubeMaterial",uniforms:fa(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(O,L,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(_)),ts.copy(N.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),_.material.uniforms.envMap.value=R,_.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(IM.makeRotationFromEuler(ts)),_.material.toneMapped=At.getTransfer(R.colorSpace)!==kt,(x!==R||S!==R.version||y!==s.toneMapping)&&(_.material.needsUpdate=!0,x=R,S=R.version,y=s.toneMapping),_.layers.enableAll(),D.unshift(_,_.geometry,_.material,0,0,null)):R&&R.isTexture&&(p===void 0&&(p=new ci(new pc(2,2),new Ur({name:"BackgroundMaterial",uniforms:fa(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=R,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=At.getTransfer(R.colorSpace)!==kt,R.matrixAutoUpdate===!0&&R.updateMatrix(),p.material.uniforms.uvTransform.value.copy(R.matrix),(x!==R||S!==R.version||y!==s.toneMapping)&&(p.material.needsUpdate=!0,x=R,S=R.version,y=s.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function g(D,N){D.getRGB(Bl,R_(s)),r.buffers.color.setClear(Bl.r,Bl.g,Bl.b,N,c)}return{getClearColor:function(){return d},setClearColor:function(D,N=1){d.set(D),f=N,g(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(D){f=D,g(d,f)},render:w,addToRenderList:M}}function UM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=S(null);let l=a,c=!1;function d(T,U,j,Z,le){let pe=!1;const re=x(Z,j,U);l!==re&&(l=re,p(l.object)),pe=y(T,Z,j,le),pe&&b(T,Z,j,le),le!==null&&e.update(le,s.ELEMENT_ARRAY_BUFFER),(pe||c)&&(c=!1,R(T,U,j,Z),le!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function f(){return s.createVertexArray()}function p(T){return s.bindVertexArray(T)}function _(T){return s.deleteVertexArray(T)}function x(T,U,j){const Z=j.wireframe===!0;let le=r[T.id];le===void 0&&(le={},r[T.id]=le);let pe=le[U.id];pe===void 0&&(pe={},le[U.id]=pe);let re=pe[Z];return re===void 0&&(re=S(f()),pe[Z]=re),re}function S(T){const U=[],j=[],Z=[];for(let le=0;le<t;le++)U[le]=0,j[le]=0,Z[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:j,attributeDivisors:Z,object:T,attributes:{},index:null}}function y(T,U,j,Z){const le=l.attributes,pe=U.attributes;let re=0;const _e=j.getAttributes();for(const H in _e)if(_e[H].location>=0){const de=le[H];let B=pe[H];if(B===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(B=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(B=T.instanceColor)),de===void 0||de.attribute!==B||B&&de.data!==B.data)return!0;re++}return l.attributesNum!==re||l.index!==Z}function b(T,U,j,Z){const le={},pe=U.attributes;let re=0;const _e=j.getAttributes();for(const H in _e)if(_e[H].location>=0){let de=pe[H];de===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(de=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(de=T.instanceColor));const B={};B.attribute=de,de&&de.data&&(B.data=de.data),le[H]=B,re++}l.attributes=le,l.attributesNum=re,l.index=Z}function w(){const T=l.newAttributes;for(let U=0,j=T.length;U<j;U++)T[U]=0}function M(T){g(T,0)}function g(T,U){const j=l.newAttributes,Z=l.enabledAttributes,le=l.attributeDivisors;j[T]=1,Z[T]===0&&(s.enableVertexAttribArray(T),Z[T]=1),le[T]!==U&&(s.vertexAttribDivisor(T,U),le[T]=U)}function D(){const T=l.newAttributes,U=l.enabledAttributes;for(let j=0,Z=U.length;j<Z;j++)U[j]!==T[j]&&(s.disableVertexAttribArray(j),U[j]=0)}function N(T,U,j,Z,le,pe,re){re===!0?s.vertexAttribIPointer(T,U,j,le,pe):s.vertexAttribPointer(T,U,j,Z,le,pe)}function R(T,U,j,Z){w();const le=Z.attributes,pe=j.getAttributes(),re=U.defaultAttributeValues;for(const _e in pe){const H=pe[_e];if(H.location>=0){let q=le[_e];if(q===void 0&&(_e==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),_e==="instanceColor"&&T.instanceColor&&(q=T.instanceColor)),q!==void 0){const de=q.normalized,B=q.itemSize,Q=e.get(q);if(Q===void 0)continue;const ee=Q.buffer,X=Q.type,se=Q.bytesPerElement,ae=X===s.INT||X===s.UNSIGNED_INT||q.gpuType===Lh;if(q.isInterleavedBufferAttribute){const he=q.data,Se=he.stride,Pe=q.offset;if(he.isInstancedInterleavedBuffer){for(let Ge=0;Ge<H.locationSize;Ge++)g(H.location+Ge,he.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ge=0;Ge<H.locationSize;Ge++)M(H.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let Ge=0;Ge<H.locationSize;Ge++)N(H.location+Ge,B/H.locationSize,X,de,Se*se,(Pe+B/H.locationSize*Ge)*se,ae)}else{if(q.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)g(H.location+he,q.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let he=0;he<H.locationSize;he++)M(H.location+he);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let he=0;he<H.locationSize;he++)N(H.location+he,B/H.locationSize,X,de,B*se,B/H.locationSize*he*se,ae)}}else if(re!==void 0){const de=re[_e];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(H.location,de);break;case 3:s.vertexAttrib3fv(H.location,de);break;case 4:s.vertexAttrib4fv(H.location,de);break;default:s.vertexAttrib1fv(H.location,de)}}}}D()}function O(){z();for(const T in r){const U=r[T];for(const j in U){const Z=U[j];for(const le in Z)_(Z[le].object),delete Z[le];delete U[j]}delete r[T]}}function L(T){if(r[T.id]===void 0)return;const U=r[T.id];for(const j in U){const Z=U[j];for(const le in Z)_(Z[le].object),delete Z[le];delete U[j]}delete r[T.id]}function k(T){for(const U in r){const j=r[U];if(j[T.id]===void 0)continue;const Z=j[T.id];for(const le in Z)_(Z[le].object),delete Z[le];delete j[T.id]}}function z(){E(),c=!0,l!==a&&(l=a,p(l.object))}function E(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:z,resetDefaultState:E,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfProgram:k,initAttributes:w,enableAttribute:M,disableUnusedAttributes:D}}function FM(s,e,t){let r;function a(p){r=p}function l(p,_){s.drawArrays(r,p,_),t.update(_,r,1)}function c(p,_,x){x!==0&&(s.drawArraysInstanced(r,p,_,x),t.update(_,r,x))}function d(p,_,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,_,0,x);let y=0;for(let b=0;b<x;b++)y+=_[b];t.update(y,r,1)}function f(p,_,x,S){if(x===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let b=0;b<p.length;b++)c(p[b],_[b],S[b]);else{y.multiDrawArraysInstancedWEBGL(r,p,0,_,0,S,0,x);let b=0;for(let w=0;w<x;w++)b+=_[w]*S[w];t.update(b,r,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function OM(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(k){return!(k!==li&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(k){const z=k===fo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==nr&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==Qi&&!z)}function f(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const _=f(p);_!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const x=t.logarithmicDepthBuffer===!0,S=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),D=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),R=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=b>0,L=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:c,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:x,reverseDepthBuffer:S,maxTextures:y,maxVertexTextures:b,maxTextureSize:w,maxCubemapSize:M,maxAttributes:g,maxVertexUniforms:D,maxVaryings:N,maxFragmentUniforms:R,vertexTextures:O,maxSamples:L}}function zM(s){const e=this;let t=null,r=0,a=!1,l=!1;const c=new Zi,d=new _t,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(x,S){const y=x.length!==0||S||r!==0||a;return a=S,r=x.length,y},this.beginShadows=function(){l=!0,_(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,S){t=_(x,S,0)},this.setState=function(x,S,y){const b=x.clippingPlanes,w=x.clipIntersection,M=x.clipShadows,g=s.get(x);if(!a||b===null||b.length===0||l&&!M)l?_(null):p();else{const D=l?0:r,N=D*4;let R=g.clippingState||null;f.value=R,R=_(b,S,N,y);for(let O=0;O!==N;++O)R[O]=t[O];g.clippingState=R,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=D}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(x,S,y,b){const w=x!==null?x.length:0;let M=null;if(w!==0){if(M=f.value,b!==!0||M===null){const g=y+w*4,D=S.matrixWorldInverse;d.getNormalMatrix(D),(M===null||M.length<g)&&(M=new Float32Array(g));for(let N=0,R=y;N!==w;++N,R+=4)c.copy(x[N]).applyMatrix4(D,d),c.normal.toArray(M,R),M[R+3]=c.constant}f.value=M,f.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,M}}function BM(s){let e=new WeakMap;function t(c,d){return d===Yd?c.mapping=ca:d===Kd&&(c.mapping=ua),c}function r(c){if(c&&c.isTexture){const d=c.mapping;if(d===Yd||d===Kd)if(e.has(c)){const f=e.get(c).texture;return t(f,c.mapping)}else{const f=c.image;if(f&&f.height>0){const p=new Zy(f.height);return p.fromEquirectangularTexture(s,c),e.set(c,p),c.addEventListener("dispose",a),t(p.texture,c.mapping)}else return null}}return c}function a(c){const d=c.target;d.removeEventListener("dispose",a);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class L_ extends N_{constructor(e=-1,t=1,r=1,a=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,c=r+e,d=a+t,f=a-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,d-=_*this.view.offsetY,f=d-_*this.view.height}this.projectionMatrix.makeOrthographic(l,c,d,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ta=4,ng=[.125,.215,.35,.446,.526,.582],as=20,yd=new L_,ig=new xt;let Sd=null,Md=0,Ed=0,wd=!1;const rs=(1+Math.sqrt(5))/2,Zs=1/rs,rg=[new J(-rs,Zs,0),new J(rs,Zs,0),new J(-Zs,0,rs),new J(Zs,0,rs),new J(0,rs,-Zs),new J(0,rs,Zs),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class sg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){Sd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Ed=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=og(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sd,Md,Ed),this._renderer.xr.enabled=wd,e.scissorTest=!1,jl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ca||e.mapping===ua?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Ed=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:fo,format:li,colorSpace:pa,depthBuffer:!1},a=ag(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ag(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jM(l)),this._blurMaterial=VM(l,e,t)}return a}_compileMaterial(e){const t=new ci(this._lodPlanes[0],e);this._renderer.compile(t,yd)}_sceneToCubeUV(e,t,r,a){const d=new ai(90,1,t,r),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],_=this._renderer,x=_.autoClear,S=_.toneMapping;_.getClearColor(ig),_.toneMapping=Lr,_.autoClear=!1;const y=new Vh({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),b=new ci(new mo,y);let w=!1;const M=e.background;M?M.isColor&&(y.color.copy(M),e.background=null,w=!0):(y.color.copy(ig),w=!0);for(let g=0;g<6;g++){const D=g%3;D===0?(d.up.set(0,f[g],0),d.lookAt(p[g],0,0)):D===1?(d.up.set(0,0,f[g]),d.lookAt(0,p[g],0)):(d.up.set(0,f[g],0),d.lookAt(0,0,p[g]));const N=this._cubeSize;jl(a,D*N,g>2?N:0,N,N),_.setRenderTarget(a),w&&_.render(b,d),_.render(e,d)}b.geometry.dispose(),b.material.dispose(),_.toneMapping=S,_.autoClear=x,e.background=M}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===ca||e.mapping===ua;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=lg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=og());const l=a?this._cubemapMaterial:this._equirectMaterial,c=new ci(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const f=this._cubeSize;jl(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(c,yd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=rg[(a-l-1)%rg.length];this._blur(e,l-1,l,c,d)}t.autoClear=r}_blur(e,t,r,a,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,a,"latitudinal",l),this._halfBlur(c,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,c,d){const f=this._renderer,p=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,x=new ci(this._lodPlanes[a],p),S=p.uniforms,y=this._sizeLods[r]-1,b=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*as-1),w=l/b,M=isFinite(l)?1+Math.floor(_*w):as;M>as&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${as}`);const g=[];let D=0;for(let k=0;k<as;++k){const z=k/w,E=Math.exp(-z*z/2);g.push(E),k===0?D+=E:k<M&&(D+=2*E)}for(let k=0;k<g.length;k++)g[k]=g[k]/D;S.envMap.value=e.texture,S.samples.value=M,S.weights.value=g,S.latitudinal.value=c==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:N}=this;S.dTheta.value=b,S.mipInt.value=N-r;const R=this._sizeLods[a],O=3*R*(a>N-ta?a-N+ta:0),L=4*(this._cubeSize-R);jl(t,O,L,3*R,2*R),f.setRenderTarget(t),f.render(x,yd)}}function jM(s){const e=[],t=[],r=[];let a=s;const l=s-ta+1+ng.length;for(let c=0;c<l;c++){const d=Math.pow(2,a);t.push(d);let f=1/d;c>s-ta?f=ng[c-s+ta-1]:c===0&&(f=0),r.push(f);const p=1/(d-2),_=-p,x=1+p,S=[_,_,x,_,x,x,_,_,x,x,_,x],y=6,b=6,w=3,M=2,g=1,D=new Float32Array(w*b*y),N=new Float32Array(M*b*y),R=new Float32Array(g*b*y);for(let L=0;L<y;L++){const k=L%3*2/3-1,z=L>2?0:-1,E=[k,z,0,k+2/3,z,0,k+2/3,z+1,0,k,z,0,k+2/3,z+1,0,k,z+1,0];D.set(E,w*b*L),N.set(S,M*b*L);const T=[L,L,L,L,L,L];R.set(T,g*b*L)}const O=new Bn;O.setAttribute("position",new Ht(D,w)),O.setAttribute("uv",new Ht(N,M)),O.setAttribute("faceIndex",new Ht(R,g)),e.push(O),a>ta&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function ag(s,e,t){const r=new hs(s,e,t);return r.texture.mapping=uc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function jl(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function VM(s,e,t){const r=new Float32Array(as),a=new J(0,1,0);return new Ur({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function og(){return new Ur({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function lg(){return new Ur({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function HM(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const f=d.mapping,p=f===Yd||f===Kd,_=f===ca||f===ua;if(p||_){let x=e.get(d);const S=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return t===null&&(t=new sg(s)),x=p?t.fromEquirectangular(d,x):t.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{const y=d.image;return p&&y&&y.height>0||_&&y&&a(y)?(t===null&&(t=new sg(s)),x=p?t.fromEquirectangular(d):t.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",l),x.texture):null}}}return d}function a(d){let f=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:c}}function GM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&io("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function WM(s,e,t,r){const a={},l=new WeakMap;function c(x){const S=x.target;S.index!==null&&e.remove(S.index);for(const b in S.attributes)e.remove(S.attributes[b]);for(const b in S.morphAttributes){const w=S.morphAttributes[b];for(let M=0,g=w.length;M<g;M++)e.remove(w[M])}S.removeEventListener("dispose",c),delete a[S.id];const y=l.get(S);y&&(e.remove(y),l.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function d(x,S){return a[S.id]===!0||(S.addEventListener("dispose",c),a[S.id]=!0,t.memory.geometries++),S}function f(x){const S=x.attributes;for(const b in S)e.update(S[b],s.ARRAY_BUFFER);const y=x.morphAttributes;for(const b in y){const w=y[b];for(let M=0,g=w.length;M<g;M++)e.update(w[M],s.ARRAY_BUFFER)}}function p(x){const S=[],y=x.index,b=x.attributes.position;let w=0;if(y!==null){const D=y.array;w=y.version;for(let N=0,R=D.length;N<R;N+=3){const O=D[N+0],L=D[N+1],k=D[N+2];S.push(O,L,L,k,k,O)}}else if(b!==void 0){const D=b.array;w=b.version;for(let N=0,R=D.length/3-1;N<R;N+=3){const O=N+0,L=N+1,k=N+2;S.push(O,L,L,k,k,O)}}else return;const M=new(w_(S)?A_:C_)(S,1);M.version=w;const g=l.get(x);g&&e.remove(g),l.set(x,M)}function _(x){const S=l.get(x);if(S){const y=x.index;y!==null&&S.version<y.version&&p(x)}else p(x);return l.get(x)}return{get:d,update:f,getWireframeAttribute:_}}function XM(s,e,t){let r;function a(S){r=S}let l,c;function d(S){l=S.type,c=S.bytesPerElement}function f(S,y){s.drawElements(r,y,l,S*c),t.update(y,r,1)}function p(S,y,b){b!==0&&(s.drawElementsInstanced(r,y,l,S*c,b),t.update(y,r,b))}function _(S,y,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,l,S,0,b);let M=0;for(let g=0;g<b;g++)M+=y[g];t.update(M,r,1)}function x(S,y,b,w){if(b===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let g=0;g<S.length;g++)p(S[g]/c,y[g],w[g]);else{M.multiDrawElementsInstancedWEBGL(r,y,0,l,S,0,w,0,b);let g=0;for(let D=0;D<b;D++)g+=y[D]*w[D];t.update(g,r,1)}}this.setMode=a,this.setIndex=d,this.render=f,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=x}function $M(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,d){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function qM(s,e,t){const r=new WeakMap,a=new qt;function l(c,d,f){const p=c.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,x=_!==void 0?_.length:0;let S=r.get(d);if(S===void 0||S.count!==x){let E=function(){k.dispose(),r.delete(d),d.removeEventListener("dispose",E)};S!==void 0&&S.texture.dispose();const y=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,w=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],g=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let N=0;y===!0&&(N=1),b===!0&&(N=2),w===!0&&(N=3);let R=d.attributes.position.count*N,O=1;R>e.maxTextureSize&&(O=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const L=new Float32Array(R*O*4*x),k=new b_(L,R,O,x);k.type=Qi,k.needsUpdate=!0;const z=N*4;for(let T=0;T<x;T++){const U=M[T],j=g[T],Z=D[T],le=R*O*4*T;for(let pe=0;pe<U.count;pe++){const re=pe*z;y===!0&&(a.fromBufferAttribute(U,pe),L[le+re+0]=a.x,L[le+re+1]=a.y,L[le+re+2]=a.z,L[le+re+3]=0),b===!0&&(a.fromBufferAttribute(j,pe),L[le+re+4]=a.x,L[le+re+5]=a.y,L[le+re+6]=a.z,L[le+re+7]=0),w===!0&&(a.fromBufferAttribute(Z,pe),L[le+re+8]=a.x,L[le+re+9]=a.y,L[le+re+10]=a.z,L[le+re+11]=Z.itemSize===4?a.w:1)}}S={count:x,texture:k,size:new gt(R,O)},r.set(d,S),d.addEventListener("dispose",E)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let y=0;for(let w=0;w<p.length;w++)y+=p[w];const b=d.morphTargetsRelative?1:1-y;f.getUniforms().setValue(s,"morphTargetBaseInfluence",b),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",S.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",S.size)}return{update:l}}function YM(s,e,t,r){let a=new WeakMap;function l(f){const p=r.render.frame,_=f.geometry,x=e.get(f,_);if(a.get(x)!==p&&(e.update(x),a.set(x,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),a.get(f)!==p&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),a.set(f,p))),f.isSkinnedMesh){const S=f.skeleton;a.get(S)!==p&&(S.update(),a.set(S,p))}return x}function c(){a=new WeakMap}function d(f){const p=f.target;p.removeEventListener("dispose",d),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:c}}class I_ extends Rn{constructor(e,t,r,a,l,c,d,f,p,_=sa){if(_!==sa&&_!==ha)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===sa&&(r=ds),r===void 0&&_===ha&&(r=da),super(null,a,l,c,d,f,_,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:ui,this.minFilter=f!==void 0?f:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const k_=new Rn,cg=new I_(1,1),U_=new b_,F_=new ky,O_=new P_,ug=[],dg=[],hg=new Float32Array(16),fg=new Float32Array(9),pg=new Float32Array(4);function _a(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=ug[a];if(l===void 0&&(l=new Float32Array(a),ug[a]=l),e!==0){r.toArray(l,0);for(let c=1,d=0;c!==e;++c)d+=t,s[c].toArray(l,d)}return l}function rn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function sn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function mc(s,e){let t=dg[e];t===void 0&&(t=new Int32Array(e),dg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function KM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ZM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2fv(this.addr,e),sn(t,e)}}function JM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;s.uniform3fv(this.addr,e),sn(t,e)}}function QM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4fv(this.addr,e),sn(t,e)}}function eE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;pg.set(r),s.uniformMatrix2fv(this.addr,!1,pg),sn(t,r)}}function tE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;fg.set(r),s.uniformMatrix3fv(this.addr,!1,fg),sn(t,r)}}function nE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;hg.set(r),s.uniformMatrix4fv(this.addr,!1,hg),sn(t,r)}}function iE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function rE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2iv(this.addr,e),sn(t,e)}}function sE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3iv(this.addr,e),sn(t,e)}}function aE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4iv(this.addr,e),sn(t,e)}}function oE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function lE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2uiv(this.addr,e),sn(t,e)}}function cE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3uiv(this.addr,e),sn(t,e)}}function uE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4uiv(this.addr,e),sn(t,e)}}function dE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(cg.compareFunction=E_,l=cg):l=k_,t.setTexture2D(e||l,a)}function hE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||F_,a)}function fE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||O_,a)}function pE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||U_,a)}function mE(s){switch(s){case 5126:return KM;case 35664:return ZM;case 35665:return JM;case 35666:return QM;case 35674:return eE;case 35675:return tE;case 35676:return nE;case 5124:case 35670:return iE;case 35667:case 35671:return rE;case 35668:case 35672:return sE;case 35669:case 35673:return aE;case 5125:return oE;case 36294:return lE;case 36295:return cE;case 36296:return uE;case 35678:case 36198:case 36298:case 36306:case 35682:return dE;case 35679:case 36299:case 36307:return hE;case 35680:case 36300:case 36308:case 36293:return fE;case 36289:case 36303:case 36311:case 36292:return pE}}function gE(s,e){s.uniform1fv(this.addr,e)}function _E(s,e){const t=_a(e,this.size,2);s.uniform2fv(this.addr,t)}function xE(s,e){const t=_a(e,this.size,3);s.uniform3fv(this.addr,t)}function vE(s,e){const t=_a(e,this.size,4);s.uniform4fv(this.addr,t)}function yE(s,e){const t=_a(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function SE(s,e){const t=_a(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ME(s,e){const t=_a(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function EE(s,e){s.uniform1iv(this.addr,e)}function wE(s,e){s.uniform2iv(this.addr,e)}function bE(s,e){s.uniform3iv(this.addr,e)}function TE(s,e){s.uniform4iv(this.addr,e)}function CE(s,e){s.uniform1uiv(this.addr,e)}function AE(s,e){s.uniform2uiv(this.addr,e)}function RE(s,e){s.uniform3uiv(this.addr,e)}function NE(s,e){s.uniform4uiv(this.addr,e)}function PE(s,e,t){const r=this.cache,a=e.length,l=mc(t,a);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let c=0;c!==a;++c)t.setTexture2D(e[c]||k_,l[c])}function DE(s,e,t){const r=this.cache,a=e.length,l=mc(t,a);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let c=0;c!==a;++c)t.setTexture3D(e[c]||F_,l[c])}function LE(s,e,t){const r=this.cache,a=e.length,l=mc(t,a);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let c=0;c!==a;++c)t.setTextureCube(e[c]||O_,l[c])}function IE(s,e,t){const r=this.cache,a=e.length,l=mc(t,a);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let c=0;c!==a;++c)t.setTexture2DArray(e[c]||U_,l[c])}function kE(s){switch(s){case 5126:return gE;case 35664:return _E;case 35665:return xE;case 35666:return vE;case 35674:return yE;case 35675:return SE;case 35676:return ME;case 5124:case 35670:return EE;case 35667:case 35671:return wE;case 35668:case 35672:return bE;case 35669:case 35673:return TE;case 5125:return CE;case 36294:return AE;case 36295:return RE;case 36296:return NE;case 35678:case 36198:case 36298:case 36306:case 35682:return PE;case 35679:case 36299:case 36307:return DE;case 35680:case 36300:case 36308:case 36293:return LE;case 36289:case 36303:case 36311:case 36292:return IE}}class UE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=mE(t.type)}}class FE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kE(t.type)}}class OE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,c=a.length;l!==c;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const bd=/(\w+)(\])?(\[|\.)?/g;function mg(s,e){s.seq.push(e),s.map[e.id]=e}function zE(s,e,t){const r=s.name,a=r.length;for(bd.lastIndex=0;;){const l=bd.exec(r),c=bd.lastIndex;let d=l[1];const f=l[2]==="]",p=l[3];if(f&&(d=d|0),p===void 0||p==="["&&c+2===a){mg(t,p===void 0?new UE(d,s,e):new FE(d,s,e));break}else{let x=t.map[d];x===void 0&&(x=new OE(d),mg(t,x)),t=x}}}class Jl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);zE(l,c,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,c=t.length;l!==c;++l){const d=t[l],f=r[d.id];f.needsUpdate!==!1&&d.setValue(e,f.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const c=e[a];c.id in t&&r.push(c)}return r}}function gg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const BE=37297;let jE=0;function VE(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=a;c<l;c++){const d=c+1;r.push(`${d===e?">":" "} ${d}: ${t[c]}`)}return r.join(`
`)}const _g=new _t;function HE(s){At._getMatrix(_g,At.workingColorSpace,s);const e=`mat3( ${_g.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case dc:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function xg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+VE(s.getShaderSource(e),c)}else return a}function GE(s,e){const t=HE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function WE(s,e){let t;switch(e){case $v:t="Linear";break;case qv:t="Reinhard";break;case Yv:t="Cineon";break;case c_:t="ACESFilmic";break;case Zv:t="AgX";break;case Jv:t="Neutral";break;case Kv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vl=new J;function XE(){At.getLuminanceCoefficients(Vl);const s=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $E(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function qE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function YE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),c=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:d}}return t}function ro(s){return s!==""}function vg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const KE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(s){return s.replace(KE,JE)}const ZE=new Map;function JE(s,e){let t=vt[e];if(t===void 0){const r=ZE.get(e);if(r!==void 0)t=vt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Eh(t)}const QE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sg(s){return s.replace(QE,ew)}function ew(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Mg(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function tw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===o_?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Tv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ki&&(e="SHADOWMAP_TYPE_VSM"),e}function nw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ca:case ua:e="ENVMAP_TYPE_CUBE";break;case uc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iw(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ua:e="ENVMAP_MODE_REFRACTION";break}return e}function rw(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case l_:e="ENVMAP_BLENDING_MULTIPLY";break;case Wv:e="ENVMAP_BLENDING_MIX";break;case Xv:e="ENVMAP_BLENDING_ADD";break}return e}function sw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function aw(s,e,t,r){const a=s.getContext(),l=t.defines;let c=t.vertexShader,d=t.fragmentShader;const f=tw(t),p=nw(t),_=iw(t),x=rw(t),S=sw(t),y=$E(t),b=qE(l),w=a.createProgram();let M,g,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(ro).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(ro).join(`
`),g.length>0&&(g+=`
`)):(M=[Mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),g=[Mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",t.envMap?"#define "+x:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Lr?"#define TONE_MAPPING":"",t.toneMapping!==Lr?vt.tonemapping_pars_fragment:"",t.toneMapping!==Lr?WE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,GE("linearToOutputTexel",t.outputColorSpace),XE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),c=Eh(c),c=vg(c,t),c=yg(c,t),d=Eh(d),d=vg(d,t),d=yg(d,t),c=Sg(c),d=Sg(d),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===Im?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Im?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const N=D+M+c,R=D+g+d,O=gg(a,a.VERTEX_SHADER,N),L=gg(a,a.FRAGMENT_SHADER,R);a.attachShader(w,O),a.attachShader(w,L),t.index0AttributeName!==void 0?a.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function k(U){if(s.debug.checkShaderErrors){const j=a.getProgramInfoLog(w).trim(),Z=a.getShaderInfoLog(O).trim(),le=a.getShaderInfoLog(L).trim();let pe=!0,re=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(pe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,O,L);else{const _e=xg(a,O,"vertex"),H=xg(a,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+j+`
`+_e+`
`+H)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(Z===""||le==="")&&(re=!1);re&&(U.diagnostics={runnable:pe,programLog:j,vertexShader:{log:Z,prefix:M},fragmentShader:{log:le,prefix:g}})}a.deleteShader(O),a.deleteShader(L),z=new Jl(a,w),E=YE(a,w)}let z;this.getUniforms=function(){return z===void 0&&k(this),z};let E;this.getAttributes=function(){return E===void 0&&k(this),E};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=a.getProgramParameter(w,BE)),T},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jE++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=O,this.fragmentShader=L,this}let ow=0;class lw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),c=this._getShaderCacheForMaterial(e);return c.has(a)===!1&&(c.add(a),a.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new cw(e),t.set(e,r)),r}}class cw{constructor(e){this.id=ow++,this.code=e,this.usedTimes=0}}function uw(s,e,t,r,a,l,c){const d=new jh,f=new lw,p=new Set,_=[],x=a.logarithmicDepthBuffer,S=a.vertexTextures;let y=a.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(E){return p.add(E),E===0?"uv":`uv${E}`}function M(E,T,U,j,Z){const le=j.fog,pe=Z.geometry,re=E.isMeshStandardMaterial?j.environment:null,_e=(E.isMeshStandardMaterial?t:e).get(E.envMap||re),H=_e&&_e.mapping===uc?_e.image.height:null,q=b[E.type];E.precision!==null&&(y=a.getMaxPrecision(E.precision),y!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",y,"instead."));const de=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,B=de!==void 0?de.length:0;let Q=0;pe.morphAttributes.position!==void 0&&(Q=1),pe.morphAttributes.normal!==void 0&&(Q=2),pe.morphAttributes.color!==void 0&&(Q=3);let ee,X,se,ae;if(q){const bt=Di[q];ee=bt.vertexShader,X=bt.fragmentShader}else ee=E.vertexShader,X=E.fragmentShader,f.update(E),se=f.getVertexShaderID(E),ae=f.getFragmentShaderID(E);const he=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),Pe=Z.isInstancedMesh===!0,Ge=Z.isBatchedMesh===!0,Fe=!!E.map,tt=!!E.matcap,pt=!!_e,W=!!E.aoMap,ve=!!E.lightMap,Ee=!!E.bumpMap,Re=!!E.normalMap,be=!!E.displacementMap,Ye=!!E.emissiveMap,Ie=!!E.metalnessMap,I=!!E.roughnessMap,A=E.anisotropy>0,te=E.clearcoat>0,ge=E.dispersion>0,ye=E.iridescence>0,me=E.sheen>0,We=E.transmission>0,ke=A&&!!E.anisotropyMap,je=te&&!!E.clearcoatMap,ut=te&&!!E.clearcoatNormalMap,Te=te&&!!E.clearcoatRoughnessMap,Ve=ye&&!!E.iridescenceMap,it=ye&&!!E.iridescenceThicknessMap,st=me&&!!E.sheenColorMap,$e=me&&!!E.sheenRoughnessMap,yt=!!E.specularMap,ht=!!E.specularColorMap,Lt=!!E.specularIntensityMap,$=We&&!!E.transmissionMap,Ue=We&&!!E.thicknessMap,fe=!!E.gradientMap,xe=!!E.alphaMap,Be=E.alphaTest>0,ze=!!E.alphaHash,ft=!!E.extensions;let Bt=Lr;E.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Bt=s.toneMapping);const Jt={shaderID:q,shaderType:E.type,shaderName:E.name,vertexShader:ee,fragmentShader:X,defines:E.defines,customVertexShaderID:se,customFragmentShaderID:ae,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:y,batching:Ge,batchingColor:Ge&&Z._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&Z.instanceColor!==null,instancingMorph:Pe&&Z.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:pa,alphaToCoverage:!!E.alphaToCoverage,map:Fe,matcap:tt,envMap:pt,envMapMode:pt&&_e.mapping,envMapCubeUVHeight:H,aoMap:W,lightMap:ve,bumpMap:Ee,normalMap:Re,displacementMap:S&&be,emissiveMap:Ye,normalMapObjectSpace:Re&&E.normalMapType===iy,normalMapTangentSpace:Re&&E.normalMapType===M_,metalnessMap:Ie,roughnessMap:I,anisotropy:A,anisotropyMap:ke,clearcoat:te,clearcoatMap:je,clearcoatNormalMap:ut,clearcoatRoughnessMap:Te,dispersion:ge,iridescence:ye,iridescenceMap:Ve,iridescenceThicknessMap:it,sheen:me,sheenColorMap:st,sheenRoughnessMap:$e,specularMap:yt,specularColorMap:ht,specularIntensityMap:Lt,transmission:We,transmissionMap:$,thicknessMap:Ue,gradientMap:fe,opaque:E.transparent===!1&&E.blending===ra&&E.alphaToCoverage===!1,alphaMap:xe,alphaTest:Be,alphaHash:ze,combine:E.combine,mapUv:Fe&&w(E.map.channel),aoMapUv:W&&w(E.aoMap.channel),lightMapUv:ve&&w(E.lightMap.channel),bumpMapUv:Ee&&w(E.bumpMap.channel),normalMapUv:Re&&w(E.normalMap.channel),displacementMapUv:be&&w(E.displacementMap.channel),emissiveMapUv:Ye&&w(E.emissiveMap.channel),metalnessMapUv:Ie&&w(E.metalnessMap.channel),roughnessMapUv:I&&w(E.roughnessMap.channel),anisotropyMapUv:ke&&w(E.anisotropyMap.channel),clearcoatMapUv:je&&w(E.clearcoatMap.channel),clearcoatNormalMapUv:ut&&w(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&w(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&w(E.iridescenceMap.channel),iridescenceThicknessMapUv:it&&w(E.iridescenceThicknessMap.channel),sheenColorMapUv:st&&w(E.sheenColorMap.channel),sheenRoughnessMapUv:$e&&w(E.sheenRoughnessMap.channel),specularMapUv:yt&&w(E.specularMap.channel),specularColorMapUv:ht&&w(E.specularColorMap.channel),specularIntensityMapUv:Lt&&w(E.specularIntensityMap.channel),transmissionMapUv:$&&w(E.transmissionMap.channel),thicknessMapUv:Ue&&w(E.thicknessMap.channel),alphaMapUv:xe&&w(E.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(Re||A),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!pe.attributes.uv&&(Fe||xe),fog:!!le,useFog:E.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:x,reverseDepthBuffer:Se,skinning:Z.isSkinnedMesh===!0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Q,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Fe&&E.map.isVideoTexture===!0&&At.getTransfer(E.map.colorSpace)===kt,decodeVideoTextureEmissive:Ye&&E.emissiveMap.isVideoTexture===!0&&At.getTransfer(E.emissiveMap.colorSpace)===kt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===oi,flipSided:E.side===zn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ft&&E.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&E.extensions.multiDraw===!0||Ge)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Jt.vertexUv1s=p.has(1),Jt.vertexUv2s=p.has(2),Jt.vertexUv3s=p.has(3),p.clear(),Jt}function g(E){const T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(const U in E.defines)T.push(U),T.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(D(T,E),N(T,E),T.push(s.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function D(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function N(E,T){d.disableAll(),T.supportsVertexTextures&&d.enable(0),T.instancing&&d.enable(1),T.instancingColor&&d.enable(2),T.instancingMorph&&d.enable(3),T.matcap&&d.enable(4),T.envMap&&d.enable(5),T.normalMapObjectSpace&&d.enable(6),T.normalMapTangentSpace&&d.enable(7),T.clearcoat&&d.enable(8),T.iridescence&&d.enable(9),T.alphaTest&&d.enable(10),T.vertexColors&&d.enable(11),T.vertexAlphas&&d.enable(12),T.vertexUv1s&&d.enable(13),T.vertexUv2s&&d.enable(14),T.vertexUv3s&&d.enable(15),T.vertexTangents&&d.enable(16),T.anisotropy&&d.enable(17),T.alphaHash&&d.enable(18),T.batching&&d.enable(19),T.dispersion&&d.enable(20),T.batchingColor&&d.enable(21),E.push(d.mask),d.disableAll(),T.fog&&d.enable(0),T.useFog&&d.enable(1),T.flatShading&&d.enable(2),T.logarithmicDepthBuffer&&d.enable(3),T.reverseDepthBuffer&&d.enable(4),T.skinning&&d.enable(5),T.morphTargets&&d.enable(6),T.morphNormals&&d.enable(7),T.morphColors&&d.enable(8),T.premultipliedAlpha&&d.enable(9),T.shadowMapEnabled&&d.enable(10),T.doubleSided&&d.enable(11),T.flipSided&&d.enable(12),T.useDepthPacking&&d.enable(13),T.dithering&&d.enable(14),T.transmission&&d.enable(15),T.sheen&&d.enable(16),T.opaque&&d.enable(17),T.pointsUvs&&d.enable(18),T.decodeVideoTexture&&d.enable(19),T.decodeVideoTextureEmissive&&d.enable(20),T.alphaToCoverage&&d.enable(21),E.push(d.mask)}function R(E){const T=b[E.type];let U;if(T){const j=Di[T];U=$y.clone(j.uniforms)}else U=E.uniforms;return U}function O(E,T){let U;for(let j=0,Z=_.length;j<Z;j++){const le=_[j];if(le.cacheKey===T){U=le,++U.usedTimes;break}}return U===void 0&&(U=new aw(s,T,E,l),_.push(U)),U}function L(E){if(--E.usedTimes===0){const T=_.indexOf(E);_[T]=_[_.length-1],_.pop(),E.destroy()}}function k(E){f.remove(E)}function z(){f.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:R,acquireProgram:O,releaseProgram:L,releaseShaderCache:k,programs:_,dispose:z}}function dw(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let d=s.get(c);return d===void 0&&(d={},s.set(c,d)),d}function r(c){s.delete(c)}function a(c,d,f){s.get(c)[d]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function hw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Eg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function wg(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function c(x,S,y,b,w,M){let g=s[e];return g===void 0?(g={id:x.id,object:x,geometry:S,material:y,groupOrder:b,renderOrder:x.renderOrder,z:w,group:M},s[e]=g):(g.id=x.id,g.object=x,g.geometry=S,g.material=y,g.groupOrder=b,g.renderOrder=x.renderOrder,g.z=w,g.group=M),e++,g}function d(x,S,y,b,w,M){const g=c(x,S,y,b,w,M);y.transmission>0?r.push(g):y.transparent===!0?a.push(g):t.push(g)}function f(x,S,y,b,w,M){const g=c(x,S,y,b,w,M);y.transmission>0?r.unshift(g):y.transparent===!0?a.unshift(g):t.unshift(g)}function p(x,S){t.length>1&&t.sort(x||hw),r.length>1&&r.sort(S||Eg),a.length>1&&a.sort(S||Eg)}function _(){for(let x=e,S=s.length;x<S;x++){const y=s[x];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:f,finish:_,sort:p}}function fw(){let s=new WeakMap;function e(r,a){const l=s.get(r);let c;return l===void 0?(c=new wg,s.set(r,[c])):a>=l.length?(c=new wg,l.push(c)):c=l[a],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function pw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new xt};break;case"SpotLight":t={position:new J,direction:new J,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new J,halfWidth:new J,halfHeight:new J};break}return s[e.id]=t,t}}}function mw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let gw=0;function _w(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function xw(s){const e=new pw,t=mw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new J);const a=new J,l=new zt,c=new zt;function d(p){let _=0,x=0,S=0;for(let E=0;E<9;E++)r.probe[E].set(0,0,0);let y=0,b=0,w=0,M=0,g=0,D=0,N=0,R=0,O=0,L=0,k=0;p.sort(_w);for(let E=0,T=p.length;E<T;E++){const U=p[E],j=U.color,Z=U.intensity,le=U.distance,pe=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)_+=j.r*Z,x+=j.g*Z,S+=j.b*Z;else if(U.isLightProbe){for(let re=0;re<9;re++)r.probe[re].addScaledVector(U.sh.coefficients[re],Z);k++}else if(U.isDirectionalLight){const re=e.get(U);if(re.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const _e=U.shadow,H=t.get(U);H.shadowIntensity=_e.intensity,H.shadowBias=_e.bias,H.shadowNormalBias=_e.normalBias,H.shadowRadius=_e.radius,H.shadowMapSize=_e.mapSize,r.directionalShadow[y]=H,r.directionalShadowMap[y]=pe,r.directionalShadowMatrix[y]=U.shadow.matrix,D++}r.directional[y]=re,y++}else if(U.isSpotLight){const re=e.get(U);re.position.setFromMatrixPosition(U.matrixWorld),re.color.copy(j).multiplyScalar(Z),re.distance=le,re.coneCos=Math.cos(U.angle),re.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),re.decay=U.decay,r.spot[w]=re;const _e=U.shadow;if(U.map&&(r.spotLightMap[O]=U.map,O++,_e.updateMatrices(U),U.castShadow&&L++),r.spotLightMatrix[w]=_e.matrix,U.castShadow){const H=t.get(U);H.shadowIntensity=_e.intensity,H.shadowBias=_e.bias,H.shadowNormalBias=_e.normalBias,H.shadowRadius=_e.radius,H.shadowMapSize=_e.mapSize,r.spotShadow[w]=H,r.spotShadowMap[w]=pe,R++}w++}else if(U.isRectAreaLight){const re=e.get(U);re.color.copy(j).multiplyScalar(Z),re.halfWidth.set(U.width*.5,0,0),re.halfHeight.set(0,U.height*.5,0),r.rectArea[M]=re,M++}else if(U.isPointLight){const re=e.get(U);if(re.color.copy(U.color).multiplyScalar(U.intensity),re.distance=U.distance,re.decay=U.decay,U.castShadow){const _e=U.shadow,H=t.get(U);H.shadowIntensity=_e.intensity,H.shadowBias=_e.bias,H.shadowNormalBias=_e.normalBias,H.shadowRadius=_e.radius,H.shadowMapSize=_e.mapSize,H.shadowCameraNear=_e.camera.near,H.shadowCameraFar=_e.camera.far,r.pointShadow[b]=H,r.pointShadowMap[b]=pe,r.pointShadowMatrix[b]=U.shadow.matrix,N++}r.point[b]=re,b++}else if(U.isHemisphereLight){const re=e.get(U);re.skyColor.copy(U.color).multiplyScalar(Z),re.groundColor.copy(U.groundColor).multiplyScalar(Z),r.hemi[g]=re,g++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=x,r.ambient[2]=S;const z=r.hash;(z.directionalLength!==y||z.pointLength!==b||z.spotLength!==w||z.rectAreaLength!==M||z.hemiLength!==g||z.numDirectionalShadows!==D||z.numPointShadows!==N||z.numSpotShadows!==R||z.numSpotMaps!==O||z.numLightProbes!==k)&&(r.directional.length=y,r.spot.length=w,r.rectArea.length=M,r.point.length=b,r.hemi.length=g,r.directionalShadow.length=D,r.directionalShadowMap.length=D,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=D,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=R+O-L,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=k,z.directionalLength=y,z.pointLength=b,z.spotLength=w,z.rectAreaLength=M,z.hemiLength=g,z.numDirectionalShadows=D,z.numPointShadows=N,z.numSpotShadows=R,z.numSpotMaps=O,z.numLightProbes=k,r.version=gw++)}function f(p,_){let x=0,S=0,y=0,b=0,w=0;const M=_.matrixWorldInverse;for(let g=0,D=p.length;g<D;g++){const N=p[g];if(N.isDirectionalLight){const R=r.directional[x];R.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(M),x++}else if(N.isSpotLight){const R=r.spot[y];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(M),R.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(M),y++}else if(N.isRectAreaLight){const R=r.rectArea[b];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(M),c.identity(),l.copy(N.matrixWorld),l.premultiply(M),c.extractRotation(l),R.halfWidth.set(N.width*.5,0,0),R.halfHeight.set(0,N.height*.5,0),R.halfWidth.applyMatrix4(c),R.halfHeight.applyMatrix4(c),b++}else if(N.isPointLight){const R=r.point[S];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(M),S++}else if(N.isHemisphereLight){const R=r.hemi[w];R.direction.setFromMatrixPosition(N.matrixWorld),R.direction.transformDirection(M),w++}}}return{setup:d,setupView:f,state:r}}function bg(s){const e=new xw(s),t=[],r=[];function a(_){p.camera=_,t.length=0,r.length=0}function l(_){t.push(_)}function c(_){r.push(_)}function d(){e.setup(t)}function f(_){e.setupView(t,_)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:p,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:c}}function vw(s){let e=new WeakMap;function t(a,l=0){const c=e.get(a);let d;return c===void 0?(d=new bg(s),e.set(a,[d])):l>=c.length?(d=new bg(s),c.push(d)):d=c[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class yw extends ga{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ty,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sw extends ga{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Mw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ew=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ww(s,e,t){let r=new Hh;const a=new gt,l=new gt,c=new qt,d=new yw({depthPacking:ny}),f=new Sw,p={},_=t.maxTextureSize,x={[Ir]:zn,[zn]:Ir,[oi]:oi},S=new Ur({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Mw,fragmentShader:Ew}),y=S.clone();y.defines.HORIZONTAL_PASS=1;const b=new Bn;b.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new ci(b,S),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=o_;let g=this.type;this.render=function(L,k,z){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||L.length===0)return;const E=s.getRenderTarget(),T=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),j=s.state;j.setBlending(Dr),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const Z=g!==Ki&&this.type===Ki,le=g===Ki&&this.type!==Ki;for(let pe=0,re=L.length;pe<re;pe++){const _e=L[pe],H=_e.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",_e,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);const q=H.getFrameExtents();if(a.multiply(q),l.copy(H.mapSize),(a.x>_||a.y>_)&&(a.x>_&&(l.x=Math.floor(_/q.x),a.x=l.x*q.x,H.mapSize.x=l.x),a.y>_&&(l.y=Math.floor(_/q.y),a.y=l.y*q.y,H.mapSize.y=l.y)),H.map===null||Z===!0||le===!0){const B=this.type!==Ki?{minFilter:ui,magFilter:ui}:{};H.map!==null&&H.map.dispose(),H.map=new hs(a.x,a.y,B),H.map.texture.name=_e.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const de=H.getViewportCount();for(let B=0;B<de;B++){const Q=H.getViewport(B);c.set(l.x*Q.x,l.y*Q.y,l.x*Q.z,l.y*Q.w),j.viewport(c),H.updateMatrices(_e,B),r=H.getFrustum(),R(k,z,H.camera,_e,this.type)}H.isPointLightShadow!==!0&&this.type===Ki&&D(H,z),H.needsUpdate=!1}g=this.type,M.needsUpdate=!1,s.setRenderTarget(E,T,U)};function D(L,k){const z=e.update(w);S.defines.VSM_SAMPLES!==L.blurSamples&&(S.defines.VSM_SAMPLES=L.blurSamples,y.defines.VSM_SAMPLES=L.blurSamples,S.needsUpdate=!0,y.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new hs(a.x,a.y)),S.uniforms.shadow_pass.value=L.map.texture,S.uniforms.resolution.value=L.mapSize,S.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(k,null,z,S,w,null),y.uniforms.shadow_pass.value=L.mapPass.texture,y.uniforms.resolution.value=L.mapSize,y.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(k,null,z,y,w,null)}function N(L,k,z,E){let T=null;const U=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(U!==void 0)T=U;else if(T=z.isPointLight===!0?f:d,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const j=T.uuid,Z=k.uuid;let le=p[j];le===void 0&&(le={},p[j]=le);let pe=le[Z];pe===void 0&&(pe=T.clone(),le[Z]=pe,k.addEventListener("dispose",O)),T=pe}if(T.visible=k.visible,T.wireframe=k.wireframe,E===Ki?T.side=k.shadowSide!==null?k.shadowSide:k.side:T.side=k.shadowSide!==null?k.shadowSide:x[k.side],T.alphaMap=k.alphaMap,T.alphaTest=k.alphaTest,T.map=k.map,T.clipShadows=k.clipShadows,T.clippingPlanes=k.clippingPlanes,T.clipIntersection=k.clipIntersection,T.displacementMap=k.displacementMap,T.displacementScale=k.displacementScale,T.displacementBias=k.displacementBias,T.wireframeLinewidth=k.wireframeLinewidth,T.linewidth=k.linewidth,z.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const j=s.properties.get(T);j.light=z}return T}function R(L,k,z,E,T){if(L.visible===!1)return;if(L.layers.test(k.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&T===Ki)&&(!L.frustumCulled||r.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);const Z=e.update(L),le=L.material;if(Array.isArray(le)){const pe=Z.groups;for(let re=0,_e=pe.length;re<_e;re++){const H=pe[re],q=le[H.materialIndex];if(q&&q.visible){const de=N(L,q,E,T);L.onBeforeShadow(s,L,k,z,Z,de,H),s.renderBufferDirect(z,null,Z,de,L,H),L.onAfterShadow(s,L,k,z,Z,de,H)}}}else if(le.visible){const pe=N(L,le,E,T);L.onBeforeShadow(s,L,k,z,Z,pe,null),s.renderBufferDirect(z,null,Z,pe,L,null),L.onAfterShadow(s,L,k,z,Z,pe,null)}}const j=L.children;for(let Z=0,le=j.length;Z<le;Z++)R(j[Z],k,z,E,T)}function O(L){L.target.removeEventListener("dispose",O);for(const z in p){const E=p[z],T=L.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}const bw={[Vd]:Hd,[Gd]:$d,[Wd]:qd,[la]:Xd,[Hd]:Vd,[$d]:Gd,[qd]:Wd,[Xd]:la};function Tw(s,e){function t(){let $=!1;const Ue=new qt;let fe=null;const xe=new qt(0,0,0,0);return{setMask:function(Be){fe!==Be&&!$&&(s.colorMask(Be,Be,Be,Be),fe=Be)},setLocked:function(Be){$=Be},setClear:function(Be,ze,ft,Bt,Jt){Jt===!0&&(Be*=Bt,ze*=Bt,ft*=Bt),Ue.set(Be,ze,ft,Bt),xe.equals(Ue)===!1&&(s.clearColor(Be,ze,ft,Bt),xe.copy(Ue))},reset:function(){$=!1,fe=null,xe.set(-1,0,0,0)}}}function r(){let $=!1,Ue=!1,fe=null,xe=null,Be=null;return{setReversed:function(ze){if(Ue!==ze){const ft=e.get("EXT_clip_control");Ue?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);const Bt=Be;Be=null,this.setClear(Bt)}Ue=ze},getReversed:function(){return Ue},setTest:function(ze){ze?he(s.DEPTH_TEST):Se(s.DEPTH_TEST)},setMask:function(ze){fe!==ze&&!$&&(s.depthMask(ze),fe=ze)},setFunc:function(ze){if(Ue&&(ze=bw[ze]),xe!==ze){switch(ze){case Vd:s.depthFunc(s.NEVER);break;case Hd:s.depthFunc(s.ALWAYS);break;case Gd:s.depthFunc(s.LESS);break;case la:s.depthFunc(s.LEQUAL);break;case Wd:s.depthFunc(s.EQUAL);break;case Xd:s.depthFunc(s.GEQUAL);break;case $d:s.depthFunc(s.GREATER);break;case qd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=ze}},setLocked:function(ze){$=ze},setClear:function(ze){Be!==ze&&(Ue&&(ze=1-ze),s.clearDepth(ze),Be=ze)},reset:function(){$=!1,fe=null,xe=null,Be=null,Ue=!1}}}function a(){let $=!1,Ue=null,fe=null,xe=null,Be=null,ze=null,ft=null,Bt=null,Jt=null;return{setTest:function(bt){$||(bt?he(s.STENCIL_TEST):Se(s.STENCIL_TEST))},setMask:function(bt){Ue!==bt&&!$&&(s.stencilMask(bt),Ue=bt)},setFunc:function(bt,Nn,Mn){(fe!==bt||xe!==Nn||Be!==Mn)&&(s.stencilFunc(bt,Nn,Mn),fe=bt,xe=Nn,Be=Mn)},setOp:function(bt,Nn,Mn){(ze!==bt||ft!==Nn||Bt!==Mn)&&(s.stencilOp(bt,Nn,Mn),ze=bt,ft=Nn,Bt=Mn)},setLocked:function(bt){$=bt},setClear:function(bt){Jt!==bt&&(s.clearStencil(bt),Jt=bt)},reset:function(){$=!1,Ue=null,fe=null,xe=null,Be=null,ze=null,ft=null,Bt=null,Jt=null}}}const l=new t,c=new r,d=new a,f=new WeakMap,p=new WeakMap;let _={},x={},S=new WeakMap,y=[],b=null,w=!1,M=null,g=null,D=null,N=null,R=null,O=null,L=null,k=new xt(0,0,0),z=0,E=!1,T=null,U=null,j=null,Z=null,le=null;const pe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let re=!1,_e=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(_e=parseFloat(/^WebGL (\d)/.exec(H)[1]),re=_e>=1):H.indexOf("OpenGL ES")!==-1&&(_e=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),re=_e>=2);let q=null,de={};const B=s.getParameter(s.SCISSOR_BOX),Q=s.getParameter(s.VIEWPORT),ee=new qt().fromArray(B),X=new qt().fromArray(Q);function se($,Ue,fe,xe){const Be=new Uint8Array(4),ze=s.createTexture();s.bindTexture($,ze),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ft=0;ft<fe;ft++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(Ue,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,Be):s.texImage2D(Ue+ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Be);return ze}const ae={};ae[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),ae[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ae[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),d.setClear(0),he(s.DEPTH_TEST),c.setFunc(la),Ee(!1),Re(Am),he(s.CULL_FACE),W(Dr);function he($){_[$]!==!0&&(s.enable($),_[$]=!0)}function Se($){_[$]!==!1&&(s.disable($),_[$]=!1)}function Pe($,Ue){return x[$]!==Ue?(s.bindFramebuffer($,Ue),x[$]=Ue,$===s.DRAW_FRAMEBUFFER&&(x[s.FRAMEBUFFER]=Ue),$===s.FRAMEBUFFER&&(x[s.DRAW_FRAMEBUFFER]=Ue),!0):!1}function Ge($,Ue){let fe=y,xe=!1;if($){fe=S.get(Ue),fe===void 0&&(fe=[],S.set(Ue,fe));const Be=$.textures;if(fe.length!==Be.length||fe[0]!==s.COLOR_ATTACHMENT0){for(let ze=0,ft=Be.length;ze<ft;ze++)fe[ze]=s.COLOR_ATTACHMENT0+ze;fe.length=Be.length,xe=!0}}else fe[0]!==s.BACK&&(fe[0]=s.BACK,xe=!0);xe&&s.drawBuffers(fe)}function Fe($){return b!==$?(s.useProgram($),b=$,!0):!1}const tt={[ss]:s.FUNC_ADD,[Av]:s.FUNC_SUBTRACT,[Rv]:s.FUNC_REVERSE_SUBTRACT};tt[Nv]=s.MIN,tt[Pv]=s.MAX;const pt={[Dv]:s.ZERO,[Lv]:s.ONE,[Iv]:s.SRC_COLOR,[Bd]:s.SRC_ALPHA,[Bv]:s.SRC_ALPHA_SATURATE,[Ov]:s.DST_COLOR,[Uv]:s.DST_ALPHA,[kv]:s.ONE_MINUS_SRC_COLOR,[jd]:s.ONE_MINUS_SRC_ALPHA,[zv]:s.ONE_MINUS_DST_COLOR,[Fv]:s.ONE_MINUS_DST_ALPHA,[jv]:s.CONSTANT_COLOR,[Vv]:s.ONE_MINUS_CONSTANT_COLOR,[Hv]:s.CONSTANT_ALPHA,[Gv]:s.ONE_MINUS_CONSTANT_ALPHA};function W($,Ue,fe,xe,Be,ze,ft,Bt,Jt,bt){if($===Dr){w===!0&&(Se(s.BLEND),w=!1);return}if(w===!1&&(he(s.BLEND),w=!0),$!==Cv){if($!==M||bt!==E){if((g!==ss||R!==ss)&&(s.blendEquation(s.FUNC_ADD),g=ss,R=ss),bt)switch($){case ra:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rm:s.blendFunc(s.ONE,s.ONE);break;case Nm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case ra:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Nm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}D=null,N=null,O=null,L=null,k.set(0,0,0),z=0,M=$,E=bt}return}Be=Be||Ue,ze=ze||fe,ft=ft||xe,(Ue!==g||Be!==R)&&(s.blendEquationSeparate(tt[Ue],tt[Be]),g=Ue,R=Be),(fe!==D||xe!==N||ze!==O||ft!==L)&&(s.blendFuncSeparate(pt[fe],pt[xe],pt[ze],pt[ft]),D=fe,N=xe,O=ze,L=ft),(Bt.equals(k)===!1||Jt!==z)&&(s.blendColor(Bt.r,Bt.g,Bt.b,Jt),k.copy(Bt),z=Jt),M=$,E=!1}function ve($,Ue){$.side===oi?Se(s.CULL_FACE):he(s.CULL_FACE);let fe=$.side===zn;Ue&&(fe=!fe),Ee(fe),$.blending===ra&&$.transparent===!1?W(Dr):W($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),c.setFunc($.depthFunc),c.setTest($.depthTest),c.setMask($.depthWrite),l.setMask($.colorWrite);const xe=$.stencilWrite;d.setTest(xe),xe&&(d.setMask($.stencilWriteMask),d.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),d.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Ye($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):Se(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ee($){T!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),T=$)}function Re($){$!==wv?(he(s.CULL_FACE),$!==U&&($===Am?s.cullFace(s.BACK):$===bv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Se(s.CULL_FACE),U=$}function be($){$!==j&&(re&&s.lineWidth($),j=$)}function Ye($,Ue,fe){$?(he(s.POLYGON_OFFSET_FILL),(Z!==Ue||le!==fe)&&(s.polygonOffset(Ue,fe),Z=Ue,le=fe)):Se(s.POLYGON_OFFSET_FILL)}function Ie($){$?he(s.SCISSOR_TEST):Se(s.SCISSOR_TEST)}function I($){$===void 0&&($=s.TEXTURE0+pe-1),q!==$&&(s.activeTexture($),q=$)}function A($,Ue,fe){fe===void 0&&(q===null?fe=s.TEXTURE0+pe-1:fe=q);let xe=de[fe];xe===void 0&&(xe={type:void 0,texture:void 0},de[fe]=xe),(xe.type!==$||xe.texture!==Ue)&&(q!==fe&&(s.activeTexture(fe),q=fe),s.bindTexture($,Ue||ae[$]),xe.type=$,xe.texture=Ue)}function te(){const $=de[q];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ge(){try{s.compressedTexImage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ye(){try{s.compressedTexImage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function me(){try{s.texSubImage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function We(){try{s.texSubImage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ke(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function je(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ut(){try{s.texStorage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Te(){try{s.texStorage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ve(){try{s.texImage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function it(){try{s.texImage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function st($){ee.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),ee.copy($))}function $e($){X.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),X.copy($))}function yt($,Ue){let fe=p.get(Ue);fe===void 0&&(fe=new WeakMap,p.set(Ue,fe));let xe=fe.get($);xe===void 0&&(xe=s.getUniformBlockIndex(Ue,$.name),fe.set($,xe))}function ht($,Ue){const xe=p.get(Ue).get($);f.get(Ue)!==xe&&(s.uniformBlockBinding(Ue,xe,$.__bindingPointIndex),f.set(Ue,xe))}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},q=null,de={},x={},S=new WeakMap,y=[],b=null,w=!1,M=null,g=null,D=null,N=null,R=null,O=null,L=null,k=new xt(0,0,0),z=0,E=!1,T=null,U=null,j=null,Z=null,le=null,ee.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),d.reset()}return{buffers:{color:l,depth:c,stencil:d},enable:he,disable:Se,bindFramebuffer:Pe,drawBuffers:Ge,useProgram:Fe,setBlending:W,setMaterial:ve,setFlipSided:Ee,setCullFace:Re,setLineWidth:be,setPolygonOffset:Ye,setScissorTest:Ie,activeTexture:I,bindTexture:A,unbindTexture:te,compressedTexImage2D:ge,compressedTexImage3D:ye,texImage2D:Ve,texImage3D:it,updateUBOMapping:yt,uniformBlockBinding:ht,texStorage2D:ut,texStorage3D:Te,texSubImage2D:me,texSubImage3D:We,compressedTexSubImage2D:ke,compressedTexSubImage3D:je,scissor:st,viewport:$e,reset:Lt}}function Tg(s,e,t,r){const a=Cw(r);switch(t){case m_:return s*e;case __:return s*e;case x_:return s*e*2;case v_:return s*e/a.components*a.byteLength;case Uh:return s*e/a.components*a.byteLength;case y_:return s*e*2/a.components*a.byteLength;case Fh:return s*e*2/a.components*a.byteLength;case g_:return s*e*3/a.components*a.byteLength;case li:return s*e*4/a.components*a.byteLength;case Oh:return s*e*4/a.components*a.byteLength;case $l:case ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yl:case Kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jd:case eh:return Math.max(s,16)*Math.max(e,8)/4;case Zd:case Qd:return Math.max(s,8)*Math.max(e,8)/2;case th:case nh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ih:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ah:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case oh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case lh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ch:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case uh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case dh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case hh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case fh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ph:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case mh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case gh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case _h:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Zl:case xh:case vh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case S_:case yh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Sh:case Mh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cw(s){switch(s){case nr:case h_:return{byteLength:1,components:1};case uo:case f_:case fo:return{byteLength:2,components:1};case Ih:case kh:return{byteLength:2,components:4};case ds:case Lh:case Qi:return{byteLength:4,components:1};case p_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Aw(s,e,t,r,a,l,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new gt,_=new WeakMap;let x;const S=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(I,A){return y?new OffscreenCanvas(I,A):rc("canvas")}function w(I,A,te){let ge=1;const ye=Ie(I);if((ye.width>te||ye.height>te)&&(ge=te/Math.max(ye.width,ye.height)),ge<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const me=Math.floor(ge*ye.width),We=Math.floor(ge*ye.height);x===void 0&&(x=b(me,We));const ke=A?b(me,We):x;return ke.width=me,ke.height=We,ke.getContext("2d").drawImage(I,0,0,me,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+me+"x"+We+")."),ke}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),I;return I}function M(I){return I.generateMipmaps}function g(I){s.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(I,A,te,ge,ye=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let me=A;if(A===s.RED&&(te===s.FLOAT&&(me=s.R32F),te===s.HALF_FLOAT&&(me=s.R16F),te===s.UNSIGNED_BYTE&&(me=s.R8)),A===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(me=s.R8UI),te===s.UNSIGNED_SHORT&&(me=s.R16UI),te===s.UNSIGNED_INT&&(me=s.R32UI),te===s.BYTE&&(me=s.R8I),te===s.SHORT&&(me=s.R16I),te===s.INT&&(me=s.R32I)),A===s.RG&&(te===s.FLOAT&&(me=s.RG32F),te===s.HALF_FLOAT&&(me=s.RG16F),te===s.UNSIGNED_BYTE&&(me=s.RG8)),A===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(me=s.RG8UI),te===s.UNSIGNED_SHORT&&(me=s.RG16UI),te===s.UNSIGNED_INT&&(me=s.RG32UI),te===s.BYTE&&(me=s.RG8I),te===s.SHORT&&(me=s.RG16I),te===s.INT&&(me=s.RG32I)),A===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(me=s.RGB8UI),te===s.UNSIGNED_SHORT&&(me=s.RGB16UI),te===s.UNSIGNED_INT&&(me=s.RGB32UI),te===s.BYTE&&(me=s.RGB8I),te===s.SHORT&&(me=s.RGB16I),te===s.INT&&(me=s.RGB32I)),A===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),te===s.UNSIGNED_INT&&(me=s.RGBA32UI),te===s.BYTE&&(me=s.RGBA8I),te===s.SHORT&&(me=s.RGBA16I),te===s.INT&&(me=s.RGBA32I)),A===s.RGB&&te===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),A===s.RGBA){const We=ye?dc:At.getTransfer(ge);te===s.FLOAT&&(me=s.RGBA32F),te===s.HALF_FLOAT&&(me=s.RGBA16F),te===s.UNSIGNED_BYTE&&(me=We===kt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function R(I,A){let te;return I?A===null||A===ds||A===da?te=s.DEPTH24_STENCIL8:A===Qi?te=s.DEPTH32F_STENCIL8:A===uo&&(te=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ds||A===da?te=s.DEPTH_COMPONENT24:A===Qi?te=s.DEPTH_COMPONENT32F:A===uo&&(te=s.DEPTH_COMPONENT16),te}function O(I,A){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==ui&&I.minFilter!==bi?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function L(I){const A=I.target;A.removeEventListener("dispose",L),z(A),A.isVideoTexture&&_.delete(A)}function k(I){const A=I.target;A.removeEventListener("dispose",k),T(A)}function z(I){const A=r.get(I);if(A.__webglInit===void 0)return;const te=I.source,ge=S.get(te);if(ge){const ye=ge[A.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&E(I),Object.keys(ge).length===0&&S.delete(te)}r.remove(I)}function E(I){const A=r.get(I);s.deleteTexture(A.__webglTexture);const te=I.source,ge=S.get(te);delete ge[A.__cacheKey],c.memory.textures--}function T(I){const A=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(A.__webglFramebuffer[ge]))for(let ye=0;ye<A.__webglFramebuffer[ge].length;ye++)s.deleteFramebuffer(A.__webglFramebuffer[ge][ye]);else s.deleteFramebuffer(A.__webglFramebuffer[ge]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ge])}else{if(Array.isArray(A.__webglFramebuffer))for(let ge=0;ge<A.__webglFramebuffer.length;ge++)s.deleteFramebuffer(A.__webglFramebuffer[ge]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ge=0;ge<A.__webglColorRenderbuffer.length;ge++)A.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ge]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const te=I.textures;for(let ge=0,ye=te.length;ge<ye;ge++){const me=r.get(te[ge]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),c.memory.textures--),r.remove(te[ge])}r.remove(I)}let U=0;function j(){U=0}function Z(){const I=U;return I>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+a.maxTextures),U+=1,I}function le(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function pe(I,A){const te=r.get(I);if(I.isVideoTexture&&be(I),I.isRenderTargetTexture===!1&&I.version>0&&te.__version!==I.version){const ge=I.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(te,I,A);return}}t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+A)}function re(I,A){const te=r.get(I);if(I.version>0&&te.__version!==I.version){X(te,I,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+A)}function _e(I,A){const te=r.get(I);if(I.version>0&&te.__version!==I.version){X(te,I,A);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+A)}function H(I,A){const te=r.get(I);if(I.version>0&&te.__version!==I.version){se(te,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+A)}const q={[ec]:s.REPEAT,[Nr]:s.CLAMP_TO_EDGE,[tc]:s.MIRRORED_REPEAT},de={[ui]:s.NEAREST,[d_]:s.NEAREST_MIPMAP_NEAREST,[no]:s.NEAREST_MIPMAP_LINEAR,[bi]:s.LINEAR,[Xl]:s.LINEAR_MIPMAP_NEAREST,[Pr]:s.LINEAR_MIPMAP_LINEAR},B={[ry]:s.NEVER,[uy]:s.ALWAYS,[sy]:s.LESS,[E_]:s.LEQUAL,[ay]:s.EQUAL,[cy]:s.GEQUAL,[oy]:s.GREATER,[ly]:s.NOTEQUAL};function Q(I,A){if(A.type===Qi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===bi||A.magFilter===Xl||A.magFilter===no||A.magFilter===Pr||A.minFilter===bi||A.minFilter===Xl||A.minFilter===no||A.minFilter===Pr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,q[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,q[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,q[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,de[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,de[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,B[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ui||A.minFilter!==no&&A.minFilter!==Pr||A.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function ee(I,A){let te=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",L));const ge=A.source;let ye=S.get(ge);ye===void 0&&(ye={},S.set(ge,ye));const me=le(A);if(me!==I.__cacheKey){ye[me]===void 0&&(ye[me]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,te=!0),ye[me].usedTimes++;const We=ye[I.__cacheKey];We!==void 0&&(ye[I.__cacheKey].usedTimes--,We.usedTimes===0&&E(A)),I.__cacheKey=me,I.__webglTexture=ye[me].texture}return te}function X(I,A,te){let ge=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ge=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ge=s.TEXTURE_3D);const ye=ee(I,A),me=A.source;t.bindTexture(ge,I.__webglTexture,s.TEXTURE0+te);const We=r.get(me);if(me.version!==We.__version||ye===!0){t.activeTexture(s.TEXTURE0+te);const ke=At.getPrimaries(At.workingColorSpace),je=A.colorSpace===Ji?null:At.getPrimaries(A.colorSpace),ut=A.colorSpace===Ji||ke===je?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Te=w(A.image,!1,a.maxTextureSize);Te=Ye(A,Te);const Ve=l.convert(A.format,A.colorSpace),it=l.convert(A.type);let st=N(A.internalFormat,Ve,it,A.colorSpace,A.isVideoTexture);Q(ge,A);let $e;const yt=A.mipmaps,ht=A.isVideoTexture!==!0,Lt=We.__version===void 0||ye===!0,$=me.dataReady,Ue=O(A,Te);if(A.isDepthTexture)st=R(A.format===ha,A.type),Lt&&(ht?t.texStorage2D(s.TEXTURE_2D,1,st,Te.width,Te.height):t.texImage2D(s.TEXTURE_2D,0,st,Te.width,Te.height,0,Ve,it,null));else if(A.isDataTexture)if(yt.length>0){ht&&Lt&&t.texStorage2D(s.TEXTURE_2D,Ue,st,yt[0].width,yt[0].height);for(let fe=0,xe=yt.length;fe<xe;fe++)$e=yt[fe],ht?$&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,$e.width,$e.height,Ve,it,$e.data):t.texImage2D(s.TEXTURE_2D,fe,st,$e.width,$e.height,0,Ve,it,$e.data);A.generateMipmaps=!1}else ht?(Lt&&t.texStorage2D(s.TEXTURE_2D,Ue,st,Te.width,Te.height),$&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te.width,Te.height,Ve,it,Te.data)):t.texImage2D(s.TEXTURE_2D,0,st,Te.width,Te.height,0,Ve,it,Te.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ht&&Lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,st,yt[0].width,yt[0].height,Te.depth);for(let fe=0,xe=yt.length;fe<xe;fe++)if($e=yt[fe],A.format!==li)if(Ve!==null)if(ht){if($)if(A.layerUpdates.size>0){const Be=Tg($e.width,$e.height,A.format,A.type);for(const ze of A.layerUpdates){const ft=$e.data.subarray(ze*Be/$e.data.BYTES_PER_ELEMENT,(ze+1)*Be/$e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,ze,$e.width,$e.height,1,Ve,ft)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,$e.width,$e.height,Te.depth,Ve,$e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,st,$e.width,$e.height,Te.depth,0,$e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?$&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,$e.width,$e.height,Te.depth,Ve,it,$e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,st,$e.width,$e.height,Te.depth,0,Ve,it,$e.data)}else{ht&&Lt&&t.texStorage2D(s.TEXTURE_2D,Ue,st,yt[0].width,yt[0].height);for(let fe=0,xe=yt.length;fe<xe;fe++)$e=yt[fe],A.format!==li?Ve!==null?ht?$&&t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,$e.width,$e.height,Ve,$e.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,st,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?$&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,$e.width,$e.height,Ve,it,$e.data):t.texImage2D(s.TEXTURE_2D,fe,st,$e.width,$e.height,0,Ve,it,$e.data)}else if(A.isDataArrayTexture)if(ht){if(Lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,st,Te.width,Te.height,Te.depth),$)if(A.layerUpdates.size>0){const fe=Tg(Te.width,Te.height,A.format,A.type);for(const xe of A.layerUpdates){const Be=Te.data.subarray(xe*fe/Te.data.BYTES_PER_ELEMENT,(xe+1)*fe/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xe,Te.width,Te.height,1,Ve,it,Be)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Ve,it,Te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,st,Te.width,Te.height,Te.depth,0,Ve,it,Te.data);else if(A.isData3DTexture)ht?(Lt&&t.texStorage3D(s.TEXTURE_3D,Ue,st,Te.width,Te.height,Te.depth),$&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Ve,it,Te.data)):t.texImage3D(s.TEXTURE_3D,0,st,Te.width,Te.height,Te.depth,0,Ve,it,Te.data);else if(A.isFramebufferTexture){if(Lt)if(ht)t.texStorage2D(s.TEXTURE_2D,Ue,st,Te.width,Te.height);else{let fe=Te.width,xe=Te.height;for(let Be=0;Be<Ue;Be++)t.texImage2D(s.TEXTURE_2D,Be,st,fe,xe,0,Ve,it,null),fe>>=1,xe>>=1}}else if(yt.length>0){if(ht&&Lt){const fe=Ie(yt[0]);t.texStorage2D(s.TEXTURE_2D,Ue,st,fe.width,fe.height)}for(let fe=0,xe=yt.length;fe<xe;fe++)$e=yt[fe],ht?$&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,Ve,it,$e):t.texImage2D(s.TEXTURE_2D,fe,st,Ve,it,$e);A.generateMipmaps=!1}else if(ht){if(Lt){const fe=Ie(Te);t.texStorage2D(s.TEXTURE_2D,Ue,st,fe.width,fe.height)}$&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ve,it,Te)}else t.texImage2D(s.TEXTURE_2D,0,st,Ve,it,Te);M(A)&&g(ge),We.__version=me.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function se(I,A,te){if(A.image.length!==6)return;const ge=ee(I,A),ye=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+te);const me=r.get(ye);if(ye.version!==me.__version||ge===!0){t.activeTexture(s.TEXTURE0+te);const We=At.getPrimaries(At.workingColorSpace),ke=A.colorSpace===Ji?null:At.getPrimaries(A.colorSpace),je=A.colorSpace===Ji||We===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);const ut=A.isCompressedTexture||A.image[0].isCompressedTexture,Te=A.image[0]&&A.image[0].isDataTexture,Ve=[];for(let xe=0;xe<6;xe++)!ut&&!Te?Ve[xe]=w(A.image[xe],!0,a.maxCubemapSize):Ve[xe]=Te?A.image[xe].image:A.image[xe],Ve[xe]=Ye(A,Ve[xe]);const it=Ve[0],st=l.convert(A.format,A.colorSpace),$e=l.convert(A.type),yt=N(A.internalFormat,st,$e,A.colorSpace),ht=A.isVideoTexture!==!0,Lt=me.__version===void 0||ge===!0,$=ye.dataReady;let Ue=O(A,it);Q(s.TEXTURE_CUBE_MAP,A);let fe;if(ut){ht&&Lt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,yt,it.width,it.height);for(let xe=0;xe<6;xe++){fe=Ve[xe].mipmaps;for(let Be=0;Be<fe.length;Be++){const ze=fe[Be];A.format!==li?st!==null?ht?$&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,0,0,ze.width,ze.height,st,ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,yt,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?$&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,0,0,ze.width,ze.height,st,$e,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,yt,ze.width,ze.height,0,st,$e,ze.data)}}}else{if(fe=A.mipmaps,ht&&Lt){fe.length>0&&Ue++;const xe=Ie(Ve[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,yt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Te){ht?$&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ve[xe].width,Ve[xe].height,st,$e,Ve[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,yt,Ve[xe].width,Ve[xe].height,0,st,$e,Ve[xe].data);for(let Be=0;Be<fe.length;Be++){const ft=fe[Be].image[xe].image;ht?$&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,0,0,ft.width,ft.height,st,$e,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,yt,ft.width,ft.height,0,st,$e,ft.data)}}else{ht?$&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,st,$e,Ve[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,yt,st,$e,Ve[xe]);for(let Be=0;Be<fe.length;Be++){const ze=fe[Be];ht?$&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,0,0,st,$e,ze.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,yt,st,$e,ze.image[xe])}}}M(A)&&g(s.TEXTURE_CUBE_MAP),me.__version=ye.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ae(I,A,te,ge,ye,me){const We=l.convert(te.format,te.colorSpace),ke=l.convert(te.type),je=N(te.internalFormat,We,ke,te.colorSpace),ut=r.get(A),Te=r.get(te);if(Te.__renderTarget=A,!ut.__hasExternalTextures){const Ve=Math.max(1,A.width>>me),it=Math.max(1,A.height>>me);ye===s.TEXTURE_3D||ye===s.TEXTURE_2D_ARRAY?t.texImage3D(ye,me,je,Ve,it,A.depth,0,We,ke,null):t.texImage2D(ye,me,je,Ve,it,0,We,ke,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Re(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,ye,Te.__webglTexture,0,Ee(A)):(ye===s.TEXTURE_2D||ye>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ge,ye,Te.__webglTexture,me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(I,A,te){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){const ge=A.depthTexture,ye=ge&&ge.isDepthTexture?ge.type:null,me=R(A.stencilBuffer,ye),We=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ke=Ee(A);Re(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke,me,A.width,A.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,me,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,me,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,We,s.RENDERBUFFER,I)}else{const ge=A.textures;for(let ye=0;ye<ge.length;ye++){const me=ge[ye],We=l.convert(me.format,me.colorSpace),ke=l.convert(me.type),je=N(me.internalFormat,We,ke,me.colorSpace),ut=Ee(A);te&&Re(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,je,A.width,A.height):Re(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,je,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,je,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ge=r.get(A.depthTexture);ge.__renderTarget=A,(!ge.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),pe(A.depthTexture,0);const ye=ge.__webglTexture,me=Ee(A);if(A.depthTexture.format===sa)Re(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0);else if(A.depthTexture.format===ha)Re(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Pe(I){const A=r.get(I),te=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const ge=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ge){const ye=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ge.removeEventListener("dispose",ye)};ge.addEventListener("dispose",ye),A.__depthDisposeCallback=ye}A.__boundDepthTexture=ge}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");Se(A.__webglFramebuffer,I)}else if(te){A.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ge]),A.__webglDepthbuffer[ge]===void 0)A.__webglDepthbuffer[ge]=s.createRenderbuffer(),he(A.__webglDepthbuffer[ge],I,!1);else{const ye=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer[ge];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,me)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),he(A.__webglDepthbuffer,I,!1);else{const ge=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ye),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,ye)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(I,A,te){const ge=r.get(I);A!==void 0&&ae(ge.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&Pe(I)}function Fe(I){const A=I.texture,te=r.get(I),ge=r.get(A);I.addEventListener("dispose",k);const ye=I.textures,me=I.isWebGLCubeRenderTarget===!0,We=ye.length>1;if(We||(ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture()),ge.__version=A.version,c.memory.textures++),me){te.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(A.mipmaps&&A.mipmaps.length>0){te.__webglFramebuffer[ke]=[];for(let je=0;je<A.mipmaps.length;je++)te.__webglFramebuffer[ke][je]=s.createFramebuffer()}else te.__webglFramebuffer[ke]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){te.__webglFramebuffer=[];for(let ke=0;ke<A.mipmaps.length;ke++)te.__webglFramebuffer[ke]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(We)for(let ke=0,je=ye.length;ke<je;ke++){const ut=r.get(ye[ke]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),c.memory.textures++)}if(I.samples>0&&Re(I)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ke=0;ke<ye.length;ke++){const je=ye[ke];te.__webglColorRenderbuffer[ke]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[ke]);const ut=l.convert(je.format,je.colorSpace),Te=l.convert(je.type),Ve=N(je.internalFormat,ut,Te,je.colorSpace,I.isXRRenderTarget===!0),it=Ee(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Ve,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,te.__webglColorRenderbuffer[ke])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),he(te.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),Q(s.TEXTURE_CUBE_MAP,A);for(let ke=0;ke<6;ke++)if(A.mipmaps&&A.mipmaps.length>0)for(let je=0;je<A.mipmaps.length;je++)ae(te.__webglFramebuffer[ke][je],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,je);else ae(te.__webglFramebuffer[ke],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);M(A)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let ke=0,je=ye.length;ke<je;ke++){const ut=ye[ke],Te=r.get(ut);t.bindTexture(s.TEXTURE_2D,Te.__webglTexture),Q(s.TEXTURE_2D,ut),ae(te.__webglFramebuffer,I,ut,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,0),M(ut)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let ke=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ke=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ke,ge.__webglTexture),Q(ke,A),A.mipmaps&&A.mipmaps.length>0)for(let je=0;je<A.mipmaps.length;je++)ae(te.__webglFramebuffer[je],I,A,s.COLOR_ATTACHMENT0,ke,je);else ae(te.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,ke,0);M(A)&&g(ke),t.unbindTexture()}I.depthBuffer&&Pe(I)}function tt(I){const A=I.textures;for(let te=0,ge=A.length;te<ge;te++){const ye=A[te];if(M(ye)){const me=D(I),We=r.get(ye).__webglTexture;t.bindTexture(me,We),g(me),t.unbindTexture()}}}const pt=[],W=[];function ve(I){if(I.samples>0){if(Re(I)===!1){const A=I.textures,te=I.width,ge=I.height;let ye=s.COLOR_BUFFER_BIT;const me=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,We=r.get(I),ke=A.length>1;if(ke)for(let je=0;je<A.length;je++)t.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let je=0;je<A.length;je++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ye|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ye|=s.STENCIL_BUFFER_BIT)),ke){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,We.__webglColorRenderbuffer[je]);const ut=r.get(A[je]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,te,ge,0,0,te,ge,ye,s.NEAREST),f===!0&&(pt.length=0,W.length=0,pt.push(s.COLOR_ATTACHMENT0+je),I.depthBuffer&&I.resolveDepthBuffer===!1&&(pt.push(me),W.push(me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,W)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ke)for(let je=0;je<A.length;je++){t.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.RENDERBUFFER,We.__webglColorRenderbuffer[je]);const ut=r.get(A[je]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.TEXTURE_2D,ut,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&f){const A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ee(I){return Math.min(a.maxSamples,I.samples)}function Re(I){const A=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function be(I){const A=c.render.frame;_.get(I)!==A&&(_.set(I,A),I.update())}function Ye(I,A){const te=I.colorSpace,ge=I.format,ye=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||te!==pa&&te!==Ji&&(At.getTransfer(te)===kt?(ge!==li||ye!==nr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),A}function Ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(p.width=I.naturalWidth||I.width,p.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(p.width=I.displayWidth,p.height=I.displayHeight):(p.width=I.width,p.height=I.height),p}this.allocateTextureUnit=Z,this.resetTextureUnits=j,this.setTexture2D=pe,this.setTexture2DArray=re,this.setTexture3D=_e,this.setTextureCube=H,this.rebindTextures=Ge,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Re}function Rw(s,e){function t(r,a=Ji){let l;const c=At.getTransfer(a);if(r===nr)return s.UNSIGNED_BYTE;if(r===Ih)return s.UNSIGNED_SHORT_4_4_4_4;if(r===kh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===p_)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===h_)return s.BYTE;if(r===f_)return s.SHORT;if(r===uo)return s.UNSIGNED_SHORT;if(r===Lh)return s.INT;if(r===ds)return s.UNSIGNED_INT;if(r===Qi)return s.FLOAT;if(r===fo)return s.HALF_FLOAT;if(r===m_)return s.ALPHA;if(r===g_)return s.RGB;if(r===li)return s.RGBA;if(r===__)return s.LUMINANCE;if(r===x_)return s.LUMINANCE_ALPHA;if(r===sa)return s.DEPTH_COMPONENT;if(r===ha)return s.DEPTH_STENCIL;if(r===v_)return s.RED;if(r===Uh)return s.RED_INTEGER;if(r===y_)return s.RG;if(r===Fh)return s.RG_INTEGER;if(r===Oh)return s.RGBA_INTEGER;if(r===$l||r===ql||r===Yl||r===Kl)if(c===kt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===$l)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Yl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Kl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===$l)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ql)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Yl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Kl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Zd||r===Jd||r===Qd||r===eh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Zd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Jd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Qd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===eh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===th||r===nh||r===ih)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===th||r===nh)return c===kt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===ih)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===rh||r===sh||r===ah||r===oh||r===lh||r===ch||r===uh||r===dh||r===hh||r===fh||r===ph||r===mh||r===gh||r===_h)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===rh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===sh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ah)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===oh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===lh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ch)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===uh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===dh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===hh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===fh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ph)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===mh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===gh)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_h)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Zl||r===xh||r===vh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Zl)return c===kt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===vh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===S_||r===yh||r===Sh||r===Mh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Zl)return l.COMPRESSED_RED_RGTC1_EXT;if(r===yh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Sh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Mh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===da?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class Nw extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ls extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pw={type:"move"};class Td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ls,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ls,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ls,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,c=null;const d=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){c=!0;for(const w of e.hand.values()){const M=t.getJointPose(w,r),g=this._getHandJoint(p,w);M!==null&&(g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius),g.visible=M!==null}const _=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],S=_.position.distanceTo(x.position),y=.02,b=.005;p.inputState.pinching&&S>y+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&S<=y-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Pw)))}return d!==null&&(d.visible=a!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ls;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Dw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lw=`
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

}`;class Iw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new Rn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Ur({vertexShader:Dw,fragmentShader:Lw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ci(new pc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kw extends fs{constructor(e,t){super();const r=this;let a=null,l=1,c=null,d="local-floor",f=1,p=null,_=null,x=null,S=null,y=null,b=null;const w=new Iw,M=t.getContextAttributes();let g=null,D=null;const N=[],R=[],O=new gt;let L=null;const k=new ai;k.viewport=new qt;const z=new ai;z.viewport=new qt;const E=[k,z],T=new Nw;let U=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let se=N[X];return se===void 0&&(se=new Td,N[X]=se),se.getTargetRaySpace()},this.getControllerGrip=function(X){let se=N[X];return se===void 0&&(se=new Td,N[X]=se),se.getGripSpace()},this.getHand=function(X){let se=N[X];return se===void 0&&(se=new Td,N[X]=se),se.getHandSpace()};function Z(X){const se=R.indexOf(X.inputSource);if(se===-1)return;const ae=N[se];ae!==void 0&&(ae.update(X.inputSource,X.frame,p||c),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function le(){a.removeEventListener("select",Z),a.removeEventListener("selectstart",Z),a.removeEventListener("selectend",Z),a.removeEventListener("squeeze",Z),a.removeEventListener("squeezestart",Z),a.removeEventListener("squeezeend",Z),a.removeEventListener("end",le),a.removeEventListener("inputsourceschange",pe);for(let X=0;X<N.length;X++){const se=R[X];se!==null&&(R[X]=null,N[X].disconnect(se))}U=null,j=null,w.reset(),e.setRenderTarget(g),y=null,S=null,x=null,a=null,D=null,ee.stop(),r.isPresenting=!1,e.setPixelRatio(L),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){l=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){d=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(X){p=X},this.getBaseLayer=function(){return S!==null?S:y},this.getBinding=function(){return x},this.getFrame=function(){return b},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(g=e.getRenderTarget(),a.addEventListener("select",Z),a.addEventListener("selectstart",Z),a.addEventListener("selectend",Z),a.addEventListener("squeeze",Z),a.addEventListener("squeezestart",Z),a.addEventListener("squeezeend",Z),a.addEventListener("end",le),a.addEventListener("inputsourceschange",pe),M.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(O),a.renderState.layers===void 0){const se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(a,t,se),a.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),D=new hs(y.framebufferWidth,y.framebufferHeight,{format:li,type:nr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let se=null,ae=null,he=null;M.depth&&(he=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=M.stencil?ha:sa,ae=M.stencil?da:ds);const Se={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:l};x=new XRWebGLBinding(a,t),S=x.createProjectionLayer(Se),a.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),D=new hs(S.textureWidth,S.textureHeight,{format:li,type:nr,depthTexture:new I_(S.textureWidth,S.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(f),p=null,c=await a.requestReferenceSpace(d),ee.setContext(a),ee.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function pe(X){for(let se=0;se<X.removed.length;se++){const ae=X.removed[se],he=R.indexOf(ae);he>=0&&(R[he]=null,N[he].disconnect(ae))}for(let se=0;se<X.added.length;se++){const ae=X.added[se];let he=R.indexOf(ae);if(he===-1){for(let Pe=0;Pe<N.length;Pe++)if(Pe>=R.length){R.push(ae),he=Pe;break}else if(R[Pe]===null){R[Pe]=ae,he=Pe;break}if(he===-1)break}const Se=N[he];Se&&Se.connect(ae)}}const re=new J,_e=new J;function H(X,se,ae){re.setFromMatrixPosition(se.matrixWorld),_e.setFromMatrixPosition(ae.matrixWorld);const he=re.distanceTo(_e),Se=se.projectionMatrix.elements,Pe=ae.projectionMatrix.elements,Ge=Se[14]/(Se[10]-1),Fe=Se[14]/(Se[10]+1),tt=(Se[9]+1)/Se[5],pt=(Se[9]-1)/Se[5],W=(Se[8]-1)/Se[0],ve=(Pe[8]+1)/Pe[0],Ee=Ge*W,Re=Ge*ve,be=he/(-W+ve),Ye=be*-W;if(se.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ye),X.translateZ(be),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Se[10]===-1)X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Ie=Ge+be,I=Fe+be,A=Ee-Ye,te=Re+(he-Ye),ge=tt*Fe/I*Ie,ye=pt*Fe/I*Ie;X.projectionMatrix.makePerspective(A,te,ge,ye,Ie,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function q(X,se){se===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(se.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let se=X.near,ae=X.far;w.texture!==null&&(w.depthNear>0&&(se=w.depthNear),w.depthFar>0&&(ae=w.depthFar)),T.near=z.near=k.near=se,T.far=z.far=k.far=ae,(U!==T.near||j!==T.far)&&(a.updateRenderState({depthNear:T.near,depthFar:T.far}),U=T.near,j=T.far),k.layers.mask=X.layers.mask|2,z.layers.mask=X.layers.mask|4,T.layers.mask=k.layers.mask|z.layers.mask;const he=X.parent,Se=T.cameras;q(T,he);for(let Pe=0;Pe<Se.length;Pe++)q(Se[Pe],he);Se.length===2?H(T,k,z):T.projectionMatrix.copy(k.projectionMatrix),de(X,T,he)};function de(X,se,ae){ae===null?X.matrix.copy(se.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(se.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ho*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(S===null&&y===null))return f},this.setFoveation=function(X){f=X,S!==null&&(S.fixedFoveation=X),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=X)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(T)};let B=null;function Q(X,se){if(_=se.getViewerPose(p||c),b=se,_!==null){const ae=_.views;y!==null&&(e.setRenderTargetFramebuffer(D,y.framebuffer),e.setRenderTarget(D));let he=!1;ae.length!==T.cameras.length&&(T.cameras.length=0,he=!0);for(let Pe=0;Pe<ae.length;Pe++){const Ge=ae[Pe];let Fe=null;if(y!==null)Fe=y.getViewport(Ge);else{const pt=x.getViewSubImage(S,Ge);Fe=pt.viewport,Pe===0&&(e.setRenderTargetTextures(D,pt.colorTexture,S.ignoreDepthValues?void 0:pt.depthStencilTexture),e.setRenderTarget(D))}let tt=E[Pe];tt===void 0&&(tt=new ai,tt.layers.enable(Pe),tt.viewport=new qt,E[Pe]=tt),tt.matrix.fromArray(Ge.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ge.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Pe===0&&(T.matrix.copy(tt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),he===!0&&T.cameras.push(tt)}const Se=a.enabledFeatures;if(Se&&Se.includes("depth-sensing")){const Pe=x.getDepthInformation(ae[0]);Pe&&Pe.isValid&&Pe.texture&&w.init(e,Pe,a.renderState)}}for(let ae=0;ae<N.length;ae++){const he=R[ae],Se=N[ae];he!==null&&Se!==void 0&&Se.update(he,se,p||c)}B&&B(X,se),se.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:se}),b=null}const ee=new D_;ee.setAnimationLoop(Q),this.setAnimationLoop=function(X){B=X},this.dispose=function(){}}}const ns=new Li,Uw=new zt;function Fw(s,e){function t(M,g){M.matrixAutoUpdate===!0&&M.updateMatrix(),g.value.copy(M.matrix)}function r(M,g){g.color.getRGB(M.fogColor.value,R_(s)),g.isFog?(M.fogNear.value=g.near,M.fogFar.value=g.far):g.isFogExp2&&(M.fogDensity.value=g.density)}function a(M,g,D,N,R){g.isMeshBasicMaterial||g.isMeshLambertMaterial?l(M,g):g.isMeshToonMaterial?(l(M,g),x(M,g)):g.isMeshPhongMaterial?(l(M,g),_(M,g)):g.isMeshStandardMaterial?(l(M,g),S(M,g),g.isMeshPhysicalMaterial&&y(M,g,R)):g.isMeshMatcapMaterial?(l(M,g),b(M,g)):g.isMeshDepthMaterial?l(M,g):g.isMeshDistanceMaterial?(l(M,g),w(M,g)):g.isMeshNormalMaterial?l(M,g):g.isLineBasicMaterial?(c(M,g),g.isLineDashedMaterial&&d(M,g)):g.isPointsMaterial?f(M,g,D,N):g.isSpriteMaterial?p(M,g):g.isShadowMaterial?(M.color.value.copy(g.color),M.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function l(M,g){M.opacity.value=g.opacity,g.color&&M.diffuse.value.copy(g.color),g.emissive&&M.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(M.map.value=g.map,t(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,t(g.alphaMap,M.alphaMapTransform)),g.bumpMap&&(M.bumpMap.value=g.bumpMap,t(g.bumpMap,M.bumpMapTransform),M.bumpScale.value=g.bumpScale,g.side===zn&&(M.bumpScale.value*=-1)),g.normalMap&&(M.normalMap.value=g.normalMap,t(g.normalMap,M.normalMapTransform),M.normalScale.value.copy(g.normalScale),g.side===zn&&M.normalScale.value.negate()),g.displacementMap&&(M.displacementMap.value=g.displacementMap,t(g.displacementMap,M.displacementMapTransform),M.displacementScale.value=g.displacementScale,M.displacementBias.value=g.displacementBias),g.emissiveMap&&(M.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,M.emissiveMapTransform)),g.specularMap&&(M.specularMap.value=g.specularMap,t(g.specularMap,M.specularMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest);const D=e.get(g),N=D.envMap,R=D.envMapRotation;N&&(M.envMap.value=N,ns.copy(R),ns.x*=-1,ns.y*=-1,ns.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),M.envMapRotation.value.setFromMatrix4(Uw.makeRotationFromEuler(ns)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=g.reflectivity,M.ior.value=g.ior,M.refractionRatio.value=g.refractionRatio),g.lightMap&&(M.lightMap.value=g.lightMap,M.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,M.lightMapTransform)),g.aoMap&&(M.aoMap.value=g.aoMap,M.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,M.aoMapTransform))}function c(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,g.map&&(M.map.value=g.map,t(g.map,M.mapTransform))}function d(M,g){M.dashSize.value=g.dashSize,M.totalSize.value=g.dashSize+g.gapSize,M.scale.value=g.scale}function f(M,g,D,N){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.size.value=g.size*D,M.scale.value=N*.5,g.map&&(M.map.value=g.map,t(g.map,M.uvTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,t(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function p(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.rotation.value=g.rotation,g.map&&(M.map.value=g.map,t(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,t(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function _(M,g){M.specular.value.copy(g.specular),M.shininess.value=Math.max(g.shininess,1e-4)}function x(M,g){g.gradientMap&&(M.gradientMap.value=g.gradientMap)}function S(M,g){M.metalness.value=g.metalness,g.metalnessMap&&(M.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,M.metalnessMapTransform)),M.roughness.value=g.roughness,g.roughnessMap&&(M.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,M.roughnessMapTransform)),g.envMap&&(M.envMapIntensity.value=g.envMapIntensity)}function y(M,g,D){M.ior.value=g.ior,g.sheen>0&&(M.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),M.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(M.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,M.sheenColorMapTransform)),g.sheenRoughnessMap&&(M.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,M.sheenRoughnessMapTransform))),g.clearcoat>0&&(M.clearcoat.value=g.clearcoat,M.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(M.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,M.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(M.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zn&&M.clearcoatNormalScale.value.negate())),g.dispersion>0&&(M.dispersion.value=g.dispersion),g.iridescence>0&&(M.iridescence.value=g.iridescence,M.iridescenceIOR.value=g.iridescenceIOR,M.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(M.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,M.iridescenceMapTransform)),g.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),g.transmission>0&&(M.transmission.value=g.transmission,M.transmissionSamplerMap.value=D.texture,M.transmissionSamplerSize.value.set(D.width,D.height),g.transmissionMap&&(M.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,M.transmissionMapTransform)),M.thickness.value=g.thickness,g.thicknessMap&&(M.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=g.attenuationDistance,M.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(M.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(M.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=g.specularIntensity,M.specularColor.value.copy(g.specularColor),g.specularColorMap&&(M.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,M.specularColorMapTransform)),g.specularIntensityMap&&(M.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,g){g.matcap&&(M.matcap.value=g.matcap)}function w(M,g){const D=e.get(g).light;M.referencePosition.value.setFromMatrixPosition(D.matrixWorld),M.nearDistance.value=D.shadow.camera.near,M.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Ow(s,e,t,r){let a={},l={},c=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(D,N){const R=N.program;r.uniformBlockBinding(D,R)}function p(D,N){let R=a[D.id];R===void 0&&(b(D),R=_(D),a[D.id]=R,D.addEventListener("dispose",M));const O=N.program;r.updateUBOMapping(D,O);const L=e.render.frame;l[D.id]!==L&&(S(D),l[D.id]=L)}function _(D){const N=x();D.__bindingPointIndex=N;const R=s.createBuffer(),O=D.__size,L=D.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,O,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,R),R}function x(){for(let D=0;D<d;D++)if(c.indexOf(D)===-1)return c.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(D){const N=a[D.id],R=D.uniforms,O=D.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let L=0,k=R.length;L<k;L++){const z=Array.isArray(R[L])?R[L]:[R[L]];for(let E=0,T=z.length;E<T;E++){const U=z[E];if(y(U,L,E,O)===!0){const j=U.__offset,Z=Array.isArray(U.value)?U.value:[U.value];let le=0;for(let pe=0;pe<Z.length;pe++){const re=Z[pe],_e=w(re);typeof re=="number"||typeof re=="boolean"?(U.__data[0]=re,s.bufferSubData(s.UNIFORM_BUFFER,j+le,U.__data)):re.isMatrix3?(U.__data[0]=re.elements[0],U.__data[1]=re.elements[1],U.__data[2]=re.elements[2],U.__data[3]=0,U.__data[4]=re.elements[3],U.__data[5]=re.elements[4],U.__data[6]=re.elements[5],U.__data[7]=0,U.__data[8]=re.elements[6],U.__data[9]=re.elements[7],U.__data[10]=re.elements[8],U.__data[11]=0):(re.toArray(U.__data,le),le+=_e.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,j,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(D,N,R,O){const L=D.value,k=N+"_"+R;if(O[k]===void 0)return typeof L=="number"||typeof L=="boolean"?O[k]=L:O[k]=L.clone(),!0;{const z=O[k];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return O[k]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function b(D){const N=D.uniforms;let R=0;const O=16;for(let k=0,z=N.length;k<z;k++){const E=Array.isArray(N[k])?N[k]:[N[k]];for(let T=0,U=E.length;T<U;T++){const j=E[T],Z=Array.isArray(j.value)?j.value:[j.value];for(let le=0,pe=Z.length;le<pe;le++){const re=Z[le],_e=w(re),H=R%O,q=H%_e.boundary,de=H+q;R+=q,de!==0&&O-de<_e.storage&&(R+=O-de),j.__data=new Float32Array(_e.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=R,R+=_e.storage}}}const L=R%O;return L>0&&(R+=O-L),D.__size=R,D.__cache={},this}function w(D){const N={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(N.boundary=4,N.storage=4):D.isVector2?(N.boundary=8,N.storage=8):D.isVector3||D.isColor?(N.boundary=16,N.storage=12):D.isVector4?(N.boundary=16,N.storage=16):D.isMatrix3?(N.boundary=48,N.storage=48):D.isMatrix4?(N.boundary=64,N.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),N}function M(D){const N=D.target;N.removeEventListener("dispose",M);const R=c.indexOf(N.__bindingPointIndex);c.splice(R,1),s.deleteBuffer(a[N.id]),delete a[N.id],delete l[N.id]}function g(){for(const D in a)s.deleteBuffer(a[D]);c=[],a={},l={}}return{bind:f,update:p,dispose:g}}class zw{constructor(e={}){const{canvas:t=Cy(),context:r=null,depth:a=!0,stencil:l=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:x=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=c;const b=new Uint32Array(4),w=new Int32Array(4);let M=null,g=null;const D=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$n,this.toneMapping=Lr,this.toneMappingExposure=1;const R=this;let O=!1,L=0,k=0,z=null,E=-1,T=null;const U=new qt,j=new qt;let Z=null;const le=new xt(0);let pe=0,re=t.width,_e=t.height,H=1,q=null,de=null;const B=new qt(0,0,re,_e),Q=new qt(0,0,re,_e);let ee=!1;const X=new Hh;let se=!1,ae=!1;const he=new zt,Se=new zt,Pe=new J,Ge=new qt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function pt(){return z===null?H:1}let W=r;function ve(P,Y){return t.getContext(P,Y)}try{const P={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cc}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",ze,!1),W===null){const Y="webgl2";if(W=ve(Y,P),W===null)throw ve(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ee,Re,be,Ye,Ie,I,A,te,ge,ye,me,We,ke,je,ut,Te,Ve,it,st,$e,yt,ht,Lt,$;function Ue(){Ee=new GM(W),Ee.init(),ht=new Rw(W,Ee),Re=new OM(W,Ee,e,ht),be=new Tw(W,Ee),Re.reverseDepthBuffer&&S&&be.buffers.depth.setReversed(!0),Ye=new $M(W),Ie=new dw,I=new Aw(W,Ee,be,Ie,Re,ht,Ye),A=new BM(R),te=new HM(R),ge=new e1(W),Lt=new UM(W,ge),ye=new WM(W,ge,Ye,Lt),me=new YM(W,ye,ge,Ye),st=new qM(W,Re,I),Te=new zM(Ie),We=new uw(R,A,te,Ee,Re,Lt,Te),ke=new Fw(R,Ie),je=new fw,ut=new vw(Ee),it=new kM(R,A,te,be,me,y,f),Ve=new ww(R,me,Re),$=new Ow(W,Ye,Re,be),$e=new FM(W,Ee,Ye),yt=new XM(W,Ee,Ye),Ye.programs=We.programs,R.capabilities=Re,R.extensions=Ee,R.properties=Ie,R.renderLists=je,R.shadowMap=Ve,R.state=be,R.info=Ye}Ue();const fe=new kw(R,W);this.xr=fe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const P=Ee.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ee.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P!==void 0&&(H=P,this.setSize(re,_e,!1))},this.getSize=function(P){return P.set(re,_e)},this.setSize=function(P,Y,ce=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}re=P,_e=Y,t.width=Math.floor(P*H),t.height=Math.floor(Y*H),ce===!0&&(t.style.width=P+"px",t.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(re*H,_e*H).floor()},this.setDrawingBufferSize=function(P,Y,ce){re=P,_e=Y,H=ce,t.width=Math.floor(P*ce),t.height=Math.floor(Y*ce),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(U)},this.getViewport=function(P){return P.copy(B)},this.setViewport=function(P,Y,ce,ue){P.isVector4?B.set(P.x,P.y,P.z,P.w):B.set(P,Y,ce,ue),be.viewport(U.copy(B).multiplyScalar(H).round())},this.getScissor=function(P){return P.copy(Q)},this.setScissor=function(P,Y,ce,ue){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,Y,ce,ue),be.scissor(j.copy(Q).multiplyScalar(H).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(P){be.setScissorTest(ee=P)},this.setOpaqueSort=function(P){q=P},this.setTransparentSort=function(P){de=P},this.getClearColor=function(P){return P.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(P=!0,Y=!0,ce=!0){let ue=0;if(P){let K=!1;if(z!==null){const Le=z.texture.format;K=Le===Oh||Le===Fh||Le===Uh}if(K){const Le=z.texture.type,Ne=Le===nr||Le===ds||Le===uo||Le===da||Le===Ih||Le===kh,Je=it.getClearColor(),Ke=it.getClearAlpha(),lt=Je.r,dt=Je.g,Qe=Je.b;Ne?(b[0]=lt,b[1]=dt,b[2]=Qe,b[3]=Ke,W.clearBufferuiv(W.COLOR,0,b)):(w[0]=lt,w[1]=dt,w[2]=Qe,w[3]=Ke,W.clearBufferiv(W.COLOR,0,w))}else ue|=W.COLOR_BUFFER_BIT}Y&&(ue|=W.DEPTH_BUFFER_BIT),ce&&(ue|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),je.dispose(),ut.dispose(),Ie.dispose(),A.dispose(),te.dispose(),me.dispose(),Lt.dispose(),$.dispose(),We.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",ps),fe.removeEventListener("sessionend",ir),Ii.stop()};function xe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const P=Ye.autoReset,Y=Ve.enabled,ce=Ve.autoUpdate,ue=Ve.needsUpdate,K=Ve.type;Ue(),Ye.autoReset=P,Ve.enabled=Y,Ve.autoUpdate=ce,Ve.needsUpdate=ue,Ve.type=K}function ze(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ft(P){const Y=P.target;Y.removeEventListener("dispose",ft),Bt(Y)}function Bt(P){Jt(P),Ie.remove(P)}function Jt(P){const Y=Ie.get(P).programs;Y!==void 0&&(Y.forEach(function(ce){We.releaseProgram(ce)}),P.isShaderMaterial&&We.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,ce,ue,K,Le){Y===null&&(Y=Fe);const Ne=K.isMesh&&K.matrixWorld.determinant()<0,Je=xo(P,Y,ce,ue,K);be.setMaterial(ue,Ne);let Ke=ce.index,lt=1;if(ue.wireframe===!0){if(Ke=ye.getWireframeAttribute(ce),Ke===void 0)return;lt=2}const dt=ce.drawRange,Qe=ce.attributes.position;let wt=dt.start*lt,Dt=(dt.start+dt.count)*lt;Le!==null&&(wt=Math.max(wt,Le.start*lt),Dt=Math.min(Dt,(Le.start+Le.count)*lt)),Ke!==null?(wt=Math.max(wt,0),Dt=Math.min(Dt,Ke.count)):Qe!=null&&(wt=Math.max(wt,0),Dt=Math.min(Dt,Qe.count));const Et=Dt-wt;if(Et<0||Et===1/0)return;Lt.setup(K,ue,Je,ce,Ke);let fn,mt=$e;if(Ke!==null&&(fn=ge.get(Ke),mt=yt,mt.setIndex(fn)),K.isMesh)ue.wireframe===!0?(be.setLineWidth(ue.wireframeLinewidth*pt()),mt.setMode(W.LINES)):mt.setMode(W.TRIANGLES);else if(K.isLine){let nt=ue.linewidth;nt===void 0&&(nt=1),be.setLineWidth(nt*pt()),K.isLineSegments?mt.setMode(W.LINES):K.isLineLoop?mt.setMode(W.LINE_LOOP):mt.setMode(W.LINE_STRIP)}else K.isPoints?mt.setMode(W.POINTS):K.isSprite&&mt.setMode(W.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)mt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))mt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const nt=K._multiDrawStarts,di=K._multiDrawCounts,Rt=K._multiDrawCount,pn=Ke?ge.get(Ke).bytesPerElement:1,hi=Ie.get(ue).currentProgram.getUniforms();for(let Qt=0;Qt<Rt;Qt++)hi.setValue(W,"_gl_DrawID",Qt),mt.render(nt[Qt]/pn,di[Qt])}else if(K.isInstancedMesh)mt.renderInstances(wt,Et,K.count);else if(ce.isInstancedBufferGeometry){const nt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,di=Math.min(ce.instanceCount,nt);mt.renderInstances(wt,Et,di)}else mt.render(wt,Et)};function bt(P,Y,ce){P.transparent===!0&&P.side===oi&&P.forceSinglePass===!1?(P.side=zn,P.needsUpdate=!0,ms(P,Y,ce),P.side=Ir,P.needsUpdate=!0,ms(P,Y,ce),P.side=oi):ms(P,Y,ce)}this.compile=function(P,Y,ce=null){ce===null&&(ce=P),g=ut.get(ce),g.init(Y),N.push(g),ce.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),P!==ce&&P.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights();const ue=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Le=K.material;if(Le)if(Array.isArray(Le))for(let Ne=0;Ne<Le.length;Ne++){const Je=Le[Ne];bt(Je,ce,K),ue.add(Je)}else bt(Le,ce,K),ue.add(Le)}),N.pop(),g=null,ue},this.compileAsync=function(P,Y,ce=null){const ue=this.compile(P,Y,ce);return new Promise(K=>{function Le(){if(ue.forEach(function(Ne){Ie.get(Ne).currentProgram.isReady()&&ue.delete(Ne)}),ue.size===0){K(P);return}setTimeout(Le,10)}Ee.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Nn=null;function Mn(P){Nn&&Nn(P)}function ps(){Ii.stop()}function ir(){Ii.start()}const Ii=new D_;Ii.setAnimationLoop(Mn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(P){Nn=P,fe.setAnimationLoop(P),P===null?Ii.stop():Ii.start()},fe.addEventListener("sessionstart",ps),fe.addEventListener("sessionend",ir),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(Y),Y=fe.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,Y,z),g=ut.get(P,N.length),g.init(Y),N.push(g),Se.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),X.setFromProjectionMatrix(Se),ae=this.localClippingEnabled,se=Te.init(this.clippingPlanes,ae),M=je.get(P,D.length),M.init(),D.push(M),fe.enabled===!0&&fe.isPresenting===!0){const Le=R.xr.getDepthSensingMesh();Le!==null&&ki(Le,Y,-1/0,R.sortObjects)}ki(P,Y,0,R.sortObjects),M.finish(),R.sortObjects===!0&&M.sort(q,de),tt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,tt&&it.addToRenderList(M,P),this.info.render.frame++,se===!0&&Te.beginShadows();const ce=g.state.shadowsArray;Ve.render(ce,P,Y),se===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ue=M.opaque,K=M.transmissive;if(g.setupLights(),Y.isArrayCamera){const Le=Y.cameras;if(K.length>0)for(let Ne=0,Je=Le.length;Ne<Je;Ne++){const Ke=Le[Ne];Or(ue,K,P,Ke)}tt&&it.render(P);for(let Ne=0,Je=Le.length;Ne<Je;Ne++){const Ke=Le[Ne];Fr(M,P,Ke,Ke.viewport)}}else K.length>0&&Or(ue,K,P,Y),tt&&it.render(P),Fr(M,P,Y);z!==null&&(I.updateMultisampleRenderTarget(z),I.updateRenderTargetMipmap(z)),P.isScene===!0&&P.onAfterRender(R,P,Y),Lt.resetDefaultState(),E=-1,T=null,N.pop(),N.length>0?(g=N[N.length-1],se===!0&&Te.setGlobalState(R.clippingPlanes,g.state.camera)):g=null,D.pop(),D.length>0?M=D[D.length-1]:M=null};function ki(P,Y,ce,ue){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)ce=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||X.intersectsSprite(P)){ue&&Ge.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Se);const Ne=me.update(P),Je=P.material;Je.visible&&M.push(P,Ne,Je,ce,Ge.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||X.intersectsObject(P))){const Ne=me.update(P),Je=P.material;if(ue&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ge.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ge.copy(Ne.boundingSphere.center)),Ge.applyMatrix4(P.matrixWorld).applyMatrix4(Se)),Array.isArray(Je)){const Ke=Ne.groups;for(let lt=0,dt=Ke.length;lt<dt;lt++){const Qe=Ke[lt],wt=Je[Qe.materialIndex];wt&&wt.visible&&M.push(P,Ne,wt,ce,Ge.z,Qe)}}else Je.visible&&M.push(P,Ne,Je,ce,Ge.z,null)}}const Le=P.children;for(let Ne=0,Je=Le.length;Ne<Je;Ne++)ki(Le[Ne],Y,ce,ue)}function Fr(P,Y,ce,ue){const K=P.opaque,Le=P.transmissive,Ne=P.transparent;g.setupLightsView(ce),se===!0&&Te.setGlobalState(R.clippingPlanes,ce),ue&&be.viewport(U.copy(ue)),K.length>0&&rr(K,Y,ce),Le.length>0&&rr(Le,Y,ce),Ne.length>0&&rr(Ne,Y,ce),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Or(P,Y,ce,ue){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ue.id]===void 0&&(g.state.transmissionRenderTarget[ue.id]=new hs(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?fo:nr,minFilter:Pr,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const Le=g.state.transmissionRenderTarget[ue.id],Ne=ue.viewport||U;Le.setSize(Ne.z,Ne.w);const Je=R.getRenderTarget();R.setRenderTarget(Le),R.getClearColor(le),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),tt&&it.render(ce);const Ke=R.toneMapping;R.toneMapping=Lr;const lt=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),g.setupLightsView(ue),se===!0&&Te.setGlobalState(R.clippingPlanes,ue),rr(P,ce,ue),I.updateMultisampleRenderTarget(Le),I.updateRenderTargetMipmap(Le),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Qe=0,wt=Y.length;Qe<wt;Qe++){const Dt=Y[Qe],Et=Dt.object,fn=Dt.geometry,mt=Dt.material,nt=Dt.group;if(mt.side===oi&&Et.layers.test(ue.layers)){const di=mt.side;mt.side=zn,mt.needsUpdate=!0,go(Et,ce,ue,fn,mt,nt),mt.side=di,mt.needsUpdate=!0,dt=!0}}dt===!0&&(I.updateMultisampleRenderTarget(Le),I.updateRenderTargetMipmap(Le))}R.setRenderTarget(Je),R.setClearColor(le,pe),lt!==void 0&&(ue.viewport=lt),R.toneMapping=Ke}function rr(P,Y,ce){const ue=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Le=P.length;K<Le;K++){const Ne=P[K],Je=Ne.object,Ke=Ne.geometry,lt=ue===null?Ne.material:ue,dt=Ne.group;Je.layers.test(ce.layers)&&go(Je,Y,ce,Ke,lt,dt)}}function go(P,Y,ce,ue,K,Le){P.onBeforeRender(R,Y,ce,ue,K,Le),P.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(R,Y,ce,ue,P,Le),K.transparent===!0&&K.side===oi&&K.forceSinglePass===!1?(K.side=zn,K.needsUpdate=!0,R.renderBufferDirect(ce,Y,ue,K,P,Le),K.side=Ir,K.needsUpdate=!0,R.renderBufferDirect(ce,Y,ue,K,P,Le),K.side=oi):R.renderBufferDirect(ce,Y,ue,K,P,Le),P.onAfterRender(R,Y,ce,ue,K,Le)}function ms(P,Y,ce){Y.isScene!==!0&&(Y=Fe);const ue=Ie.get(P),K=g.state.lights,Le=g.state.shadowsArray,Ne=K.state.version,Je=We.getParameters(P,K.state,Le,Y,ce),Ke=We.getProgramCacheKey(Je);let lt=ue.programs;ue.environment=P.isMeshStandardMaterial?Y.environment:null,ue.fog=Y.fog,ue.envMap=(P.isMeshStandardMaterial?te:A).get(P.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,lt===void 0&&(P.addEventListener("dispose",ft),lt=new Map,ue.programs=lt);let dt=lt.get(Ke);if(dt!==void 0){if(ue.currentProgram===dt&&ue.lightsStateVersion===Ne)return Ti(P,Je),dt}else Je.uniforms=We.getUniforms(P),P.onBeforeCompile(Je,R),dt=We.acquireProgram(Je,Ke),lt.set(Ke,dt),ue.uniforms=Je.uniforms;const Qe=ue.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Qe.clippingPlanes=Te.uniform),Ti(P,Je),ue.needsLights=_c(P),ue.lightsStateVersion=Ne,ue.needsLights&&(Qe.ambientLightColor.value=K.state.ambient,Qe.lightProbe.value=K.state.probe,Qe.directionalLights.value=K.state.directional,Qe.directionalLightShadows.value=K.state.directionalShadow,Qe.spotLights.value=K.state.spot,Qe.spotLightShadows.value=K.state.spotShadow,Qe.rectAreaLights.value=K.state.rectArea,Qe.ltc_1.value=K.state.rectAreaLTC1,Qe.ltc_2.value=K.state.rectAreaLTC2,Qe.pointLights.value=K.state.point,Qe.pointLightShadows.value=K.state.pointShadow,Qe.hemisphereLights.value=K.state.hemi,Qe.directionalShadowMap.value=K.state.directionalShadowMap,Qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Qe.spotShadowMap.value=K.state.spotShadowMap,Qe.spotLightMatrix.value=K.state.spotLightMatrix,Qe.spotLightMap.value=K.state.spotLightMap,Qe.pointShadowMap.value=K.state.pointShadowMap,Qe.pointShadowMatrix.value=K.state.pointShadowMatrix),ue.currentProgram=dt,ue.uniformsList=null,dt}function _o(P){if(P.uniformsList===null){const Y=P.currentProgram.getUniforms();P.uniformsList=Jl.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Ti(P,Y){const ce=Ie.get(P);ce.outputColorSpace=Y.outputColorSpace,ce.batching=Y.batching,ce.batchingColor=Y.batchingColor,ce.instancing=Y.instancing,ce.instancingColor=Y.instancingColor,ce.instancingMorph=Y.instancingMorph,ce.skinning=Y.skinning,ce.morphTargets=Y.morphTargets,ce.morphNormals=Y.morphNormals,ce.morphColors=Y.morphColors,ce.morphTargetsCount=Y.morphTargetsCount,ce.numClippingPlanes=Y.numClippingPlanes,ce.numIntersection=Y.numClipIntersection,ce.vertexAlphas=Y.vertexAlphas,ce.vertexTangents=Y.vertexTangents,ce.toneMapping=Y.toneMapping}function xo(P,Y,ce,ue,K){Y.isScene!==!0&&(Y=Fe),I.resetTextureUnits();const Le=Y.fog,Ne=ue.isMeshStandardMaterial?Y.environment:null,Je=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:pa,Ke=(ue.isMeshStandardMaterial?te:A).get(ue.envMap||Ne),lt=ue.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,dt=!!ce.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Qe=!!ce.morphAttributes.position,wt=!!ce.morphAttributes.normal,Dt=!!ce.morphAttributes.color;let Et=Lr;ue.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Et=R.toneMapping);const fn=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,mt=fn!==void 0?fn.length:0,nt=Ie.get(ue),di=g.state.lights;if(se===!0&&(ae===!0||P!==T)){const En=P===T&&ue.id===E;Te.setState(ue,P,En)}let Rt=!1;ue.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==di.state.version||nt.outputColorSpace!==Je||K.isBatchedMesh&&nt.batching===!1||!K.isBatchedMesh&&nt.batching===!0||K.isBatchedMesh&&nt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&nt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&nt.instancing===!1||!K.isInstancedMesh&&nt.instancing===!0||K.isSkinnedMesh&&nt.skinning===!1||!K.isSkinnedMesh&&nt.skinning===!0||K.isInstancedMesh&&nt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&nt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&nt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&nt.instancingMorph===!1&&K.morphTexture!==null||nt.envMap!==Ke||ue.fog===!0&&nt.fog!==Le||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Te.numPlanes||nt.numIntersection!==Te.numIntersection)||nt.vertexAlphas!==lt||nt.vertexTangents!==dt||nt.morphTargets!==Qe||nt.morphNormals!==wt||nt.morphColors!==Dt||nt.toneMapping!==Et||nt.morphTargetsCount!==mt)&&(Rt=!0):(Rt=!0,nt.__version=ue.version);let pn=nt.currentProgram;Rt===!0&&(pn=ms(ue,Y,K));let hi=!1,Qt=!1,Ci=!1;const Ft=pn.getUniforms(),Kn=nt.uniforms;if(be.useProgram(pn.program)&&(hi=!0,Qt=!0,Ci=!0),ue.id!==E&&(E=ue.id,Qt=!0),hi||T!==P){be.buffers.depth.getReversed()?(he.copy(P.projectionMatrix),Ry(he),Ny(he),Ft.setValue(W,"projectionMatrix",he)):Ft.setValue(W,"projectionMatrix",P.projectionMatrix),Ft.setValue(W,"viewMatrix",P.matrixWorldInverse);const Zn=Ft.map.cameraPosition;Zn!==void 0&&Zn.setValue(W,Pe.setFromMatrixPosition(P.matrixWorld)),Re.logarithmicDepthBuffer&&Ft.setValue(W,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Ft.setValue(W,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,Qt=!0,Ci=!0)}if(K.isSkinnedMesh){Ft.setOptional(W,K,"bindMatrix"),Ft.setOptional(W,K,"bindMatrixInverse");const En=K.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Ft.setValue(W,"boneTexture",En.boneTexture,I))}K.isBatchedMesh&&(Ft.setOptional(W,K,"batchingTexture"),Ft.setValue(W,"batchingTexture",K._matricesTexture,I),Ft.setOptional(W,K,"batchingIdTexture"),Ft.setValue(W,"batchingIdTexture",K._indirectTexture,I),Ft.setOptional(W,K,"batchingColorTexture"),K._colorsTexture!==null&&Ft.setValue(W,"batchingColorTexture",K._colorsTexture,I));const Ui=ce.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&st.update(K,ce,pn),(Qt||nt.receiveShadow!==K.receiveShadow)&&(nt.receiveShadow=K.receiveShadow,Ft.setValue(W,"receiveShadow",K.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Kn.envMap.value=Ke,Kn.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&Y.environment!==null&&(Kn.envMapIntensity.value=Y.environmentIntensity),Qt&&(Ft.setValue(W,"toneMappingExposure",R.toneMappingExposure),nt.needsLights&&vo(Kn,Ci),Le&&ue.fog===!0&&ke.refreshFogUniforms(Kn,Le),ke.refreshMaterialUniforms(Kn,ue,H,_e,g.state.transmissionRenderTarget[P.id]),Jl.upload(W,_o(nt),Kn,I)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Jl.upload(W,_o(nt),Kn,I),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Ft.setValue(W,"center",K.center),Ft.setValue(W,"modelViewMatrix",K.modelViewMatrix),Ft.setValue(W,"normalMatrix",K.normalMatrix),Ft.setValue(W,"modelMatrix",K.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){const En=ue.uniformsGroups;for(let Zn=0,Pn=En.length;Zn<Pn;Zn++){const yo=En[Zn];$.update(yo,pn),$.bind(yo,pn)}}return pn}function vo(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function _c(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(P,Y,ce){Ie.get(P.texture).__webglTexture=Y,Ie.get(P.depthTexture).__webglTexture=ce;const ue=Ie.get(P);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=ce===void 0,ue.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,Y){const ce=Ie.get(P);ce.__webglFramebuffer=Y,ce.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,ce=0){z=P,L=Y,k=ce;let ue=!0,K=null,Le=!1,Ne=!1;if(P){const Ke=Ie.get(P);if(Ke.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(W.FRAMEBUFFER,null),ue=!1;else if(Ke.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(Ke.__hasExternalTextures)I.rebindTextures(P,Ie.get(P.texture).__webglTexture,Ie.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Qe=P.depthTexture;if(Ke.__boundDepthTexture!==Qe){if(Qe!==null&&Ie.has(Qe)&&(P.width!==Qe.image.width||P.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}const lt=P.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(Ne=!0);const dt=Ie.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(dt[Y])?K=dt[Y][ce]:K=dt[Y],Le=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?K=Ie.get(P).__webglMultisampledFramebuffer:Array.isArray(dt)?K=dt[ce]:K=dt,U.copy(P.viewport),j.copy(P.scissor),Z=P.scissorTest}else U.copy(B).multiplyScalar(H).floor(),j.copy(Q).multiplyScalar(H).floor(),Z=ee;if(be.bindFramebuffer(W.FRAMEBUFFER,K)&&ue&&be.drawBuffers(P,K),be.viewport(U),be.scissor(j),be.setScissorTest(Z),Le){const Ke=Ie.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ke.__webglTexture,ce)}else if(Ne){const Ke=Ie.get(P.texture),lt=Y||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ke.__webglTexture,ce||0,lt)}E=-1},this.readRenderTargetPixels=function(P,Y,ce,ue,K,Le,Ne){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=Ie.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(Je=Je[Ne]),Je){be.bindFramebuffer(W.FRAMEBUFFER,Je);try{const Ke=P.texture,lt=Ke.format,dt=Ke.type;if(!Re.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-ue&&ce>=0&&ce<=P.height-K&&W.readPixels(Y,ce,ue,K,ht.convert(lt),ht.convert(dt),Le)}finally{const Ke=z!==null?Ie.get(z).__webglFramebuffer:null;be.bindFramebuffer(W.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(P,Y,ce,ue,K,Le,Ne){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=Ie.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(Je=Je[Ne]),Je){const Ke=P.texture,lt=Ke.format,dt=Ke.type;if(!Re.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=P.width-ue&&ce>=0&&ce<=P.height-K){be.bindFramebuffer(W.FRAMEBUFFER,Je);const Qe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Qe),W.bufferData(W.PIXEL_PACK_BUFFER,Le.byteLength,W.STREAM_READ),W.readPixels(Y,ce,ue,K,ht.convert(lt),ht.convert(dt),0);const wt=z!==null?Ie.get(z).__webglFramebuffer:null;be.bindFramebuffer(W.FRAMEBUFFER,wt);const Dt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Ay(W,Dt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Qe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Le),W.deleteBuffer(Qe),W.deleteSync(Dt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Y=null,ce=0){P.isTexture!==!0&&(io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1]);const ue=Math.pow(2,-ce),K=Math.floor(P.image.width*ue),Le=Math.floor(P.image.height*ue),Ne=Y!==null?Y.x:0,Je=Y!==null?Y.y:0;I.setTexture2D(P,0),W.copyTexSubImage2D(W.TEXTURE_2D,ce,0,0,Ne,Je,K,Le),be.unbindTexture()},this.copyTextureToTexture=function(P,Y,ce=null,ue=null,K=0){P.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,P=arguments[1],Y=arguments[2],K=arguments[3]||0,ce=null);let Le,Ne,Je,Ke,lt,dt,Qe,wt,Dt;const Et=P.isCompressedTexture?P.mipmaps[K]:P.image;ce!==null?(Le=ce.max.x-ce.min.x,Ne=ce.max.y-ce.min.y,Je=ce.isBox3?ce.max.z-ce.min.z:1,Ke=ce.min.x,lt=ce.min.y,dt=ce.isBox3?ce.min.z:0):(Le=Et.width,Ne=Et.height,Je=Et.depth||1,Ke=0,lt=0,dt=0),ue!==null?(Qe=ue.x,wt=ue.y,Dt=ue.z):(Qe=0,wt=0,Dt=0);const fn=ht.convert(Y.format),mt=ht.convert(Y.type);let nt;Y.isData3DTexture?(I.setTexture3D(Y,0),nt=W.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(I.setTexture2DArray(Y,0),nt=W.TEXTURE_2D_ARRAY):(I.setTexture2D(Y,0),nt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);const di=W.getParameter(W.UNPACK_ROW_LENGTH),Rt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),pn=W.getParameter(W.UNPACK_SKIP_PIXELS),hi=W.getParameter(W.UNPACK_SKIP_ROWS),Qt=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Et.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Et.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ke),W.pixelStorei(W.UNPACK_SKIP_ROWS,lt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,dt);const Ci=P.isDataArrayTexture||P.isData3DTexture,Ft=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Kn=Ie.get(P),Ui=Ie.get(Y),En=Ie.get(Kn.__renderTarget),Zn=Ie.get(Ui.__renderTarget);be.bindFramebuffer(W.READ_FRAMEBUFFER,En.__webglFramebuffer),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Pn=0;Pn<Je;Pn++)Ci&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ie.get(P).__webglTexture,K,dt+Pn),P.isDepthTexture?(Ft&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ie.get(Y).__webglTexture,K,Dt+Pn),W.blitFramebuffer(Ke,lt,Le,Ne,Qe,wt,Le,Ne,W.DEPTH_BUFFER_BIT,W.NEAREST)):Ft?W.copyTexSubImage3D(nt,K,Qe,wt,Dt+Pn,Ke,lt,Le,Ne):W.copyTexSubImage2D(nt,K,Qe,wt,Dt+Pn,Ke,lt,Le,Ne);be.bindFramebuffer(W.READ_FRAMEBUFFER,null),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ft?P.isDataTexture||P.isData3DTexture?W.texSubImage3D(nt,K,Qe,wt,Dt,Le,Ne,Je,fn,mt,Et.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(nt,K,Qe,wt,Dt,Le,Ne,Je,fn,Et.data):W.texSubImage3D(nt,K,Qe,wt,Dt,Le,Ne,Je,fn,mt,Et):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,K,Qe,wt,Le,Ne,fn,mt,Et.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,K,Qe,wt,Et.width,Et.height,fn,Et.data):W.texSubImage2D(W.TEXTURE_2D,K,Qe,wt,Le,Ne,fn,mt,Et);W.pixelStorei(W.UNPACK_ROW_LENGTH,di),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Rt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,pn),W.pixelStorei(W.UNPACK_SKIP_ROWS,hi),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Qt),K===0&&Y.generateMipmaps&&W.generateMipmap(nt),be.unbindTexture()},this.copyTextureToTexture3D=function(P,Y,ce=null,ue=null,K=0){return P.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ce=arguments[0]||null,ue=arguments[1]||null,P=arguments[2],Y=arguments[3],K=arguments[4]||0),io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Y,ce,ue,K)},this.initRenderTarget=function(P){Ie.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),be.unbindTexture()},this.resetState=function(){L=0,k=0,z=null,be.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}class sc extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class gc extends ga{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ac=new J,oc=new J,Cg=new zt,eo=new fc,Hl=new hc,Cd=new J,Ag=new J;class Bw extends un{constructor(e=new Bn,t=new gc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)ac.fromBufferAttribute(t,a-1),oc.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=ac.distanceTo(oc);e.setAttribute("lineDistance",new Yn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Hl.copy(r.boundingSphere),Hl.applyMatrix4(a),Hl.radius+=l,e.ray.intersectsSphere(Hl)===!1)return;Cg.copy(a).invert(),eo.copy(e.ray).applyMatrix4(Cg);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=this.isLineSegments?2:1,_=r.index,S=r.attributes.position;if(_!==null){const y=Math.max(0,c.start),b=Math.min(_.count,c.start+c.count);for(let w=y,M=b-1;w<M;w+=p){const g=_.getX(w),D=_.getX(w+1),N=Gl(this,e,eo,f,g,D);N&&t.push(N)}if(this.isLineLoop){const w=_.getX(b-1),M=_.getX(y),g=Gl(this,e,eo,f,w,M);g&&t.push(g)}}else{const y=Math.max(0,c.start),b=Math.min(S.count,c.start+c.count);for(let w=y,M=b-1;w<M;w+=p){const g=Gl(this,e,eo,f,w,w+1);g&&t.push(g)}if(this.isLineLoop){const w=Gl(this,e,eo,f,b-1,y);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Gl(s,e,t,r,a,l){const c=s.geometry.attributes.position;if(ac.fromBufferAttribute(c,a),oc.fromBufferAttribute(c,l),t.distanceSqToSegment(ac,oc,Cd,Ag)>r)return;Cd.applyMatrix4(s.matrixWorld);const f=e.ray.origin.distanceTo(Cd);if(!(f<e.near||f>e.far))return{distance:f,point:Ag.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Rg=new J,Ng=new J;class Wh extends Bw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let a=0,l=t.count;a<l;a+=2)Rg.fromBufferAttribute(t,a),Ng.fromBufferAttribute(t,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+Rg.distanceTo(Ng);e.setAttribute("lineDistance",new Yn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ad extends Rn{constructor(e,t,r,a,l,c,d,f,p,_,x,S){super(null,c,d,f,p,_,a,l,x,S),this.isCompressedTexture=!0,this.image={width:t,height:r},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class z_ extends ga{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=M_,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class B_ extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class jw extends B_{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Rd=new zt,Pg=new J,Dg=new J;class Vw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hh,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;Pg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pg),Dg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dg),t.updateMatrixWorld(),Rd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Rd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Hw extends Vw{constructor(){super(new L_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nd extends B_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Hw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Xh="\\[\\]\\.:\\/",Gw=new RegExp("["+Xh+"]","g"),$h="[^"+Xh+"]",Ww="[^"+Xh.replace("\\.","")+"]",Xw=/((?:WC+[\/:])*)/.source.replace("WC",$h),$w=/(WCOD+)?/.source.replace("WCOD",Ww),qw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),Yw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),Kw=new RegExp("^"+Xw+$w+qw+Yw+"$"),Zw=["material","materials","bones","map"];class Jw{constructor(e,t,r){const a=r||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();const r=this._targetGroup.nCachedObjects_,a=this._bindings[r];a!==void 0&&a.getValue(e,t)}setValue(e,t){const r=this._bindings;for(let a=this._targetGroup.nCachedObjects_,l=r.length;a!==l;++a)r[a].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}}class Pt{constructor(e,t,r){this.path=t,this.parsedPath=r||Pt.parseTrackName(t),this.node=Pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,r){return e&&e.isAnimationObjectGroup?new Pt.Composite(e,t,r):new Pt(e,t,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gw,"")}static parseTrackName(e){const t=Kw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const r={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){const l=r.nodeName.substring(a+1);Zw.indexOf(l)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=l)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const r=e.skeleton.getBoneByName(t);if(r!==void 0)return r}if(e.children){const r=function(l){for(let c=0;c<l.length;c++){const d=l[c];if(d.name===t||d.uuid===t)return d;const f=r(d.children);if(f)return f}return null},a=r(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const r=this.resolvedProperty;for(let a=0,l=r.length;a!==l;++a)e[t++]=r[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const r=this.resolvedProperty;for(let a=0,l=r.length;a!==l;++a)r[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const r=this.resolvedProperty;for(let a=0,l=r.length;a!==l;++a)r[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const r=this.resolvedProperty;for(let a=0,l=r.length;a!==l;++a)r[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,r=t.objectName,a=t.propertyName;let l=t.propertyIndex;if(e||(e=Pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let p=t.objectIndex;switch(r){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let _=0;_<e.length;_++)if(e[_].name===p){p=_;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(p!==void 0){if(e[p]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[p]}}const c=e[a];if(c===void 0){const p=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+p+"."+a+" but it wasn't found.",e);return}let d=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?d=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(d=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(l!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[l]!==void 0&&(l=e.morphTargetDictionary[l])}f=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=l}else c.fromArray!==void 0&&c.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(f=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=a;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Pt.Composite=Jw;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Lg=new zt;class Qw{constructor(e,t,r=0,a=1/0){this.ray=new fc(e,t),this.near=r,this.far=a,this.camera=null,this.layers=new jh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lg),this}intersectObject(e,t=!0,r=[]){return wh(e,this,r,t),r.sort(Ig),r}intersectObjects(e,t=!0,r=[]){for(let a=0,l=e.length;a<l;a++)wh(e[a],this,r,t);return r.sort(Ig),r}}function Ig(s,e){return s.distance-e.distance}function wh(s,e,t,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let c=0,d=l.length;c<d;c++)wh(l[c],e,t,!0)}}class kg{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Sn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class eb extends Wh{constructor(e=10,t=10,r=4473924,a=8947848){r=new xt(r),a=new xt(a);const l=t/2,c=e/t,d=e/2,f=[],p=[];for(let S=0,y=0,b=-d;S<=t;S++,b+=c){f.push(-d,0,b,d,0,b),f.push(b,0,-d,b,0,d);const w=S===l?r:a;w.toArray(p,y),y+=3,w.toArray(p,y),y+=3,w.toArray(p,y),y+=3,w.toArray(p,y),y+=3}const _=new Bn;_.setAttribute("position",new Yn(f,3)),_.setAttribute("color",new Yn(p,3));const x=new gc({vertexColors:!0,toneMapped:!1});super(_,x),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class tb extends Wh{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],r=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],a=new Bn;a.setAttribute("position",new Yn(t,3)),a.setAttribute("color",new Yn(r,3));const l=new gc({vertexColors:!0,toneMapped:!1});super(a,l),this.type="AxesHelper"}setColors(e,t,r){const a=new xt,l=this.geometry.attributes.color.array;return a.set(e),a.toArray(l,0),a.toArray(l,3),a.set(t),a.toArray(l,6),a.toArray(l,9),a.set(r),a.toArray(l,12),a.toArray(l,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class nb extends fs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cc);const Ug={type:"change"},qh={type:"start"},j_={type:"end"},Wl=new fc,Fg=new Zi,ib=Math.cos(70*ic.DEG2RAD),nn=new J,On=2*Math.PI,Ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Pd=1e-6;class rb extends nb{constructor(e,t=null){super(e,t),this.state=Ut.NONE,this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ia.ROTATE,MIDDLE:ia.DOLLY,RIGHT:ia.PAN},this.touches={ONE:ea.ROTATE,TWO:ea.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new kr,this._lastTargetPosition=new J,this._quat=new kr().setFromUnitVectors(e.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kg,this._sphericalDelta=new kg,this._scale=1,this._panOffset=new J,this._rotateStart=new gt,this._rotateEnd=new gt,this._rotateDelta=new gt,this._panStart=new gt,this._panEnd=new gt,this._panDelta=new gt,this._dollyStart=new gt,this._dollyEnd=new gt,this._dollyDelta=new gt,this._dollyDirection=new J,this._mouse=new gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ab.bind(this),this._onPointerDown=sb.bind(this),this._onPointerUp=ob.bind(this),this._onContextMenu=pb.bind(this),this._onMouseWheel=ub.bind(this),this._onKeyDown=db.bind(this),this._onTouchStart=hb.bind(this),this._onTouchMove=fb.bind(this),this._onMouseDown=lb.bind(this),this._onMouseMove=cb.bind(this),this._interceptControlDown=mb.bind(this),this._interceptControlUp=gb.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ug),this.update(),this.state=Ut.NONE}update(e=null){const t=this.object.position;nn.copy(t).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===Ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=On:r>Math.PI&&(r-=On),a<-Math.PI?a+=On:a>Math.PI&&(a-=On),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=c!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),t.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const d=nn.length();c=this._clampDistance(d*this._scale);const f=d-c;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),l=!!f}else if(this.object.isOrthographicCamera){const d=new J(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=f!==this.object.zoom;const p=new J(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),c=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Wl.origin.copy(this.object.position),Wl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wl.direction))<ib?this.object.lookAt(this.target):(Fg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wl.intersectPlane(Fg,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Pd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Pd||this._lastTargetPosition.distanceToSquared(this.target)>Pd?(this.dispatchEvent(Ug),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nn.setFromMatrixColumn(t,0),nn.multiplyScalar(-e),this._panOffset.add(nn)}_panUp(e,t){this.screenSpacePanning===!0?nn.setFromMatrixColumn(t,1):(nn.setFromMatrixColumn(t,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(e),this._panOffset.add(nn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;nn.copy(a).sub(this.target);let l=nn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),a=e-r.left,l=t-r.top,c=r.width,d=r.height;this._mouse.x=a/c*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(r,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),a=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(c,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new gt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function sb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function ab(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function ob(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(j_),this.state=Ut.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function lb(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ia.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ut.DOLLY;break;case ia.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ut.ROTATE}break;case ia.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ut.PAN}break;default:this.state=Ut.NONE}this.state!==Ut.NONE&&this.dispatchEvent(qh)}function cb(s){switch(this.state){case Ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function ub(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ut.NONE||(s.preventDefault(),this.dispatchEvent(qh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(j_))}function db(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function hb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case ea.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Ut.TOUCH_ROTATE;break;case ea.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Ut.TOUCH_PAN;break;default:this.state=Ut.NONE}break;case 2:switch(this.touches.TWO){case ea.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ut.TOUCH_DOLLY_PAN;break;case ea.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ut.TOUCH_DOLLY_ROTATE;break;default:this.state=Ut.NONE}break;default:this.state=Ut.NONE}this.state!==Ut.NONE&&this.dispatchEvent(qh)}function fb(s){switch(this._trackPointer(s),this.state){case Ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ut.NONE}}function pb(s){this.enabled!==!1&&s.preventDefault()}function mb(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gb(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const is={aluminum:{label:"6061 铝合金",density:2.7,color:12109012,metalness:.72,roughness:.28},steel:{label:"304 不锈钢",density:7.93,color:10134706,metalness:.85,roughness:.22},anodized:{label:"阳极氧化蓝",density:2.7,color:3900150,metalness:.62,roughness:.3},abs:{label:"ABS 工程塑料",density:1.05,color:14870768,metalness:.08,roughness:.45},brass:{label:"H62 黄铜",density:8.43,color:13935432,metalness:.82,roughness:.25}},_b=we.forwardRef(function({buildResult:e,isBuilding:t,materialKey:r,onMaterialChange:a,onQuickAction:l},c){const d=we.useRef(null),f=we.useRef(null),[p,_]=we.useState("shaded_edges"),[x,S]=we.useState(!1),[y,b]=we.useState("Z"),[w,M]=we.useState(100),[g,D]=we.useState(0),[N,R]=we.useState(!1),[O,L]=we.useState({}),[k,z]=we.useState(null),[E,T]=we.useState(null),[U,j]=we.useState(!1);we.useEffect(()=>{const ee=d.current;if(!ee)return;const X=new sc;X.background=null;const se=new ai(40,ee.clientWidth/Math.max(1,ee.clientHeight),.5,2e4);se.up.set(0,0,1),se.position.set(160,-160,125);const ae=new zw({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});ae.setPixelRatio(Math.min(window.devicePixelRatio,2)),ae.setSize(ee.clientWidth,ee.clientHeight),ae.localClippingEnabled=!0,ae.toneMapping=c_,ae.toneMappingExposure=1.15,ee.appendChild(ae.domElement);const he=new rb(se,ae.domElement);he.enableDamping=!0,he.dampingFactor=.08,he.screenSpacePanning=!0;const Se=new jw(14742270,1976635,1.1);Se.position.set(0,0,1e3),X.add(Se);const Pe=new Nd(16777215,1.85);Pe.position.set(600,-520,900),X.add(Pe);const Ge=new Nd(9684477,.95);Ge.position.set(-600,480,450),X.add(Ge);const Fe=new Nd(16317180,.72);Fe.position.set(0,700,-250),X.add(Fe);const tt=new ls;X.add(tt);const pt=ge=>{for(;tt.children.length;){const We=tt.children[0];tt.remove(We),We.geometry?.dispose(),We.material?.dispose()}const ye=new eb(ge,24,3359061,1976635);ye.rotation.x=Math.PI/2,tt.add(ye);const me=new tb(ge*.16);tt.add(me)};pt(300);const W=new ls;X.add(W);const ve=new Zi(new J(0,0,-1),99999),Ee=new Qw,Re=new gt;let be={x:0,y:0};const Ye=ge=>{be={x:ge.clientX,y:ge.clientY}},Ie=ge=>{if(Math.hypot(ge.clientX-be.x,ge.clientY-be.y)>5)return;const me=f.current;if(!me?.partNodes?.length)return;const We=ae.domElement.getBoundingClientRect();Re.x=(ge.clientX-We.left)/We.width*2-1,Re.y=-((ge.clientY-We.top)/We.height)*2+1,Ee.setFromCamera(Re,se);const ke=me.partNodes.filter(ut=>ut.group.visible).map(ut=>ut.solidMesh),je=Ee.intersectObjects(ke,!1);if(je.length>0){const ut=je[0],Te=me.partNodes.find(Ve=>Ve.solidMesh===ut.object);if(Te){if(T(Te.meta.name),Te.faceGroups?.length&&Te.faceInfos?.length){const Ve=ut.faceIndex*3,it=Te.faceGroups.find(st=>Ve>=st.start&&Ve<st.start+st.count);if(it&&Te.faceInfos[it.faceId]){z(Te.faceInfos[it.faceId]),le(me,Te,it);return}}z(null),Z(me);return}}z(null),T(null),Z(me)};ae.domElement.addEventListener("pointerdown",Ye),ae.domElement.addEventListener("pointerup",Ie);let I=0;const A=()=>{I=requestAnimationFrame(A),he.update(),ae.render(X,se)};A();const te=new ResizeObserver(()=>{if(!ee)return;const ge=ee.clientWidth,ye=Math.max(1,ee.clientHeight);se.aspect=ge/ye,se.updateProjectionMatrix(),ae.setSize(ge,ye)});return te.observe(ee),f.current={scene:X,camera:se,renderer:ae,controls:he,modelGroup:W,clipPlane:ve,makeGrid:pt,partNodes:[],highlightMesh:null,bbox:null,lastGridSpan:300},()=>{cancelAnimationFrame(I),te.disconnect(),ae.domElement.removeEventListener("pointerdown",Ye),ae.domElement.removeEventListener("pointerup",Ie),he.dispose(),ae.dispose(),ae.domElement.parentNode===ee&&ee.removeChild(ae.domElement)}},[]);function Z(ee){ee.highlightMesh&&(ee.highlightMesh.parent?.remove(ee.highlightMesh),ee.highlightMesh.geometry.dispose(),ee.highlightMesh.material.dispose(),ee.highlightMesh=null)}function le(ee,X,se){Z(ee);const ae=X.solidMesh.geometry,he=ae.getIndex(),Se=ae.getAttribute("position"),Pe=ae.getAttribute("normal");if(!he)return;const Ge=[];for(let W=se.start;W<se.start+se.count;W++)Ge.push(he.getX(W));const Fe=new Bn;Fe.setAttribute("position",Se),Fe.setAttribute("normal",Pe),Fe.setIndex(Ge);const tt=new Vh({color:3718648,transparent:!0,opacity:.45,side:oi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),pt=new ci(Fe,tt);X.group.add(pt),ee.highlightMesh=pt}function pe(ee="iso"){const X=f.current;if(!X||!X.bbox)return;const{min:se,max:ae}=X.bbox,he=new J((se[0]+ae[0])/2,(se[1]+ae[1])/2,(se[2]+ae[2])/2),Pe=Math.max(ae[0]-se[0],ae[1]-se[1],ae[2]-se[2],20)*1.95,Ge={iso:new J(1,-1.15,.72),front:new J(0,-1,.001),back:new J(0,1,.001),right:new J(1,0,.001),left:new J(-1,0,.001),top:new J(.001,-.001,1)},Fe=(Ge[ee]||Ge.iso).clone().normalize();X.camera.position.copy(he).addScaledVector(Fe,Pe),X.controls.target.copy(he),X.controls.update()}we.useImperativeHandle(c,()=>({fitCamera:pe,captureSnapshot:()=>{const ee=f.current;return ee?(ee.renderer.render(ee.scene,ee.camera),ee.renderer.domElement.toDataURL("image/png")):null},captureSixViews:()=>{const ee=f.current;if(!ee||!ee.bbox)return[];const{renderer:X,scene:se,camera:ae,controls:he,bbox:Se}=ee,Pe=ae.position.clone(),Ge=he.target.clone(),{min:Fe,max:tt}=Se,pt=new J((Fe[0]+tt[0])/2,(Fe[1]+tt[1])/2,(Fe[2]+tt[2])/2),ve=Math.max(tt[0]-Fe[0],tt[1]-Fe[1],tt[2]-Fe[2],20)*2,Ee=[{key:"FTL",label:"Front-Top-Left",dir:[-1,-1,.85]},{key:"BBR",label:"Back-Bottom-Right",dir:[1,1,-.75]},{key:"BTL",label:"Back-Top-Left",dir:[-1,1,.85]},{key:"FBR",label:"Front-Bottom-Right",dir:[1,-1,-.75]},{key:"TOP",label:"Top View",dir:[.001,-.001,1]},{key:"RIGHT",label:"Right View",dir:[1,0,.001]}],Re=se.background;se.background=new xt(988970);const be=Ee.map(Ye=>{const Ie=new J(...Ye.dir).normalize();return ae.position.copy(pt).addScaledVector(Ie,ve),ae.lookAt(pt),X.render(se,ae),{key:Ye.key,label:Ye.label,dataUrl:X.domElement.toDataURL("image/jpeg",.82)}});return se.background=Re,ae.position.copy(Pe),he.target.copy(Ge),he.update(),X.render(se,ae),be}})),we.useEffect(()=>{const ee=f.current;if(!ee||!e)return;Z(ee);for(const Fe of ee.partNodes)ee.modelGroup.remove(Fe.group),Fe.solidMesh.geometry.dispose(),Fe.solidMesh.material.dispose(),Fe.edgeLines&&(Fe.edgeLines.geometry.dispose(),Fe.edgeLines.material.dispose());ee.partNodes=[];const X=e.parts?.length?e.parts:e.mesh?[{id:"part_0",name:"Main_Body",color:null,mesh:e.mesh,edges:e.edges,faceInfos:e.faceInfos,center:[0,0,0]}]:[],se=is[r]||is.aluminum,ae=e.metrics?.bbox,he=ae?[(ae.min[0]+ae.max[0])/2,(ae.min[1]+ae.max[1])/2,(ae.min[2]+ae.max[2])/2]:[0,0,0],Se=ae?Math.max(ae.x,ae.y,ae.z,40):100,Pe=Se>800?2800:Se>300?1400:300;ee.lastGridSpan!==Pe&&(ee.makeGrid(Pe),ee.lastGridSpan=Pe);const Ge=X.map(Fe=>{const tt=new ls,pt=new Bn;pt.setAttribute("position",new Ht(Fe.mesh.vertices,3)),pt.setAttribute("normal",new Ht(Fe.mesh.normals,3)),pt.setIndex(new Ht(Fe.mesh.triangles,1));const W=!!Fe.color,ve=W?new xt(Fe.color):new xt(se.color),Ee=new z_({color:ve,metalness:W?.38:se.metalness,roughness:W?.42:se.roughness,side:oi,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,clippingPlanes:x?[ee.clipPlane]:[],wireframe:p==="wireframe",transparent:p==="xray",opacity:p==="xray"?.35:1}),Re=new ci(pt,Ee);tt.add(Re);let be=null;if(Fe.edges?.lines?.length){const Ie=new Bn;Ie.setAttribute("position",new Ht(Fe.edges.lines,3));const I=new gc({color:p==="xray"?3718648:724759,transparent:!0,opacity:p==="shaded"?0:.62,clippingPlanes:x?[ee.clipPlane]:[]});be=new Wh(Ie,I),tt.add(be)}let Ye=[0,0,0];if(Array.isArray(Fe.explodeDir)&&Fe.explodeDir.length===3)Ye=Fe.explodeDir;else if(X.length>1&&Fe.center){const Ie=Fe.center[0]-he[0],I=Fe.center[1]-he[1],A=Fe.center[2]-he[2],te=Math.hypot(Ie,I,A)||1;Ye=[Ie/te,I/te,A/te]}return ee.modelGroup.add(tt),{id:Fe.id,meta:Fe,group:tt,solidMesh:Re,edgeLines:be,hasPartColor:W,explodeVec:Ye,explodeScale:Se*.28,faceGroups:Fe.mesh.faceGroups||[],faceInfos:Fe.faceInfos||[]}});ee.partNodes=Ge,ee.bbox=ae||null,z(null),T(null),L({})},[e]),we.useEffect(()=>{const ee=f.current;if(!ee)return;if(ee.bbox&&x){const he=y==="X"?0:y==="Y"?1:2,Se=ee.bbox.min[he],Pe=ee.bbox.max[he],Ge=Se+(Pe-Se)*w/100,Fe=y==="X"?new J(-1,0,0):y==="Y"?new J(0,-1,0):new J(0,0,-1);ee.clipPlane.set(Fe,Ge)}const X=x?[ee.clipPlane]:[],se=is[r]||is.aluminum,ae=g/100;for(const he of ee.partNodes){he.group.visible=!O[he.id],he.group.position.set(he.explodeVec[0]*he.explodeScale*ae,he.explodeVec[1]*he.explodeScale*ae,he.explodeVec[2]*he.explodeScale*ae);const Se=he.solidMesh.material;if(he.hasPartColor||(Se.color.setHex(se.color),Se.metalness=se.metalness,Se.roughness=se.roughness),Se.wireframe=p==="wireframe",Se.transparent=p==="xray",Se.opacity=p==="xray"?.35:1,Se.clippingPlanes=X,Se.needsUpdate=!0,he.edgeLines){const Pe=he.edgeLines.material;Pe.color.setHex(p==="xray"?3718648:724759),Pe.opacity=p==="shaded"?0:.62,Pe.clippingPlanes=X,Pe.needsUpdate=!0}}},[p,r,x,y,w,g,O,e]);const re=e?.metrics,_e=e?.parts||[],H=_e.length>1,q=is[r]||is.aluminum,de=re?(re.volumeCm3*q.density/1e3).toFixed(2):"--",B=re?(re.volumeCm3*q.density).toFixed(1):"--",Q=()=>{k?.qlSuggestion&&(navigator.clipboard?.writeText(k.qlSuggestion),j(!0),setTimeout(()=>j(!1),1200))};return h.jsxs("div",{className:"viewport-container",children:[h.jsx("div",{ref:d,style:{width:"100%",height:"100%"}}),h.jsxs("div",{className:"viewport-toolbar",children:[h.jsxs("button",{className:`btn btn-xs ${p==="shaded_edges"?"btn-active":"btn-ghost"}`,onClick:()=>_("shaded_edges"),children:[h.jsx(Ud,{size:12})," 着色+边线"]}),h.jsx("button",{className:`btn btn-xs ${p==="shaded"?"btn-active":"btn-ghost"}`,onClick:()=>_("shaded"),children:"实体"}),h.jsxs("button",{className:`btn btn-xs ${p==="xray"?"btn-active":"btn-ghost"}`,onClick:()=>_("xray"),children:[h.jsx(Od,{size:12})," 透视"]}),h.jsxs("button",{className:`btn btn-xs ${p==="wireframe"?"btn-active":"btn-ghost"}`,onClick:()=>_("wireframe"),children:[h.jsx(Rh,{size:12})," 线框"]}),h.jsxs("button",{className:`btn btn-xs ${x?"btn-active":"btn-ghost"}`,onClick:()=>S(ee=>!ee),children:[h.jsx(tv,{size:12})," 剖切"]}),H&&h.jsxs(h.Fragment,{children:[h.jsxs("button",{className:`btn btn-xs ${N?"btn-active":"btn-ghost"}`,onClick:()=>R(ee=>!ee),title:"查看与隐藏/显示装配体子零件",children:[h.jsx(Wx,{size:12})," 零件树 (",_e.length,")"]}),h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,padding:"0 6px",borderLeft:"1px solid var(--border)"},children:[h.jsx(jx,{size:12,style:{color:"var(--accent)"}}),h.jsx("span",{style:{fontSize:11,color:"var(--text-2)"},children:"爆炸图"}),h.jsx("input",{type:"range",min:0,max:100,value:g,onChange:ee=>D(Number(ee.target.value)),className:"param-slider",style:{width:76}}),h.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:10.5,minWidth:28},children:[g,"%"]})]})]}),!H&&h.jsx("select",{className:"select",style:{width:108,padding:"2px 6px",fontSize:11},value:r,onChange:ee=>a(ee.target.value),children:Object.entries(is).map(([ee,X])=>h.jsx("option",{value:ee,children:X.label},ee))})]}),x&&h.jsxs("div",{className:"section-cut-bar",children:[h.jsx("span",{style:{fontSize:11,color:"var(--text-2)",fontWeight:600},children:"剖切轴"}),["X","Y","Z"].map(ee=>h.jsx("button",{className:`btn btn-xs ${y===ee?"btn-active":""}`,onClick:()=>b(ee),children:ee},ee)),h.jsx("input",{type:"range",min:5,max:100,value:w,onChange:ee=>M(Number(ee.target.value)),className:"param-slider",style:{width:120}}),h.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:11},children:[w,"%"]})]}),H&&N&&h.jsxs("div",{style:{position:"absolute",top:x?98:54,left:10,width:248,maxHeight:"60%",overflowY:"auto",background:"var(--glass)",backdropFilter:"blur(12px)",border:"1px solid var(--border-strong)",borderRadius:10,padding:8,zIndex:12,display:"flex",flexDirection:"column",gap:4},children:[h.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4},children:[h.jsxs("span",{style:{fontSize:11,fontWeight:700,color:"var(--text-1)"},children:["装配体零部件 BOM (",_e.length,")"]}),h.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>L({}),children:"全部显示"})]}),_e.map(ee=>{const X=!!O[ee.id];return h.jsxs("div",{onClick:()=>L(se=>({...se,[ee.id]:!se[ee.id]})),style:{display:"flex",alignItems:"center",gap:7,padding:"5px 7px",borderRadius:6,cursor:"pointer",background:E===ee.name?"var(--accent-dim)":"rgba(15,23,42,0.45)",opacity:X?.45:1,fontSize:11.5},children:[h.jsx("span",{style:{width:10,height:10,borderRadius:3,background:ee.color||"#94a3b8",flexShrink:0,border:"1px solid rgba(255,255,255,0.2)"}}),h.jsxs("div",{style:{flex:1,minWidth:0},children:[h.jsx("div",{style:{fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:ee.name}),h.jsxs("div",{style:{fontSize:10,color:"var(--text-2)"},children:[ee.material," · ",ee.bbox.x,"×",ee.bbox.y,"×",ee.bbox.z]})]}),X?h.jsx(Jg,{size:12}):h.jsx(Od,{size:12})]},ee.id)})]}),h.jsx("div",{className:"viewport-views",children:h.jsxs("div",{className:"view-btn-group",children:[[["iso","等轴"],["front","前视"],["top","俯视"],["right","右视"]].map(([ee,X])=>h.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>pe(ee),children:X},ee)),h.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>pe("iso"),title:"适配视图",children:h.jsx(t_,{size:12})})]})}),t&&h.jsx("div",{className:"building-overlay",children:h.jsxs("div",{className:"building-pill",children:[h.jsx(cs,{size:14,className:"spin",style:{color:"var(--accent)"}}),h.jsx("span",{children:"OpenCASCADE B-Rep 装配体内核重算中..."})]})}),h.jsxs("div",{className:"viewport-hud-bottom",children:[re&&h.jsxs("div",{className:"hud-card",children:[h.jsxs("div",{className:"hud-metric",children:[h.jsx("span",{className:"hud-metric-label",children:"整机包围盒 (mm)"}),h.jsxs("span",{className:"hud-metric-val",children:[re.bbox.x," × ",re.bbox.y," × ",re.bbox.z]})]}),h.jsxs("div",{className:"hud-metric",children:[h.jsx("span",{className:"hud-metric-label",children:H?"子零件 / 总体积":"体积 / 估算质量"}),h.jsx("span",{className:"hud-metric-val",children:H?`${re.partCount} 零件 · ${re.volumeCm3} cm³`:`${re.volumeCm3} cm³ · ${re.volumeCm3>500?`${de} kg`:`${B} g`}`})]}),h.jsxs("div",{className:"hud-metric",children:[h.jsx("span",{className:"hud-metric-label",children:"B-Rep 拓扑"}),h.jsxs("span",{className:"hud-metric-val",children:[re.faceCount," 面 · ",re.edgeCount," 边"]})]}),h.jsxs("div",{className:"hud-metric",children:[h.jsx("span",{className:"hud-metric-label",children:"流形 / 耗时"}),h.jsxs("span",{className:`hud-metric-val ${re.watertight?"ok":""}`,children:[re.watertight?"WT=OK":"OPEN"," · ",re.buildMs," ms"]})]})]}),E&&!k&&h.jsx("div",{className:"selection-pill",children:h.jsxs("span",{style:{fontSize:11.5,fontWeight:600,color:"#e0f2fe"},children:["已选中装配子零件：",E]})}),k&&h.jsxs("div",{className:"selection-pill",children:[h.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:2},children:[h.jsxs("div",{style:{fontSize:11.5,fontWeight:600,color:"#e0f2fe"},children:["选中 B-Rep 面 #",k.id," · ",k.geomType," (",k.area," mm²)"]}),h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[h.jsx("code",{style:{fontFamily:"var(--font-mono)",fontSize:11,color:"#7dd3fc"},children:k.qlSuggestion}),h.jsx("button",{className:"btn btn-xs",onClick:Q,children:U?h.jsx(Ch,{size:11}):h.jsx(Zg,{size:11})})]})]}),l&&h.jsxs("div",{style:{display:"flex",gap:4},children:[h.jsx("button",{className:"btn btn-xs btn-primary",onClick:()=>l("shell",k.primaryTag),children:"抽壳"}),h.jsx("button",{className:"btn btn-xs",onClick:()=>l("fillet",k.primaryTag),children:"倒圆角"}),h.jsx("button",{className:"btn btn-xs",onClick:()=>l("chamfer",k.primaryTag),children:"倒斜角"})]})]})]})]})}),Og={box:{label:"拉伸长方体 (Box)",props:{width:"60",depth:"40",height:"15",cornerRadius:"0",x:"0",y:"0",z:"0",operation:"union"}},cylinder:{label:"圆柱体 / 圆孔 (Cylinder)",props:{radius:"18",height:"20",x:"0",y:"0",z:"0",operation:"union"}},hole_pattern:{label:"阵列孔特征 (Hole Pattern)",props:{patternType:"radial",diameter:"8",count:"6",pcd:"70",cols:"2",rows:"2",spacingX:"40",spacingY:"26"}},shell:{label:"抽壳挖空 (Shell)",props:{face:"top",thickness:"2.5"}},fillet:{label:"语义倒圆角 (Fillet)",props:{selector:"top",radius:"2.0"}},chamfer:{label:"语义倒斜角 (Chamfer)",props:{selector:"top",distance:"1.5"}}};function xb({mode:s,onModeChange:e,params:t,onParamsChange:r,features:a,onFeaturesChange:l,onOpenSketch:c}){const[d,f]=we.useState("params"),[p,_]=we.useState(null),[x,S]=we.useState(!1),[y,b]=we.useState({key:"dim_a",label:"新尺寸",value:20,min:1,max:200,step:1,unit:"mm"}),[w,M]=we.useState("box"),g=(E,T)=>{const U=Number(T);if(!Number.isFinite(U))return;const j=t.map((Z,le)=>le===E?{...Z,value:U}:Z);r(j)},D=E=>{r(t.filter((T,U)=>U!==E))},N=()=>{const E=y.key.trim().replace(/[^a-zA-Z0-9_]/g,"_");!E||t.some(T=>T.key===E)||(r([...t,{...y,key:E,value:Number(y.value)||10,min:Number(y.min)||1,max:Number(y.max)||200,step:Number(y.step)||1}]),S(!1),b({key:`p_${t.length+1}`,label:"新参数",value:20,min:1,max:200,step:1,unit:"mm"}))},R=E=>{const T=Og[E];if(!T)return;const U={id:`feat_${Date.now()}`,name:T.label.split(" ")[0],type:E,suppressed:!1,props:{...T.props}},j=[...a,U];l(j),_(U.id),s!=="timeline"&&e("timeline")},O=(E,T,U)=>{l(a.map(j=>j.id===E?{...j,props:{...j.props,[T]:U}}:j))},L=E=>{l(a.map(T=>T.id===E?{...T,suppressed:!T.suppressed}:T))},k=E=>{l(a.filter(T=>T.id!==E)),p===E&&_(null)},z=(E,T)=>{const U=E+T;if(U<0||U>=a.length)return;const j=[...a];[j[E],j[U]]=[j[U],j[E]],l(j)};return h.jsxs("div",{className:"left-pane",children:[h.jsxs("div",{className:"panel-tabs",children:[h.jsxs("button",{className:`panel-tab ${d==="params"?"active":""}`,onClick:()=>f("params"),children:[h.jsx(r_,{size:13})," 参数变量 (",t.length,")"]}),h.jsxs("button",{className:`panel-tab ${d==="timeline"?"active":""}`,onClick:()=>f("timeline"),children:[h.jsx(Hx,{size:13})," 特征时间线 (",a.length,")"]})]}),d==="params"&&h.jsxs("div",{className:"panel-scroll",children:[h.jsxs("div",{className:"section-header",children:[h.jsx("span",{className:"section-title",children:"全局驱动参数 (Global Variables)"}),h.jsxs("button",{className:"btn btn-xs btn-primary",onClick:()=>S(E=>!E),children:[h.jsx(lo,{size:12})," 新增"]})]}),x&&h.jsxs("div",{className:"param-card",style:{borderColor:"var(--accent)"},children:[h.jsxs("div",{className:"feature-props",style:{marginTop:0,paddingTop:0,borderTop:"none"},children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"变量名 (代码引用)"}),h.jsx("input",{className:"input",value:y.key,onChange:E=>b({...y,key:E.target.value})})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"中文名称"}),h.jsx("input",{className:"input",value:y.label,onChange:E=>b({...y,label:E.target.value})})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"初始值"}),h.jsx("input",{type:"number",className:"input",value:y.value,onChange:E=>b({...y,value:E.target.value})})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"范围上限"}),h.jsx("input",{type:"number",className:"input",value:y.max,onChange:E=>b({...y,max:E.target.value})})]})]}),h.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:6,marginTop:8},children:[h.jsx("button",{className:"btn btn-xs",onClick:()=>S(!1),children:"取消"}),h.jsx("button",{className:"btn btn-xs btn-primary",onClick:N,children:"添加参数"})]})]}),t.length===0&&h.jsx("div",{style:{color:"var(--text-2)",fontSize:12,padding:"16px 6px",textAlign:"center"},children:"暂无全局参数，点击「新增」添加可实时拖动的驱动尺寸。"}),t.map((E,T)=>h.jsxs("div",{className:"param-card",children:[h.jsxs("div",{className:"param-row-top",children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0},children:[h.jsx("span",{className:"param-name",children:E.label||E.key}),h.jsx("span",{className:"param-key",children:E.key})]}),h.jsxs("div",{className:"param-input-wrap",children:[h.jsx("input",{type:"number",className:"param-num-input",value:E.value,step:E.step||1,onChange:U=>g(T,U.target.value)}),h.jsx("span",{className:"param-unit",children:E.unit==="cnt"?"个":E.unit||"mm"}),h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>D(T),title:"删除参数",children:h.jsx(co,{size:11})})]})]}),h.jsx("input",{type:"range",className:"param-slider",min:E.min??1,max:E.max??Math.max(200,E.value*2),step:E.step??1,value:E.value,onChange:U=>g(T,U.target.value)})]},E.key)),h.jsxs("div",{style:{marginTop:12,padding:10,borderRadius:"var(--radius-sm)",background:"rgba(56, 189, 248, 0.06)",border:"1px solid rgba(56, 189, 248, 0.2)",fontSize:11.5,color:"var(--text-2)",lineHeight:1.5},children:[h.jsx("strong",{style:{color:"var(--accent)"},children:"参数联动提示："}),"拖动滑块或输入数值后，OpenCASCADE B-Rep 实体会自动重算；导出 SolidWorks 方程式表（",h.jsx("code",{children:".txt"}),"）时将自动保留全部变量名与数值。"]})]}),d==="timeline"&&h.jsxs("div",{className:"panel-scroll",children:[h.jsxs("div",{className:"section-header",children:[h.jsx("span",{className:"section-title",children:"建模特征树 (FeatureManager)"}),h.jsxs("button",{className:"btn btn-xs btn-primary",onClick:c,children:[h.jsx(Nh,{size:12})," 2D 草图拉伸"]})]}),s!=="timeline"&&h.jsxs("div",{style:{padding:"8px 10px",marginBottom:10,borderRadius:"var(--radius-sm)",background:"var(--warn-dim)",border:"1px solid rgba(245, 158, 11, 0.35)",fontSize:11.5,display:"flex",alignItems:"center",justifyContent:"space-between",gap:6},children:[h.jsxs("span",{children:["当前处于 ",h.jsx("b",{children:s.toUpperCase()})," 代码驱动模式"]}),h.jsx("button",{className:"btn btn-xs btn-primary",onClick:()=>e("timeline"),children:"切回时间线驱动"})]}),h.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[h.jsx("select",{className:"select",value:w,onChange:E=>M(E.target.value),children:Object.entries(Og).map(([E,T])=>h.jsx("option",{value:E,children:T.label},E))}),h.jsxs("button",{className:"btn btn-sm btn-primary",onClick:()=>R(w),children:[h.jsx(lo,{size:13})," 添加"]})]}),a.length===0?h.jsxs("div",{style:{color:"var(--text-2)",fontSize:12,padding:18,textAlign:"center",border:"1px dashed var(--border)",borderRadius:8},children:["当前案例直接由右侧 ",h.jsx("b",{children:"ECIP 脚本"})," 定义高级特征（如放样/旋转/扫掠）。",h.jsx("br",{}),"你也可以点击上方「添加」或「2D 草图拉伸」从时间线开始构建零件。"]}):h.jsx("div",{className:"timeline-list",children:a.map((E,T)=>{const U=p===E.id;return h.jsxs("div",{className:`feature-item ${U?"selected":""} ${E.suppressed?"suppressed":""}`,children:[h.jsxs("div",{className:"feature-top",children:[h.jsxs("div",{className:"feature-title-wrap",onClick:()=>_(U?null:E.id),children:[h.jsx("span",{className:"feature-idx",children:T+1}),h.jsx("span",{className:"feature-name",children:E.name}),h.jsx("span",{className:"feature-type-tag",children:E.type})]}),h.jsxs("div",{className:"feature-actions",children:[h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>z(T,-1),title:"上移",children:h.jsx(zx,{size:12})}),h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>z(T,1),title:"下移",children:h.jsx(Ox,{size:12})}),h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>L(E.id),title:E.suppressed?"解除压缩":"压缩抑制",children:E.suppressed?h.jsx(Jg,{size:12}):h.jsx(Od,{size:12})}),h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>k(E.id),title:"删除",children:h.jsx(co,{size:12})})]})]}),U&&h.jsxs("div",{className:"feature-props",children:[(E.type==="box"||E.type==="cylinder"||E.type==="sketch_extrude")&&h.jsxs("div",{className:"prop-field full",children:[h.jsx("span",{className:"prop-label",children:"布尔运算"}),h.jsxs("select",{className:"select",value:E.props.operation||"union",onChange:j=>O(E.id,"operation",j.target.value),children:[h.jsx("option",{value:"union",children:"合并 / 凸台 (Union)"}),h.jsx("option",{value:"cut",children:"切除 / 挖孔 (Cut)"})]})]}),E.type==="box"&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"宽 X (表达式/mm)"}),h.jsx("input",{className:"input",value:E.props.width,onChange:j=>O(E.id,"width",j.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"深 Y (表达式/mm)"}),h.jsx("input",{className:"input",value:E.props.depth,onChange:j=>O(E.id,"depth",j.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"高 Z (表达式/mm)"}),h.jsx("input",{className:"input",value:E.props.height,onChange:j=>O(E.id,"height",j.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"四角圆角 R"}),h.jsx("input",{className:"input",value:E.props.cornerRadius??"0",onChange:j=>O(E.id,"cornerRadius",j.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"偏移 X / Y"}),h.jsxs("div",{style:{display:"flex",gap:4},children:[h.jsx("input",{className:"input",value:E.props.x??"0",onChange:j=>O(E.id,"x",j.target.value)}),h.jsx("input",{className:"input",value:E.props.y??"0",onChange:j=>O(E.id,"y",j.target.value)})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"偏移 Z"}),h.jsx("input",{className:"input",value:E.props.z??"0",onChange:j=>O(E.id,"z",j.target.value)})]})]}),E.type==="cylinder"&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"半径 R (可用参数)"}),h.jsx("input",{className:"input",value:E.props.radius,onChange:j=>O(E.id,"radius",j.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"高度 H"}),h.jsx("input",{className:"input",value:E.props.height,onChange:j=>O(E.id,"height",j.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"中心 X / Y"}),h.jsxs("div",{style:{display:"flex",gap:4},children:[h.jsx("input",{className:"input",value:E.props.x??"0",onChange:j=>O(E.id,"x",j.target.value)}),h.jsx("input",{className:"input",value:E.props.y??"0",onChange:j=>O(E.id,"y",j.target.value)})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"起始 Z"}),h.jsx("input",{className:"input",value:E.props.z??"0",onChange:j=>O(E.id,"z",j.target.value)})]})]}),E.type==="hole_pattern"&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field full",children:[h.jsx("span",{className:"prop-label",children:"阵列类型"}),h.jsxs("select",{className:"select",value:E.props.patternType||"radial",onChange:j=>O(E.id,"patternType",j.target.value),children:[h.jsx("option",{value:"radial",children:"圆周阵列 (Bolt Circle)"}),h.jsx("option",{value:"grid",children:"矩形网格阵列 (Grid)"})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"孔径 D"}),h.jsx("input",{className:"input",value:E.props.diameter,onChange:j=>O(E.id,"diameter",j.target.value)})]}),E.props.patternType==="grid"?h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"列数 / 行数"}),h.jsxs("div",{style:{display:"flex",gap:4},children:[h.jsx("input",{className:"input",value:E.props.cols??"2",onChange:j=>O(E.id,"cols",j.target.value)}),h.jsx("input",{className:"input",value:E.props.rows??"2",onChange:j=>O(E.id,"rows",j.target.value)})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"X 间距"}),h.jsx("input",{className:"input",value:E.props.spacingX??"40",onChange:j=>O(E.id,"spacingX",j.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"Y 间距"}),h.jsx("input",{className:"input",value:E.props.spacingY??"24",onChange:j=>O(E.id,"spacingY",j.target.value)})]})]}):h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"孔数量 N"}),h.jsx("input",{className:"input",value:E.props.count??"6",onChange:j=>O(E.id,"count",j.target.value)})]}),h.jsxs("div",{className:"prop-field full",children:[h.jsx("span",{className:"prop-label",children:"分度圆直径 PCD"}),h.jsx("input",{className:"input",value:E.props.pcd??"80",onChange:j=>O(E.id,"pcd",j.target.value)})]})]})]}),E.type==="shell"&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"开口面语义标签"}),h.jsxs("select",{className:"select",value:E.props.face||"top",onChange:j=>O(E.id,"face",j.target.value),children:[h.jsx("option",{value:"top",children:"top (顶面)"}),h.jsx("option",{value:"bottom",children:"bottom (底面)"}),h.jsx("option",{value:"front",children:"front (前面)"}),h.jsx("option",{value:"back",children:"back (后面)"}),h.jsx("option",{value:"left",children:"left (左面)"}),h.jsx("option",{value:"right",children:"right (右面)"})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"壁厚 (mm)"}),h.jsx("input",{className:"input",value:E.props.thickness,onChange:j=>O(E.id,"thickness",j.target.value)})]})]}),(E.type==="fillet"||E.type==="chamfer")&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"QL 语义边选择器"}),h.jsxs("select",{className:"select",value:E.props.selector||"top",onChange:j=>O(E.id,"selector",j.target.value),children:[h.jsx("option",{value:"top",children:"top (顶面边)"}),h.jsx("option",{value:"bottom",children:"bottom (底面边)"}),h.jsx("option",{value:"vertical",children:"vertical (竖直边)"}),h.jsx("option",{value:"circle",children:"circle (圆弧/孔边)"}),h.jsx("option",{value:"all",children:"all (全部边)"})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:E.type==="fillet"?"圆角半径 R":"倒角距离 C"}),h.jsx("input",{className:"input",value:E.type==="fillet"?E.props.radius:E.props.distance,onChange:j=>O(E.id,E.type==="fillet"?"radius":"distance",j.target.value)})]})]}),E.type==="sketch_extrude"&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"草图平面"}),h.jsxs("select",{className:"select",value:E.props.plane||"XY",onChange:j=>O(E.id,"plane",j.target.value),children:[h.jsx("option",{value:"XY",children:"XY (顶平面)"}),h.jsx("option",{value:"XZ",children:"XZ (前平面)"}),h.jsx("option",{value:"YZ",children:"YZ (右平面)"})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"拉伸高度"}),h.jsx("input",{className:"input",value:E.props.height,onChange:j=>O(E.id,"height",j.target.value)})]})]})]})]},E.id)})})]})]})}function Tn(s,e){if(typeof s=="number")return s;if(typeof s!="string")return 0;const t=s.trim();if(/^-?\d+(\.\d+)?$/.test(t))return parseFloat(t);try{const r=Object.keys(e||{}),a=r.map(d=>Number(e[d])),l=new Function(...r,`return (${t});`),c=Number(l(...a));return Number.isFinite(c)?c:0}catch{return 0}}function zg(s=[]){const e=["' ParamCAD Studio - SolidWorks Global Variables & Equations","' Import via: SolidWorks -> Tools -> Equations -> Import..."];for(const t of s){const r=t.unit==="deg"?"deg":t.unit==="cnt"?"":"mm";e.push(`"${t.key}" = ${t.value}${r}`)}return e.join(`\r
`)+`\r
`}function bh({docName:s="ParamCAD_Part",params:e=[],features:t=[],mode:r="timeline",stepFilename:a="ParamCAD_Part.step"}){const l={};for(const p of e)l[p.key]=Number(p.value);const d=[`Attribute VB_Name = "${(s||"ParamCAD_Part").replace(/[^a-zA-Z0-9_]/g,"_")||"ParamCAD_Part"}_Builder"`,"' ==============================================================================","' ParamCAD Studio -> SolidWorks Native Parametric VBA Macro",`' Part Name : ${s}`,"' Units     : Millimeters (converted to meters for SolidWorks API calls)","' How to use: SolidWorks -> Tools -> Macro -> New/Edit -> Paste & Run (F5)","' ==============================================================================","Option Explicit","","Dim swApp As SldWorks.SldWorks","Dim swModel As SldWorks.ModelDoc2","Dim swPart As SldWorks.PartDoc","Dim swFeatMgr As SldWorks.FeatureManager","Dim swSketchMgr As SldWorks.SketchManager","Dim swEqMgr As SldWorks.EquationMgr","Dim boolstatus As Boolean","Dim longstatus As Long, longwarnings As Long","","Sub main()","    Set swApp = Application.SldWorks","    Dim tmplPath As String","    tmplPath = swApp.GetUserPreferenceStringValue(swUserPreferenceStringValue_e.swDefaultTemplatePart)","    Set swModel = swApp.NewDocument(tmplPath, 0, 0, 0)","    Set swPart = swModel","    Set swFeatMgr = swModel.FeatureManager","    Set swSketchMgr = swModel.SketchManager","    Set swEqMgr = swModel.GetEquationMgr","","    ' 1. Register Global Parametric Variables in SolidWorks Equation Manager"];e.forEach((p,_)=>{const x=p.unit==="deg"?"deg":p.unit==="cnt"?"":"mm";d.push(`    swEqMgr.Add2 ${_}, """${p.key}"" = ${p.value}${x}", True`)}),d.push("");const f=(t||[]).filter(p=>!p.suppressed);if(r==="timeline"&&f.length>0){d.push("    ' 2. Build Native SolidWorks Features from Parametric Timeline");let p=1;for(const _ of f){const x=_.props||{},S=y=>(Tn(y,l)/1e3).toFixed(6);if(_.type==="box"){const y=S(x.width??60),b=S(x.depth??40),w=S(x.height??15),M=S(x.x??0),g=S(x.y??0),D=S(x.z??0),N=(Number(y)/2).toFixed(6),R=(Number(b)/2).toFixed(6);d.push(`    ' Feature: ${_.name} (Box ${Tn(x.width,l)}x${Tn(x.depth,l)}x${Tn(x.height,l)} mm)`),d.push('    boolstatus = swModel.Extension.SelectByID2("Top Plane", "PLANE", 0, 0, 0, False, 0, Nothing, 0)'),d.push("    swSketchMgr.InsertSketch True"),d.push(`    swSketchMgr.CreateCenterRectangle ${M}, ${g}, 0, ${(Number(M)+Number(N)).toFixed(6)}, ${(Number(g)+Number(R)).toFixed(6)}, 0`),d.push("    swSketchMgr.InsertSketch True"),d.push(`    swFeatMgr.FeatureExtrusion2 True, False, False, 0, 0, ${w}, 0.01, False, False, False, False, 0, 0, False, False, False, False, True, True, True, ${Number(D)!==0?3:0}, ${D}, False`),d.push(""),p++}else if(_.type==="cylinder"){const y=S(x.radius??20),b=S(x.height??20),w=S(x.x??0),M=S(x.y??0),g=S(x.z??0),D=x.operation==="cut";d.push(`    ' Feature: ${_.name} (Cylinder R=${Tn(x.radius,l)} H=${Tn(x.height,l)} mm, op=${x.operation||"union"})`),d.push('    boolstatus = swModel.Extension.SelectByID2("Top Plane", "PLANE", 0, 0, 0, False, 0, Nothing, 0)'),d.push("    swSketchMgr.InsertSketch True"),d.push(`    swSketchMgr.CreateCircleByRadius ${w}, ${M}, 0, ${y}`),d.push("    swSketchMgr.InsertSketch True"),D?d.push(`    swFeatMgr.FeatureCut4 True, False, False, 1, 0, ${b}, 0.01, False, False, False, False, 0, 0, False, False, False, False, False, True, True, True, True, False, 0, 0, False, False`):d.push(`    swFeatMgr.FeatureExtrusion2 True, False, False, 0, 0, ${b}, 0.01, False, False, False, False, 0, 0, False, False, False, False, True, True, True, ${Number(g)!==0?3:0}, ${g}, False`),d.push(""),p++}else if(_.type==="hole_pattern"){const y=Tn(x.diameter??8,l),b=(y/2e3).toFixed(6),w=Math.max(1,Math.round(Tn(x.count??6,l))),M=Tn(x.pcd??80,l),g=x.patternType||"radial";if(d.push(`    ' Feature: ${_.name} (${g} Hole Pattern, D=${y}mm, N=${w})`),d.push('    boolstatus = swModel.Extension.SelectByID2("Top Plane", "PLANE", 0, 0, 0, False, 0, Nothing, 0)'),d.push("    swSketchMgr.InsertSketch True"),g==="radial")for(let D=0;D<w;D++){const N=2*Math.PI*D/w,R=(M/2*Math.cos(N)/1e3).toFixed(6),O=(M/2*Math.sin(N)/1e3).toFixed(6);d.push(`    swSketchMgr.CreateCircleByRadius ${R}, ${O}, 0, ${b}`)}else{const D=Math.max(1,Math.round(Tn(x.cols??2,l))),N=Math.max(1,Math.round(Tn(x.rows??2,l))),R=Tn(x.spacingX??40,l),O=Tn(x.spacingY??24,l);for(let L=0;L<D;L++)for(let k=0;k<N;k++){const z=((L-(D-1)/2)*R/1e3).toFixed(6),E=((k-(N-1)/2)*O/1e3).toFixed(6);d.push(`    swSketchMgr.CreateCircleByRadius ${z}, ${E}, 0, ${b}`)}}d.push("    swSketchMgr.InsertSketch True"),d.push("    swFeatMgr.FeatureCut4 True, False, False, 1, 0, 0.2, 0.2, False, False, False, False, 0, 0, False, False, False, False, False, True, True, True, True, False, 0, 0, False, False"),d.push(""),p++}else if(_.type==="fillet"||_.type==="chamfer"){const y=S(x.radius??x.distance??2);d.push(`    ' Feature: ${_.name} (${_.type}, selector="${x.selector||"top"}", val=${Tn(x.radius??x.distance??2,l)} mm)`),d.push(`    ' Note: For complex semantic edge selections, apply ${_.type} (${y} m) in SolidWorks or import the exact B-Rep STEP file.`),d.push("")}else if(_.type==="shell"){const y=S(x.thickness??2.5);d.push(`    ' Feature: ${_.name} (Shell thickness=${Tn(x.thickness??2.5,l)} mm, open="${x.face||"top"}")`),d.push(`    ' Select the open face in SolidWorks and run: swPart.InsertFeatureShell ${y}, False`),d.push("")}else d.push(`    ' Feature: ${_.name} (${_.type}) — see paired exact B-Rep STEP file "${a}"`),d.push("")}d.push(`    ' Total sketches generated: ${p-1}`)}else d.push("    ' 2. Import exact OpenCASCADE B-Rep STEP solid generated by ParamCAD Studio"),d.push(`    ' Place "${a}" next to this macro or update the path below:`),d.push("    Dim stepPath As String"),d.push(`    stepPath = "${a}"`),d.push("    Dim importData As SldWorks.ImportStepData"),d.push("    Set importData = swApp.GetImportFileData(stepPath)"),d.push("    If Not importData Is Nothing Then"),d.push("        importData.MapConfigurationData = True"),d.push("    End If"),d.push('    Set swModel = swApp.LoadFile4(stepPath, "r", importData, longstatus)'),d.push("    If Not swModel Is Nothing Then"),d.push("        ' Re-attach Global Variables to imported B-Rep document"),d.push("        Set swEqMgr = swModel.GetEquationMgr"),e.forEach((p,_)=>{const x=p.unit==="deg"?"deg":p.unit==="cnt"?"":"mm";d.push(`        swEqMgr.Add2 ${_}, """${p.key}"" = ${p.value}${x}", True`)}),d.push("    End If");return d.push("    swModel.EditRebuild3"),d.push("    swModel.ViewZoomtofit2"),d.push(`    MsgBox "ParamCAD Studio model '${s}' loaded into SolidWorks!", vbInformation, "ParamCAD Studio"`),d.push("End Sub"),d.push(""),d.join(`\r
`)}function Ei(s,e,t="application/octet-stream"){const r=s instanceof Blob?s:new Blob([s],{type:t}),a=URL.createObjectURL(r),l=document.createElement("a");l.href=a,l.download=e,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(a),1500)}function vb({mode:s,onModeChange:e,ecipCode:t,onEcipCodeChange:r,pipeCode:a,onPipeCodeChange:l,generatedECIP:c,params:d,features:f,docName:p,errorTriple:_,assertions:x,txHistory:S,onRollbackTx:y,onRunBuild:b}){const[w,M]=Ql.useState("ecip");Ql.useEffect(()=>{s==="pipe"?M("pipe"):s==="ecip"&&M("ecip")},[s]);const g=we.useMemo(()=>bh({docName:p,params:d,features:f,mode:s,stepFilename:`${p||"ParamCAD_Part"}.step`}),[p,d,f,s]),D=O=>{r(O),s!=="ecip"&&e("ecip")},N=O=>{l(O),s!=="pipe"&&e("pipe")},R=w==="ecip"?s==="timeline"&&c||t:w==="pipe"?a:g;return h.jsxs("div",{className:"code-pane",children:[h.jsxs("div",{className:"code-toolbar",children:[h.jsxs("div",{style:{display:"flex",gap:4},children:[h.jsxs("button",{className:`btn btn-xs ${w==="ecip"?"btn-active":""}`,onClick:()=>M("ecip"),title:"CADDesigner ECIP 显式上下文代码 + QL 语义查询",children:[h.jsx(Fd,{size:12})," ECIP 脚本"]}),h.jsxs("button",{className:`btn btn-xs ${w==="pipe"?"btn-active":""}`,onClick:()=>M("pipe"),title:"Sculta-Pipe 声明式管道语法",children:[h.jsx(av,{size:12})," Sculta-Pipe"]}),h.jsxs("button",{className:`btn btn-xs ${w==="sw_vba"?"btn-active":""}`,onClick:()=>M("sw_vba"),title:"实时同步生成的 SolidWorks VBA 宏源码",children:[h.jsx(Qg,{size:12})," SolidWorks VBA"]})]}),h.jsxs("div",{style:{display:"flex",gap:5,alignItems:"center"},children:[S.length>1&&h.jsxs("button",{className:"btn btn-xs",onClick:y,title:`事务回滚到上一个有效几何状态 (tx #${S.length-1})`,children:[h.jsx(n_,{size:12})," 回滚 tx"]}),h.jsxs("button",{className:"btn btn-xs btn-primary",onClick:()=>{w==="pipe"&&s!=="pipe"?e("pipe"):w==="ecip"&&s==="pipe"&&e("ecip"),b()},children:[h.jsx(Jx,{size:12})," 重建 B-Rep"]})]})]}),w==="ecip"&&s==="timeline"&&h.jsx("div",{style:{padding:"5px 10px",background:"rgba(56, 189, 248, 0.08)",borderBottom:"1px solid var(--border)",fontSize:11,color:"var(--text-2)",display:"flex",justifyContent:"space-between",alignItems:"center"},children:h.jsx("span",{children:"当前由左侧「特征时间线」编译生成（直接编辑代码将自动切换为 ECIP 代码模式）"})}),w==="pipe"&&h.jsxs("div",{style:{padding:"5px 10px",background:"rgba(167, 139, 250, 0.08)",borderBottom:"1px solid var(--border)",fontSize:11,color:"#ddd6fe"},children:["Sculta-Pipe 语法：",h.jsx("code",{children:'box(w,d,h) | fillet("vertical", r) | shell("top", t) | hole_grid(d,2,2,sx,sy)'})]}),w==="sw_vba"&&h.jsxs("div",{style:{padding:"5px 10px",background:"rgba(239, 68, 68, 0.1)",borderBottom:"1px solid var(--border)",fontSize:11,color:"#fca5a5",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[h.jsx("span",{children:"只读预览：可直接复制到 SolidWorks → 工具 → 宏 → 新建宏中运行"}),h.jsxs("button",{className:"btn btn-xs",onClick:()=>navigator.clipboard?.writeText(g),children:[h.jsx(Zg,{size:11})," 复制 VBA"]})]}),h.jsx("textarea",{className:"code-editor-area",spellCheck:!1,readOnly:w==="sw_vba",value:R,onChange:O=>{w==="ecip"?D(O.target.value):w==="pipe"&&N(O.target.value)},onKeyDown:O=>{(O.ctrlKey||O.metaKey)&&O.key==="Enter"&&(O.preventDefault(),b())}}),_&&h.jsxs("div",{className:"error-card",children:[h.jsxs("div",{className:"error-card-title",children:[h.jsx(ov,{size:14})," ECIP 结构化诊断 (ErrCau / ErrLoc / CorrAct)"]}),h.jsxs("div",{className:"error-triple",children:[h.jsx("span",{className:"error-k",children:"ErrCau:"}),h.jsx("span",{className:"error-v",children:_.ErrCau}),h.jsx("span",{className:"error-k",children:"ErrLoc:"}),h.jsx("span",{className:"error-v",children:_.ErrLoc}),h.jsx("span",{className:"error-k",children:"CorrAct:"}),h.jsx("span",{className:"error-v",style:{color:"#fde68a"},children:_.CorrAct})]})]}),!_&&x&&x.length>0&&h.jsxs("div",{style:{padding:"7px 10px",borderTop:"1px solid var(--border)",background:"var(--success-dim)",display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",fontSize:11.5},children:[h.jsx(Ah,{size:14,style:{color:"var(--success)"}}),h.jsx("span",{style:{color:"#86efac",fontWeight:600},children:"几何断言通过:"}),x.map((O,L)=>h.jsxs("span",{className:"tag-chip",style:{color:"#bbf7d0",borderColor:"rgba(34,197,94,0.35)"},children:[O.check," → ",O.actual]},L))]})]})}const yb=`# ECIP Parametric CAD API (OpenCASCADE B-Rep, Units: mm)
Rules:
1. Units are millimeters (mm). Every primitive starts at Z=0 and is centered on X and Y (unless origin=[x,y,z] is passed).
2. Explicit Context Imperative Paradigm: every operation takes explicit solid(s) and returns a new TaggedSolid. Always end with \`return model;\`.
3. Never hardcode dimensions inside geometry calls when they should be parameters — reference parameter variable names directly (they are injected into scope).
4. Use semantic selectors via \`ql\` or tag strings ("top", "bottom", "vertical", "horizontal", "circle", "top_rim", "all") instead of brittle indices.
5. Extend boolean cutting tools by +1..2 mm past outer faces to avoid coplanar grazing issues.

## Multi-Part Product Assemblies (Tool Cabinets, Desks, Racks, Equipment Cabinets)
For multi-component products, ALWAYS use \`make_assembly(name)\` instead of fusing everything into one monochrome solid so that:
- Each sub-part has its own name, industrial color, material, and optional \`explodeDir: [dx, dy, dz]\` for Exploded View!
- Exported STEP AP214 preserves named multi-body assemblies in SolidWorks / UG NX / Creo / Fusion 360 / CATIA / AutoCAD!
\`\`\`js
const asm = make_assembly("Tool_Cabinet");
asm.add(shell_solid, { name: "Cabinet_Body", color: "#b91c1c", material: "SPCC钢板", explodeDir: [0, 0.4, 0] });
asm.add(drawer_solid, { name: "Drawer_1", color: "#334155", material: "抽屉", explodeDir: [0, -1.2, 0] });
return asm;
\`\`\`

## Creation Functions
- make_box_rsolid(width, depth, height, { origin?: [x,y,z], centered?: bool, name?: string }) -> Solid
- make_rounded_box_rsolid(width, depth, height, radius, { origin?: [x,y,z] }) -> Solid
- make_cylinder_rsolid(radius, height, { origin?: [x,y,z], centered?: bool }) -> Solid
- make_tube_rsolid(outerRadius, innerRadius, height, { origin?: [x,y,z] }) -> Solid
- make_sphere_rsolid(radius, { origin?: [x,y,z] }) -> Solid
- make_cone_rsolid(bottomRadius, topRadius, height, { origin?: [x,y,z] }) -> Solid
- make_polygon_prism_rsolid(radius, sides, height, { origin?: [x,y,z] }) -> Solid
- make_slot_rsolid(length, width, height, { origin?: [x,y,z] }) -> Solid

## 3D Modeling Operations
- extrude_rsolid(points2d, height, { plane?: "XY"|"XZ"|"YZ", offset?: number }) -> Solid
  // points2d: [[x1,y1], [x2,y2], ...] closed polygon
- revolve_rsolid(points2d_rz, axis=[0,0,1], { plane?: "XZ" }) -> Solid
  // points2d_rz: [[r,z], ...] with r >= 0, revolved 360 deg around Z
- loft_rsolid(sections, { ruled?: bool }) -> Solid
  // section: { type: "rect", width, depth, r?, z } | { type: "circle", radius, z } | { type: "polygon", radius, sides, z }
- helical_sweep_rsolid(coilRadius, wireRadius, pitch, turns) -> Solid

## Transformations & Booleans
- translate_shape(solid, dx, dy, dz) -> Solid
- rotate_shape(solid, angleDeg, axis="Z"|"X"|"Y"|[x,y,z], center=[0,0,0]) -> Solid
- mirror_shape(solid, plane="YZ"|"XZ"|"XY", origin=[0,0,0]) -> Solid
- union_rsolidlist(s1, s2, ... | arrayOfSolids) -> Solid
- cut_rsolidlist(baseSolid, tool1, tool2, ... | arrayOfTools) -> Solid
- intersect_rsolidlist(s1, s2) -> Solid

## Features, Patterns & Workplanes
- fillet_rsolid(solid, selectorOrQL, radius) -> Solid
- chamfer_rsolid(solid, selectorOrQL, distance) -> Solid
- shell_rsolid(solid, faceTag="top"|"bottom"|"front"|"back"|"left"|"right", thickness) -> Solid
- hole_rsolid(solid, diameter, positions2d, { depth?: number }) -> Solid
- linear_pattern_rsolidlist(solid, countX, spacingX, countY=1, spacingY=0) -> Solid[]
- radial_pattern_rsolidlist(solid, count, radius=0, { startAngle?: 0 }) -> Solid[]
- grid_points(cols, rows, spacingX, spacingY) -> [x,y][]
- circle_points(count, pcd, startAngleDeg=0) -> [x,y][]
- SimpleWorkplane({ origin: [x,y,z], plane: "XY"|"XZ"|"YZ" }, (_wp) => { ... })

## Query Language (ql) & Assertions
- ql.edges().where(ql.tag("top"|"bottom"|"vertical"|"horizontal"|"circle"|"top_rim"|"all")).order_by(ql.center_axis("z"), true).take(1)
- ql.faces().where(ql.tag("top"|"bottom"|"side"|"cylindrical"))
- assert_bbox(solid, { x?, y?, z? }, tol=0.5)
- assert_volume(solid, minVolMm3)
`,V_="paramcad_llm_settings_v1";function Sb(){try{const s=localStorage.getItem(V_);if(s)return JSON.parse(s)}catch{}return{baseUrl:"https://api.openai.com/v1",apiKey:"",model:"gpt-4o-mini",enableVision:!0,maxRetries:3}}function Mb(s){localStorage.setItem(V_,JSON.stringify(s))}async function Dd(s,e,{temperature:t=.35}={}){const r=`${s.baseUrl.replace(/\/+$/,"")}/chat/completions`,a=await fetch(r,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${s.apiKey}`},body:JSON.stringify({model:s.model,temperature:t,messages:e})});if(!a.ok){const c=await a.text().catch(()=>"");throw new Error(`LLM HTTP ${a.status}: ${c.slice(0,260)}`)}return(await a.json())?.choices?.[0]?.message?.content||""}function Ld(s){const e=s.match(/```(?:json)?\s*([\s\S]*?)```/i),t=e?e[1]:s,r=t.indexOf("{"),a=t.lastIndexOf("}");if(r===-1||a===-1)throw new Error("LLM 未返回有效的 JSON 结构");return JSON.parse(t.slice(r,a+1))}async function Eb({prompt:s,imageDataUrl:e,settings:t,onStageUpdate:r,executeInKernel:a,captureSixViews:l}){const c=hv(s,2);if(!t?.apiKey?.trim()){r({stage:"T1",status:"running",detail:"未检测到云端 LLM API Key，启用内置离线参数化意图解析引擎 + 知识库检索..."});const N=a_(s);r({stage:"T1",status:"done",detail:`需求精化完成：提取 ${N.params.length} 个驱动参数，检索匹配案例 ${c.map(L=>L.name).join("、")||"通用安装板"}`,params:N.params,docName:N.docName}),r({stage:"T2",status:"done",detail:"已生成显式上下文 ECIP 代码（含 QL 语义选择器与几何断言）",code:N.ecipCode}),r({stage:"T3",status:"running",detail:"正在 OpenCASCADE B-Rep 内核中编译并验证流形拓扑..."});const R=await a({docName:N.docName,mode:"ecip",params:N.params,ecipCode:N.ecipCode,pipeCode:N.pipeCode});r({stage:"T3",status:"done",detail:`B-Rep 生成成功！包围盒 ${R.metrics.bbox.x}×${R.metrics.bbox.y}×${R.metrics.bbox.z} mm，体积 ${R.metrics.volumeCm3} cm³，${R.metrics.faceCount} 个解析面，水密流形 WT=OK`,metrics:R.metrics}),await new Promise(L=>setTimeout(L,120));const O=l?l():[];return r({stage:"T4",status:"done",detail:"已自动拍摄 CADDesigner 6 视角工程渲染图（FTL / BBR / BTL / FBR / TOP / RIGHT）。配置大模型 API Key 后还可开启多视角 VQA 自动视觉纠错！",sixViews:O,passed:!0}),{...N,buildRes:R,sixViews:O}}r({stage:"T1",status:"running",detail:`T1 需求精化中（模型: ${t.model}，检索到 ${c.length} 个相似知识库案例）...`});const d=e&&t.enableVision?[{type:"text",text:`User conceptual design request:
${s}

Analyze the text and sketch image, and output a structured parametric CAD specification JSON.`},{type:"image_url",image_url:{url:e}}]:`User conceptual design request:
${s}

Output a structured parametric CAD specification JSON.`,f=await Dd(t,[{role:"system",content:`You are CADDesigner T1 (Requirement Refinement Tool). Translate vague mechanical/industrial CAD requests into concrete millimeter parametric specifications.
Return ONLY valid JSON with this exact schema:
{
  "docName": "short_part_name",
  "summary": "concise Chinese design summary",
  "modelingSteps": ["step 1", "step 2", ...],
  "params": [
    { "key": "snake_case_id", "label": "中文标签", "value": 80, "min": 20, "max": 200, "step": 1, "unit": "mm" }
  ]
}`},{role:"user",content:d}]),p=Ld(f),_=(p.params||[]).map(N=>({key:String(N.key).replace(/[^a-zA-Z0-9_]/g,"_"),label:N.label||N.key,value:Number(N.value)||20,min:Number(N.min)||1,max:Number(N.max)||Math.max(100,Number(N.value)*2),step:Number(N.step)||1,unit:N.unit||"mm"}));r({stage:"T1",status:"done",detail:`需求精化完成：${p.summary}（共 ${_.length} 个驱动参数）`,params:_,docName:p.docName||"AI_Part"});const x=c.map(N=>`### Reference Case: ${N.name}
Parameters: ${JSON.stringify(N.params.map(R=>`${R.key}=${R.value}`))}
\`\`\`js
${N.ecipCode}
\`\`\``).join(`

`);let S=[{role:"system",content:`You are CADDesigner T2 (Knowledge-Constrained ECIP CAD Code Generator).
Write clean, executable JavaScript using ONLY the ECIP API below.
${yb}

${x?`## Retrieved Knowledge Base Cases
${x}`:""}

Output ONLY a JSON object:
{
  "ecipCode": "// valid ECIP JS ending with: return model;"
}`},{role:"user",content:`Detailed Design Specification (D_final):
${JSON.stringify({docName:p.docName,summary:p.summary,modelingSteps:p.modelingSteps,params:_},null,2)}

Generate parametric ECIP code using the exact parameter variable names in \`params\`. End with \`return model;\`.`}];const y=Math.max(1,Number(t.maxRetries)||3);let b="",w=null;for(let N=1;N<=y;N++){r({stage:"T2",status:"running",detail:N===1?"T2 知识约束代码生成中（注入 ECIP API 文档 + 相似案例）...":`T2→T3 自动错误修复迭代 (第 ${N}/${y} 次尝试)...`});const R=await Dd(t,S,{temperature:.25});b=Ld(R).ecipCode||"",r({stage:"T3",status:"running",detail:`正在 OpenCASCADE WASM 内核中执行第 ${N} 版 ECIP 脚本...`,code:b});try{w=await a({docName:p.docName||"AI_Part",mode:"ecip",params:_,ecipCode:b,pipeCode:""}),r({stage:"T3",status:"done",detail:`第 ${N} 次编译通过！包围盒 ${w.metrics.bbox.x}×${w.metrics.bbox.y}×${w.metrics.bbox.z} mm，${w.metrics.faceCount} 解析面，WT=${w.metrics.watertight?"OK":"OPEN"}`,metrics:w.metrics,code:b});break}catch(L){const k=`Execution failed with structured ECIP error:
ErrCau: ${L.ErrCau||L.message}
ErrLoc: ${L.ErrLoc||"unknown"}
CorrAct: ${L.CorrAct||"fix geometry constraints"}`;if(N===y)throw new Error(`经过 ${y} 次自动修复仍执行失败：${L.ErrCau||L.message}`);S.push({role:"assistant",content:R}),S.push({role:"user",content:`${k}

Please fix the ECIP code and return ONLY the corrected JSON { "ecipCode": "..." }.`})}}await new Promise(N=>setTimeout(N,150));const M=l?l():[];let g="已生成 6 视角工程渲染图。",D=!0;if(t.enableVision&&M.length>0){r({stage:"T4",status:"running",detail:"T4 多视角视觉检查中（分析 6 视角几何结构与需求一致性）...",sixViews:M});try{const N=[{type:"text",text:`You are CADDesigner T4 (Visual Feedback Tool).
Design requirement: ${p.summary}
Computed B-Rep metrics: ${JSON.stringify(w.metrics)}
Inspect these 4 key rendered views and output JSON:
{ "pass": true/false, "critique": "concise Chinese visual evaluation and suggestions" }`},...[M[0],M[1],M[4],M[5]].filter(Boolean).map(L=>({type:"image_url",image_url:{url:L.dataUrl}}))],R=await Dd(t,[{role:"user",content:N}],{temperature:.2}),O=Ld(R);D=!!O.pass,g=O.critique||g}catch(N){g=`已渲染 6 视角预览（当前模型未启用视觉分析或返回异常：${N.message}）`}}return r({stage:"T4",status:"done",detail:g,sixViews:M,passed:D}),{docName:p.docName||"AI_Part",summary:p.summary,mode:"ecip",params:_,ecipCode:b,buildRes:w,sixViews:M}}const wb=["设计一个 5 抽屉移动工具柜，宽 700 深 460 高 780，带扶手和脚轮","设计一个钢木重型实验工作台，长 1400 宽 720 高 780","设计一个 4 层重型仓储货架，宽 1200 深 500 高 1600","设计一个工业配电控制机柜，宽 600 深 420 高 960","做一个 8 孔法兰盘，外径 130，内径 50，厚 18","做一个树莓派开发板外壳，长 95 宽 65 高 28 壁厚 2.5"];function bb({onExecuteFromAgent:s,onCaptureSixViews:e,onSaveToCaseKB:t}){const[r,a]=we.useState(()=>Sb()),[l,c]=we.useState(!1),[d,f]=we.useState(""),[p,_]=we.useState(null),[x,S]=we.useState(!1),[y,b]=we.useState([{id:"welcome",role:"agent",stage:"INFO",text:`你好！我是集成 CADDesigner（ReAct 四阶段闭环）+ ECIP 范式 + 知识库检索的智能建模助手。
你可以直接输入中文需求（支持附带手绘草图），我会为你自动精化参数、生成可编辑 ECIP 代码并在 OpenCASCADE 内核中重建精确 B-Rep 实体。无需 API Key 即可离线试用常见机械件！`}]),w=we.useRef(null),M=we.useRef(null),g=L=>{b(k=>[...k,{id:`m_${Date.now()}_${Math.random()}`,...L}]),setTimeout(()=>{M.current&&(M.current.scrollTop=M.current.scrollHeight)},30)},D=L=>{const k=L.target.files?.[0];if(!k)return;const z=new FileReader;z.onload=()=>_(z.result),z.readAsDataURL(k)},N=async L=>{const k=(L??d).trim();if(!k&&!p||x)return;f("");const z=p;_(null),S(!0),g({role:"user",text:k||"（根据草图生成参数化 CAD 模型）",image:z});try{await Eb({prompt:k||"请根据上传的草图设计参数化机械零件",imageDataUrl:z,settings:r,executeInKernel:s,captureSixViews:e,onStageUpdate:E=>{E.status==="done"&&g({role:"agent",stage:E.stage,text:E.detail,sixViews:E.sixViews,passed:E.passed})}})}catch(E){g({role:"agent",stage:"ERR",text:`建模流程中断：${E?.message||E}`})}finally{S(!1)}},R=()=>{Mb(r),c(!1)},O=()=>{const L=e?e():[];L.length&&g({role:"agent",stage:"T4",text:"已手动采集当前 B-Rep 模型的 6 视角工程渲染快照（FTL / BBR / BTL / FBR / TOP / RIGHT）。",sixViews:L,passed:!0})};return h.jsxs("div",{className:"agent-pane",children:[h.jsxs("div",{className:"code-toolbar",children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[h.jsx(cs,{size:14,style:{color:"var(--purple)"}}),h.jsx("span",{style:{fontWeight:700,fontSize:12},children:"CADDesigner ReAct 智能体"}),h.jsx("span",{className:"tag-chip",style:{color:r.apiKey?"#86efac":"#fde68a",borderColor:r.apiKey?"rgba(34,197,94,0.35)":"rgba(245,158,11,0.35)"},children:r.apiKey?r.model:"离线合成模式"})]}),h.jsxs("div",{style:{display:"flex",gap:4},children:[h.jsxs("button",{className:"btn btn-xs",onClick:O,title:"采集当前模型 6 视角渲染图 (T4)",children:[h.jsx(Fx,{size:12})," 6视图"]}),h.jsxs("button",{className:"btn btn-xs",onClick:()=>c(L=>!L),title:"配置 OpenAI / DeepSeek / Claude / Gemini API",children:[h.jsx(iv,{size:12})," API 设置"]})]})]}),l&&h.jsxs("div",{style:{padding:12,borderBottom:"1px solid var(--border)",background:"var(--bg-0)",display:"flex",flexDirection:"column",gap:8},children:[h.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[h.jsx("span",{style:{fontWeight:700,fontSize:12},children:"LLM / VLM 后端配置（OpenAI 兼容接口）"}),h.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>c(!1),children:h.jsx(us,{size:13})})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"Base URL (支持 OpenAI / DeepSeek / 硅基流动 / 本地 Ollama)"}),h.jsx("input",{className:"input",value:r.baseUrl,onChange:L=>a({...r,baseUrl:L.target.value}),placeholder:"https://api.openai.com/v1"})]}),h.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"Model 名称"}),h.jsx("input",{className:"input",value:r.model,onChange:L=>a({...r,model:L.target.value}),placeholder:"gpt-4o / deepseek-chat / claude-sonnet"})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"API Key (仅存本地浏览器)"}),h.jsx("input",{type:"password",className:"input",value:r.apiKey,onChange:L=>a({...r,apiKey:L.target.value}),placeholder:"sk-... (留空则使用离线合成)"})]})]}),h.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[h.jsxs("label",{style:{display:"flex",alignItems:"center",gap:6,fontSize:11.5,color:"var(--text-1)"},children:[h.jsx("input",{type:"checkbox",checked:r.enableVision,onChange:L=>a({...r,enableVision:L.target.checked})}),"开启 T4 多视角视觉检查 & 草图识别 (需模型支持图像)"]}),h.jsx("button",{className:"btn btn-xs btn-primary",onClick:R,children:"保存配置"})]})]}),h.jsxs("div",{className:"agent-messages",ref:M,children:[y.map(L=>h.jsxs("div",{className:`msg-bubble ${L.role}`,children:[L.stage&&L.stage!=="INFO"&&h.jsx("div",{children:h.jsxs("span",{className:`stage-badge ${L.stage==="T1"?"stage-t1":L.stage==="T2"?"stage-t2":L.stage==="T3"?"stage-t3":"stage-t4"}`,children:[L.stage==="T1"&&"T1 · 需求精化",L.stage==="T2"&&"T2 · ECIP 知识约束代码生成",L.stage==="T3"&&"T3 · OpenCASCADE 执行验证",L.stage==="T4"&&"T4 · 6视角视觉反馈",L.stage==="ERR"&&"执行异常"]})}),h.jsx("div",{style:{whiteSpace:"pre-wrap"},children:L.text}),L.image&&h.jsx("img",{src:L.image,alt:"sketch",style:{maxWidth:180,marginTop:8,borderRadius:6,border:"1px solid var(--border)"}}),L.sixViews&&L.sixViews.length>0&&h.jsxs(h.Fragment,{children:[h.jsx("div",{className:"sixview-grid",children:L.sixViews.map(k=>h.jsxs("div",{className:"sixview-cell",children:[h.jsx("img",{src:k.dataUrl,alt:k.label}),h.jsx("span",{className:"sixview-label",children:k.key})]},k.key))}),h.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:8},children:h.jsxs("button",{className:"btn btn-xs btn-purple",onClick:t,children:[h.jsx(Ux,{size:12})," 满意 · 沉淀进案例知识库"]})})]})]},L.id)),x&&h.jsxs("div",{className:"msg-bubble agent",style:{display:"flex",alignItems:"center",gap:8},children:[h.jsx(Qs,{size:14,className:"spin",style:{color:"var(--accent)"}}),h.jsx("span",{children:"ReAct Agent 推理与几何内核计算中..."})]})]}),h.jsxs("div",{className:"agent-composer",children:[h.jsx("div",{className:"quick-prompts",children:wb.slice(0,4).map((L,k)=>h.jsxs("button",{className:"quick-chip",onClick:()=>N(L),disabled:x,children:[L.slice(0,18),"..."]},k))}),p&&h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[h.jsx("img",{src:p,alt:"upload",style:{height:42,borderRadius:5,border:"1px solid var(--accent)"}}),h.jsx("span",{style:{fontSize:11.5,color:"var(--accent)"},children:"已附加参考草图"}),h.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>_(null),children:h.jsx(us,{size:12})})]}),h.jsxs("div",{style:{display:"flex",gap:6,alignItems:"flex-end"},children:[h.jsx("input",{type:"file",accept:"image/*",ref:w,style:{display:"none"},onChange:D}),h.jsx("button",{className:"btn btn-icon",onClick:()=>w.current?.click(),title:"上传手绘草图 / 零件参考图 (多模态输入)",children:h.jsx(Gx,{size:15})}),h.jsx("textarea",{className:"textarea",rows:2,placeholder:"描述你要设计的机械零件与尺寸，例如：做一个8孔法兰盘，外径120，内径50...",value:d,onChange:L=>f(L.target.value),onKeyDown:L=>{L.key==="Enter"&&!L.shiftKey&&(L.preventDefault(),N())}}),h.jsx("button",{className:"btn btn-primary",style:{height:46,padding:"0 14px"},disabled:x,onClick:()=>N(),children:h.jsx(nv,{size:15})})]})]})]})}function Tb({open:s,onClose:e,onCommitSketch:t}){const[r,a]=we.useState([[-25,-18],[25,-18],[25,10],[8,10],[8,22],[-25,22]]),[l,c]=we.useState("XY"),[d,f]=we.useState(14),[p,_]=we.useState(0),[x,S]=we.useState("union"),[y,b]=we.useState("草图拉伸特征"),[w,M]=we.useState(2);if(!s)return null;const g=380,D=60,N=([z,E])=>[(z+D)/(D*2)*g,(D-E)/(D*2)*g],R=(z,E)=>{const T=z/g*(D*2)-D,U=D-E/g*(D*2),j=Z=>Math.round(Z/w)*w;return[j(T),j(U)]},O=z=>{const E=z.currentTarget.getBoundingClientRect(),T=z.clientX-E.left,U=z.clientY-E.top,j=R(T,U);a(Z=>[...Z,j])},L=z=>{if(z==="L")a([[-30,-20],[30,-20],[30,-4],[-12,-4],[-12,26],[-30,26]]);else if(z==="T")a([[-30,10],[30,10],[30,24],[-30,24]]),a([[-10,-24],[10,-24],[10,8],[32,8],[32,22],[-32,22],[-32,8],[-10,8]]);else if(z==="hex"){const T=[];for(let U=0;U<6;U++){const j=U*Math.PI/3;T.push([Math.round(28*Math.cos(j)),Math.round(28*Math.sin(j))])}a(T)}else z==="rib"&&(a([[0,0],[36,0],[0,32]]),c("YZ"))},k=r.map(z=>N(z).join(",")).join(" ");return h.jsx("div",{className:"modal-backdrop",onClick:e,children:h.jsxs("div",{className:"modal-box",style:{maxWidth:680},onClick:z=>z.stopPropagation(),children:[h.jsxs("div",{className:"modal-header",children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:700},children:[h.jsx(Nh,{size:16,style:{color:"var(--accent)"}}),h.jsx("span",{children:"2D 参数化草图编辑器 (点击网格绘点 → 拉伸/切除)"})]}),h.jsx("button",{className:"btn btn-icon btn-ghost",onClick:e,children:h.jsx(us,{size:16})})]}),h.jsxs("div",{className:"modal-body",style:{display:"flex",gap:16},children:[h.jsxs("div",{children:[h.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8,flexWrap:"wrap"},children:[h.jsx("button",{className:"btn btn-xs",onClick:()=>L("L"),children:"L 型轮廓"}),h.jsx("button",{className:"btn btn-xs",onClick:()=>L("T"),children:"T 型轮廓"}),h.jsx("button",{className:"btn btn-xs",onClick:()=>L("hex"),children:"正六边形"}),h.jsx("button",{className:"btn btn-xs",onClick:()=>L("rib"),children:"三角加强筋"}),h.jsx("button",{className:"btn btn-xs",onClick:()=>a(z=>z.slice(0,-1)),children:"撤销一点"}),h.jsxs("button",{className:"btn btn-xs",onClick:()=>a([]),children:[h.jsx(co,{size:11})," 清空"]})]}),h.jsxs("svg",{width:g,height:g,onClick:O,style:{background:"#090d14",border:"1px solid var(--border-strong)",borderRadius:8,cursor:"crosshair",display:"block"},children:[Array.from({length:13},(z,E)=>{const T=E/12*g,U=E===6;return h.jsxs("g",{children:[h.jsx("line",{x1:T,y1:0,x2:T,y2:g,stroke:U?"#475569":"#1e293b",strokeWidth:U?1.5:1}),h.jsx("line",{x1:0,y1:T,x2:g,y2:T,stroke:U?"#475569":"#1e293b",strokeWidth:U?1.5:1})]},E)}),r.length>=2&&h.jsx("polygon",{points:k,fill:"rgba(56, 189, 248, 0.22)",stroke:"#38bdf8",strokeWidth:"2"}),r.map((z,E)=>{const[T,U]=N(z);return h.jsxs("g",{children:[h.jsx("circle",{cx:T,cy:U,r:4.5,fill:"#38bdf8",stroke:"#0f172a",strokeWidth:1.5}),h.jsxs("text",{x:T+6,y:U-6,fill:"#cbd5e1",fontSize:"10",fontFamily:"monospace",children:["P",E+1,"(",z[0],",",z[1],")"]})]},E)})]}),h.jsxs("div",{style:{fontSize:11,color:"var(--text-2)",marginTop:6},children:["坐标范围: -60 ~ +60 mm | 栅格吸附: ",w," mm | 共 ",r.length," 个顶点"]})]}),h.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:10},children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"特征名称"}),h.jsx("input",{className:"input",value:y,onChange:z=>b(z.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"基准草图平面"}),h.jsxs("select",{className:"select",value:l,onChange:z=>c(z.target.value),children:[h.jsx("option",{value:"XY",children:"XY 平面 (SolidWorks 上视基准面)"}),h.jsx("option",{value:"XZ",children:"XZ 平面 (SolidWorks 前视基准面)"}),h.jsx("option",{value:"YZ",children:"YZ 平面 (SolidWorks 右视基准面)"})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"布尔运算方式"}),h.jsxs("select",{className:"select",value:x,onChange:z=>S(z.target.value),children:[h.jsx("option",{value:"union",children:"凸台拉伸 / 合并 (Extrude Boss)"}),h.jsx("option",{value:"cut",children:"切除拉伸 (Extrude Cut)"})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"拉伸深度 (mm)"}),h.jsx("input",{type:"number",className:"input",value:d,onChange:z=>f(Number(z.target.value))})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"基准面偏移 (mm)"}),h.jsx("input",{type:"number",className:"input",value:p,onChange:z=>_(Number(z.target.value))})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"栅格吸附精度 (mm)"}),h.jsxs("select",{className:"select",value:w,onChange:z=>M(Number(z.target.value)),children:[h.jsx("option",{value:1,children:"1 mm"}),h.jsx("option",{value:2,children:"2 mm"}),h.jsx("option",{value:5,children:"5 mm"})]})]})]})]}),h.jsxs("div",{className:"modal-footer",children:[h.jsx("button",{className:"btn",onClick:e,children:"取消"}),h.jsxs("button",{className:"btn btn-primary",disabled:r.length<3,onClick:()=>{t({name:y,plane:l,height:String(d),offset:String(p),operation:x,points:r}),e()},children:[h.jsx(Ch,{size:14})," 加入时间线并拉伸"]})]})]})})}const Bg={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]};class lc{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Ub(e)}),this.register(function(e){return new Fb(e)}),this.register(function(e){return new jb(e)}),this.register(function(e){return new Vb(e)}),this.register(function(e){return new Hb(e)}),this.register(function(e){return new Gb(e)}),this.register(function(e){return new Ob(e)}),this.register(function(e){return new zb(e)}),this.register(function(e){return new Bb(e)}),this.register(function(e){return new Wb(e)}),this.register(function(e){return new Xb(e)}),this.register(function(e){return new $b(e)}),this.register(function(e){return new qb(e)}),this.register(function(e){return new Yb(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,r,a){const l=new kb,c=[];for(let d=0,f=this.pluginCallbacks.length;d<f;d++)c.push(this.pluginCallbacks[d](l));l.setPlugins(c),l.setTextureUtils(this.textureUtils),l.writeAsync(e,t,a).catch(r)}parseAsync(e,t){const r=this;return new Promise(function(a,l){r.parse(e,a,l,t)})}}const Mt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Id="KHR_mesh_quantization",qn={};qn[ui]=Mt.NEAREST;qn[d_]=Mt.NEAREST_MIPMAP_NEAREST;qn[no]=Mt.NEAREST_MIPMAP_LINEAR;qn[bi]=Mt.LINEAR;qn[Xl]=Mt.LINEAR_MIPMAP_NEAREST;qn[Pr]=Mt.LINEAR_MIPMAP_LINEAR;qn[Nr]=Mt.CLAMP_TO_EDGE;qn[ec]=Mt.REPEAT;qn[tc]=Mt.MIRRORED_REPEAT;const jg={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Cb=new xt,Vg=12,Ab=1179937895,Rb=2,Hg=8,Nb=1313821514,Pb=5130562;function so(s,e){return s.length===e.length&&s.every(function(t,r){return t===e[r]})}function Db(s){return new TextEncoder().encode(s).buffer}function Lb(s){return so(s.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Ib(s,e,t){const r={min:new Array(s.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(s.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let a=e;a<e+t;a++)for(let l=0;l<s.itemSize;l++){let c;s.itemSize>4?c=s.array[a*s.itemSize+l]:(l===0?c=s.getX(a):l===1?c=s.getY(a):l===2?c=s.getZ(a):l===3&&(c=s.getW(a)),s.normalized===!0&&(c=ic.normalize(c,s.array))),r.min[l]=Math.min(r.min[l],c),r.max[l]=Math.max(r.max[l],c)}return r}function H_(s){return Math.ceil(s/4)*4}function kd(s,e=0){const t=H_(s.byteLength);if(t!==s.byteLength){const r=new Uint8Array(t);if(r.set(new Uint8Array(s)),e!==0)for(let a=s.byteLength;a<t;a++)r[a]=e;return r.buffer}return s}function Gg(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Wg(s,e){if(s.toBlob!==void 0)return new Promise(r=>s.toBlob(r,e));let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),s.convertToBlob({type:e,quality:t})}class kb{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+cc}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,r={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},r),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);const a=this,l=a.buffers,c=a.json;r=a.options;const d=a.extensionsUsed,f=a.extensionsRequired,p=new Blob(l,{type:"application/octet-stream"}),_=Object.keys(d),x=Object.keys(f);if(_.length>0&&(c.extensionsUsed=_),x.length>0&&(c.extensionsRequired=x),c.buffers&&c.buffers.length>0&&(c.buffers[0].byteLength=p.size),r.binary===!0){const S=new FileReader;S.readAsArrayBuffer(p),S.onloadend=function(){const y=kd(S.result),b=new DataView(new ArrayBuffer(Hg));b.setUint32(0,y.byteLength,!0),b.setUint32(4,Pb,!0);const w=kd(Db(JSON.stringify(c)),32),M=new DataView(new ArrayBuffer(Hg));M.setUint32(0,w.byteLength,!0),M.setUint32(4,Nb,!0);const g=new ArrayBuffer(Vg),D=new DataView(g);D.setUint32(0,Ab,!0),D.setUint32(4,Rb,!0);const N=Vg+M.byteLength+w.byteLength+b.byteLength+y.byteLength;D.setUint32(8,N,!0);const R=new Blob([g,M,w,b,y],{type:"application/octet-stream"}),O=new FileReader;O.readAsArrayBuffer(R),O.onloadend=function(){t(O.result)}}}else if(c.buffers&&c.buffers.length>0){const S=new FileReader;S.readAsDataURL(p),S.onloadend=function(){const y=S.result;c.buffers[0].uri=y,t(c)}}else t(c)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;const r=this.options,a=this.extensionsUsed;try{const l=JSON.parse(JSON.stringify(e.userData));if(r.includeCustomExtensions&&l.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(const c in l.gltfExtensions)t.extensions[c]=l.gltfExtensions[c],a[c]=!0;delete l.gltfExtensions}Object.keys(l).length>0&&(t.extras=l)}catch(l){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+l.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){const a=new Map;a.set(!0,this.uid++),a.set(!1,this.uid++),this.uids.set(e,a)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;const r=new J;for(let a=0,l=e.count;a<l;a++)if(Math.abs(r.fromBufferAttribute(e,a).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){const t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);const r=e.clone(),a=new J;for(let l=0,c=r.count;l<c;l++)a.fromBufferAttribute(r,l),a.x===0&&a.y===0&&a.z===0?a.setX(1):a.normalize(),r.setXYZ(l,a.x,a.y,a.z);return t.attributesNormalized.set(e,r),r}applyTextureTransform(e,t){let r=!1;const a={};(t.offset.x!==0||t.offset.y!==0)&&(a.offset=t.offset.toArray(),r=!0),t.rotation!==0&&(a.rotation=t.rotation,r=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(a.scale=t.repeat.toArray(),r=!0),r&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=a,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function r(y){return y.colorSpace===$n?function(w){return w<.04045?w*.0773993808:Math.pow(w*.9478672986+.0521327014,2.4)}:function(w){return w}}e instanceof Ad&&(e=await this.decompressTextureAsync(e)),t instanceof Ad&&(t=await this.decompressTextureAsync(t));const a=e?e.image:null,l=t?t.image:null,c=Math.max(a?a.width:0,l?l.width:0),d=Math.max(a?a.height:0,l?l.height:0),f=Gg();f.width=c,f.height=d;const p=f.getContext("2d",{willReadFrequently:!0});p.fillStyle="#00ffff",p.fillRect(0,0,c,d);const _=p.getImageData(0,0,c,d);if(a){p.drawImage(a,0,0,c,d);const y=r(e),b=p.getImageData(0,0,c,d).data;for(let w=2;w<b.length;w+=4)_.data[w]=y(b[w]/256)*256}if(l){p.drawImage(l,0,0,c,d);const y=r(t),b=p.getImageData(0,0,c,d).data;for(let w=1;w<b.length;w+=4)_.data[w]=y(b[w]/256)*256}p.putImageData(_,0,0);const S=(e||t).clone();return S.source=new Bh(f),S.colorSpace=Ji,S.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),S}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){const t=this.json,r=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),r.push(e),0}processBufferView(e,t,r,a,l){const c=this.json;c.bufferViews||(c.bufferViews=[]);let d;switch(t){case Mt.BYTE:case Mt.UNSIGNED_BYTE:d=1;break;case Mt.SHORT:case Mt.UNSIGNED_SHORT:d=2;break;default:d=4}let f=e.itemSize*d;l===Mt.ARRAY_BUFFER&&(f=Math.ceil(f/4)*4);const p=H_(a*f),_=new DataView(new ArrayBuffer(p));let x=0;for(let b=r;b<r+a;b++){for(let w=0;w<e.itemSize;w++){let M;e.itemSize>4?M=e.array[b*e.itemSize+w]:(w===0?M=e.getX(b):w===1?M=e.getY(b):w===2?M=e.getZ(b):w===3&&(M=e.getW(b)),e.normalized===!0&&(M=ic.normalize(M,e.array))),t===Mt.FLOAT?_.setFloat32(x,M,!0):t===Mt.INT?_.setInt32(x,M,!0):t===Mt.UNSIGNED_INT?_.setUint32(x,M,!0):t===Mt.SHORT?_.setInt16(x,M,!0):t===Mt.UNSIGNED_SHORT?_.setUint16(x,M,!0):t===Mt.BYTE?_.setInt8(x,M):t===Mt.UNSIGNED_BYTE&&_.setUint8(x,M),x+=d}x%f!==0&&(x+=f-x%f)}const S={buffer:this.processBuffer(_.buffer),byteOffset:this.byteOffset,byteLength:p};return l!==void 0&&(S.target=l),l===Mt.ARRAY_BUFFER&&(S.byteStride=f),this.byteOffset+=p,c.bufferViews.push(S),{id:c.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){const t=this,r=t.json;return r.bufferViews||(r.bufferViews=[]),new Promise(function(a){const l=new FileReader;l.readAsArrayBuffer(e),l.onloadend=function(){const c=kd(l.result),d={buffer:t.processBuffer(c),byteOffset:t.byteOffset,byteLength:c.byteLength};t.byteOffset+=c.byteLength,a(r.bufferViews.push(d)-1)}})}processAccessor(e,t,r,a){const l=this.json,c={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"};let d;if(e.array.constructor===Float32Array)d=Mt.FLOAT;else if(e.array.constructor===Int32Array)d=Mt.INT;else if(e.array.constructor===Uint32Array)d=Mt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)d=Mt.SHORT;else if(e.array.constructor===Uint16Array)d=Mt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)d=Mt.BYTE;else if(e.array.constructor===Uint8Array)d=Mt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(r===void 0&&(r=0),(a===void 0||a===1/0)&&(a=e.count),a===0)return null;const f=Ib(e,r,a);let p;t!==void 0&&(p=e===t.index?Mt.ELEMENT_ARRAY_BUFFER:Mt.ARRAY_BUFFER);const _=this.processBufferView(e,d,r,a,p),x={bufferView:_.id,byteOffset:_.byteOffset,componentType:d,count:a,max:f.max,min:f.min,type:c[e.itemSize]};return e.normalized===!0&&(x.normalized=!0),l.accessors||(l.accessors=[]),l.accessors.push(x)-1}processImage(e,t,r,a="image/png"){if(e!==null){const l=this,c=l.cache,d=l.json,f=l.options,p=l.pending;c.images.has(e)||c.images.set(e,{});const _=c.images.get(e),x=a+":flipY/"+r.toString();if(_[x]!==void 0)return _[x];d.images||(d.images=[]);const S={mimeType:a},y=Gg();y.width=Math.min(e.width,f.maxTextureSize),y.height=Math.min(e.height,f.maxTextureSize);const b=y.getContext("2d",{willReadFrequently:!0});if(r===!0&&(b.translate(0,y.height),b.scale(1,-1)),e.data!==void 0){t!==li&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>f.maxTextureSize||e.height>f.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);const M=new Uint8ClampedArray(e.height*e.width*4);for(let g=0;g<M.length;g+=4)M[g+0]=e.data[g+0],M[g+1]=e.data[g+1],M[g+2]=e.data[g+2],M[g+3]=e.data[g+3];b.putImageData(new ImageData(M,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)b.drawImage(e,0,0,y.width,y.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");f.binary===!0?p.push(Wg(y,a).then(M=>l.processBufferViewImage(M)).then(M=>{S.bufferView=M})):y.toDataURL!==void 0?S.uri=y.toDataURL(a):p.push(Wg(y,a).then(M=>new FileReader().readAsDataURL(M)).then(M=>{S.uri=M}));const w=d.images.push(S)-1;return _[x]=w,w}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){const t=this.json;t.samplers||(t.samplers=[]);const r={magFilter:qn[e.magFilter],minFilter:qn[e.minFilter],wrapS:qn[e.wrapS],wrapT:qn[e.wrapT]};return t.samplers.push(r)-1}async processTextureAsync(e){const r=this.options,a=this.cache,l=this.json;if(a.textures.has(e))return a.textures.get(e);l.textures||(l.textures=[]),e instanceof Ad&&(e=await this.decompressTextureAsync(e,r.maxTextureSize));let c=e.userData.mimeType;c==="image/webp"&&(c="image/png");const d={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,c)};e.name&&(d.name=e.name),await this._invokeAllAsync(async function(p){p.writeTexture&&await p.writeTexture(e,d)});const f=l.textures.push(d)-1;return a.textures.set(e,f),f}async processMaterialAsync(e){const t=this.cache,r=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;r.materials||(r.materials=[]);const a={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");const l=e.color.toArray().concat([e.opacity]);if(so(l,[1,1,1,1])||(a.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(a.pbrMetallicRoughness.metallicFactor=e.metalness,a.pbrMetallicRoughness.roughnessFactor=e.roughness):(a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){const d=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),f={index:await this.processTextureAsync(d),texCoord:d.channel};this.applyTextureTransform(f,d),a.pbrMetallicRoughness.metallicRoughnessTexture=f}if(e.map){const d={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(d,e.map),a.pbrMetallicRoughness.baseColorTexture=d}if(e.emissive){const d=e.emissive;if(Math.max(d.r,d.g,d.b)>0&&(a.emissiveFactor=e.emissive.toArray()),e.emissiveMap){const p={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(p,e.emissiveMap),a.emissiveTexture=p}}if(e.normalMap){const d={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(d.scale=e.normalScale.x),this.applyTextureTransform(d,e.normalMap),a.normalTexture=d}if(e.aoMap){const d={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(d.strength=e.aoMapIntensity),this.applyTextureTransform(d,e.aoMap),a.occlusionTexture=d}e.transparent?a.alphaMode="BLEND":e.alphaTest>0&&(a.alphaMode="MASK",a.alphaCutoff=e.alphaTest),e.side===oi&&(a.doubleSided=!0),e.name!==""&&(a.name=e.name),this.serializeUserData(e,a),await this._invokeAllAsync(async function(d){d.writeMaterialAsync&&await d.writeMaterialAsync(e,a)});const c=r.materials.push(a)-1;return t.materials.set(e,c),c}async processMeshAsync(e){const t=this.cache,r=this.json,a=[e.geometry.uuid];if(Array.isArray(e.material))for(let R=0,O=e.material.length;R<O;R++)a.push(e.material[R].uuid);else a.push(e.material.uuid);const l=a.join(":");if(t.meshes.has(l))return t.meshes.get(l);const c=e.geometry;let d;e.isLineSegments?d=Mt.LINES:e.isLineLoop?d=Mt.LINE_LOOP:e.isLine?d=Mt.LINE_STRIP:e.isPoints?d=Mt.POINTS:d=e.material.wireframe?Mt.LINES:Mt.TRIANGLES;const f={},p={},_=[],x=[],S={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},y=c.getAttribute("normal");y!==void 0&&!this.isNormalizedNormalAttribute(y)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),c.setAttribute("normal",this.createNormalizedNormalAttribute(y)));let b=null;for(let R in c.attributes){if(R.slice(0,5)==="morph")continue;const O=c.attributes[R];if(R=S[R]||R.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(R)||(R="_"+R),t.attributes.has(this.getUID(O))){p[R]=t.attributes.get(this.getUID(O));continue}b=null;const k=O.array;R==="JOINTS_0"&&!(k instanceof Uint16Array)&&!(k instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),b=new Ht(new Uint16Array(k),O.itemSize,O.normalized)):(k instanceof Uint32Array||k instanceof Int32Array)&&!R.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${R}" converted to type FLOAT.`),b=lc.Utils.toFloat32BufferAttribute(O));const z=this.processAccessor(b||O,c);z!==null&&(R.startsWith("_")||this.detectMeshQuantization(R,O),p[R]=z,t.attributes.set(this.getUID(O),z))}if(y!==void 0&&c.setAttribute("normal",y),Object.keys(p).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){const R=[],O=[],L={};if(e.morphTargetDictionary!==void 0)for(const k in e.morphTargetDictionary)L[e.morphTargetDictionary[k]]=k;for(let k=0;k<e.morphTargetInfluences.length;++k){const z={};let E=!1;for(const T in c.morphAttributes){if(T!=="position"&&T!=="normal"){E||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),E=!0);continue}const U=c.morphAttributes[T][k],j=T.toUpperCase(),Z=c.attributes[T];if(t.attributes.has(this.getUID(U,!0))){z[j]=t.attributes.get(this.getUID(U,!0));continue}const le=U.clone();if(!c.morphTargetsRelative)for(let pe=0,re=U.count;pe<re;pe++)for(let _e=0;_e<U.itemSize;_e++)_e===0&&le.setX(pe,U.getX(pe)-Z.getX(pe)),_e===1&&le.setY(pe,U.getY(pe)-Z.getY(pe)),_e===2&&le.setZ(pe,U.getZ(pe)-Z.getZ(pe)),_e===3&&le.setW(pe,U.getW(pe)-Z.getW(pe));z[j]=this.processAccessor(le,c),t.attributes.set(this.getUID(Z,!0),z[j])}x.push(z),R.push(e.morphTargetInfluences[k]),e.morphTargetDictionary!==void 0&&O.push(L[k])}f.weights=R,O.length>0&&(f.extras={},f.extras.targetNames=O)}const w=Array.isArray(e.material);if(w&&c.groups.length===0)return null;let M=!1;if(w&&c.index===null){const R=[];for(let O=0,L=c.attributes.position.count;O<L;O++)R[O]=O;c.setIndex(R),M=!0}const g=w?e.material:[e.material],D=w?c.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let R=0,O=D.length;R<O;R++){const L={mode:d,attributes:p};if(this.serializeUserData(c,L),x.length>0&&(L.targets=x),c.index!==null){let z=this.getUID(c.index);(D[R].start!==void 0||D[R].count!==void 0)&&(z+=":"+D[R].start+":"+D[R].count),t.attributes.has(z)?L.indices=t.attributes.get(z):(L.indices=this.processAccessor(c.index,c,D[R].start,D[R].count),t.attributes.set(z,L.indices)),L.indices===null&&delete L.indices}const k=await this.processMaterialAsync(g[D[R].materialIndex]);k!==null&&(L.material=k),_.push(L)}M===!0&&c.setIndex(null),f.primitives=_,r.meshes||(r.meshes=[]),await this._invokeAllAsync(function(R){R.writeMesh&&R.writeMesh(e,f)});const N=r.meshes.push(f)-1;return t.meshes.set(l,N),N}detectMeshQuantization(e,t){if(this.extensionsUsed[Id])return;let r;switch(t.array.constructor){case Int8Array:r="byte";break;case Uint8Array:r="unsigned byte";break;case Int16Array:r="short";break;case Uint16Array:r="unsigned short";break;default:return}t.normalized&&(r+=" normalized");const a=e.split("_",1)[0];Bg[a]&&Bg[a].includes(r)&&(this.extensionsUsed[Id]=!0,this.extensionsRequired[Id]=!0)}processCamera(e){const t=this.json;t.cameras||(t.cameras=[]);const r=e.isOrthographicCamera,a={type:r?"orthographic":"perspective"};return r?a.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:a.perspective={aspectRatio:e.aspect,yfov:ic.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(a.name=e.type),t.cameras.push(a)-1}processAnimation(e,t){const r=this.json,a=this.nodeMap;r.animations||(r.animations=[]),e=lc.Utils.mergeMorphTargetTracks(e.clone(),t);const l=e.tracks,c=[],d=[];for(let f=0;f<l.length;++f){const p=l[f],_=Pt.parseTrackName(p.name);let x=Pt.findNode(t,_.nodeName);const S=jg[_.propertyName];if(_.objectName==="bones"&&(x.isSkinnedMesh===!0?x=x.skeleton.getBoneByName(_.objectIndex):x=void 0),!x||!S){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',p.name);continue}const y=1;let b=p.values.length/p.times.length;S===jg.morphTargetInfluences&&(b/=x.morphTargetInfluences.length);let w;p.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(w="CUBICSPLINE",b/=3):p.getInterpolation()===Qv?w="STEP":w="LINEAR",d.push({input:this.processAccessor(new Ht(p.times,y)),output:this.processAccessor(new Ht(p.values,b)),interpolation:w}),c.push({sampler:d.length-1,target:{node:a.get(x),path:S}})}return r.animations.push({name:e.name||"clip_"+r.animations.length,samplers:d,channels:c}),r.animations.length-1}processSkin(e){const t=this.json,r=this.nodeMap,a=t.nodes[r.get(e)],l=e.skeleton;if(l===void 0)return null;const c=e.skeleton.bones[0];if(c===void 0)return null;const d=[],f=new Float32Array(l.bones.length*16),p=new zt;for(let x=0;x<l.bones.length;++x)d.push(r.get(l.bones[x])),p.copy(l.boneInverses[x]),p.multiply(e.bindMatrix).toArray(f,x*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Ht(f,16)),joints:d,skeleton:r.get(c)}),a.skin=t.skins.length-1}async processNodeAsync(e){const t=this.json,r=this.options,a=this.nodeMap;t.nodes||(t.nodes=[]);const l={};if(r.trs){const d=e.quaternion.toArray(),f=e.position.toArray(),p=e.scale.toArray();so(d,[0,0,0,1])||(l.rotation=d),so(f,[0,0,0])||(l.translation=f),so(p,[1,1,1])||(l.scale=p)}else e.matrixAutoUpdate&&e.updateMatrix(),Lb(e.matrix)===!1&&(l.matrix=e.matrix.elements);if(e.name!==""&&(l.name=String(e.name)),this.serializeUserData(e,l),e.isMesh||e.isLine||e.isPoints){const d=await this.processMeshAsync(e);d!==null&&(l.mesh=d)}else e.isCamera&&(l.camera=this.processCamera(e));if(e.isSkinnedMesh&&this.skins.push(e),e.children.length>0){const d=[];for(let f=0,p=e.children.length;f<p;f++){const _=e.children[f];if(_.visible||r.onlyVisible===!1){const x=await this.processNodeAsync(_);x!==null&&d.push(x)}}d.length>0&&(l.children=d)}await this._invokeAllAsync(function(d){d.writeNode&&d.writeNode(e,l)});const c=t.nodes.push(l)-1;return a.set(e,c),c}async processSceneAsync(e){const t=this.json,r=this.options;t.scenes||(t.scenes=[],t.scene=0);const a={};e.name!==""&&(a.name=e.name),t.scenes.push(a);const l=[];for(let c=0,d=e.children.length;c<d;c++){const f=e.children[c];if(f.visible||r.onlyVisible===!1){const p=await this.processNodeAsync(f);p!==null&&l.push(p)}}l.length>0&&(a.nodes=l),this.serializeUserData(e,a)}async processObjectsAsync(e){const t=new sc;t.name="AuxScene";for(let r=0;r<e.length;r++)t.children.push(e[r]);await this.processSceneAsync(t)}async processInputAsync(e){const t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(a){a.beforeParse&&a.beforeParse(e)});const r=[];for(let a=0;a<e.length;a++)e[a]instanceof sc?await this.processSceneAsync(e[a]):r.push(e[a]);r.length>0&&await this.processObjectsAsync(r);for(let a=0;a<this.skins.length;++a)this.processSkin(this.skins[a]);for(let a=0;a<t.animations.length;++a)this.processAnimation(t.animations[a],e[0]);await this._invokeAllAsync(function(a){a.afterParse&&a.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,r=this.plugins.length;t<r;t++)await e(this.plugins[t])}}class Ub{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}const r=this.writer,a=r.json,l=r.extensionsUsed,c={};e.name&&(c.name=e.name),c.color=e.color.toArray(),c.intensity=e.intensity,e.isDirectionalLight?c.type="directional":e.isPointLight?(c.type="point",e.distance>0&&(c.range=e.distance)):e.isSpotLight&&(c.type="spot",e.distance>0&&(c.range=e.distance),c.spot={},c.spot.innerConeAngle=(1-e.penumbra)*e.angle,c.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),l[this.name]||(a.extensions=a.extensions||{},a.extensions[this.name]={lights:[]},l[this.name]=!0);const d=a.extensions[this.name].lights;d.push(c),t.extensions=t.extensions||{},t.extensions[this.name]={light:d.length-1}}}class Fb{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;const a=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},a[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}}class Ob{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;const r=this.writer,a=r.extensionsUsed,l={};if(l.clearcoatFactor=e.clearcoat,e.clearcoatMap){const c={index:await r.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};r.applyTextureTransform(c,e.clearcoatMap),l.clearcoatTexture=c}if(l.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){const c={index:await r.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};r.applyTextureTransform(c,e.clearcoatRoughnessMap),l.clearcoatRoughnessTexture=c}if(e.clearcoatNormalMap){const c={index:await r.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(c.scale=e.clearcoatNormalScale.x),r.applyTextureTransform(c,e.clearcoatNormalMap),l.clearcoatNormalTexture=c}t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class zb{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;const a=this.writer.extensionsUsed,l={};l.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class Bb{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;const r=this.writer,a=r.extensionsUsed,l={};if(l.iridescenceFactor=e.iridescence,e.iridescenceMap){const c={index:await r.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};r.applyTextureTransform(c,e.iridescenceMap),l.iridescenceTexture=c}if(l.iridescenceIor=e.iridescenceIOR,l.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){const c={index:await r.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};r.applyTextureTransform(c,e.iridescenceThicknessMap),l.iridescenceThicknessTexture=c}t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class jb{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const r=this.writer,a=r.extensionsUsed,l={};if(l.transmissionFactor=e.transmission,e.transmissionMap){const c={index:await r.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};r.applyTextureTransform(c,e.transmissionMap),l.transmissionTexture=c}t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class Vb{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const r=this.writer,a=r.extensionsUsed,l={};if(l.thicknessFactor=e.thickness,e.thicknessMap){const c={index:await r.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};r.applyTextureTransform(c,e.thicknessMap),l.thicknessTexture=c}e.attenuationDistance!==1/0&&(l.attenuationDistance=e.attenuationDistance),l.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class Hb{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;const a=this.writer.extensionsUsed,l={};l.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class Gb{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Cb)&&!e.specularIntensityMap&&!e.specularColorMap)return;const r=this.writer,a=r.extensionsUsed,l={};if(e.specularIntensityMap){const c={index:await r.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};r.applyTextureTransform(c,e.specularIntensityMap),l.specularTexture=c}if(e.specularColorMap){const c={index:await r.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};r.applyTextureTransform(c,e.specularColorMap),l.specularColorTexture=c}l.specularFactor=e.specularIntensity,l.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class Wb{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;const r=this.writer,a=r.extensionsUsed,l={};if(e.sheenRoughnessMap){const c={index:await r.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};r.applyTextureTransform(c,e.sheenRoughnessMap),l.sheenRoughnessTexture=c}if(e.sheenColorMap){const c={index:await r.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};r.applyTextureTransform(c,e.sheenColorMap),l.sheenColorTexture=c}l.sheenRoughnessFactor=e.sheenRoughness,l.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class Xb{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;const r=this.writer,a=r.extensionsUsed,l={};if(e.anisotropyMap){const c={index:await r.processTextureAsync(e.anisotropyMap)};r.applyTextureTransform(c,e.anisotropyMap),l.anisotropyTexture=c}l.anisotropyStrength=e.anisotropy,l.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class $b{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;const a=this.writer.extensionsUsed,l={};l.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class qb{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;const r=this.writer,a=r.extensionsUsed,l={};if(e.bumpMap){const c={index:await r.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};r.applyTextureTransform(c,e.bumpMap),l.bumpTexture=c}l.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class Yb{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;const r=this.writer,a=e,l=new Float32Array(a.count*3),c=new Float32Array(a.count*4),d=new Float32Array(a.count*3),f=new zt,p=new J,_=new kr,x=new J;for(let y=0;y<a.count;y++)a.getMatrixAt(y,f),f.decompose(p,_,x),p.toArray(l,y*3),_.toArray(c,y*4),x.toArray(d,y*3);const S={TRANSLATION:r.processAccessor(new Ht(l,3)),ROTATION:r.processAccessor(new Ht(c,4)),SCALE:r.processAccessor(new Ht(d,3))};a.instanceColor&&(S._COLOR_0=r.processAccessor(a.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:S},r.extensionsUsed[this.name]=!0,r.extensionsRequired[this.name]=!0}}lc.Utils={insertKeyframe:function(s,e){const r=s.getValueSize(),a=new s.TimeBufferType(s.times.length+1),l=new s.ValueBufferType(s.values.length+r),c=s.createInterpolant(new s.ValueBufferType(r));let d;if(s.times.length===0){a[0]=e;for(let f=0;f<r;f++)l[f]=0;d=0}else if(e<s.times[0]){if(Math.abs(s.times[0]-e)<.001)return 0;a[0]=e,a.set(s.times,1),l.set(c.evaluate(e),0),l.set(s.values,r),d=0}else if(e>s.times[s.times.length-1]){if(Math.abs(s.times[s.times.length-1]-e)<.001)return s.times.length-1;a[a.length-1]=e,a.set(s.times,0),l.set(s.values,0),l.set(c.evaluate(e),s.values.length),d=a.length-1}else for(let f=0;f<s.times.length;f++){if(Math.abs(s.times[f]-e)<.001)return f;if(s.times[f]<e&&s.times[f+1]>e){a.set(s.times.slice(0,f+1),0),a[f+1]=e,a.set(s.times.slice(f+1),f+2),l.set(s.values.slice(0,(f+1)*r),0),l.set(c.evaluate(e),(f+1)*r),l.set(s.values.slice((f+1)*r),(f+2)*r),d=f+1;break}}return s.times=a,s.values=l,d},mergeMorphTargetTracks:function(s,e){const t=[],r={},a=s.tracks;for(let l=0;l<a.length;++l){let c=a[l];const d=Pt.parseTrackName(c.name),f=Pt.findNode(e,d.nodeName);if(d.propertyName!=="morphTargetInfluences"||d.propertyIndex===void 0){t.push(c);continue}if(c.createInterpolant!==c.InterpolantFactoryMethodDiscrete&&c.createInterpolant!==c.InterpolantFactoryMethodLinear){if(c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),c=c.clone(),c.setInterpolation(ey)}const p=f.morphTargetInfluences.length,_=f.morphTargetDictionary[d.propertyIndex];if(_===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+d.propertyIndex);let x;if(r[f.uuid]===void 0){x=c.clone();const y=new x.ValueBufferType(p*x.times.length);for(let b=0;b<x.times.length;b++)y[b*p+_]=x.values[b];x.name=(d.nodeName||"")+".morphTargetInfluences",x.values=y,r[f.uuid]=x,t.push(x);continue}const S=c.createInterpolant(new c.ValueBufferType(1));x=r[f.uuid];for(let y=0;y<x.times.length;y++)x.values[y*p+_]=S.evaluate(x.times[y]);for(let y=0;y<c.times.length;y++){const b=this.insertKeyframe(x,c.times[y]);x.values[b*p+_]=c.values[y]}}return s.tracks=t,s},toFloat32BufferAttribute:function(s){const e=new Ht(new Float32Array(s.count*s.itemSize),s.itemSize,!1);if(!s.normalized&&!s.isInterleavedBufferAttribute)return e.array.set(s.array),e;for(let t=0,r=s.count;t<r;t++)for(let a=0;a<s.itemSize;a++)e.setComponent(t,a,s.getComponent(t,a));return e}};function Kb(s,e="ParamCAD_Part"){return new Promise((t,r)=>{const a=s?.parts?.length?s.parts:s?.mesh?[{name:e,color:"#94a3b8",mesh:s.mesh}]:[],l=new sc,c=[];for(const f of a){const p=new Bn;p.setAttribute("position",new Ht(new Float32Array(f.mesh.vertices),3)),p.setAttribute("normal",new Ht(new Float32Array(f.mesh.normals),3)),p.setIndex(new Ht(new Uint32Array(f.mesh.triangles),1)),p.rotateX(-Math.PI/2),p.scale(.001,.001,.001);const _=new z_({color:new xt(f.color||"#94a3b8"),metalness:.45,roughness:.36}),x=new ci(p,_);x.name=f.name||e,l.add(x),c.push(p,_)}new lc().parse(l,f=>{c.forEach(p=>p.dispose()),t(new Blob([f],{type:"model/gltf-binary"}))},f=>{c.forEach(p=>p.dispose()),r(f)},{binary:!0})})}function Zb(s,e="ParamCAD_Part"){const t=s?.parts?.length?s.parts:s?.mesh?[{name:e,mesh:s.mesh}]:[],r=["# ParamCAD Worktable OBJ Export (Units: mm)",`# Product: ${e}`];let a=1;for(const l of t){r.push(`o ${(l.name||"Part").replace(/\s+/g,"_")}`);const c=l.mesh.vertices,d=l.mesh.triangles;for(let f=0;f<c.length;f+=3)r.push(`v ${c[f].toFixed(3)} ${c[f+1].toFixed(3)} ${c[f+2].toFixed(3)}`);for(let f=0;f<d.length;f+=3)r.push(`f ${d[f]+a} ${d[f+1]+a} ${d[f+2]+a}`);a+=c.length/3}return r.join(`
`)}function Jb({open:s,onClose:e,docName:t,params:r,features:a,mode:l,buildResult:c}){const[d,f]=we.useState(null),[p,_]=we.useState(""),[x,S]=we.useState("");if(!s)return null;const y=(t||"ParamCAD_Part").replace(/[\\/:*?"<>|]+/g,"_"),b=c?.parts||[],w=b.length>1,M=async(T,U)=>{f(T),_("");try{await U()}catch(j){_(`导出失败：${j?.ErrCau||j?.message||j}`)}finally{f(null)}},g=()=>M("step",async()=>{const T=await os.exportSTEP(y);Ei(T,`${y}.step`,"application/step"),_(`已导出 ${y}.step（ISO 10303-21 AP214 ${w?`含 ${b.length} 个独立命名彩色子零件的装配体`:"真 B-Rep 实体"}，可直接导入 SolidWorks / UG NX / Creo / CATIA / Fusion 360 / Inventor / AutoCAD！）`)}),D=()=>M("bom",async()=>{const T=["序号","零件名称","材质","尺寸 X (mm)","尺寸 Y (mm)","尺寸 Z (mm)","体积 (cm³)","B-Rep 面数"],U=(b.length?b:[{name:y,material:"主体",bbox:c?.metrics?.bbox||{x:0,y:0,z:0},volumeCm3:c?.metrics?.volumeCm3||0,faceCount:c?.metrics?.faceCount||0}]).map((Z,le)=>[le+1,Z.name,Z.material||"-",Z.bbox?.x??0,Z.bbox?.y??0,Z.bbox?.z??0,Z.volumeCm3??0,Z.faceCount??0].join(",")),j="\uFEFF"+[T.join(","),...U].join(`\r
`);Ei(j,`${y}_BOM.csv`,"text/csv;charset=utf-8"),_(`已导出工程物料清单 ${y}_BOM.csv（共 ${U.length} 项，可直接用 Excel 打开）`)}),N=()=>M("vba",async()=>{const T=bh({docName:y,params:r,features:a,mode:l,stepFilename:`${y}.step`});Ei(T,`${y}_SolidWorksMacro.bas`,"text/plain;charset=utf-8"),_(`已导出 SolidWorks 参数化宏 ${y}_SolidWorksMacro.bas（含全部全局变量与特征代码）`)}),R=()=>M("eq",async()=>{const T=zg(r);Ei(T,`${y}_Equations.txt`,"text/plain;charset=utf-8"),_(`已导出 SolidWorks 方程式表 ${y}_Equations.txt（工具 → 方程式 → 输入）`)}),O=()=>M("bundle",async()=>{const T=await os.exportSTEP(y);Ei(T,`${y}.step`,"application/step");const U=bh({docName:y,params:r,features:a,mode:l,stepFilename:`${y}.step`});setTimeout(()=>Ei(U,`${y}_SolidWorksMacro.bas`,"text/plain;charset=utf-8"),220);const j=zg(r);setTimeout(()=>Ei(j,`${y}_Equations.txt`,"text/plain;charset=utf-8"),440),_("已一键打包导出主流 CAD 工程交付套件：STEP 装配体 + SolidWorks VBA 宏 + 方程式表！")}),L=()=>M("stl",async()=>{const T=await os.exportSTL(y,.08);Ei(T,`${y}.stl`,"model/stl"),_(`已导出高精度水密二进制 STL：${y}.stl`)}),k=()=>M("obj",async()=>{const T=Zb(c,y);Ei(T,`${y}.obj`,"text/plain;charset=utf-8"),_(`已导出分组 Wavefront OBJ：${y}.obj（兼容 Rhino / Blender / 3ds Max / AutoCAD）`)}),z=()=>M("glb",async()=>{if(!c)throw new Error("尚未生成 3D 网格");const T=await Kb(c,y);Ei(T,`${y}.glb`,"model/gltf-binary"),_(`已导出多材质 ${y}.glb（可直接拖入 AERO STUDIO 3D 产品展台渲染展示！）`)}),E=()=>M("svg",async()=>{const T=await os.exportBlueprintSVG(y);S(T),Ei(T,`${y}_Blueprint.svg`,"image/svg+xml;charset=utf-8"),_(`已生成并下载 4 视图 OpenCASCADE 精确工程图纸：${y}_Blueprint.svg`)});return h.jsx("div",{className:"modal-backdrop",onClick:e,children:h.jsxs("div",{className:"modal-box",style:{maxWidth:860},onClick:T=>T.stopPropagation(),children:[h.jsxs("div",{className:"modal-header",children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9,fontWeight:700,fontSize:15},children:[h.jsx(na,{size:18,style:{color:"#ef4444"}}),h.jsx("span",{children:"主流 CAD 软件导出中心（SolidWorks · UG NX · Creo · CATIA · Fusion 360 · AutoCAD）"})]}),h.jsx("button",{className:"btn btn-icon btn-ghost",onClick:e,children:h.jsx(us,{size:16})})]}),h.jsxs("div",{className:"modal-body",children:[h.jsxs("div",{style:{padding:"10px 14px",marginBottom:14,borderRadius:"var(--radius-md)",background:"rgba(239, 68, 68, 0.09)",border:"1px solid rgba(239, 68, 68, 0.35)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12},children:[h.jsxs("div",{style:{fontSize:12,lineHeight:1.55,color:"var(--text-1)"},children:[h.jsx("b",{style:{color:"#fca5a5"},children:"通用 CAD 导入指南："}),"优先下载 ",h.jsx("b",{children:".STEP (AP214)"})," —— 由 OpenCASCADE 工业内核导出精确解析 B-Rep 实体",w?`（当前含 ${b.length} 个独立命名彩色子零件，导入后自动拆分为装配体结构树！）`:"","，直接拖入 ",h.jsx("b",{children:"SolidWorks / UG NX / Creo / CATIA / Fusion 360 / Inventor / AutoCAD"})," 即可精确编辑、配合与出工程图。"]}),h.jsxs("button",{className:"btn btn-sw",disabled:d!==null,onClick:O,style:{flexShrink:0},children:[d==="bundle"?h.jsx(Qs,{size:14,className:"spin"}):h.jsx(na,{size:14}),"一键打包导出"]})]}),p&&h.jsxs("div",{style:{padding:"8px 12px",marginBottom:12,borderRadius:6,background:"var(--success-dim)",border:"1px solid rgba(34, 197, 94, 0.4)",color:"#bbf7d0",fontSize:12,display:"flex",alignItems:"center",gap:8},children:[h.jsx(Ah,{size:15})," ",p]}),h.jsxs("div",{className:"export-grid",children:[h.jsxs("div",{className:"export-card featured",children:[h.jsxs("div",{className:"export-card-title",children:[h.jsx("span",{children:"通用 CAD 多实体装配 STEP"}),h.jsx("span",{className:"export-badge sw",children:".STEP (AP214)"})]}),h.jsx("p",{className:"export-desc",children:"ISO 10303-21 精确 B-Rep 解析实体（毫米单位），原生兼容 SolidWorks、UG NX、Creo、CATIA、Fusion 360、Inventor、AutoCAD、Rhino，保留全部子零件命名与颜色。"}),h.jsxs("button",{className:"btn btn-sw",disabled:d!==null,onClick:g,children:[d==="step"?h.jsx(Qs,{size:14,className:"spin"}):h.jsx(na,{size:14}),"下载 ",y,".step"]})]}),h.jsxs("div",{className:"export-card featured",children:[h.jsxs("div",{className:"export-card-title",children:[h.jsx("span",{children:"SolidWorks 参数化 VBA 宏 & 方程式"}),h.jsx("span",{className:"export-badge sw",children:".BAS / .TXT"})]}),h.jsxs("p",{className:"export-desc",children:["自动生成 SolidWorks API 宏脚本与全局变量方程式表（含当前 ",r.length," 个驱动参数），可在 SolidWorks 中通过方程式联动修改尺寸。"]}),h.jsxs("div",{style:{display:"flex",gap:6},children:[h.jsxs("button",{className:"btn btn-primary",style:{flex:1},disabled:d!==null,onClick:N,children:[h.jsx(Qg,{size:13})," VBA 宏 (.bas)"]}),h.jsxs("button",{className:"btn",style:{flex:1},disabled:d!==null,onClick:R,children:[h.jsx(Vx,{size:13})," 方程式 (.txt)"]})]})]}),h.jsxs("div",{className:"export-card",children:[h.jsxs("div",{className:"export-card-title",children:[h.jsx("span",{children:"4 视图精确工程图纸 (HLR 消隐)"}),h.jsx("span",{className:"export-badge",children:".SVG"})]}),h.jsx("p",{className:"export-desc",children:"基于 OpenCASCADE 隐线消除算法自动生成前/右/俯/等轴四视图矢量工程图纸（含虚线隐藏线与整机包围盒尺寸）。"}),h.jsxs("button",{className:"btn",disabled:d!==null,onClick:E,children:[d==="svg"?h.jsx(Qs,{size:14,className:"spin"}):h.jsx(zd,{size:14}),"生成并下载工程图纸 (.svg)"]})]}),h.jsxs("div",{className:"export-card",children:[h.jsxs("div",{className:"export-card-title",children:[h.jsx("span",{children:"产品零部件物料清单 (BOM)"}),h.jsx("span",{className:"export-badge",children:".CSV"})]}),h.jsx("p",{className:"export-desc",children:"导出包含每个子零件名称、建议材质、包围盒尺寸 (mm)、体积 (cm³) 与拓扑面数的结构化 BOM 表格，方便采购与工艺核算。"}),h.jsxs("button",{className:"btn",disabled:d!==null,onClick:D,children:[h.jsx(sv,{size:14})," 导出 BOM 清单 (.csv)"]})]}),h.jsxs("div",{className:"export-card",children:[h.jsxs("div",{className:"export-card-title",children:[h.jsx("span",{children:"3D 打印 / 通用网格 (STL & OBJ)"}),h.jsx("span",{className:"export-badge",children:".STL / .OBJ"})]}),h.jsx("p",{className:"export-desc",children:"导出水密二进制 STL（切片打印）或按零件分组的 Wavefront OBJ（适配 Rhino、Blender、3ds Max、AutoCAD）。"}),h.jsxs("div",{style:{display:"flex",gap:6},children:[h.jsxs("button",{className:"btn",style:{flex:1},disabled:d!==null,onClick:L,children:[h.jsx(Rh,{size:13})," 下载 .STL"]}),h.jsxs("button",{className:"btn",style:{flex:1},disabled:d!==null,onClick:k,children:[h.jsx(Ud,{size:13})," 下载 .OBJ"]})]})]}),h.jsxs("div",{className:"export-card",children:[h.jsxs("div",{className:"export-card-title",children:[h.jsx("span",{children:"多材质 3D 展示模型 (GLB)"}),h.jsx("span",{className:"export-badge",children:".GLB"})]}),h.jsx("p",{className:"export-desc",children:"标准 glTF 2.0 彩色多零件二进制模型，可直接拖入上级目录的 AERO STUDIO 3D 产品展示程序进行影棚渲染与宣传片录制。"}),h.jsxs("button",{className:"btn",disabled:d!==null,onClick:z,children:[d==="glb"?h.jsx(Qs,{size:14,className:"spin"}):h.jsx(Ud,{size:14}),"下载 ",y,".glb"]})]})]}),x&&h.jsxs("div",{style:{marginTop:14},children:[h.jsx("div",{className:"section-title",style:{marginBottom:6},children:"4 视图矢量工程图预览"}),h.jsx("div",{style:{border:"1px solid var(--border)",borderRadius:8,overflow:"hidden",background:"#090d14"},dangerouslySetInnerHTML:{__html:x}})]})]}),h.jsx("div",{className:"modal-footer",children:h.jsx("button",{className:"btn",onClick:e,children:"关闭"})})]})})}function Qb({open:s,onClose:e,onSelectCase:t,currentDoc:r}){const[a,l]=we.useState(""),[c,d]=we.useState(()=>to()),[f,p]=we.useState(""),[_,x]=we.useState(""),[S,y]=we.useState(!1);if(Ql.useEffect(()=>{s&&(d(to()),p(r?.docName||"自定义参数化零件"))},[s]),!s)return null;const b=c.filter(g=>{if(!a.trim())return!0;const D=a.toLowerCase();return`${g.name} ${g.category} ${g.description} ${(g.tags||[]).join(" ")}`.toLowerCase().includes(D)}),w=()=>{f.trim()&&(uv({name:f.trim(),category:"用户自演化案例",description:_.trim()||"由用户保存并沉淀至知识库的参数化建模案例。",tags:["自定义","user",r.mode],mode:r.mode,params:r.params,features:r.features,ecipCode:r.ecipCode,pipeCode:r.pipeCode}),d(to()),y(!1),x(""))},M=(g,D)=>{g.stopPropagation(),dv(D),d(to())};return h.jsx("div",{className:"modal-backdrop",onClick:e,children:h.jsxs("div",{className:"modal-box",style:{maxWidth:820},onClick:g=>g.stopPropagation(),children:[h.jsxs("div",{className:"modal-header",children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:700,fontSize:15},children:[h.jsx(qg,{size:17,style:{color:"var(--accent)"}}),h.jsxs("span",{children:["结构化参数案例知识库 (CADDesigner Case KB · 共 ",c.length," 项)"]})]}),h.jsx("button",{className:"btn btn-icon btn-ghost",onClick:e,children:h.jsx(us,{size:16})})]}),h.jsxs("div",{className:"modal-body",children:[h.jsxs("div",{style:{display:"flex",gap:8,marginBottom:12},children:[h.jsxs("div",{style:{position:"relative",flex:1},children:[h.jsx(i_,{size:14,style:{position:"absolute",left:10,top:9,color:"var(--text-2)"}}),h.jsx("input",{className:"input",style:{paddingLeft:32},placeholder:"搜索工业案例（法兰、外壳、支架、阶梯轴、散热器、螺钉、放样、弹簧...）",value:a,onChange:g=>l(g.target.value)})]}),h.jsxs("button",{className:"btn btn-purple",onClick:()=>y(g=>!g),children:[h.jsx(ev,{size:14})," 沉淀当前模型到知识库"]})]}),S&&h.jsxs("div",{style:{padding:12,marginBottom:14,borderRadius:8,background:"var(--purple-dim)",border:"1px solid rgba(167, 139, 250, 0.4)",display:"flex",flexDirection:"column",gap:8},children:[h.jsxs("div",{style:{fontWeight:600,color:"#ede9fe",fontSize:12.5},children:[h.jsx(cs,{size:13,style:{display:"inline",marginRight:5}}),"将当前验证通过的参数化零件存入自演化 Case 库（后续 AI Agent 将自动检索复用！）"]}),h.jsx("input",{className:"input",placeholder:"案例名称",value:f,onChange:g=>p(g.target.value)}),h.jsx("input",{className:"input",placeholder:"简要说明用途与关键参数",value:_,onChange:g=>x(g.target.value)}),h.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:6},children:[h.jsx("button",{className:"btn btn-xs",onClick:()=>y(!1),children:"取消"}),h.jsx("button",{className:"btn btn-xs btn-primary",onClick:w,children:"确认保存"})]})]}),h.jsx("div",{className:"case-grid",children:b.map(g=>h.jsxs("div",{className:"case-card",onClick:()=>{t(g),e()},children:[h.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6},children:[h.jsx("span",{style:{fontWeight:700,color:"var(--text-0)",fontSize:13},children:g.name}),h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[h.jsx("span",{className:"export-badge",children:g.category}),g.isUserCase&&h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:D=>M(D,g.id),title:"删除用户案例",children:h.jsx(co,{size:12})})]})]}),h.jsx("p",{style:{fontSize:11.5,color:"var(--text-2)",lineHeight:1.5},children:g.description}),h.jsxs("div",{style:{display:"flex",gap:4,flexWrap:"wrap",marginTop:2},children:[h.jsxs("span",{className:"tag-chip",style:{color:"var(--accent)"},children:[g.params?.length||0," 参数"]}),h.jsx("span",{className:"tag-chip",children:g.mode.toUpperCase()}),(g.tags||[]).slice(0,4).map(D=>h.jsx("span",{className:"tag-chip",children:D},D))]})]},g.id))})]})]})})}const eT=["⚙️","📦","📐","🔩","🌡️","🔧","🌀","➰","🤖","🛸","🏗️","🧊"];function tT({open:s,onClose:e,onCreate:t}){const[r,a]=we.useState("自定义法兰支架"),[l,c]=we.useState("⚙️"),[d,f]=we.useState("blank"),[p,_]=we.useState("three_pane");if(!s)return null;const x=()=>{t({name:r,emoji:l,templateId:d,layout:p}),e()};return h.jsx("div",{className:"modal-backdrop",onClick:e,children:h.jsxs("div",{className:"modal-box",style:{maxWidth:640},onClick:S=>S.stopPropagation(),children:[h.jsxs("div",{className:"modal-header",children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:700,fontSize:14.5},children:[h.jsx(lo,{size:16,style:{color:"var(--accent)"}}),h.jsx("span",{children:"新建参数化建模工作台项目"})]}),h.jsx("button",{className:"btn btn-icon btn-ghost",onClick:e,children:h.jsx(us,{size:16})})]}),h.jsxs("div",{className:"modal-body",style:{display:"flex",flexDirection:"column",gap:14},children:[h.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr auto",gap:12},children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"1. 项目名称（也将用于 SolidWorks STEP 文件名）"}),h.jsx("input",{className:"input",value:r,onChange:S=>a(S.target.value),placeholder:"例如：电机安装座 / 传感器外壳"})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"图标"}),h.jsx("div",{style:{display:"flex",gap:3,flexWrap:"wrap",maxWidth:210},children:eT.map(S=>h.jsx("button",{className:`btn btn-xs ${l===S?"btn-active":"btn-ghost"}`,style:{width:28,height:28,fontSize:14,padding:0},onClick:()=>c(S),children:S},S))})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"2. 选择多窗口分栏布局预设（进入后可随时切换与拖拽缩放）"}),h.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:8},children:pv.map(S=>h.jsxs("div",{onClick:()=>_(S.id),style:{padding:"9px 11px",borderRadius:9,border:`1.5px solid ${p===S.id?"var(--accent)":"var(--border)"}`,background:p===S.id?"var(--accent-dim)":"var(--bg-2)",cursor:"pointer"},children:[h.jsx("div",{style:{fontWeight:700,fontSize:12.5},children:S.label}),h.jsx("div",{style:{fontSize:11,color:"var(--text-2)",marginTop:2},children:S.desc})]},S.id))})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"3. 选择初始模板（或空白起步交由 AI 智能体生成）"}),h.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:7,maxHeight:190,overflowY:"auto"},children:[h.jsxs("div",{onClick:()=>f("blank"),style:{padding:"8px 10px",borderRadius:8,border:`1.5px solid ${d==="blank"?"var(--accent)":"var(--border)"}`,background:d==="blank"?"var(--accent-dim)":"var(--bg-2)",cursor:"pointer"},children:[h.jsx("div",{style:{fontWeight:700,fontSize:12},children:"✨ 空白参数底座"}),h.jsx("div",{style:{fontSize:10.5,color:"var(--text-2)",marginTop:2},children:"从零开始或 AI 生成"})]}),oa.map(S=>h.jsxs("div",{onClick:()=>{f(S.id),a(S.name.split(" ")[0]+"_定制")},style:{padding:"8px 10px",borderRadius:8,border:`1.5px solid ${d===S.id?"var(--accent)":"var(--border)"}`,background:d===S.id?"var(--accent-dim)":"var(--bg-2)",cursor:"pointer"},children:[h.jsx("div",{style:{fontWeight:700,fontSize:12},children:S.name.split(" ")[0]}),h.jsx("div",{style:{fontSize:10.5,color:"var(--text-2)",marginTop:2},children:S.category})]},S.id))]})]})]}),h.jsxs("div",{className:"modal-footer",children:[h.jsx("button",{className:"btn",onClick:e,children:"取消"}),h.jsxs("button",{className:"btn btn-primary",onClick:x,children:[h.jsx(Ch,{size:14})," 创建并进入多窗口工作台"]})]})]})})}function nT(){const s=typeof window<"u"?new URLSearchParams(window.location.search):null,e=s?.get("embed")==="dsh",t=s?.get("view")||"control_room",[r,a]=we.useState(()=>localStorage.getItem("paramcad_theme")||"dark"),[l,c]=we.useState(!1),[d,f]=we.useState(()=>gv()),[p,_]=we.useState(t),[x,S]=we.useState("loading"),[y,b]=we.useState(null),[w,M]=we.useState(null),[g,D]=we.useState([]),[N,R]=we.useState("aluminum"),[O,L]=we.useState(!1),[k,z]=we.useState(!1),[E,T]=we.useState(!1),[U,j]=we.useState(!1),[Z,le]=we.useState(!1),pe=we.useRef(null),re=we.useRef(0),_e=we.useRef(null),H=we.useRef(0),q=p==="control_room"?null:d.find(ve=>ve.id===p)||d[0]||null;we.useEffect(()=>{document.documentElement.setAttribute("data-theme",r),localStorage.setItem("paramcad_theme",r)},[r]),we.useEffect(()=>{_v(d)},[d]);const de=we.useCallback((ve,Ee)=>{if(!(typeof window>"u"||window.parent===window))try{window.parent.postMessage({type:"paramcad:state",activeView:Ee,projects:(ve||[]).map(Re=>({id:Re.id,name:Re.name,emoji:Re.emoji||"⚙️",status:Re.status||"idle",category:Re.category||""}))},"*")}catch{}},[]);we.useEffect(()=>{if(!(typeof window>"u"||window.parent===window))try{window.parent.postMessage({type:"paramcad:ready"},"*")}catch{}},[]),we.useEffect(()=>{de(d,p)},[d,p,de]),we.useEffect(()=>{const ve=Ee=>{const Re=Ee?.data;if(!(!Re||typeof Re!="object"))if(Re.type==="paramcad:navigate"){const be=Re.view||"control_room";D([]),M(null),_(be)}else Re.type==="paramcad:new-project"?le(!0):Re.type==="paramcad:request-state"&&de(d,p)};return window.addEventListener("message",ve),()=>window.removeEventListener("message",ve)},[d,p,de]);const B=we.useCallback((ve,Ee)=>{f(Re=>Re.map(be=>{if(be.id!==ve)return be;const Ye=typeof Ee=="function"?Ee(be):Ee;return{...be,...Ye,updatedAt:Date.now()}}))},[]),Q=we.useCallback(ve=>{q&&B(q.id,ve)},[q,B]),ee=we.useCallback(async(ve=null)=>{const Ee=ve||q;if(!Ee)return null;const Re=++re.current;S("busy"),B(Ee.id,{status:"working",statusNote:"OpenCASCADE B-Rep 实体重算中..."});try{const be=await os.build({docName:Ee.name,mode:Ee.mode||"ecip",params:Ee.params||[],features:Ee.features||[],code:Ee.ecipCode||"",pipeCode:Ee.pipeCode||""});return Re!==re.current||(b(be),M(null),S("ready"),B(Ee.id,{status:"ready",metrics:be.metrics,lastBuildMs:be.metrics.buildMs,statusNote:`B-Rep 生成就绪 · ${be.metrics.bbox.x}×${be.metrics.bbox.y}×${be.metrics.bbox.z} mm · ${be.metrics.volumeCm3} cm³ (${be.metrics.watertight?"WT=OK":"OPEN"})`}),D(Ye=>[...Ye.slice(-14),{projectId:Ee.id,docName:Ee.name,mode:Ee.mode,params:JSON.parse(JSON.stringify(Ee.params||[])),features:JSON.parse(JSON.stringify(Ee.features||[])),ecipCode:Ee.ecipCode||"",pipeCode:Ee.pipeCode||""}])),be}catch(be){if(Re!==re.current)throw be;const Ye=be?.ErrCau?be:{ErrCau:be?.message||String(be),ErrLoc:"OpenCASCADE Kernel",CorrAct:"检查参数范围、特征顺序或点击「撤销」回滚到上一有效状态。"};throw M(Ye),S("error"),B(Ee.id,{status:"attention",statusNote:`约束待处理: ${Ye.ErrCau}`}),Ye}},[q,B]);we.useEffect(()=>{let ve=!0;return(async()=>{try{if(S("loading"),await os.init(),!ve)return;S("ready")}catch(Ee){if(!ve)return;S("error"),M({ErrCau:`OpenCASCADE WASM 初始化失败: ${Ee?.ErrCau||Ee?.message||Ee}`,ErrLoc:"Worker Boot",CorrAct:"请确认浏览器支持 WebAssembly 并刷新页面。"})}})(),()=>{ve=!1}},[]),we.useEffect(()=>{if(!(x==="loading"||!q))return _e.current&&clearTimeout(_e.current),_e.current=setTimeout(()=>{ee(q).then(()=>{setTimeout(()=>pe.current?.fitCamera("iso"),60)}).catch(()=>{})},160),()=>{_e.current&&clearTimeout(_e.current)}},[p,x==="loading",q?.mode,q?.params,q?.features]),we.useEffect(()=>{let ve=!0,Ee=null;const Re=async()=>{try{const Ye=await fetch("/paramcad-api/latest",{cache:"no-store"});if(!ve||!Ye.ok)return;L(!0);const Ie=await Ye.json();if(Ie?.version&&Ie.version!==H.current&&Ie.model){H.current=Ie.version;const I=Ie.model,A=`proj_dsh_${(I.docName||"part").replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_")}`,te={id:A,name:I.docName||"DSH_Part",fullName:`${I.docName||"DSH_Part"} (DeepSeek Agent)`,emoji:"🤖",category:"DSH 智能体同步",description:"由 DeepSeek Harness Agent 实时构建并同步的精确参数化 B-Rep 零件。",mode:I.mode||"ecip",layout:"three_pane",status:"working",statusNote:"正在同步 DeepSeek Agent 新建模型...",params:I.params||[],features:I.features||[],ecipCode:I.ecipCode||"",pipeCode:I.pipeCode||"",metrics:null,updatedAt:Date.now(),lastBuildMs:null};f(ge=>ge.some(me=>me.id===A)?ge.map(me=>me.id===A?{...me,...te}:me):[te,...ge]),_(A)}Ee=setTimeout(Re,1800)}catch{}},be=setTimeout(Re,900);return()=>{ve=!1,clearTimeout(be),clearTimeout(Ee)}},[]);const X=ve=>{D([]),M(null),_(ve)},se=ve=>{_(ve),setTimeout(()=>T(!0),450)},ae=ve=>{const Ee=Cm(ve);f(Re=>[Ee,...Re]),_(Ee.id)},he=ve=>{const Ee={id:`proj_req_${Date.now()}`,name:ve.docName||"自定义产品",fullName:ve.docName||"自定义产品",emoji:ve.emoji||"🗄️",category:ve.category||"需求生成产品",description:ve.summary||ve.originalPrompt||"",mode:ve.mode||"ecip",layout:"three_pane",status:"working",statusNote:`正在根据需求构建「${ve.docName}」多零件 B-Rep 装配体...`,params:JSON.parse(JSON.stringify(ve.params||[])),features:[],ecipCode:ve.ecipCode||"",pipeCode:ve.pipeCode||"",metrics:null,updatedAt:Date.now(),lastBuildMs:null};D([]),M(null),f(Re=>[Ee,...Re]),_(Ee.id)},Se=ve=>{f(Ee=>{const Re=Ee.filter(be=>be.id!==ve);return p===ve&&_("control_room"),Re})},Pe=ve=>{if(!q){const Re=Cm({name:ve.name.split(" ")[0],emoji:"⚙️",templateId:ve.id,layout:"three_pane"});f(be=>[Re,...be]),_(Re.id);return}const Ee={...q,name:ve.name.split(" ")[0],mode:ve.mode||"ecip",params:JSON.parse(JSON.stringify(ve.params||[])),features:JSON.parse(JSON.stringify(ve.features||[])),ecipCode:ve.ecipCode||"",pipeCode:ve.pipeCode||""};Q(Ee),ee(Ee).then(()=>setTimeout(()=>pe.current?.fitCamera("iso"),60)).catch(()=>{})},Ge=()=>{if(!q||g.length<2)return;const ve=g[g.length-2];D(Re=>Re.slice(0,-1));const Ee={...q,name:ve.docName,mode:ve.mode,params:ve.params,features:ve.features,ecipCode:ve.ecipCode,pipeCode:ve.pipeCode};Q(Ee),ee(Ee).catch(()=>{})},Fe=ve=>{if(!q)return;const Ee={id:`sketch_${Date.now()}`,name:ve.name||"2D 草图拉伸",type:"sketch_extrude",suppressed:!1,props:ve};Q(Re=>({mode:"timeline",features:[...Re.features||[],Ee]}))},tt=(ve,Ee)=>{if(!q)return;const Re=Ee==="cylindrical"?"circle":Ee;if(q.mode==="timeline"){const be=ve==="shell"?{id:`f_${Date.now()}`,name:`抽壳 (${Ee})`,type:"shell",suppressed:!1,props:{face:Ee,thickness:"2.5"}}:ve==="fillet"?{id:`f_${Date.now()}`,name:`倒圆角 (${Re})`,type:"fillet",suppressed:!1,props:{selector:Re,radius:"2.0"}}:{id:`f_${Date.now()}`,name:`倒斜角 (${Re})`,type:"chamfer",suppressed:!1,props:{selector:Re,distance:"1.5"}};Q(Ye=>({features:[...Ye.features||[],be]}))}else if(q.mode==="ecip"){const be=ve==="shell"?`model = shell_rsolid(model, "${Ee}", 2.5);`:ve==="fillet"?`model = fillet_rsolid(model, ql.edges().where(ql.tag("${Re}")), 1.5);`:`model = chamfer_rsolid(model, ql.edges().where(ql.tag("${Re}")), 1.2);`,Ye=q.ecipCode||"",Ie=Ye.includes("return ")?Ye.replace(/return\s+([a-zA-Z0-9_]+)\s*;/,(A,te)=>`${be.replaceAll("model",te)}
return ${te};`):`${Ye}
${be}`,I={...q,ecipCode:Ie};Q({ecipCode:Ie}),ee(I).catch(()=>{})}else if(q.mode==="pipe"){const be=ve==="shell"?`
  | shell("${Ee}", 2.5)`:ve==="fillet"?`
  | fillet("${Re}", 1.5)`:`
  | chamfer("${Re}", 1.2)`,Ye=(q.pipeCode||"")+be,Ie={...q,pipeCode:Ye};Q({pipeCode:Ye}),ee(Ie).catch(()=>{})}},pt=async({docName:ve,mode:Ee,params:Re,ecipCode:be,pipeCode:Ye})=>{const Ie=q||d[0],I={...Ie,name:ve||Ie.name,mode:Ee||"ecip",params:Re||[],features:[],ecipCode:be||"",pipeCode:Ye||Ie.pipeCode||""},A=await ee(I);return B(Ie.id,I),setTimeout(()=>pe.current?.fitCamera("iso"),60),A},W=x==="loading"?"加载 OCCT WASM...":x==="busy"?"B-Rep 重算中...":x==="error"?"约束告警":"OCCT B-Rep 就绪";return h.jsxs("div",{className:"wt-shell",children:[!e&&h.jsx(xv,{projects:d,activeView:p,onSelectView:ve=>{ve==="control_room"?_("control_room"):X(ve)},collapsed:l,onToggleCollapse:()=>c(ve=>!ve),onOpenNewProject:()=>le(!0),onDeleteProject:Se,onOpenCaseKB:()=>j(!0),onOpenExport:()=>T(!0),theme:r,onToggleTheme:()=>a(ve=>ve==="dark"?"light":"dark"),dshConnected:O}),h.jsx("div",{className:"wt-main",children:p==="control_room"||!q?h.jsx(Mv,{projects:d,onOpenProject:X,onQuickExportProject:se,onOpenNewProject:()=>le(!0),onGenerateFromRequirement:he}):h.jsxs(h.Fragment,{children:[h.jsxs("header",{className:"topbar",children:[h.jsxs("div",{className:"topbar-left",children:[h.jsxs("button",{className:"btn btn-xs btn-ghost",onClick:()=>_("control_room"),title:"返回控制室总览",children:[h.jsx(qx,{size:13})," 控制室"]}),h.jsx("span",{style:{color:"var(--border-strong)"},children:"/"}),h.jsx("span",{style:{fontSize:15},children:q.emoji}),h.jsx("input",{className:"doc-title-input",value:q.name,onChange:ve=>Q({name:ve.target.value}),title:"零件名称（用于 SolidWorks 导出文件名）"}),h.jsxs("div",{className:"kernel-pill",children:[h.jsx("span",{className:`kernel-dot ${x}`}),h.jsx("span",{children:W})]})]}),h.jsxs("div",{className:"topbar-center",children:[h.jsxs("div",{className:"layout-pills",title:"切换多窗口分栏布局",children:[h.jsxs("button",{className:`layout-pill ${(q.layout||"three_pane")==="three_pane"?"active":""}`,onClick:()=>Q({layout:"three_pane"}),children:[h.jsx(Kg,{size:12})," 三栏"]}),h.jsxs("button",{className:`layout-pill ${q.layout==="quad_grid"?"active":""}`,onClick:()=>Q({layout:"quad_grid"}),children:[h.jsx(e_,{size:12})," 四窗格"]}),h.jsxs("button",{className:`layout-pill ${q.layout==="split_focus"?"active":""}`,onClick:()=>Q({layout:"split_focus"}),children:[h.jsx(Yg,{size:12})," 双屏"]}),h.jsxs("button",{className:`layout-pill ${q.layout==="zen_3d"?"active":""}`,onClick:()=>Q({layout:"zen_3d"}),children:[h.jsx(Xx,{size:12})," 沉浸 3D"]})]}),h.jsxs("button",{className:"btn btn-xs",onClick:()=>z(!0),children:[h.jsx(Nh,{size:12})," 2D 草图"]}),g.length>1&&h.jsxs("button",{className:"btn btn-xs",onClick:Ge,children:[h.jsx(n_,{size:12})," 撤销"]})]}),h.jsx("div",{className:"topbar-right",children:h.jsxs("button",{className:"btn btn-sm btn-sw",disabled:!y,onClick:()=>T(!0),children:[h.jsx(na,{size:13})," 导出主流 CAD"]})})]}),h.jsx(Ev,{layout:q.layout||"three_pane",docName:q.name,buildResult:y,hasError:!!w,viewportNode:h.jsx(_b,{ref:pe,buildResult:y,isBuilding:x==="busy"||x==="loading",materialKey:N,onMaterialChange:R,onQuickAction:tt}),parameterNode:h.jsx(xb,{mode:q.mode||"ecip",onModeChange:ve=>Q({mode:ve}),params:q.params||[],onParamsChange:ve=>Q({params:ve}),features:q.features||[],onFeaturesChange:ve=>Q({features:ve}),onOpenSketch:()=>z(!0)}),agentNode:h.jsx(bb,{onExecuteFromAgent:pt,onCaptureSixViews:()=>pe.current?.captureSixViews()||[],onSaveToCaseKB:()=>j(!0)}),codeNode:h.jsx(vb,{mode:q.mode||"ecip",onModeChange:ve=>Q({mode:ve}),ecipCode:q.ecipCode||"",onEcipCodeChange:ve=>Q({ecipCode:ve}),pipeCode:q.pipeCode||"",onPipeCodeChange:ve=>Q({pipeCode:ve}),generatedECIP:y?.generatedECIP,params:q.params||[],features:q.features||[],docName:q.name,errorTriple:w,assertions:y?.assertions,txHistory:g,onRollbackTx:Ge,onRunBuild:()=>ee(q).catch(()=>{})})})]})}),h.jsx(tT,{open:Z,onClose:()=>le(!1),onCreate:ae}),h.jsx(Tb,{open:k,onClose:()=>z(!1),onCommitSketch:Fe}),q&&h.jsx(Jb,{open:E,onClose:()=>T(!1),docName:q.name,params:q.params||[],features:q.features||[],mode:q.mode||"ecip",buildResult:y}),h.jsx(Qb,{open:U,onClose:()=>j(!1),onSelectCase:Pe,currentDoc:q?{docName:q.name,mode:q.mode,params:q.params,features:q.features,ecipCode:q.mode==="timeline"&&y?.generatedECIP||q.ecipCode,pipeCode:q.pipeCode}:{docName:"新零件",mode:"ecip",params:[],features:[],ecipCode:"",pipeCode:""}})]})}Px.createRoot(document.getElementById("root")).render(h.jsx(Ql.StrictMode,{children:h.jsx(nT,{})}));
