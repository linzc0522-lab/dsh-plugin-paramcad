(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function Vg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Yu={exports:{}},$a={},Ku={exports:{}},yt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pm;function yx(){if(pm)return yt;pm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),x=Symbol.iterator;function y(B){return B===null||typeof B!="object"?null:(B=x&&B[x]||B["@@iterator"],typeof B=="function"?B:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,w={};function M(B,ee,Ne){this.props=B,this.context=ee,this.refs=w,this.updater=Ne||S}M.prototype.isReactComponent={},M.prototype.setState=function(B,ee){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,ee,"setState")},M.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function _(){}_.prototype=M.prototype;function I(B,ee,Ne){this.props=B,this.context=ee,this.refs=w,this.updater=Ne||S}var P=I.prototype=new _;P.constructor=I,T(P,M.prototype),P.isPureReactComponent=!0;var C=Array.isArray,j=Object.prototype.hasOwnProperty,L={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function O(B,ee,Ne){var ie,fe={},Se=null,_e=null;if(ee!=null)for(ie in ee.ref!==void 0&&(_e=ee.ref),ee.key!==void 0&&(Se=""+ee.key),ee)j.call(ee,ie)&&!k.hasOwnProperty(ie)&&(fe[ie]=ee[ie]);var Ce=arguments.length-2;if(Ce===1)fe.children=Ne;else if(1<Ce){for(var Ie=Array(Ce),he=0;he<Ce;he++)Ie[he]=arguments[he+2];fe.children=Ie}if(B&&B.defaultProps)for(ie in Ce=B.defaultProps,Ce)fe[ie]===void 0&&(fe[ie]=Ce[ie]);return{$$typeof:s,type:B,key:Se,ref:_e,props:fe,_owner:L.current}}function E(B,ee){return{$$typeof:s,type:B.type,key:ee,ref:B.ref,props:B.props,_owner:B._owner}}function A(B){return typeof B=="object"&&B!==null&&B.$$typeof===s}function F(B){var ee={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(Ne){return ee[Ne]})}var D=/\/+/g;function X(B,ee){return typeof B=="object"&&B!==null&&B.key!=null?F(""+B.key):ee.toString(36)}function Q(B,ee,Ne,ie,fe){var Se=typeof B;(Se==="undefined"||Se==="boolean")&&(B=null);var _e=!1;if(B===null)_e=!0;else switch(Se){case"string":case"number":_e=!0;break;case"object":switch(B.$$typeof){case s:case e:_e=!0}}if(_e)return _e=B,fe=fe(_e),B=ie===""?"."+X(_e,0):ie,C(fe)?(Ne="",B!=null&&(Ne=B.replace(D,"$&/")+"/"),Q(fe,ee,Ne,"",function(he){return he})):fe!=null&&(A(fe)&&(fe=E(fe,Ne+(!fe.key||_e&&_e.key===fe.key?"":(""+fe.key).replace(D,"$&/")+"/")+B)),ee.push(fe)),1;if(_e=0,ie=ie===""?".":ie+":",C(B))for(var Ce=0;Ce<B.length;Ce++){Se=B[Ce];var Ie=ie+X(Se,Ce);_e+=Q(Se,ee,Ne,Ie,fe)}else if(Ie=y(B),typeof Ie=="function")for(B=Ie.call(B),Ce=0;!(Se=B.next()).done;)Se=Se.value,Ie=ie+X(Se,Ce++),_e+=Q(Se,ee,Ne,Ie,fe);else if(Se==="object")throw ee=String(B),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.");return _e}function Y(B,ee,Ne){if(B==null)return B;var ie=[],fe=0;return Q(B,ie,"","",function(Se){return ee.call(Ne,Se,fe++)}),ie}function H(B){if(B._status===-1){var ee=B._result;ee=ee(),ee.then(function(Ne){(B._status===0||B._status===-1)&&(B._status=1,B._result=Ne)},function(Ne){(B._status===0||B._status===-1)&&(B._status=2,B._result=Ne)}),B._status===-1&&(B._status=0,B._result=ee)}if(B._status===1)return B._result.default;throw B._result}var ue={current:null},V={transition:null},ae={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:V,ReactCurrentOwner:L};function re(){throw Error("act(...) is not supported in production builds of React.")}return yt.Children={map:Y,forEach:function(B,ee,Ne){Y(B,function(){ee.apply(this,arguments)},Ne)},count:function(B){var ee=0;return Y(B,function(){ee++}),ee},toArray:function(B){return Y(B,function(ee){return ee})||[]},only:function(B){if(!A(B))throw Error("React.Children.only expected to receive a single React element child.");return B}},yt.Component=M,yt.Fragment=t,yt.Profiler=a,yt.PureComponent=I,yt.StrictMode=r,yt.Suspense=f,yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ae,yt.act=re,yt.cloneElement=function(B,ee,Ne){if(B==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+B+".");var ie=T({},B.props),fe=B.key,Se=B.ref,_e=B._owner;if(ee!=null){if(ee.ref!==void 0&&(Se=ee.ref,_e=L.current),ee.key!==void 0&&(fe=""+ee.key),B.type&&B.type.defaultProps)var Ce=B.type.defaultProps;for(Ie in ee)j.call(ee,Ie)&&!k.hasOwnProperty(Ie)&&(ie[Ie]=ee[Ie]===void 0&&Ce!==void 0?Ce[Ie]:ee[Ie])}var Ie=arguments.length-2;if(Ie===1)ie.children=Ne;else if(1<Ie){Ce=Array(Ie);for(var he=0;he<Ie;he++)Ce[he]=arguments[he+2];ie.children=Ce}return{$$typeof:s,type:B.type,key:fe,ref:Se,props:ie,_owner:_e}},yt.createContext=function(B){return B={$$typeof:u,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},B.Provider={$$typeof:l,_context:B},B.Consumer=B},yt.createElement=O,yt.createFactory=function(B){var ee=O.bind(null,B);return ee.type=B,ee},yt.createRef=function(){return{current:null}},yt.forwardRef=function(B){return{$$typeof:d,render:B}},yt.isValidElement=A,yt.lazy=function(B){return{$$typeof:g,_payload:{_status:-1,_result:B},_init:H}},yt.memo=function(B,ee){return{$$typeof:p,type:B,compare:ee===void 0?null:ee}},yt.startTransition=function(B){var ee=V.transition;V.transition={};try{B()}finally{V.transition=ee}},yt.unstable_act=re,yt.useCallback=function(B,ee){return ue.current.useCallback(B,ee)},yt.useContext=function(B){return ue.current.useContext(B)},yt.useDebugValue=function(){},yt.useDeferredValue=function(B){return ue.current.useDeferredValue(B)},yt.useEffect=function(B,ee){return ue.current.useEffect(B,ee)},yt.useId=function(){return ue.current.useId()},yt.useImperativeHandle=function(B,ee,Ne){return ue.current.useImperativeHandle(B,ee,Ne)},yt.useInsertionEffect=function(B,ee){return ue.current.useInsertionEffect(B,ee)},yt.useLayoutEffect=function(B,ee){return ue.current.useLayoutEffect(B,ee)},yt.useMemo=function(B,ee){return ue.current.useMemo(B,ee)},yt.useReducer=function(B,ee,Ne){return ue.current.useReducer(B,ee,Ne)},yt.useRef=function(B){return ue.current.useRef(B)},yt.useState=function(B){return ue.current.useState(B)},yt.useSyncExternalStore=function(B,ee,Ne){return ue.current.useSyncExternalStore(B,ee,Ne)},yt.useTransition=function(){return ue.current.useTransition()},yt.version="18.3.1",yt}var mm;function wh(){return mm||(mm=1,Ku.exports=yx()),Ku.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gm;function Sx(){if(gm)return $a;gm=1;var s=wh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,f,p){var g,x={},y=null,S=null;p!==void 0&&(y=""+p),f.key!==void 0&&(y=""+f.key),f.ref!==void 0&&(S=f.ref);for(g in f)r.call(f,g)&&!l.hasOwnProperty(g)&&(x[g]=f[g]);if(d&&d.defaultProps)for(g in f=d.defaultProps,f)x[g]===void 0&&(x[g]=f[g]);return{$$typeof:e,type:d,key:y,ref:S,props:x,_owner:a.current}}return $a.Fragment=t,$a.jsx=u,$a.jsxs=u,$a}var _m;function Mx(){return _m||(_m=1,Yu.exports=Sx()),Yu.exports}var h=Mx(),Te=wh();const Jl=Vg(Te);var Sl={},Zu={exports:{}},Fn={},Qu={exports:{}},Ju={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xm;function Ex(){return xm||(xm=1,(function(s){function e(V,ae){var re=V.length;V.push(ae);e:for(;0<re;){var B=re-1>>>1,ee=V[B];if(0<a(ee,ae))V[B]=ae,V[re]=ee,re=B;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var ae=V[0],re=V.pop();if(re!==ae){V[0]=re;e:for(var B=0,ee=V.length,Ne=ee>>>1;B<Ne;){var ie=2*(B+1)-1,fe=V[ie],Se=ie+1,_e=V[Se];if(0>a(fe,re))Se<ee&&0>a(_e,fe)?(V[B]=_e,V[Se]=re,B=Se):(V[B]=fe,V[ie]=re,B=ie);else if(Se<ee&&0>a(_e,re))V[B]=_e,V[Se]=re,B=Se;else break e}}return ae}function a(V,ae){var re=V.sortIndex-ae.sortIndex;return re!==0?re:V.id-ae.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var f=[],p=[],g=1,x=null,y=3,S=!1,T=!1,w=!1,M=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(V){for(var ae=t(p);ae!==null;){if(ae.callback===null)r(p);else if(ae.startTime<=V)r(p),ae.sortIndex=ae.expirationTime,e(f,ae);else break;ae=t(p)}}function C(V){if(w=!1,P(V),!T)if(t(f)!==null)T=!0,H(j);else{var ae=t(p);ae!==null&&ue(C,ae.startTime-V)}}function j(V,ae){T=!1,w&&(w=!1,_(O),O=-1),S=!0;var re=y;try{for(P(ae),x=t(f);x!==null&&(!(x.expirationTime>ae)||V&&!F());){var B=x.callback;if(typeof B=="function"){x.callback=null,y=x.priorityLevel;var ee=B(x.expirationTime<=ae);ae=s.unstable_now(),typeof ee=="function"?x.callback=ee:x===t(f)&&r(f),P(ae)}else r(f);x=t(f)}if(x!==null)var Ne=!0;else{var ie=t(p);ie!==null&&ue(C,ie.startTime-ae),Ne=!1}return Ne}finally{x=null,y=re,S=!1}}var L=!1,k=null,O=-1,E=5,A=-1;function F(){return!(s.unstable_now()-A<E)}function D(){if(k!==null){var V=s.unstable_now();A=V;var ae=!0;try{ae=k(!0,V)}finally{ae?X():(L=!1,k=null)}}else L=!1}var X;if(typeof I=="function")X=function(){I(D)};else if(typeof MessageChannel<"u"){var Q=new MessageChannel,Y=Q.port2;Q.port1.onmessage=D,X=function(){Y.postMessage(null)}}else X=function(){M(D,0)};function H(V){k=V,L||(L=!0,X())}function ue(V,ae){O=M(function(){V(s.unstable_now())},ae)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){T||S||(T=!0,H(j))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(V){switch(y){case 1:case 2:case 3:var ae=3;break;default:ae=y}var re=y;y=ae;try{return V()}finally{y=re}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,ae){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var re=y;y=V;try{return ae()}finally{y=re}},s.unstable_scheduleCallback=function(V,ae,re){var B=s.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?B+re:B):re=B,V){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=re+ee,V={id:g++,callback:ae,priorityLevel:V,startTime:re,expirationTime:ee,sortIndex:-1},re>B?(V.sortIndex=re,e(p,V),t(f)===null&&V===t(p)&&(w?(_(O),O=-1):w=!0,ue(C,re-B))):(V.sortIndex=ee,e(f,V),T||S||(T=!0,H(j))),V},s.unstable_shouldYield=F,s.unstable_wrapCallback=function(V){var ae=y;return function(){var re=y;y=ae;try{return V.apply(this,arguments)}finally{y=re}}}})(Ju)),Ju}var vm;function wx(){return vm||(vm=1,Qu.exports=Ex()),Qu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ym;function Tx(){if(ym)return Fn;ym=1;var s=wh(),e=wx();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},x={};function y(n){return f.call(x,n)?!0:f.call(g,n)?!1:p.test(n)?x[n]=!0:(g[n]=!0,!1)}function S(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function T(n,i,o,c){if(i===null||typeof i>"u"||S(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,o,c,m,v,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=m,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=v,this.removeEmptyString=b}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){M[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];M[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){M[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){M[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){M[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){M[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){M[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){M[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){M[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function I(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,I);M[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,I);M[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,I);M[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){M[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),M.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){M[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,i,o,c){var m=M.hasOwnProperty(i)?M[i]:null;(m!==null?m.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(T(i,o,m,c)&&(o=null),c||m===null?y(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):m.mustUseProperty?n[m.propertyName]=o===null?m.type===3?!1:"":o:(i=m.attributeName,c=m.attributeNamespace,o===null?n.removeAttribute(i):(m=m.type,o=m===3||m===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,j=Symbol.for("react.element"),L=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),E=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),F=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),Y=Symbol.for("react.memo"),H=Symbol.for("react.lazy"),ue=Symbol.for("react.offscreen"),V=Symbol.iterator;function ae(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var re=Object.assign,B;function ee(n){if(B===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);B=i&&i[1]||""}return`
`+B+n}var Ne=!1;function ie(n,i){if(!n||Ne)return"";Ne=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(oe){var c=oe}Reflect.construct(n,[],i)}else{try{i.call()}catch(oe){c=oe}n.call(i.prototype)}else{try{throw Error()}catch(oe){c=oe}n()}}catch(oe){if(oe&&c&&typeof oe.stack=="string"){for(var m=oe.stack.split(`
`),v=c.stack.split(`
`),b=m.length-1,z=v.length-1;1<=b&&0<=z&&m[b]!==v[z];)z--;for(;1<=b&&0<=z;b--,z--)if(m[b]!==v[z]){if(b!==1||z!==1)do if(b--,z--,0>z||m[b]!==v[z]){var G=`
`+m[b].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=b&&0<=z);break}}}finally{Ne=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?ee(n):""}function fe(n){switch(n.tag){case 5:return ee(n.type);case 16:return ee("Lazy");case 13:return ee("Suspense");case 19:return ee("SuspenseList");case 0:case 2:case 15:return n=ie(n.type,!1),n;case 11:return n=ie(n.type.render,!1),n;case 1:return n=ie(n.type,!0),n;default:return""}}function Se(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case k:return"Fragment";case L:return"Portal";case E:return"Profiler";case O:return"StrictMode";case X:return"Suspense";case Q:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case D:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Y:return i=n.displayName||null,i!==null?i:Se(n.type)||"Memo";case H:i=n._payload,n=n._init;try{return Se(n(i))}catch{}}return null}function _e(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(i);case 8:return i===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ce(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ie(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function he(n){var i=Ie(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var m=o.get,v=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return m.call(this)},set:function(b){c=""+b,v.call(this,b)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(b){c=""+b},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Re(n){n._valueTracker||(n._valueTracker=he(n))}function ze(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=Ie(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function Ue(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function W(n,i){var o=i.checked;return re({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function mt(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Ce(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function et(n,i){i=i.checked,i!=null&&P(n,"checked",i,!1)}function rt(n,i){et(n,i);var o=Ce(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?xt(n,i.type,o):i.hasOwnProperty("defaultValue")&&xt(n,i.type,Ce(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function qe(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function xt(n,i,o){(i!=="number"||Ue(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var We=Array.isArray;function U(n,i,o,c){if(n=n.options,i){i={};for(var m=0;m<o.length;m++)i["$"+o[m]]=!0;for(o=0;o<n.length;o++)m=i.hasOwnProperty("$"+n[o].value),n[o].selected!==m&&(n[o].selected=m),m&&c&&(n[o].defaultSelected=!0)}else{for(o=""+Ce(o),i=null,m=0;m<n.length;m++){if(n[m].value===o){n[m].selected=!0,c&&(n[m].defaultSelected=!0);return}i!==null||n[m].disabled||(i=n[m])}i!==null&&(i.selected=!0)}}function R(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return re({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function se(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(We(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Ce(o)}}function ge(n,i){var o=Ce(i.value),c=Ce(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function ve(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ye(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pe,Be=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,m){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,m)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function _t(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ve=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(n){Ve.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ee[i]=Ee[n]})});function it(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Ee.hasOwnProperty(n)&&Ee[n]?(""+i).trim():i+"px"}function at(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,m=it(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,m):n[o]=m}}var He=re({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function vt(n,i){if(i){if(He[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ut(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Dt=null;function q(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Le=null,de=null,me=null;function Fe(n){if(n=La(n)){if(typeof Le!="function")throw Error(t(280));var i=n.stateNode;i&&(i=ko(i),Le(n.stateNode,n.type,i))}}function ke(n){de?me?me.push(n):me=[n]:de=n}function dt(){if(de){var n=de,i=me;if(me=de=null,Fe(n),i)for(n=0;n<i.length;n++)Fe(i[n])}}function Bt(n,i){return n(i)}function Qt(){}var Tt=!1;function Nn(n,i,o){if(Tt)return n(i,o);Tt=!0;try{return Bt(n,i,o)}finally{Tt=!1,(de!==null||me!==null)&&(Qt(),dt())}}function Mn(n,i){var o=n.stateNode;if(o===null)return null;var c=ko(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var hs=!1;if(d)try{var nr={};Object.defineProperty(nr,"passive",{get:function(){hs=!0}}),window.addEventListener("test",nr,nr),window.removeEventListener("test",nr,nr)}catch{hs=!1}function Li(n,i,o,c,m,v,b,z,G){var oe=Array.prototype.slice.call(arguments,3);try{i.apply(o,oe)}catch(ye){this.onError(ye)}}var Di=!1,Or=null,zr=!1,ir=null,go={onError:function(n){Di=!0,Or=n}};function fs(n,i,o,c,m,v,b,z,G){Di=!1,Or=null,Li.apply(go,arguments)}function _o(n,i,o,c,m,v,b,z,G){if(fs.apply(this,arguments),Di){if(Di){var oe=Or;Di=!1,Or=null}else throw Error(t(198));zr||(zr=!0,ir=oe)}}function wi(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function xo(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function vo(n){if(wi(n)!==n)throw Error(t(188))}function _c(n){var i=n.alternate;if(!i){if(i=wi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var m=o.return;if(m===null)break;var v=m.alternate;if(v===null){if(c=m.return,c!==null){o=c;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===o)return vo(m),n;if(v===c)return vo(m),i;v=v.sibling}throw Error(t(188))}if(o.return!==c.return)o=m,c=v;else{for(var b=!1,z=m.child;z;){if(z===o){b=!0,o=m,c=v;break}if(z===c){b=!0,c=m,o=v;break}z=z.sibling}if(!b){for(z=v.child;z;){if(z===o){b=!0,o=v,c=m;break}if(z===c){b=!0,c=v,o=m;break}z=z.sibling}if(!b)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function N(n){return n=_c(n),n!==null?K(n):null}function K(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=K(n);if(i!==null)return i;n=n.sibling}return null}var le=e.unstable_scheduleCallback,ce=e.unstable_cancelCallback,Z=e.unstable_shouldYield,Ae=e.unstable_requestPaint,we=e.unstable_now,Ke=e.unstable_getCurrentPriorityLevel,Xe=e.unstable_ImmediatePriority,ot=e.unstable_UserBlockingPriority,ct=e.unstable_NormalPriority,Ze=e.unstable_LowPriority,wt=e.unstable_IdlePriority,Lt=null,Et=null;function fn(n){if(Et&&typeof Et.onCommitFiberRoot=="function")try{Et.onCommitFiberRoot(Lt,n,void 0,(n.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:Rt,Je=Math.log,ui=Math.LN2;function Rt(n){return n>>>=0,n===0?32:31-(Je(n)/ui|0)|0}var pn=64,di=4194304;function Jt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ti(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,m=n.suspendedLanes,v=n.pingedLanes,b=o&268435455;if(b!==0){var z=b&~m;z!==0?c=Jt(z):(v&=b,v!==0&&(c=Jt(v)))}else b=o&~m,b!==0?c=Jt(b):v!==0&&(c=Jt(v));if(c===0)return 0;if(i!==0&&i!==c&&(i&m)===0&&(m=c&-c,v=i&-i,m>=v||m===16&&(v&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-ht(i),m=1<<o,c|=n[o],i&=~m;return c}function Ft(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Kn(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,m=n.expirationTimes,v=n.pendingLanes;0<v;){var b=31-ht(v),z=1<<b,G=m[b];G===-1?((z&o)===0||(z&c)!==0)&&(m[b]=Ft(z,i)):G<=i&&(n.expiredLanes|=z),v&=~z}}function Ii(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function En(){var n=pn;return pn<<=1,(pn&4194240)===0&&(pn=64),n}function Zn(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Pn(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ht(i),n[i]=o}function yo(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var m=31-ht(o),v=1<<m;i[m]=0,c[m]=-1,n[m]=-1,o&=~v}}function xc(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-ht(o),m=1<<c;m&i|n[c]&i&&(n[c]|=i),o&=~m}}var It=0;function Wh(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Xh,vc,$h,qh,Yh,yc=!1,So=[],rr=null,sr=null,ar=null,ga=new Map,_a=new Map,or=[],V_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Kh(n,i){switch(n){case"focusin":case"focusout":rr=null;break;case"dragenter":case"dragleave":sr=null;break;case"mouseover":case"mouseout":ar=null;break;case"pointerover":case"pointerout":ga.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":_a.delete(i.pointerId)}}function xa(n,i,o,c,m,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:v,targetContainers:[m]},i!==null&&(i=La(i),i!==null&&vc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,m!==null&&i.indexOf(m)===-1&&i.push(m),n)}function H_(n,i,o,c,m){switch(i){case"focusin":return rr=xa(rr,n,i,o,c,m),!0;case"dragenter":return sr=xa(sr,n,i,o,c,m),!0;case"mouseover":return ar=xa(ar,n,i,o,c,m),!0;case"pointerover":var v=m.pointerId;return ga.set(v,xa(ga.get(v)||null,n,i,o,c,m)),!0;case"gotpointercapture":return v=m.pointerId,_a.set(v,xa(_a.get(v)||null,n,i,o,c,m)),!0}return!1}function Zh(n){var i=Br(n.target);if(i!==null){var o=wi(i);if(o!==null){if(i=o.tag,i===13){if(i=xo(o),i!==null){n.blockedOn=i,Yh(n.priority,function(){$h(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Mo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=Mc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);Dt=c,o.target.dispatchEvent(c),Dt=null}else return i=La(o),i!==null&&vc(i),n.blockedOn=o,!1;i.shift()}return!0}function Qh(n,i,o){Mo(n)&&o.delete(i)}function G_(){yc=!1,rr!==null&&Mo(rr)&&(rr=null),sr!==null&&Mo(sr)&&(sr=null),ar!==null&&Mo(ar)&&(ar=null),ga.forEach(Qh),_a.forEach(Qh)}function va(n,i){n.blockedOn===i&&(n.blockedOn=null,yc||(yc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,G_)))}function ya(n){function i(m){return va(m,n)}if(0<So.length){va(So[0],n);for(var o=1;o<So.length;o++){var c=So[o];c.blockedOn===n&&(c.blockedOn=null)}}for(rr!==null&&va(rr,n),sr!==null&&va(sr,n),ar!==null&&va(ar,n),ga.forEach(i),_a.forEach(i),o=0;o<or.length;o++)c=or[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<or.length&&(o=or[0],o.blockedOn===null);)Zh(o),o.blockedOn===null&&or.shift()}var ps=C.ReactCurrentBatchConfig,Eo=!0;function W_(n,i,o,c){var m=It,v=ps.transition;ps.transition=null;try{It=1,Sc(n,i,o,c)}finally{It=m,ps.transition=v}}function X_(n,i,o,c){var m=It,v=ps.transition;ps.transition=null;try{It=4,Sc(n,i,o,c)}finally{It=m,ps.transition=v}}function Sc(n,i,o,c){if(Eo){var m=Mc(n,i,o,c);if(m===null)zc(n,i,c,wo,o),Kh(n,c);else if(H_(m,n,i,o,c))c.stopPropagation();else if(Kh(n,c),i&4&&-1<V_.indexOf(n)){for(;m!==null;){var v=La(m);if(v!==null&&Xh(v),v=Mc(n,i,o,c),v===null&&zc(n,i,c,wo,o),v===m)break;m=v}m!==null&&c.stopPropagation()}else zc(n,i,c,null,o)}}var wo=null;function Mc(n,i,o,c){if(wo=null,n=q(c),n=Br(n),n!==null)if(i=wi(n),i===null)n=null;else if(o=i.tag,o===13){if(n=xo(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return wo=n,null}function Jh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ke()){case Xe:return 1;case ot:return 4;case ct:case Ze:return 16;case wt:return 536870912;default:return 16}default:return 16}}var lr=null,Ec=null,To=null;function ef(){if(To)return To;var n,i=Ec,o=i.length,c,m="value"in lr?lr.value:lr.textContent,v=m.length;for(n=0;n<o&&i[n]===m[n];n++);var b=o-n;for(c=1;c<=b&&i[o-c]===m[v-c];c++);return To=m.slice(n,1<c?1-c:void 0)}function bo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Ao(){return!0}function tf(){return!1}function jn(n){function i(o,c,m,v,b){this._reactName=o,this._targetInst=m,this.type=c,this.nativeEvent=v,this.target=b,this.currentTarget=null;for(var z in n)n.hasOwnProperty(z)&&(o=n[z],this[z]=o?o(v):v[z]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Ao:tf,this.isPropagationStopped=tf,this}return re(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Ao)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Ao)},persist:function(){},isPersistent:Ao}),i}var ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wc=jn(ms),Sa=re({},ms,{view:0,detail:0}),$_=jn(Sa),Tc,bc,Ma,Co=re({},Sa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Cc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ma&&(Ma&&n.type==="mousemove"?(Tc=n.screenX-Ma.screenX,bc=n.screenY-Ma.screenY):bc=Tc=0,Ma=n),Tc)},movementY:function(n){return"movementY"in n?n.movementY:bc}}),nf=jn(Co),q_=re({},Co,{dataTransfer:0}),Y_=jn(q_),K_=re({},Sa,{relatedTarget:0}),Ac=jn(K_),Z_=re({},ms,{animationName:0,elapsedTime:0,pseudoElement:0}),Q_=jn(Z_),J_=re({},ms,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),e0=jn(J_),t0=re({},ms,{data:0}),rf=jn(t0),n0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},i0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},r0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function s0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=r0[n])?!!i[n]:!1}function Cc(){return s0}var a0=re({},Sa,{key:function(n){if(n.key){var i=n0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=bo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?i0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Cc,charCode:function(n){return n.type==="keypress"?bo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?bo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),o0=jn(a0),l0=re({},Co,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sf=jn(l0),c0=re({},Sa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Cc}),u0=jn(c0),d0=re({},ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),h0=jn(d0),f0=re({},Co,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),p0=jn(f0),m0=[9,13,27,32],Rc=d&&"CompositionEvent"in window,Ea=null;d&&"documentMode"in document&&(Ea=document.documentMode);var g0=d&&"TextEvent"in window&&!Ea,af=d&&(!Rc||Ea&&8<Ea&&11>=Ea),of=" ",lf=!1;function cf(n,i){switch(n){case"keyup":return m0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function uf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var gs=!1;function _0(n,i){switch(n){case"compositionend":return uf(i);case"keypress":return i.which!==32?null:(lf=!0,of);case"textInput":return n=i.data,n===of&&lf?null:n;default:return null}}function x0(n,i){if(gs)return n==="compositionend"||!Rc&&cf(n,i)?(n=ef(),To=Ec=lr=null,gs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return af&&i.locale!=="ko"?null:i.data;default:return null}}var v0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function df(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!v0[n.type]:i==="textarea"}function hf(n,i,o,c){ke(c),i=Do(i,"onChange"),0<i.length&&(o=new wc("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var wa=null,Ta=null;function y0(n){Nf(n,0)}function Ro(n){var i=Ss(n);if(ze(i))return n}function S0(n,i){if(n==="change")return i}var ff=!1;if(d){var Nc;if(d){var Pc="oninput"in document;if(!Pc){var pf=document.createElement("div");pf.setAttribute("oninput","return;"),Pc=typeof pf.oninput=="function"}Nc=Pc}else Nc=!1;ff=Nc&&(!document.documentMode||9<document.documentMode)}function mf(){wa&&(wa.detachEvent("onpropertychange",gf),Ta=wa=null)}function gf(n){if(n.propertyName==="value"&&Ro(Ta)){var i=[];hf(i,Ta,n,q(n)),Nn(y0,i)}}function M0(n,i,o){n==="focusin"?(mf(),wa=i,Ta=o,wa.attachEvent("onpropertychange",gf)):n==="focusout"&&mf()}function E0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ro(Ta)}function w0(n,i){if(n==="click")return Ro(i)}function T0(n,i){if(n==="input"||n==="change")return Ro(i)}function b0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var hi=typeof Object.is=="function"?Object.is:b0;function ba(n,i){if(hi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var m=o[c];if(!f.call(i,m)||!hi(n[m],i[m]))return!1}return!0}function _f(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function xf(n,i){var o=_f(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=_f(o)}}function vf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?vf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function yf(){for(var n=window,i=Ue();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=Ue(n.document)}return i}function Lc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function A0(n){var i=yf(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&vf(o.ownerDocument.documentElement,o)){if(c!==null&&Lc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var m=o.textContent.length,v=Math.min(c.start,m);c=c.end===void 0?v:Math.min(c.end,m),!n.extend&&v>c&&(m=c,c=v,v=m),m=xf(o,v);var b=xf(o,c);m&&b&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(m.node,m.offset),n.removeAllRanges(),v>c?(n.addRange(i),n.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var C0=d&&"documentMode"in document&&11>=document.documentMode,_s=null,Dc=null,Aa=null,Ic=!1;function Sf(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Ic||_s==null||_s!==Ue(c)||(c=_s,"selectionStart"in c&&Lc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Aa&&ba(Aa,c)||(Aa=c,c=Do(Dc,"onSelect"),0<c.length&&(i=new wc("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=_s)))}function No(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var xs={animationend:No("Animation","AnimationEnd"),animationiteration:No("Animation","AnimationIteration"),animationstart:No("Animation","AnimationStart"),transitionend:No("Transition","TransitionEnd")},Uc={},Mf={};d&&(Mf=document.createElement("div").style,"AnimationEvent"in window||(delete xs.animationend.animation,delete xs.animationiteration.animation,delete xs.animationstart.animation),"TransitionEvent"in window||delete xs.transitionend.transition);function Po(n){if(Uc[n])return Uc[n];if(!xs[n])return n;var i=xs[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in Mf)return Uc[n]=i[o];return n}var Ef=Po("animationend"),wf=Po("animationiteration"),Tf=Po("animationstart"),bf=Po("transitionend"),Af=new Map,Cf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function cr(n,i){Af.set(n,i),l(i,[n])}for(var kc=0;kc<Cf.length;kc++){var Fc=Cf[kc],R0=Fc.toLowerCase(),N0=Fc[0].toUpperCase()+Fc.slice(1);cr(R0,"on"+N0)}cr(Ef,"onAnimationEnd"),cr(wf,"onAnimationIteration"),cr(Tf,"onAnimationStart"),cr("dblclick","onDoubleClick"),cr("focusin","onFocus"),cr("focusout","onBlur"),cr(bf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ca="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),P0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ca));function Rf(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,_o(c,i,void 0,n),n.currentTarget=null}function Nf(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],m=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var b=c.length-1;0<=b;b--){var z=c[b],G=z.instance,oe=z.currentTarget;if(z=z.listener,G!==v&&m.isPropagationStopped())break e;Rf(m,z,oe),v=G}else for(b=0;b<c.length;b++){if(z=c[b],G=z.instance,oe=z.currentTarget,z=z.listener,G!==v&&m.isPropagationStopped())break e;Rf(m,z,oe),v=G}}}if(zr)throw n=ir,zr=!1,ir=null,n}function jt(n,i){var o=i[Wc];o===void 0&&(o=i[Wc]=new Set);var c=n+"__bubble";o.has(c)||(Pf(i,n,2,!1),o.add(c))}function Oc(n,i,o){var c=0;i&&(c|=4),Pf(o,n,c,i)}var Lo="_reactListening"+Math.random().toString(36).slice(2);function Ra(n){if(!n[Lo]){n[Lo]=!0,r.forEach(function(o){o!=="selectionchange"&&(P0.has(o)||Oc(o,!1,n),Oc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Lo]||(i[Lo]=!0,Oc("selectionchange",!1,i))}}function Pf(n,i,o,c){switch(Jh(i)){case 1:var m=W_;break;case 4:m=X_;break;default:m=Sc}o=m.bind(null,i,o,n),m=void 0,!hs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(m=!0),c?m!==void 0?n.addEventListener(i,o,{capture:!0,passive:m}):n.addEventListener(i,o,!0):m!==void 0?n.addEventListener(i,o,{passive:m}):n.addEventListener(i,o,!1)}function zc(n,i,o,c,m){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var b=c.tag;if(b===3||b===4){var z=c.stateNode.containerInfo;if(z===m||z.nodeType===8&&z.parentNode===m)break;if(b===4)for(b=c.return;b!==null;){var G=b.tag;if((G===3||G===4)&&(G=b.stateNode.containerInfo,G===m||G.nodeType===8&&G.parentNode===m))return;b=b.return}for(;z!==null;){if(b=Br(z),b===null)return;if(G=b.tag,G===5||G===6){c=v=b;continue e}z=z.parentNode}}c=c.return}Nn(function(){var oe=v,ye=q(o),Me=[];e:{var xe=Af.get(n);if(xe!==void 0){var Oe=wc,Ge=n;switch(n){case"keypress":if(bo(o)===0)break e;case"keydown":case"keyup":Oe=o0;break;case"focusin":Ge="focus",Oe=Ac;break;case"focusout":Ge="blur",Oe=Ac;break;case"beforeblur":case"afterblur":Oe=Ac;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Oe=nf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Oe=Y_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Oe=u0;break;case Ef:case wf:case Tf:Oe=Q_;break;case bf:Oe=h0;break;case"scroll":Oe=$_;break;case"wheel":Oe=p0;break;case"copy":case"cut":case"paste":Oe=e0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Oe=sf}var $e=(i&4)!==0,Yt=!$e&&n==="scroll",te=$e?xe!==null?xe+"Capture":null:xe;$e=[];for(var $=oe,ne;$!==null;){ne=$;var be=ne.stateNode;if(ne.tag===5&&be!==null&&(ne=be,te!==null&&(be=Mn($,te),be!=null&&$e.push(Na($,be,ne)))),Yt)break;$=$.return}0<$e.length&&(xe=new Oe(xe,Ge,null,o,ye),Me.push({event:xe,listeners:$e}))}}if((i&7)===0){e:{if(xe=n==="mouseover"||n==="pointerover",Oe=n==="mouseout"||n==="pointerout",xe&&o!==Dt&&(Ge=o.relatedTarget||o.fromElement)&&(Br(Ge)||Ge[Ui]))break e;if((Oe||xe)&&(xe=ye.window===ye?ye:(xe=ye.ownerDocument)?xe.defaultView||xe.parentWindow:window,Oe?(Ge=o.relatedTarget||o.toElement,Oe=oe,Ge=Ge?Br(Ge):null,Ge!==null&&(Yt=wi(Ge),Ge!==Yt||Ge.tag!==5&&Ge.tag!==6)&&(Ge=null)):(Oe=null,Ge=oe),Oe!==Ge)){if($e=nf,be="onMouseLeave",te="onMouseEnter",$="mouse",(n==="pointerout"||n==="pointerover")&&($e=sf,be="onPointerLeave",te="onPointerEnter",$="pointer"),Yt=Oe==null?xe:Ss(Oe),ne=Ge==null?xe:Ss(Ge),xe=new $e(be,$+"leave",Oe,o,ye),xe.target=Yt,xe.relatedTarget=ne,be=null,Br(ye)===oe&&($e=new $e(te,$+"enter",Ge,o,ye),$e.target=ne,$e.relatedTarget=Yt,be=$e),Yt=be,Oe&&Ge)t:{for($e=Oe,te=Ge,$=0,ne=$e;ne;ne=vs(ne))$++;for(ne=0,be=te;be;be=vs(be))ne++;for(;0<$-ne;)$e=vs($e),$--;for(;0<ne-$;)te=vs(te),ne--;for(;$--;){if($e===te||te!==null&&$e===te.alternate)break t;$e=vs($e),te=vs(te)}$e=null}else $e=null;Oe!==null&&Lf(Me,xe,Oe,$e,!1),Ge!==null&&Yt!==null&&Lf(Me,Yt,Ge,$e,!0)}}e:{if(xe=oe?Ss(oe):window,Oe=xe.nodeName&&xe.nodeName.toLowerCase(),Oe==="select"||Oe==="input"&&xe.type==="file")var Qe=S0;else if(df(xe))if(ff)Qe=T0;else{Qe=E0;var tt=M0}else(Oe=xe.nodeName)&&Oe.toLowerCase()==="input"&&(xe.type==="checkbox"||xe.type==="radio")&&(Qe=w0);if(Qe&&(Qe=Qe(n,oe))){hf(Me,Qe,o,ye);break e}tt&&tt(n,xe,oe),n==="focusout"&&(tt=xe._wrapperState)&&tt.controlled&&xe.type==="number"&&xt(xe,"number",xe.value)}switch(tt=oe?Ss(oe):window,n){case"focusin":(df(tt)||tt.contentEditable==="true")&&(_s=tt,Dc=oe,Aa=null);break;case"focusout":Aa=Dc=_s=null;break;case"mousedown":Ic=!0;break;case"contextmenu":case"mouseup":case"dragend":Ic=!1,Sf(Me,o,ye);break;case"selectionchange":if(C0)break;case"keydown":case"keyup":Sf(Me,o,ye)}var nt;if(Rc)e:{switch(n){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else gs?cf(n,o)&&(lt="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(lt="onCompositionStart");lt&&(af&&o.locale!=="ko"&&(gs||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&gs&&(nt=ef()):(lr=ye,Ec="value"in lr?lr.value:lr.textContent,gs=!0)),tt=Do(oe,lt),0<tt.length&&(lt=new rf(lt,n,null,o,ye),Me.push({event:lt,listeners:tt}),nt?lt.data=nt:(nt=uf(o),nt!==null&&(lt.data=nt)))),(nt=g0?_0(n,o):x0(n,o))&&(oe=Do(oe,"onBeforeInput"),0<oe.length&&(ye=new rf("onBeforeInput","beforeinput",null,o,ye),Me.push({event:ye,listeners:oe}),ye.data=nt))}Nf(Me,i)})}function Na(n,i,o){return{instance:n,listener:i,currentTarget:o}}function Do(n,i){for(var o=i+"Capture",c=[];n!==null;){var m=n,v=m.stateNode;m.tag===5&&v!==null&&(m=v,v=Mn(n,o),v!=null&&c.unshift(Na(n,v,m)),v=Mn(n,i),v!=null&&c.push(Na(n,v,m))),n=n.return}return c}function vs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Lf(n,i,o,c,m){for(var v=i._reactName,b=[];o!==null&&o!==c;){var z=o,G=z.alternate,oe=z.stateNode;if(G!==null&&G===c)break;z.tag===5&&oe!==null&&(z=oe,m?(G=Mn(o,v),G!=null&&b.unshift(Na(o,G,z))):m||(G=Mn(o,v),G!=null&&b.push(Na(o,G,z)))),o=o.return}b.length!==0&&n.push({event:i,listeners:b})}var L0=/\r\n?/g,D0=/\u0000|\uFFFD/g;function Df(n){return(typeof n=="string"?n:""+n).replace(L0,`
`).replace(D0,"")}function Io(n,i,o){if(i=Df(i),Df(n)!==i&&o)throw Error(t(425))}function Uo(){}var Bc=null,jc=null;function Vc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Hc=typeof setTimeout=="function"?setTimeout:void 0,I0=typeof clearTimeout=="function"?clearTimeout:void 0,If=typeof Promise=="function"?Promise:void 0,U0=typeof queueMicrotask=="function"?queueMicrotask:typeof If<"u"?function(n){return If.resolve(null).then(n).catch(k0)}:Hc;function k0(n){setTimeout(function(){throw n})}function Gc(n,i){var o=i,c=0;do{var m=o.nextSibling;if(n.removeChild(o),m&&m.nodeType===8)if(o=m.data,o==="/$"){if(c===0){n.removeChild(m),ya(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=m}while(o);ya(i)}function ur(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Uf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var ys=Math.random().toString(36).slice(2),bi="__reactFiber$"+ys,Pa="__reactProps$"+ys,Ui="__reactContainer$"+ys,Wc="__reactEvents$"+ys,F0="__reactListeners$"+ys,O0="__reactHandles$"+ys;function Br(n){var i=n[bi];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Ui]||o[bi]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=Uf(n);n!==null;){if(o=n[bi])return o;n=Uf(n)}return i}n=o,o=n.parentNode}return null}function La(n){return n=n[bi]||n[Ui],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ss(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function ko(n){return n[Pa]||null}var Xc=[],Ms=-1;function dr(n){return{current:n}}function Vt(n){0>Ms||(n.current=Xc[Ms],Xc[Ms]=null,Ms--)}function Ot(n,i){Ms++,Xc[Ms]=n.current,n.current=i}var hr={},mn=dr(hr),Ln=dr(!1),jr=hr;function Es(n,i){var o=n.type.contextTypes;if(!o)return hr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var m={},v;for(v in o)m[v]=i[v];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=m),m}function Dn(n){return n=n.childContextTypes,n!=null}function Fo(){Vt(Ln),Vt(mn)}function kf(n,i,o){if(mn.current!==hr)throw Error(t(168));Ot(mn,i),Ot(Ln,o)}function Ff(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var m in c)if(!(m in i))throw Error(t(108,_e(n)||"Unknown",m));return re({},o,c)}function Oo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||hr,jr=mn.current,Ot(mn,n),Ot(Ln,Ln.current),!0}function Of(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=Ff(n,i,jr),c.__reactInternalMemoizedMergedChildContext=n,Vt(Ln),Vt(mn),Ot(mn,n)):Vt(Ln),Ot(Ln,o)}var ki=null,zo=!1,$c=!1;function zf(n){ki===null?ki=[n]:ki.push(n)}function z0(n){zo=!0,zf(n)}function fr(){if(!$c&&ki!==null){$c=!0;var n=0,i=It;try{var o=ki;for(It=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}ki=null,zo=!1}catch(m){throw ki!==null&&(ki=ki.slice(n+1)),le(Xe,fr),m}finally{It=i,$c=!1}}return null}var ws=[],Ts=0,Bo=null,jo=0,Qn=[],Jn=0,Vr=null,Fi=1,Oi="";function Hr(n,i){ws[Ts++]=jo,ws[Ts++]=Bo,Bo=n,jo=i}function Bf(n,i,o){Qn[Jn++]=Fi,Qn[Jn++]=Oi,Qn[Jn++]=Vr,Vr=n;var c=Fi;n=Oi;var m=32-ht(c)-1;c&=~(1<<m),o+=1;var v=32-ht(i)+m;if(30<v){var b=m-m%5;v=(c&(1<<b)-1).toString(32),c>>=b,m-=b,Fi=1<<32-ht(i)+m|o<<m|c,Oi=v+n}else Fi=1<<v|o<<m|c,Oi=n}function qc(n){n.return!==null&&(Hr(n,1),Bf(n,1,0))}function Yc(n){for(;n===Bo;)Bo=ws[--Ts],ws[Ts]=null,jo=ws[--Ts],ws[Ts]=null;for(;n===Vr;)Vr=Qn[--Jn],Qn[Jn]=null,Oi=Qn[--Jn],Qn[Jn]=null,Fi=Qn[--Jn],Qn[Jn]=null}var Vn=null,Hn=null,Gt=!1,fi=null;function jf(n,i){var o=ii(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function Vf(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Vn=n,Hn=ur(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Vn=n,Hn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Vr!==null?{id:Fi,overflow:Oi}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=ii(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,Vn=n,Hn=null,!0):!1;default:return!1}}function Kc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Zc(n){if(Gt){var i=Hn;if(i){var o=i;if(!Vf(n,i)){if(Kc(n))throw Error(t(418));i=ur(o.nextSibling);var c=Vn;i&&Vf(n,i)?jf(c,o):(n.flags=n.flags&-4097|2,Gt=!1,Vn=n)}}else{if(Kc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Gt=!1,Vn=n}}}function Hf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Vn=n}function Vo(n){if(n!==Vn)return!1;if(!Gt)return Hf(n),Gt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Vc(n.type,n.memoizedProps)),i&&(i=Hn)){if(Kc(n))throw Gf(),Error(t(418));for(;i;)jf(n,i),i=ur(i.nextSibling)}if(Hf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){Hn=ur(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}Hn=null}}else Hn=Vn?ur(n.stateNode.nextSibling):null;return!0}function Gf(){for(var n=Hn;n;)n=ur(n.nextSibling)}function bs(){Hn=Vn=null,Gt=!1}function Qc(n){fi===null?fi=[n]:fi.push(n)}var B0=C.ReactCurrentBatchConfig;function Da(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var m=c,v=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===v?i.ref:(i=function(b){var z=m.refs;b===null?delete z[v]:z[v]=b},i._stringRef=v,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function Ho(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Wf(n){var i=n._init;return i(n._payload)}function Xf(n){function i(te,$){if(n){var ne=te.deletions;ne===null?(te.deletions=[$],te.flags|=16):ne.push($)}}function o(te,$){if(!n)return null;for(;$!==null;)i(te,$),$=$.sibling;return null}function c(te,$){for(te=new Map;$!==null;)$.key!==null?te.set($.key,$):te.set($.index,$),$=$.sibling;return te}function m(te,$){return te=Sr(te,$),te.index=0,te.sibling=null,te}function v(te,$,ne){return te.index=ne,n?(ne=te.alternate,ne!==null?(ne=ne.index,ne<$?(te.flags|=2,$):ne):(te.flags|=2,$)):(te.flags|=1048576,$)}function b(te){return n&&te.alternate===null&&(te.flags|=2),te}function z(te,$,ne,be){return $===null||$.tag!==6?($=Hu(ne,te.mode,be),$.return=te,$):($=m($,ne),$.return=te,$)}function G(te,$,ne,be){var Qe=ne.type;return Qe===k?ye(te,$,ne.props.children,be,ne.key):$!==null&&($.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===H&&Wf(Qe)===$.type)?(be=m($,ne.props),be.ref=Da(te,$,ne),be.return=te,be):(be=fl(ne.type,ne.key,ne.props,null,te.mode,be),be.ref=Da(te,$,ne),be.return=te,be)}function oe(te,$,ne,be){return $===null||$.tag!==4||$.stateNode.containerInfo!==ne.containerInfo||$.stateNode.implementation!==ne.implementation?($=Gu(ne,te.mode,be),$.return=te,$):($=m($,ne.children||[]),$.return=te,$)}function ye(te,$,ne,be,Qe){return $===null||$.tag!==7?($=Zr(ne,te.mode,be,Qe),$.return=te,$):($=m($,ne),$.return=te,$)}function Me(te,$,ne){if(typeof $=="string"&&$!==""||typeof $=="number")return $=Hu(""+$,te.mode,ne),$.return=te,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case j:return ne=fl($.type,$.key,$.props,null,te.mode,ne),ne.ref=Da(te,null,$),ne.return=te,ne;case L:return $=Gu($,te.mode,ne),$.return=te,$;case H:var be=$._init;return Me(te,be($._payload),ne)}if(We($)||ae($))return $=Zr($,te.mode,ne,null),$.return=te,$;Ho(te,$)}return null}function xe(te,$,ne,be){var Qe=$!==null?$.key:null;if(typeof ne=="string"&&ne!==""||typeof ne=="number")return Qe!==null?null:z(te,$,""+ne,be);if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case j:return ne.key===Qe?G(te,$,ne,be):null;case L:return ne.key===Qe?oe(te,$,ne,be):null;case H:return Qe=ne._init,xe(te,$,Qe(ne._payload),be)}if(We(ne)||ae(ne))return Qe!==null?null:ye(te,$,ne,be,null);Ho(te,ne)}return null}function Oe(te,$,ne,be,Qe){if(typeof be=="string"&&be!==""||typeof be=="number")return te=te.get(ne)||null,z($,te,""+be,Qe);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case j:return te=te.get(be.key===null?ne:be.key)||null,G($,te,be,Qe);case L:return te=te.get(be.key===null?ne:be.key)||null,oe($,te,be,Qe);case H:var tt=be._init;return Oe(te,$,ne,tt(be._payload),Qe)}if(We(be)||ae(be))return te=te.get(ne)||null,ye($,te,be,Qe,null);Ho($,be)}return null}function Ge(te,$,ne,be){for(var Qe=null,tt=null,nt=$,lt=$=0,ln=null;nt!==null&&lt<ne.length;lt++){nt.index>lt?(ln=nt,nt=null):ln=nt.sibling;var Nt=xe(te,nt,ne[lt],be);if(Nt===null){nt===null&&(nt=ln);break}n&&nt&&Nt.alternate===null&&i(te,nt),$=v(Nt,$,lt),tt===null?Qe=Nt:tt.sibling=Nt,tt=Nt,nt=ln}if(lt===ne.length)return o(te,nt),Gt&&Hr(te,lt),Qe;if(nt===null){for(;lt<ne.length;lt++)nt=Me(te,ne[lt],be),nt!==null&&($=v(nt,$,lt),tt===null?Qe=nt:tt.sibling=nt,tt=nt);return Gt&&Hr(te,lt),Qe}for(nt=c(te,nt);lt<ne.length;lt++)ln=Oe(nt,te,lt,ne[lt],be),ln!==null&&(n&&ln.alternate!==null&&nt.delete(ln.key===null?lt:ln.key),$=v(ln,$,lt),tt===null?Qe=ln:tt.sibling=ln,tt=ln);return n&&nt.forEach(function(Mr){return i(te,Mr)}),Gt&&Hr(te,lt),Qe}function $e(te,$,ne,be){var Qe=ae(ne);if(typeof Qe!="function")throw Error(t(150));if(ne=Qe.call(ne),ne==null)throw Error(t(151));for(var tt=Qe=null,nt=$,lt=$=0,ln=null,Nt=ne.next();nt!==null&&!Nt.done;lt++,Nt=ne.next()){nt.index>lt?(ln=nt,nt=null):ln=nt.sibling;var Mr=xe(te,nt,Nt.value,be);if(Mr===null){nt===null&&(nt=ln);break}n&&nt&&Mr.alternate===null&&i(te,nt),$=v(Mr,$,lt),tt===null?Qe=Mr:tt.sibling=Mr,tt=Mr,nt=ln}if(Nt.done)return o(te,nt),Gt&&Hr(te,lt),Qe;if(nt===null){for(;!Nt.done;lt++,Nt=ne.next())Nt=Me(te,Nt.value,be),Nt!==null&&($=v(Nt,$,lt),tt===null?Qe=Nt:tt.sibling=Nt,tt=Nt);return Gt&&Hr(te,lt),Qe}for(nt=c(te,nt);!Nt.done;lt++,Nt=ne.next())Nt=Oe(nt,te,lt,Nt.value,be),Nt!==null&&(n&&Nt.alternate!==null&&nt.delete(Nt.key===null?lt:Nt.key),$=v(Nt,$,lt),tt===null?Qe=Nt:tt.sibling=Nt,tt=Nt);return n&&nt.forEach(function(vx){return i(te,vx)}),Gt&&Hr(te,lt),Qe}function Yt(te,$,ne,be){if(typeof ne=="object"&&ne!==null&&ne.type===k&&ne.key===null&&(ne=ne.props.children),typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case j:e:{for(var Qe=ne.key,tt=$;tt!==null;){if(tt.key===Qe){if(Qe=ne.type,Qe===k){if(tt.tag===7){o(te,tt.sibling),$=m(tt,ne.props.children),$.return=te,te=$;break e}}else if(tt.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===H&&Wf(Qe)===tt.type){o(te,tt.sibling),$=m(tt,ne.props),$.ref=Da(te,tt,ne),$.return=te,te=$;break e}o(te,tt);break}else i(te,tt);tt=tt.sibling}ne.type===k?($=Zr(ne.props.children,te.mode,be,ne.key),$.return=te,te=$):(be=fl(ne.type,ne.key,ne.props,null,te.mode,be),be.ref=Da(te,$,ne),be.return=te,te=be)}return b(te);case L:e:{for(tt=ne.key;$!==null;){if($.key===tt)if($.tag===4&&$.stateNode.containerInfo===ne.containerInfo&&$.stateNode.implementation===ne.implementation){o(te,$.sibling),$=m($,ne.children||[]),$.return=te,te=$;break e}else{o(te,$);break}else i(te,$);$=$.sibling}$=Gu(ne,te.mode,be),$.return=te,te=$}return b(te);case H:return tt=ne._init,Yt(te,$,tt(ne._payload),be)}if(We(ne))return Ge(te,$,ne,be);if(ae(ne))return $e(te,$,ne,be);Ho(te,ne)}return typeof ne=="string"&&ne!==""||typeof ne=="number"?(ne=""+ne,$!==null&&$.tag===6?(o(te,$.sibling),$=m($,ne),$.return=te,te=$):(o(te,$),$=Hu(ne,te.mode,be),$.return=te,te=$),b(te)):o(te,$)}return Yt}var As=Xf(!0),$f=Xf(!1),Go=dr(null),Wo=null,Cs=null,Jc=null;function eu(){Jc=Cs=Wo=null}function tu(n){var i=Go.current;Vt(Go),n._currentValue=i}function nu(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function Rs(n,i){Wo=n,Jc=Cs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(In=!0),n.firstContext=null)}function ei(n){var i=n._currentValue;if(Jc!==n)if(n={context:n,memoizedValue:i,next:null},Cs===null){if(Wo===null)throw Error(t(308));Cs=n,Wo.dependencies={lanes:0,firstContext:n}}else Cs=Cs.next=n;return i}var Gr=null;function iu(n){Gr===null?Gr=[n]:Gr.push(n)}function qf(n,i,o,c){var m=i.interleaved;return m===null?(o.next=o,iu(i)):(o.next=m.next,m.next=o),i.interleaved=o,zi(n,c)}function zi(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var pr=!1;function ru(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Yf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Bi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function mr(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(bt&2)!==0){var m=c.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),c.pending=i,zi(n,o)}return m=c.interleaved,m===null?(i.next=i,iu(c)):(i.next=m.next,m.next=i),c.interleaved=i,zi(n,o)}function Xo(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,xc(n,o)}}function Kf(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var m=null,v=null;if(o=o.firstBaseUpdate,o!==null){do{var b={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};v===null?m=v=b:v=v.next=b,o=o.next}while(o!==null);v===null?m=v=i:v=v.next=i}else m=v=i;o={baseState:c.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function $o(n,i,o,c){var m=n.updateQueue;pr=!1;var v=m.firstBaseUpdate,b=m.lastBaseUpdate,z=m.shared.pending;if(z!==null){m.shared.pending=null;var G=z,oe=G.next;G.next=null,b===null?v=oe:b.next=oe,b=G;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,z=ye.lastBaseUpdate,z!==b&&(z===null?ye.firstBaseUpdate=oe:z.next=oe,ye.lastBaseUpdate=G))}if(v!==null){var Me=m.baseState;b=0,ye=oe=G=null,z=v;do{var xe=z.lane,Oe=z.eventTime;if((c&xe)===xe){ye!==null&&(ye=ye.next={eventTime:Oe,lane:0,tag:z.tag,payload:z.payload,callback:z.callback,next:null});e:{var Ge=n,$e=z;switch(xe=i,Oe=o,$e.tag){case 1:if(Ge=$e.payload,typeof Ge=="function"){Me=Ge.call(Oe,Me,xe);break e}Me=Ge;break e;case 3:Ge.flags=Ge.flags&-65537|128;case 0:if(Ge=$e.payload,xe=typeof Ge=="function"?Ge.call(Oe,Me,xe):Ge,xe==null)break e;Me=re({},Me,xe);break e;case 2:pr=!0}}z.callback!==null&&z.lane!==0&&(n.flags|=64,xe=m.effects,xe===null?m.effects=[z]:xe.push(z))}else Oe={eventTime:Oe,lane:xe,tag:z.tag,payload:z.payload,callback:z.callback,next:null},ye===null?(oe=ye=Oe,G=Me):ye=ye.next=Oe,b|=xe;if(z=z.next,z===null){if(z=m.shared.pending,z===null)break;xe=z,z=xe.next,xe.next=null,m.lastBaseUpdate=xe,m.shared.pending=null}}while(!0);if(ye===null&&(G=Me),m.baseState=G,m.firstBaseUpdate=oe,m.lastBaseUpdate=ye,i=m.shared.interleaved,i!==null){m=i;do b|=m.lane,m=m.next;while(m!==i)}else v===null&&(m.shared.lanes=0);$r|=b,n.lanes=b,n.memoizedState=Me}}function Zf(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],m=c.callback;if(m!==null){if(c.callback=null,c=o,typeof m!="function")throw Error(t(191,m));m.call(c)}}}var Ia={},Ai=dr(Ia),Ua=dr(Ia),ka=dr(Ia);function Wr(n){if(n===Ia)throw Error(t(174));return n}function su(n,i){switch(Ot(ka,i),Ot(Ua,n),Ot(Ai,Ia),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ye(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ye(i,n)}Vt(Ai),Ot(Ai,i)}function Ns(){Vt(Ai),Vt(Ua),Vt(ka)}function Qf(n){Wr(ka.current);var i=Wr(Ai.current),o=Ye(i,n.type);i!==o&&(Ot(Ua,n),Ot(Ai,o))}function au(n){Ua.current===n&&(Vt(Ai),Vt(Ua))}var Wt=dr(0);function qo(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var ou=[];function lu(){for(var n=0;n<ou.length;n++)ou[n]._workInProgressVersionPrimary=null;ou.length=0}var Yo=C.ReactCurrentDispatcher,cu=C.ReactCurrentBatchConfig,Xr=0,Xt=null,en=null,an=null,Ko=!1,Fa=!1,Oa=0,j0=0;function gn(){throw Error(t(321))}function uu(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!hi(n[o],i[o]))return!1;return!0}function du(n,i,o,c,m,v){if(Xr=v,Xt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Yo.current=n===null||n.memoizedState===null?W0:X0,n=o(c,m),Fa){v=0;do{if(Fa=!1,Oa=0,25<=v)throw Error(t(301));v+=1,an=en=null,i.updateQueue=null,Yo.current=$0,n=o(c,m)}while(Fa)}if(Yo.current=Jo,i=en!==null&&en.next!==null,Xr=0,an=en=Xt=null,Ko=!1,i)throw Error(t(300));return n}function hu(){var n=Oa!==0;return Oa=0,n}function Ci(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?Xt.memoizedState=an=n:an=an.next=n,an}function ti(){if(en===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=en.next;var i=an===null?Xt.memoizedState:an.next;if(i!==null)an=i,en=n;else{if(n===null)throw Error(t(310));en=n,n={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},an===null?Xt.memoizedState=an=n:an=an.next=n}return an}function za(n,i){return typeof i=="function"?i(n):i}function fu(n){var i=ti(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=en,m=c.baseQueue,v=o.pending;if(v!==null){if(m!==null){var b=m.next;m.next=v.next,v.next=b}c.baseQueue=m=v,o.pending=null}if(m!==null){v=m.next,c=c.baseState;var z=b=null,G=null,oe=v;do{var ye=oe.lane;if((Xr&ye)===ye)G!==null&&(G=G.next={lane:0,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null}),c=oe.hasEagerState?oe.eagerState:n(c,oe.action);else{var Me={lane:ye,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null};G===null?(z=G=Me,b=c):G=G.next=Me,Xt.lanes|=ye,$r|=ye}oe=oe.next}while(oe!==null&&oe!==v);G===null?b=c:G.next=z,hi(c,i.memoizedState)||(In=!0),i.memoizedState=c,i.baseState=b,i.baseQueue=G,o.lastRenderedState=c}if(n=o.interleaved,n!==null){m=n;do v=m.lane,Xt.lanes|=v,$r|=v,m=m.next;while(m!==n)}else m===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function pu(n){var i=ti(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,m=o.pending,v=i.memoizedState;if(m!==null){o.pending=null;var b=m=m.next;do v=n(v,b.action),b=b.next;while(b!==m);hi(v,i.memoizedState)||(In=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),o.lastRenderedState=v}return[v,c]}function Jf(){}function ep(n,i){var o=Xt,c=ti(),m=i(),v=!hi(c.memoizedState,m);if(v&&(c.memoizedState=m,In=!0),c=c.queue,mu(ip.bind(null,o,c,n),[n]),c.getSnapshot!==i||v||an!==null&&an.memoizedState.tag&1){if(o.flags|=2048,Ba(9,np.bind(null,o,c,m,i),void 0,null),on===null)throw Error(t(349));(Xr&30)!==0||tp(o,i,m)}return m}function tp(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=Xt.updateQueue,i===null?(i={lastEffect:null,stores:null},Xt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function np(n,i,o,c){i.value=o,i.getSnapshot=c,rp(i)&&sp(n)}function ip(n,i,o){return o(function(){rp(i)&&sp(n)})}function rp(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!hi(n,o)}catch{return!0}}function sp(n){var i=zi(n,1);i!==null&&_i(i,n,1,-1)}function ap(n){var i=Ci();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:za,lastRenderedState:n},i.queue=n,n=n.dispatch=G0.bind(null,Xt,n),[i.memoizedState,n]}function Ba(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=Xt.updateQueue,i===null?(i={lastEffect:null,stores:null},Xt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function op(){return ti().memoizedState}function Zo(n,i,o,c){var m=Ci();Xt.flags|=n,m.memoizedState=Ba(1|i,o,void 0,c===void 0?null:c)}function Qo(n,i,o,c){var m=ti();c=c===void 0?null:c;var v=void 0;if(en!==null){var b=en.memoizedState;if(v=b.destroy,c!==null&&uu(c,b.deps)){m.memoizedState=Ba(i,o,v,c);return}}Xt.flags|=n,m.memoizedState=Ba(1|i,o,v,c)}function lp(n,i){return Zo(8390656,8,n,i)}function mu(n,i){return Qo(2048,8,n,i)}function cp(n,i){return Qo(4,2,n,i)}function up(n,i){return Qo(4,4,n,i)}function dp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function hp(n,i,o){return o=o!=null?o.concat([n]):null,Qo(4,4,dp.bind(null,i,n),o)}function gu(){}function fp(n,i){var o=ti();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&uu(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function pp(n,i){var o=ti();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&uu(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function mp(n,i,o){return(Xr&21)===0?(n.baseState&&(n.baseState=!1,In=!0),n.memoizedState=o):(hi(o,i)||(o=En(),Xt.lanes|=o,$r|=o,n.baseState=!0),i)}function V0(n,i){var o=It;It=o!==0&&4>o?o:4,n(!0);var c=cu.transition;cu.transition={};try{n(!1),i()}finally{It=o,cu.transition=c}}function gp(){return ti().memoizedState}function H0(n,i,o){var c=vr(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},_p(n))xp(i,o);else if(o=qf(n,i,o,c),o!==null){var m=Tn();_i(o,n,c,m),vp(o,i,c)}}function G0(n,i,o){var c=vr(n),m={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(_p(n))xp(i,m);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var b=i.lastRenderedState,z=v(b,o);if(m.hasEagerState=!0,m.eagerState=z,hi(z,b)){var G=i.interleaved;G===null?(m.next=m,iu(i)):(m.next=G.next,G.next=m),i.interleaved=m;return}}catch{}finally{}o=qf(n,i,m,c),o!==null&&(m=Tn(),_i(o,n,c,m),vp(o,i,c))}}function _p(n){var i=n.alternate;return n===Xt||i!==null&&i===Xt}function xp(n,i){Fa=Ko=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function vp(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,xc(n,o)}}var Jo={readContext:ei,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},W0={readContext:ei,useCallback:function(n,i){return Ci().memoizedState=[n,i===void 0?null:i],n},useContext:ei,useEffect:lp,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,Zo(4194308,4,dp.bind(null,i,n),o)},useLayoutEffect:function(n,i){return Zo(4194308,4,n,i)},useInsertionEffect:function(n,i){return Zo(4,2,n,i)},useMemo:function(n,i){var o=Ci();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=Ci();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=H0.bind(null,Xt,n),[c.memoizedState,n]},useRef:function(n){var i=Ci();return n={current:n},i.memoizedState=n},useState:ap,useDebugValue:gu,useDeferredValue:function(n){return Ci().memoizedState=n},useTransition:function(){var n=ap(!1),i=n[0];return n=V0.bind(null,n[1]),Ci().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=Xt,m=Ci();if(Gt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),on===null)throw Error(t(349));(Xr&30)!==0||tp(c,i,o)}m.memoizedState=o;var v={value:o,getSnapshot:i};return m.queue=v,lp(ip.bind(null,c,v,n),[n]),c.flags|=2048,Ba(9,np.bind(null,c,v,o,i),void 0,null),o},useId:function(){var n=Ci(),i=on.identifierPrefix;if(Gt){var o=Oi,c=Fi;o=(c&~(1<<32-ht(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Oa++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=j0++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},X0={readContext:ei,useCallback:fp,useContext:ei,useEffect:mu,useImperativeHandle:hp,useInsertionEffect:cp,useLayoutEffect:up,useMemo:pp,useReducer:fu,useRef:op,useState:function(){return fu(za)},useDebugValue:gu,useDeferredValue:function(n){var i=ti();return mp(i,en.memoizedState,n)},useTransition:function(){var n=fu(za)[0],i=ti().memoizedState;return[n,i]},useMutableSource:Jf,useSyncExternalStore:ep,useId:gp,unstable_isNewReconciler:!1},$0={readContext:ei,useCallback:fp,useContext:ei,useEffect:mu,useImperativeHandle:hp,useInsertionEffect:cp,useLayoutEffect:up,useMemo:pp,useReducer:pu,useRef:op,useState:function(){return pu(za)},useDebugValue:gu,useDeferredValue:function(n){var i=ti();return en===null?i.memoizedState=n:mp(i,en.memoizedState,n)},useTransition:function(){var n=pu(za)[0],i=ti().memoizedState;return[n,i]},useMutableSource:Jf,useSyncExternalStore:ep,useId:gp,unstable_isNewReconciler:!1};function pi(n,i){if(n&&n.defaultProps){i=re({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function _u(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:re({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var el={isMounted:function(n){return(n=n._reactInternals)?wi(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=Tn(),m=vr(n),v=Bi(c,m);v.payload=i,o!=null&&(v.callback=o),i=mr(n,v,m),i!==null&&(_i(i,n,m,c),Xo(i,n,m))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=Tn(),m=vr(n),v=Bi(c,m);v.tag=1,v.payload=i,o!=null&&(v.callback=o),i=mr(n,v,m),i!==null&&(_i(i,n,m,c),Xo(i,n,m))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=Tn(),c=vr(n),m=Bi(o,c);m.tag=2,i!=null&&(m.callback=i),i=mr(n,m,c),i!==null&&(_i(i,n,c,o),Xo(i,n,c))}};function yp(n,i,o,c,m,v,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,v,b):i.prototype&&i.prototype.isPureReactComponent?!ba(o,c)||!ba(m,v):!0}function Sp(n,i,o){var c=!1,m=hr,v=i.contextType;return typeof v=="object"&&v!==null?v=ei(v):(m=Dn(i)?jr:mn.current,c=i.contextTypes,v=(c=c!=null)?Es(n,m):hr),i=new i(o,v),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=el,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=v),i}function Mp(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&el.enqueueReplaceState(i,i.state,null)}function xu(n,i,o,c){var m=n.stateNode;m.props=o,m.state=n.memoizedState,m.refs={},ru(n);var v=i.contextType;typeof v=="object"&&v!==null?m.context=ei(v):(v=Dn(i)?jr:mn.current,m.context=Es(n,v)),m.state=n.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(_u(n,i,v,o),m.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(i=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),i!==m.state&&el.enqueueReplaceState(m,m.state,null),$o(n,o,m,c),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function Ps(n,i){try{var o="",c=i;do o+=fe(c),c=c.return;while(c);var m=o}catch(v){m=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:i,stack:m,digest:null}}function vu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function yu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var q0=typeof WeakMap=="function"?WeakMap:Map;function Ep(n,i,o){o=Bi(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){ol||(ol=!0,Uu=c),yu(n,i)},o}function wp(n,i,o){o=Bi(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var m=i.value;o.payload=function(){return c(m)},o.callback=function(){yu(n,i)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(o.callback=function(){yu(n,i),typeof c!="function"&&(_r===null?_r=new Set([this]):_r.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),o}function Tp(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new q0;var m=new Set;c.set(i,m)}else m=c.get(i),m===void 0&&(m=new Set,c.set(i,m));m.has(o)||(m.add(o),n=lx.bind(null,n,i,o),i.then(n,n))}function bp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Ap(n,i,o,c,m){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Bi(-1,1),i.tag=2,mr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var Y0=C.ReactCurrentOwner,In=!1;function wn(n,i,o,c){i.child=n===null?$f(i,null,o,c):As(i,n.child,o,c)}function Cp(n,i,o,c,m){o=o.render;var v=i.ref;return Rs(i,m),c=du(n,i,o,c,v,m),o=hu(),n!==null&&!In?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~m,ji(n,i,m)):(Gt&&o&&qc(i),i.flags|=1,wn(n,i,c,m),i.child)}function Rp(n,i,o,c,m){if(n===null){var v=o.type;return typeof v=="function"&&!Vu(v)&&v.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=v,Np(n,i,v,c,m)):(n=fl(o.type,null,c,i,i.mode,m),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,(n.lanes&m)===0){var b=v.memoizedProps;if(o=o.compare,o=o!==null?o:ba,o(b,c)&&n.ref===i.ref)return ji(n,i,m)}return i.flags|=1,n=Sr(v,c),n.ref=i.ref,n.return=i,i.child=n}function Np(n,i,o,c,m){if(n!==null){var v=n.memoizedProps;if(ba(v,c)&&n.ref===i.ref)if(In=!1,i.pendingProps=c=v,(n.lanes&m)!==0)(n.flags&131072)!==0&&(In=!0);else return i.lanes=n.lanes,ji(n,i,m)}return Su(n,i,o,c,m)}function Pp(n,i,o){var c=i.pendingProps,m=c.children,v=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(Ds,Gn),Gn|=o;else{if((o&1073741824)===0)return n=v!==null?v.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ot(Ds,Gn),Gn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=v!==null?v.baseLanes:o,Ot(Ds,Gn),Gn|=c}else v!==null?(c=v.baseLanes|o,i.memoizedState=null):c=o,Ot(Ds,Gn),Gn|=c;return wn(n,i,m,o),i.child}function Lp(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function Su(n,i,o,c,m){var v=Dn(o)?jr:mn.current;return v=Es(i,v),Rs(i,m),o=du(n,i,o,c,v,m),c=hu(),n!==null&&!In?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~m,ji(n,i,m)):(Gt&&c&&qc(i),i.flags|=1,wn(n,i,o,m),i.child)}function Dp(n,i,o,c,m){if(Dn(o)){var v=!0;Oo(i)}else v=!1;if(Rs(i,m),i.stateNode===null)nl(n,i),Sp(i,o,c),xu(i,o,c,m),c=!0;else if(n===null){var b=i.stateNode,z=i.memoizedProps;b.props=z;var G=b.context,oe=o.contextType;typeof oe=="object"&&oe!==null?oe=ei(oe):(oe=Dn(o)?jr:mn.current,oe=Es(i,oe));var ye=o.getDerivedStateFromProps,Me=typeof ye=="function"||typeof b.getSnapshotBeforeUpdate=="function";Me||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(z!==c||G!==oe)&&Mp(i,b,c,oe),pr=!1;var xe=i.memoizedState;b.state=xe,$o(i,c,b,m),G=i.memoizedState,z!==c||xe!==G||Ln.current||pr?(typeof ye=="function"&&(_u(i,o,ye,c),G=i.memoizedState),(z=pr||yp(i,o,z,c,xe,G,oe))?(Me||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=G),b.props=c,b.state=G,b.context=oe,c=z):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{b=i.stateNode,Yf(n,i),z=i.memoizedProps,oe=i.type===i.elementType?z:pi(i.type,z),b.props=oe,Me=i.pendingProps,xe=b.context,G=o.contextType,typeof G=="object"&&G!==null?G=ei(G):(G=Dn(o)?jr:mn.current,G=Es(i,G));var Oe=o.getDerivedStateFromProps;(ye=typeof Oe=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(z!==Me||xe!==G)&&Mp(i,b,c,G),pr=!1,xe=i.memoizedState,b.state=xe,$o(i,c,b,m);var Ge=i.memoizedState;z!==Me||xe!==Ge||Ln.current||pr?(typeof Oe=="function"&&(_u(i,o,Oe,c),Ge=i.memoizedState),(oe=pr||yp(i,o,oe,c,xe,Ge,G)||!1)?(ye||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(c,Ge,G),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(c,Ge,G)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||z===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ge),b.props=c,b.state=Ge,b.context=G,c=oe):(typeof b.componentDidUpdate!="function"||z===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),c=!1)}return Mu(n,i,o,c,v,m)}function Mu(n,i,o,c,m,v){Lp(n,i);var b=(i.flags&128)!==0;if(!c&&!b)return m&&Of(i,o,!1),ji(n,i,v);c=i.stateNode,Y0.current=i;var z=b&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&b?(i.child=As(i,n.child,null,v),i.child=As(i,null,z,v)):wn(n,i,z,v),i.memoizedState=c.state,m&&Of(i,o,!0),i.child}function Ip(n){var i=n.stateNode;i.pendingContext?kf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&kf(n,i.context,!1),su(n,i.containerInfo)}function Up(n,i,o,c,m){return bs(),Qc(m),i.flags|=256,wn(n,i,o,c),i.child}var Eu={dehydrated:null,treeContext:null,retryLane:0};function wu(n){return{baseLanes:n,cachePool:null,transitions:null}}function kp(n,i,o){var c=i.pendingProps,m=Wt.current,v=!1,b=(i.flags&128)!==0,z;if((z=b)||(z=n!==null&&n.memoizedState===null?!1:(m&2)!==0),z?(v=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),Ot(Wt,m&1),n===null)return Zc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=c.children,n=c.fallback,v?(c=i.mode,v=i.child,b={mode:"hidden",children:b},(c&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=b):v=pl(b,c,0,null),n=Zr(n,c,o,null),v.return=i,n.return=i,v.sibling=n,i.child=v,i.child.memoizedState=wu(o),i.memoizedState=Eu,n):Tu(i,b));if(m=n.memoizedState,m!==null&&(z=m.dehydrated,z!==null))return K0(n,i,b,c,z,m,o);if(v){v=c.fallback,b=i.mode,m=n.child,z=m.sibling;var G={mode:"hidden",children:c.children};return(b&1)===0&&i.child!==m?(c=i.child,c.childLanes=0,c.pendingProps=G,i.deletions=null):(c=Sr(m,G),c.subtreeFlags=m.subtreeFlags&14680064),z!==null?v=Sr(z,v):(v=Zr(v,b,o,null),v.flags|=2),v.return=i,c.return=i,c.sibling=v,i.child=c,c=v,v=i.child,b=n.child.memoizedState,b=b===null?wu(o):{baseLanes:b.baseLanes|o,cachePool:null,transitions:b.transitions},v.memoizedState=b,v.childLanes=n.childLanes&~o,i.memoizedState=Eu,c}return v=n.child,n=v.sibling,c=Sr(v,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function Tu(n,i){return i=pl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function tl(n,i,o,c){return c!==null&&Qc(c),As(i,n.child,null,o),n=Tu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function K0(n,i,o,c,m,v,b){if(o)return i.flags&256?(i.flags&=-257,c=vu(Error(t(422))),tl(n,i,b,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(v=c.fallback,m=i.mode,c=pl({mode:"visible",children:c.children},m,0,null),v=Zr(v,m,b,null),v.flags|=2,c.return=i,v.return=i,c.sibling=v,i.child=c,(i.mode&1)!==0&&As(i,n.child,null,b),i.child.memoizedState=wu(b),i.memoizedState=Eu,v);if((i.mode&1)===0)return tl(n,i,b,null);if(m.data==="$!"){if(c=m.nextSibling&&m.nextSibling.dataset,c)var z=c.dgst;return c=z,v=Error(t(419)),c=vu(v,c,void 0),tl(n,i,b,c)}if(z=(b&n.childLanes)!==0,In||z){if(c=on,c!==null){switch(b&-b){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(c.suspendedLanes|b))!==0?0:m,m!==0&&m!==v.retryLane&&(v.retryLane=m,zi(n,m),_i(c,n,m,-1))}return ju(),c=vu(Error(t(421))),tl(n,i,b,c)}return m.data==="$?"?(i.flags|=128,i.child=n.child,i=cx.bind(null,n),m._reactRetry=i,null):(n=v.treeContext,Hn=ur(m.nextSibling),Vn=i,Gt=!0,fi=null,n!==null&&(Qn[Jn++]=Fi,Qn[Jn++]=Oi,Qn[Jn++]=Vr,Fi=n.id,Oi=n.overflow,Vr=i),i=Tu(i,c.children),i.flags|=4096,i)}function Fp(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),nu(n.return,i,o)}function bu(n,i,o,c,m){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:m}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=o,v.tailMode=m)}function Op(n,i,o){var c=i.pendingProps,m=c.revealOrder,v=c.tail;if(wn(n,i,c.children,o),c=Wt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Fp(n,o,i);else if(n.tag===19)Fp(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ot(Wt,c),(i.mode&1)===0)i.memoizedState=null;else switch(m){case"forwards":for(o=i.child,m=null;o!==null;)n=o.alternate,n!==null&&qo(n)===null&&(m=o),o=o.sibling;o=m,o===null?(m=i.child,i.child=null):(m=o.sibling,o.sibling=null),bu(i,!1,m,o,v);break;case"backwards":for(o=null,m=i.child,i.child=null;m!==null;){if(n=m.alternate,n!==null&&qo(n)===null){i.child=m;break}n=m.sibling,m.sibling=o,o=m,m=n}bu(i,!0,o,null,v);break;case"together":bu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function nl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function ji(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),$r|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=Sr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=Sr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function Z0(n,i,o){switch(i.tag){case 3:Ip(i),bs();break;case 5:Qf(i);break;case 1:Dn(i.type)&&Oo(i);break;case 4:su(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,m=i.memoizedProps.value;Ot(Go,c._currentValue),c._currentValue=m;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ot(Wt,Wt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?kp(n,i,o):(Ot(Wt,Wt.current&1),n=ji(n,i,o),n!==null?n.sibling:null);Ot(Wt,Wt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Op(n,i,o);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Ot(Wt,Wt.current),c)break;return null;case 22:case 23:return i.lanes=0,Pp(n,i,o)}return ji(n,i,o)}var zp,Au,Bp,jp;zp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Au=function(){},Bp=function(n,i,o,c){var m=n.memoizedProps;if(m!==c){n=i.stateNode,Wr(Ai.current);var v=null;switch(o){case"input":m=W(n,m),c=W(n,c),v=[];break;case"select":m=re({},m,{value:void 0}),c=re({},c,{value:void 0}),v=[];break;case"textarea":m=R(n,m),c=R(n,c),v=[];break;default:typeof m.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Uo)}vt(o,c);var b;o=null;for(oe in m)if(!c.hasOwnProperty(oe)&&m.hasOwnProperty(oe)&&m[oe]!=null)if(oe==="style"){var z=m[oe];for(b in z)z.hasOwnProperty(b)&&(o||(o={}),o[b]="")}else oe!=="dangerouslySetInnerHTML"&&oe!=="children"&&oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&oe!=="autoFocus"&&(a.hasOwnProperty(oe)?v||(v=[]):(v=v||[]).push(oe,null));for(oe in c){var G=c[oe];if(z=m?.[oe],c.hasOwnProperty(oe)&&G!==z&&(G!=null||z!=null))if(oe==="style")if(z){for(b in z)!z.hasOwnProperty(b)||G&&G.hasOwnProperty(b)||(o||(o={}),o[b]="");for(b in G)G.hasOwnProperty(b)&&z[b]!==G[b]&&(o||(o={}),o[b]=G[b])}else o||(v||(v=[]),v.push(oe,o)),o=G;else oe==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,z=z?z.__html:void 0,G!=null&&z!==G&&(v=v||[]).push(oe,G)):oe==="children"?typeof G!="string"&&typeof G!="number"||(v=v||[]).push(oe,""+G):oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&(a.hasOwnProperty(oe)?(G!=null&&oe==="onScroll"&&jt("scroll",n),v||z===G||(v=[])):(v=v||[]).push(oe,G))}o&&(v=v||[]).push("style",o);var oe=v;(i.updateQueue=oe)&&(i.flags|=4)}},jp=function(n,i,o,c){o!==c&&(i.flags|=4)};function ja(n,i){if(!Gt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function _n(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var m=n.child;m!==null;)o|=m.lanes|m.childLanes,c|=m.subtreeFlags&14680064,c|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)o|=m.lanes|m.childLanes,c|=m.subtreeFlags,c|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function Q0(n,i,o){var c=i.pendingProps;switch(Yc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(i),null;case 1:return Dn(i.type)&&Fo(),_n(i),null;case 3:return c=i.stateNode,Ns(),Vt(Ln),Vt(mn),lu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Vo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,fi!==null&&(Ou(fi),fi=null))),Au(n,i),_n(i),null;case 5:au(i);var m=Wr(ka.current);if(o=i.type,n!==null&&i.stateNode!=null)Bp(n,i,o,c,m),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return _n(i),null}if(n=Wr(Ai.current),Vo(i)){c=i.stateNode,o=i.type;var v=i.memoizedProps;switch(c[bi]=i,c[Pa]=v,n=(i.mode&1)!==0,o){case"dialog":jt("cancel",c),jt("close",c);break;case"iframe":case"object":case"embed":jt("load",c);break;case"video":case"audio":for(m=0;m<Ca.length;m++)jt(Ca[m],c);break;case"source":jt("error",c);break;case"img":case"image":case"link":jt("error",c),jt("load",c);break;case"details":jt("toggle",c);break;case"input":mt(c,v),jt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!v.multiple},jt("invalid",c);break;case"textarea":se(c,v),jt("invalid",c)}vt(o,v),m=null;for(var b in v)if(v.hasOwnProperty(b)){var z=v[b];b==="children"?typeof z=="string"?c.textContent!==z&&(v.suppressHydrationWarning!==!0&&Io(c.textContent,z,n),m=["children",z]):typeof z=="number"&&c.textContent!==""+z&&(v.suppressHydrationWarning!==!0&&Io(c.textContent,z,n),m=["children",""+z]):a.hasOwnProperty(b)&&z!=null&&b==="onScroll"&&jt("scroll",c)}switch(o){case"input":Re(c),qe(c,v,!0);break;case"textarea":Re(c),ve(c);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(c.onclick=Uo)}c=m,i.updateQueue=c,c!==null&&(i.flags|=4)}else{b=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=b.createElement(o,{is:c.is}):(n=b.createElement(o),o==="select"&&(b=n,c.multiple?b.multiple=!0:c.size&&(b.size=c.size))):n=b.createElementNS(n,o),n[bi]=i,n[Pa]=c,zp(n,i,!1,!1),i.stateNode=n;e:{switch(b=ut(o,c),o){case"dialog":jt("cancel",n),jt("close",n),m=c;break;case"iframe":case"object":case"embed":jt("load",n),m=c;break;case"video":case"audio":for(m=0;m<Ca.length;m++)jt(Ca[m],n);m=c;break;case"source":jt("error",n),m=c;break;case"img":case"image":case"link":jt("error",n),jt("load",n),m=c;break;case"details":jt("toggle",n),m=c;break;case"input":mt(n,c),m=W(n,c),jt("invalid",n);break;case"option":m=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},m=re({},c,{value:void 0}),jt("invalid",n);break;case"textarea":se(n,c),m=R(n,c),jt("invalid",n);break;default:m=c}vt(o,m),z=m;for(v in z)if(z.hasOwnProperty(v)){var G=z[v];v==="style"?at(n,G):v==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&Be(n,G)):v==="children"?typeof G=="string"?(o!=="textarea"||G!=="")&&_t(n,G):typeof G=="number"&&_t(n,""+G):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(a.hasOwnProperty(v)?G!=null&&v==="onScroll"&&jt("scroll",n):G!=null&&P(n,v,G,b))}switch(o){case"input":Re(n),qe(n,c,!1);break;case"textarea":Re(n),ve(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Ce(c.value));break;case"select":n.multiple=!!c.multiple,v=c.value,v!=null?U(n,!!c.multiple,v,!1):c.defaultValue!=null&&U(n,!!c.multiple,c.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=Uo)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return _n(i),null;case 6:if(n&&i.stateNode!=null)jp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=Wr(ka.current),Wr(Ai.current),Vo(i)){if(c=i.stateNode,o=i.memoizedProps,c[bi]=i,(v=c.nodeValue!==o)&&(n=Vn,n!==null))switch(n.tag){case 3:Io(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Io(c.nodeValue,o,(n.mode&1)!==0)}v&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[bi]=i,i.stateNode=c}return _n(i),null;case 13:if(Vt(Wt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Gt&&Hn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Gf(),bs(),i.flags|=98560,v=!1;else if(v=Vo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=i.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[bi]=i}else bs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;_n(i),v=!1}else fi!==null&&(Ou(fi),fi=null),v=!0;if(!v)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Wt.current&1)!==0?tn===0&&(tn=3):ju())),i.updateQueue!==null&&(i.flags|=4),_n(i),null);case 4:return Ns(),Au(n,i),n===null&&Ra(i.stateNode.containerInfo),_n(i),null;case 10:return tu(i.type._context),_n(i),null;case 17:return Dn(i.type)&&Fo(),_n(i),null;case 19:if(Vt(Wt),v=i.memoizedState,v===null)return _n(i),null;if(c=(i.flags&128)!==0,b=v.rendering,b===null)if(c)ja(v,!1);else{if(tn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(b=qo(n),b!==null){for(i.flags|=128,ja(v,!1),c=b.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)v=o,n=c,v.flags&=14680066,b=v.alternate,b===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=b.childLanes,v.lanes=b.lanes,v.child=b.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=b.memoizedProps,v.memoizedState=b.memoizedState,v.updateQueue=b.updateQueue,v.type=b.type,n=b.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Ot(Wt,Wt.current&1|2),i.child}n=n.sibling}v.tail!==null&&we()>Is&&(i.flags|=128,c=!0,ja(v,!1),i.lanes=4194304)}else{if(!c)if(n=qo(b),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),ja(v,!0),v.tail===null&&v.tailMode==="hidden"&&!b.alternate&&!Gt)return _n(i),null}else 2*we()-v.renderingStartTime>Is&&o!==1073741824&&(i.flags|=128,c=!0,ja(v,!1),i.lanes=4194304);v.isBackwards?(b.sibling=i.child,i.child=b):(o=v.last,o!==null?o.sibling=b:i.child=b,v.last=b)}return v.tail!==null?(i=v.tail,v.rendering=i,v.tail=i.sibling,v.renderingStartTime=we(),i.sibling=null,o=Wt.current,Ot(Wt,c?o&1|2:o&1),i):(_n(i),null);case 22:case 23:return Bu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Gn&1073741824)!==0&&(_n(i),i.subtreeFlags&6&&(i.flags|=8192)):_n(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function J0(n,i){switch(Yc(i),i.tag){case 1:return Dn(i.type)&&Fo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ns(),Vt(Ln),Vt(mn),lu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return au(i),null;case 13:if(Vt(Wt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));bs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Vt(Wt),null;case 4:return Ns(),null;case 10:return tu(i.type._context),null;case 22:case 23:return Bu(),null;case 24:return null;default:return null}}var il=!1,xn=!1,ex=typeof WeakSet=="function"?WeakSet:Set,je=null;function Ls(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){$t(n,i,c)}else o.current=null}function Cu(n,i,o){try{o()}catch(c){$t(n,i,c)}}var Vp=!1;function tx(n,i){if(Bc=Eo,n=yf(),Lc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var m=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{o.nodeType,v.nodeType}catch{o=null;break e}var b=0,z=-1,G=-1,oe=0,ye=0,Me=n,xe=null;t:for(;;){for(var Oe;Me!==o||m!==0&&Me.nodeType!==3||(z=b+m),Me!==v||c!==0&&Me.nodeType!==3||(G=b+c),Me.nodeType===3&&(b+=Me.nodeValue.length),(Oe=Me.firstChild)!==null;)xe=Me,Me=Oe;for(;;){if(Me===n)break t;if(xe===o&&++oe===m&&(z=b),xe===v&&++ye===c&&(G=b),(Oe=Me.nextSibling)!==null)break;Me=xe,xe=Me.parentNode}Me=Oe}o=z===-1||G===-1?null:{start:z,end:G}}else o=null}o=o||{start:0,end:0}}else o=null;for(jc={focusedElem:n,selectionRange:o},Eo=!1,je=i;je!==null;)if(i=je,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,je=n;else for(;je!==null;){i=je;try{var Ge=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ge!==null){var $e=Ge.memoizedProps,Yt=Ge.memoizedState,te=i.stateNode,$=te.getSnapshotBeforeUpdate(i.elementType===i.type?$e:pi(i.type,$e),Yt);te.__reactInternalSnapshotBeforeUpdate=$}break;case 3:var ne=i.stateNode.containerInfo;ne.nodeType===1?ne.textContent="":ne.nodeType===9&&ne.documentElement&&ne.removeChild(ne.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(be){$t(i,i.return,be)}if(n=i.sibling,n!==null){n.return=i.return,je=n;break}je=i.return}return Ge=Vp,Vp=!1,Ge}function Va(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var m=c=c.next;do{if((m.tag&n)===n){var v=m.destroy;m.destroy=void 0,v!==void 0&&Cu(i,o,v)}m=m.next}while(m!==c)}}function rl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function Ru(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function Hp(n){var i=n.alternate;i!==null&&(n.alternate=null,Hp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[bi],delete i[Pa],delete i[Wc],delete i[F0],delete i[O0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Gp(n){return n.tag===5||n.tag===3||n.tag===4}function Wp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Gp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Nu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=Uo));else if(c!==4&&(n=n.child,n!==null))for(Nu(n,i,o),n=n.sibling;n!==null;)Nu(n,i,o),n=n.sibling}function Pu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Pu(n,i,o),n=n.sibling;n!==null;)Pu(n,i,o),n=n.sibling}var dn=null,mi=!1;function gr(n,i,o){for(o=o.child;o!==null;)Xp(n,i,o),o=o.sibling}function Xp(n,i,o){if(Et&&typeof Et.onCommitFiberUnmount=="function")try{Et.onCommitFiberUnmount(Lt,o)}catch{}switch(o.tag){case 5:xn||Ls(o,i);case 6:var c=dn,m=mi;dn=null,gr(n,i,o),dn=c,mi=m,dn!==null&&(mi?(n=dn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):dn.removeChild(o.stateNode));break;case 18:dn!==null&&(mi?(n=dn,o=o.stateNode,n.nodeType===8?Gc(n.parentNode,o):n.nodeType===1&&Gc(n,o),ya(n)):Gc(dn,o.stateNode));break;case 4:c=dn,m=mi,dn=o.stateNode.containerInfo,mi=!0,gr(n,i,o),dn=c,mi=m;break;case 0:case 11:case 14:case 15:if(!xn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){m=c=c.next;do{var v=m,b=v.destroy;v=v.tag,b!==void 0&&((v&2)!==0||(v&4)!==0)&&Cu(o,i,b),m=m.next}while(m!==c)}gr(n,i,o);break;case 1:if(!xn&&(Ls(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(z){$t(o,i,z)}gr(n,i,o);break;case 21:gr(n,i,o);break;case 22:o.mode&1?(xn=(c=xn)||o.memoizedState!==null,gr(n,i,o),xn=c):gr(n,i,o);break;default:gr(n,i,o)}}function $p(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new ex),i.forEach(function(c){var m=ux.bind(null,n,c);o.has(c)||(o.add(c),c.then(m,m))})}}function gi(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var m=o[c];try{var v=n,b=i,z=b;e:for(;z!==null;){switch(z.tag){case 5:dn=z.stateNode,mi=!1;break e;case 3:dn=z.stateNode.containerInfo,mi=!0;break e;case 4:dn=z.stateNode.containerInfo,mi=!0;break e}z=z.return}if(dn===null)throw Error(t(160));Xp(v,b,m),dn=null,mi=!1;var G=m.alternate;G!==null&&(G.return=null),m.return=null}catch(oe){$t(m,i,oe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)qp(i,n),i=i.sibling}function qp(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(gi(i,n),Ri(n),c&4){try{Va(3,n,n.return),rl(3,n)}catch($e){$t(n,n.return,$e)}try{Va(5,n,n.return)}catch($e){$t(n,n.return,$e)}}break;case 1:gi(i,n),Ri(n),c&512&&o!==null&&Ls(o,o.return);break;case 5:if(gi(i,n),Ri(n),c&512&&o!==null&&Ls(o,o.return),n.flags&32){var m=n.stateNode;try{_t(m,"")}catch($e){$t(n,n.return,$e)}}if(c&4&&(m=n.stateNode,m!=null)){var v=n.memoizedProps,b=o!==null?o.memoizedProps:v,z=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{z==="input"&&v.type==="radio"&&v.name!=null&&et(m,v),ut(z,b);var oe=ut(z,v);for(b=0;b<G.length;b+=2){var ye=G[b],Me=G[b+1];ye==="style"?at(m,Me):ye==="dangerouslySetInnerHTML"?Be(m,Me):ye==="children"?_t(m,Me):P(m,ye,Me,oe)}switch(z){case"input":rt(m,v);break;case"textarea":ge(m,v);break;case"select":var xe=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!v.multiple;var Oe=v.value;Oe!=null?U(m,!!v.multiple,Oe,!1):xe!==!!v.multiple&&(v.defaultValue!=null?U(m,!!v.multiple,v.defaultValue,!0):U(m,!!v.multiple,v.multiple?[]:"",!1))}m[Pa]=v}catch($e){$t(n,n.return,$e)}}break;case 6:if(gi(i,n),Ri(n),c&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,v=n.memoizedProps;try{m.nodeValue=v}catch($e){$t(n,n.return,$e)}}break;case 3:if(gi(i,n),Ri(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{ya(i.containerInfo)}catch($e){$t(n,n.return,$e)}break;case 4:gi(i,n),Ri(n);break;case 13:gi(i,n),Ri(n),m=n.child,m.flags&8192&&(v=m.memoizedState!==null,m.stateNode.isHidden=v,!v||m.alternate!==null&&m.alternate.memoizedState!==null||(Iu=we())),c&4&&$p(n);break;case 22:if(ye=o!==null&&o.memoizedState!==null,n.mode&1?(xn=(oe=xn)||ye,gi(i,n),xn=oe):gi(i,n),Ri(n),c&8192){if(oe=n.memoizedState!==null,(n.stateNode.isHidden=oe)&&!ye&&(n.mode&1)!==0)for(je=n,ye=n.child;ye!==null;){for(Me=je=ye;je!==null;){switch(xe=je,Oe=xe.child,xe.tag){case 0:case 11:case 14:case 15:Va(4,xe,xe.return);break;case 1:Ls(xe,xe.return);var Ge=xe.stateNode;if(typeof Ge.componentWillUnmount=="function"){c=xe,o=xe.return;try{i=c,Ge.props=i.memoizedProps,Ge.state=i.memoizedState,Ge.componentWillUnmount()}catch($e){$t(c,o,$e)}}break;case 5:Ls(xe,xe.return);break;case 22:if(xe.memoizedState!==null){Zp(Me);continue}}Oe!==null?(Oe.return=xe,je=Oe):Zp(Me)}ye=ye.sibling}e:for(ye=null,Me=n;;){if(Me.tag===5){if(ye===null){ye=Me;try{m=Me.stateNode,oe?(v=m.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(z=Me.stateNode,G=Me.memoizedProps.style,b=G!=null&&G.hasOwnProperty("display")?G.display:null,z.style.display=it("display",b))}catch($e){$t(n,n.return,$e)}}}else if(Me.tag===6){if(ye===null)try{Me.stateNode.nodeValue=oe?"":Me.memoizedProps}catch($e){$t(n,n.return,$e)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===n)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===n)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===n)break e;ye===Me&&(ye=null),Me=Me.return}ye===Me&&(ye=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:gi(i,n),Ri(n),c&4&&$p(n);break;case 21:break;default:gi(i,n),Ri(n)}}function Ri(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(Gp(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var m=c.stateNode;c.flags&32&&(_t(m,""),c.flags&=-33);var v=Wp(n);Pu(n,v,m);break;case 3:case 4:var b=c.stateNode.containerInfo,z=Wp(n);Nu(n,z,b);break;default:throw Error(t(161))}}catch(G){$t(n,n.return,G)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function nx(n,i,o){je=n,Yp(n)}function Yp(n,i,o){for(var c=(n.mode&1)!==0;je!==null;){var m=je,v=m.child;if(m.tag===22&&c){var b=m.memoizedState!==null||il;if(!b){var z=m.alternate,G=z!==null&&z.memoizedState!==null||xn;z=il;var oe=xn;if(il=b,(xn=G)&&!oe)for(je=m;je!==null;)b=je,G=b.child,b.tag===22&&b.memoizedState!==null?Qp(m):G!==null?(G.return=b,je=G):Qp(m);for(;v!==null;)je=v,Yp(v),v=v.sibling;je=m,il=z,xn=oe}Kp(n)}else(m.subtreeFlags&8772)!==0&&v!==null?(v.return=m,je=v):Kp(n)}}function Kp(n){for(;je!==null;){var i=je;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:xn||rl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!xn)if(o===null)c.componentDidMount();else{var m=i.elementType===i.type?o.memoizedProps:pi(i.type,o.memoizedProps);c.componentDidUpdate(m,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var v=i.updateQueue;v!==null&&Zf(i,v,c);break;case 3:var b=i.updateQueue;if(b!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Zf(i,b,o)}break;case 5:var z=i.stateNode;if(o===null&&i.flags&4){o=z;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&o.focus();break;case"img":G.src&&(o.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var oe=i.alternate;if(oe!==null){var ye=oe.memoizedState;if(ye!==null){var Me=ye.dehydrated;Me!==null&&ya(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}xn||i.flags&512&&Ru(i)}catch(xe){$t(i,i.return,xe)}}if(i===n){je=null;break}if(o=i.sibling,o!==null){o.return=i.return,je=o;break}je=i.return}}function Zp(n){for(;je!==null;){var i=je;if(i===n){je=null;break}var o=i.sibling;if(o!==null){o.return=i.return,je=o;break}je=i.return}}function Qp(n){for(;je!==null;){var i=je;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{rl(4,i)}catch(G){$t(i,o,G)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var m=i.return;try{c.componentDidMount()}catch(G){$t(i,m,G)}}var v=i.return;try{Ru(i)}catch(G){$t(i,v,G)}break;case 5:var b=i.return;try{Ru(i)}catch(G){$t(i,b,G)}}}catch(G){$t(i,i.return,G)}if(i===n){je=null;break}var z=i.sibling;if(z!==null){z.return=i.return,je=z;break}je=i.return}}var ix=Math.ceil,sl=C.ReactCurrentDispatcher,Lu=C.ReactCurrentOwner,ni=C.ReactCurrentBatchConfig,bt=0,on=null,Kt=null,hn=0,Gn=0,Ds=dr(0),tn=0,Ha=null,$r=0,al=0,Du=0,Ga=null,Un=null,Iu=0,Is=1/0,Vi=null,ol=!1,Uu=null,_r=null,ll=!1,xr=null,cl=0,Wa=0,ku=null,ul=-1,dl=0;function Tn(){return(bt&6)!==0?we():ul!==-1?ul:ul=we()}function vr(n){return(n.mode&1)===0?1:(bt&2)!==0&&hn!==0?hn&-hn:B0.transition!==null?(dl===0&&(dl=En()),dl):(n=It,n!==0||(n=window.event,n=n===void 0?16:Jh(n.type)),n)}function _i(n,i,o,c){if(50<Wa)throw Wa=0,ku=null,Error(t(185));Pn(n,o,c),((bt&2)===0||n!==on)&&(n===on&&((bt&2)===0&&(al|=o),tn===4&&yr(n,hn)),kn(n,c),o===1&&bt===0&&(i.mode&1)===0&&(Is=we()+500,zo&&fr()))}function kn(n,i){var o=n.callbackNode;Kn(n,i);var c=Ti(n,n===on?hn:0);if(c===0)o!==null&&ce(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&ce(o),i===1)n.tag===0?z0(em.bind(null,n)):zf(em.bind(null,n)),U0(function(){(bt&6)===0&&fr()}),o=null;else{switch(Wh(c)){case 1:o=Xe;break;case 4:o=ot;break;case 16:o=ct;break;case 536870912:o=wt;break;default:o=ct}o=lm(o,Jp.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Jp(n,i){if(ul=-1,dl=0,(bt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Us()&&n.callbackNode!==o)return null;var c=Ti(n,n===on?hn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=hl(n,c);else{i=c;var m=bt;bt|=2;var v=nm();(on!==n||hn!==i)&&(Vi=null,Is=we()+500,Yr(n,i));do try{ax();break}catch(z){tm(n,z)}while(!0);eu(),sl.current=v,bt=m,Kt!==null?i=0:(on=null,hn=0,i=tn)}if(i!==0){if(i===2&&(m=Ii(n),m!==0&&(c=m,i=Fu(n,m))),i===1)throw o=Ha,Yr(n,0),yr(n,c),kn(n,we()),o;if(i===6)yr(n,c);else{if(m=n.current.alternate,(c&30)===0&&!rx(m)&&(i=hl(n,c),i===2&&(v=Ii(n),v!==0&&(c=v,i=Fu(n,v))),i===1))throw o=Ha,Yr(n,0),yr(n,c),kn(n,we()),o;switch(n.finishedWork=m,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Kr(n,Un,Vi);break;case 3:if(yr(n,c),(c&130023424)===c&&(i=Iu+500-we(),10<i)){if(Ti(n,0)!==0)break;if(m=n.suspendedLanes,(m&c)!==c){Tn(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=Hc(Kr.bind(null,n,Un,Vi),i);break}Kr(n,Un,Vi);break;case 4:if(yr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,m=-1;0<c;){var b=31-ht(c);v=1<<b,b=i[b],b>m&&(m=b),c&=~v}if(c=m,c=we()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*ix(c/1960))-c,10<c){n.timeoutHandle=Hc(Kr.bind(null,n,Un,Vi),c);break}Kr(n,Un,Vi);break;case 5:Kr(n,Un,Vi);break;default:throw Error(t(329))}}}return kn(n,we()),n.callbackNode===o?Jp.bind(null,n):null}function Fu(n,i){var o=Ga;return n.current.memoizedState.isDehydrated&&(Yr(n,i).flags|=256),n=hl(n,i),n!==2&&(i=Un,Un=o,i!==null&&Ou(i)),n}function Ou(n){Un===null?Un=n:Un.push.apply(Un,n)}function rx(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var m=o[c],v=m.getSnapshot;m=m.value;try{if(!hi(v(),m))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function yr(n,i){for(i&=~Du,i&=~al,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-ht(i),c=1<<o;n[o]=-1,i&=~c}}function em(n){if((bt&6)!==0)throw Error(t(327));Us();var i=Ti(n,0);if((i&1)===0)return kn(n,we()),null;var o=hl(n,i);if(n.tag!==0&&o===2){var c=Ii(n);c!==0&&(i=c,o=Fu(n,c))}if(o===1)throw o=Ha,Yr(n,0),yr(n,i),kn(n,we()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Kr(n,Un,Vi),kn(n,we()),null}function zu(n,i){var o=bt;bt|=1;try{return n(i)}finally{bt=o,bt===0&&(Is=we()+500,zo&&fr())}}function qr(n){xr!==null&&xr.tag===0&&(bt&6)===0&&Us();var i=bt;bt|=1;var o=ni.transition,c=It;try{if(ni.transition=null,It=1,n)return n()}finally{It=c,ni.transition=o,bt=i,(bt&6)===0&&fr()}}function Bu(){Gn=Ds.current,Vt(Ds)}function Yr(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,I0(o)),Kt!==null)for(o=Kt.return;o!==null;){var c=o;switch(Yc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Fo();break;case 3:Ns(),Vt(Ln),Vt(mn),lu();break;case 5:au(c);break;case 4:Ns();break;case 13:Vt(Wt);break;case 19:Vt(Wt);break;case 10:tu(c.type._context);break;case 22:case 23:Bu()}o=o.return}if(on=n,Kt=n=Sr(n.current,null),hn=Gn=i,tn=0,Ha=null,Du=al=$r=0,Un=Ga=null,Gr!==null){for(i=0;i<Gr.length;i++)if(o=Gr[i],c=o.interleaved,c!==null){o.interleaved=null;var m=c.next,v=o.pending;if(v!==null){var b=v.next;v.next=m,c.next=b}o.pending=c}Gr=null}return n}function tm(n,i){do{var o=Kt;try{if(eu(),Yo.current=Jo,Ko){for(var c=Xt.memoizedState;c!==null;){var m=c.queue;m!==null&&(m.pending=null),c=c.next}Ko=!1}if(Xr=0,an=en=Xt=null,Fa=!1,Oa=0,Lu.current=null,o===null||o.return===null){tn=1,Ha=i,Kt=null;break}e:{var v=n,b=o.return,z=o,G=i;if(i=hn,z.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var oe=G,ye=z,Me=ye.tag;if((ye.mode&1)===0&&(Me===0||Me===11||Me===15)){var xe=ye.alternate;xe?(ye.updateQueue=xe.updateQueue,ye.memoizedState=xe.memoizedState,ye.lanes=xe.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Oe=bp(b);if(Oe!==null){Oe.flags&=-257,Ap(Oe,b,z,v,i),Oe.mode&1&&Tp(v,oe,i),i=Oe,G=oe;var Ge=i.updateQueue;if(Ge===null){var $e=new Set;$e.add(G),i.updateQueue=$e}else Ge.add(G);break e}else{if((i&1)===0){Tp(v,oe,i),ju();break e}G=Error(t(426))}}else if(Gt&&z.mode&1){var Yt=bp(b);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),Ap(Yt,b,z,v,i),Qc(Ps(G,z));break e}}v=G=Ps(G,z),tn!==4&&(tn=2),Ga===null?Ga=[v]:Ga.push(v),v=b;do{switch(v.tag){case 3:v.flags|=65536,i&=-i,v.lanes|=i;var te=Ep(v,G,i);Kf(v,te);break e;case 1:z=G;var $=v.type,ne=v.stateNode;if((v.flags&128)===0&&(typeof $.getDerivedStateFromError=="function"||ne!==null&&typeof ne.componentDidCatch=="function"&&(_r===null||!_r.has(ne)))){v.flags|=65536,i&=-i,v.lanes|=i;var be=wp(v,z,i);Kf(v,be);break e}}v=v.return}while(v!==null)}rm(o)}catch(Qe){i=Qe,Kt===o&&o!==null&&(Kt=o=o.return);continue}break}while(!0)}function nm(){var n=sl.current;return sl.current=Jo,n===null?Jo:n}function ju(){(tn===0||tn===3||tn===2)&&(tn=4),on===null||($r&268435455)===0&&(al&268435455)===0||yr(on,hn)}function hl(n,i){var o=bt;bt|=2;var c=nm();(on!==n||hn!==i)&&(Vi=null,Yr(n,i));do try{sx();break}catch(m){tm(n,m)}while(!0);if(eu(),bt=o,sl.current=c,Kt!==null)throw Error(t(261));return on=null,hn=0,tn}function sx(){for(;Kt!==null;)im(Kt)}function ax(){for(;Kt!==null&&!Z();)im(Kt)}function im(n){var i=om(n.alternate,n,Gn);n.memoizedProps=n.pendingProps,i===null?rm(n):Kt=i,Lu.current=null}function rm(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=Q0(o,i,Gn),o!==null){Kt=o;return}}else{if(o=J0(o,i),o!==null){o.flags&=32767,Kt=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{tn=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=n}while(i!==null);tn===0&&(tn=5)}function Kr(n,i,o){var c=It,m=ni.transition;try{ni.transition=null,It=1,ox(n,i,o,c)}finally{ni.transition=m,It=c}return null}function ox(n,i,o,c){do Us();while(xr!==null);if((bt&6)!==0)throw Error(t(327));o=n.finishedWork;var m=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=o.lanes|o.childLanes;if(yo(n,v),n===on&&(Kt=on=null,hn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||ll||(ll=!0,lm(ct,function(){return Us(),null})),v=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||v){v=ni.transition,ni.transition=null;var b=It;It=1;var z=bt;bt|=4,Lu.current=null,tx(n,o),qp(o,n),A0(jc),Eo=!!Bc,jc=Bc=null,n.current=o,nx(o),Ae(),bt=z,It=b,ni.transition=v}else n.current=o;if(ll&&(ll=!1,xr=n,cl=m),v=n.pendingLanes,v===0&&(_r=null),fn(o.stateNode),kn(n,we()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)m=i[o],c(m.value,{componentStack:m.stack,digest:m.digest});if(ol)throw ol=!1,n=Uu,Uu=null,n;return(cl&1)!==0&&n.tag!==0&&Us(),v=n.pendingLanes,(v&1)!==0?n===ku?Wa++:(Wa=0,ku=n):Wa=0,fr(),null}function Us(){if(xr!==null){var n=Wh(cl),i=ni.transition,o=It;try{if(ni.transition=null,It=16>n?16:n,xr===null)var c=!1;else{if(n=xr,xr=null,cl=0,(bt&6)!==0)throw Error(t(331));var m=bt;for(bt|=4,je=n.current;je!==null;){var v=je,b=v.child;if((je.flags&16)!==0){var z=v.deletions;if(z!==null){for(var G=0;G<z.length;G++){var oe=z[G];for(je=oe;je!==null;){var ye=je;switch(ye.tag){case 0:case 11:case 15:Va(8,ye,v)}var Me=ye.child;if(Me!==null)Me.return=ye,je=Me;else for(;je!==null;){ye=je;var xe=ye.sibling,Oe=ye.return;if(Hp(ye),ye===oe){je=null;break}if(xe!==null){xe.return=Oe,je=xe;break}je=Oe}}}var Ge=v.alternate;if(Ge!==null){var $e=Ge.child;if($e!==null){Ge.child=null;do{var Yt=$e.sibling;$e.sibling=null,$e=Yt}while($e!==null)}}je=v}}if((v.subtreeFlags&2064)!==0&&b!==null)b.return=v,je=b;else e:for(;je!==null;){if(v=je,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:Va(9,v,v.return)}var te=v.sibling;if(te!==null){te.return=v.return,je=te;break e}je=v.return}}var $=n.current;for(je=$;je!==null;){b=je;var ne=b.child;if((b.subtreeFlags&2064)!==0&&ne!==null)ne.return=b,je=ne;else e:for(b=$;je!==null;){if(z=je,(z.flags&2048)!==0)try{switch(z.tag){case 0:case 11:case 15:rl(9,z)}}catch(Qe){$t(z,z.return,Qe)}if(z===b){je=null;break e}var be=z.sibling;if(be!==null){be.return=z.return,je=be;break e}je=z.return}}if(bt=m,fr(),Et&&typeof Et.onPostCommitFiberRoot=="function")try{Et.onPostCommitFiberRoot(Lt,n)}catch{}c=!0}return c}finally{It=o,ni.transition=i}}return!1}function sm(n,i,o){i=Ps(o,i),i=Ep(n,i,1),n=mr(n,i,1),i=Tn(),n!==null&&(Pn(n,1,i),kn(n,i))}function $t(n,i,o){if(n.tag===3)sm(n,n,o);else for(;i!==null;){if(i.tag===3){sm(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(_r===null||!_r.has(c))){n=Ps(o,n),n=wp(i,n,1),i=mr(i,n,1),n=Tn(),i!==null&&(Pn(i,1,n),kn(i,n));break}}i=i.return}}function lx(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=Tn(),n.pingedLanes|=n.suspendedLanes&o,on===n&&(hn&o)===o&&(tn===4||tn===3&&(hn&130023424)===hn&&500>we()-Iu?Yr(n,0):Du|=o),kn(n,i)}function am(n,i){i===0&&((n.mode&1)===0?i=1:(i=di,di<<=1,(di&130023424)===0&&(di=4194304)));var o=Tn();n=zi(n,i),n!==null&&(Pn(n,i,o),kn(n,o))}function cx(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),am(n,o)}function ux(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,m=n.memoizedState;m!==null&&(o=m.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),am(n,o)}var om;om=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Ln.current)In=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return In=!1,Z0(n,i,o);In=(n.flags&131072)!==0}else In=!1,Gt&&(i.flags&1048576)!==0&&Bf(i,jo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;nl(n,i),n=i.pendingProps;var m=Es(i,mn.current);Rs(i,o),m=du(null,i,c,n,m,o);var v=hu();return i.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Dn(c)?(v=!0,Oo(i)):v=!1,i.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,ru(i),m.updater=el,i.stateNode=m,m._reactInternals=i,xu(i,c,n,o),i=Mu(null,i,c,!0,v,o)):(i.tag=0,Gt&&v&&qc(i),wn(null,i,m,o),i=i.child),i;case 16:c=i.elementType;e:{switch(nl(n,i),n=i.pendingProps,m=c._init,c=m(c._payload),i.type=c,m=i.tag=hx(c),n=pi(c,n),m){case 0:i=Su(null,i,c,n,o);break e;case 1:i=Dp(null,i,c,n,o);break e;case 11:i=Cp(null,i,c,n,o);break e;case 14:i=Rp(null,i,c,pi(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:pi(c,m),Su(n,i,c,m,o);case 1:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:pi(c,m),Dp(n,i,c,m,o);case 3:e:{if(Ip(i),n===null)throw Error(t(387));c=i.pendingProps,v=i.memoizedState,m=v.element,Yf(n,i),$o(i,c,null,o);var b=i.memoizedState;if(c=b.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){m=Ps(Error(t(423)),i),i=Up(n,i,c,o,m);break e}else if(c!==m){m=Ps(Error(t(424)),i),i=Up(n,i,c,o,m);break e}else for(Hn=ur(i.stateNode.containerInfo.firstChild),Vn=i,Gt=!0,fi=null,o=$f(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(bs(),c===m){i=ji(n,i,o);break e}wn(n,i,c,o)}i=i.child}return i;case 5:return Qf(i),n===null&&Zc(i),c=i.type,m=i.pendingProps,v=n!==null?n.memoizedProps:null,b=m.children,Vc(c,m)?b=null:v!==null&&Vc(c,v)&&(i.flags|=32),Lp(n,i),wn(n,i,b,o),i.child;case 6:return n===null&&Zc(i),null;case 13:return kp(n,i,o);case 4:return su(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=As(i,null,c,o):wn(n,i,c,o),i.child;case 11:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:pi(c,m),Cp(n,i,c,m,o);case 7:return wn(n,i,i.pendingProps,o),i.child;case 8:return wn(n,i,i.pendingProps.children,o),i.child;case 12:return wn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,m=i.pendingProps,v=i.memoizedProps,b=m.value,Ot(Go,c._currentValue),c._currentValue=b,v!==null)if(hi(v.value,b)){if(v.children===m.children&&!Ln.current){i=ji(n,i,o);break e}}else for(v=i.child,v!==null&&(v.return=i);v!==null;){var z=v.dependencies;if(z!==null){b=v.child;for(var G=z.firstContext;G!==null;){if(G.context===c){if(v.tag===1){G=Bi(-1,o&-o),G.tag=2;var oe=v.updateQueue;if(oe!==null){oe=oe.shared;var ye=oe.pending;ye===null?G.next=G:(G.next=ye.next,ye.next=G),oe.pending=G}}v.lanes|=o,G=v.alternate,G!==null&&(G.lanes|=o),nu(v.return,o,i),z.lanes|=o;break}G=G.next}}else if(v.tag===10)b=v.type===i.type?null:v.child;else if(v.tag===18){if(b=v.return,b===null)throw Error(t(341));b.lanes|=o,z=b.alternate,z!==null&&(z.lanes|=o),nu(b,o,i),b=v.sibling}else b=v.child;if(b!==null)b.return=v;else for(b=v;b!==null;){if(b===i){b=null;break}if(v=b.sibling,v!==null){v.return=b.return,b=v;break}b=b.return}v=b}wn(n,i,m.children,o),i=i.child}return i;case 9:return m=i.type,c=i.pendingProps.children,Rs(i,o),m=ei(m),c=c(m),i.flags|=1,wn(n,i,c,o),i.child;case 14:return c=i.type,m=pi(c,i.pendingProps),m=pi(c.type,m),Rp(n,i,c,m,o);case 15:return Np(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:pi(c,m),nl(n,i),i.tag=1,Dn(c)?(n=!0,Oo(i)):n=!1,Rs(i,o),Sp(i,c,m),xu(i,c,m,o),Mu(null,i,c,!0,n,o);case 19:return Op(n,i,o);case 22:return Pp(n,i,o)}throw Error(t(156,i.tag))};function lm(n,i){return le(n,i)}function dx(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(n,i,o,c){return new dx(n,i,o,c)}function Vu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function hx(n){if(typeof n=="function")return Vu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===D)return 11;if(n===Y)return 14}return 2}function Sr(n,i){var o=n.alternate;return o===null?(o=ii(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function fl(n,i,o,c,m,v){var b=2;if(c=n,typeof n=="function")Vu(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case k:return Zr(o.children,m,v,i);case O:b=8,m|=8;break;case E:return n=ii(12,o,i,m|2),n.elementType=E,n.lanes=v,n;case X:return n=ii(13,o,i,m),n.elementType=X,n.lanes=v,n;case Q:return n=ii(19,o,i,m),n.elementType=Q,n.lanes=v,n;case ue:return pl(o,m,v,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:b=10;break e;case F:b=9;break e;case D:b=11;break e;case Y:b=14;break e;case H:b=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ii(b,o,i,m),i.elementType=n,i.type=c,i.lanes=v,i}function Zr(n,i,o,c){return n=ii(7,n,c,i),n.lanes=o,n}function pl(n,i,o,c){return n=ii(22,n,c,i),n.elementType=ue,n.lanes=o,n.stateNode={isHidden:!1},n}function Hu(n,i,o){return n=ii(6,n,null,i),n.lanes=o,n}function Gu(n,i,o){return i=ii(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function fx(n,i,o,c,m){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zn(0),this.expirationTimes=Zn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zn(0),this.identifierPrefix=c,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function Wu(n,i,o,c,m,v,b,z,G){return n=new fx(n,i,o,z,G),i===1?(i=1,v===!0&&(i|=8)):i=0,v=ii(3,null,null,i),n.current=v,v.stateNode=n,v.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},ru(v),n}function px(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function cm(n){if(!n)return hr;n=n._reactInternals;e:{if(wi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Dn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(Dn(o))return Ff(n,o,i)}return i}function um(n,i,o,c,m,v,b,z,G){return n=Wu(o,c,!0,n,m,v,b,z,G),n.context=cm(null),o=n.current,c=Tn(),m=vr(o),v=Bi(c,m),v.callback=i??null,mr(o,v,m),n.current.lanes=m,Pn(n,m,c),kn(n,c),n}function ml(n,i,o,c){var m=i.current,v=Tn(),b=vr(m);return o=cm(o),i.context===null?i.context=o:i.pendingContext=o,i=Bi(v,b),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=mr(m,i,b),n!==null&&(_i(n,m,b,v),Xo(n,m,b)),b}function gl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function dm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Xu(n,i){dm(n,i),(n=n.alternate)&&dm(n,i)}function mx(){return null}var hm=typeof reportError=="function"?reportError:function(n){console.error(n)};function $u(n){this._internalRoot=n}_l.prototype.render=$u.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));ml(n,i,null,null)},_l.prototype.unmount=$u.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;qr(function(){ml(null,n,null,null)}),i[Ui]=null}};function _l(n){this._internalRoot=n}_l.prototype.unstable_scheduleHydration=function(n){if(n){var i=qh();n={blockedOn:null,target:n,priority:i};for(var o=0;o<or.length&&i!==0&&i<or[o].priority;o++);or.splice(o,0,n),o===0&&Zh(n)}};function qu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function xl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function fm(){}function gx(n,i,o,c,m){if(m){if(typeof c=="function"){var v=c;c=function(){var oe=gl(b);v.call(oe)}}var b=um(i,c,n,0,null,!1,!1,"",fm);return n._reactRootContainer=b,n[Ui]=b.current,Ra(n.nodeType===8?n.parentNode:n),qr(),b}for(;m=n.lastChild;)n.removeChild(m);if(typeof c=="function"){var z=c;c=function(){var oe=gl(G);z.call(oe)}}var G=Wu(n,0,!1,null,null,!1,!1,"",fm);return n._reactRootContainer=G,n[Ui]=G.current,Ra(n.nodeType===8?n.parentNode:n),qr(function(){ml(i,G,o,c)}),G}function vl(n,i,o,c,m){var v=o._reactRootContainer;if(v){var b=v;if(typeof m=="function"){var z=m;m=function(){var G=gl(b);z.call(G)}}ml(i,b,n,m)}else b=gx(o,i,n,m,c);return gl(b)}Xh=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=Jt(i.pendingLanes);o!==0&&(xc(i,o|1),kn(i,we()),(bt&6)===0&&(Is=we()+500,fr()))}break;case 13:qr(function(){var c=zi(n,1);if(c!==null){var m=Tn();_i(c,n,1,m)}}),Xu(n,1)}},vc=function(n){if(n.tag===13){var i=zi(n,134217728);if(i!==null){var o=Tn();_i(i,n,134217728,o)}Xu(n,134217728)}},$h=function(n){if(n.tag===13){var i=vr(n),o=zi(n,i);if(o!==null){var c=Tn();_i(o,n,i,c)}Xu(n,i)}},qh=function(){return It},Yh=function(n,i){var o=It;try{return It=n,i()}finally{It=o}},Le=function(n,i,o){switch(i){case"input":if(rt(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var m=ko(c);if(!m)throw Error(t(90));ze(c),rt(c,m)}}}break;case"textarea":ge(n,o);break;case"select":i=o.value,i!=null&&U(n,!!o.multiple,i,!1)}},Bt=zu,Qt=qr;var _x={usingClientEntryPoint:!1,Events:[La,Ss,ko,ke,dt,zu]},Xa={findFiberByHostInstance:Br,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},xx={bundleType:Xa.bundleType,version:Xa.version,rendererPackageName:Xa.rendererPackageName,rendererConfig:Xa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=N(n),n===null?null:n.stateNode},findFiberByHostInstance:Xa.findFiberByHostInstance||mx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yl.isDisabled&&yl.supportsFiber)try{Lt=yl.inject(xx),Et=yl}catch{}}return Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_x,Fn.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!qu(i))throw Error(t(200));return px(n,i,null,o)},Fn.createRoot=function(n,i){if(!qu(n))throw Error(t(299));var o=!1,c="",m=hm;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(m=i.onRecoverableError)),i=Wu(n,1,!1,null,null,o,!1,c,m),n[Ui]=i.current,Ra(n.nodeType===8?n.parentNode:n),new $u(i)},Fn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=N(i),n=n===null?null:n.stateNode,n},Fn.flushSync=function(n){return qr(n)},Fn.hydrate=function(n,i,o){if(!xl(i))throw Error(t(200));return vl(null,n,i,!0,o)},Fn.hydrateRoot=function(n,i,o){if(!qu(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,m=!1,v="",b=hm;if(o!=null&&(o.unstable_strictMode===!0&&(m=!0),o.identifierPrefix!==void 0&&(v=o.identifierPrefix),o.onRecoverableError!==void 0&&(b=o.onRecoverableError)),i=um(i,null,n,1,o??null,m,!1,v,b),n[Ui]=i.current,Ra(n),c)for(n=0;n<c.length;n++)o=c[n],m=o._getVersion,m=m(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,m]:i.mutableSourceEagerHydrationData.push(o,m);return new _l(i)},Fn.render=function(n,i,o){if(!xl(i))throw Error(t(200));return vl(null,n,i,!1,o)},Fn.unmountComponentAtNode=function(n){if(!xl(n))throw Error(t(40));return n._reactRootContainer?(qr(function(){vl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ui]=null})}),!0):!1},Fn.unstable_batchedUpdates=zu,Fn.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!xl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return vl(n,i,o,!1,c)},Fn.version="18.3.1-next-f1338f8080-20240426",Fn}var Sm;function bx(){if(Sm)return Zu.exports;Sm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Zu.exports=Tx(),Zu.exports}var Mm;function Ax(){if(Mm)return Sl;Mm=1;var s=bx();return Sl.createRoot=s.createRoot,Sl.hydrateRoot=s.hydrateRoot,Sl}var Cx=Ax();const Rx=Vg(Cx);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nx=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Hg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Px={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lx=Te.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:a="",children:l,iconNode:u,...d},f)=>Te.createElement("svg",{ref:f,...Px,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:Hg("lucide",a),...d},[...u.map(([p,g])=>Te.createElement(p,g)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st=(s,e)=>{const t=Te.forwardRef(({className:r,...a},l)=>Te.createElement(Lx,{ref:l,iconNode:e,className:Hg(`lucide-${Nx(s)}`,r),...a}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dx=st("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gg=st("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ix=st("BookmarkPlus",[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}],["line",{x1:"12",x2:"12",y1:"7",y2:"13",key:"1cppfj"}],["line",{x1:"15",x2:"9",y1:"10",y2:"10",key:"1gty7f"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wg=st("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=st("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Th=st("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kx=st("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fx=st("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg=st("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kd=st("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $g=st("Columns2",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qg=st("Columns3",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg=st("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ox=st("Cuboid",[["path",{d:"m21.12 6.4-6.05-4.06a2 2 0 0 0-2.17-.05L2.95 8.41a2 2 0 0 0-.95 1.7v5.82a2 2 0 0 0 .88 1.66l6.05 4.07a2 2 0 0 0 2.17.05l9.95-6.12a2 2 0 0 0 .95-1.7V8.06a2 2 0 0 0-.88-1.66Z",key:"1u2ovd"}],["path",{d:"M10 22v-8L2.25 9.15",key:"11pn4q"}],["path",{d:"m10 14 11.77-6.87",key:"1kt1wh"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Js=st("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zx=st("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg=st("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zg=st("FileCode2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bx=st("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=st("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=st("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qg=st("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jg=st("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nr=st("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e_=st("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=st("Maximize",[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gx=st("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=st("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xx=st("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=st("PanelLeftClose",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m16 15-3-3 3-3",key:"14y99z"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=st("PanelLeftOpen",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m14 9 3 3-3 3",key:"8010ee"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bh=st("PenTool",[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yx=st("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oo=st("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=st("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t_=st("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fd=st("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=st("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=st("Scissors",[["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M8.12 8.12 12 12",key:"1alkpv"}],["path",{d:"M20 4 8.12 15.88",key:"xgtan2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M14.8 14.8 20 20",key:"ptml3r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n_=st("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=st("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=st("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i_=st("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lo=st("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=st("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=st("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const co=st("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=st("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ra=st("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);class rv{constructor(){this.worker=null,this.seq=1,this.pending=new Map,this.readyPromise=null}ensureWorker(){return this.worker||(this.worker=new Worker(new URL(""+new URL("cadWorker-BphHOCvm.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=e=>{const{id:t,ok:r,data:a,error:l}=e.data,u=this.pending.get(t);u&&(this.pending.delete(t),r?u.resolve(a):u.reject(l))},this.worker.onerror=e=>{for(const t of this.pending.values())t.reject({ErrCau:e.message||"CAD Web Worker crashed",ErrLoc:"OpenCASCADE WASM Worker",CorrAct:"Reload the page or reduce geometric complexity."});this.pending.clear()}),this.worker}call(e,t={}){const r=this.ensureWorker(),a=this.seq++;return new Promise((l,u)=>{this.pending.set(a,{resolve:l,reject:u}),r.postMessage({id:a,type:e,payload:t})})}init(){return this.readyPromise||(this.readyPromise=this.call("INIT")),this.readyPromise}build(e){return this.call("BUILD",e)}async exportSTEP(e){const{buffer:t,mime:r}=await this.call("EXPORT_STEP",{docName:e});return new Blob([t],{type:r})}async exportSTL(e,t=.04){const{buffer:r,mime:a}=await this.call("EXPORT_STL",{docName:e,tolerance:t});return new Blob([r],{type:a})}async exportBlueprintSVG(e){const{svg:t}=await this.call("EXPORT_SVG",{docName:e});return t}}const ls=new rv,Ah="paramcad_user_cases_v1",sa=[{id:"flange_8hole",name:"工业 8 孔法兰盘 (Bolt Flange)",category:"标准连接件",tags:["法兰","flange","螺栓孔","圆周阵列","管道","倒角","revolve"],description:"对应 CADDesigner Fig.1 经典案例：带中心凸台、通孔与均匀分布螺栓孔的工业法兰盘，可直接导出 STEP 至 SolidWorks 装配。",mode:"timeline",params:[{key:"d_out",label:"法兰外径",value:120,min:60,max:240,step:2,unit:"mm"},{key:"d_in",label:"中心通孔径",value:46,min:16,max:110,step:2,unit:"mm"},{key:"flange_t",label:"法兰盘厚度",value:16,min:6,max:40,step:1,unit:"mm"},{key:"hub_d",label:"中心凸台外径",value:68,min:30,max:140,step:2,unit:"mm"},{key:"hub_h",label:"凸台总高",value:30,min:16,max:70,step:1,unit:"mm"},{key:"pcd",label:"螺栓分度圆",value:94,min:45,max:200,step:2,unit:"mm"},{key:"hole_d",label:"螺栓孔径",value:11,min:4,max:24,step:.5,unit:"mm"},{key:"hole_n",label:"螺栓孔数量",value:8,min:3,max:16,step:1,unit:"cnt"},{key:"chamfer_d",label:"顶部倒斜角",value:1.5,min:.4,max:4,step:.1,unit:"mm"}],features:[{id:"f1",name:"法兰底座盘",type:"cylinder",suppressed:!1,props:{radius:"d_out / 2",height:"flange_t",x:"0",y:"0",z:"0",operation:"union"}},{id:"f2",name:"中心加强凸台",type:"cylinder",suppressed:!1,props:{radius:"hub_d / 2",height:"hub_h",x:"0",y:"0",z:"0",operation:"union"}},{id:"f3",name:"中心轴通孔",type:"cylinder",suppressed:!1,props:{radius:"d_in / 2",height:"hub_h + 10",x:"0",y:"0",z:"-5",operation:"cut"}},{id:"f4",name:"圆周螺栓孔阵列",type:"hole_pattern",suppressed:!1,props:{patternType:"radial",diameter:"hole_d",count:"hole_n",pcd:"pcd"}},{id:"f5",name:"顶面边倒斜角",type:"chamfer",suppressed:!1,props:{selector:"top",distance:"chamfer_d"}}],pipeCode:`cyl(d_out / 2, flange_t)
  | add_cyl(hub_d / 2, hub_h, 0, 0, 0)
  | cut_cyl(d_in / 2, hub_h + 10, 0, 0, -5)
  | hole_circle(hole_d, hole_n, pcd)
  | chamfer("top", chamfer_d)`,ecipCode:`// 工业 8 孔法兰盘 (ECIP 显式上下文范式)
const disk = make_cylinder_rsolid(d_out / 2, flange_t, { name: "flange_disk" });
const hub = make_cylinder_rsolid(hub_d / 2, hub_h, { name: "center_hub" });
let model = union_rsolidlist(disk, hub);

// 切除中心通孔
const bore = make_cylinder_rsolid(d_in / 2, hub_h + 10, { origin: [0, 0, -5] });
model = cut_rsolidlist(model, bore);

// 圆周螺栓孔阵列
const bolt_pts = circle_points(hole_n, pcd);
model = hole_rsolid(model, hole_d, bolt_pts);

// QL 语义选择顶部边缘并倒斜角
const top_edges = ql.edges().where(ql.tag("top"));
model = chamfer_rsolid(model, top_edges, chamfer_d);

assert_volume(model, 1000);
return model;`},{id:"devboard_enclosure",name:"开发板参数化外壳 (Dev Board Box)",category:"硬件外壳",tags:["外壳","enclosure","树莓派","盒子","壳体","抽壳","安装柱","散热孔","box"],description:"对应 SolidCraft 典型场景：输入主板长宽、外壳高度与壁厚，自动重算抽壳腔体、四角安装柱、螺丝孔与侧壁接口开孔。",mode:"ecip",params:[{key:"board_w",label:"主板长度 (X)",value:92,min:50,max:180,step:2,unit:"mm"},{key:"board_d",label:"主板宽度 (Y)",value:64,min:40,max:140,step:2,unit:"mm"},{key:"box_h",label:"外壳总高 (Z)",value:26,min:14,max:60,step:1,unit:"mm"},{key:"wall_t",label:"壳体壁厚",value:2.5,min:1.5,max:6,step:.5,unit:"mm"},{key:"corner_r",label:"外角圆角 R",value:6,min:2,max:14,step:.5,unit:"mm"},{key:"boss_h",label:"安装柱高度",value:7,min:3,max:16,step:.5,unit:"mm"},{key:"hole_sx",label:"安装孔距 X",value:68,min:30,max:150,step:2,unit:"mm"},{key:"hole_sy",label:"安装孔距 Y",value:44,min:20,max:110,step:2,unit:"mm"},{key:"port_w",label:"侧壁接口宽",value:18,min:8,max:40,step:1,unit:"mm"}],features:[],pipeCode:`rbox(board_w + wall_t * 2, board_d + wall_t * 2, box_h, corner_r)
  | shell("top", wall_t)
  | cut_box(port_w, wall_t * 4, 10, 0, -(board_d / 2 + wall_t), boss_h + 2)
  | hole_grid(3.2, 2, 2, hole_sx, hole_sy)`,ecipCode:`// 开发板参数化外壳 (SolidCraft 场景 + ECIP 显式工作平面)
const outer_w = board_w + wall_t * 2;
const outer_d = board_d + wall_t * 2;

// 1. 生成圆角外箱体并向内抽壳 (顶面开口)
const raw_body = make_rounded_box_rsolid(outer_w, outer_d, box_h, corner_r);
let enclosure = shell_rsolid(raw_body, "top", wall_t);

// 2. 在底板内表面 (z = wall_t) 建立四角 PCB 安装柱
const mount_pts = grid_points(2, 2, hole_sx, hole_sy);
const bosses = mount_pts.map(([x, y]) =>
  make_cylinder_rsolid(3.8, boss_h, { origin: [x, y, wall_t] })
);
enclosure = union_rsolidlist(enclosure, bosses);

// 3. 在安装柱中心钻 M3 螺丝孔 (盲孔/底通孔)
const screw_holes = mount_pts.map(([x, y]) =>
  make_cylinder_rsolid(1.6, wall_t + boss_h + 4, { origin: [x, y, -1] })
);
enclosure = cut_rsolidlist(enclosure, screw_holes);

// 4. 切出前侧板 USB/电源接口窗 + 侧面散热通风槽
const usb_cut = make_box_rsolid(port_w, wall_t * 4, 10, {
  origin: [-board_w * 0.18, -outer_d / 2, wall_t + boss_h],
});
const hdmi_cut = make_box_rsolid(14, wall_t * 4, 8, {
  origin: [board_w * 0.2, -outer_d / 2, wall_t + boss_h],
});
enclosure = cut_rsolidlist(enclosure, usb_cut, hdmi_cut);

// 5. 后侧壁一排散热槽 (线性阵列)
const vent_slot = make_box_rsolid(3.5, wall_t * 4, box_h * 0.42, {
  origin: [0, outer_d / 2, wall_t + 5],
});
const vents = linear_pattern_rsolidlist(vent_slot, 6, 9, 1, 0);
enclosure = cut_rsolidlist(enclosure, vents);

assert_bbox(enclosure, { x: outer_w, y: outer_d, z: box_h });
return enclosure;`},{id:"l_bracket_rib",name:"L 型加强筋安装支架 (L-Bracket)",category:"结构支架",tags:["支架","bracket","L型","加强筋","安装板","腰型孔","圆角"],description:"对应 sand3d 经典支架案例升级版：带直角底板、立板、三角形加强筋、圆角与双向安装孔，修改参数即刻联动重算。",mode:"ecip",params:[{key:"w",label:"支架总宽 (X)",value:80,min:40,max:160,step:2,unit:"mm"},{key:"d",label:"底板深 (Y)",value:52,min:30,max:120,step:2,unit:"mm"},{key:"h",label:"立板总高 (Z)",value:58,min:30,max:130,step:2,unit:"mm"},{key:"t",label:"板材厚度",value:7,min:3,max:16,step:.5,unit:"mm"},{key:"hole_d",label:"安装孔径",value:6.6,min:3,max:14,step:.2,unit:"mm"},{key:"pitch",label:"安装孔间距",value:48,min:20,max:120,step:2,unit:"mm"},{key:"rib_t",label:"加强筋厚度",value:6,min:3,max:14,step:.5,unit:"mm"},{key:"fillet_r",label:"边缘圆角",value:2,min:.5,max:5,step:.5,unit:"mm"}],features:[],pipeCode:`rbox(w, d, t, 4)
  | add_box(w, t, h, 0, -(d - t) / 2, 0)
  | hole(hole_d, -pitch / 2, 8)
  | hole(hole_d, pitch / 2, 8)`,ecipCode:`// L 型加强筋安装支架 (ECIP + 2D 草图拉伸)
// 1. 水平底板
const base_plate = make_rounded_box_rsolid(w, d, t, 5);

// 2. 垂直背板 (对齐到 Y 后缘)
const back_plate = make_box_rsolid(w, t, h, {
  origin: [0, -(d - t) / 2, 0],
});

// 3. 中央三角形加强筋 (在 YZ 平面草图拉伸并居中)
const rib_profile = [
  [-(d / 2 - t), t],
  [d / 2 - 8, t],
  [-(d / 2 - t), h - 8],
];
const rib = translate_shape(
  extrude_rsolid(rib_profile, rib_t, { plane: "YZ" }),
  -rib_t / 2, 0, 0
);

let bracket = union_rsolidlist(base_plate, back_plate, rib);

// 4. 底板 2 个安装孔 (沿 X 对称)
const base_holes = [[-pitch / 2, 8], [pitch / 2, 8]];
bracket = hole_rsolid(bracket, hole_d, base_holes);

// 5. 立板 2 个水平通孔 (旋转圆柱作为刀具)
const wall_hole_1 = rotate_shape(
  make_cylinder_rsolid(hole_d / 2, t + 10, { origin: [-pitch / 2, 0, h * 0.62] }),
  90, "X", [-pitch / 2, 0, h * 0.62]
);
const wall_hole_1_pos = translate_shape(wall_hole_1, 0, -(d / 2) + 2, 0);
const wall_hole_2_pos = translate_shape(wall_hole_1_pos, pitch, 0, 0);
bracket = cut_rsolidlist(bracket, wall_hole_1_pos, wall_hole_2_pos);

// 6. 顶面边缘倒圆角
bracket = fillet_rsolid(bracket, ql.edges().where(ql.tag("top")), fillet_r);

assert_bbox(bracket, { x: w, y: d, z: h });
return bracket;`},{id:"stepped_shaft",name:"精密阶梯传动轴 (Stepped Shaft)",category:"轴类回转件",tags:["轴","shaft","阶梯轴","旋转","revolve","键槽","传动"],description:"使用 revolve_rsolid 旋转成形的多级阶梯传动轴，集成平键槽切削与端部倒斜角，适合 SolidWorks 装配与工程图出图。",mode:"ecip",params:[{key:"d1",label:"输入轴径 D1",value:24,min:12,max:50,step:1,unit:"mm"},{key:"l1",label:"输入段长 L1",value:36,min:15,max:80,step:2,unit:"mm"},{key:"d2",label:"轴承肩径 D2",value:36,min:20,max:70,step:1,unit:"mm"},{key:"l2",label:"中段长度 L2",value:44,min:15,max:90,step:2,unit:"mm"},{key:"d3",label:"输出轴径 D3",value:28,min:14,max:55,step:1,unit:"mm"},{key:"l3",label:"输出段长 L3",value:32,min:15,max:80,step:2,unit:"mm"},{key:"key_w",label:"键槽宽度",value:8,min:4,max:14,step:1,unit:"mm"},{key:"key_depth",label:"键槽深度",value:4,min:2,max:8,step:.5,unit:"mm"}],features:[],pipeCode:'cyl(d2 / 2, l2) | chamfer("top", 1.5)',ecipCode:`// 精密阶梯传动轴 (Revolve 旋转成形 + 键槽切削)
const r1 = d1 / 2;
const r2 = d2 / 2;
const r3 = d3 / 2;
const total_l = l1 + l2 + l3;

// 在 XZ 平面定义半剖轮廓并绕 Z 轴 360° 旋转
const profile = [
  [0, 0],
  [r1 - 1.2, 0],
  [r1, 1.2],
  [r1, l1],
  [r2 - 1, l1],
  [r2, l1 + 1],
  [r2, l1 + l2 - 1],
  [r2 - 1, l1 + l2],
  [r3, l1 + l2],
  [r3, total_l - 1.2],
  [r3 - 1.2, total_l],
  [0, total_l],
];

let shaft = revolve_rsolid(profile, [0, 0, 1], { name: "stepped_shaft" });

// 切出输入轴段平键槽
const key_len = Math.max(12, l1 - 10);
const key_tool = make_box_rsolid(key_depth + 4, key_w, key_len, {
  origin: [r1 - key_depth + 2, 0, 5],
});
shaft = cut_rsolidlist(shaft, key_tool);

// 卧式放置 (沿 X 轴方向) 便于观察与 SolidWorks 装配
shaft = rotate_shape(shaft, 90, "Y", [0, 0, 0]);
shaft = translate_shape(shaft, -total_l / 2, 0, r2);

assert_volume(shaft, 5000);
return shaft;`},{id:"finned_heatsink",name:"多翅片铝合金散热器 (Finned Heatsink)",category:"热管理/型材",tags:["散热器","heatsink","散热片","阵列","pattern","铝型材"],description:"利用 linear_pattern_rsolidlist 参数化生成任意数量散热翅片，自动均布间距并带四角安装孔。",mode:"ecip",params:[{key:"width",label:"底座宽度 (X)",value:90,min:40,max:180,step:2,unit:"mm"},{key:"depth",label:"底座长度 (Y)",value:70,min:40,max:160,step:2,unit:"mm"},{key:"base_h",label:"基板厚度",value:7,min:3,max:16,step:.5,unit:"mm"},{key:"fin_h",label:"翅片高度",value:24,min:10,max:60,step:1,unit:"mm"},{key:"fin_t",label:"单翅厚度",value:2.2,min:1.2,max:5,step:.2,unit:"mm"},{key:"fin_n",label:"翅片数量",value:11,min:4,max:22,step:1,unit:"cnt"},{key:"hole_d",label:"安装孔径",value:4.5,min:2.5,max:10,step:.5,unit:"mm"}],features:[],pipeCode:"box(width, depth, base_h) | hole_grid(hole_d, 2, 2, width - 16, depth - 16)",ecipCode:`// 多翅片铝合金散热器 (线性阵列参数化)
const base = make_rounded_box_rsolid(width, depth, base_h, 3);

// 计算均匀分布的翅片间距
const usable_w = width - 18;
const pitch = fin_n > 1 ? usable_w / (fin_n - 1) : 0;
const single_fin = make_box_rsolid(fin_t, depth - 4, fin_h, {
  origin: [0, 0, base_h - 0.5],
});
const fins = linear_pattern_rsolidlist(single_fin, fin_n, pitch, 1, 0);

let heatsink = union_rsolidlist(base, fins);

// 四角沉孔位
const mount_pts = grid_points(2, 2, width - 10, depth - 14);
heatsink = hole_rsolid(heatsink, hole_d, mount_pts);

assert_bbox(heatsink, { x: width, y: depth, z: base_h + fin_h - 0.5 });
return heatsink;`},{id:"socket_cap_screw",name:"内六角圆柱头螺钉 (Socket Cap Screw)",category:"标准紧固件",tags:["螺钉","螺丝","screw","bolt","内六角","紧固件","六角"],description:"对应 CADDesigner Fig.1 标准紧固件示例：国标 DIN 912 内六角圆柱头螺钉，含六角沉孔、头部倒角、光杆与螺纹段台阶。",mode:"ecip",params:[{key:"d_nom",label:"公称直径 M",value:12,min:6,max:24,step:1,unit:"mm"},{key:"shank_l",label:"螺杆总长 L",value:45,min:16,max:100,step:2,unit:"mm"},{key:"head_d",label:"螺头外径 Dk",value:18,min:10,max:36,step:1,unit:"mm"},{key:"head_h",label:"螺头高度 K",value:12,min:6,max:24,step:1,unit:"mm"},{key:"hex_s",label:"内六角对边 S",value:10,min:4,max:20,step:1,unit:"mm"},{key:"hex_t",label:"内六角孔深",value:6.5,min:3,max:14,step:.5,unit:"mm"}],features:[],pipeCode:'cyl(d_nom / 2, shank_l) | add_cyl(head_d / 2, head_h, 0, 0, shank_l) | chamfer("top", 1.0)',ecipCode:`// DIN 912 内六角圆柱头螺钉
const shank = make_cylinder_rsolid(d_nom / 2, shank_l, { name: "shank" });
const head = make_cylinder_rsolid(head_d / 2, head_h, { origin: [0, 0, shank_l] });
let screw = union_rsolidlist(shank, head);

// 头部顶面倒斜角
screw = chamfer_rsolid(screw, ql.edges().where(ql.tag("top")), Math.min(1.5, head_h * 0.14));

// 切除内六角沉孔 (对边 hex_s -> 外接圆半径 hex_s / sqrt(3))
const hex_r = hex_s / Math.sqrt(3);
const hex_tool = make_polygon_prism_rsolid(hex_r, 6, hex_t + 2, {
  origin: [0, 0, shank_l + head_h - hex_t],
});
screw = cut_rsolidlist(screw, hex_tool);

// 螺杆底端倒角
screw = chamfer_rsolid(screw, ql.edges().where(ql.tag("bottom")), Math.min(1.2, d_nom * 0.12));

assert_volume(screw, 500);
return screw;`},{id:"loft_transition_duct",name:"天圆地方过渡管道 (Loft Transition Duct)",category:"管道/放样件",tags:["放样","loft","管道","天圆地方","风管","抽壳","接头"],description:"演示 loft_rsolid 多截面平滑放样 + 法兰安装底座 + 内腔贯通切除，常用于风机、进气道与工业管道转接。",mode:"ecip",params:[{key:"sq_w",label:"方形底座宽",value:74,min:40,max:140,step:2,unit:"mm"},{key:"sq_r",label:"方形圆角 R",value:8,min:2,max:20,step:1,unit:"mm"},{key:"out_d",label:"顶部圆管外径",value:44,min:20,max:90,step:2,unit:"mm"},{key:"total_h",label:"过渡总高度",value:62,min:30,max:140,step:2,unit:"mm"},{key:"wall_t",label:"管道壁厚",value:3.5,min:2,max:8,step:.5,unit:"mm"},{key:"flange_h",label:"底法兰厚度",value:8,min:4,max:16,step:1,unit:"mm"}],features:[],pipeCode:"rbox(sq_w + 18, sq_w + 18, flange_h, 6)",ecipCode:`// 天圆地方过渡接头 (Loft 多截面放样 + 内腔布尔切除)
// 1. 外部放样实体
const outer_loft = loft_rsolid([
  { type: "rect", width: sq_w, depth: sq_w, r: sq_r, z: 0 },
  { type: "circle", radius: out_d / 2, z: total_h - 12 },
  { type: "circle", radius: out_d / 2, z: total_h },
]);

// 2. 底部方形安装法兰
const base_flange = make_rounded_box_rsolid(sq_w + 22, sq_w + 22, flange_h, sq_r + 3);
let duct = union_rsolidlist(base_flange, outer_loft);

// 3. 内部空腔放样并切除 (精确等壁厚贯通流道)
const inner_loft = loft_rsolid([
  { type: "rect", width: sq_w - wall_t * 2, depth: sq_w - wall_t * 2, r: Math.max(1, sq_r - wall_t), z: -2 },
  { type: "circle", radius: out_d / 2 - wall_t, z: total_h - 12 },
  { type: "circle", radius: out_d / 2 - wall_t, z: total_h + 2 },
]);
duct = cut_rsolidlist(duct, inner_loft);

// 4. 底法兰四角螺栓孔
const bolt_pts = grid_points(2, 2, sq_w + 8, sq_w + 8);
duct = hole_rsolid(duct, 5.5, bolt_pts);

assert_volume(duct, 1000);
return duct;`},{id:"helical_spring",name:"参数化螺旋压缩弹簧 (Helical Spring)",category:"弹性/扫掠件",tags:["弹簧","spring","螺旋","sweep","helix"],description:"对应 CADDesigner Fig.1 螺旋弹簧案例：通过 helical_sweep_rsolid 参数化控制中径、线径、节距与有效圈数。",mode:"ecip",params:[{key:"coil_r",label:"弹簧中径半径",value:18,min:8,max:40,step:1,unit:"mm"},{key:"wire_r",label:"钢丝半径",value:2.2,min:1,max:4.5,step:.2,unit:"mm"},{key:"pitch",label:"螺旋节距",value:10,min:5,max:22,step:.5,unit:"mm"},{key:"turns",label:"有效圈数",value:4,min:2,max:8,step:.5,unit:"cnt"}],features:[],pipeCode:"tube(coil_r + wire_r, coil_r - wire_r, pitch * turns)",ecipCode:`// 参数化螺旋压缩弹簧 (Helical Sweep)
const spring = helical_sweep_rsolid(coil_r, wire_r, pitch, turns, {
  name: "compression_spring",
});

assert_volume(spring, 100);
return spring;`}];function Ch(){try{const s=localStorage.getItem(Ah);if(!s)return[];const e=JSON.parse(s);return Array.isArray(e)?e:[]}catch{return[]}}function sv(s){const e=Ch(),t={...s,id:s.id||`user_${Date.now()}`,isUserCase:!0,savedAt:new Date().toISOString()},r=[t,...e.filter(a=>a.id!==t.id)];return localStorage.setItem(Ah,JSON.stringify(r)),r}function av(s){const t=Ch().filter(r=>r.id!==s);return localStorage.setItem(Ah,JSON.stringify(t)),t}function Ja(){return[...Ch(),...sa]}function ov(s,e=2){const t=String(s).toLowerCase(),a=Ja().map(l=>{let u=0;const d=`${l.name} ${l.category} ${l.description} ${(l.tags||[]).join(" ")}`.toLowerCase();for(const p of l.tags||[])t.includes(p.toLowerCase())&&(u+=4);const f=t.split(/[\s,，。、；;+-]+/).filter(p=>p.length>=2);for(const p of f)d.includes(p)&&(u+=2);return{item:l,score:u}});return a.sort((l,u)=>u.score-l.score),a.filter(l=>l.score>0).slice(0,e).map(l=>l.item)}const r_="paramcad_worktable_projects_v2",lv={flange_8hole:"⚙️",devboard_enclosure:"📦",l_bracket_rib:"📐",stepped_shaft:"🔩",finned_heatsink:"🌡️",socket_cap_screw:"🔧",loft_transition_duct:"🌀",helical_spring:"➰"},cv=[{id:"three_pane",label:"三栏工作台",desc:"左参数树 + 中 3D 视口 + 右 AI/代码"},{id:"quad_grid",label:"四窗格总览",desc:"2×2 同步查看 3D / 参数 / 代码 / 工程蓝图"},{id:"split_focus",label:"双屏设计",desc:"宽屏 3D 视口 + 可切换右侧工具窗"},{id:"zen_3d",label:"沉浸 3D",desc:"全屏 B-Rep 3D 渲染与剖切检查"}];function uv(){return sa.map((s,e)=>({id:`proj_${s.id}`,name:s.name.split(" ")[0],fullName:s.name,emoji:lv[s.id]||"🧊",category:s.category,description:s.description,mode:s.mode||"ecip",layout:e===0?"three_pane":e===1?"quad_grid":"three_pane",status:e===0||e===1?"ready":"idle",statusNote:e===0?"已生成精确 B-Rep 实体，可随时导出 SolidWorks STEP 与 VBA 宏":e===1?"开发板外壳参数就绪：修改主板长宽与壁厚可自动重算抽壳与安装柱":s.description,params:JSON.parse(JSON.stringify(s.params||[])),features:JSON.parse(JSON.stringify(s.features||[])),ecipCode:s.ecipCode||"",pipeCode:s.pipeCode||"",metrics:null,updatedAt:Date.now()-e*6e4,lastBuildMs:null}))}function dv(){try{const s=localStorage.getItem(r_);if(s){const e=JSON.parse(s);if(Array.isArray(e)&&e.length>0)return e}}catch{}return uv()}function hv(s){try{localStorage.setItem(r_,JSON.stringify(s))}catch{}}function Em({name:s,emoji:e="🧊",templateId:t="blank",layout:r="three_pane"}){const a=sa.find(l=>l.id===t);return a?{id:`proj_${Date.now()}`,name:s.trim()||a.name.split(" ")[0],fullName:s.trim()||a.name,emoji:e,category:a.category,description:a.description,mode:a.mode||"ecip",layout:r,status:"attention",statusNote:"新项目已就绪，点击进入多窗口工作台调整参数或向 AI 助手描述需求",params:JSON.parse(JSON.stringify(a.params||[])),features:JSON.parse(JSON.stringify(a.features||[])),ecipCode:a.ecipCode||"",pipeCode:a.pipeCode||"",metrics:null,updatedAt:Date.now(),lastBuildMs:null}:{id:`proj_${Date.now()}`,name:s.trim()||"新建参数零件",fullName:s.trim()||"新建参数化零件",emoji:e,category:"自定义零件",description:"从空白参数化模板开始，支持滑块调参、特征时间线、ECIP 代码与 AI 智能体生成。",mode:"timeline",layout:r,status:"attention",statusNote:"空白项目已创建，待添加特征或通过 AI 智能体一句话生成",params:[{key:"width",label:"长度 X",value:80,min:20,max:200,step:2,unit:"mm"},{key:"depth",label:"宽度 Y",value:50,min:20,max:200,step:2,unit:"mm"},{key:"height",label:"高度 Z",value:16,min:4,max:100,step:1,unit:"mm"},{key:"fillet_r",label:"顶边圆角",value:2,min:.5,max:6,step:.5,unit:"mm"}],features:[{id:"f_init_1",name:"基础底座",type:"box",suppressed:!1,props:{width:"width",depth:"depth",height:"height",cornerRadius:"4",x:"0",y:"0",z:"0",operation:"union"}},{id:"f_init_2",name:"顶面圆角",type:"fillet",suppressed:!1,props:{selector:"top",radius:"fillet_r"}}],ecipCode:`const base = make_rounded_box_rsolid(width, depth, height, 4);
const model = fillet_rsolid(base, ql.edges().where(ql.tag("top")), fillet_r);
return model;`,pipeCode:'rbox(width, depth, height, 4) | fillet("top", fillet_r)',metrics:null,updatedAt:Date.now(),lastBuildMs:null}}function fv({projects:s,activeView:e,onSelectView:t,collapsed:r,onToggleCollapse:a,onOpenNewProject:l,onDeleteProject:u,onOpenCaseKB:d,onOpenExport:f,theme:p,onToggleTheme:g,dshConnected:x}){const[y,S]=Te.useState(""),T=s.filter(_=>{if(!y.trim())return!0;const I=y.toLowerCase();return`${_.name} ${_.category} ${_.description}`.toLowerCase().includes(I)}),w=s.filter(_=>_.status==="working").length,M=s.filter(_=>_.status==="ready").length;return h.jsxs("aside",{className:`wt-sidebar ${r?"collapsed":""}`,children:[h.jsxs("div",{className:"wt-sidebar-header",children:[!r&&h.jsxs("div",{className:"wt-brand",children:[h.jsx("div",{className:"wt-brand-mark",children:h.jsx(Ox,{size:17})}),h.jsxs("div",{className:"wt-brand-text",children:[h.jsx("span",{className:"wt-brand-name",children:"ParamCAD"}),h.jsx("span",{className:"wt-brand-tag",children:"WORKTABLE · B-REP"})]})]}),h.jsx("button",{className:"btn btn-icon btn-ghost",onClick:a,title:r?"展开侧边栏":"收起为 56px 图标轨",style:r?{margin:"0 auto"}:void 0,children:r?h.jsx(qx,{size:16}):h.jsx($x,{size:16})})]}),h.jsx("div",{className:"wt-new-btn-wrap",children:h.jsxs("button",{className:"wt-new-btn",onClick:l,title:"新建参数化 CAD 零件项目",children:[h.jsx(oo,{size:15}),!r&&h.jsx("span",{children:"新建零件项目"})]})}),!r&&h.jsx("div",{className:"wt-drawer-search",children:h.jsxs("div",{style:{position:"relative"},children:[h.jsx(n_,{size:12,style:{position:"absolute",left:9,top:8,color:"var(--text-2)"}}),h.jsx("input",{className:"input",style:{paddingLeft:27,fontSize:11.5,height:28},placeholder:"筛选工作台项目...",value:y,onChange:_=>S(_.target.value)})]})}),!r&&h.jsxs("div",{className:"wt-drawer-section",children:[h.jsxs("span",{children:["工作台 (",s.length,")"]}),h.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:10},children:w>0?`${w} 运行`:`${M} 就绪`})]}),h.jsxs("div",{className:"wt-project-list",children:[h.jsxs("div",{className:`wt-project-row ${e==="control_room"?"active":""}`,onClick:()=>t("control_room"),title:"控制室 — 实时总览所有 CAD 零件项目",children:[h.jsx("span",{className:"wt-proj-emoji",children:"🖥️"}),!r&&h.jsxs("div",{className:"wt-proj-meta",children:[h.jsx("span",{className:"wt-proj-title",children:"控制室"}),h.jsx("span",{className:"wt-proj-sub",children:"全局项目监控 · 蓝图网格"})]}),h.jsx("span",{className:`status-dot ${w>0?"working":"ready"}`})]}),h.jsx("div",{style:{height:1,background:"var(--border)",margin:"5px 4px"}}),T.map(_=>{const I=e===_.id;return h.jsxs("div",{className:`wt-project-row ${I?"active":""}`,onClick:()=>t(_.id),title:`${_.name} (${_.category})`,children:[h.jsx("span",{className:"wt-proj-emoji",children:_.emoji}),!r&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"wt-proj-meta",children:[h.jsx("span",{className:"wt-proj-title",children:_.name}),h.jsx("span",{className:"wt-proj-sub",children:_.metrics?`${_.metrics.bbox.x}×${_.metrics.bbox.y}×${_.metrics.bbox.z} mm`:_.category})]}),s.length>1&&h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2,opacity:.55},onClick:P=>{P.stopPropagation(),u(_.id)},title:"移除此项目",children:h.jsx(co,{size:11})})]}),h.jsx("span",{className:`status-dot ${_.status||"idle"}`})]},_.id)})]}),h.jsxs("div",{className:"wt-sidebar-footer",children:[!r&&x&&h.jsxs("div",{style:{padding:"5px 8px",borderRadius:7,background:"var(--purple-dim)",border:"1px solid rgba(167,139,250,0.35)",fontSize:11,color:"#ddd6fe",display:"flex",alignItems:"center",gap:6},children:[h.jsx("span",{className:"status-dot ready",style:{background:"#a78bfa"}}),h.jsx("span",{children:"DeepSeek Harness 已联动"})]}),h.jsxs("div",{style:{display:"flex",gap:4,flexDirection:r?"column":"row",alignItems:"center"},children:[h.jsxs("button",{className:"btn btn-xs btn-ghost",style:{flex:r?void 0:1,width:r?36:void 0},onClick:d,title:"案例知识库",children:[h.jsx(Gg,{size:13}),!r&&h.jsx("span",{children:"案例库"})]}),h.jsx("button",{className:"btn btn-xs btn-ghost",style:{width:r?36:void 0},onClick:g,title:p==="dark"?"切换浅色工程主题":"切换深色蓝图主题",children:p==="dark"?h.jsx(tv,{size:13}):h.jsx(Xx,{size:13})}),e!=="control_room"&&h.jsx("button",{className:"btn btn-xs btn-sw",style:{width:r?36:void 0},onClick:f,title:"导出到 SolidWorks",children:h.jsx(Js,{size:13})})]})]})]})}const pv={working:"工作中",ready:"已完成",attention:"待你决定",idle:"空闲"};function mv(s){if(!s)return"--";const e=Math.max(1,Math.floor((Date.now()-s)/1e3));if(e<60)return`0:${String(e).padStart(2,"0")}`;const t=Math.floor(e/60);return t<60?`${t} 分钟前`:`${Math.floor(t/60)} 小时前`}function gv({projects:s,onOpenProject:e,onQuickExportProject:t,onOpenNewProject:r}){const[a,l]=Te.useState(3),u=s.filter(p=>p.status==="ready").length,d=s.filter(p=>p.status==="working").length,f=s.filter(p=>p.status==="attention").length;return h.jsxs("div",{className:"control-room blueprint-canvas",children:[h.jsxs("div",{className:"cr-header",children:[h.jsxs("div",{children:[h.jsx("div",{className:"cr-title",children:h.jsx("span",{children:"🖥️ 控制室 · 参数化建模项目总览"})}),h.jsx("div",{className:"cr-subtitle",children:"点击任意工程卡片进入多窗口参数化建模工作台；所有项目均由 OpenCASCADE 真 B-Rep 内核驱动，支持一键导出 SolidWorks STEP / VBA 宏。"})]}),h.jsxs("div",{className:"cr-stats-strip",children:[h.jsxs("div",{className:"cr-stat-pill",children:[h.jsx("span",{className:"status-dot working"})," 工作中 ",d]}),h.jsxs("div",{className:"cr-stat-pill",children:[h.jsx("span",{className:"status-dot ready"})," 已完成 ",u]}),h.jsxs("div",{className:"cr-stat-pill",children:[h.jsx("span",{className:"status-dot attention"})," 待决定 ",f]}),h.jsxs("div",{className:"layout-pills",title:"切换控制室网格列数",children:[h.jsxs("button",{className:`layout-pill ${a===2?"active":""}`,onClick:()=>l(2),children:[h.jsx($g,{size:12})," 2列"]}),h.jsxs("button",{className:`layout-pill ${a===3?"active":""}`,onClick:()=>l(3),children:[h.jsx(qg,{size:12})," 3列"]}),h.jsxs("button",{className:`layout-pill ${a===4?"active":""}`,onClick:()=>l(4),children:[h.jsx(Jg,{size:12})," 4列"]})]})]})]}),h.jsxs("div",{className:`cr-grid cols-${a}`,children:[s.map(p=>{const g=p.status||"idle";return h.jsxs("div",{className:`cr-card status-${g}`,onClick:()=>e(p.id),children:[h.jsxs("div",{className:"cr-card-top",children:[h.jsxs("div",{className:"cr-card-name",children:[h.jsx("span",{style:{fontSize:18},children:p.emoji}),h.jsx("span",{children:p.name})]}),h.jsx("span",{className:"tag-chip",children:p.category})]}),h.jsxs("div",{className:"cr-status-row",children:[h.jsx("span",{className:`cr-status-label ${g}`,children:pv[g]||"空闲"}),h.jsx("span",{className:"cr-timer",children:p.lastBuildMs?`${p.lastBuildMs} ms`:mv(p.updatedAt)})]}),h.jsx("div",{className:"cr-card-desc",children:p.statusNote||p.description}),p.metrics&&h.jsxs("div",{className:"cr-metrics-bar",children:[h.jsxs("span",{children:[p.metrics.bbox.x,"×",p.metrics.bbox.y,"×",p.metrics.bbox.z," mm"]}),h.jsxs("span",{children:[p.metrics.volumeCm3," cm³ · ",p.metrics.faceCount," 面"]})]}),h.jsxs("div",{className:"cr-card-foot",children:[h.jsxs("div",{style:{display:"flex",gap:5},children:[h.jsxs("span",{className:"tag-chip",style:{color:"var(--accent)"},children:[p.params?.length||0," 参数"]}),h.jsx("span",{className:"tag-chip",children:(p.mode||"ecip").toUpperCase()})]}),h.jsxs("div",{style:{display:"flex",gap:5},children:[h.jsxs("button",{className:"btn btn-xs",onClick:x=>{x.stopPropagation(),t(p.id)},title:"打开并导出到 SolidWorks",children:[h.jsx(Js,{size:11})," SW"]}),h.jsxs("button",{className:"btn btn-xs btn-primary",onClick:x=>{x.stopPropagation(),e(p.id)},children:["工作台 ",h.jsx(Dx,{size:11})]})]})]})]},p.id)}),h.jsxs("div",{className:"cr-add-card",onClick:r,children:[h.jsx("div",{style:{width:42,height:42,borderRadius:"50%",border:"1.5px dashed currentColor",display:"flex",alignItems:"center",justifyContent:"center"},children:h.jsx(oo,{size:22})}),h.jsx("span",{style:{fontWeight:700,fontSize:13.5},children:"添加零件项目"}),h.jsx("span",{style:{fontSize:11.5,opacity:.75},children:"选择模板 / 布局预设 / AI 一句话生成"})]})]})]})}function xi({id:s,title:e,dotColor:t="#38bdf8",maximizedId:r,onToggleMax:a,extra:l,children:u}){const d=r===s;return h.jsxs("div",{className:"dock-window",children:[h.jsxs("div",{className:"dock-win-header",children:[h.jsxs("div",{className:"dock-win-title",children:[h.jsx("span",{className:"dock-win-dot",style:{background:t}}),h.jsx("span",{children:e})]}),h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[l,h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:3},onClick:()=>a(d?null:s),title:d?"还原分栏":"最大化此窗口",children:d?h.jsx(Gx,{size:12}):h.jsx(e_,{size:12})})]})]}),h.jsx("div",{className:"dock-win-body",children:u})]})}function Ml({docName:s,buildResult:e}){const[t,r]=Te.useState(""),[a,l]=Te.useState(!1),u=async()=>{if(e){l(!0);try{const d=await ls.exportBlueprintSVG(s||"ParamCAD_Part");r(d)}catch{}finally{l(!1)}}};return Te.useEffect(()=>{e&&!t&&u()},[e]),h.jsxs("div",{style:{display:"flex",flexDirection:"column",height:"100%",background:"#070a12"},children:[h.jsxs("div",{className:"code-toolbar",children:[h.jsx("span",{style:{fontSize:11.5,color:"var(--text-1)",fontWeight:600},children:"OpenCASCADE HLR 四视图精确工程蓝图"}),h.jsxs("button",{className:"btn btn-xs btn-primary",onClick:u,disabled:a||!e,children:[a?h.jsx(Nr,{size:11,className:"spin"}):h.jsx(Kx,{size:11})," 更新蓝图"]})]}),h.jsx("div",{style:{flex:1,overflow:"auto",display:"flex",alignItems:"center",justifyContent:"center",padding:8},children:t?h.jsx("div",{style:{width:"100%",maxWidth:920},dangerouslySetInnerHTML:{__html:t}}):h.jsx("span",{style:{color:"var(--text-2)",fontSize:12},children:"点击「更新蓝图」生成前/右/俯/等轴四视图矢量工程图"})})]})}function _v({layout:s="three_pane",docName:e,buildResult:t,hasError:r,viewportNode:a,parameterNode:l,agentNode:u,codeNode:d}){const f=Te.useRef(null),[p,g]=Te.useState(null),[x,y]=Te.useState("agent"),[S,T]=Te.useState("params"),[w,M]=Te.useState("agent"),[_,I]=Te.useState(()=>Number(localStorage.getItem("wt_leftW"))||290),[P,C]=Te.useState(()=>Number(localStorage.getItem("wt_rightW"))||390),[j,L]=Te.useState(()=>Number(localStorage.getItem("wt_qx"))||54),[k,O]=Te.useState(()=>Number(localStorage.getItem("wt_qy"))||56),E=A=>F=>{F.preventDefault();const D=F.clientX,X=F.clientY,Q=f.current?.getBoundingClientRect(),Y=_,H=P,ue=j,V=k,ae=B=>{if(A==="left"){const ee=Math.max(220,Math.min(460,Y+(B.clientX-D)));I(ee),localStorage.setItem("wt_leftW",String(Math.round(ee)))}else if(A==="right"){const ee=Math.max(280,Math.min(580,H-(B.clientX-D)));C(ee),localStorage.setItem("wt_rightW",String(Math.round(ee)))}else if(A==="qx"&&Q){const ee=Math.max(28,Math.min(74,ue+(B.clientX-D)/Q.width*100));L(ee),localStorage.setItem("wt_qx",String(Math.round(ee)))}else if(A==="qy"&&Q){const ee=Math.max(28,Math.min(74,V+(B.clientY-X)/Q.height*100));O(ee),localStorage.setItem("wt_qy",String(Math.round(ee)))}},re=()=>{window.removeEventListener("pointermove",ae),window.removeEventListener("pointerup",re)};window.addEventListener("pointermove",ae),window.addEventListener("pointerup",re)};if(p){const A={viewport:{title:"3D B-Rep 工程视口 (OpenCASCADE)",color:"#38bdf8",node:a},params:{title:"参数变量 & 特征时间线",color:"#22c55e",node:l},agent:{title:"CADDesigner AI 智能体",color:"#a78bfa",node:u},code:{title:"ECIP / Sculta-Pipe / SolidWorks VBA",color:"#f59e0b",node:d},blueprint:{title:"4 视图工程蓝图 (HLR SVG)",color:"#38bdf8",node:h.jsx(Ml,{docName:e,buildResult:t})}},F=A[p]||A.viewport;return h.jsx("div",{className:"dock-workspace blueprint-canvas",ref:f,children:h.jsx(xi,{id:p,title:F.title,dotColor:F.color,maximizedId:p,onToggleMax:g,children:F.node})})}return s==="zen_3d"?h.jsx("div",{className:"dock-workspace blueprint-canvas",ref:f,children:h.jsx(xi,{id:"viewport",title:"3D B-Rep 沉浸视口",dotColor:"#38bdf8",maximizedId:p,onToggleMax:g,children:a})}):s==="split_focus"?h.jsxs("div",{className:"dock-workspace blueprint-canvas",ref:f,children:[h.jsx("div",{className:"dock-col",style:{flex:1},children:h.jsx(xi,{id:"viewport",title:"3D B-Rep 工程视口",dotColor:"#38bdf8",maximizedId:p,onToggleMax:g,children:a})}),h.jsx("div",{className:"splitter-v",onPointerDown:E("right"),title:"拖动调整窗口宽度"}),h.jsx("div",{className:"dock-col",style:{width:P,flexShrink:0},children:h.jsxs(xi,{id:S,title:"统一工程面板",dotColor:"#a78bfa",maximizedId:p,onToggleMax:g,children:[h.jsxs("div",{className:"panel-tabs",children:[h.jsxs("button",{className:`panel-tab ${S==="params"?"active":""}`,onClick:()=>T("params"),children:[h.jsx(i_,{size:12})," 参数/树"]}),h.jsxs("button",{className:`panel-tab ${S==="agent"?"active":""}`,onClick:()=>T("agent"),children:[h.jsx(lo,{size:12})," AI 智能体"]}),h.jsxs("button",{className:`panel-tab ${S==="code"?"active":""}`,onClick:()=>T("code"),children:[h.jsx(kd,{size:12})," 代码",r?" ●":""]}),h.jsxs("button",{className:`panel-tab ${S==="blueprint"?"active":""}`,onClick:()=>T("blueprint"),children:[h.jsx(Fd,{size:12})," 蓝图"]})]}),h.jsx("div",{style:{flex:1,minHeight:0,display:S==="params"?"flex":"none",flexDirection:"column"},children:l}),h.jsx("div",{style:{flex:1,minHeight:0,display:S==="agent"?"flex":"none",flexDirection:"column"},children:u}),h.jsx("div",{style:{flex:1,minHeight:0,display:S==="code"?"flex":"none",flexDirection:"column"},children:d}),S==="blueprint"&&h.jsx("div",{style:{flex:1,minHeight:0,display:"flex",flexDirection:"column"},children:h.jsx(Ml,{docName:e,buildResult:t})})]})})]}):s==="quad_grid"?h.jsxs("div",{className:"dock-workspace blueprint-canvas",style:{flexDirection:"column"},ref:f,children:[h.jsxs("div",{className:"dock-row",style:{height:`${k}%`},children:[h.jsx("div",{className:"dock-col",style:{width:`${j}%`},children:h.jsx(xi,{id:"viewport",title:"窗口 1 · 3D B-Rep 实体视口",dotColor:"#38bdf8",maximizedId:p,onToggleMax:g,children:a})}),h.jsx("div",{className:"splitter-v",onPointerDown:E("qx")}),h.jsx("div",{className:"dock-col",style:{flex:1},children:h.jsxs(xi,{id:w,title:"窗口 2 · AI 智能体 / 四视图蓝图",dotColor:"#a78bfa",maximizedId:p,onToggleMax:g,extra:h.jsxs("div",{className:"layout-pills",children:[h.jsx("button",{className:`layout-pill ${w==="agent"?"active":""}`,onClick:()=>M("agent"),children:"AI"}),h.jsx("button",{className:`layout-pill ${w==="blueprint"?"active":""}`,onClick:()=>M("blueprint"),children:"4视图蓝图"})]}),children:[h.jsx("div",{style:{flex:1,minHeight:0,display:w==="agent"?"flex":"none",flexDirection:"column"},children:u}),w==="blueprint"&&h.jsx("div",{style:{flex:1,minHeight:0,display:"flex",flexDirection:"column"},children:h.jsx(Ml,{docName:e,buildResult:t})})]})})]}),h.jsx("div",{className:"splitter-h",onPointerDown:E("qy")}),h.jsxs("div",{className:"dock-row",style:{flex:1},children:[h.jsx("div",{className:"dock-col",style:{width:`${j}%`},children:h.jsx(xi,{id:"params",title:"窗口 3 · 全局参数 & 特征时间线",dotColor:"#22c55e",maximizedId:p,onToggleMax:g,children:l})}),h.jsx("div",{className:"splitter-v",onPointerDown:E("qx")}),h.jsx("div",{className:"dock-col",style:{flex:1},children:h.jsx(xi,{id:"code",title:"窗口 4 · ECIP / Sculta-Pipe / SolidWorks VBA",dotColor:r?"#f43f5e":"#f59e0b",maximizedId:p,onToggleMax:g,children:d})})]})]}):h.jsxs("div",{className:"dock-workspace blueprint-canvas",ref:f,children:[h.jsx("div",{className:"dock-col",style:{width:_,flexShrink:0},children:h.jsx(xi,{id:"params",title:"参数变量 & 特征树",dotColor:"#22c55e",maximizedId:p,onToggleMax:g,children:l})}),h.jsx("div",{className:"splitter-v",onPointerDown:E("left"),title:"拖动调整左侧面板宽度"}),h.jsx("div",{className:"dock-col",style:{flex:1},children:h.jsx(xi,{id:"viewport",title:"3D B-Rep 实体视口 (OpenCASCADE)",dotColor:"#38bdf8",maximizedId:p,onToggleMax:g,children:a})}),h.jsx("div",{className:"splitter-v",onPointerDown:E("right"),title:"拖动调整右侧面板宽度"}),h.jsx("div",{className:"dock-col",style:{width:P,flexShrink:0},children:h.jsxs(xi,{id:x,title:x==="agent"?"CADDesigner AI 智能体":x==="code"?"ECIP / Pipe / SolidWorks VBA":"4 视图工程蓝图",dotColor:x==="agent"?"#a78bfa":r?"#f43f5e":"#f59e0b",maximizedId:p,onToggleMax:g,children:[h.jsxs("div",{className:"panel-tabs",children:[h.jsxs("button",{className:`panel-tab ${x==="agent"?"active":""}`,onClick:()=>y("agent"),children:[h.jsx(lo,{size:12})," AI 智能体"]}),h.jsxs("button",{className:`panel-tab ${x==="code"?"active":""}`,onClick:()=>y("code"),children:[h.jsx(kd,{size:12})," ECIP / Pipe / VBA",r&&h.jsx("span",{style:{width:6,height:6,borderRadius:"50%",background:"var(--danger)",marginLeft:3}})]}),h.jsxs("button",{className:`panel-tab ${x==="blueprint"?"active":""}`,onClick:()=>y("blueprint"),children:[h.jsx(Fd,{size:12})," 工程图"]})]}),h.jsx("div",{style:{flex:1,minHeight:0,display:x==="agent"?"flex":"none",flexDirection:"column"},children:u}),h.jsx("div",{style:{flex:1,minHeight:0,display:x==="code"?"flex":"none",flexDirection:"column"},children:d}),x==="blueprint"&&h.jsx("div",{style:{flex:1,minHeight:0,display:"flex",flexDirection:"column"},children:h.jsx(Ml,{docName:e,buildResult:t})})]})})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cc="170",ea={ROTATE:0,DOLLY:1,PAN:2},Zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xv=0,wm=1,vv=2,s_=1,yv=2,Yi=3,Ur=0,zn=1,ai=2,Dr=0,ta=1,Tm=2,bm=3,Am=4,Sv=5,as=100,Mv=101,Ev=102,wv=103,Tv=104,bv=200,Av=201,Cv=202,Rv=203,Od=204,zd=205,Nv=206,Pv=207,Lv=208,Dv=209,Iv=210,Uv=211,kv=212,Fv=213,Ov=214,Bd=0,jd=1,Vd=2,aa=3,Hd=4,Gd=5,Wd=6,Xd=7,a_=0,zv=1,Bv=2,Ir=0,jv=1,Vv=2,Hv=3,o_=4,Gv=5,Wv=6,Xv=7,l_=300,oa=301,la=302,$d=303,qd=304,uc=306,ec=1e3,Pr=1001,tc=1002,ci=1003,c_=1004,eo=1005,Ei=1006,Xl=1007,Lr=1008,tr=1009,u_=1010,d_=1011,uo=1012,Rh=1013,cs=1014,Qi=1015,fo=1016,Nh=1017,Ph=1018,ca=1020,h_=35902,f_=1021,p_=1022,oi=1023,m_=1024,g_=1025,na=1026,ua=1027,__=1028,Lh=1029,x_=1030,Dh=1031,Ih=1033,$l=33776,ql=33777,Yl=33778,Kl=33779,Yd=35840,Kd=35841,Zd=35842,Qd=35843,Jd=36196,eh=37492,th=37496,nh=37808,ih=37809,rh=37810,sh=37811,ah=37812,oh=37813,lh=37814,ch=37815,uh=37816,dh=37817,hh=37818,fh=37819,ph=37820,mh=37821,Zl=36492,gh=36494,_h=36495,v_=36283,xh=36284,vh=36285,yh=36286,$v=2300,qv=2301,Yv=3200,Kv=3201,y_=0,Zv=1,Zi="",$n="srgb",ha="srgb-linear",dc="linear",Ut="srgb",ks=7680,Cm=519,Qv=512,Jv=513,ey=514,S_=515,ty=516,ny=517,iy=518,ry=519,Rm=35044,Nm="300 es",Ji=2e3,nc=2001;class ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pm=1234567;const so=Math.PI/180,ho=180/Math.PI;function fa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[r&255]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]).toLowerCase()}function Sn(s,e,t){return Math.max(e,Math.min(t,s))}function Uh(s,e){return(s%e+e)%e}function sy(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function ay(s,e,t){return s!==e?(t-s)/(e-s):0}function ao(s,e,t){return(1-t)*s+t*e}function oy(s,e,t,r){return ao(s,e,1-Math.exp(-t*r))}function ly(s,e=1){return e-Math.abs(Uh(s,e*2)-e)}function cy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function uy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function dy(s,e){return s+Math.floor(Math.random()*(e-s+1))}function hy(s,e){return s+Math.random()*(e-s)}function fy(s){return s*(.5-Math.random())}function py(s){s!==void 0&&(Pm=s);let e=Pm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function my(s){return s*so}function gy(s){return s*ho}function _y(s){return(s&s-1)===0&&s!==0}function xy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function vy(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function yy(s,e,t,r,a){const l=Math.cos,u=Math.sin,d=l(t/2),f=u(t/2),p=l((e+r)/2),g=u((e+r)/2),x=l((e-r)/2),y=u((e-r)/2),S=l((r-e)/2),T=u((r-e)/2);switch(a){case"XYX":s.set(d*g,f*x,f*y,d*p);break;case"YZY":s.set(f*y,d*g,f*x,d*p);break;case"ZXZ":s.set(f*x,f*y,d*g,d*p);break;case"XZX":s.set(d*g,f*T,f*S,d*p);break;case"YXY":s.set(f*S,d*g,f*T,d*p);break;case"ZYZ":s.set(f*T,f*S,d*g,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Ks(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function An(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ic={DEG2RAD:so,RAD2DEG:ho,generateUUID:fa,clamp:Sn,euclideanModulo:Uh,mapLinear:sy,inverseLerp:ay,lerp:ao,damp:oy,pingpong:ly,smoothstep:cy,smootherstep:uy,randInt:dy,randFloat:hy,randFloatSpread:fy,seededRandom:py,degToRad:my,radToDeg:gy,isPowerOfTwo:_y,ceilPowerOfTwo:xy,floorPowerOfTwo:vy,setQuaternionFromProperEuler:yy,normalize:An,denormalize:Ks};class ft{constructor(e=0,t=0){ft.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Sn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pt{constructor(e,t,r,a,l,u,d,f,p){pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,f,p)}set(e,t,r,a,l,u,d,f,p){const g=this.elements;return g[0]=e,g[1]=a,g[2]=d,g[3]=t,g[4]=l,g[5]=f,g[6]=r,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[3],f=r[6],p=r[1],g=r[4],x=r[7],y=r[2],S=r[5],T=r[8],w=a[0],M=a[3],_=a[6],I=a[1],P=a[4],C=a[7],j=a[2],L=a[5],k=a[8];return l[0]=u*w+d*I+f*j,l[3]=u*M+d*P+f*L,l[6]=u*_+d*C+f*k,l[1]=p*w+g*I+x*j,l[4]=p*M+g*P+x*L,l[7]=p*_+g*C+x*k,l[2]=y*w+S*I+T*j,l[5]=y*M+S*P+T*L,l[8]=y*_+S*C+T*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],g=e[8];return t*u*g-t*d*p-r*l*g+r*d*f+a*l*p-a*u*f}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],g=e[8],x=g*u-d*p,y=d*f-g*l,S=p*l-u*f,T=t*x+r*y+a*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/T;return e[0]=x*w,e[1]=(a*p-g*r)*w,e[2]=(d*r-a*u)*w,e[3]=y*w,e[4]=(g*t-a*f)*w,e[5]=(a*l-d*t)*w,e[6]=S*w,e[7]=(r*f-p*t)*w,e[8]=(u*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,u,d){const f=Math.cos(l),p=Math.sin(l);return this.set(r*f,r*p,-r*(f*u+p*d)+u+e,-a*p,a*f,-a*(-p*u+f*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(ed.makeScale(e,t)),this}rotate(e){return this.premultiply(ed.makeRotation(-e)),this}translate(e,t){return this.premultiply(ed.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ed=new pt;function M_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function rc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sy(){const s=rc("canvas");return s.style.display="block",s}const Lm={};function to(s){s in Lm||(Lm[s]=!0,console.warn(s))}function My(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Ey(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wy(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ct={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(s.r=ia(s.r),s.g=ia(s.g),s.b=ia(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?dc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function er(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ia(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Dm=[.64,.33,.3,.6,.15,.06],Im=[.2126,.7152,.0722],Um=[.3127,.329],km=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fm=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[ha]:{primaries:Dm,whitePoint:Um,transfer:dc,toXYZ:km,fromXYZ:Fm,luminanceCoefficients:Im,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:Dm,whitePoint:Um,transfer:Ut,toXYZ:km,fromXYZ:Fm,luminanceCoefficients:Im,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}});let Fs;class Ty{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fs===void 0&&(Fs=rc("canvas")),Fs.width=e.width,Fs.height=e.height;const r=Fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Fs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=rc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=er(l[u]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(er(t[r]/255)*255):t[r]=er(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let by=0;class kh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=fa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?l.push(td(a[u].image)):l.push(td(a[u]))}else l=td(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function td(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ty.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ay=0;class Rn extends ds{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,r=Pr,a=Pr,l=Ei,u=Lr,d=oi,f=tr,p=Rn.DEFAULT_ANISOTROPY,g=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ay++}),this.uuid=fa(),this.name="",this.source=new kh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==l_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ec:e.x=e.x-Math.floor(e.x);break;case Pr:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ec:e.y=e.y-Math.floor(e.y);break;case Pr:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=l_;Rn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,t=0,r=0,a=1){qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const f=e.elements,p=f[0],g=f[4],x=f[8],y=f[1],S=f[5],T=f[9],w=f[2],M=f[6],_=f[10];if(Math.abs(g-y)<.01&&Math.abs(x-w)<.01&&Math.abs(T-M)<.01){if(Math.abs(g+y)<.1&&Math.abs(x+w)<.1&&Math.abs(T+M)<.1&&Math.abs(p+S+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(p+1)/2,C=(S+1)/2,j=(_+1)/2,L=(g+y)/4,k=(x+w)/4,O=(T+M)/4;return P>C&&P>j?P<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(P),a=L/r,l=k/r):C>j?C<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(C),r=L/a,l=O/a):j<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(j),r=k/l,a=O/l),this.set(r,a,l,t),this}let I=Math.sqrt((M-T)*(M-T)+(x-w)*(x-w)+(y-g)*(y-g));return Math.abs(I)<.001&&(I=1),this.x=(M-T)/I,this.y=(x-w)/I,this.z=(y-g)/I,this.w=Math.acos((p+S+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cy extends ds{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Rn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new kh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends Cy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class E_ extends Rn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=ci,this.minFilter=ci,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ry extends Rn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=ci,this.minFilter=ci,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kr{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,u,d){let f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];const y=l[u+0],S=l[u+1],T=l[u+2],w=l[u+3];if(d===0){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(d===1){e[t+0]=y,e[t+1]=S,e[t+2]=T,e[t+3]=w;return}if(x!==w||f!==y||p!==S||g!==T){let M=1-d;const _=f*y+p*S+g*T+x*w,I=_>=0?1:-1,P=1-_*_;if(P>Number.EPSILON){const j=Math.sqrt(P),L=Math.atan2(j,_*I);M=Math.sin(M*L)/j,d=Math.sin(d*L)/j}const C=d*I;if(f=f*M+y*C,p=p*M+S*C,g=g*M+T*C,x=x*M+w*C,M===1-d){const j=1/Math.sqrt(f*f+p*p+g*g+x*x);f*=j,p*=j,g*=j,x*=j}}e[t]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x}static multiplyQuaternionsFlat(e,t,r,a,l,u){const d=r[a],f=r[a+1],p=r[a+2],g=r[a+3],x=l[u],y=l[u+1],S=l[u+2],T=l[u+3];return e[t]=d*T+g*x+f*S-p*y,e[t+1]=f*T+g*y+p*x-d*S,e[t+2]=p*T+g*S+d*y-f*x,e[t+3]=g*T-d*x-f*y-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,u=e._order,d=Math.cos,f=Math.sin,p=d(r/2),g=d(a/2),x=d(l/2),y=f(r/2),S=f(a/2),T=f(l/2);switch(u){case"XYZ":this._x=y*g*x+p*S*T,this._y=p*S*x-y*g*T,this._z=p*g*T+y*S*x,this._w=p*g*x-y*S*T;break;case"YXZ":this._x=y*g*x+p*S*T,this._y=p*S*x-y*g*T,this._z=p*g*T-y*S*x,this._w=p*g*x+y*S*T;break;case"ZXY":this._x=y*g*x-p*S*T,this._y=p*S*x+y*g*T,this._z=p*g*T+y*S*x,this._w=p*g*x-y*S*T;break;case"ZYX":this._x=y*g*x-p*S*T,this._y=p*S*x+y*g*T,this._z=p*g*T-y*S*x,this._w=p*g*x+y*S*T;break;case"YZX":this._x=y*g*x+p*S*T,this._y=p*S*x+y*g*T,this._z=p*g*T-y*S*x,this._w=p*g*x-y*S*T;break;case"XZY":this._x=y*g*x-p*S*T,this._y=p*S*x-y*g*T,this._z=p*g*T+y*S*x,this._w=p*g*x+y*S*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],u=t[1],d=t[5],f=t[9],p=t[2],g=t[6],x=t[10],y=r+d+x;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(g-f)*S,this._y=(l-p)*S,this._z=(u-a)*S}else if(r>d&&r>x){const S=2*Math.sqrt(1+r-d-x);this._w=(g-f)/S,this._x=.25*S,this._y=(a+u)/S,this._z=(l+p)/S}else if(d>x){const S=2*Math.sqrt(1+d-r-x);this._w=(l-p)/S,this._x=(a+u)/S,this._y=.25*S,this._z=(f+g)/S}else{const S=2*Math.sqrt(1+x-r-d);this._w=(u-a)/S,this._x=(l+p)/S,this._y=(f+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Sn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,u=e._w,d=t._x,f=t._y,p=t._z,g=t._w;return this._x=r*g+u*d+a*p-l*f,this._y=a*g+u*f+l*d-r*p,this._z=l*g+u*p+r*f-a*d,this._w=u*g-r*d-a*f-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=a,this._z=l,this;const f=1-d*d;if(f<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*a+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const p=Math.sqrt(f),g=Math.atan2(p,d),x=Math.sin((1-t)*g)/p,y=Math.sin(t*g)/p;return this._w=u*x+this._w*y,this._x=r*x+this._x*y,this._y=a*x+this._y*y,this._z=l*x+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,t=0,r=0){J.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Om.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Om.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,u=e.y,d=e.z,f=e.w,p=2*(u*a-d*r),g=2*(d*t-l*a),x=2*(l*r-u*t);return this.x=t+f*p+u*x-d*g,this.y=r+f*g+d*p-l*x,this.z=a+f*x+l*g-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,u=t.x,d=t.y,f=t.z;return this.x=a*f-l*d,this.y=l*u-r*f,this.z=r*d-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return nd.copy(this).projectOnVector(e),this.sub(nd)}reflect(e){return this.sub(nd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Sn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nd=new J,Om=new kr;class po{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,vi):vi.fromBufferAttribute(l,u),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),El.copy(r.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qa),wl.subVectors(this.max,qa),Os.subVectors(e.a,qa),zs.subVectors(e.b,qa),Bs.subVectors(e.c,qa),Er.subVectors(zs,Os),wr.subVectors(Bs,zs),Qr.subVectors(Os,Bs);let t=[0,-Er.z,Er.y,0,-wr.z,wr.y,0,-Qr.z,Qr.y,Er.z,0,-Er.x,wr.z,0,-wr.x,Qr.z,0,-Qr.x,-Er.y,Er.x,0,-wr.y,wr.x,0,-Qr.y,Qr.x,0];return!id(t,Os,zs,Bs,wl)||(t=[1,0,0,0,1,0,0,0,1],!id(t,Os,zs,Bs,wl))?!1:(Tl.crossVectors(Er,wr),t=[Tl.x,Tl.y,Tl.z],id(t,Os,zs,Bs,wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Hi=[new J,new J,new J,new J,new J,new J,new J,new J],vi=new J,El=new po,Os=new J,zs=new J,Bs=new J,Er=new J,wr=new J,Qr=new J,qa=new J,wl=new J,Tl=new J,Jr=new J;function id(s,e,t,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){Jr.fromArray(s,l);const d=a.x*Math.abs(Jr.x)+a.y*Math.abs(Jr.y)+a.z*Math.abs(Jr.z),f=e.dot(Jr),p=t.dot(Jr),g=r.dot(Jr);if(Math.max(-Math.max(f,p,g),Math.min(f,p,g))>d)return!1}return!0}const Ny=new po,Ya=new J,rd=new J;class hc{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Ny.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);const t=Ya.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Ya,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(rd)),this.expandByPoint(Ya.copy(e.center).sub(rd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gi=new J,sd=new J,bl=new J,Tr=new J,ad=new J,Al=new J,od=new J;class fc{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){sd.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(sd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(bl),d=Tr.dot(this.direction),f=-Tr.dot(bl),p=Tr.lengthSq(),g=Math.abs(1-u*u);let x,y,S,T;if(g>0)if(x=u*f-d,y=u*d-f,T=l*g,x>=0)if(y>=-T)if(y<=T){const w=1/g;x*=w,y*=w,S=x*(x+u*y+2*d)+y*(u*x+y+2*f)+p}else y=l,x=Math.max(0,-(u*y+d)),S=-x*x+y*(y+2*f)+p;else y=-l,x=Math.max(0,-(u*y+d)),S=-x*x+y*(y+2*f)+p;else y<=-T?(x=Math.max(0,-(-u*l+d)),y=x>0?-l:Math.min(Math.max(-l,-f),l),S=-x*x+y*(y+2*f)+p):y<=T?(x=0,y=Math.min(Math.max(-l,-f),l),S=y*(y+2*f)+p):(x=Math.max(0,-(u*l+d)),y=x>0?l:Math.min(Math.max(-l,-f),l),S=-x*x+y*(y+2*f)+p);else y=u>0?-l:l,x=Math.max(0,-(u*y+d)),S=-x*x+y*(y+2*f)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,x),a&&a.copy(sd).addScaledVector(bl,y),S}intersectSphere(e,t){Gi.subVectors(e.center,this.origin);const r=Gi.dot(this.direction),a=Gi.dot(Gi)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),d=r-u,f=r+u;return f<0?null:d<0?this.at(f,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,u,d,f;const p=1/this.direction.x,g=1/this.direction.y,x=1/this.direction.z,y=this.origin;return p>=0?(r=(e.min.x-y.x)*p,a=(e.max.x-y.x)*p):(r=(e.max.x-y.x)*p,a=(e.min.x-y.x)*p),g>=0?(l=(e.min.y-y.y)*g,u=(e.max.y-y.y)*g):(l=(e.max.y-y.y)*g,u=(e.min.y-y.y)*g),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),x>=0?(d=(e.min.z-y.z)*x,f=(e.max.z-y.z)*x):(d=(e.max.z-y.z)*x,f=(e.min.z-y.z)*x),r>f||d>a)||((d>r||r!==r)&&(r=d),(f<a||a!==a)&&(a=f),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,r,a,l){ad.subVectors(t,e),Al.subVectors(r,e),od.crossVectors(ad,Al);let u=this.direction.dot(od),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Tr.subVectors(this.origin,e);const f=d*this.direction.dot(Al.crossVectors(Tr,Al));if(f<0)return null;const p=d*this.direction.dot(ad.cross(Tr));if(p<0||f+p>u)return null;const g=-d*Tr.dot(od);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zt{constructor(e,t,r,a,l,u,d,f,p,g,x,y,S,T,w,M){zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,f,p,g,x,y,S,T,w,M)}set(e,t,r,a,l,u,d,f,p,g,x,y,S,T,w,M){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=a,_[1]=l,_[5]=u,_[9]=d,_[13]=f,_[2]=p,_[6]=g,_[10]=x,_[14]=y,_[3]=S,_[7]=T,_[11]=w,_[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/js.setFromMatrixColumn(e,0).length(),l=1/js.setFromMatrixColumn(e,1).length(),u=1/js.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),f=Math.cos(a),p=Math.sin(a),g=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const y=u*g,S=u*x,T=d*g,w=d*x;t[0]=f*g,t[4]=-f*x,t[8]=p,t[1]=S+T*p,t[5]=y-w*p,t[9]=-d*f,t[2]=w-y*p,t[6]=T+S*p,t[10]=u*f}else if(e.order==="YXZ"){const y=f*g,S=f*x,T=p*g,w=p*x;t[0]=y+w*d,t[4]=T*d-S,t[8]=u*p,t[1]=u*x,t[5]=u*g,t[9]=-d,t[2]=S*d-T,t[6]=w+y*d,t[10]=u*f}else if(e.order==="ZXY"){const y=f*g,S=f*x,T=p*g,w=p*x;t[0]=y-w*d,t[4]=-u*x,t[8]=T+S*d,t[1]=S+T*d,t[5]=u*g,t[9]=w-y*d,t[2]=-u*p,t[6]=d,t[10]=u*f}else if(e.order==="ZYX"){const y=u*g,S=u*x,T=d*g,w=d*x;t[0]=f*g,t[4]=T*p-S,t[8]=y*p+w,t[1]=f*x,t[5]=w*p+y,t[9]=S*p-T,t[2]=-p,t[6]=d*f,t[10]=u*f}else if(e.order==="YZX"){const y=u*f,S=u*p,T=d*f,w=d*p;t[0]=f*g,t[4]=w-y*x,t[8]=T*x+S,t[1]=x,t[5]=u*g,t[9]=-d*g,t[2]=-p*g,t[6]=S*x+T,t[10]=y-w*x}else if(e.order==="XZY"){const y=u*f,S=u*p,T=d*f,w=d*p;t[0]=f*g,t[4]=-x,t[8]=p*g,t[1]=y*x+w,t[5]=u*g,t[9]=S*x-T,t[2]=T*x-S,t[6]=d*g,t[10]=w*x+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Py,e,Ly)}lookAt(e,t,r){const a=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),br.crossVectors(r,Wn),br.lengthSq()===0&&(Math.abs(r.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),br.crossVectors(r,Wn)),br.normalize(),Cl.crossVectors(Wn,br),a[0]=br.x,a[4]=Cl.x,a[8]=Wn.x,a[1]=br.y,a[5]=Cl.y,a[9]=Wn.y,a[2]=br.z,a[6]=Cl.z,a[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[4],f=r[8],p=r[12],g=r[1],x=r[5],y=r[9],S=r[13],T=r[2],w=r[6],M=r[10],_=r[14],I=r[3],P=r[7],C=r[11],j=r[15],L=a[0],k=a[4],O=a[8],E=a[12],A=a[1],F=a[5],D=a[9],X=a[13],Q=a[2],Y=a[6],H=a[10],ue=a[14],V=a[3],ae=a[7],re=a[11],B=a[15];return l[0]=u*L+d*A+f*Q+p*V,l[4]=u*k+d*F+f*Y+p*ae,l[8]=u*O+d*D+f*H+p*re,l[12]=u*E+d*X+f*ue+p*B,l[1]=g*L+x*A+y*Q+S*V,l[5]=g*k+x*F+y*Y+S*ae,l[9]=g*O+x*D+y*H+S*re,l[13]=g*E+x*X+y*ue+S*B,l[2]=T*L+w*A+M*Q+_*V,l[6]=T*k+w*F+M*Y+_*ae,l[10]=T*O+w*D+M*H+_*re,l[14]=T*E+w*X+M*ue+_*B,l[3]=I*L+P*A+C*Q+j*V,l[7]=I*k+P*F+C*Y+j*ae,l[11]=I*O+P*D+C*H+j*re,l[15]=I*E+P*X+C*ue+j*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],u=e[1],d=e[5],f=e[9],p=e[13],g=e[2],x=e[6],y=e[10],S=e[14],T=e[3],w=e[7],M=e[11],_=e[15];return T*(+l*f*x-a*p*x-l*d*y+r*p*y+a*d*S-r*f*S)+w*(+t*f*S-t*p*y+l*u*y-a*u*S+a*p*g-l*f*g)+M*(+t*p*x-t*d*S-l*u*x+r*u*S+l*d*g-r*p*g)+_*(-a*d*g-t*f*x+t*d*y+a*u*x-r*u*y+r*f*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],g=e[8],x=e[9],y=e[10],S=e[11],T=e[12],w=e[13],M=e[14],_=e[15],I=x*M*p-w*y*p+w*f*S-d*M*S-x*f*_+d*y*_,P=T*y*p-g*M*p-T*f*S+u*M*S+g*f*_-u*y*_,C=g*w*p-T*x*p+T*d*S-u*w*S-g*d*_+u*x*_,j=T*x*f-g*w*f-T*d*y+u*w*y+g*d*M-u*x*M,L=t*I+r*P+a*C+l*j;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/L;return e[0]=I*k,e[1]=(w*y*l-x*M*l-w*a*S+r*M*S+x*a*_-r*y*_)*k,e[2]=(d*M*l-w*f*l+w*a*p-r*M*p-d*a*_+r*f*_)*k,e[3]=(x*f*l-d*y*l-x*a*p+r*y*p+d*a*S-r*f*S)*k,e[4]=P*k,e[5]=(g*M*l-T*y*l+T*a*S-t*M*S-g*a*_+t*y*_)*k,e[6]=(T*f*l-u*M*l-T*a*p+t*M*p+u*a*_-t*f*_)*k,e[7]=(u*y*l-g*f*l+g*a*p-t*y*p-u*a*S+t*f*S)*k,e[8]=C*k,e[9]=(T*x*l-g*w*l-T*r*S+t*w*S+g*r*_-t*x*_)*k,e[10]=(u*w*l-T*d*l+T*r*p-t*w*p-u*r*_+t*d*_)*k,e[11]=(g*d*l-u*x*l-g*r*p+t*x*p+u*r*S-t*d*S)*k,e[12]=j*k,e[13]=(g*w*a-T*x*a+T*r*y-t*w*y-g*r*M+t*x*M)*k,e[14]=(T*d*a-u*w*a-T*r*f+t*w*f+u*r*M-t*d*M)*k,e[15]=(u*x*a-g*d*a+g*r*f-t*x*f-u*r*y+t*d*y)*k,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,u=e.x,d=e.y,f=e.z,p=l*u,g=l*d;return this.set(p*u+r,p*d-a*f,p*f+a*d,0,p*d+a*f,g*d+r,g*f-a*u,0,p*f-a*d,g*f+a*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,u=t._y,d=t._z,f=t._w,p=l+l,g=u+u,x=d+d,y=l*p,S=l*g,T=l*x,w=u*g,M=u*x,_=d*x,I=f*p,P=f*g,C=f*x,j=r.x,L=r.y,k=r.z;return a[0]=(1-(w+_))*j,a[1]=(S+C)*j,a[2]=(T-P)*j,a[3]=0,a[4]=(S-C)*L,a[5]=(1-(y+_))*L,a[6]=(M+I)*L,a[7]=0,a[8]=(T+P)*k,a[9]=(M-I)*k,a[10]=(1-(y+w))*k,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=js.set(a[0],a[1],a[2]).length();const u=js.set(a[4],a[5],a[6]).length(),d=js.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],yi.copy(this);const p=1/l,g=1/u,x=1/d;return yi.elements[0]*=p,yi.elements[1]*=p,yi.elements[2]*=p,yi.elements[4]*=g,yi.elements[5]*=g,yi.elements[6]*=g,yi.elements[8]*=x,yi.elements[9]*=x,yi.elements[10]*=x,t.setFromRotationMatrix(yi),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,a,l,u,d=Ji){const f=this.elements,p=2*l/(t-e),g=2*l/(r-a),x=(t+e)/(t-e),y=(r+a)/(r-a);let S,T;if(d===Ji)S=-(u+l)/(u-l),T=-2*u*l/(u-l);else if(d===nc)S=-u/(u-l),T=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=p,f[4]=0,f[8]=x,f[12]=0,f[1]=0,f[5]=g,f[9]=y,f[13]=0,f[2]=0,f[6]=0,f[10]=S,f[14]=T,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,a,l,u,d=Ji){const f=this.elements,p=1/(t-e),g=1/(r-a),x=1/(u-l),y=(t+e)*p,S=(r+a)*g;let T,w;if(d===Ji)T=(u+l)*x,w=-2*x;else if(d===nc)T=l*x,w=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=2*p,f[4]=0,f[8]=0,f[12]=-y,f[1]=0,f[5]=2*g,f[9]=0,f[13]=-S,f[2]=0,f[6]=0,f[10]=w,f[14]=-T,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const js=new J,yi=new zt,Py=new J(0,0,0),Ly=new J(1,1,1),br=new J,Cl=new J,Wn=new J,zm=new zt,Bm=new kr;class Pi{constructor(e=0,t=0,r=0,a=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],d=a[8],f=a[1],p=a[5],g=a[9],x=a[2],y=a[6],S=a[10];switch(t){case"XYZ":this._y=Math.asin(Sn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Sn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(Sn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-x,S),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-Sn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(Sn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return zm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bm.setFromEuler(this),this.setFromQuaternion(Bm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class Fh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dy=0;const jm=new J,Vs=new kr,Wi=new zt,Rl=new J,Ka=new J,Iy=new J,Uy=new kr,Vm=new J(1,0,0),Hm=new J(0,1,0),Gm=new J(0,0,1),Wm={type:"added"},ky={type:"removed"},Hs={type:"childadded",child:null},ld={type:"childremoved",child:null};class un extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new J,t=new Pi,r=new kr,a=new J(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new zt},normalMatrix:{value:new pt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Vm,e)}rotateY(e){return this.rotateOnAxis(Hm,e)}rotateZ(e){return this.rotateOnAxis(Gm,e)}translateOnAxis(e,t){return jm.copy(e).applyQuaternion(this.quaternion),this.position.add(jm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vm,e)}translateY(e){return this.translateOnAxis(Hm,e)}translateZ(e){return this.translateOnAxis(Gm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Rl.copy(e):Rl.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Ka,Rl,this.up):Wi.lookAt(Rl,Ka,this.up),this.quaternion.setFromRotationMatrix(Wi),a&&(Wi.extractRotation(a.matrixWorld),Vs.setFromRotationMatrix(Wi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wm),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ky),ld.child=e,this.dispatchEvent(ld),ld.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wm),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,e,Iy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,Uy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let p=0,g=f.length;p<g;p++){const x=f[p];l(e.shapes,x)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,p=this.material.length;f<p;f++)d.push(l(e.materials,this.material[f]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];a.animations.push(l(e.animations,f))}}if(t){const d=u(e.geometries),f=u(e.materials),p=u(e.textures),g=u(e.images),x=u(e.shapes),y=u(e.skeletons),S=u(e.animations),T=u(e.nodes);d.length>0&&(r.geometries=d),f.length>0&&(r.materials=f),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),x.length>0&&(r.shapes=x),y.length>0&&(r.skeletons=y),S.length>0&&(r.animations=S),T.length>0&&(r.nodes=T)}return r.object=a,r;function u(d){const f=[];for(const p in d){const g=d[p];delete g.metadata,f.push(g)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}un.DEFAULT_UP=new J(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new J,Xi=new J,cd=new J,$i=new J,Gs=new J,Ws=new J,Xm=new J,ud=new J,dd=new J,hd=new J,fd=new qt,pd=new qt,md=new qt;class Mi{constructor(e=new J,t=new J,r=new J){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),Si.subVectors(e,t),a.cross(Si);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){Si.subVectors(a,t),Xi.subVectors(r,t),cd.subVectors(e,t);const u=Si.dot(Si),d=Si.dot(Xi),f=Si.dot(cd),p=Xi.dot(Xi),g=Xi.dot(cd),x=u*p-d*d;if(x===0)return l.set(0,0,0),null;const y=1/x,S=(p*f-d*g)*y,T=(u*g-d*f)*y;return l.set(1-S-T,T,S)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,r,a,l,u,d,f){return this.getBarycoord(e,t,r,a,$i)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,$i.x),f.addScaledVector(u,$i.y),f.addScaledVector(d,$i.z),f)}static getInterpolatedAttribute(e,t,r,a,l,u){return fd.setScalar(0),pd.setScalar(0),md.setScalar(0),fd.fromBufferAttribute(e,t),pd.fromBufferAttribute(e,r),md.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(fd,l.x),u.addScaledVector(pd,l.y),u.addScaledVector(md,l.z),u}static isFrontFacing(e,t,r,a){return Si.subVectors(r,t),Xi.subVectors(e,t),Si.cross(Xi).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Si.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return Mi.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let u,d;Gs.subVectors(a,r),Ws.subVectors(l,r),ud.subVectors(e,r);const f=Gs.dot(ud),p=Ws.dot(ud);if(f<=0&&p<=0)return t.copy(r);dd.subVectors(e,a);const g=Gs.dot(dd),x=Ws.dot(dd);if(g>=0&&x<=g)return t.copy(a);const y=f*x-g*p;if(y<=0&&f>=0&&g<=0)return u=f/(f-g),t.copy(r).addScaledVector(Gs,u);hd.subVectors(e,l);const S=Gs.dot(hd),T=Ws.dot(hd);if(T>=0&&S<=T)return t.copy(l);const w=S*p-f*T;if(w<=0&&p>=0&&T<=0)return d=p/(p-T),t.copy(r).addScaledVector(Ws,d);const M=g*T-S*x;if(M<=0&&x-g>=0&&S-T>=0)return Xm.subVectors(l,a),d=(x-g)/(x-g+(S-T)),t.copy(a).addScaledVector(Xm,d);const _=1/(M+w+y);return u=w*_,d=y*_,t.copy(r).addScaledVector(Gs,u).addScaledVector(Ws,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const w_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function gd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class St{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ct.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=Ct.workingColorSpace){if(e=Uh(e,1),t=Sn(t,0,1),r=Sn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=gd(u,l,e+1/3),this.g=gd(u,l,e),this.b=gd(u,l,e-1/3)}return Ct.toWorkingColorSpace(this,a),this}setStyle(e,t=$n){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$n){const r=w_[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return Ct.fromWorkingColorSpace(yn.copy(this),e),Math.round(Sn(yn.r*255,0,255))*65536+Math.round(Sn(yn.g*255,0,255))*256+Math.round(Sn(yn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(yn.copy(this),t);const r=yn.r,a=yn.g,l=yn.b,u=Math.max(r,a,l),d=Math.min(r,a,l);let f,p;const g=(d+u)/2;if(d===u)f=0,p=0;else{const x=u-d;switch(p=g<=.5?x/(u+d):x/(2-u-d),u){case r:f=(a-l)/x+(a<l?6:0);break;case a:f=(l-r)/x+2;break;case l:f=(r-a)/x+4;break}f/=6}return e.h=f,e.s=p,e.l=g,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=$n){Ct.fromWorkingColorSpace(yn.copy(this),e);const t=yn.r,r=yn.g,a=yn.b;return e!==$n?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(Nl);const r=ao(Ar.h,Nl.h,t),a=ao(Ar.s,Nl.s,t),l=ao(Ar.l,Nl.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new St;St.NAMES=w_;let Fy=0;class pa extends ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=fa(),this.name="",this.blending=ta,this.side=Ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Od,this.blendDst=zd,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ta&&(r.blending=this.blending),this.side!==Ur&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Od&&(r.blendSrc=this.blendSrc),this.blendDst!==zd&&(r.blendDst=this.blendDst),this.blendEquation!==as&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==aa&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const d in l){const f=l[d];delete f.metadata,u.push(f)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Oh extends pa{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=a_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new J,Pl=new ft;class Ht{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Rm,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Pl.fromBufferAttribute(this,t),Pl.applyMatrix3(e),this.setXY(t,Pl.x,Pl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Ks(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=An(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),r=An(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),r=An(r,this.array),a=An(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),r=An(r,this.array),a=An(a,this.array),l=An(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rm&&(e.usage=this.usage),e}}class T_ extends Ht{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class b_ extends Ht{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Yn extends Ht{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Oy=0;const ri=new zt,_d=new un,Xs=new J,Xn=new po,Za=new po,cn=new J;class Bn extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(M_(e)?b_:T_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new pt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,r){return ri.makeTranslation(e,t,r),this.applyMatrix4(ri),this}scale(e,t,r){return ri.makeScale(e,t,r),this.applyMatrix4(ri),this}lookAt(e){return _d.lookAt(e),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Yn(r,3))}else{for(let r=0,a=t.count;r<a;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Xn.setFromBufferAttribute(l),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const r=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];Za.setFromBufferAttribute(d),this.morphTargetsRelative?(cn.addVectors(Xn.min,Za.min),Xn.expandByPoint(cn),cn.addVectors(Xn.max,Za.max),Xn.expandByPoint(cn)):(Xn.expandByPoint(Za.min),Xn.expandByPoint(Za.max))}Xn.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)cn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(cn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],f=this.morphTargetsRelative;for(let p=0,g=d.count;p<g;p++)cn.fromBufferAttribute(d,p),f&&(Xs.fromBufferAttribute(e,p),cn.add(Xs)),a=Math.max(a,r.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],f=[];for(let O=0;O<r.count;O++)d[O]=new J,f[O]=new J;const p=new J,g=new J,x=new J,y=new ft,S=new ft,T=new ft,w=new J,M=new J;function _(O,E,A){p.fromBufferAttribute(r,O),g.fromBufferAttribute(r,E),x.fromBufferAttribute(r,A),y.fromBufferAttribute(l,O),S.fromBufferAttribute(l,E),T.fromBufferAttribute(l,A),g.sub(p),x.sub(p),S.sub(y),T.sub(y);const F=1/(S.x*T.y-T.x*S.y);isFinite(F)&&(w.copy(g).multiplyScalar(T.y).addScaledVector(x,-S.y).multiplyScalar(F),M.copy(x).multiplyScalar(S.x).addScaledVector(g,-T.x).multiplyScalar(F),d[O].add(w),d[E].add(w),d[A].add(w),f[O].add(M),f[E].add(M),f[A].add(M))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let O=0,E=I.length;O<E;++O){const A=I[O],F=A.start,D=A.count;for(let X=F,Q=F+D;X<Q;X+=3)_(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const P=new J,C=new J,j=new J,L=new J;function k(O){j.fromBufferAttribute(a,O),L.copy(j);const E=d[O];P.copy(E),P.sub(j.multiplyScalar(j.dot(E))).normalize(),C.crossVectors(L,E);const F=C.dot(f[O])<0?-1:1;u.setXYZW(O,P.x,P.y,P.z,F)}for(let O=0,E=I.length;O<E;++O){const A=I[O],F=A.start,D=A.count;for(let X=F,Q=F+D;X<Q;X+=3)k(e.getX(X+0)),k(e.getX(X+1)),k(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let y=0,S=r.count;y<S;y++)r.setXYZ(y,0,0,0);const a=new J,l=new J,u=new J,d=new J,f=new J,p=new J,g=new J,x=new J;if(e)for(let y=0,S=e.count;y<S;y+=3){const T=e.getX(y+0),w=e.getX(y+1),M=e.getX(y+2);a.fromBufferAttribute(t,T),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,M),g.subVectors(u,l),x.subVectors(a,l),g.cross(x),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,M),d.add(g),f.add(g),p.add(g),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(M,p.x,p.y,p.z)}else for(let y=0,S=t.count;y<S;y+=3)a.fromBufferAttribute(t,y+0),l.fromBufferAttribute(t,y+1),u.fromBufferAttribute(t,y+2),g.subVectors(u,l),x.subVectors(a,l),g.cross(x),r.setXYZ(y+0,g.x,g.y,g.z),r.setXYZ(y+1,g.x,g.y,g.z),r.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(d,f){const p=d.array,g=d.itemSize,x=d.normalized,y=new p.constructor(f.length*g);let S=0,T=0;for(let w=0,M=f.length;w<M;w++){d.isInterleavedBufferAttribute?S=f[w]*d.data.stride+d.offset:S=f[w]*g;for(let _=0;_<g;_++)y[T++]=p[S++]}return new Ht(y,g,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bn,r=this.index.array,a=this.attributes;for(const d in a){const f=a[d],p=e(f,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const f=[],p=l[d];for(let g=0,x=p.length;g<x;g++){const y=p[g],S=e(y,r);f.push(S)}t.morphAttributes[d]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,f=u.length;d<f;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const p=r[f];e.data.attributes[f]=p.toJSON(e.data)}const a={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],g=[];for(let x=0,y=p.length;x<y;x++){const S=p[x];g.push(S.toJSON(e.data))}g.length>0&&(a[f]=g,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const p in a){const g=a[p];this.setAttribute(p,g.clone(t))}const l=e.morphAttributes;for(const p in l){const g=[],x=l[p];for(let y=0,S=x.length;y<S;y++)g.push(x[y].clone(t));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,g=u.length;p<g;p++){const x=u[p];this.addGroup(x.start,x.count,x.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $m=new zt,es=new fc,Ll=new hc,qm=new J,Dl=new J,Il=new J,Ul=new J,xd=new J,kl=new J,Ym=new J,Fl=new J;class li extends un{constructor(e=new Bn,t=new Oh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){kl.set(0,0,0);for(let f=0,p=l.length;f<p;f++){const g=d[f],x=l[f];g!==0&&(xd.fromBufferAttribute(x,e),u?kl.addScaledVector(xd,g):kl.addScaledVector(xd.sub(t),g))}t.add(kl)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ll.copy(r.boundingSphere),Ll.applyMatrix4(l),es.copy(e.ray).recast(e.near),!(Ll.containsPoint(es.origin)===!1&&(es.intersectSphere(Ll,qm)===null||es.origin.distanceToSquared(qm)>(e.far-e.near)**2))&&($m.copy(l).invert(),es.copy(e.ray).applyMatrix4($m),!(r.boundingBox!==null&&es.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,r){let a;const l=this.geometry,u=this.material,d=l.index,f=l.attributes.position,p=l.attributes.uv,g=l.attributes.uv1,x=l.attributes.normal,y=l.groups,S=l.drawRange;if(d!==null)if(Array.isArray(u))for(let T=0,w=y.length;T<w;T++){const M=y[T],_=u[M.materialIndex],I=Math.max(M.start,S.start),P=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let C=I,j=P;C<j;C+=3){const L=d.getX(C),k=d.getX(C+1),O=d.getX(C+2);a=Ol(this,_,e,r,p,g,x,L,k,O),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{const T=Math.max(0,S.start),w=Math.min(d.count,S.start+S.count);for(let M=T,_=w;M<_;M+=3){const I=d.getX(M),P=d.getX(M+1),C=d.getX(M+2);a=Ol(this,u,e,r,p,g,x,I,P,C),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}else if(f!==void 0)if(Array.isArray(u))for(let T=0,w=y.length;T<w;T++){const M=y[T],_=u[M.materialIndex],I=Math.max(M.start,S.start),P=Math.min(f.count,Math.min(M.start+M.count,S.start+S.count));for(let C=I,j=P;C<j;C+=3){const L=C,k=C+1,O=C+2;a=Ol(this,_,e,r,p,g,x,L,k,O),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{const T=Math.max(0,S.start),w=Math.min(f.count,S.start+S.count);for(let M=T,_=w;M<_;M+=3){const I=M,P=M+1,C=M+2;a=Ol(this,u,e,r,p,g,x,I,P,C),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}}}function zy(s,e,t,r,a,l,u,d){let f;if(e.side===zn?f=r.intersectTriangle(u,l,a,!0,d):f=r.intersectTriangle(a,l,u,e.side===Ur,d),f===null)return null;Fl.copy(d),Fl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Fl);return p<t.near||p>t.far?null:{distance:p,point:Fl.clone(),object:s}}function Ol(s,e,t,r,a,l,u,d,f,p){s.getVertexPosition(d,Dl),s.getVertexPosition(f,Il),s.getVertexPosition(p,Ul);const g=zy(s,e,t,r,Dl,Il,Ul,Ym);if(g){const x=new J;Mi.getBarycoord(Ym,Dl,Il,Ul,x),a&&(g.uv=Mi.getInterpolatedAttribute(a,d,f,p,x,new ft)),l&&(g.uv1=Mi.getInterpolatedAttribute(l,d,f,p,x,new ft)),u&&(g.normal=Mi.getInterpolatedAttribute(u,d,f,p,x,new J),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const y={a:d,b:f,c:p,normal:new J,materialIndex:0};Mi.getNormal(Dl,Il,Ul,y.normal),g.face=y,g.barycoord=x}return g}class mo extends Bn{constructor(e=1,t=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const d=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const f=[],p=[],g=[],x=[];let y=0,S=0;T("z","y","x",-1,-1,r,t,e,u,l,0),T("z","y","x",1,-1,r,t,-e,u,l,1),T("x","z","y",1,1,e,r,t,a,u,2),T("x","z","y",1,-1,e,r,-t,a,u,3),T("x","y","z",1,-1,e,t,r,a,l,4),T("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(f),this.setAttribute("position",new Yn(p,3)),this.setAttribute("normal",new Yn(g,3)),this.setAttribute("uv",new Yn(x,2));function T(w,M,_,I,P,C,j,L,k,O,E){const A=C/k,F=j/O,D=C/2,X=j/2,Q=L/2,Y=k+1,H=O+1;let ue=0,V=0;const ae=new J;for(let re=0;re<H;re++){const B=re*F-X;for(let ee=0;ee<Y;ee++){const Ne=ee*A-D;ae[w]=Ne*I,ae[M]=B*P,ae[_]=Q,p.push(ae.x,ae.y,ae.z),ae[w]=0,ae[M]=0,ae[_]=L>0?1:-1,g.push(ae.x,ae.y,ae.z),x.push(ee/k),x.push(1-re/O),ue+=1}}for(let re=0;re<O;re++)for(let B=0;B<k;B++){const ee=y+B+Y*re,Ne=y+B+Y*(re+1),ie=y+(B+1)+Y*(re+1),fe=y+(B+1)+Y*re;f.push(ee,Ne,fe),f.push(Ne,ie,fe),V+=6}d.addGroup(S,V,E),S+=V,y+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function da(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function Cn(s){const e={};for(let t=0;t<s.length;t++){const r=da(s[t]);for(const a in r)e[a]=r[a]}return e}function By(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function A_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const jy={clone:da,merge:Cn};var Vy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fr extends pa{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vy,this.fragmentShader=Hy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=By(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class C_ extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cr=new J,Km=new ft,Zm=new ft;class si extends C_{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,Km,Zm),t.subVectors(Zm,Km)}setViewOffset(e,t,r,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(so*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,p=u.fullHeight;l+=u.offsetX*a/f,t-=u.offsetY*r/p,a*=u.width/f,r*=u.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $s=-90,qs=1;class Gy extends un{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new si($s,qs,e,t);a.layers=this.layers,this.add(a);const l=new si($s,qs,e,t);l.layers=this.layers,this.add(l);const u=new si($s,qs,e,t);u.layers=this.layers,this.add(u);const d=new si($s,qs,e,t);d.layers=this.layers,this.add(d);const f=new si($s,qs,e,t);f.layers=this.layers,this.add(f);const p=new si($s,qs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,u,d,f]=t;for(const p of t)this.remove(p);if(e===Ji)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===nc)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,f,p,g]=this.children,x=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,u),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,f),e.setRenderTarget(r,4,a),e.render(t,p),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,a),e.render(t,g),e.setRenderTarget(x,y,S),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class R_ extends Rn{constructor(e,t,r,a,l,u,d,f,p,g){e=e!==void 0?e:[],t=t!==void 0?t:oa,super(e,t,r,a,l,u,d,f,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wy extends us{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new R_(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new mo(5,5,5),l=new Fr({name:"CubemapFromEquirect",uniforms:da(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:zn,blending:Dr});l.uniforms.tEquirect.value=t;const u=new li(a,l),d=t.minFilter;return t.minFilter===Lr&&(t.minFilter=Ei),new Gy(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,a);e.setRenderTarget(l)}}const vd=new J,Xy=new J,$y=new pt;class Ki{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=vd.subVectors(r,t).cross(Xy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(vd),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||$y.getNormalMatrix(e),a=this.coplanarPoint(vd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new hc,zl=new J;class zh{constructor(e=new Ki,t=new Ki,r=new Ki,a=new Ki,l=new Ki,u=new Ki){this.planes=[e,t,r,a,l,u]}set(e,t,r,a,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ji){const r=this.planes,a=e.elements,l=a[0],u=a[1],d=a[2],f=a[3],p=a[4],g=a[5],x=a[6],y=a[7],S=a[8],T=a[9],w=a[10],M=a[11],_=a[12],I=a[13],P=a[14],C=a[15];if(r[0].setComponents(f-l,y-p,M-S,C-_).normalize(),r[1].setComponents(f+l,y+p,M+S,C+_).normalize(),r[2].setComponents(f+u,y+g,M+T,C+I).normalize(),r[3].setComponents(f-u,y-g,M-T,C-I).normalize(),r[4].setComponents(f-d,y-x,M-w,C-P).normalize(),t===Ji)r[5].setComponents(f+d,y+x,M+w,C+P).normalize();else if(t===nc)r[5].setComponents(d,x,w,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(zl.x=a.normal.x>0?e.max.x:e.min.x,zl.y=a.normal.y>0?e.max.y:e.min.y,zl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function N_(){let s=null,e=!1,t=null,r=null;function a(l,u){t(l,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function qy(s){const e=new WeakMap;function t(d,f){const p=d.array,g=d.usage,x=p.byteLength,y=s.createBuffer();s.bindBuffer(f,y),s.bufferData(f,p,g),d.onUploadCallback();let S;if(p instanceof Float32Array)S=s.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=s.SHORT;else if(p instanceof Uint32Array)S=s.UNSIGNED_INT;else if(p instanceof Int32Array)S=s.INT;else if(p instanceof Int8Array)S=s.BYTE;else if(p instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:x}}function r(d,f,p){const g=f.array,x=f.updateRanges;if(s.bindBuffer(p,d),x.length===0)s.bufferSubData(p,0,g);else{x.sort((S,T)=>S.start-T.start);let y=0;for(let S=1;S<x.length;S++){const T=x[y],w=x[S];w.start<=T.start+T.count+1?T.count=Math.max(T.count,w.start+w.count-T.start):(++y,x[y]=w)}x.length=y+1;for(let S=0,T=x.length;S<T;S++){const w=x[S];s.bufferSubData(p,w.start*g.BYTES_PER_ELEMENT,g,w.start,w.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=e.get(d);f&&(s.deleteBuffer(f.buffer),e.delete(d))}function u(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,f));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,f),p.version=d.version}}return{get:a,remove:l,update:u}}class pc extends Bn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,u=t/2,d=Math.floor(r),f=Math.floor(a),p=d+1,g=f+1,x=e/d,y=t/f,S=[],T=[],w=[],M=[];for(let _=0;_<g;_++){const I=_*y-u;for(let P=0;P<p;P++){const C=P*x-l;T.push(C,-I,0),w.push(0,0,1),M.push(P/d),M.push(1-_/f)}}for(let _=0;_<f;_++)for(let I=0;I<d;I++){const P=I+p*_,C=I+p*(_+1),j=I+1+p*(_+1),L=I+1+p*_;S.push(P,C,L),S.push(C,j,L)}this.setIndex(S),this.setAttribute("position",new Yn(T,3)),this.setAttribute("normal",new Yn(w,3)),this.setAttribute("uv",new Yn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pc(e.width,e.height,e.widthSegments,e.heightSegments)}}var Yy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ky=`#ifdef USE_ALPHAHASH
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
#endif`,Zy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tS=`#ifdef USE_AOMAP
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
#endif`,nS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iS=`#ifdef USE_BATCHING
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
#endif`,rS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lS=`#ifdef USE_IRIDESCENCE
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
#endif`,cS=`#ifdef USE_BUMPMAP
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
#endif`,uS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_S=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xS=`#define PI 3.141592653589793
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
} // validated`,vS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yS=`vec3 transformedNormal = objectNormal;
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
#endif`,SS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,MS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ES=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TS="gl_FragColor = linearToOutputTexel( gl_FragColor );",bS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AS=`#ifdef USE_ENVMAP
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
#endif`,CS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,RS=`#ifdef USE_ENVMAP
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
#endif`,NS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PS=`#ifdef USE_ENVMAP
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
#endif`,LS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,DS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,IS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,US=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kS=`#ifdef USE_GRADIENTMAP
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
}`,FS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BS=`uniform bool receiveShadow;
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
#endif`,jS=`#ifdef USE_ENVMAP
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
#endif`,VS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XS=`PhysicalMaterial material;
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
#endif`,$S=`struct PhysicalMaterial {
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
}`,qS=`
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
#endif`,YS=`#if defined( RE_IndirectDiffuse )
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
#endif`,KS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ZS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,s1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_1=`#ifdef USE_NORMALMAP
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
#endif`,x1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D1=`float getShadowMask() {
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
}`,I1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y1=`uniform sampler2D t2D;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`#include <common>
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
}`,tM=`#if DEPTH_PACKING == 3200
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
}`,nM=`#define DISTANCE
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
}`,iM=`#define DISTANCE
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`uniform float scale;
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
}`,oM=`uniform vec3 diffuse;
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
}`,lM=`#include <common>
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
}`,cM=`uniform vec3 diffuse;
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
}`,uM=`#define LAMBERT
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
}`,dM=`#define LAMBERT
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
}`,hM=`#define MATCAP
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
}`,fM=`#define MATCAP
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
}`,pM=`#define NORMAL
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
}`,mM=`#define NORMAL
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
}`,gM=`#define PHONG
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
}`,_M=`#define PHONG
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
}`,xM=`#define STANDARD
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
}`,vM=`#define STANDARD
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
}`,yM=`#define TOON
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
}`,SM=`#define TOON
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
}`,MM=`uniform float size;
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
}`,EM=`uniform vec3 diffuse;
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
}`,wM=`#include <common>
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
}`,TM=`uniform vec3 color;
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
}`,bM=`uniform float rotation;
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
}`,AM=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Yy,alphahash_pars_fragment:Ky,alphamap_fragment:Zy,alphamap_pars_fragment:Qy,alphatest_fragment:Jy,alphatest_pars_fragment:eS,aomap_fragment:tS,aomap_pars_fragment:nS,batching_pars_vertex:iS,batching_vertex:rS,begin_vertex:sS,beginnormal_vertex:aS,bsdfs:oS,iridescence_fragment:lS,bumpmap_pars_fragment:cS,clipping_planes_fragment:uS,clipping_planes_pars_fragment:dS,clipping_planes_pars_vertex:hS,clipping_planes_vertex:fS,color_fragment:pS,color_pars_fragment:mS,color_pars_vertex:gS,color_vertex:_S,common:xS,cube_uv_reflection_fragment:vS,defaultnormal_vertex:yS,displacementmap_pars_vertex:SS,displacementmap_vertex:MS,emissivemap_fragment:ES,emissivemap_pars_fragment:wS,colorspace_fragment:TS,colorspace_pars_fragment:bS,envmap_fragment:AS,envmap_common_pars_fragment:CS,envmap_pars_fragment:RS,envmap_pars_vertex:NS,envmap_physical_pars_fragment:jS,envmap_vertex:PS,fog_vertex:LS,fog_pars_vertex:DS,fog_fragment:IS,fog_pars_fragment:US,gradientmap_pars_fragment:kS,lightmap_pars_fragment:FS,lights_lambert_fragment:OS,lights_lambert_pars_fragment:zS,lights_pars_begin:BS,lights_toon_fragment:VS,lights_toon_pars_fragment:HS,lights_phong_fragment:GS,lights_phong_pars_fragment:WS,lights_physical_fragment:XS,lights_physical_pars_fragment:$S,lights_fragment_begin:qS,lights_fragment_maps:YS,lights_fragment_end:KS,logdepthbuf_fragment:ZS,logdepthbuf_pars_fragment:QS,logdepthbuf_pars_vertex:JS,logdepthbuf_vertex:e1,map_fragment:t1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:r1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:a1,morphinstance_vertex:o1,morphcolor_vertex:l1,morphnormal_vertex:c1,morphtarget_pars_vertex:u1,morphtarget_vertex:d1,normal_fragment_begin:h1,normal_fragment_maps:f1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:g1,normalmap_pars_fragment:_1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:v1,clearcoat_pars_fragment:y1,iridescence_pars_fragment:S1,opaque_fragment:M1,packing:E1,premultiplied_alpha_fragment:w1,project_vertex:T1,dithering_fragment:b1,dithering_pars_fragment:A1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:R1,shadowmap_pars_fragment:N1,shadowmap_pars_vertex:P1,shadowmap_vertex:L1,shadowmask_pars_fragment:D1,skinbase_vertex:I1,skinning_pars_vertex:U1,skinning_vertex:k1,skinnormal_vertex:F1,specularmap_fragment:O1,specularmap_pars_fragment:z1,tonemapping_fragment:B1,tonemapping_pars_fragment:j1,transmission_fragment:V1,transmission_pars_fragment:H1,uv_pars_fragment:G1,uv_pars_vertex:W1,uv_vertex:X1,worldpos_vertex:$1,background_vert:q1,background_frag:Y1,backgroundCube_vert:K1,backgroundCube_frag:Z1,cube_vert:Q1,cube_frag:J1,depth_vert:eM,depth_frag:tM,distanceRGBA_vert:nM,distanceRGBA_frag:iM,equirect_vert:rM,equirect_frag:sM,linedashed_vert:aM,linedashed_frag:oM,meshbasic_vert:lM,meshbasic_frag:cM,meshlambert_vert:uM,meshlambert_frag:dM,meshmatcap_vert:hM,meshmatcap_frag:fM,meshnormal_vert:pM,meshnormal_frag:mM,meshphong_vert:gM,meshphong_frag:_M,meshphysical_vert:xM,meshphysical_frag:vM,meshtoon_vert:yM,meshtoon_frag:SM,points_vert:MM,points_frag:EM,shadow_vert:wM,shadow_frag:TM,sprite_vert:bM,sprite_frag:AM},De={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Ni={basic:{uniforms:Cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new St(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Cn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Cn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new St(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Cn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Cn([De.points,De.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Cn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Cn([De.common,De.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Cn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Cn([De.sprite,De.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Cn([De.common,De.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Cn([De.lights,De.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Ni.physical={uniforms:Cn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const Bl={r:0,b:0,g:0},ns=new Pi,CM=new zt;function RM(s,e,t,r,a,l,u){const d=new St(0);let f=l===!0?0:1,p,g,x=null,y=0,S=null;function T(I){let P=I.isScene===!0?I.background:null;return P&&P.isTexture&&(P=(I.backgroundBlurriness>0?t:e).get(P)),P}function w(I){let P=!1;const C=T(I);C===null?_(d,f):C&&C.isColor&&(_(C,1),P=!0);const j=s.xr.getEnvironmentBlendMode();j==="additive"?r.buffers.color.setClear(0,0,0,1,u):j==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(I,P){const C=T(P);C&&(C.isCubeTexture||C.mapping===uc)?(g===void 0&&(g=new li(new mo(1,1,1),new Fr({name:"BackgroundCubeMaterial",uniforms:da(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(j,L,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),ns.copy(P.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),g.material.uniforms.envMap.value=C,g.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(CM.makeRotationFromEuler(ns)),g.material.toneMapped=Ct.getTransfer(C.colorSpace)!==Ut,(x!==C||y!==C.version||S!==s.toneMapping)&&(g.material.needsUpdate=!0,x=C,y=C.version,S=s.toneMapping),g.layers.enableAll(),I.unshift(g,g.geometry,g.material,0,0,null)):C&&C.isTexture&&(p===void 0&&(p=new li(new pc(2,2),new Fr({name:"BackgroundMaterial",uniforms:da(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ur,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.toneMapped=Ct.getTransfer(C.colorSpace)!==Ut,C.matrixAutoUpdate===!0&&C.updateMatrix(),p.material.uniforms.uvTransform.value.copy(C.matrix),(x!==C||y!==C.version||S!==s.toneMapping)&&(p.material.needsUpdate=!0,x=C,y=C.version,S=s.toneMapping),p.layers.enableAll(),I.unshift(p,p.geometry,p.material,0,0,null))}function _(I,P){I.getRGB(Bl,A_(s)),r.buffers.color.setClear(Bl.r,Bl.g,Bl.b,P,u)}return{getClearColor:function(){return d},setClearColor:function(I,P=1){d.set(I),f=P,_(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(I){f=I,_(d,f)},render:w,addToRenderList:M}}function NM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=y(null);let l=a,u=!1;function d(A,F,D,X,Q){let Y=!1;const H=x(X,D,F);l!==H&&(l=H,p(l.object)),Y=S(A,X,D,Q),Y&&T(A,X,D,Q),Q!==null&&e.update(Q,s.ELEMENT_ARRAY_BUFFER),(Y||u)&&(u=!1,C(A,F,D,X),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function f(){return s.createVertexArray()}function p(A){return s.bindVertexArray(A)}function g(A){return s.deleteVertexArray(A)}function x(A,F,D){const X=D.wireframe===!0;let Q=r[A.id];Q===void 0&&(Q={},r[A.id]=Q);let Y=Q[F.id];Y===void 0&&(Y={},Q[F.id]=Y);let H=Y[X];return H===void 0&&(H=y(f()),Y[X]=H),H}function y(A){const F=[],D=[],X=[];for(let Q=0;Q<t;Q++)F[Q]=0,D[Q]=0,X[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:X,object:A,attributes:{},index:null}}function S(A,F,D,X){const Q=l.attributes,Y=F.attributes;let H=0;const ue=D.getAttributes();for(const V in ue)if(ue[V].location>=0){const re=Q[V];let B=Y[V];if(B===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(B=A.instanceColor)),re===void 0||re.attribute!==B||B&&re.data!==B.data)return!0;H++}return l.attributesNum!==H||l.index!==X}function T(A,F,D,X){const Q={},Y=F.attributes;let H=0;const ue=D.getAttributes();for(const V in ue)if(ue[V].location>=0){let re=Y[V];re===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(re=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(re=A.instanceColor));const B={};B.attribute=re,re&&re.data&&(B.data=re.data),Q[V]=B,H++}l.attributes=Q,l.attributesNum=H,l.index=X}function w(){const A=l.newAttributes;for(let F=0,D=A.length;F<D;F++)A[F]=0}function M(A){_(A,0)}function _(A,F){const D=l.newAttributes,X=l.enabledAttributes,Q=l.attributeDivisors;D[A]=1,X[A]===0&&(s.enableVertexAttribArray(A),X[A]=1),Q[A]!==F&&(s.vertexAttribDivisor(A,F),Q[A]=F)}function I(){const A=l.newAttributes,F=l.enabledAttributes;for(let D=0,X=F.length;D<X;D++)F[D]!==A[D]&&(s.disableVertexAttribArray(D),F[D]=0)}function P(A,F,D,X,Q,Y,H){H===!0?s.vertexAttribIPointer(A,F,D,Q,Y):s.vertexAttribPointer(A,F,D,X,Q,Y)}function C(A,F,D,X){w();const Q=X.attributes,Y=D.getAttributes(),H=F.defaultAttributeValues;for(const ue in Y){const V=Y[ue];if(V.location>=0){let ae=Q[ue];if(ae===void 0&&(ue==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),ue==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor)),ae!==void 0){const re=ae.normalized,B=ae.itemSize,ee=e.get(ae);if(ee===void 0)continue;const Ne=ee.buffer,ie=ee.type,fe=ee.bytesPerElement,Se=ie===s.INT||ie===s.UNSIGNED_INT||ae.gpuType===Rh;if(ae.isInterleavedBufferAttribute){const _e=ae.data,Ce=_e.stride,Ie=ae.offset;if(_e.isInstancedInterleavedBuffer){for(let he=0;he<V.locationSize;he++)_(V.location+he,_e.meshPerAttribute);A.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let he=0;he<V.locationSize;he++)M(V.location+he);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let he=0;he<V.locationSize;he++)P(V.location+he,B/V.locationSize,ie,re,Ce*fe,(Ie+B/V.locationSize*he)*fe,Se)}else{if(ae.isInstancedBufferAttribute){for(let _e=0;_e<V.locationSize;_e++)_(V.location+_e,ae.meshPerAttribute);A.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let _e=0;_e<V.locationSize;_e++)M(V.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let _e=0;_e<V.locationSize;_e++)P(V.location+_e,B/V.locationSize,ie,re,B*fe,B/V.locationSize*_e*fe,Se)}}else if(H!==void 0){const re=H[ue];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(V.location,re);break;case 3:s.vertexAttrib3fv(V.location,re);break;case 4:s.vertexAttrib4fv(V.location,re);break;default:s.vertexAttrib1fv(V.location,re)}}}}I()}function j(){O();for(const A in r){const F=r[A];for(const D in F){const X=F[D];for(const Q in X)g(X[Q].object),delete X[Q];delete F[D]}delete r[A]}}function L(A){if(r[A.id]===void 0)return;const F=r[A.id];for(const D in F){const X=F[D];for(const Q in X)g(X[Q].object),delete X[Q];delete F[D]}delete r[A.id]}function k(A){for(const F in r){const D=r[F];if(D[A.id]===void 0)continue;const X=D[A.id];for(const Q in X)g(X[Q].object),delete X[Q];delete D[A.id]}}function O(){E(),u=!0,l!==a&&(l=a,p(l.object))}function E(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:O,resetDefaultState:E,dispose:j,releaseStatesOfGeometry:L,releaseStatesOfProgram:k,initAttributes:w,enableAttribute:M,disableUnusedAttributes:I}}function PM(s,e,t){let r;function a(p){r=p}function l(p,g){s.drawArrays(r,p,g),t.update(g,r,1)}function u(p,g,x){x!==0&&(s.drawArraysInstanced(r,p,g,x),t.update(g,r,x))}function d(p,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,g,0,x);let S=0;for(let T=0;T<x;T++)S+=g[T];t.update(S,r,1)}function f(p,g,x,y){if(x===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let T=0;T<p.length;T++)u(p[T],g[T],y[T]);else{S.multiDrawArraysInstancedWEBGL(r,p,0,g,0,y,0,x);let T=0;for(let w=0;w<x;w++)T+=g[w]*y[w];t.update(T,r,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function LM(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(k){return!(k!==oi&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(k){const O=k===fo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==tr&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==Qi&&!O)}function f(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const g=f(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const x=t.logarithmicDepthBuffer===!0,y=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),I=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),j=T>0,L=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:x,reverseDepthBuffer:y,maxTextures:S,maxVertexTextures:T,maxTextureSize:w,maxCubemapSize:M,maxAttributes:_,maxVertexUniforms:I,maxVaryings:P,maxFragmentUniforms:C,vertexTextures:j,maxSamples:L}}function DM(s){const e=this;let t=null,r=0,a=!1,l=!1;const u=new Ki,d=new pt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(x,y){const S=x.length!==0||y||r!==0||a;return a=y,r=x.length,S},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,y){t=g(x,y,0)},this.setState=function(x,y,S){const T=x.clippingPlanes,w=x.clipIntersection,M=x.clipShadows,_=s.get(x);if(!a||T===null||T.length===0||l&&!M)l?g(null):p();else{const I=l?0:r,P=I*4;let C=_.clippingState||null;f.value=C,C=g(T,y,P,S);for(let j=0;j!==P;++j)C[j]=t[j];_.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=I}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(x,y,S,T){const w=x!==null?x.length:0;let M=null;if(w!==0){if(M=f.value,T!==!0||M===null){const _=S+w*4,I=y.matrixWorldInverse;d.getNormalMatrix(I),(M===null||M.length<_)&&(M=new Float32Array(_));for(let P=0,C=S;P!==w;++P,C+=4)u.copy(x[P]).applyMatrix4(I,d),u.normal.toArray(M,C),M[C+3]=u.constant}f.value=M,f.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,M}}function IM(s){let e=new WeakMap;function t(u,d){return d===$d?u.mapping=oa:d===qd&&(u.mapping=la),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===$d||d===qd)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const p=new Wy(f.height);return p.fromEquirectangularTexture(s,u),e.set(u,p),u.addEventListener("dispose",a),t(p.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class P_ extends C_{constructor(e=-1,t=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=a+t,f=a-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,d-=g*this.view.offsetY,f=d-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Qs=4,Qm=[.125,.215,.35,.446,.526,.582],os=20,yd=new P_,Jm=new St;let Sd=null,Md=0,Ed=0,wd=!1;const ss=(1+Math.sqrt(5))/2,Ys=1/ss,eg=[new J(-ss,Ys,0),new J(ss,Ys,0),new J(-Ys,0,ss),new J(Ys,0,ss),new J(0,ss,-Ys),new J(0,ss,Ys),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class tg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){Sd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Ed=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ig(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sd,Md,Ed),this._renderer.xr.enabled=wd,e.scissorTest=!1,jl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===oa||e.mapping===la?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Ed=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:fo,format:oi,colorSpace:ha,depthBuffer:!1},a=ng(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ng(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=UM(l)),this._blurMaterial=kM(l,e,t)}return a}_compileMaterial(e){const t=new li(this._lodPlanes[0],e);this._renderer.compile(t,yd)}_sceneToCubeUV(e,t,r,a){const d=new si(90,1,t,r),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,y=g.toneMapping;g.getClearColor(Jm),g.toneMapping=Ir,g.autoClear=!1;const S=new Oh({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),T=new li(new mo,S);let w=!1;const M=e.background;M?M.isColor&&(S.color.copy(M),e.background=null,w=!0):(S.color.copy(Jm),w=!0);for(let _=0;_<6;_++){const I=_%3;I===0?(d.up.set(0,f[_],0),d.lookAt(p[_],0,0)):I===1?(d.up.set(0,0,f[_]),d.lookAt(0,p[_],0)):(d.up.set(0,f[_],0),d.lookAt(0,0,p[_]));const P=this._cubeSize;jl(a,I*P,_>2?P:0,P,P),g.setRenderTarget(a),w&&g.render(T,d),g.render(e,d)}T.geometry.dispose(),T.material.dispose(),g.toneMapping=y,g.autoClear=x,e.background=M}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===oa||e.mapping===la;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ig());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new li(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const f=this._cubeSize;jl(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(u,yd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=eg[(a-l-1)%eg.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,a,"latitudinal",l),this._halfBlur(u,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,u,d){const f=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,x=new li(this._lodPlanes[a],p),y=p.uniforms,S=this._sizeLods[r]-1,T=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*os-1),w=l/T,M=isFinite(l)?1+Math.floor(g*w):os;M>os&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${os}`);const _=[];let I=0;for(let k=0;k<os;++k){const O=k/w,E=Math.exp(-O*O/2);_.push(E),k===0?I+=E:k<M&&(I+=2*E)}for(let k=0;k<_.length;k++)_[k]=_[k]/I;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=_,y.latitudinal.value=u==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:P}=this;y.dTheta.value=T,y.mipInt.value=P-r;const C=this._sizeLods[a],j=3*C*(a>P-Qs?a-P+Qs:0),L=4*(this._cubeSize-C);jl(t,j,L,3*C,2*C),f.setRenderTarget(t),f.render(x,yd)}}function UM(s){const e=[],t=[],r=[];let a=s;const l=s-Qs+1+Qm.length;for(let u=0;u<l;u++){const d=Math.pow(2,a);t.push(d);let f=1/d;u>s-Qs?f=Qm[u-s+Qs-1]:u===0&&(f=0),r.push(f);const p=1/(d-2),g=-p,x=1+p,y=[g,g,x,g,x,x,g,g,x,x,g,x],S=6,T=6,w=3,M=2,_=1,I=new Float32Array(w*T*S),P=new Float32Array(M*T*S),C=new Float32Array(_*T*S);for(let L=0;L<S;L++){const k=L%3*2/3-1,O=L>2?0:-1,E=[k,O,0,k+2/3,O,0,k+2/3,O+1,0,k,O,0,k+2/3,O+1,0,k,O+1,0];I.set(E,w*T*L),P.set(y,M*T*L);const A=[L,L,L,L,L,L];C.set(A,_*T*L)}const j=new Bn;j.setAttribute("position",new Ht(I,w)),j.setAttribute("uv",new Ht(P,M)),j.setAttribute("faceIndex",new Ht(C,_)),e.push(j),a>Qs&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function ng(s,e,t){const r=new us(s,e,t);return r.texture.mapping=uc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function jl(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function kM(s,e,t){const r=new Float32Array(os),a=new J(0,1,0);return new Fr({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function ig(){return new Fr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function rg(){return new Fr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function Bh(){return`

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
	`}function FM(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const f=d.mapping,p=f===$d||f===qd,g=f===oa||f===la;if(p||g){let x=e.get(d);const y=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return t===null&&(t=new tg(s)),x=p?t.fromEquirectangular(d,x):t.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{const S=d.image;return p&&S&&S.height>0||g&&S&&a(S)?(t===null&&(t=new tg(s)),x=p?t.fromEquirectangular(d):t.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",l),x.texture):null}}}return d}function a(d){let f=0;const p=6;for(let g=0;g<p;g++)d[g]!==void 0&&f++;return f===p}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function OM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&to("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function zM(s,e,t,r){const a={},l=new WeakMap;function u(x){const y=x.target;y.index!==null&&e.remove(y.index);for(const T in y.attributes)e.remove(y.attributes[T]);for(const T in y.morphAttributes){const w=y.morphAttributes[T];for(let M=0,_=w.length;M<_;M++)e.remove(w[M])}y.removeEventListener("dispose",u),delete a[y.id];const S=l.get(y);S&&(e.remove(S),l.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function d(x,y){return a[y.id]===!0||(y.addEventListener("dispose",u),a[y.id]=!0,t.memory.geometries++),y}function f(x){const y=x.attributes;for(const T in y)e.update(y[T],s.ARRAY_BUFFER);const S=x.morphAttributes;for(const T in S){const w=S[T];for(let M=0,_=w.length;M<_;M++)e.update(w[M],s.ARRAY_BUFFER)}}function p(x){const y=[],S=x.index,T=x.attributes.position;let w=0;if(S!==null){const I=S.array;w=S.version;for(let P=0,C=I.length;P<C;P+=3){const j=I[P+0],L=I[P+1],k=I[P+2];y.push(j,L,L,k,k,j)}}else if(T!==void 0){const I=T.array;w=T.version;for(let P=0,C=I.length/3-1;P<C;P+=3){const j=P+0,L=P+1,k=P+2;y.push(j,L,L,k,k,j)}}else return;const M=new(M_(y)?b_:T_)(y,1);M.version=w;const _=l.get(x);_&&e.remove(_),l.set(x,M)}function g(x){const y=l.get(x);if(y){const S=x.index;S!==null&&y.version<S.version&&p(x)}else p(x);return l.get(x)}return{get:d,update:f,getWireframeAttribute:g}}function BM(s,e,t){let r;function a(y){r=y}let l,u;function d(y){l=y.type,u=y.bytesPerElement}function f(y,S){s.drawElements(r,S,l,y*u),t.update(S,r,1)}function p(y,S,T){T!==0&&(s.drawElementsInstanced(r,S,l,y*u,T),t.update(S,r,T))}function g(y,S,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,y,0,T);let M=0;for(let _=0;_<T;_++)M+=S[_];t.update(M,r,1)}function x(y,S,T,w){if(T===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let _=0;_<y.length;_++)p(y[_]/u,S[_],w[_]);else{M.multiDrawElementsInstancedWEBGL(r,S,0,l,y,0,w,0,T);let _=0;for(let I=0;I<T;I++)_+=S[I]*w[I];t.update(_,r,1)}}this.setMode=a,this.setIndex=d,this.render=f,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=x}function jM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function VM(s,e,t){const r=new WeakMap,a=new qt;function l(u,d,f){const p=u.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,x=g!==void 0?g.length:0;let y=r.get(d);if(y===void 0||y.count!==x){let E=function(){k.dispose(),r.delete(d),d.removeEventListener("dispose",E)};y!==void 0&&y.texture.dispose();const S=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,w=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],_=d.morphAttributes.normal||[],I=d.morphAttributes.color||[];let P=0;S===!0&&(P=1),T===!0&&(P=2),w===!0&&(P=3);let C=d.attributes.position.count*P,j=1;C>e.maxTextureSize&&(j=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const L=new Float32Array(C*j*4*x),k=new E_(L,C,j,x);k.type=Qi,k.needsUpdate=!0;const O=P*4;for(let A=0;A<x;A++){const F=M[A],D=_[A],X=I[A],Q=C*j*4*A;for(let Y=0;Y<F.count;Y++){const H=Y*O;S===!0&&(a.fromBufferAttribute(F,Y),L[Q+H+0]=a.x,L[Q+H+1]=a.y,L[Q+H+2]=a.z,L[Q+H+3]=0),T===!0&&(a.fromBufferAttribute(D,Y),L[Q+H+4]=a.x,L[Q+H+5]=a.y,L[Q+H+6]=a.z,L[Q+H+7]=0),w===!0&&(a.fromBufferAttribute(X,Y),L[Q+H+8]=a.x,L[Q+H+9]=a.y,L[Q+H+10]=a.z,L[Q+H+11]=X.itemSize===4?a.w:1)}}y={count:x,texture:k,size:new ft(C,j)},r.set(d,y),d.addEventListener("dispose",E)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let S=0;for(let w=0;w<p.length;w++)S+=p[w];const T=d.morphTargetsRelative?1:1-S;f.getUniforms().setValue(s,"morphTargetBaseInfluence",T),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:l}}function HM(s,e,t,r){let a=new WeakMap;function l(f){const p=r.render.frame,g=f.geometry,x=e.get(f,g);if(a.get(x)!==p&&(e.update(x),a.set(x,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),a.get(f)!==p&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),a.set(f,p))),f.isSkinnedMesh){const y=f.skeleton;a.get(y)!==p&&(y.update(),a.set(y,p))}return x}function u(){a=new WeakMap}function d(f){const p=f.target;p.removeEventListener("dispose",d),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}class L_ extends Rn{constructor(e,t,r,a,l,u,d,f,p,g=na){if(g!==na&&g!==ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===na&&(r=cs),r===void 0&&g===ua&&(r=ca),super(null,a,l,u,d,f,g,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:ci,this.minFilter=f!==void 0?f:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const D_=new Rn,sg=new L_(1,1),I_=new E_,U_=new Ry,k_=new R_,ag=[],og=[],lg=new Float32Array(16),cg=new Float32Array(9),ug=new Float32Array(4);function ma(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=ag[a];if(l===void 0&&(l=new Float32Array(a),ag[a]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function rn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function sn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function mc(s,e){let t=og[e];t===void 0&&(t=new Int32Array(e),og[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function GM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function WM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2fv(this.addr,e),sn(t,e)}}function XM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;s.uniform3fv(this.addr,e),sn(t,e)}}function $M(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4fv(this.addr,e),sn(t,e)}}function qM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;ug.set(r),s.uniformMatrix2fv(this.addr,!1,ug),sn(t,r)}}function YM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;cg.set(r),s.uniformMatrix3fv(this.addr,!1,cg),sn(t,r)}}function KM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;lg.set(r),s.uniformMatrix4fv(this.addr,!1,lg),sn(t,r)}}function ZM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function QM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2iv(this.addr,e),sn(t,e)}}function JM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3iv(this.addr,e),sn(t,e)}}function eE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4iv(this.addr,e),sn(t,e)}}function tE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function nE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2uiv(this.addr,e),sn(t,e)}}function iE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3uiv(this.addr,e),sn(t,e)}}function rE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4uiv(this.addr,e),sn(t,e)}}function sE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(sg.compareFunction=S_,l=sg):l=D_,t.setTexture2D(e||l,a)}function aE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||U_,a)}function oE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||k_,a)}function lE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||I_,a)}function cE(s){switch(s){case 5126:return GM;case 35664:return WM;case 35665:return XM;case 35666:return $M;case 35674:return qM;case 35675:return YM;case 35676:return KM;case 5124:case 35670:return ZM;case 35667:case 35671:return QM;case 35668:case 35672:return JM;case 35669:case 35673:return eE;case 5125:return tE;case 36294:return nE;case 36295:return iE;case 36296:return rE;case 35678:case 36198:case 36298:case 36306:case 35682:return sE;case 35679:case 36299:case 36307:return aE;case 35680:case 36300:case 36308:case 36293:return oE;case 36289:case 36303:case 36311:case 36292:return lE}}function uE(s,e){s.uniform1fv(this.addr,e)}function dE(s,e){const t=ma(e,this.size,2);s.uniform2fv(this.addr,t)}function hE(s,e){const t=ma(e,this.size,3);s.uniform3fv(this.addr,t)}function fE(s,e){const t=ma(e,this.size,4);s.uniform4fv(this.addr,t)}function pE(s,e){const t=ma(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function mE(s,e){const t=ma(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function gE(s,e){const t=ma(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function _E(s,e){s.uniform1iv(this.addr,e)}function xE(s,e){s.uniform2iv(this.addr,e)}function vE(s,e){s.uniform3iv(this.addr,e)}function yE(s,e){s.uniform4iv(this.addr,e)}function SE(s,e){s.uniform1uiv(this.addr,e)}function ME(s,e){s.uniform2uiv(this.addr,e)}function EE(s,e){s.uniform3uiv(this.addr,e)}function wE(s,e){s.uniform4uiv(this.addr,e)}function TE(s,e,t){const r=this.cache,a=e.length,l=mc(t,a);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||D_,l[u])}function bE(s,e,t){const r=this.cache,a=e.length,l=mc(t,a);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||U_,l[u])}function AE(s,e,t){const r=this.cache,a=e.length,l=mc(t,a);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||k_,l[u])}function CE(s,e,t){const r=this.cache,a=e.length,l=mc(t,a);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||I_,l[u])}function RE(s){switch(s){case 5126:return uE;case 35664:return dE;case 35665:return hE;case 35666:return fE;case 35674:return pE;case 35675:return mE;case 35676:return gE;case 5124:case 35670:return _E;case 35667:case 35671:return xE;case 35668:case 35672:return vE;case 35669:case 35673:return yE;case 5125:return SE;case 36294:return ME;case 36295:return EE;case 36296:return wE;case 35678:case 36198:case 36298:case 36306:case 35682:return TE;case 35679:case 36299:case 36307:return bE;case 35680:case 36300:case 36308:case 36293:return AE;case 36289:case 36303:case 36311:case 36292:return CE}}class NE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=cE(t.type)}}class PE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=RE(t.type)}}class LE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const Td=/(\w+)(\])?(\[|\.)?/g;function dg(s,e){s.seq.push(e),s.map[e.id]=e}function DE(s,e,t){const r=s.name,a=r.length;for(Td.lastIndex=0;;){const l=Td.exec(r),u=Td.lastIndex;let d=l[1];const f=l[2]==="]",p=l[3];if(f&&(d=d|0),p===void 0||p==="["&&u+2===a){dg(t,p===void 0?new NE(d,s,e):new PE(d,s,e));break}else{let x=t.map[d];x===void 0&&(x=new LE(d),dg(t,x)),t=x}}}class Ql{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);DE(l,u,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,u=t.length;l!==u;++l){const d=t[l],f=r[d.id];f.needsUpdate!==!1&&d.setValue(e,f.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&r.push(u)}return r}}function hg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const IE=37297;let UE=0;function kE(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const fg=new pt;function FE(s){Ct._getMatrix(fg,Ct.workingColorSpace,s);const e=`mat3( ${fg.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(s)){case dc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function pg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+kE(s.getShaderSource(e),u)}else return a}function OE(s,e){const t=FE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zE(s,e){let t;switch(e){case jv:t="Linear";break;case Vv:t="Reinhard";break;case Hv:t="Cineon";break;case o_:t="ACESFilmic";break;case Wv:t="AgX";break;case Xv:t="Neutral";break;case Gv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vl=new J;function BE(){Ct.getLuminanceCoefficients(Vl);const s=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function VE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function HE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function no(s){return s!==""}function mg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const GE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(s){return s.replace(GE,XE)}const WE=new Map;function XE(s,e){let t=gt[e];if(t===void 0){const r=WE.get(e);if(r!==void 0)t=gt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Sh(t)}const $E=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _g(s){return s.replace($E,qE)}function qE(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function xg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function YE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===s_?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===yv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yi&&(e="SHADOWMAP_TYPE_VSM"),e}function KE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case oa:case la:e="ENVMAP_TYPE_CUBE";break;case uc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ZE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case la:e="ENVMAP_MODE_REFRACTION";break}return e}function QE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case a_:e="ENVMAP_BLENDING_MULTIPLY";break;case zv:e="ENVMAP_BLENDING_MIX";break;case Bv:e="ENVMAP_BLENDING_ADD";break}return e}function JE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function ew(s,e,t,r){const a=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const f=YE(t),p=KE(t),g=ZE(t),x=QE(t),y=JE(t),S=jE(t),T=VE(l),w=a.createProgram();let M,_,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(no).join(`
`),M.length>0&&(M+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(no).join(`
`),_.length>0&&(_+=`
`)):(M=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),_=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMap?"#define "+x:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ir?"#define TONE_MAPPING":"",t.toneMapping!==Ir?gt.tonemapping_pars_fragment:"",t.toneMapping!==Ir?zE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,OE("linearToOutputTexel",t.outputColorSpace),BE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),u=Sh(u),u=mg(u,t),u=gg(u,t),d=Sh(d),d=mg(d,t),d=gg(d,t),u=_g(u),d=_g(d),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",t.glslVersion===Nm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const P=I+M+u,C=I+_+d,j=hg(a,a.VERTEX_SHADER,P),L=hg(a,a.FRAGMENT_SHADER,C);a.attachShader(w,j),a.attachShader(w,L),t.index0AttributeName!==void 0?a.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function k(F){if(s.debug.checkShaderErrors){const D=a.getProgramInfoLog(w).trim(),X=a.getShaderInfoLog(j).trim(),Q=a.getShaderInfoLog(L).trim();let Y=!0,H=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,j,L);else{const ue=pg(a,j,"vertex"),V=pg(a,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+ue+`
`+V)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(X===""||Q==="")&&(H=!1);H&&(F.diagnostics={runnable:Y,programLog:D,vertexShader:{log:X,prefix:M},fragmentShader:{log:Q,prefix:_}})}a.deleteShader(j),a.deleteShader(L),O=new Ql(a,w),E=HE(a,w)}let O;this.getUniforms=function(){return O===void 0&&k(this),O};let E;this.getAttributes=function(){return E===void 0&&k(this),E};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(w,IE)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=UE++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=j,this.fragmentShader=L,this}let tw=0;class nw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new iw(e),t.set(e,r)),r}}class iw{constructor(e){this.id=tw++,this.code=e,this.usedTimes=0}}function rw(s,e,t,r,a,l,u){const d=new Fh,f=new nw,p=new Set,g=[],x=a.logarithmicDepthBuffer,y=a.vertexTextures;let S=a.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(E){return p.add(E),E===0?"uv":`uv${E}`}function M(E,A,F,D,X){const Q=D.fog,Y=X.geometry,H=E.isMeshStandardMaterial?D.environment:null,ue=(E.isMeshStandardMaterial?t:e).get(E.envMap||H),V=ue&&ue.mapping===uc?ue.image.height:null,ae=T[E.type];E.precision!==null&&(S=a.getMaxPrecision(E.precision),S!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",S,"instead."));const re=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,B=re!==void 0?re.length:0;let ee=0;Y.morphAttributes.position!==void 0&&(ee=1),Y.morphAttributes.normal!==void 0&&(ee=2),Y.morphAttributes.color!==void 0&&(ee=3);let Ne,ie,fe,Se;if(ae){const Tt=Ni[ae];Ne=Tt.vertexShader,ie=Tt.fragmentShader}else Ne=E.vertexShader,ie=E.fragmentShader,f.update(E),fe=f.getVertexShaderID(E),Se=f.getFragmentShaderID(E);const _e=s.getRenderTarget(),Ce=s.state.buffers.depth.getReversed(),Ie=X.isInstancedMesh===!0,he=X.isBatchedMesh===!0,Re=!!E.map,ze=!!E.matcap,Ue=!!ue,W=!!E.aoMap,mt=!!E.lightMap,et=!!E.bumpMap,rt=!!E.normalMap,qe=!!E.displacementMap,xt=!!E.emissiveMap,We=!!E.metalnessMap,U=!!E.roughnessMap,R=E.anisotropy>0,se=E.clearcoat>0,ge=E.dispersion>0,ve=E.iridescence>0,pe=E.sheen>0,Ye=E.transmission>0,Pe=R&&!!E.anisotropyMap,Be=se&&!!E.clearcoatMap,_t=se&&!!E.clearcoatNormalMap,Ee=se&&!!E.clearcoatRoughnessMap,Ve=ve&&!!E.iridescenceMap,it=ve&&!!E.iridescenceThicknessMap,at=pe&&!!E.sheenColorMap,He=pe&&!!E.sheenRoughnessMap,vt=!!E.specularMap,ut=!!E.specularColorMap,Dt=!!E.specularIntensityMap,q=Ye&&!!E.transmissionMap,Le=Ye&&!!E.thicknessMap,de=!!E.gradientMap,me=!!E.alphaMap,Fe=E.alphaTest>0,ke=!!E.alphaHash,dt=!!E.extensions;let Bt=Ir;E.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Bt=s.toneMapping);const Qt={shaderID:ae,shaderType:E.type,shaderName:E.name,vertexShader:Ne,fragmentShader:ie,defines:E.defines,customVertexShaderID:fe,customFragmentShaderID:Se,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:S,batching:he,batchingColor:he&&X._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&X.instanceColor!==null,instancingMorph:Ie&&X.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:ha,alphaToCoverage:!!E.alphaToCoverage,map:Re,matcap:ze,envMap:Ue,envMapMode:Ue&&ue.mapping,envMapCubeUVHeight:V,aoMap:W,lightMap:mt,bumpMap:et,normalMap:rt,displacementMap:y&&qe,emissiveMap:xt,normalMapObjectSpace:rt&&E.normalMapType===Zv,normalMapTangentSpace:rt&&E.normalMapType===y_,metalnessMap:We,roughnessMap:U,anisotropy:R,anisotropyMap:Pe,clearcoat:se,clearcoatMap:Be,clearcoatNormalMap:_t,clearcoatRoughnessMap:Ee,dispersion:ge,iridescence:ve,iridescenceMap:Ve,iridescenceThicknessMap:it,sheen:pe,sheenColorMap:at,sheenRoughnessMap:He,specularMap:vt,specularColorMap:ut,specularIntensityMap:Dt,transmission:Ye,transmissionMap:q,thicknessMap:Le,gradientMap:de,opaque:E.transparent===!1&&E.blending===ta&&E.alphaToCoverage===!1,alphaMap:me,alphaTest:Fe,alphaHash:ke,combine:E.combine,mapUv:Re&&w(E.map.channel),aoMapUv:W&&w(E.aoMap.channel),lightMapUv:mt&&w(E.lightMap.channel),bumpMapUv:et&&w(E.bumpMap.channel),normalMapUv:rt&&w(E.normalMap.channel),displacementMapUv:qe&&w(E.displacementMap.channel),emissiveMapUv:xt&&w(E.emissiveMap.channel),metalnessMapUv:We&&w(E.metalnessMap.channel),roughnessMapUv:U&&w(E.roughnessMap.channel),anisotropyMapUv:Pe&&w(E.anisotropyMap.channel),clearcoatMapUv:Be&&w(E.clearcoatMap.channel),clearcoatNormalMapUv:_t&&w(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&w(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&w(E.iridescenceMap.channel),iridescenceThicknessMapUv:it&&w(E.iridescenceThicknessMap.channel),sheenColorMapUv:at&&w(E.sheenColorMap.channel),sheenRoughnessMapUv:He&&w(E.sheenRoughnessMap.channel),specularMapUv:vt&&w(E.specularMap.channel),specularColorMapUv:ut&&w(E.specularColorMap.channel),specularIntensityMapUv:Dt&&w(E.specularIntensityMap.channel),transmissionMapUv:q&&w(E.transmissionMap.channel),thicknessMapUv:Le&&w(E.thicknessMap.channel),alphaMapUv:me&&w(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(rt||R),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Y.attributes.uv&&(Re||me),fog:!!Q,useFog:E.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:x,reverseDepthBuffer:Ce,skinning:X.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:ee,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Re&&E.map.isVideoTexture===!0&&Ct.getTransfer(E.map.colorSpace)===Ut,decodeVideoTextureEmissive:xt&&E.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(E.emissiveMap.colorSpace)===Ut,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ai,flipSided:E.side===zn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:dt&&E.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&E.extensions.multiDraw===!0||he)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Qt.vertexUv1s=p.has(1),Qt.vertexUv2s=p.has(2),Qt.vertexUv3s=p.has(3),p.clear(),Qt}function _(E){const A=[];if(E.shaderID?A.push(E.shaderID):(A.push(E.customVertexShaderID),A.push(E.customFragmentShaderID)),E.defines!==void 0)for(const F in E.defines)A.push(F),A.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(I(A,E),P(A,E),A.push(s.outputColorSpace)),A.push(E.customProgramCacheKey),A.join()}function I(E,A){E.push(A.precision),E.push(A.outputColorSpace),E.push(A.envMapMode),E.push(A.envMapCubeUVHeight),E.push(A.mapUv),E.push(A.alphaMapUv),E.push(A.lightMapUv),E.push(A.aoMapUv),E.push(A.bumpMapUv),E.push(A.normalMapUv),E.push(A.displacementMapUv),E.push(A.emissiveMapUv),E.push(A.metalnessMapUv),E.push(A.roughnessMapUv),E.push(A.anisotropyMapUv),E.push(A.clearcoatMapUv),E.push(A.clearcoatNormalMapUv),E.push(A.clearcoatRoughnessMapUv),E.push(A.iridescenceMapUv),E.push(A.iridescenceThicknessMapUv),E.push(A.sheenColorMapUv),E.push(A.sheenRoughnessMapUv),E.push(A.specularMapUv),E.push(A.specularColorMapUv),E.push(A.specularIntensityMapUv),E.push(A.transmissionMapUv),E.push(A.thicknessMapUv),E.push(A.combine),E.push(A.fogExp2),E.push(A.sizeAttenuation),E.push(A.morphTargetsCount),E.push(A.morphAttributeCount),E.push(A.numDirLights),E.push(A.numPointLights),E.push(A.numSpotLights),E.push(A.numSpotLightMaps),E.push(A.numHemiLights),E.push(A.numRectAreaLights),E.push(A.numDirLightShadows),E.push(A.numPointLightShadows),E.push(A.numSpotLightShadows),E.push(A.numSpotLightShadowsWithMaps),E.push(A.numLightProbes),E.push(A.shadowMapType),E.push(A.toneMapping),E.push(A.numClippingPlanes),E.push(A.numClipIntersection),E.push(A.depthPacking)}function P(E,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),E.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),E.push(d.mask)}function C(E){const A=T[E.type];let F;if(A){const D=Ni[A];F=jy.clone(D.uniforms)}else F=E.uniforms;return F}function j(E,A){let F;for(let D=0,X=g.length;D<X;D++){const Q=g[D];if(Q.cacheKey===A){F=Q,++F.usedTimes;break}}return F===void 0&&(F=new ew(s,A,E,l),g.push(F)),F}function L(E){if(--E.usedTimes===0){const A=g.indexOf(E);g[A]=g[g.length-1],g.pop(),E.destroy()}}function k(E){f.remove(E)}function O(){f.dispose()}return{getParameters:M,getProgramCacheKey:_,getUniforms:C,acquireProgram:j,releaseProgram:L,releaseShaderCache:k,programs:g,dispose:O}}function sw(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function a(u,d,f){s.get(u)[d]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function aw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function vg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function yg(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function u(x,y,S,T,w,M){let _=s[e];return _===void 0?(_={id:x.id,object:x,geometry:y,material:S,groupOrder:T,renderOrder:x.renderOrder,z:w,group:M},s[e]=_):(_.id=x.id,_.object=x,_.geometry=y,_.material=S,_.groupOrder=T,_.renderOrder=x.renderOrder,_.z=w,_.group=M),e++,_}function d(x,y,S,T,w,M){const _=u(x,y,S,T,w,M);S.transmission>0?r.push(_):S.transparent===!0?a.push(_):t.push(_)}function f(x,y,S,T,w,M){const _=u(x,y,S,T,w,M);S.transmission>0?r.unshift(_):S.transparent===!0?a.unshift(_):t.unshift(_)}function p(x,y){t.length>1&&t.sort(x||aw),r.length>1&&r.sort(y||vg),a.length>1&&a.sort(y||vg)}function g(){for(let x=e,y=s.length;x<y;x++){const S=s[x];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:f,finish:g,sort:p}}function ow(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new yg,s.set(r,[u])):a>=l.length?(u=new yg,l.push(u)):u=l[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function lw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new St};break;case"SpotLight":t={position:new J,direction:new J,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new J,halfWidth:new J,halfHeight:new J};break}return s[e.id]=t,t}}}function cw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let uw=0;function dw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function hw(s){const e=new lw,t=cw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new J);const a=new J,l=new zt,u=new zt;function d(p){let g=0,x=0,y=0;for(let E=0;E<9;E++)r.probe[E].set(0,0,0);let S=0,T=0,w=0,M=0,_=0,I=0,P=0,C=0,j=0,L=0,k=0;p.sort(dw);for(let E=0,A=p.length;E<A;E++){const F=p[E],D=F.color,X=F.intensity,Q=F.distance,Y=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)g+=D.r*X,x+=D.g*X,y+=D.b*X;else if(F.isLightProbe){for(let H=0;H<9;H++)r.probe[H].addScaledVector(F.sh.coefficients[H],X);k++}else if(F.isDirectionalLight){const H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ue=F.shadow,V=t.get(F);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,r.directionalShadow[S]=V,r.directionalShadowMap[S]=Y,r.directionalShadowMatrix[S]=F.shadow.matrix,I++}r.directional[S]=H,S++}else if(F.isSpotLight){const H=e.get(F);H.position.setFromMatrixPosition(F.matrixWorld),H.color.copy(D).multiplyScalar(X),H.distance=Q,H.coneCos=Math.cos(F.angle),H.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),H.decay=F.decay,r.spot[w]=H;const ue=F.shadow;if(F.map&&(r.spotLightMap[j]=F.map,j++,ue.updateMatrices(F),F.castShadow&&L++),r.spotLightMatrix[w]=ue.matrix,F.castShadow){const V=t.get(F);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,r.spotShadow[w]=V,r.spotShadowMap[w]=Y,C++}w++}else if(F.isRectAreaLight){const H=e.get(F);H.color.copy(D).multiplyScalar(X),H.halfWidth.set(F.width*.5,0,0),H.halfHeight.set(0,F.height*.5,0),r.rectArea[M]=H,M++}else if(F.isPointLight){const H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),H.distance=F.distance,H.decay=F.decay,F.castShadow){const ue=F.shadow,V=t.get(F);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,V.shadowCameraNear=ue.camera.near,V.shadowCameraFar=ue.camera.far,r.pointShadow[T]=V,r.pointShadowMap[T]=Y,r.pointShadowMatrix[T]=F.shadow.matrix,P++}r.point[T]=H,T++}else if(F.isHemisphereLight){const H=e.get(F);H.skyColor.copy(F.color).multiplyScalar(X),H.groundColor.copy(F.groundColor).multiplyScalar(X),r.hemi[_]=H,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=x,r.ambient[2]=y;const O=r.hash;(O.directionalLength!==S||O.pointLength!==T||O.spotLength!==w||O.rectAreaLength!==M||O.hemiLength!==_||O.numDirectionalShadows!==I||O.numPointShadows!==P||O.numSpotShadows!==C||O.numSpotMaps!==j||O.numLightProbes!==k)&&(r.directional.length=S,r.spot.length=w,r.rectArea.length=M,r.point.length=T,r.hemi.length=_,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=C+j-L,r.spotLightMap.length=j,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=k,O.directionalLength=S,O.pointLength=T,O.spotLength=w,O.rectAreaLength=M,O.hemiLength=_,O.numDirectionalShadows=I,O.numPointShadows=P,O.numSpotShadows=C,O.numSpotMaps=j,O.numLightProbes=k,r.version=uw++)}function f(p,g){let x=0,y=0,S=0,T=0,w=0;const M=g.matrixWorldInverse;for(let _=0,I=p.length;_<I;_++){const P=p[_];if(P.isDirectionalLight){const C=r.directional[x];C.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(M),x++}else if(P.isSpotLight){const C=r.spot[S];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(M),C.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(M),S++}else if(P.isRectAreaLight){const C=r.rectArea[T];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(M),u.identity(),l.copy(P.matrixWorld),l.premultiply(M),u.extractRotation(l),C.halfWidth.set(P.width*.5,0,0),C.halfHeight.set(0,P.height*.5,0),C.halfWidth.applyMatrix4(u),C.halfHeight.applyMatrix4(u),T++}else if(P.isPointLight){const C=r.point[y];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(M),y++}else if(P.isHemisphereLight){const C=r.hemi[w];C.direction.setFromMatrixPosition(P.matrixWorld),C.direction.transformDirection(M),w++}}}return{setup:d,setupView:f,state:r}}function Sg(s){const e=new hw(s),t=[],r=[];function a(g){p.camera=g,t.length=0,r.length=0}function l(g){t.push(g)}function u(g){r.push(g)}function d(){e.setup(t)}function f(g){e.setupView(t,g)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:p,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:u}}function fw(s){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let d;return u===void 0?(d=new Sg(s),e.set(a,[d])):l>=u.length?(d=new Sg(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class pw extends pa{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mw extends pa{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const gw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_w=`uniform sampler2D shadow_pass;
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
}`;function xw(s,e,t){let r=new zh;const a=new ft,l=new ft,u=new qt,d=new pw({depthPacking:Kv}),f=new mw,p={},g=t.maxTextureSize,x={[Ur]:zn,[zn]:Ur,[ai]:ai},y=new Fr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:gw,fragmentShader:_w}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const T=new Bn;T.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new li(T,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=s_;let _=this.type;this.render=function(L,k,O){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||L.length===0)return;const E=s.getRenderTarget(),A=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Dr),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const X=_!==Yi&&this.type===Yi,Q=_===Yi&&this.type!==Yi;for(let Y=0,H=L.length;Y<H;Y++){const ue=L[Y],V=ue.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const ae=V.getFrameExtents();if(a.multiply(ae),l.copy(V.mapSize),(a.x>g||a.y>g)&&(a.x>g&&(l.x=Math.floor(g/ae.x),a.x=l.x*ae.x,V.mapSize.x=l.x),a.y>g&&(l.y=Math.floor(g/ae.y),a.y=l.y*ae.y,V.mapSize.y=l.y)),V.map===null||X===!0||Q===!0){const B=this.type!==Yi?{minFilter:ci,magFilter:ci}:{};V.map!==null&&V.map.dispose(),V.map=new us(a.x,a.y,B),V.map.texture.name=ue.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const re=V.getViewportCount();for(let B=0;B<re;B++){const ee=V.getViewport(B);u.set(l.x*ee.x,l.y*ee.y,l.x*ee.z,l.y*ee.w),D.viewport(u),V.updateMatrices(ue,B),r=V.getFrustum(),C(k,O,V.camera,ue,this.type)}V.isPointLightShadow!==!0&&this.type===Yi&&I(V,O),V.needsUpdate=!1}_=this.type,M.needsUpdate=!1,s.setRenderTarget(E,A,F)};function I(L,k){const O=e.update(w);y.defines.VSM_SAMPLES!==L.blurSamples&&(y.defines.VSM_SAMPLES=L.blurSamples,S.defines.VSM_SAMPLES=L.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new us(a.x,a.y)),y.uniforms.shadow_pass.value=L.map.texture,y.uniforms.resolution.value=L.mapSize,y.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(k,null,O,y,w,null),S.uniforms.shadow_pass.value=L.mapPass.texture,S.uniforms.resolution.value=L.mapSize,S.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(k,null,O,S,w,null)}function P(L,k,O,E){let A=null;const F=O.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(F!==void 0)A=F;else if(A=O.isPointLight===!0?f:d,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const D=A.uuid,X=k.uuid;let Q=p[D];Q===void 0&&(Q={},p[D]=Q);let Y=Q[X];Y===void 0&&(Y=A.clone(),Q[X]=Y,k.addEventListener("dispose",j)),A=Y}if(A.visible=k.visible,A.wireframe=k.wireframe,E===Yi?A.side=k.shadowSide!==null?k.shadowSide:k.side:A.side=k.shadowSide!==null?k.shadowSide:x[k.side],A.alphaMap=k.alphaMap,A.alphaTest=k.alphaTest,A.map=k.map,A.clipShadows=k.clipShadows,A.clippingPlanes=k.clippingPlanes,A.clipIntersection=k.clipIntersection,A.displacementMap=k.displacementMap,A.displacementScale=k.displacementScale,A.displacementBias=k.displacementBias,A.wireframeLinewidth=k.wireframeLinewidth,A.linewidth=k.linewidth,O.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const D=s.properties.get(A);D.light=O}return A}function C(L,k,O,E,A){if(L.visible===!1)return;if(L.layers.test(k.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&A===Yi)&&(!L.frustumCulled||r.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,L.matrixWorld);const X=e.update(L),Q=L.material;if(Array.isArray(Q)){const Y=X.groups;for(let H=0,ue=Y.length;H<ue;H++){const V=Y[H],ae=Q[V.materialIndex];if(ae&&ae.visible){const re=P(L,ae,E,A);L.onBeforeShadow(s,L,k,O,X,re,V),s.renderBufferDirect(O,null,X,re,L,V),L.onAfterShadow(s,L,k,O,X,re,V)}}}else if(Q.visible){const Y=P(L,Q,E,A);L.onBeforeShadow(s,L,k,O,X,Y,null),s.renderBufferDirect(O,null,X,Y,L,null),L.onAfterShadow(s,L,k,O,X,Y,null)}}const D=L.children;for(let X=0,Q=D.length;X<Q;X++)C(D[X],k,O,E,A)}function j(L){L.target.removeEventListener("dispose",j);for(const O in p){const E=p[O],A=L.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}const vw={[Bd]:jd,[Vd]:Wd,[Hd]:Xd,[aa]:Gd,[jd]:Bd,[Wd]:Vd,[Xd]:Hd,[Gd]:aa};function yw(s,e){function t(){let q=!1;const Le=new qt;let de=null;const me=new qt(0,0,0,0);return{setMask:function(Fe){de!==Fe&&!q&&(s.colorMask(Fe,Fe,Fe,Fe),de=Fe)},setLocked:function(Fe){q=Fe},setClear:function(Fe,ke,dt,Bt,Qt){Qt===!0&&(Fe*=Bt,ke*=Bt,dt*=Bt),Le.set(Fe,ke,dt,Bt),me.equals(Le)===!1&&(s.clearColor(Fe,ke,dt,Bt),me.copy(Le))},reset:function(){q=!1,de=null,me.set(-1,0,0,0)}}}function r(){let q=!1,Le=!1,de=null,me=null,Fe=null;return{setReversed:function(ke){if(Le!==ke){const dt=e.get("EXT_clip_control");Le?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT);const Bt=Fe;Fe=null,this.setClear(Bt)}Le=ke},getReversed:function(){return Le},setTest:function(ke){ke?_e(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(ke){de!==ke&&!q&&(s.depthMask(ke),de=ke)},setFunc:function(ke){if(Le&&(ke=vw[ke]),me!==ke){switch(ke){case Bd:s.depthFunc(s.NEVER);break;case jd:s.depthFunc(s.ALWAYS);break;case Vd:s.depthFunc(s.LESS);break;case aa:s.depthFunc(s.LEQUAL);break;case Hd:s.depthFunc(s.EQUAL);break;case Gd:s.depthFunc(s.GEQUAL);break;case Wd:s.depthFunc(s.GREATER);break;case Xd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=ke}},setLocked:function(ke){q=ke},setClear:function(ke){Fe!==ke&&(Le&&(ke=1-ke),s.clearDepth(ke),Fe=ke)},reset:function(){q=!1,de=null,me=null,Fe=null,Le=!1}}}function a(){let q=!1,Le=null,de=null,me=null,Fe=null,ke=null,dt=null,Bt=null,Qt=null;return{setTest:function(Tt){q||(Tt?_e(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(Tt){Le!==Tt&&!q&&(s.stencilMask(Tt),Le=Tt)},setFunc:function(Tt,Nn,Mn){(de!==Tt||me!==Nn||Fe!==Mn)&&(s.stencilFunc(Tt,Nn,Mn),de=Tt,me=Nn,Fe=Mn)},setOp:function(Tt,Nn,Mn){(ke!==Tt||dt!==Nn||Bt!==Mn)&&(s.stencilOp(Tt,Nn,Mn),ke=Tt,dt=Nn,Bt=Mn)},setLocked:function(Tt){q=Tt},setClear:function(Tt){Qt!==Tt&&(s.clearStencil(Tt),Qt=Tt)},reset:function(){q=!1,Le=null,de=null,me=null,Fe=null,ke=null,dt=null,Bt=null,Qt=null}}}const l=new t,u=new r,d=new a,f=new WeakMap,p=new WeakMap;let g={},x={},y=new WeakMap,S=[],T=null,w=!1,M=null,_=null,I=null,P=null,C=null,j=null,L=null,k=new St(0,0,0),O=0,E=!1,A=null,F=null,D=null,X=null,Q=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ue=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=ue>=1):V.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=ue>=2);let ae=null,re={};const B=s.getParameter(s.SCISSOR_BOX),ee=s.getParameter(s.VIEWPORT),Ne=new qt().fromArray(B),ie=new qt().fromArray(ee);function fe(q,Le,de,me){const Fe=new Uint8Array(4),ke=s.createTexture();s.bindTexture(q,ke),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let dt=0;dt<de;dt++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Le,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,Fe):s.texImage2D(Le+dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Fe);return ke}const Se={};Se[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),_e(s.DEPTH_TEST),u.setFunc(aa),et(!1),rt(wm),_e(s.CULL_FACE),W(Dr);function _e(q){g[q]!==!0&&(s.enable(q),g[q]=!0)}function Ce(q){g[q]!==!1&&(s.disable(q),g[q]=!1)}function Ie(q,Le){return x[q]!==Le?(s.bindFramebuffer(q,Le),x[q]=Le,q===s.DRAW_FRAMEBUFFER&&(x[s.FRAMEBUFFER]=Le),q===s.FRAMEBUFFER&&(x[s.DRAW_FRAMEBUFFER]=Le),!0):!1}function he(q,Le){let de=S,me=!1;if(q){de=y.get(Le),de===void 0&&(de=[],y.set(Le,de));const Fe=q.textures;if(de.length!==Fe.length||de[0]!==s.COLOR_ATTACHMENT0){for(let ke=0,dt=Fe.length;ke<dt;ke++)de[ke]=s.COLOR_ATTACHMENT0+ke;de.length=Fe.length,me=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,me=!0);me&&s.drawBuffers(de)}function Re(q){return T!==q?(s.useProgram(q),T=q,!0):!1}const ze={[as]:s.FUNC_ADD,[Mv]:s.FUNC_SUBTRACT,[Ev]:s.FUNC_REVERSE_SUBTRACT};ze[wv]=s.MIN,ze[Tv]=s.MAX;const Ue={[bv]:s.ZERO,[Av]:s.ONE,[Cv]:s.SRC_COLOR,[Od]:s.SRC_ALPHA,[Iv]:s.SRC_ALPHA_SATURATE,[Lv]:s.DST_COLOR,[Nv]:s.DST_ALPHA,[Rv]:s.ONE_MINUS_SRC_COLOR,[zd]:s.ONE_MINUS_SRC_ALPHA,[Dv]:s.ONE_MINUS_DST_COLOR,[Pv]:s.ONE_MINUS_DST_ALPHA,[Uv]:s.CONSTANT_COLOR,[kv]:s.ONE_MINUS_CONSTANT_COLOR,[Fv]:s.CONSTANT_ALPHA,[Ov]:s.ONE_MINUS_CONSTANT_ALPHA};function W(q,Le,de,me,Fe,ke,dt,Bt,Qt,Tt){if(q===Dr){w===!0&&(Ce(s.BLEND),w=!1);return}if(w===!1&&(_e(s.BLEND),w=!0),q!==Sv){if(q!==M||Tt!==E){if((_!==as||C!==as)&&(s.blendEquation(s.FUNC_ADD),_=as,C=as),Tt)switch(q){case ta:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Tm:s.blendFunc(s.ONE,s.ONE);break;case bm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Am:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case ta:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Tm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case bm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Am:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}I=null,P=null,j=null,L=null,k.set(0,0,0),O=0,M=q,E=Tt}return}Fe=Fe||Le,ke=ke||de,dt=dt||me,(Le!==_||Fe!==C)&&(s.blendEquationSeparate(ze[Le],ze[Fe]),_=Le,C=Fe),(de!==I||me!==P||ke!==j||dt!==L)&&(s.blendFuncSeparate(Ue[de],Ue[me],Ue[ke],Ue[dt]),I=de,P=me,j=ke,L=dt),(Bt.equals(k)===!1||Qt!==O)&&(s.blendColor(Bt.r,Bt.g,Bt.b,Qt),k.copy(Bt),O=Qt),M=q,E=!1}function mt(q,Le){q.side===ai?Ce(s.CULL_FACE):_e(s.CULL_FACE);let de=q.side===zn;Le&&(de=!de),et(de),q.blending===ta&&q.transparent===!1?W(Dr):W(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),u.setFunc(q.depthFunc),u.setTest(q.depthTest),u.setMask(q.depthWrite),l.setMask(q.colorWrite);const me=q.stencilWrite;d.setTest(me),me&&(d.setMask(q.stencilWriteMask),d.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),d.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),xt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(q){A!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),A=q)}function rt(q){q!==xv?(_e(s.CULL_FACE),q!==F&&(q===wm?s.cullFace(s.BACK):q===vv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),F=q}function qe(q){q!==D&&(H&&s.lineWidth(q),D=q)}function xt(q,Le,de){q?(_e(s.POLYGON_OFFSET_FILL),(X!==Le||Q!==de)&&(s.polygonOffset(Le,de),X=Le,Q=de)):Ce(s.POLYGON_OFFSET_FILL)}function We(q){q?_e(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function U(q){q===void 0&&(q=s.TEXTURE0+Y-1),ae!==q&&(s.activeTexture(q),ae=q)}function R(q,Le,de){de===void 0&&(ae===null?de=s.TEXTURE0+Y-1:de=ae);let me=re[de];me===void 0&&(me={type:void 0,texture:void 0},re[de]=me),(me.type!==q||me.texture!==Le)&&(ae!==de&&(s.activeTexture(de),ae=de),s.bindTexture(q,Le||Se[q]),me.type=q,me.texture=Le)}function se(){const q=re[ae];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ge(){try{s.compressedTexImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ve(){try{s.compressedTexImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ye(){try{s.texSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Be(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _t(){try{s.texStorage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ee(){try{s.texStorage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ve(){try{s.texImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function it(){try{s.texImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function at(q){Ne.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),Ne.copy(q))}function He(q){ie.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),ie.copy(q))}function vt(q,Le){let de=p.get(Le);de===void 0&&(de=new WeakMap,p.set(Le,de));let me=de.get(q);me===void 0&&(me=s.getUniformBlockIndex(Le,q.name),de.set(q,me))}function ut(q,Le){const me=p.get(Le).get(q);f.get(Le)!==me&&(s.uniformBlockBinding(Le,me,q.__bindingPointIndex),f.set(Le,me))}function Dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},ae=null,re={},x={},y=new WeakMap,S=[],T=null,w=!1,M=null,_=null,I=null,P=null,C=null,j=null,L=null,k=new St(0,0,0),O=0,E=!1,A=null,F=null,D=null,X=null,Q=null,Ne.set(0,0,s.canvas.width,s.canvas.height),ie.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:_e,disable:Ce,bindFramebuffer:Ie,drawBuffers:he,useProgram:Re,setBlending:W,setMaterial:mt,setFlipSided:et,setCullFace:rt,setLineWidth:qe,setPolygonOffset:xt,setScissorTest:We,activeTexture:U,bindTexture:R,unbindTexture:se,compressedTexImage2D:ge,compressedTexImage3D:ve,texImage2D:Ve,texImage3D:it,updateUBOMapping:vt,uniformBlockBinding:ut,texStorage2D:_t,texStorage3D:Ee,texSubImage2D:pe,texSubImage3D:Ye,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Be,scissor:at,viewport:He,reset:Dt}}function Mg(s,e,t,r){const a=Sw(r);switch(t){case f_:return s*e;case m_:return s*e;case g_:return s*e*2;case __:return s*e/a.components*a.byteLength;case Lh:return s*e/a.components*a.byteLength;case x_:return s*e*2/a.components*a.byteLength;case Dh:return s*e*2/a.components*a.byteLength;case p_:return s*e*3/a.components*a.byteLength;case oi:return s*e*4/a.components*a.byteLength;case Ih:return s*e*4/a.components*a.byteLength;case $l:case ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yl:case Kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kd:case Qd:return Math.max(s,16)*Math.max(e,8)/4;case Yd:case Zd:return Math.max(s,8)*Math.max(e,8)/2;case Jd:case eh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case th:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case rh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case sh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ah:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case oh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case lh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ch:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case uh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case dh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case hh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case fh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ph:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case mh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Zl:case gh:case _h:return Math.ceil(s/4)*Math.ceil(e/4)*16;case v_:case xh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case vh:case yh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sw(s){switch(s){case tr:case u_:return{byteLength:1,components:1};case uo:case d_:case fo:return{byteLength:2,components:1};case Nh:case Ph:return{byteLength:2,components:4};case cs:case Rh:case Qi:return{byteLength:4,components:1};case h_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Mw(s,e,t,r,a,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ft,g=new WeakMap;let x;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(U,R){return S?new OffscreenCanvas(U,R):rc("canvas")}function w(U,R,se){let ge=1;const ve=We(U);if((ve.width>se||ve.height>se)&&(ge=se/Math.max(ve.width,ve.height)),ge<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const pe=Math.floor(ge*ve.width),Ye=Math.floor(ge*ve.height);x===void 0&&(x=T(pe,Ye));const Pe=R?T(pe,Ye):x;return Pe.width=pe,Pe.height=Ye,Pe.getContext("2d").drawImage(U,0,0,pe,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+pe+"x"+Ye+")."),Pe}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),U;return U}function M(U){return U.generateMipmaps}function _(U){s.generateMipmap(U)}function I(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(U,R,se,ge,ve=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let pe=R;if(R===s.RED&&(se===s.FLOAT&&(pe=s.R32F),se===s.HALF_FLOAT&&(pe=s.R16F),se===s.UNSIGNED_BYTE&&(pe=s.R8)),R===s.RED_INTEGER&&(se===s.UNSIGNED_BYTE&&(pe=s.R8UI),se===s.UNSIGNED_SHORT&&(pe=s.R16UI),se===s.UNSIGNED_INT&&(pe=s.R32UI),se===s.BYTE&&(pe=s.R8I),se===s.SHORT&&(pe=s.R16I),se===s.INT&&(pe=s.R32I)),R===s.RG&&(se===s.FLOAT&&(pe=s.RG32F),se===s.HALF_FLOAT&&(pe=s.RG16F),se===s.UNSIGNED_BYTE&&(pe=s.RG8)),R===s.RG_INTEGER&&(se===s.UNSIGNED_BYTE&&(pe=s.RG8UI),se===s.UNSIGNED_SHORT&&(pe=s.RG16UI),se===s.UNSIGNED_INT&&(pe=s.RG32UI),se===s.BYTE&&(pe=s.RG8I),se===s.SHORT&&(pe=s.RG16I),se===s.INT&&(pe=s.RG32I)),R===s.RGB_INTEGER&&(se===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),se===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),se===s.UNSIGNED_INT&&(pe=s.RGB32UI),se===s.BYTE&&(pe=s.RGB8I),se===s.SHORT&&(pe=s.RGB16I),se===s.INT&&(pe=s.RGB32I)),R===s.RGBA_INTEGER&&(se===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),se===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),se===s.UNSIGNED_INT&&(pe=s.RGBA32UI),se===s.BYTE&&(pe=s.RGBA8I),se===s.SHORT&&(pe=s.RGBA16I),se===s.INT&&(pe=s.RGBA32I)),R===s.RGB&&se===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),R===s.RGBA){const Ye=ve?dc:Ct.getTransfer(ge);se===s.FLOAT&&(pe=s.RGBA32F),se===s.HALF_FLOAT&&(pe=s.RGBA16F),se===s.UNSIGNED_BYTE&&(pe=Ye===Ut?s.SRGB8_ALPHA8:s.RGBA8),se===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),se===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function C(U,R){let se;return U?R===null||R===cs||R===ca?se=s.DEPTH24_STENCIL8:R===Qi?se=s.DEPTH32F_STENCIL8:R===uo&&(se=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===cs||R===ca?se=s.DEPTH_COMPONENT24:R===Qi?se=s.DEPTH_COMPONENT32F:R===uo&&(se=s.DEPTH_COMPONENT16),se}function j(U,R){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==ci&&U.minFilter!==Ei?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function L(U){const R=U.target;R.removeEventListener("dispose",L),O(R),R.isVideoTexture&&g.delete(R)}function k(U){const R=U.target;R.removeEventListener("dispose",k),A(R)}function O(U){const R=r.get(U);if(R.__webglInit===void 0)return;const se=U.source,ge=y.get(se);if(ge){const ve=ge[R.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&E(U),Object.keys(ge).length===0&&y.delete(se)}r.remove(U)}function E(U){const R=r.get(U);s.deleteTexture(R.__webglTexture);const se=U.source,ge=y.get(se);delete ge[R.__cacheKey],u.memory.textures--}function A(U){const R=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(R.__webglFramebuffer[ge]))for(let ve=0;ve<R.__webglFramebuffer[ge].length;ve++)s.deleteFramebuffer(R.__webglFramebuffer[ge][ve]);else s.deleteFramebuffer(R.__webglFramebuffer[ge]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[ge])}else{if(Array.isArray(R.__webglFramebuffer))for(let ge=0;ge<R.__webglFramebuffer.length;ge++)s.deleteFramebuffer(R.__webglFramebuffer[ge]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ge=0;ge<R.__webglColorRenderbuffer.length;ge++)R.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[ge]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const se=U.textures;for(let ge=0,ve=se.length;ge<ve;ge++){const pe=r.get(se[ge]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),u.memory.textures--),r.remove(se[ge])}r.remove(U)}let F=0;function D(){F=0}function X(){const U=F;return U>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+a.maxTextures),F+=1,U}function Q(U){const R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function Y(U,R){const se=r.get(U);if(U.isVideoTexture&&qe(U),U.isRenderTargetTexture===!1&&U.version>0&&se.__version!==U.version){const ge=U.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(se,U,R);return}}t.bindTexture(s.TEXTURE_2D,se.__webglTexture,s.TEXTURE0+R)}function H(U,R){const se=r.get(U);if(U.version>0&&se.__version!==U.version){ie(se,U,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,se.__webglTexture,s.TEXTURE0+R)}function ue(U,R){const se=r.get(U);if(U.version>0&&se.__version!==U.version){ie(se,U,R);return}t.bindTexture(s.TEXTURE_3D,se.__webglTexture,s.TEXTURE0+R)}function V(U,R){const se=r.get(U);if(U.version>0&&se.__version!==U.version){fe(se,U,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture,s.TEXTURE0+R)}const ae={[ec]:s.REPEAT,[Pr]:s.CLAMP_TO_EDGE,[tc]:s.MIRRORED_REPEAT},re={[ci]:s.NEAREST,[c_]:s.NEAREST_MIPMAP_NEAREST,[eo]:s.NEAREST_MIPMAP_LINEAR,[Ei]:s.LINEAR,[Xl]:s.LINEAR_MIPMAP_NEAREST,[Lr]:s.LINEAR_MIPMAP_LINEAR},B={[Qv]:s.NEVER,[ry]:s.ALWAYS,[Jv]:s.LESS,[S_]:s.LEQUAL,[ey]:s.EQUAL,[iy]:s.GEQUAL,[ty]:s.GREATER,[ny]:s.NOTEQUAL};function ee(U,R){if(R.type===Qi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ei||R.magFilter===Xl||R.magFilter===eo||R.magFilter===Lr||R.minFilter===Ei||R.minFilter===Xl||R.minFilter===eo||R.minFilter===Lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,ae[R.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,ae[R.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,ae[R.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,re[R.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,re[R.minFilter]),R.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,B[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ci||R.minFilter!==eo&&R.minFilter!==Lr||R.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,a.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function Ne(U,R){let se=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",L));const ge=R.source;let ve=y.get(ge);ve===void 0&&(ve={},y.set(ge,ve));const pe=Q(R);if(pe!==U.__cacheKey){ve[pe]===void 0&&(ve[pe]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,se=!0),ve[pe].usedTimes++;const Ye=ve[U.__cacheKey];Ye!==void 0&&(ve[U.__cacheKey].usedTimes--,Ye.usedTimes===0&&E(R)),U.__cacheKey=pe,U.__webglTexture=ve[pe].texture}return se}function ie(U,R,se){let ge=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ge=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ge=s.TEXTURE_3D);const ve=Ne(U,R),pe=R.source;t.bindTexture(ge,U.__webglTexture,s.TEXTURE0+se);const Ye=r.get(pe);if(pe.version!==Ye.__version||ve===!0){t.activeTexture(s.TEXTURE0+se);const Pe=Ct.getPrimaries(Ct.workingColorSpace),Be=R.colorSpace===Zi?null:Ct.getPrimaries(R.colorSpace),_t=R.colorSpace===Zi||Pe===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Ee=w(R.image,!1,a.maxTextureSize);Ee=xt(R,Ee);const Ve=l.convert(R.format,R.colorSpace),it=l.convert(R.type);let at=P(R.internalFormat,Ve,it,R.colorSpace,R.isVideoTexture);ee(ge,R);let He;const vt=R.mipmaps,ut=R.isVideoTexture!==!0,Dt=Ye.__version===void 0||ve===!0,q=pe.dataReady,Le=j(R,Ee);if(R.isDepthTexture)at=C(R.format===ua,R.type),Dt&&(ut?t.texStorage2D(s.TEXTURE_2D,1,at,Ee.width,Ee.height):t.texImage2D(s.TEXTURE_2D,0,at,Ee.width,Ee.height,0,Ve,it,null));else if(R.isDataTexture)if(vt.length>0){ut&&Dt&&t.texStorage2D(s.TEXTURE_2D,Le,at,vt[0].width,vt[0].height);for(let de=0,me=vt.length;de<me;de++)He=vt[de],ut?q&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,He.width,He.height,Ve,it,He.data):t.texImage2D(s.TEXTURE_2D,de,at,He.width,He.height,0,Ve,it,He.data);R.generateMipmaps=!1}else ut?(Dt&&t.texStorage2D(s.TEXTURE_2D,Le,at,Ee.width,Ee.height),q&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Ve,it,Ee.data)):t.texImage2D(s.TEXTURE_2D,0,at,Ee.width,Ee.height,0,Ve,it,Ee.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ut&&Dt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,at,vt[0].width,vt[0].height,Ee.depth);for(let de=0,me=vt.length;de<me;de++)if(He=vt[de],R.format!==oi)if(Ve!==null)if(ut){if(q)if(R.layerUpdates.size>0){const Fe=Mg(He.width,He.height,R.format,R.type);for(const ke of R.layerUpdates){const dt=He.data.subarray(ke*Fe/He.data.BYTES_PER_ELEMENT,(ke+1)*Fe/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,ke,He.width,He.height,1,Ve,dt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,He.width,He.height,Ee.depth,Ve,He.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,at,He.width,He.height,Ee.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?q&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,He.width,He.height,Ee.depth,Ve,it,He.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,at,He.width,He.height,Ee.depth,0,Ve,it,He.data)}else{ut&&Dt&&t.texStorage2D(s.TEXTURE_2D,Le,at,vt[0].width,vt[0].height);for(let de=0,me=vt.length;de<me;de++)He=vt[de],R.format!==oi?Ve!==null?ut?q&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,He.width,He.height,Ve,He.data):t.compressedTexImage2D(s.TEXTURE_2D,de,at,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?q&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,He.width,He.height,Ve,it,He.data):t.texImage2D(s.TEXTURE_2D,de,at,He.width,He.height,0,Ve,it,He.data)}else if(R.isDataArrayTexture)if(ut){if(Dt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,at,Ee.width,Ee.height,Ee.depth),q)if(R.layerUpdates.size>0){const de=Mg(Ee.width,Ee.height,R.format,R.type);for(const me of R.layerUpdates){const Fe=Ee.data.subarray(me*de/Ee.data.BYTES_PER_ELEMENT,(me+1)*de/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,Ee.width,Ee.height,1,Ve,it,Fe)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ve,it,Ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,at,Ee.width,Ee.height,Ee.depth,0,Ve,it,Ee.data);else if(R.isData3DTexture)ut?(Dt&&t.texStorage3D(s.TEXTURE_3D,Le,at,Ee.width,Ee.height,Ee.depth),q&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ve,it,Ee.data)):t.texImage3D(s.TEXTURE_3D,0,at,Ee.width,Ee.height,Ee.depth,0,Ve,it,Ee.data);else if(R.isFramebufferTexture){if(Dt)if(ut)t.texStorage2D(s.TEXTURE_2D,Le,at,Ee.width,Ee.height);else{let de=Ee.width,me=Ee.height;for(let Fe=0;Fe<Le;Fe++)t.texImage2D(s.TEXTURE_2D,Fe,at,de,me,0,Ve,it,null),de>>=1,me>>=1}}else if(vt.length>0){if(ut&&Dt){const de=We(vt[0]);t.texStorage2D(s.TEXTURE_2D,Le,at,de.width,de.height)}for(let de=0,me=vt.length;de<me;de++)He=vt[de],ut?q&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Ve,it,He):t.texImage2D(s.TEXTURE_2D,de,at,Ve,it,He);R.generateMipmaps=!1}else if(ut){if(Dt){const de=We(Ee);t.texStorage2D(s.TEXTURE_2D,Le,at,de.width,de.height)}q&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ve,it,Ee)}else t.texImage2D(s.TEXTURE_2D,0,at,Ve,it,Ee);M(R)&&_(ge),Ye.__version=pe.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function fe(U,R,se){if(R.image.length!==6)return;const ge=Ne(U,R),ve=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+se);const pe=r.get(ve);if(ve.version!==pe.__version||ge===!0){t.activeTexture(s.TEXTURE0+se);const Ye=Ct.getPrimaries(Ct.workingColorSpace),Pe=R.colorSpace===Zi?null:Ct.getPrimaries(R.colorSpace),Be=R.colorSpace===Zi||Ye===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);const _t=R.isCompressedTexture||R.image[0].isCompressedTexture,Ee=R.image[0]&&R.image[0].isDataTexture,Ve=[];for(let me=0;me<6;me++)!_t&&!Ee?Ve[me]=w(R.image[me],!0,a.maxCubemapSize):Ve[me]=Ee?R.image[me].image:R.image[me],Ve[me]=xt(R,Ve[me]);const it=Ve[0],at=l.convert(R.format,R.colorSpace),He=l.convert(R.type),vt=P(R.internalFormat,at,He,R.colorSpace),ut=R.isVideoTexture!==!0,Dt=pe.__version===void 0||ge===!0,q=ve.dataReady;let Le=j(R,it);ee(s.TEXTURE_CUBE_MAP,R);let de;if(_t){ut&&Dt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,vt,it.width,it.height);for(let me=0;me<6;me++){de=Ve[me].mipmaps;for(let Fe=0;Fe<de.length;Fe++){const ke=de[Fe];R.format!==oi?at!==null?ut?q&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe,0,0,ke.width,ke.height,at,ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe,vt,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe,0,0,ke.width,ke.height,at,He,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe,vt,ke.width,ke.height,0,at,He,ke.data)}}}else{if(de=R.mipmaps,ut&&Dt){de.length>0&&Le++;const me=We(Ve[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,vt,me.width,me.height)}for(let me=0;me<6;me++)if(Ee){ut?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ve[me].width,Ve[me].height,at,He,Ve[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,vt,Ve[me].width,Ve[me].height,0,at,He,Ve[me].data);for(let Fe=0;Fe<de.length;Fe++){const dt=de[Fe].image[me].image;ut?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe+1,0,0,dt.width,dt.height,at,He,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe+1,vt,dt.width,dt.height,0,at,He,dt.data)}}else{ut?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,at,He,Ve[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,vt,at,He,Ve[me]);for(let Fe=0;Fe<de.length;Fe++){const ke=de[Fe];ut?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe+1,0,0,at,He,ke.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe+1,vt,at,He,ke.image[me])}}}M(R)&&_(s.TEXTURE_CUBE_MAP),pe.__version=ve.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Se(U,R,se,ge,ve,pe){const Ye=l.convert(se.format,se.colorSpace),Pe=l.convert(se.type),Be=P(se.internalFormat,Ye,Pe,se.colorSpace),_t=r.get(R),Ee=r.get(se);if(Ee.__renderTarget=R,!_t.__hasExternalTextures){const Ve=Math.max(1,R.width>>pe),it=Math.max(1,R.height>>pe);ve===s.TEXTURE_3D||ve===s.TEXTURE_2D_ARRAY?t.texImage3D(ve,pe,Be,Ve,it,R.depth,0,Ye,Pe,null):t.texImage2D(ve,pe,Be,Ve,it,0,Ye,Pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),rt(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,ve,Ee.__webglTexture,0,et(R)):(ve===s.TEXTURE_2D||ve>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ge,ve,Ee.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(U,R,se){if(s.bindRenderbuffer(s.RENDERBUFFER,U),R.depthBuffer){const ge=R.depthTexture,ve=ge&&ge.isDepthTexture?ge.type:null,pe=C(R.stencilBuffer,ve),Ye=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=et(R);rt(R)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,pe,R.width,R.height):se?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,pe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,pe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ye,s.RENDERBUFFER,U)}else{const ge=R.textures;for(let ve=0;ve<ge.length;ve++){const pe=ge[ve],Ye=l.convert(pe.format,pe.colorSpace),Pe=l.convert(pe.type),Be=P(pe.internalFormat,Ye,Pe,pe.colorSpace),_t=et(R);se&&rt(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,Be,R.width,R.height):rt(R)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t,Be,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Be,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ge=r.get(R.depthTexture);ge.__renderTarget=R,(!ge.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),Y(R.depthTexture,0);const ve=ge.__webglTexture,pe=et(R);if(R.depthTexture.format===na)rt(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0);else if(R.depthTexture.format===ua)rt(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Ie(U){const R=r.get(U),se=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){const ge=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ge){const ve=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ge.removeEventListener("dispose",ve)};ge.addEventListener("dispose",ve),R.__depthDisposeCallback=ve}R.__boundDepthTexture=ge}if(U.depthTexture&&!R.__autoAllocateDepthBuffer){if(se)throw new Error("target.depthTexture not supported in Cube render targets");Ce(R.__webglFramebuffer,U)}else if(se){R.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ge]),R.__webglDepthbuffer[ge]===void 0)R.__webglDepthbuffer[ge]=s.createRenderbuffer(),_e(R.__webglDepthbuffer[ge],U,!1);else{const ve=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=R.__webglDepthbuffer[ge];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),_e(R.__webglDepthbuffer,U,!1);else{const ge=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,ve)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(U,R,se){const ge=r.get(U);R!==void 0&&Se(ge.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),se!==void 0&&Ie(U)}function Re(U){const R=U.texture,se=r.get(U),ge=r.get(R);U.addEventListener("dispose",k);const ve=U.textures,pe=U.isWebGLCubeRenderTarget===!0,Ye=ve.length>1;if(Ye||(ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture()),ge.__version=R.version,u.memory.textures++),pe){se.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(R.mipmaps&&R.mipmaps.length>0){se.__webglFramebuffer[Pe]=[];for(let Be=0;Be<R.mipmaps.length;Be++)se.__webglFramebuffer[Pe][Be]=s.createFramebuffer()}else se.__webglFramebuffer[Pe]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){se.__webglFramebuffer=[];for(let Pe=0;Pe<R.mipmaps.length;Pe++)se.__webglFramebuffer[Pe]=s.createFramebuffer()}else se.__webglFramebuffer=s.createFramebuffer();if(Ye)for(let Pe=0,Be=ve.length;Pe<Be;Pe++){const _t=r.get(ve[Pe]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),u.memory.textures++)}if(U.samples>0&&rt(U)===!1){se.__webglMultisampledFramebuffer=s.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let Pe=0;Pe<ve.length;Pe++){const Be=ve[Pe];se.__webglColorRenderbuffer[Pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,se.__webglColorRenderbuffer[Pe]);const _t=l.convert(Be.format,Be.colorSpace),Ee=l.convert(Be.type),Ve=P(Be.internalFormat,_t,Ee,Be.colorSpace,U.isXRRenderTarget===!0),it=et(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Ve,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,se.__webglColorRenderbuffer[Pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(se.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(se.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),ee(s.TEXTURE_CUBE_MAP,R);for(let Pe=0;Pe<6;Pe++)if(R.mipmaps&&R.mipmaps.length>0)for(let Be=0;Be<R.mipmaps.length;Be++)Se(se.__webglFramebuffer[Pe][Be],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Be);else Se(se.__webglFramebuffer[Pe],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);M(R)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Pe=0,Be=ve.length;Pe<Be;Pe++){const _t=ve[Pe],Ee=r.get(_t);t.bindTexture(s.TEXTURE_2D,Ee.__webglTexture),ee(s.TEXTURE_2D,_t),Se(se.__webglFramebuffer,U,_t,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,0),M(_t)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let Pe=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Pe=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ge.__webglTexture),ee(Pe,R),R.mipmaps&&R.mipmaps.length>0)for(let Be=0;Be<R.mipmaps.length;Be++)Se(se.__webglFramebuffer[Be],U,R,s.COLOR_ATTACHMENT0,Pe,Be);else Se(se.__webglFramebuffer,U,R,s.COLOR_ATTACHMENT0,Pe,0);M(R)&&_(Pe),t.unbindTexture()}U.depthBuffer&&Ie(U)}function ze(U){const R=U.textures;for(let se=0,ge=R.length;se<ge;se++){const ve=R[se];if(M(ve)){const pe=I(U),Ye=r.get(ve).__webglTexture;t.bindTexture(pe,Ye),_(pe),t.unbindTexture()}}}const Ue=[],W=[];function mt(U){if(U.samples>0){if(rt(U)===!1){const R=U.textures,se=U.width,ge=U.height;let ve=s.COLOR_BUFFER_BIT;const pe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ye=r.get(U),Pe=R.length>1;if(Pe)for(let Be=0;Be<R.length;Be++)t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Be=0;Be<R.length;Be++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ve|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ve|=s.STENCIL_BUFFER_BIT)),Pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ye.__webglColorRenderbuffer[Be]);const _t=r.get(R[Be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_t,0)}s.blitFramebuffer(0,0,se,ge,0,0,se,ge,ve,s.NEAREST),f===!0&&(Ue.length=0,W.length=0,Ue.push(s.COLOR_ATTACHMENT0+Be),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ue.push(pe),W.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,W)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Pe)for(let Be=0;Be<R.length;Be++){t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.RENDERBUFFER,Ye.__webglColorRenderbuffer[Be]);const _t=r.get(R[Be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.TEXTURE_2D,_t,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&f){const R=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function et(U){return Math.min(a.maxSamples,U.samples)}function rt(U){const R=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function qe(U){const R=u.render.frame;g.get(U)!==R&&(g.set(U,R),U.update())}function xt(U,R){const se=U.colorSpace,ge=U.format,ve=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||se!==ha&&se!==Zi&&(Ct.getTransfer(se)===Ut?(ge!==oi||ve!==tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",se)),R}function We(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(p.width=U.naturalWidth||U.width,p.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(p.width=U.displayWidth,p.height=U.displayHeight):(p.width=U.width,p.height=U.height),p}this.allocateTextureUnit=X,this.resetTextureUnits=D,this.setTexture2D=Y,this.setTexture2DArray=H,this.setTexture3D=ue,this.setTextureCube=V,this.rebindTextures=he,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=rt}function Ew(s,e){function t(r,a=Zi){let l;const u=Ct.getTransfer(a);if(r===tr)return s.UNSIGNED_BYTE;if(r===Nh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Ph)return s.UNSIGNED_SHORT_5_5_5_1;if(r===h_)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===u_)return s.BYTE;if(r===d_)return s.SHORT;if(r===uo)return s.UNSIGNED_SHORT;if(r===Rh)return s.INT;if(r===cs)return s.UNSIGNED_INT;if(r===Qi)return s.FLOAT;if(r===fo)return s.HALF_FLOAT;if(r===f_)return s.ALPHA;if(r===p_)return s.RGB;if(r===oi)return s.RGBA;if(r===m_)return s.LUMINANCE;if(r===g_)return s.LUMINANCE_ALPHA;if(r===na)return s.DEPTH_COMPONENT;if(r===ua)return s.DEPTH_STENCIL;if(r===__)return s.RED;if(r===Lh)return s.RED_INTEGER;if(r===x_)return s.RG;if(r===Dh)return s.RG_INTEGER;if(r===Ih)return s.RGBA_INTEGER;if(r===$l||r===ql||r===Yl||r===Kl)if(u===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===$l)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Yl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Kl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===$l)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ql)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Yl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Kl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Yd||r===Kd||r===Zd||r===Qd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Yd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Kd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Zd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Qd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Jd||r===eh||r===th)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Jd||r===eh)return u===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===th)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===nh||r===ih||r===rh||r===sh||r===ah||r===oh||r===lh||r===ch||r===uh||r===dh||r===hh||r===fh||r===ph||r===mh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===nh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ih)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===rh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===sh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ah)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===oh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===lh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ch)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===uh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===dh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===hh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===fh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ph)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===mh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Zl||r===gh||r===_h)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Zl)return u===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===gh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===_h)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===v_||r===xh||r===vh||r===yh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Zl)return l.COMPRESSED_RED_RGTC1_EXT;if(r===xh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===vh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===yh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ca?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class ww extends si{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class io extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tw={type:"move"};class bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new io,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new io,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new io,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,u=null;const d=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const w of e.hand.values()){const M=t.getJointPose(w,r),_=this._getHandJoint(p,w);M!==null&&(_.matrix.fromArray(M.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=M.radius),_.visible=M!==null}const g=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],y=g.position.distanceTo(x.position),S=.02,T=.005;p.inputState.pinching&&y>S+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=S-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Tw)))}return d!==null&&(d.visible=a!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new io;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const bw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Aw=`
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

}`;class Cw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new Rn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Fr({vertexShader:bw,fragmentShader:Aw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new li(new pc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rw extends ds{constructor(e,t){super();const r=this;let a=null,l=1,u=null,d="local-floor",f=1,p=null,g=null,x=null,y=null,S=null,T=null;const w=new Cw,M=t.getContextAttributes();let _=null,I=null;const P=[],C=[],j=new ft;let L=null;const k=new si;k.viewport=new qt;const O=new si;O.viewport=new qt;const E=[k,O],A=new ww;let F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let fe=P[ie];return fe===void 0&&(fe=new bd,P[ie]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ie){let fe=P[ie];return fe===void 0&&(fe=new bd,P[ie]=fe),fe.getGripSpace()},this.getHand=function(ie){let fe=P[ie];return fe===void 0&&(fe=new bd,P[ie]=fe),fe.getHandSpace()};function X(ie){const fe=C.indexOf(ie.inputSource);if(fe===-1)return;const Se=P[fe];Se!==void 0&&(Se.update(ie.inputSource,ie.frame,p||u),Se.dispatchEvent({type:ie.type,data:ie.inputSource}))}function Q(){a.removeEventListener("select",X),a.removeEventListener("selectstart",X),a.removeEventListener("selectend",X),a.removeEventListener("squeeze",X),a.removeEventListener("squeezestart",X),a.removeEventListener("squeezeend",X),a.removeEventListener("end",Q),a.removeEventListener("inputsourceschange",Y);for(let ie=0;ie<P.length;ie++){const fe=C[ie];fe!==null&&(C[ie]=null,P[ie].disconnect(fe))}F=null,D=null,w.reset(),e.setRenderTarget(_),S=null,y=null,x=null,a=null,I=null,Ne.stop(),r.isPresenting=!1,e.setPixelRatio(L),e.setSize(j.width,j.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){l=ie,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){d=ie,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(ie){p=ie},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return x},this.getFrame=function(){return T},this.getSession=function(){return a},this.setSession=async function(ie){if(a=ie,a!==null){if(_=e.getRenderTarget(),a.addEventListener("select",X),a.addEventListener("selectstart",X),a.addEventListener("selectend",X),a.addEventListener("squeeze",X),a.addEventListener("squeezestart",X),a.addEventListener("squeezeend",X),a.addEventListener("end",Q),a.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(j),a.renderState.layers===void 0){const fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(a,t,fe),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),I=new us(S.framebufferWidth,S.framebufferHeight,{format:oi,type:tr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let fe=null,Se=null,_e=null;M.depth&&(_e=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=M.stencil?ua:na,Se=M.stencil?ca:cs);const Ce={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};x=new XRWebGLBinding(a,t),y=x.createProjectionLayer(Ce),a.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),I=new us(y.textureWidth,y.textureHeight,{format:oi,type:tr,depthTexture:new L_(y.textureWidth,y.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await a.requestReferenceSpace(d),Ne.setContext(a),Ne.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function Y(ie){for(let fe=0;fe<ie.removed.length;fe++){const Se=ie.removed[fe],_e=C.indexOf(Se);_e>=0&&(C[_e]=null,P[_e].disconnect(Se))}for(let fe=0;fe<ie.added.length;fe++){const Se=ie.added[fe];let _e=C.indexOf(Se);if(_e===-1){for(let Ie=0;Ie<P.length;Ie++)if(Ie>=C.length){C.push(Se),_e=Ie;break}else if(C[Ie]===null){C[Ie]=Se,_e=Ie;break}if(_e===-1)break}const Ce=P[_e];Ce&&Ce.connect(Se)}}const H=new J,ue=new J;function V(ie,fe,Se){H.setFromMatrixPosition(fe.matrixWorld),ue.setFromMatrixPosition(Se.matrixWorld);const _e=H.distanceTo(ue),Ce=fe.projectionMatrix.elements,Ie=Se.projectionMatrix.elements,he=Ce[14]/(Ce[10]-1),Re=Ce[14]/(Ce[10]+1),ze=(Ce[9]+1)/Ce[5],Ue=(Ce[9]-1)/Ce[5],W=(Ce[8]-1)/Ce[0],mt=(Ie[8]+1)/Ie[0],et=he*W,rt=he*mt,qe=_e/(-W+mt),xt=qe*-W;if(fe.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(xt),ie.translateZ(qe),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Ce[10]===-1)ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const We=he+qe,U=Re+qe,R=et-xt,se=rt+(_e-xt),ge=ze*Re/U*We,ve=Ue*Re/U*We;ie.projectionMatrix.makePerspective(R,se,ge,ve,We,U),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function ae(ie,fe){fe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(fe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(a===null)return;let fe=ie.near,Se=ie.far;w.texture!==null&&(w.depthNear>0&&(fe=w.depthNear),w.depthFar>0&&(Se=w.depthFar)),A.near=O.near=k.near=fe,A.far=O.far=k.far=Se,(F!==A.near||D!==A.far)&&(a.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,D=A.far),k.layers.mask=ie.layers.mask|2,O.layers.mask=ie.layers.mask|4,A.layers.mask=k.layers.mask|O.layers.mask;const _e=ie.parent,Ce=A.cameras;ae(A,_e);for(let Ie=0;Ie<Ce.length;Ie++)ae(Ce[Ie],_e);Ce.length===2?V(A,k,O):A.projectionMatrix.copy(k.projectionMatrix),re(ie,A,_e)};function re(ie,fe,Se){Se===null?ie.matrix.copy(fe.matrixWorld):(ie.matrix.copy(Se.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(fe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ho*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(y===null&&S===null))return f},this.setFoveation=function(ie){f=ie,y!==null&&(y.fixedFoveation=ie),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=ie)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(A)};let B=null;function ee(ie,fe){if(g=fe.getViewerPose(p||u),T=fe,g!==null){const Se=g.views;S!==null&&(e.setRenderTargetFramebuffer(I,S.framebuffer),e.setRenderTarget(I));let _e=!1;Se.length!==A.cameras.length&&(A.cameras.length=0,_e=!0);for(let Ie=0;Ie<Se.length;Ie++){const he=Se[Ie];let Re=null;if(S!==null)Re=S.getViewport(he);else{const Ue=x.getViewSubImage(y,he);Re=Ue.viewport,Ie===0&&(e.setRenderTargetTextures(I,Ue.colorTexture,y.ignoreDepthValues?void 0:Ue.depthStencilTexture),e.setRenderTarget(I))}let ze=E[Ie];ze===void 0&&(ze=new si,ze.layers.enable(Ie),ze.viewport=new qt,E[Ie]=ze),ze.matrix.fromArray(he.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(he.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Re.x,Re.y,Re.width,Re.height),Ie===0&&(A.matrix.copy(ze.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),_e===!0&&A.cameras.push(ze)}const Ce=a.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ie=x.getDepthInformation(Se[0]);Ie&&Ie.isValid&&Ie.texture&&w.init(e,Ie,a.renderState)}}for(let Se=0;Se<P.length;Se++){const _e=C[Se],Ce=P[Se];_e!==null&&Ce!==void 0&&Ce.update(_e,fe,p||u)}B&&B(ie,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),T=null}const Ne=new N_;Ne.setAnimationLoop(ee),this.setAnimationLoop=function(ie){B=ie},this.dispose=function(){}}}const is=new Pi,Nw=new zt;function Pw(s,e){function t(M,_){M.matrixAutoUpdate===!0&&M.updateMatrix(),_.value.copy(M.matrix)}function r(M,_){_.color.getRGB(M.fogColor.value,A_(s)),_.isFog?(M.fogNear.value=_.near,M.fogFar.value=_.far):_.isFogExp2&&(M.fogDensity.value=_.density)}function a(M,_,I,P,C){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(M,_):_.isMeshToonMaterial?(l(M,_),x(M,_)):_.isMeshPhongMaterial?(l(M,_),g(M,_)):_.isMeshStandardMaterial?(l(M,_),y(M,_),_.isMeshPhysicalMaterial&&S(M,_,C)):_.isMeshMatcapMaterial?(l(M,_),T(M,_)):_.isMeshDepthMaterial?l(M,_):_.isMeshDistanceMaterial?(l(M,_),w(M,_)):_.isMeshNormalMaterial?l(M,_):_.isLineBasicMaterial?(u(M,_),_.isLineDashedMaterial&&d(M,_)):_.isPointsMaterial?f(M,_,I,P):_.isSpriteMaterial?p(M,_):_.isShadowMaterial?(M.color.value.copy(_.color),M.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(M,_){M.opacity.value=_.opacity,_.color&&M.diffuse.value.copy(_.color),_.emissive&&M.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(M.map.value=_.map,t(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,t(_.alphaMap,M.alphaMapTransform)),_.bumpMap&&(M.bumpMap.value=_.bumpMap,t(_.bumpMap,M.bumpMapTransform),M.bumpScale.value=_.bumpScale,_.side===zn&&(M.bumpScale.value*=-1)),_.normalMap&&(M.normalMap.value=_.normalMap,t(_.normalMap,M.normalMapTransform),M.normalScale.value.copy(_.normalScale),_.side===zn&&M.normalScale.value.negate()),_.displacementMap&&(M.displacementMap.value=_.displacementMap,t(_.displacementMap,M.displacementMapTransform),M.displacementScale.value=_.displacementScale,M.displacementBias.value=_.displacementBias),_.emissiveMap&&(M.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,M.emissiveMapTransform)),_.specularMap&&(M.specularMap.value=_.specularMap,t(_.specularMap,M.specularMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest);const I=e.get(_),P=I.envMap,C=I.envMapRotation;P&&(M.envMap.value=P,is.copy(C),is.x*=-1,is.y*=-1,is.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),M.envMapRotation.value.setFromMatrix4(Nw.makeRotationFromEuler(is)),M.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=_.reflectivity,M.ior.value=_.ior,M.refractionRatio.value=_.refractionRatio),_.lightMap&&(M.lightMap.value=_.lightMap,M.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,M.lightMapTransform)),_.aoMap&&(M.aoMap.value=_.aoMap,M.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,M.aoMapTransform))}function u(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,_.map&&(M.map.value=_.map,t(_.map,M.mapTransform))}function d(M,_){M.dashSize.value=_.dashSize,M.totalSize.value=_.dashSize+_.gapSize,M.scale.value=_.scale}function f(M,_,I,P){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.size.value=_.size*I,M.scale.value=P*.5,_.map&&(M.map.value=_.map,t(_.map,M.uvTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,t(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function p(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.rotation.value=_.rotation,_.map&&(M.map.value=_.map,t(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,t(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function g(M,_){M.specular.value.copy(_.specular),M.shininess.value=Math.max(_.shininess,1e-4)}function x(M,_){_.gradientMap&&(M.gradientMap.value=_.gradientMap)}function y(M,_){M.metalness.value=_.metalness,_.metalnessMap&&(M.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,M.metalnessMapTransform)),M.roughness.value=_.roughness,_.roughnessMap&&(M.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,M.roughnessMapTransform)),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)}function S(M,_,I){M.ior.value=_.ior,_.sheen>0&&(M.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),M.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(M.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,M.sheenColorMapTransform)),_.sheenRoughnessMap&&(M.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,M.sheenRoughnessMapTransform))),_.clearcoat>0&&(M.clearcoat.value=_.clearcoat,M.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(M.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,M.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(M.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===zn&&M.clearcoatNormalScale.value.negate())),_.dispersion>0&&(M.dispersion.value=_.dispersion),_.iridescence>0&&(M.iridescence.value=_.iridescence,M.iridescenceIOR.value=_.iridescenceIOR,M.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(M.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,M.iridescenceMapTransform)),_.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),_.transmission>0&&(M.transmission.value=_.transmission,M.transmissionSamplerMap.value=I.texture,M.transmissionSamplerSize.value.set(I.width,I.height),_.transmissionMap&&(M.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,M.transmissionMapTransform)),M.thickness.value=_.thickness,_.thicknessMap&&(M.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=_.attenuationDistance,M.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(M.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(M.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=_.specularIntensity,M.specularColor.value.copy(_.specularColor),_.specularColorMap&&(M.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,M.specularColorMapTransform)),_.specularIntensityMap&&(M.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,_){_.matcap&&(M.matcap.value=_.matcap)}function w(M,_){const I=e.get(_).light;M.referencePosition.value.setFromMatrixPosition(I.matrixWorld),M.nearDistance.value=I.shadow.camera.near,M.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Lw(s,e,t,r){let a={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(I,P){const C=P.program;r.uniformBlockBinding(I,C)}function p(I,P){let C=a[I.id];C===void 0&&(T(I),C=g(I),a[I.id]=C,I.addEventListener("dispose",M));const j=P.program;r.updateUBOMapping(I,j);const L=e.render.frame;l[I.id]!==L&&(y(I),l[I.id]=L)}function g(I){const P=x();I.__bindingPointIndex=P;const C=s.createBuffer(),j=I.__size,L=I.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,j,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,P,C),C}function x(){for(let I=0;I<d;I++)if(u.indexOf(I)===-1)return u.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(I){const P=a[I.id],C=I.uniforms,j=I.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let L=0,k=C.length;L<k;L++){const O=Array.isArray(C[L])?C[L]:[C[L]];for(let E=0,A=O.length;E<A;E++){const F=O[E];if(S(F,L,E,j)===!0){const D=F.__offset,X=Array.isArray(F.value)?F.value:[F.value];let Q=0;for(let Y=0;Y<X.length;Y++){const H=X[Y],ue=w(H);typeof H=="number"||typeof H=="boolean"?(F.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,D+Q,F.__data)):H.isMatrix3?(F.__data[0]=H.elements[0],F.__data[1]=H.elements[1],F.__data[2]=H.elements[2],F.__data[3]=0,F.__data[4]=H.elements[3],F.__data[5]=H.elements[4],F.__data[6]=H.elements[5],F.__data[7]=0,F.__data[8]=H.elements[6],F.__data[9]=H.elements[7],F.__data[10]=H.elements[8],F.__data[11]=0):(H.toArray(F.__data,Q),Q+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(I,P,C,j){const L=I.value,k=P+"_"+C;if(j[k]===void 0)return typeof L=="number"||typeof L=="boolean"?j[k]=L:j[k]=L.clone(),!0;{const O=j[k];if(typeof L=="number"||typeof L=="boolean"){if(O!==L)return j[k]=L,!0}else if(O.equals(L)===!1)return O.copy(L),!0}return!1}function T(I){const P=I.uniforms;let C=0;const j=16;for(let k=0,O=P.length;k<O;k++){const E=Array.isArray(P[k])?P[k]:[P[k]];for(let A=0,F=E.length;A<F;A++){const D=E[A],X=Array.isArray(D.value)?D.value:[D.value];for(let Q=0,Y=X.length;Q<Y;Q++){const H=X[Q],ue=w(H),V=C%j,ae=V%ue.boundary,re=V+ae;C+=ae,re!==0&&j-re<ue.storage&&(C+=j-re),D.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=C,C+=ue.storage}}}const L=C%j;return L>0&&(C+=j-L),I.__size=C,I.__cache={},this}function w(I){const P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=48,P.storage=48):I.isMatrix4?(P.boundary=64,P.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),P}function M(I){const P=I.target;P.removeEventListener("dispose",M);const C=u.indexOf(P.__bindingPointIndex);u.splice(C,1),s.deleteBuffer(a[P.id]),delete a[P.id],delete l[P.id]}function _(){for(const I in a)s.deleteBuffer(a[I]);u=[],a={},l={}}return{bind:f,update:p,dispose:_}}class Dw{constructor(e={}){const{canvas:t=Sy(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:x=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const T=new Uint32Array(4),w=new Int32Array(4);let M=null,_=null;const I=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$n,this.toneMapping=Ir,this.toneMappingExposure=1;const C=this;let j=!1,L=0,k=0,O=null,E=-1,A=null;const F=new qt,D=new qt;let X=null;const Q=new St(0);let Y=0,H=t.width,ue=t.height,V=1,ae=null,re=null;const B=new qt(0,0,H,ue),ee=new qt(0,0,H,ue);let Ne=!1;const ie=new zh;let fe=!1,Se=!1;const _e=new zt,Ce=new zt,Ie=new J,he=new qt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function Ue(){return O===null?V:1}let W=r;function mt(N,K){return t.getContext(N,K)}try{const N={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cc}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ke,!1),W===null){const K="webgl2";if(W=mt(K,N),W===null)throw mt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let et,rt,qe,xt,We,U,R,se,ge,ve,pe,Ye,Pe,Be,_t,Ee,Ve,it,at,He,vt,ut,Dt,q;function Le(){et=new OM(W),et.init(),ut=new Ew(W,et),rt=new LM(W,et,e,ut),qe=new yw(W,et),rt.reverseDepthBuffer&&y&&qe.buffers.depth.setReversed(!0),xt=new jM(W),We=new sw,U=new Mw(W,et,qe,We,rt,ut,xt),R=new IM(C),se=new FM(C),ge=new qy(W),Dt=new NM(W,ge),ve=new zM(W,ge,xt,Dt),pe=new HM(W,ve,ge,xt),at=new VM(W,rt,U),Ee=new DM(We),Ye=new rw(C,R,se,et,rt,Dt,Ee),Pe=new Pw(C,We),Be=new ow,_t=new fw(et),it=new RM(C,R,se,qe,pe,S,f),Ve=new xw(C,pe,rt),q=new Lw(W,xt,rt,qe),He=new PM(W,et,xt),vt=new BM(W,et,xt),xt.programs=Ye.programs,C.capabilities=rt,C.extensions=et,C.properties=We,C.renderLists=Be,C.shadowMap=Ve,C.state=qe,C.info=xt}Le();const de=new Rw(C,W);this.xr=de,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const N=et.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=et.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(N){N!==void 0&&(V=N,this.setSize(H,ue,!1))},this.getSize=function(N){return N.set(H,ue)},this.setSize=function(N,K,le=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=N,ue=K,t.width=Math.floor(N*V),t.height=Math.floor(K*V),le===!0&&(t.style.width=N+"px",t.style.height=K+"px"),this.setViewport(0,0,N,K)},this.getDrawingBufferSize=function(N){return N.set(H*V,ue*V).floor()},this.setDrawingBufferSize=function(N,K,le){H=N,ue=K,V=le,t.width=Math.floor(N*le),t.height=Math.floor(K*le),this.setViewport(0,0,N,K)},this.getCurrentViewport=function(N){return N.copy(F)},this.getViewport=function(N){return N.copy(B)},this.setViewport=function(N,K,le,ce){N.isVector4?B.set(N.x,N.y,N.z,N.w):B.set(N,K,le,ce),qe.viewport(F.copy(B).multiplyScalar(V).round())},this.getScissor=function(N){return N.copy(ee)},this.setScissor=function(N,K,le,ce){N.isVector4?ee.set(N.x,N.y,N.z,N.w):ee.set(N,K,le,ce),qe.scissor(D.copy(ee).multiplyScalar(V).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(N){qe.setScissorTest(Ne=N)},this.setOpaqueSort=function(N){ae=N},this.setTransparentSort=function(N){re=N},this.getClearColor=function(N){return N.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(N=!0,K=!0,le=!0){let ce=0;if(N){let Z=!1;if(O!==null){const Ae=O.texture.format;Z=Ae===Ih||Ae===Dh||Ae===Lh}if(Z){const Ae=O.texture.type,we=Ae===tr||Ae===cs||Ae===uo||Ae===ca||Ae===Nh||Ae===Ph,Ke=it.getClearColor(),Xe=it.getClearAlpha(),ot=Ke.r,ct=Ke.g,Ze=Ke.b;we?(T[0]=ot,T[1]=ct,T[2]=Ze,T[3]=Xe,W.clearBufferuiv(W.COLOR,0,T)):(w[0]=ot,w[1]=ct,w[2]=Ze,w[3]=Xe,W.clearBufferiv(W.COLOR,0,w))}else ce|=W.COLOR_BUFFER_BIT}K&&(ce|=W.DEPTH_BUFFER_BIT),le&&(ce|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Be.dispose(),_t.dispose(),We.dispose(),R.dispose(),se.dispose(),pe.dispose(),Dt.dispose(),q.dispose(),Ye.dispose(),de.dispose(),de.removeEventListener("sessionstart",hs),de.removeEventListener("sessionend",nr),Li.stop()};function me(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const N=xt.autoReset,K=Ve.enabled,le=Ve.autoUpdate,ce=Ve.needsUpdate,Z=Ve.type;Le(),xt.autoReset=N,Ve.enabled=K,Ve.autoUpdate=le,Ve.needsUpdate=ce,Ve.type=Z}function ke(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function dt(N){const K=N.target;K.removeEventListener("dispose",dt),Bt(K)}function Bt(N){Qt(N),We.remove(N)}function Qt(N){const K=We.get(N).programs;K!==void 0&&(K.forEach(function(le){Ye.releaseProgram(le)}),N.isShaderMaterial&&Ye.releaseShaderCache(N))}this.renderBufferDirect=function(N,K,le,ce,Z,Ae){K===null&&(K=Re);const we=Z.isMesh&&Z.matrixWorld.determinant()<0,Ke=xo(N,K,le,ce,Z);qe.setMaterial(ce,we);let Xe=le.index,ot=1;if(ce.wireframe===!0){if(Xe=ve.getWireframeAttribute(le),Xe===void 0)return;ot=2}const ct=le.drawRange,Ze=le.attributes.position;let wt=ct.start*ot,Lt=(ct.start+ct.count)*ot;Ae!==null&&(wt=Math.max(wt,Ae.start*ot),Lt=Math.min(Lt,(Ae.start+Ae.count)*ot)),Xe!==null?(wt=Math.max(wt,0),Lt=Math.min(Lt,Xe.count)):Ze!=null&&(wt=Math.max(wt,0),Lt=Math.min(Lt,Ze.count));const Et=Lt-wt;if(Et<0||Et===1/0)return;Dt.setup(Z,ce,Ke,le,Xe);let fn,ht=He;if(Xe!==null&&(fn=ge.get(Xe),ht=vt,ht.setIndex(fn)),Z.isMesh)ce.wireframe===!0?(qe.setLineWidth(ce.wireframeLinewidth*Ue()),ht.setMode(W.LINES)):ht.setMode(W.TRIANGLES);else if(Z.isLine){let Je=ce.linewidth;Je===void 0&&(Je=1),qe.setLineWidth(Je*Ue()),Z.isLineSegments?ht.setMode(W.LINES):Z.isLineLoop?ht.setMode(W.LINE_LOOP):ht.setMode(W.LINE_STRIP)}else Z.isPoints?ht.setMode(W.POINTS):Z.isSprite&&ht.setMode(W.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ht.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ht.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Je=Z._multiDrawStarts,ui=Z._multiDrawCounts,Rt=Z._multiDrawCount,pn=Xe?ge.get(Xe).bytesPerElement:1,di=We.get(ce).currentProgram.getUniforms();for(let Jt=0;Jt<Rt;Jt++)di.setValue(W,"_gl_DrawID",Jt),ht.render(Je[Jt]/pn,ui[Jt])}else if(Z.isInstancedMesh)ht.renderInstances(wt,Et,Z.count);else if(le.isInstancedBufferGeometry){const Je=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,ui=Math.min(le.instanceCount,Je);ht.renderInstances(wt,Et,ui)}else ht.render(wt,Et)};function Tt(N,K,le){N.transparent===!0&&N.side===ai&&N.forceSinglePass===!1?(N.side=zn,N.needsUpdate=!0,fs(N,K,le),N.side=Ur,N.needsUpdate=!0,fs(N,K,le),N.side=ai):fs(N,K,le)}this.compile=function(N,K,le=null){le===null&&(le=N),_=_t.get(le),_.init(K),P.push(_),le.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),N!==le&&N.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),_.setupLights();const ce=new Set;return N.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Ae=Z.material;if(Ae)if(Array.isArray(Ae))for(let we=0;we<Ae.length;we++){const Ke=Ae[we];Tt(Ke,le,Z),ce.add(Ke)}else Tt(Ae,le,Z),ce.add(Ae)}),P.pop(),_=null,ce},this.compileAsync=function(N,K,le=null){const ce=this.compile(N,K,le);return new Promise(Z=>{function Ae(){if(ce.forEach(function(we){We.get(we).currentProgram.isReady()&&ce.delete(we)}),ce.size===0){Z(N);return}setTimeout(Ae,10)}et.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Nn=null;function Mn(N){Nn&&Nn(N)}function hs(){Li.stop()}function nr(){Li.start()}const Li=new N_;Li.setAnimationLoop(Mn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(N){Nn=N,de.setAnimationLoop(N),N===null?Li.stop():Li.start()},de.addEventListener("sessionstart",hs),de.addEventListener("sessionend",nr),this.render=function(N,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(K),K=de.getCamera()),N.isScene===!0&&N.onBeforeRender(C,N,K,O),_=_t.get(N,P.length),_.init(K),P.push(_),Ce.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ie.setFromProjectionMatrix(Ce),Se=this.localClippingEnabled,fe=Ee.init(this.clippingPlanes,Se),M=Be.get(N,I.length),M.init(),I.push(M),de.enabled===!0&&de.isPresenting===!0){const Ae=C.xr.getDepthSensingMesh();Ae!==null&&Di(Ae,K,-1/0,C.sortObjects)}Di(N,K,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(ae,re),ze=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ze&&it.addToRenderList(M,N),this.info.render.frame++,fe===!0&&Ee.beginShadows();const le=_.state.shadowsArray;Ve.render(le,N,K),fe===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const ce=M.opaque,Z=M.transmissive;if(_.setupLights(),K.isArrayCamera){const Ae=K.cameras;if(Z.length>0)for(let we=0,Ke=Ae.length;we<Ke;we++){const Xe=Ae[we];zr(ce,Z,N,Xe)}ze&&it.render(N);for(let we=0,Ke=Ae.length;we<Ke;we++){const Xe=Ae[we];Or(M,N,Xe,Xe.viewport)}}else Z.length>0&&zr(ce,Z,N,K),ze&&it.render(N),Or(M,N,K);O!==null&&(U.updateMultisampleRenderTarget(O),U.updateRenderTargetMipmap(O)),N.isScene===!0&&N.onAfterRender(C,N,K),Dt.resetDefaultState(),E=-1,A=null,P.pop(),P.length>0?(_=P[P.length-1],fe===!0&&Ee.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,I.pop(),I.length>0?M=I[I.length-1]:M=null};function Di(N,K,le,ce){if(N.visible===!1)return;if(N.layers.test(K.layers)){if(N.isGroup)le=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(K);else if(N.isLight)_.pushLight(N),N.castShadow&&_.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||ie.intersectsSprite(N)){ce&&he.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Ce);const we=pe.update(N),Ke=N.material;Ke.visible&&M.push(N,we,Ke,le,he.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||ie.intersectsObject(N))){const we=pe.update(N),Ke=N.material;if(ce&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),he.copy(N.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),he.copy(we.boundingSphere.center)),he.applyMatrix4(N.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ke)){const Xe=we.groups;for(let ot=0,ct=Xe.length;ot<ct;ot++){const Ze=Xe[ot],wt=Ke[Ze.materialIndex];wt&&wt.visible&&M.push(N,we,wt,le,he.z,Ze)}}else Ke.visible&&M.push(N,we,Ke,le,he.z,null)}}const Ae=N.children;for(let we=0,Ke=Ae.length;we<Ke;we++)Di(Ae[we],K,le,ce)}function Or(N,K,le,ce){const Z=N.opaque,Ae=N.transmissive,we=N.transparent;_.setupLightsView(le),fe===!0&&Ee.setGlobalState(C.clippingPlanes,le),ce&&qe.viewport(F.copy(ce)),Z.length>0&&ir(Z,K,le),Ae.length>0&&ir(Ae,K,le),we.length>0&&ir(we,K,le),qe.buffers.depth.setTest(!0),qe.buffers.depth.setMask(!0),qe.buffers.color.setMask(!0),qe.setPolygonOffset(!1)}function zr(N,K,le,ce){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ce.id]===void 0&&(_.state.transmissionRenderTarget[ce.id]=new us(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?fo:tr,minFilter:Lr,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const Ae=_.state.transmissionRenderTarget[ce.id],we=ce.viewport||F;Ae.setSize(we.z,we.w);const Ke=C.getRenderTarget();C.setRenderTarget(Ae),C.getClearColor(Q),Y=C.getClearAlpha(),Y<1&&C.setClearColor(16777215,.5),C.clear(),ze&&it.render(le);const Xe=C.toneMapping;C.toneMapping=Ir;const ot=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),_.setupLightsView(ce),fe===!0&&Ee.setGlobalState(C.clippingPlanes,ce),ir(N,le,ce),U.updateMultisampleRenderTarget(Ae),U.updateRenderTargetMipmap(Ae),et.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Ze=0,wt=K.length;Ze<wt;Ze++){const Lt=K[Ze],Et=Lt.object,fn=Lt.geometry,ht=Lt.material,Je=Lt.group;if(ht.side===ai&&Et.layers.test(ce.layers)){const ui=ht.side;ht.side=zn,ht.needsUpdate=!0,go(Et,le,ce,fn,ht,Je),ht.side=ui,ht.needsUpdate=!0,ct=!0}}ct===!0&&(U.updateMultisampleRenderTarget(Ae),U.updateRenderTargetMipmap(Ae))}C.setRenderTarget(Ke),C.setClearColor(Q,Y),ot!==void 0&&(ce.viewport=ot),C.toneMapping=Xe}function ir(N,K,le){const ce=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,Ae=N.length;Z<Ae;Z++){const we=N[Z],Ke=we.object,Xe=we.geometry,ot=ce===null?we.material:ce,ct=we.group;Ke.layers.test(le.layers)&&go(Ke,K,le,Xe,ot,ct)}}function go(N,K,le,ce,Z,Ae){N.onBeforeRender(C,K,le,ce,Z,Ae),N.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Z.onBeforeRender(C,K,le,ce,N,Ae),Z.transparent===!0&&Z.side===ai&&Z.forceSinglePass===!1?(Z.side=zn,Z.needsUpdate=!0,C.renderBufferDirect(le,K,ce,Z,N,Ae),Z.side=Ur,Z.needsUpdate=!0,C.renderBufferDirect(le,K,ce,Z,N,Ae),Z.side=ai):C.renderBufferDirect(le,K,ce,Z,N,Ae),N.onAfterRender(C,K,le,ce,Z,Ae)}function fs(N,K,le){K.isScene!==!0&&(K=Re);const ce=We.get(N),Z=_.state.lights,Ae=_.state.shadowsArray,we=Z.state.version,Ke=Ye.getParameters(N,Z.state,Ae,K,le),Xe=Ye.getProgramCacheKey(Ke);let ot=ce.programs;ce.environment=N.isMeshStandardMaterial?K.environment:null,ce.fog=K.fog,ce.envMap=(N.isMeshStandardMaterial?se:R).get(N.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&N.envMap===null?K.environmentRotation:N.envMapRotation,ot===void 0&&(N.addEventListener("dispose",dt),ot=new Map,ce.programs=ot);let ct=ot.get(Xe);if(ct!==void 0){if(ce.currentProgram===ct&&ce.lightsStateVersion===we)return wi(N,Ke),ct}else Ke.uniforms=Ye.getUniforms(N),N.onBeforeCompile(Ke,C),ct=Ye.acquireProgram(Ke,Xe),ot.set(Xe,ct),ce.uniforms=Ke.uniforms;const Ze=ce.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ze.clippingPlanes=Ee.uniform),wi(N,Ke),ce.needsLights=_c(N),ce.lightsStateVersion=we,ce.needsLights&&(Ze.ambientLightColor.value=Z.state.ambient,Ze.lightProbe.value=Z.state.probe,Ze.directionalLights.value=Z.state.directional,Ze.directionalLightShadows.value=Z.state.directionalShadow,Ze.spotLights.value=Z.state.spot,Ze.spotLightShadows.value=Z.state.spotShadow,Ze.rectAreaLights.value=Z.state.rectArea,Ze.ltc_1.value=Z.state.rectAreaLTC1,Ze.ltc_2.value=Z.state.rectAreaLTC2,Ze.pointLights.value=Z.state.point,Ze.pointLightShadows.value=Z.state.pointShadow,Ze.hemisphereLights.value=Z.state.hemi,Ze.directionalShadowMap.value=Z.state.directionalShadowMap,Ze.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ze.spotShadowMap.value=Z.state.spotShadowMap,Ze.spotLightMatrix.value=Z.state.spotLightMatrix,Ze.spotLightMap.value=Z.state.spotLightMap,Ze.pointShadowMap.value=Z.state.pointShadowMap,Ze.pointShadowMatrix.value=Z.state.pointShadowMatrix),ce.currentProgram=ct,ce.uniformsList=null,ct}function _o(N){if(N.uniformsList===null){const K=N.currentProgram.getUniforms();N.uniformsList=Ql.seqWithValue(K.seq,N.uniforms)}return N.uniformsList}function wi(N,K){const le=We.get(N);le.outputColorSpace=K.outputColorSpace,le.batching=K.batching,le.batchingColor=K.batchingColor,le.instancing=K.instancing,le.instancingColor=K.instancingColor,le.instancingMorph=K.instancingMorph,le.skinning=K.skinning,le.morphTargets=K.morphTargets,le.morphNormals=K.morphNormals,le.morphColors=K.morphColors,le.morphTargetsCount=K.morphTargetsCount,le.numClippingPlanes=K.numClippingPlanes,le.numIntersection=K.numClipIntersection,le.vertexAlphas=K.vertexAlphas,le.vertexTangents=K.vertexTangents,le.toneMapping=K.toneMapping}function xo(N,K,le,ce,Z){K.isScene!==!0&&(K=Re),U.resetTextureUnits();const Ae=K.fog,we=ce.isMeshStandardMaterial?K.environment:null,Ke=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ha,Xe=(ce.isMeshStandardMaterial?se:R).get(ce.envMap||we),ot=ce.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ct=!!le.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Ze=!!le.morphAttributes.position,wt=!!le.morphAttributes.normal,Lt=!!le.morphAttributes.color;let Et=Ir;ce.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Et=C.toneMapping);const fn=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,ht=fn!==void 0?fn.length:0,Je=We.get(ce),ui=_.state.lights;if(fe===!0&&(Se===!0||N!==A)){const En=N===A&&ce.id===E;Ee.setState(ce,N,En)}let Rt=!1;ce.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==ui.state.version||Je.outputColorSpace!==Ke||Z.isBatchedMesh&&Je.batching===!1||!Z.isBatchedMesh&&Je.batching===!0||Z.isBatchedMesh&&Je.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Je.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Je.instancing===!1||!Z.isInstancedMesh&&Je.instancing===!0||Z.isSkinnedMesh&&Je.skinning===!1||!Z.isSkinnedMesh&&Je.skinning===!0||Z.isInstancedMesh&&Je.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Je.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Je.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Je.instancingMorph===!1&&Z.morphTexture!==null||Je.envMap!==Xe||ce.fog===!0&&Je.fog!==Ae||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Ee.numPlanes||Je.numIntersection!==Ee.numIntersection)||Je.vertexAlphas!==ot||Je.vertexTangents!==ct||Je.morphTargets!==Ze||Je.morphNormals!==wt||Je.morphColors!==Lt||Je.toneMapping!==Et||Je.morphTargetsCount!==ht)&&(Rt=!0):(Rt=!0,Je.__version=ce.version);let pn=Je.currentProgram;Rt===!0&&(pn=fs(ce,K,Z));let di=!1,Jt=!1,Ti=!1;const Ft=pn.getUniforms(),Kn=Je.uniforms;if(qe.useProgram(pn.program)&&(di=!0,Jt=!0,Ti=!0),ce.id!==E&&(E=ce.id,Jt=!0),di||A!==N){qe.buffers.depth.getReversed()?(_e.copy(N.projectionMatrix),Ey(_e),wy(_e),Ft.setValue(W,"projectionMatrix",_e)):Ft.setValue(W,"projectionMatrix",N.projectionMatrix),Ft.setValue(W,"viewMatrix",N.matrixWorldInverse);const Zn=Ft.map.cameraPosition;Zn!==void 0&&Zn.setValue(W,Ie.setFromMatrixPosition(N.matrixWorld)),rt.logarithmicDepthBuffer&&Ft.setValue(W,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Ft.setValue(W,"isOrthographic",N.isOrthographicCamera===!0),A!==N&&(A=N,Jt=!0,Ti=!0)}if(Z.isSkinnedMesh){Ft.setOptional(W,Z,"bindMatrix"),Ft.setOptional(W,Z,"bindMatrixInverse");const En=Z.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Ft.setValue(W,"boneTexture",En.boneTexture,U))}Z.isBatchedMesh&&(Ft.setOptional(W,Z,"batchingTexture"),Ft.setValue(W,"batchingTexture",Z._matricesTexture,U),Ft.setOptional(W,Z,"batchingIdTexture"),Ft.setValue(W,"batchingIdTexture",Z._indirectTexture,U),Ft.setOptional(W,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ft.setValue(W,"batchingColorTexture",Z._colorsTexture,U));const Ii=le.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&at.update(Z,le,pn),(Jt||Je.receiveShadow!==Z.receiveShadow)&&(Je.receiveShadow=Z.receiveShadow,Ft.setValue(W,"receiveShadow",Z.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Kn.envMap.value=Xe,Kn.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&K.environment!==null&&(Kn.envMapIntensity.value=K.environmentIntensity),Jt&&(Ft.setValue(W,"toneMappingExposure",C.toneMappingExposure),Je.needsLights&&vo(Kn,Ti),Ae&&ce.fog===!0&&Pe.refreshFogUniforms(Kn,Ae),Pe.refreshMaterialUniforms(Kn,ce,V,ue,_.state.transmissionRenderTarget[N.id]),Ql.upload(W,_o(Je),Kn,U)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Ql.upload(W,_o(Je),Kn,U),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Ft.setValue(W,"center",Z.center),Ft.setValue(W,"modelViewMatrix",Z.modelViewMatrix),Ft.setValue(W,"normalMatrix",Z.normalMatrix),Ft.setValue(W,"modelMatrix",Z.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){const En=ce.uniformsGroups;for(let Zn=0,Pn=En.length;Zn<Pn;Zn++){const yo=En[Zn];q.update(yo,pn),q.bind(yo,pn)}}return pn}function vo(N,K){N.ambientLightColor.needsUpdate=K,N.lightProbe.needsUpdate=K,N.directionalLights.needsUpdate=K,N.directionalLightShadows.needsUpdate=K,N.pointLights.needsUpdate=K,N.pointLightShadows.needsUpdate=K,N.spotLights.needsUpdate=K,N.spotLightShadows.needsUpdate=K,N.rectAreaLights.needsUpdate=K,N.hemisphereLights.needsUpdate=K}function _c(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(N,K,le){We.get(N.texture).__webglTexture=K,We.get(N.depthTexture).__webglTexture=le;const ce=We.get(N);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=le===void 0,ce.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,K){const le=We.get(N);le.__webglFramebuffer=K,le.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(N,K=0,le=0){O=N,L=K,k=le;let ce=!0,Z=null,Ae=!1,we=!1;if(N){const Xe=We.get(N);if(Xe.__useDefaultFramebuffer!==void 0)qe.bindFramebuffer(W.FRAMEBUFFER,null),ce=!1;else if(Xe.__webglFramebuffer===void 0)U.setupRenderTarget(N);else if(Xe.__hasExternalTextures)U.rebindTextures(N,We.get(N.texture).__webglTexture,We.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const Ze=N.depthTexture;if(Xe.__boundDepthTexture!==Ze){if(Ze!==null&&We.has(Ze)&&(N.width!==Ze.image.width||N.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(N)}}const ot=N.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(we=!0);const ct=We.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ct[K])?Z=ct[K][le]:Z=ct[K],Ae=!0):N.samples>0&&U.useMultisampledRTT(N)===!1?Z=We.get(N).__webglMultisampledFramebuffer:Array.isArray(ct)?Z=ct[le]:Z=ct,F.copy(N.viewport),D.copy(N.scissor),X=N.scissorTest}else F.copy(B).multiplyScalar(V).floor(),D.copy(ee).multiplyScalar(V).floor(),X=Ne;if(qe.bindFramebuffer(W.FRAMEBUFFER,Z)&&ce&&qe.drawBuffers(N,Z),qe.viewport(F),qe.scissor(D),qe.setScissorTest(X),Ae){const Xe=We.get(N.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+K,Xe.__webglTexture,le)}else if(we){const Xe=We.get(N.texture),ot=K||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xe.__webglTexture,le||0,ot)}E=-1},this.readRenderTargetPixels=function(N,K,le,ce,Z,Ae,we){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=We.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&we!==void 0&&(Ke=Ke[we]),Ke){qe.bindFramebuffer(W.FRAMEBUFFER,Ke);try{const Xe=N.texture,ot=Xe.format,ct=Xe.type;if(!rt.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=N.width-ce&&le>=0&&le<=N.height-Z&&W.readPixels(K,le,ce,Z,ut.convert(ot),ut.convert(ct),Ae)}finally{const Xe=O!==null?We.get(O).__webglFramebuffer:null;qe.bindFramebuffer(W.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(N,K,le,ce,Z,Ae,we){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=We.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&we!==void 0&&(Ke=Ke[we]),Ke){const Xe=N.texture,ot=Xe.format,ct=Xe.type;if(!rt.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=N.width-ce&&le>=0&&le<=N.height-Z){qe.bindFramebuffer(W.FRAMEBUFFER,Ke);const Ze=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ze),W.bufferData(W.PIXEL_PACK_BUFFER,Ae.byteLength,W.STREAM_READ),W.readPixels(K,le,ce,Z,ut.convert(ot),ut.convert(ct),0);const wt=O!==null?We.get(O).__webglFramebuffer:null;qe.bindFramebuffer(W.FRAMEBUFFER,wt);const Lt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await My(W,Lt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ze),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ae),W.deleteBuffer(Ze),W.deleteSync(Lt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,K=null,le=0){N.isTexture!==!0&&(to("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,N=arguments[1]);const ce=Math.pow(2,-le),Z=Math.floor(N.image.width*ce),Ae=Math.floor(N.image.height*ce),we=K!==null?K.x:0,Ke=K!==null?K.y:0;U.setTexture2D(N,0),W.copyTexSubImage2D(W.TEXTURE_2D,le,0,0,we,Ke,Z,Ae),qe.unbindTexture()},this.copyTextureToTexture=function(N,K,le=null,ce=null,Z=0){N.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,N=arguments[1],K=arguments[2],Z=arguments[3]||0,le=null);let Ae,we,Ke,Xe,ot,ct,Ze,wt,Lt;const Et=N.isCompressedTexture?N.mipmaps[Z]:N.image;le!==null?(Ae=le.max.x-le.min.x,we=le.max.y-le.min.y,Ke=le.isBox3?le.max.z-le.min.z:1,Xe=le.min.x,ot=le.min.y,ct=le.isBox3?le.min.z:0):(Ae=Et.width,we=Et.height,Ke=Et.depth||1,Xe=0,ot=0,ct=0),ce!==null?(Ze=ce.x,wt=ce.y,Lt=ce.z):(Ze=0,wt=0,Lt=0);const fn=ut.convert(K.format),ht=ut.convert(K.type);let Je;K.isData3DTexture?(U.setTexture3D(K,0),Je=W.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(U.setTexture2DArray(K,0),Je=W.TEXTURE_2D_ARRAY):(U.setTexture2D(K,0),Je=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,K.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,K.unpackAlignment);const ui=W.getParameter(W.UNPACK_ROW_LENGTH),Rt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),pn=W.getParameter(W.UNPACK_SKIP_PIXELS),di=W.getParameter(W.UNPACK_SKIP_ROWS),Jt=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Et.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Et.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Xe),W.pixelStorei(W.UNPACK_SKIP_ROWS,ot),W.pixelStorei(W.UNPACK_SKIP_IMAGES,ct);const Ti=N.isDataArrayTexture||N.isData3DTexture,Ft=K.isDataArrayTexture||K.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){const Kn=We.get(N),Ii=We.get(K),En=We.get(Kn.__renderTarget),Zn=We.get(Ii.__renderTarget);qe.bindFramebuffer(W.READ_FRAMEBUFFER,En.__webglFramebuffer),qe.bindFramebuffer(W.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Pn=0;Pn<Ke;Pn++)Ti&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,We.get(N).__webglTexture,Z,ct+Pn),N.isDepthTexture?(Ft&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,We.get(K).__webglTexture,Z,Lt+Pn),W.blitFramebuffer(Xe,ot,Ae,we,Ze,wt,Ae,we,W.DEPTH_BUFFER_BIT,W.NEAREST)):Ft?W.copyTexSubImage3D(Je,Z,Ze,wt,Lt+Pn,Xe,ot,Ae,we):W.copyTexSubImage2D(Je,Z,Ze,wt,Lt+Pn,Xe,ot,Ae,we);qe.bindFramebuffer(W.READ_FRAMEBUFFER,null),qe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ft?N.isDataTexture||N.isData3DTexture?W.texSubImage3D(Je,Z,Ze,wt,Lt,Ae,we,Ke,fn,ht,Et.data):K.isCompressedArrayTexture?W.compressedTexSubImage3D(Je,Z,Ze,wt,Lt,Ae,we,Ke,fn,Et.data):W.texSubImage3D(Je,Z,Ze,wt,Lt,Ae,we,Ke,fn,ht,Et):N.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Z,Ze,wt,Ae,we,fn,ht,Et.data):N.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Z,Ze,wt,Et.width,Et.height,fn,Et.data):W.texSubImage2D(W.TEXTURE_2D,Z,Ze,wt,Ae,we,fn,ht,Et);W.pixelStorei(W.UNPACK_ROW_LENGTH,ui),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Rt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,pn),W.pixelStorei(W.UNPACK_SKIP_ROWS,di),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Jt),Z===0&&K.generateMipmaps&&W.generateMipmap(Je),qe.unbindTexture()},this.copyTextureToTexture3D=function(N,K,le=null,ce=null,Z=0){return N.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ce=arguments[1]||null,N=arguments[2],K=arguments[3],Z=arguments[4]||0),to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,K,le,ce,Z)},this.initRenderTarget=function(N){We.get(N).__webglFramebuffer===void 0&&U.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?U.setTextureCube(N,0):N.isData3DTexture?U.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?U.setTexture2DArray(N,0):U.setTexture2D(N,0),qe.unbindTexture()},this.resetState=function(){L=0,k=0,O=null,qe.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}class sc extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class gc extends pa{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ac=new J,oc=new J,Eg=new zt,Qa=new fc,Hl=new hc,Ad=new J,wg=new J;class Iw extends un{constructor(e=new Bn,t=new gc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)ac.fromBufferAttribute(t,a-1),oc.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=ac.distanceTo(oc);e.setAttribute("lineDistance",new Yn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Hl.copy(r.boundingSphere),Hl.applyMatrix4(a),Hl.radius+=l,e.ray.intersectsSphere(Hl)===!1)return;Eg.copy(a).invert(),Qa.copy(e.ray).applyMatrix4(Eg);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=this.isLineSegments?2:1,g=r.index,y=r.attributes.position;if(g!==null){const S=Math.max(0,u.start),T=Math.min(g.count,u.start+u.count);for(let w=S,M=T-1;w<M;w+=p){const _=g.getX(w),I=g.getX(w+1),P=Gl(this,e,Qa,f,_,I);P&&t.push(P)}if(this.isLineLoop){const w=g.getX(T-1),M=g.getX(S),_=Gl(this,e,Qa,f,w,M);_&&t.push(_)}}else{const S=Math.max(0,u.start),T=Math.min(y.count,u.start+u.count);for(let w=S,M=T-1;w<M;w+=p){const _=Gl(this,e,Qa,f,w,w+1);_&&t.push(_)}if(this.isLineLoop){const w=Gl(this,e,Qa,f,T-1,S);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Gl(s,e,t,r,a,l){const u=s.geometry.attributes.position;if(ac.fromBufferAttribute(u,a),oc.fromBufferAttribute(u,l),t.distanceSqToSegment(ac,oc,Ad,wg)>r)return;Ad.applyMatrix4(s.matrixWorld);const f=e.ray.origin.distanceTo(Ad);if(!(f<e.near||f>e.far))return{distance:f,point:wg.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Tg=new J,bg=new J;class jh extends Iw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let a=0,l=t.count;a<l;a+=2)Tg.fromBufferAttribute(t,a),bg.fromBufferAttribute(t,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+Tg.distanceTo(bg);e.setAttribute("lineDistance",new Yn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cd extends Rn{constructor(e,t,r,a,l,u,d,f,p,g,x,y){super(null,u,d,f,p,g,a,l,x,y),this.isCompressedTexture=!0,this.image={width:t,height:r},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class F_ extends pa{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=y_,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class O_ extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Uw extends O_{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Rd=new zt,Ag=new J,Cg=new J;class kw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zh,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;Ag.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ag),Cg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cg),t.updateMatrixWorld(),Rd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Rd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Fw extends kw{constructor(){super(new P_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nd extends O_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Fw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Vh="\\[\\]\\.:\\/",Ow=new RegExp("["+Vh+"]","g"),Hh="[^"+Vh+"]",zw="[^"+Vh.replace("\\.","")+"]",Bw=/((?:WC+[\/:])*)/.source.replace("WC",Hh),jw=/(WCOD+)?/.source.replace("WCOD",zw),Vw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Hw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Gw=new RegExp("^"+Bw+jw+Vw+Hw+"$"),Ww=["material","materials","bones","map"];class Xw{constructor(e,t,r){const a=r||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();const r=this._targetGroup.nCachedObjects_,a=this._bindings[r];a!==void 0&&a.getValue(e,t)}setValue(e,t){const r=this._bindings;for(let a=this._targetGroup.nCachedObjects_,l=r.length;a!==l;++a)r[a].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}}class Pt{constructor(e,t,r){this.path=t,this.parsedPath=r||Pt.parseTrackName(t),this.node=Pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,r){return e&&e.isAnimationObjectGroup?new Pt.Composite(e,t,r):new Pt(e,t,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ow,"")}static parseTrackName(e){const t=Gw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const r={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){const l=r.nodeName.substring(a+1);Ww.indexOf(l)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=l)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const r=e.skeleton.getBoneByName(t);if(r!==void 0)return r}if(e.children){const r=function(l){for(let u=0;u<l.length;u++){const d=l[u];if(d.name===t||d.uuid===t)return d;const f=r(d.children);if(f)return f}return null},a=r(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const r=this.resolvedProperty;for(let a=0,l=r.length;a!==l;++a)e[t++]=r[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const r=this.resolvedProperty;for(let a=0,l=r.length;a!==l;++a)r[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const r=this.resolvedProperty;for(let a=0,l=r.length;a!==l;++a)r[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const r=this.resolvedProperty;for(let a=0,l=r.length;a!==l;++a)r[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,r=t.objectName,a=t.propertyName;let l=t.propertyIndex;if(e||(e=Pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let p=t.objectIndex;switch(r){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===p){p=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(p!==void 0){if(e[p]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[p]}}const u=e[a];if(u===void 0){const p=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+p+"."+a+" but it wasn't found.",e);return}let d=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?d=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(d=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(l!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[l]!==void 0&&(l=e.morphTargetDictionary[l])}f=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=l}else u.fromArray!==void 0&&u.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=u):Array.isArray(u)?(f=this.BindingType.EntireArray,this.resolvedProperty=u):this.propertyName=a;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Pt.Composite=Xw;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Rg=new zt;class $w{constructor(e,t,r=0,a=1/0){this.ray=new fc(e,t),this.near=r,this.far=a,this.camera=null,this.layers=new Fh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rg),this}intersectObject(e,t=!0,r=[]){return Mh(e,this,r,t),r.sort(Ng),r}intersectObjects(e,t=!0,r=[]){for(let a=0,l=e.length;a<l;a++)Mh(e[a],this,r,t);return r.sort(Ng),r}}function Ng(s,e){return s.distance-e.distance}function Mh(s,e,t,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let u=0,d=l.length;u<d;u++)Mh(l[u],e,t,!0)}}class Pg{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Sn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class qw extends jh{constructor(e=10,t=10,r=4473924,a=8947848){r=new St(r),a=new St(a);const l=t/2,u=e/t,d=e/2,f=[],p=[];for(let y=0,S=0,T=-d;y<=t;y++,T+=u){f.push(-d,0,T,d,0,T),f.push(T,0,-d,T,0,d);const w=y===l?r:a;w.toArray(p,S),S+=3,w.toArray(p,S),S+=3,w.toArray(p,S),S+=3,w.toArray(p,S),S+=3}const g=new Bn;g.setAttribute("position",new Yn(f,3)),g.setAttribute("color",new Yn(p,3));const x=new gc({vertexColors:!0,toneMapped:!1});super(g,x),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Yw extends jh{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],r=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],a=new Bn;a.setAttribute("position",new Yn(t,3)),a.setAttribute("color",new Yn(r,3));const l=new gc({vertexColors:!0,toneMapped:!1});super(a,l),this.type="AxesHelper"}setColors(e,t,r){const a=new St,l=this.geometry.attributes.color.array;return a.set(e),a.toArray(l,0),a.toArray(l,3),a.set(t),a.toArray(l,6),a.toArray(l,9),a.set(r),a.toArray(l,12),a.toArray(l,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Kw extends ds{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cc);const Lg={type:"change"},Gh={type:"start"},z_={type:"end"},Wl=new fc,Dg=new Ki,Zw=Math.cos(70*ic.DEG2RAD),nn=new J,On=2*Math.PI,kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Pd=1e-6;class Qw extends Kw{constructor(e,t=null){super(e,t),this.state=kt.NONE,this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ea.ROTATE,MIDDLE:ea.DOLLY,RIGHT:ea.PAN},this.touches={ONE:Zs.ROTATE,TWO:Zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new kr,this._lastTargetPosition=new J,this._quat=new kr().setFromUnitVectors(e.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pg,this._sphericalDelta=new Pg,this._scale=1,this._panOffset=new J,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new J,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=eT.bind(this),this._onPointerDown=Jw.bind(this),this._onPointerUp=tT.bind(this),this._onContextMenu=lT.bind(this),this._onMouseWheel=rT.bind(this),this._onKeyDown=sT.bind(this),this._onTouchStart=aT.bind(this),this._onTouchMove=oT.bind(this),this._onMouseDown=nT.bind(this),this._onMouseMove=iT.bind(this),this._interceptControlDown=cT.bind(this),this._interceptControlUp=uT.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lg),this.update(),this.state=kt.NONE}update(e=null){const t=this.object.position;nn.copy(t).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=On:r>Math.PI&&(r-=On),a<-Math.PI?a+=On:a>Math.PI&&(a-=On),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),t.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=nn.length();u=this._clampDistance(d*this._scale);const f=d-u;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),l=!!f}else if(this.object.isOrthographicCamera){const d=new J(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=f!==this.object.zoom;const p=new J(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),u=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Wl.origin.copy(this.object.position),Wl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wl.direction))<Zw?this.object.lookAt(this.target):(Dg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wl.intersectPlane(Dg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Pd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Pd||this._lastTargetPosition.distanceToSquared(this.target)>Pd?(this.dispatchEvent(Lg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nn.setFromMatrixColumn(t,0),nn.multiplyScalar(-e),this._panOffset.add(nn)}_panUp(e,t){this.screenSpacePanning===!0?nn.setFromMatrixColumn(t,1):(nn.setFromMatrixColumn(t,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(e),this._panOffset.add(nn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;nn.copy(a).sub(this.target);let l=nn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),a=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=a/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(r,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),a=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ft,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function Jw(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function eT(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function tT(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(z_),this.state=kt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function nT(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ea.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=kt.DOLLY;break;case ea.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=kt.ROTATE}break;case ea.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=kt.PAN}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(Gh)}function iT(s){switch(this.state){case kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function rT(s){this.enabled===!1||this.enableZoom===!1||this.state!==kt.NONE||(s.preventDefault(),this.dispatchEvent(Gh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(z_))}function sT(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function aT(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Zs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=kt.TOUCH_ROTATE;break;case Zs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=kt.TOUCH_PAN;break;default:this.state=kt.NONE}break;case 2:switch(this.touches.TWO){case Zs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=kt.TOUCH_DOLLY_PAN;break;case Zs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=kt.TOUCH_DOLLY_ROTATE;break;default:this.state=kt.NONE}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(Gh)}function oT(s){switch(this._trackPointer(s),this.state){case kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=kt.NONE}}function lT(s){this.enabled!==!1&&s.preventDefault()}function cT(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function uT(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const rs={aluminum:{label:"6061 铝合金",density:2.7,color:12109012,metalness:.72,roughness:.28},steel:{label:"304 不锈钢",density:7.93,color:10134706,metalness:.85,roughness:.22},anodized:{label:"阳极氧化蓝",density:2.7,color:3900150,metalness:.62,roughness:.3},abs:{label:"ABS 工程塑料",density:1.05,color:14870768,metalness:.08,roughness:.45},brass:{label:"H62 黄铜",density:8.43,color:13935432,metalness:.82,roughness:.25}},dT=Te.forwardRef(function({buildResult:e,isBuilding:t,materialKey:r,onMaterialChange:a,onQuickAction:l},u){const d=Te.useRef(null),f=Te.useRef(null),[p,g]=Te.useState("shaded_edges"),[x,y]=Te.useState(!1),[S,T]=Te.useState("Z"),[w,M]=Te.useState(100),[_,I]=Te.useState(null),[P,C]=Te.useState(!1);Te.useEffect(()=>{const D=d.current;if(!D)return;const X=new sc;X.background=null;const Q=new si(40,D.clientWidth/Math.max(1,D.clientHeight),.1,5e3);Q.up.set(0,0,1),Q.position.set(160,-160,125);const Y=new Dw({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Y.setPixelRatio(Math.min(window.devicePixelRatio,2)),Y.setSize(D.clientWidth,D.clientHeight),Y.localClippingEnabled=!0,Y.toneMapping=o_,Y.toneMappingExposure=1.15,D.appendChild(Y.domElement);const H=new Qw(Q,Y.domElement);H.enableDamping=!0,H.dampingFactor=.08,H.screenSpacePanning=!0;const ue=new Uw(14412542,1976635,1);ue.position.set(0,0,300),X.add(ue);const V=new Nd(16777215,1.8);V.position.set(180,-140,240),X.add(V);const ae=new Nd(9684477,.9);ae.position.set(-200,160,120),X.add(ae);const re=new Nd(16317180,.7);re.position.set(0,220,-100),X.add(re);const B=new qw(300,30,3359061,1976635);B.rotation.x=Math.PI/2,X.add(B);const ee=new Yw(45);X.add(ee);const Ne=new io;X.add(Ne);const ie=new Ki(new J(0,0,-1),9999),fe=new $w,Se=new ft;let _e={x:0,y:0};const Ce=Ue=>{_e={x:Ue.clientX,y:Ue.clientY}},Ie=Ue=>{if(Math.hypot(Ue.clientX-_e.x,Ue.clientY-_e.y)>5)return;const mt=f.current;if(!mt?.solidMesh||!mt?.faceGroups?.length)return;const et=Y.domElement.getBoundingClientRect();Se.x=(Ue.clientX-et.left)/et.width*2-1,Se.y=-((Ue.clientY-et.top)/et.height)*2+1,fe.setFromCamera(Se,Q);const rt=fe.intersectObject(mt.solidMesh,!1);if(rt.length>0){const qe=rt[0].faceIndex*3,xt=mt.faceGroups.find(We=>qe>=We.start&&qe<We.start+We.count);if(xt&&mt.faceInfos?.[xt.faceId]){const We=mt.faceInfos[xt.faceId];I(We),L(mt,xt);return}}I(null),j(mt)};Y.domElement.addEventListener("pointerdown",Ce),Y.domElement.addEventListener("pointerup",Ie);let he=0;const Re=()=>{he=requestAnimationFrame(Re),H.update(),Y.render(X,Q)};Re();const ze=new ResizeObserver(()=>{if(!D)return;const Ue=D.clientWidth,W=Math.max(1,D.clientHeight);Q.aspect=Ue/W,Q.updateProjectionMatrix(),Y.setSize(Ue,W)});return ze.observe(D),f.current={scene:X,camera:Q,renderer:Y,controls:H,modelGroup:Ne,clipPlane:ie,solidMesh:null,edgeLines:null,highlightMesh:null,faceGroups:[],faceInfos:[],bbox:null,hasFittedOnce:!1},()=>{cancelAnimationFrame(he),ze.disconnect(),Y.domElement.removeEventListener("pointerdown",Ce),Y.domElement.removeEventListener("pointerup",Ie),H.dispose(),Y.dispose(),Y.domElement.parentNode===D&&D.removeChild(Y.domElement)}},[]);function j(D){D.highlightMesh&&(D.modelGroup.remove(D.highlightMesh),D.highlightMesh.geometry.dispose(),D.highlightMesh.material.dispose(),D.highlightMesh=null)}function L(D,X){if(j(D),!D.solidMesh)return;const Q=D.solidMesh.geometry,Y=Q.getIndex(),H=Q.getAttribute("position"),ue=Q.getAttribute("normal");if(!Y)return;const V=[];for(let ee=X.start;ee<X.start+X.count;ee++)V.push(Y.getX(ee));const ae=new Bn;ae.setAttribute("position",H),ae.setAttribute("normal",ue),ae.setIndex(V);const re=new Oh({color:3718648,transparent:!0,opacity:.45,side:ai,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),B=new li(ae,re);D.modelGroup.add(B),D.highlightMesh=B}function k(D="iso"){const X=f.current;if(!X||!X.bbox)return;const{min:Q,max:Y}=X.bbox,H=new J((Q[0]+Y[0])/2,(Q[1]+Y[1])/2,(Q[2]+Y[2])/2),V=Math.max(Y[0]-Q[0],Y[1]-Q[1],Y[2]-Q[2],20)*1.95,ae={iso:new J(1,-1,.82),front:new J(0,-1,.001),back:new J(0,1,.001),right:new J(1,0,.001),left:new J(-1,0,.001),top:new J(.001,-.001,1)},re=(ae[D]||ae.iso).clone().normalize();X.camera.position.copy(H).addScaledVector(re,V),X.controls.target.copy(H),X.controls.update()}Te.useImperativeHandle(u,()=>({fitCamera:k,captureSnapshot:()=>{const D=f.current;return D?(D.renderer.render(D.scene,D.camera),D.renderer.domElement.toDataURL("image/png")):null},captureSixViews:()=>{const D=f.current;if(!D||!D.bbox)return[];const{renderer:X,scene:Q,camera:Y,controls:H,bbox:ue}=D,V=Y.position.clone(),ae=H.target.clone(),{min:re,max:B}=ue,ee=new J((re[0]+B[0])/2,(re[1]+B[1])/2,(re[2]+B[2])/2),ie=Math.max(B[0]-re[0],B[1]-re[1],B[2]-re[2],20)*2,fe=[{key:"FTL",label:"Front-Top-Left",dir:[-1,-1,.85]},{key:"BBR",label:"Back-Bottom-Right",dir:[1,1,-.75]},{key:"BTL",label:"Back-Top-Left",dir:[-1,1,.85]},{key:"FBR",label:"Front-Bottom-Right",dir:[1,-1,-.75]},{key:"TOP",label:"Top View",dir:[.001,-.001,1]},{key:"RIGHT",label:"Right View",dir:[1,0,.001]}],Se=Q.background;Q.background=new St(988970);const _e=fe.map(Ce=>{const Ie=new J(...Ce.dir).normalize();return Y.position.copy(ee).addScaledVector(Ie,ie),Y.lookAt(ee),X.render(Q,Y),{key:Ce.key,label:Ce.label,dataUrl:X.domElement.toDataURL("image/jpeg",.82)}});return Q.background=Se,Y.position.copy(V),H.target.copy(ae),H.update(),X.render(Q,Y),_e}})),Te.useEffect(()=>{const D=f.current;if(!D||!e?.mesh)return;j(D),D.solidMesh&&(D.modelGroup.remove(D.solidMesh),D.solidMesh.geometry.dispose(),D.solidMesh.material.dispose(),D.solidMesh=null),D.edgeLines&&(D.modelGroup.remove(D.edgeLines),D.edgeLines.geometry.dispose(),D.edgeLines.material.dispose(),D.edgeLines=null);const{mesh:X,edges:Q,faceInfos:Y,metrics:H}=e,ue=new Bn;ue.setAttribute("position",new Ht(X.vertices,3)),ue.setAttribute("normal",new Ht(X.normals,3)),ue.setIndex(new Ht(X.triangles,1));const V=rs[r]||rs.aluminum,ae=new F_({color:V.color,metalness:V.metalness,roughness:V.roughness,side:ai,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,clippingPlanes:x?[D.clipPlane]:[],wireframe:p==="wireframe",transparent:p==="xray",opacity:p==="xray"?.35:1}),re=new li(ue,ae);if(D.modelGroup.add(re),D.solidMesh=re,D.faceGroups=X.faceGroups||[],D.faceInfos=Y||[],D.bbox=H?.bbox||null,Q?.lines?.length){const B=new Bn;B.setAttribute("position",new Ht(Q.lines,3));const ee=new gc({color:p==="xray"?3718648:988970,transparent:!0,opacity:p==="shaded"?0:.72,clippingPlanes:x?[D.clipPlane]:[]}),Ne=new jh(B,ee);D.modelGroup.add(Ne),D.edgeLines=Ne}I(null),!D.hasFittedOnce&&D.bbox&&(k("iso"),D.hasFittedOnce=!0)},[e]),Te.useEffect(()=>{const D=f.current;if(!D)return;if(D.bbox&&x){const Y=S==="X"?0:S==="Y"?1:2,H=D.bbox.min[Y],ue=D.bbox.max[Y],V=H+(ue-H)*w/100,ae=S==="X"?new J(-1,0,0):S==="Y"?new J(0,-1,0):new J(0,0,-1);D.clipPlane.set(ae,V)}const X=x?[D.clipPlane]:[],Q=rs[r]||rs.aluminum;if(D.solidMesh){const Y=D.solidMesh.material;Y.color.setHex(Q.color),Y.metalness=Q.metalness,Y.roughness=Q.roughness,Y.wireframe=p==="wireframe",Y.transparent=p==="xray",Y.opacity=p==="xray"?.35:1,Y.clippingPlanes=X,Y.needsUpdate=!0}if(D.edgeLines){const Y=D.edgeLines.material;Y.color.setHex(p==="xray"?3718648:988970),Y.opacity=p==="shaded"?0:.72,Y.clippingPlanes=X,Y.needsUpdate=!0}},[p,r,x,S,w]);const O=e?.metrics,E=rs[r]||rs.aluminum,A=O?(O.volumeCm3*E.density).toFixed(1):"--",F=()=>{_?.qlSuggestion&&(navigator.clipboard?.writeText(_.qlSuggestion),C(!0),setTimeout(()=>C(!1),1200))};return h.jsxs("div",{className:"viewport-container",children:[h.jsx("div",{ref:d,style:{width:"100%",height:"100%"}}),h.jsxs("div",{className:"viewport-toolbar",children:[h.jsxs("button",{className:`btn btn-xs ${p==="shaded_edges"?"btn-active":"btn-ghost"}`,onClick:()=>g("shaded_edges"),title:"着色 + B-Rep 边线",children:[h.jsx(Wg,{size:13})," 着色+边线"]}),h.jsx("button",{className:`btn btn-xs ${p==="shaded"?"btn-active":"btn-ghost"}`,onClick:()=>g("shaded"),title:"纯实体着色",children:"实体"}),h.jsxs("button",{className:`btn btn-xs ${p==="xray"?"btn-active":"btn-ghost"}`,onClick:()=>g("xray"),title:"半透明 X-Ray 透视",children:[h.jsx(Kg,{size:13})," 透视"]}),h.jsxs("button",{className:`btn btn-xs ${p==="wireframe"?"btn-active":"btn-ghost"}`,onClick:()=>g("wireframe"),title:"三角网格线框",children:[h.jsx(Qg,{size:13})," 线框"]}),h.jsxs("button",{className:`btn btn-xs ${x?"btn-active":"btn-ghost"}`,onClick:()=>y(D=>!D),title:"剖切面检查内部结构",children:[h.jsx(Qx,{size:13})," 剖切"]}),h.jsx("select",{className:"select",style:{width:112,padding:"3px 6px",fontSize:11.5},value:r,onChange:D=>a(D.target.value),title:"工程材质与质量估算",children:Object.entries(rs).map(([D,X])=>h.jsx("option",{value:D,children:X.label},D))})]}),x&&h.jsxs("div",{className:"section-cut-bar",children:[h.jsx("span",{style:{fontSize:11.5,color:"var(--text-2)",fontWeight:600},children:"剖切轴"}),["X","Y","Z"].map(D=>h.jsx("button",{className:`btn btn-xs ${S===D?"btn-active":""}`,onClick:()=>T(D),children:D},D)),h.jsx("input",{type:"range",min:5,max:100,value:w,onChange:D=>M(Number(D.target.value)),className:"param-slider",style:{width:130}}),h.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:11},children:[w,"%"]})]}),h.jsx("div",{className:"viewport-views",children:h.jsxs("div",{className:"view-btn-group",children:[[["iso","等轴"],["front","前视"],["top","俯视"],["right","右视"]].map(([D,X])=>h.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>k(D),children:X},D)),h.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>k("iso"),title:"适配视图",children:h.jsx(e_,{size:12})})]})}),t&&h.jsx("div",{className:"building-overlay",children:h.jsxs("div",{className:"building-pill",children:[h.jsx(lo,{size:14,className:"spin",style:{color:"var(--accent)"}}),h.jsx("span",{children:"OpenCASCADE B-Rep 内核重算中..."})]})}),h.jsxs("div",{className:"viewport-hud-bottom",children:[O&&h.jsxs("div",{className:"hud-card",children:[h.jsxs("div",{className:"hud-metric",children:[h.jsx("span",{className:"hud-metric-label",children:"包围盒 (mm)"}),h.jsxs("span",{className:"hud-metric-val",children:[O.bbox.x," × ",O.bbox.y," × ",O.bbox.z]})]}),h.jsxs("div",{className:"hud-metric",children:[h.jsx("span",{className:"hud-metric-label",children:"体积 / 估算质量"}),h.jsxs("span",{className:"hud-metric-val",children:[O.volumeCm3," cm³ · ",A," g"]})]}),h.jsxs("div",{className:"hud-metric",children:[h.jsx("span",{className:"hud-metric-label",children:"B-Rep 拓扑"}),h.jsxs("span",{className:"hud-metric-val",children:[O.faceCount," 面 · ",O.edgeCount," 边"]})]}),h.jsxs("div",{className:"hud-metric",children:[h.jsx("span",{className:"hud-metric-label",children:"流形 / 耗时"}),h.jsxs("span",{className:`hud-metric-val ${O.watertight?"ok":""}`,children:[O.watertight?"WT=OK":"OPEN"," · ",O.buildMs," ms"]})]})]}),_&&h.jsxs("div",{className:"selection-pill",children:[h.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:3},children:[h.jsxs("div",{style:{fontSize:11.5,fontWeight:600,color:"#e0f2fe"},children:["选中 B-Rep 面 #",_.id," · ",_.geomType," (",_.area," mm²)"]}),h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[h.jsx("code",{style:{fontFamily:"var(--font-mono)",fontSize:11,color:"#7dd3fc"},children:_.qlSuggestion}),h.jsx("button",{className:"btn btn-xs",onClick:F,title:"复制 QL 选择器",children:P?h.jsx(Th,{size:11}):h.jsx(Yg,{size:11})})]})]}),l&&h.jsxs("div",{style:{display:"flex",gap:4},children:[h.jsx("button",{className:"btn btn-xs btn-primary",onClick:()=>l("shell",_.primaryTag),title:"以此面为开口向内抽壳",children:"抽壳"}),h.jsx("button",{className:"btn btn-xs",onClick:()=>l("fillet",_.primaryTag),title:"对此语义边倒圆角",children:"倒圆角"}),h.jsx("button",{className:"btn btn-xs",onClick:()=>l("chamfer",_.primaryTag),title:"对此语义边倒斜角",children:"倒斜角"})]})]})]})]})}),Ig={box:{label:"拉伸长方体 (Box)",props:{width:"60",depth:"40",height:"15",cornerRadius:"0",x:"0",y:"0",z:"0",operation:"union"}},cylinder:{label:"圆柱体 / 圆孔 (Cylinder)",props:{radius:"18",height:"20",x:"0",y:"0",z:"0",operation:"union"}},hole_pattern:{label:"阵列孔特征 (Hole Pattern)",props:{patternType:"radial",diameter:"8",count:"6",pcd:"70",cols:"2",rows:"2",spacingX:"40",spacingY:"26"}},shell:{label:"抽壳挖空 (Shell)",props:{face:"top",thickness:"2.5"}},fillet:{label:"语义倒圆角 (Fillet)",props:{selector:"top",radius:"2.0"}},chamfer:{label:"语义倒斜角 (Chamfer)",props:{selector:"top",distance:"1.5"}}};function hT({mode:s,onModeChange:e,params:t,onParamsChange:r,features:a,onFeaturesChange:l,onOpenSketch:u}){const[d,f]=Te.useState("params"),[p,g]=Te.useState(null),[x,y]=Te.useState(!1),[S,T]=Te.useState({key:"dim_a",label:"新尺寸",value:20,min:1,max:200,step:1,unit:"mm"}),[w,M]=Te.useState("box"),_=(E,A)=>{const F=Number(A);if(!Number.isFinite(F))return;const D=t.map((X,Q)=>Q===E?{...X,value:F}:X);r(D)},I=E=>{r(t.filter((A,F)=>F!==E))},P=()=>{const E=S.key.trim().replace(/[^a-zA-Z0-9_]/g,"_");!E||t.some(A=>A.key===E)||(r([...t,{...S,key:E,value:Number(S.value)||10,min:Number(S.min)||1,max:Number(S.max)||200,step:Number(S.step)||1}]),y(!1),T({key:`p_${t.length+1}`,label:"新参数",value:20,min:1,max:200,step:1,unit:"mm"}))},C=E=>{const A=Ig[E];if(!A)return;const F={id:`feat_${Date.now()}`,name:A.label.split(" ")[0],type:E,suppressed:!1,props:{...A.props}},D=[...a,F];l(D),g(F.id),s!=="timeline"&&e("timeline")},j=(E,A,F)=>{l(a.map(D=>D.id===E?{...D,props:{...D.props,[A]:F}}:D))},L=E=>{l(a.map(A=>A.id===E?{...A,suppressed:!A.suppressed}:A))},k=E=>{l(a.filter(A=>A.id!==E)),p===E&&g(null)},O=(E,A)=>{const F=E+A;if(F<0||F>=a.length)return;const D=[...a];[D[E],D[F]]=[D[F],D[E]],l(D)};return h.jsxs("div",{className:"left-pane",children:[h.jsxs("div",{className:"panel-tabs",children:[h.jsxs("button",{className:`panel-tab ${d==="params"?"active":""}`,onClick:()=>f("params"),children:[h.jsx(i_,{size:13})," 参数变量 (",t.length,")"]}),h.jsxs("button",{className:`panel-tab ${d==="timeline"?"active":""}`,onClick:()=>f("timeline"),children:[h.jsx(jx,{size:13})," 特征时间线 (",a.length,")"]})]}),d==="params"&&h.jsxs("div",{className:"panel-scroll",children:[h.jsxs("div",{className:"section-header",children:[h.jsx("span",{className:"section-title",children:"全局驱动参数 (Global Variables)"}),h.jsxs("button",{className:"btn btn-xs btn-primary",onClick:()=>y(E=>!E),children:[h.jsx(oo,{size:12})," 新增"]})]}),x&&h.jsxs("div",{className:"param-card",style:{borderColor:"var(--accent)"},children:[h.jsxs("div",{className:"feature-props",style:{marginTop:0,paddingTop:0,borderTop:"none"},children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"变量名 (代码引用)"}),h.jsx("input",{className:"input",value:S.key,onChange:E=>T({...S,key:E.target.value})})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"中文名称"}),h.jsx("input",{className:"input",value:S.label,onChange:E=>T({...S,label:E.target.value})})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"初始值"}),h.jsx("input",{type:"number",className:"input",value:S.value,onChange:E=>T({...S,value:E.target.value})})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"范围上限"}),h.jsx("input",{type:"number",className:"input",value:S.max,onChange:E=>T({...S,max:E.target.value})})]})]}),h.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:6,marginTop:8},children:[h.jsx("button",{className:"btn btn-xs",onClick:()=>y(!1),children:"取消"}),h.jsx("button",{className:"btn btn-xs btn-primary",onClick:P,children:"添加参数"})]})]}),t.length===0&&h.jsx("div",{style:{color:"var(--text-2)",fontSize:12,padding:"16px 6px",textAlign:"center"},children:"暂无全局参数，点击「新增」添加可实时拖动的驱动尺寸。"}),t.map((E,A)=>h.jsxs("div",{className:"param-card",children:[h.jsxs("div",{className:"param-row-top",children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0},children:[h.jsx("span",{className:"param-name",children:E.label||E.key}),h.jsx("span",{className:"param-key",children:E.key})]}),h.jsxs("div",{className:"param-input-wrap",children:[h.jsx("input",{type:"number",className:"param-num-input",value:E.value,step:E.step||1,onChange:F=>_(A,F.target.value)}),h.jsx("span",{className:"param-unit",children:E.unit==="cnt"?"个":E.unit||"mm"}),h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>I(A),title:"删除参数",children:h.jsx(co,{size:11})})]})]}),h.jsx("input",{type:"range",className:"param-slider",min:E.min??1,max:E.max??Math.max(200,E.value*2),step:E.step??1,value:E.value,onChange:F=>_(A,F.target.value)})]},E.key)),h.jsxs("div",{style:{marginTop:12,padding:10,borderRadius:"var(--radius-sm)",background:"rgba(56, 189, 248, 0.06)",border:"1px solid rgba(56, 189, 248, 0.2)",fontSize:11.5,color:"var(--text-2)",lineHeight:1.5},children:[h.jsx("strong",{style:{color:"var(--accent)"},children:"参数联动提示："}),"拖动滑块或输入数值后，OpenCASCADE B-Rep 实体会自动重算；导出 SolidWorks 方程式表（",h.jsx("code",{children:".txt"}),"）时将自动保留全部变量名与数值。"]})]}),d==="timeline"&&h.jsxs("div",{className:"panel-scroll",children:[h.jsxs("div",{className:"section-header",children:[h.jsx("span",{className:"section-title",children:"建模特征树 (FeatureManager)"}),h.jsxs("button",{className:"btn btn-xs btn-primary",onClick:u,children:[h.jsx(bh,{size:12})," 2D 草图拉伸"]})]}),s!=="timeline"&&h.jsxs("div",{style:{padding:"8px 10px",marginBottom:10,borderRadius:"var(--radius-sm)",background:"var(--warn-dim)",border:"1px solid rgba(245, 158, 11, 0.35)",fontSize:11.5,display:"flex",alignItems:"center",justifyContent:"space-between",gap:6},children:[h.jsxs("span",{children:["当前处于 ",h.jsx("b",{children:s.toUpperCase()})," 代码驱动模式"]}),h.jsx("button",{className:"btn btn-xs btn-primary",onClick:()=>e("timeline"),children:"切回时间线驱动"})]}),h.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[h.jsx("select",{className:"select",value:w,onChange:E=>M(E.target.value),children:Object.entries(Ig).map(([E,A])=>h.jsx("option",{value:E,children:A.label},E))}),h.jsxs("button",{className:"btn btn-sm btn-primary",onClick:()=>C(w),children:[h.jsx(oo,{size:13})," 添加"]})]}),a.length===0?h.jsxs("div",{style:{color:"var(--text-2)",fontSize:12,padding:18,textAlign:"center",border:"1px dashed var(--border)",borderRadius:8},children:["当前案例直接由右侧 ",h.jsx("b",{children:"ECIP 脚本"})," 定义高级特征（如放样/旋转/扫掠）。",h.jsx("br",{}),"你也可以点击上方「添加」或「2D 草图拉伸」从时间线开始构建零件。"]}):h.jsx("div",{className:"timeline-list",children:a.map((E,A)=>{const F=p===E.id;return h.jsxs("div",{className:`feature-item ${F?"selected":""} ${E.suppressed?"suppressed":""}`,children:[h.jsxs("div",{className:"feature-top",children:[h.jsxs("div",{className:"feature-title-wrap",onClick:()=>g(F?null:E.id),children:[h.jsx("span",{className:"feature-idx",children:A+1}),h.jsx("span",{className:"feature-name",children:E.name}),h.jsx("span",{className:"feature-type-tag",children:E.type})]}),h.jsxs("div",{className:"feature-actions",children:[h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>O(A,-1),title:"上移",children:h.jsx(Fx,{size:12})}),h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>O(A,1),title:"下移",children:h.jsx(kx,{size:12})}),h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>L(E.id),title:E.suppressed?"解除压缩":"压缩抑制",children:E.suppressed?h.jsx(zx,{size:12}):h.jsx(Kg,{size:12})}),h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>k(E.id),title:"删除",children:h.jsx(co,{size:12})})]})]}),F&&h.jsxs("div",{className:"feature-props",children:[(E.type==="box"||E.type==="cylinder"||E.type==="sketch_extrude")&&h.jsxs("div",{className:"prop-field full",children:[h.jsx("span",{className:"prop-label",children:"布尔运算"}),h.jsxs("select",{className:"select",value:E.props.operation||"union",onChange:D=>j(E.id,"operation",D.target.value),children:[h.jsx("option",{value:"union",children:"合并 / 凸台 (Union)"}),h.jsx("option",{value:"cut",children:"切除 / 挖孔 (Cut)"})]})]}),E.type==="box"&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"宽 X (表达式/mm)"}),h.jsx("input",{className:"input",value:E.props.width,onChange:D=>j(E.id,"width",D.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"深 Y (表达式/mm)"}),h.jsx("input",{className:"input",value:E.props.depth,onChange:D=>j(E.id,"depth",D.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"高 Z (表达式/mm)"}),h.jsx("input",{className:"input",value:E.props.height,onChange:D=>j(E.id,"height",D.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"四角圆角 R"}),h.jsx("input",{className:"input",value:E.props.cornerRadius??"0",onChange:D=>j(E.id,"cornerRadius",D.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"偏移 X / Y"}),h.jsxs("div",{style:{display:"flex",gap:4},children:[h.jsx("input",{className:"input",value:E.props.x??"0",onChange:D=>j(E.id,"x",D.target.value)}),h.jsx("input",{className:"input",value:E.props.y??"0",onChange:D=>j(E.id,"y",D.target.value)})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"偏移 Z"}),h.jsx("input",{className:"input",value:E.props.z??"0",onChange:D=>j(E.id,"z",D.target.value)})]})]}),E.type==="cylinder"&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"半径 R (可用参数)"}),h.jsx("input",{className:"input",value:E.props.radius,onChange:D=>j(E.id,"radius",D.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"高度 H"}),h.jsx("input",{className:"input",value:E.props.height,onChange:D=>j(E.id,"height",D.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"中心 X / Y"}),h.jsxs("div",{style:{display:"flex",gap:4},children:[h.jsx("input",{className:"input",value:E.props.x??"0",onChange:D=>j(E.id,"x",D.target.value)}),h.jsx("input",{className:"input",value:E.props.y??"0",onChange:D=>j(E.id,"y",D.target.value)})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"起始 Z"}),h.jsx("input",{className:"input",value:E.props.z??"0",onChange:D=>j(E.id,"z",D.target.value)})]})]}),E.type==="hole_pattern"&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field full",children:[h.jsx("span",{className:"prop-label",children:"阵列类型"}),h.jsxs("select",{className:"select",value:E.props.patternType||"radial",onChange:D=>j(E.id,"patternType",D.target.value),children:[h.jsx("option",{value:"radial",children:"圆周阵列 (Bolt Circle)"}),h.jsx("option",{value:"grid",children:"矩形网格阵列 (Grid)"})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"孔径 D"}),h.jsx("input",{className:"input",value:E.props.diameter,onChange:D=>j(E.id,"diameter",D.target.value)})]}),E.props.patternType==="grid"?h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"列数 / 行数"}),h.jsxs("div",{style:{display:"flex",gap:4},children:[h.jsx("input",{className:"input",value:E.props.cols??"2",onChange:D=>j(E.id,"cols",D.target.value)}),h.jsx("input",{className:"input",value:E.props.rows??"2",onChange:D=>j(E.id,"rows",D.target.value)})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"X 间距"}),h.jsx("input",{className:"input",value:E.props.spacingX??"40",onChange:D=>j(E.id,"spacingX",D.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"Y 间距"}),h.jsx("input",{className:"input",value:E.props.spacingY??"24",onChange:D=>j(E.id,"spacingY",D.target.value)})]})]}):h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"孔数量 N"}),h.jsx("input",{className:"input",value:E.props.count??"6",onChange:D=>j(E.id,"count",D.target.value)})]}),h.jsxs("div",{className:"prop-field full",children:[h.jsx("span",{className:"prop-label",children:"分度圆直径 PCD"}),h.jsx("input",{className:"input",value:E.props.pcd??"80",onChange:D=>j(E.id,"pcd",D.target.value)})]})]})]}),E.type==="shell"&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"开口面语义标签"}),h.jsxs("select",{className:"select",value:E.props.face||"top",onChange:D=>j(E.id,"face",D.target.value),children:[h.jsx("option",{value:"top",children:"top (顶面)"}),h.jsx("option",{value:"bottom",children:"bottom (底面)"}),h.jsx("option",{value:"front",children:"front (前面)"}),h.jsx("option",{value:"back",children:"back (后面)"}),h.jsx("option",{value:"left",children:"left (左面)"}),h.jsx("option",{value:"right",children:"right (右面)"})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"壁厚 (mm)"}),h.jsx("input",{className:"input",value:E.props.thickness,onChange:D=>j(E.id,"thickness",D.target.value)})]})]}),(E.type==="fillet"||E.type==="chamfer")&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"QL 语义边选择器"}),h.jsxs("select",{className:"select",value:E.props.selector||"top",onChange:D=>j(E.id,"selector",D.target.value),children:[h.jsx("option",{value:"top",children:"top (顶面边)"}),h.jsx("option",{value:"bottom",children:"bottom (底面边)"}),h.jsx("option",{value:"vertical",children:"vertical (竖直边)"}),h.jsx("option",{value:"circle",children:"circle (圆弧/孔边)"}),h.jsx("option",{value:"all",children:"all (全部边)"})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:E.type==="fillet"?"圆角半径 R":"倒角距离 C"}),h.jsx("input",{className:"input",value:E.type==="fillet"?E.props.radius:E.props.distance,onChange:D=>j(E.id,E.type==="fillet"?"radius":"distance",D.target.value)})]})]}),E.type==="sketch_extrude"&&h.jsxs(h.Fragment,{children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"草图平面"}),h.jsxs("select",{className:"select",value:E.props.plane||"XY",onChange:D=>j(E.id,"plane",D.target.value),children:[h.jsx("option",{value:"XY",children:"XY (顶平面)"}),h.jsx("option",{value:"XZ",children:"XZ (前平面)"}),h.jsx("option",{value:"YZ",children:"YZ (右平面)"})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"拉伸高度"}),h.jsx("input",{className:"input",value:E.props.height,onChange:D=>j(E.id,"height",D.target.value)})]})]})]})]},E.id)})})]})]})}function bn(s,e){if(typeof s=="number")return s;if(typeof s!="string")return 0;const t=s.trim();if(/^-?\d+(\.\d+)?$/.test(t))return parseFloat(t);try{const r=Object.keys(e||{}),a=r.map(d=>Number(e[d])),l=new Function(...r,`return (${t});`),u=Number(l(...a));return Number.isFinite(u)?u:0}catch{return 0}}function Ug(s=[]){const e=["' ParamCAD Studio - SolidWorks Global Variables & Equations","' Import via: SolidWorks -> Tools -> Equations -> Import..."];for(const t of s){const r=t.unit==="deg"?"deg":t.unit==="cnt"?"":"mm";e.push(`"${t.key}" = ${t.value}${r}`)}return e.join(`\r
`)+`\r
`}function Eh({docName:s="ParamCAD_Part",params:e=[],features:t=[],mode:r="timeline",stepFilename:a="ParamCAD_Part.step"}){const l={};for(const p of e)l[p.key]=Number(p.value);const d=[`Attribute VB_Name = "${(s||"ParamCAD_Part").replace(/[^a-zA-Z0-9_]/g,"_")||"ParamCAD_Part"}_Builder"`,"' ==============================================================================","' ParamCAD Studio -> SolidWorks Native Parametric VBA Macro",`' Part Name : ${s}`,"' Units     : Millimeters (converted to meters for SolidWorks API calls)","' How to use: SolidWorks -> Tools -> Macro -> New/Edit -> Paste & Run (F5)","' ==============================================================================","Option Explicit","","Dim swApp As SldWorks.SldWorks","Dim swModel As SldWorks.ModelDoc2","Dim swPart As SldWorks.PartDoc","Dim swFeatMgr As SldWorks.FeatureManager","Dim swSketchMgr As SldWorks.SketchManager","Dim swEqMgr As SldWorks.EquationMgr","Dim boolstatus As Boolean","Dim longstatus As Long, longwarnings As Long","","Sub main()","    Set swApp = Application.SldWorks","    Dim tmplPath As String","    tmplPath = swApp.GetUserPreferenceStringValue(swUserPreferenceStringValue_e.swDefaultTemplatePart)","    Set swModel = swApp.NewDocument(tmplPath, 0, 0, 0)","    Set swPart = swModel","    Set swFeatMgr = swModel.FeatureManager","    Set swSketchMgr = swModel.SketchManager","    Set swEqMgr = swModel.GetEquationMgr","","    ' 1. Register Global Parametric Variables in SolidWorks Equation Manager"];e.forEach((p,g)=>{const x=p.unit==="deg"?"deg":p.unit==="cnt"?"":"mm";d.push(`    swEqMgr.Add2 ${g}, """${p.key}"" = ${p.value}${x}", True`)}),d.push("");const f=(t||[]).filter(p=>!p.suppressed);if(r==="timeline"&&f.length>0){d.push("    ' 2. Build Native SolidWorks Features from Parametric Timeline");let p=1;for(const g of f){const x=g.props||{},y=S=>(bn(S,l)/1e3).toFixed(6);if(g.type==="box"){const S=y(x.width??60),T=y(x.depth??40),w=y(x.height??15),M=y(x.x??0),_=y(x.y??0),I=y(x.z??0),P=(Number(S)/2).toFixed(6),C=(Number(T)/2).toFixed(6);d.push(`    ' Feature: ${g.name} (Box ${bn(x.width,l)}x${bn(x.depth,l)}x${bn(x.height,l)} mm)`),d.push('    boolstatus = swModel.Extension.SelectByID2("Top Plane", "PLANE", 0, 0, 0, False, 0, Nothing, 0)'),d.push("    swSketchMgr.InsertSketch True"),d.push(`    swSketchMgr.CreateCenterRectangle ${M}, ${_}, 0, ${(Number(M)+Number(P)).toFixed(6)}, ${(Number(_)+Number(C)).toFixed(6)}, 0`),d.push("    swSketchMgr.InsertSketch True"),d.push(`    swFeatMgr.FeatureExtrusion2 True, False, False, 0, 0, ${w}, 0.01, False, False, False, False, 0, 0, False, False, False, False, True, True, True, ${Number(I)!==0?3:0}, ${I}, False`),d.push(""),p++}else if(g.type==="cylinder"){const S=y(x.radius??20),T=y(x.height??20),w=y(x.x??0),M=y(x.y??0),_=y(x.z??0),I=x.operation==="cut";d.push(`    ' Feature: ${g.name} (Cylinder R=${bn(x.radius,l)} H=${bn(x.height,l)} mm, op=${x.operation||"union"})`),d.push('    boolstatus = swModel.Extension.SelectByID2("Top Plane", "PLANE", 0, 0, 0, False, 0, Nothing, 0)'),d.push("    swSketchMgr.InsertSketch True"),d.push(`    swSketchMgr.CreateCircleByRadius ${w}, ${M}, 0, ${S}`),d.push("    swSketchMgr.InsertSketch True"),I?d.push(`    swFeatMgr.FeatureCut4 True, False, False, 1, 0, ${T}, 0.01, False, False, False, False, 0, 0, False, False, False, False, False, True, True, True, True, False, 0, 0, False, False`):d.push(`    swFeatMgr.FeatureExtrusion2 True, False, False, 0, 0, ${T}, 0.01, False, False, False, False, 0, 0, False, False, False, False, True, True, True, ${Number(_)!==0?3:0}, ${_}, False`),d.push(""),p++}else if(g.type==="hole_pattern"){const S=bn(x.diameter??8,l),T=(S/2e3).toFixed(6),w=Math.max(1,Math.round(bn(x.count??6,l))),M=bn(x.pcd??80,l),_=x.patternType||"radial";if(d.push(`    ' Feature: ${g.name} (${_} Hole Pattern, D=${S}mm, N=${w})`),d.push('    boolstatus = swModel.Extension.SelectByID2("Top Plane", "PLANE", 0, 0, 0, False, 0, Nothing, 0)'),d.push("    swSketchMgr.InsertSketch True"),_==="radial")for(let I=0;I<w;I++){const P=2*Math.PI*I/w,C=(M/2*Math.cos(P)/1e3).toFixed(6),j=(M/2*Math.sin(P)/1e3).toFixed(6);d.push(`    swSketchMgr.CreateCircleByRadius ${C}, ${j}, 0, ${T}`)}else{const I=Math.max(1,Math.round(bn(x.cols??2,l))),P=Math.max(1,Math.round(bn(x.rows??2,l))),C=bn(x.spacingX??40,l),j=bn(x.spacingY??24,l);for(let L=0;L<I;L++)for(let k=0;k<P;k++){const O=((L-(I-1)/2)*C/1e3).toFixed(6),E=((k-(P-1)/2)*j/1e3).toFixed(6);d.push(`    swSketchMgr.CreateCircleByRadius ${O}, ${E}, 0, ${T}`)}}d.push("    swSketchMgr.InsertSketch True"),d.push("    swFeatMgr.FeatureCut4 True, False, False, 1, 0, 0.2, 0.2, False, False, False, False, 0, 0, False, False, False, False, False, True, True, True, True, False, 0, 0, False, False"),d.push(""),p++}else if(g.type==="fillet"||g.type==="chamfer"){const S=y(x.radius??x.distance??2);d.push(`    ' Feature: ${g.name} (${g.type}, selector="${x.selector||"top"}", val=${bn(x.radius??x.distance??2,l)} mm)`),d.push(`    ' Note: For complex semantic edge selections, apply ${g.type} (${S} m) in SolidWorks or import the exact B-Rep STEP file.`),d.push("")}else if(g.type==="shell"){const S=y(x.thickness??2.5);d.push(`    ' Feature: ${g.name} (Shell thickness=${bn(x.thickness??2.5,l)} mm, open="${x.face||"top"}")`),d.push(`    ' Select the open face in SolidWorks and run: swPart.InsertFeatureShell ${S}, False`),d.push("")}else d.push(`    ' Feature: ${g.name} (${g.type}) — see paired exact B-Rep STEP file "${a}"`),d.push("")}d.push(`    ' Total sketches generated: ${p-1}`)}else d.push("    ' 2. Import exact OpenCASCADE B-Rep STEP solid generated by ParamCAD Studio"),d.push(`    ' Place "${a}" next to this macro or update the path below:`),d.push("    Dim stepPath As String"),d.push(`    stepPath = "${a}"`),d.push("    Dim importData As SldWorks.ImportStepData"),d.push("    Set importData = swApp.GetImportFileData(stepPath)"),d.push("    If Not importData Is Nothing Then"),d.push("        importData.MapConfigurationData = True"),d.push("    End If"),d.push('    Set swModel = swApp.LoadFile4(stepPath, "r", importData, longstatus)'),d.push("    If Not swModel Is Nothing Then"),d.push("        ' Re-attach Global Variables to imported B-Rep document"),d.push("        Set swEqMgr = swModel.GetEquationMgr"),e.forEach((p,g)=>{const x=p.unit==="deg"?"deg":p.unit==="cnt"?"":"mm";d.push(`        swEqMgr.Add2 ${g}, """${p.key}"" = ${p.value}${x}", True`)}),d.push("    End If");return d.push("    swModel.EditRebuild3"),d.push("    swModel.ViewZoomtofit2"),d.push(`    MsgBox "ParamCAD Studio model '${s}' loaded into SolidWorks!", vbInformation, "ParamCAD Studio"`),d.push("End Sub"),d.push(""),d.join(`\r
`)}function qi(s,e,t="application/octet-stream"){const r=s instanceof Blob?s:new Blob([s],{type:t}),a=URL.createObjectURL(r),l=document.createElement("a");l.href=a,l.download=e,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(a),1500)}function fT({mode:s,onModeChange:e,ecipCode:t,onEcipCodeChange:r,pipeCode:a,onPipeCodeChange:l,generatedECIP:u,params:d,features:f,docName:p,errorTriple:g,assertions:x,txHistory:y,onRollbackTx:S,onRunBuild:T}){const[w,M]=Jl.useState("ecip");Jl.useEffect(()=>{s==="pipe"?M("pipe"):s==="ecip"&&M("ecip")},[s]);const _=Te.useMemo(()=>Eh({docName:p,params:d,features:f,mode:s,stepFilename:`${p||"ParamCAD_Part"}.step`}),[p,d,f,s]),I=j=>{r(j),s!=="ecip"&&e("ecip")},P=j=>{l(j),s!=="pipe"&&e("pipe")},C=w==="ecip"?s==="timeline"&&u||t:w==="pipe"?a:_;return h.jsxs("div",{className:"code-pane",children:[h.jsxs("div",{className:"code-toolbar",children:[h.jsxs("div",{style:{display:"flex",gap:4},children:[h.jsxs("button",{className:`btn btn-xs ${w==="ecip"?"btn-active":""}`,onClick:()=>M("ecip"),title:"CADDesigner ECIP 显式上下文代码 + QL 语义查询",children:[h.jsx(kd,{size:12})," ECIP 脚本"]}),h.jsxs("button",{className:`btn btn-xs ${w==="pipe"?"btn-active":""}`,onClick:()=>M("pipe"),title:"Sculta-Pipe 声明式管道语法",children:[h.jsx(nv,{size:12})," Sculta-Pipe"]}),h.jsxs("button",{className:`btn btn-xs ${w==="sw_vba"?"btn-active":""}`,onClick:()=>M("sw_vba"),title:"实时同步生成的 SolidWorks VBA 宏源码",children:[h.jsx(Zg,{size:12})," SolidWorks VBA"]})]}),h.jsxs("div",{style:{display:"flex",gap:5,alignItems:"center"},children:[y.length>1&&h.jsxs("button",{className:"btn btn-xs",onClick:S,title:`事务回滚到上一个有效几何状态 (tx #${y.length-1})`,children:[h.jsx(t_,{size:12})," 回滚 tx"]}),h.jsxs("button",{className:"btn btn-xs btn-primary",onClick:()=>{w==="pipe"&&s!=="pipe"?e("pipe"):w==="ecip"&&s==="pipe"&&e("ecip"),T()},children:[h.jsx(Yx,{size:12})," 重建 B-Rep"]})]})]}),w==="ecip"&&s==="timeline"&&h.jsx("div",{style:{padding:"5px 10px",background:"rgba(56, 189, 248, 0.08)",borderBottom:"1px solid var(--border)",fontSize:11,color:"var(--text-2)",display:"flex",justifyContent:"space-between",alignItems:"center"},children:h.jsx("span",{children:"当前由左侧「特征时间线」编译生成（直接编辑代码将自动切换为 ECIP 代码模式）"})}),w==="pipe"&&h.jsxs("div",{style:{padding:"5px 10px",background:"rgba(167, 139, 250, 0.08)",borderBottom:"1px solid var(--border)",fontSize:11,color:"#ddd6fe"},children:["Sculta-Pipe 语法：",h.jsx("code",{children:'box(w,d,h) | fillet("vertical", r) | shell("top", t) | hole_grid(d,2,2,sx,sy)'})]}),w==="sw_vba"&&h.jsxs("div",{style:{padding:"5px 10px",background:"rgba(239, 68, 68, 0.1)",borderBottom:"1px solid var(--border)",fontSize:11,color:"#fca5a5",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[h.jsx("span",{children:"只读预览：可直接复制到 SolidWorks → 工具 → 宏 → 新建宏中运行"}),h.jsxs("button",{className:"btn btn-xs",onClick:()=>navigator.clipboard?.writeText(_),children:[h.jsx(Yg,{size:11})," 复制 VBA"]})]}),h.jsx("textarea",{className:"code-editor-area",spellCheck:!1,readOnly:w==="sw_vba",value:C,onChange:j=>{w==="ecip"?I(j.target.value):w==="pipe"&&P(j.target.value)},onKeyDown:j=>{(j.ctrlKey||j.metaKey)&&j.key==="Enter"&&(j.preventDefault(),T())}}),g&&h.jsxs("div",{className:"error-card",children:[h.jsxs("div",{className:"error-card-title",children:[h.jsx(iv,{size:14})," ECIP 结构化诊断 (ErrCau / ErrLoc / CorrAct)"]}),h.jsxs("div",{className:"error-triple",children:[h.jsx("span",{className:"error-k",children:"ErrCau:"}),h.jsx("span",{className:"error-v",children:g.ErrCau}),h.jsx("span",{className:"error-k",children:"ErrLoc:"}),h.jsx("span",{className:"error-v",children:g.ErrLoc}),h.jsx("span",{className:"error-k",children:"CorrAct:"}),h.jsx("span",{className:"error-v",style:{color:"#fde68a"},children:g.CorrAct})]})]}),!g&&x&&x.length>0&&h.jsxs("div",{style:{padding:"7px 10px",borderTop:"1px solid var(--border)",background:"var(--success-dim)",display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",fontSize:11.5},children:[h.jsx(Xg,{size:14,style:{color:"var(--success)"}}),h.jsx("span",{style:{color:"#86efac",fontWeight:600},children:"几何断言通过:"}),x.map((j,L)=>h.jsxs("span",{className:"tag-chip",style:{color:"#bbf7d0",borderColor:"rgba(34,197,94,0.35)"},children:[j.check," → ",j.actual]},L))]})]})}const pT=`# ECIP Parametric CAD API (OpenCASCADE B-Rep, Units: mm)
Rules:
1. Units are millimeters (mm). Every primitive starts at Z=0 and is centered on X and Y (unless origin=[x,y,z] is passed).
2. Explicit Context Imperative Paradigm: every operation takes explicit solid(s) and returns a new TaggedSolid. Always end with \`return model;\`.
3. Never hardcode dimensions inside geometry calls when they should be parameters — reference parameter variable names directly (they are injected into scope).
4. Use semantic selectors via \`ql\` or tag strings ("top", "bottom", "vertical", "horizontal", "circle", "top_rim", "all") instead of brittle indices.
5. Extend boolean cutting tools by +1..2 mm past outer faces to avoid coplanar grazing issues.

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
`;function At(s,e,t){for(const r of e){const a=s.match(r);if(a&&a[1]){const l=parseFloat(a[1]);if(Number.isFinite(l)&&l>0)return l}}return t}function Rr(s,e={},t){const r=sa.find(l=>l.id===s)||sa[0],a=r.params.map(l=>{if(e[l.key]!==void 0){const u=Number(e[l.key]);return{...l,value:u,min:Math.min(l.min,Math.max(.5,Math.floor(u*.4))),max:Math.max(l.max,Math.ceil(u*1.8))}}return{...l}});return{docName:t||r.name.split(" ")[0],summary:`基于需求自动精化参数并合成 ${r.name} 的显式 ECIP 参数化程序`,mode:"ecip",params:a,ecipCode:r.ecipCode,pipeCode:r.pipeCode}}function mT(s){const e=String(s).trim(),t=e.toLowerCase();if(/法兰|flange|螺栓盘|圆盘/.test(t)){const f=At(e,[/外径\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/d_out\s*[=:]?\s*(\d+(?:\.\d+)?)/i,/直径\s*(\d+(?:\.\d+)?)/],120),p=At(e,[/内径\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/通孔\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/d_in\s*[=:]?\s*(\d+(?:\.\d+)?)/i],Math.round(f*.38)),g=Math.round(At(e,[/(\d+)\s*孔/,/(\d+)\s*个.*孔/,/(\d+)\s*holes?/i],8)),x=At(e,[/孔径\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/m(\d+)/i],11),y=At(e,[/厚[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],16),S=Math.round((f+Math.max(p+20,f*.56))/2);return Rr("flange_8hole",{d_out:f,d_in:p,hole_n:g,hole_d:x,flange_t:y,pcd:S,hub_d:Math.round(p+(S-p)*.45)},`${g}孔法兰盘_OD${f}`)}if(/外壳|壳体|树莓派|盒|enclosure|case|housing|开发板/.test(t)){const f=At(e,[/长[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/(\d+)\s*[x×*]\s*\d+/],92),p=At(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d+\s*[x×*]\s*(\d+)/],64),g=At(e,[/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d+\s*[x×*]\s*\d+\s*[x×*]\s*(\d+)/],26),x=At(e,[/壁厚\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/厚[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],2.5);return Rr("devboard_enclosure",{board_w:f,board_d:p,box_h:g,wall_t:x,hole_sx:Math.max(20,Math.round(f-20)),hole_sy:Math.max(16,Math.round(p-18))},`参数化外壳_${f}x${p}x${g}`)}if(/支架|bracket|托架|角码|l型|l-/.test(t)){const f=At(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/长\s*(\d+(?:\.\d+)?)/],80),p=At(e,[/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],52),g=At(e,[/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],58),x=At(e,[/厚[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],7),y=At(e,[/孔径\s*[=:：]?\s*(\d+(?:\.\d+)?)/],6.6);return Rr("l_bracket_rib",{w:f,d:p,h:g,t:x,hole_d:y,pitch:Math.round(f*.6)},`L型支架_${f}x${g}`)}if(/散热|翅片|heatsink|fin/.test(t)){const f=At(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/长\s*(\d+(?:\.\d+)?)/],90),p=At(e,[/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],70),g=Math.round(At(e,[/(\d+)\s*[片个条].*翅/,/(\d+)\s*fins?/i],11)),x=At(e,[/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],24);return Rr("finned_heatsink",{width:f,depth:p,fin_n:g,fin_h:x},`散热器_${g}翅`)}if(/轴|shaft|回转|阶梯/.test(t)){const f=At(e,[/d1\s*[=:]?\s*(\d+)/i,/轴径\s*(\d+)/],24),p=At(e,[/d2\s*[=:]?\s*(\d+)/i,/最大.*径\s*(\d+)/],Math.round(f*1.5));return Rr("stepped_shaft",{d1:f,d2:p},`阶梯传动轴_D${p}`)}if(/螺钉|螺丝|螺栓|screw|bolt/.test(t)){const f=At(e,[/m(\d+)/i,/直径\s*(\d+)/],12),p=At(e,[/长[度]?\s*(\d+)/,/m\d+\s*[x×*]\s*(\d+)/i],45);return Rr("socket_cap_screw",{d_nom:f,shank_l:p,head_d:Math.round(f*1.5),head_h:f,hex_s:Math.max(4,Math.round(f*.8))},`内六角螺钉_M${f}x${p}`)}if(/放样|loft|天圆地方|风管|管道|转接/.test(t)){const f=At(e,[/方.*?(\d+)/,/宽\s*(\d+)/],74),p=At(e,[/圆.*?(\d+)/,/外径\s*(\d+)/],44),g=At(e,[/高[度]?\s*(\d+)/],62);return Rr("loft_transition_duct",{sq_w:f,out_d:p,total_h:g},`天圆地方接头_${f}_${p}`)}if(/弹簧|spring|螺旋|helix/.test(t)){const f=At(e,[/半径\s*(\d+(?:\.\d+)?)/,/中径\s*(\d+(?:\.\d+)?)/],18),p=At(e,[/(\d+(?:\.\d+)?)\s*圈/,/(\d+(?:\.\d+)?)\s*turns?/i],4),g=At(e,[/节距\s*(\d+(?:\.\d+)?)/],10);return Rr("helical_spring",{coil_r:f,turns:p,pitch:g},`螺旋弹簧_${p}圈`)}const r=At(e,[/长[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/(\d+)\s*[x×*]\s*\d+/],84),a=At(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d+\s*[x×*]\s*(\d+)/],56),l=At(e,[/厚[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d+\s*[x×*]\s*\d+\s*[x×*]\s*(\d+)/],10),u=At(e,[/孔径\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/直径\s*(\d+(?:\.\d+)?)/],6.5),d=At(e,[/中心孔\s*[=:：]?\s*(\d+(?:\.\d+)?)/],Math.round(Math.min(r,a)*.36));return{docName:`定制机械安装板_${r}x${a}`,summary:`根据描述「${e.slice(0,48)}」自动构建带圆角、中心定位孔与四角安装孔的参数化安装板（如需自由生成任意复杂造型，可在右上角设置填入大模型 API Key）`,mode:"ecip",params:[{key:"w",label:"板长 (X)",value:r,min:30,max:240,step:2,unit:"mm"},{key:"d",label:"板宽 (Y)",value:a,min:24,max:200,step:2,unit:"mm"},{key:"t",label:"板厚 (Z)",value:l,min:3,max:40,step:1,unit:"mm"},{key:"corner_r",label:"四角圆角 R",value:6,min:1,max:20,step:.5,unit:"mm"},{key:"center_d",label:"中心定位孔径",value:d,min:6,max:80,step:1,unit:"mm"},{key:"hole_d",label:"安装孔径",value:u,min:3,max:16,step:.5,unit:"mm"},{key:"chamfer_d",label:"顶部倒角",value:1,min:.3,max:3,step:.1,unit:"mm"}],pipeCode:'rbox(w, d, t, corner_r) | hole(center_d, 0, 0) | hole_grid(hole_d, 2, 2, w - 18, d - 18) | chamfer("top", chamfer_d)',ecipCode:`// 定制参数化安装板 (ECIP 显式上下文代码)
const plate = make_rounded_box_rsolid(w, d, t, corner_r, { name: "mounting_plate" });

// 中心定位通孔
let model = hole_rsolid(plate, center_d, [[0, 0]]);

// 四角安装孔网格
const corner_pts = grid_points(2, 2, w - 18, d - 18);
model = hole_rsolid(model, hole_d, corner_pts);

// 顶面边缘倒斜角
model = chamfer_rsolid(model, ql.edges().where(ql.tag("top")), chamfer_d);

assert_bbox(model, { x: w, y: d, z: t });
return model;`}}const B_="paramcad_llm_settings_v1";function gT(){try{const s=localStorage.getItem(B_);if(s)return JSON.parse(s)}catch{}return{baseUrl:"https://api.openai.com/v1",apiKey:"",model:"gpt-4o-mini",enableVision:!0,maxRetries:3}}function _T(s){localStorage.setItem(B_,JSON.stringify(s))}async function Ld(s,e,{temperature:t=.35}={}){const r=`${s.baseUrl.replace(/\/+$/,"")}/chat/completions`,a=await fetch(r,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${s.apiKey}`},body:JSON.stringify({model:s.model,temperature:t,messages:e})});if(!a.ok){const u=await a.text().catch(()=>"");throw new Error(`LLM HTTP ${a.status}: ${u.slice(0,260)}`)}return(await a.json())?.choices?.[0]?.message?.content||""}function Dd(s){const e=s.match(/```(?:json)?\s*([\s\S]*?)```/i),t=e?e[1]:s,r=t.indexOf("{"),a=t.lastIndexOf("}");if(r===-1||a===-1)throw new Error("LLM 未返回有效的 JSON 结构");return JSON.parse(t.slice(r,a+1))}async function xT({prompt:s,imageDataUrl:e,settings:t,onStageUpdate:r,executeInKernel:a,captureSixViews:l}){const u=ov(s,2);if(!t?.apiKey?.trim()){r({stage:"T1",status:"running",detail:"未检测到云端 LLM API Key，启用内置离线参数化意图解析引擎 + 知识库检索..."});const P=mT(s);r({stage:"T1",status:"done",detail:`需求精化完成：提取 ${P.params.length} 个驱动参数，检索匹配案例 ${u.map(L=>L.name).join("、")||"通用安装板"}`,params:P.params,docName:P.docName}),r({stage:"T2",status:"done",detail:"已生成显式上下文 ECIP 代码（含 QL 语义选择器与几何断言）",code:P.ecipCode}),r({stage:"T3",status:"running",detail:"正在 OpenCASCADE B-Rep 内核中编译并验证流形拓扑..."});const C=await a({docName:P.docName,mode:"ecip",params:P.params,ecipCode:P.ecipCode,pipeCode:P.pipeCode});r({stage:"T3",status:"done",detail:`B-Rep 生成成功！包围盒 ${C.metrics.bbox.x}×${C.metrics.bbox.y}×${C.metrics.bbox.z} mm，体积 ${C.metrics.volumeCm3} cm³，${C.metrics.faceCount} 个解析面，水密流形 WT=OK`,metrics:C.metrics}),await new Promise(L=>setTimeout(L,120));const j=l?l():[];return r({stage:"T4",status:"done",detail:"已自动拍摄 CADDesigner 6 视角工程渲染图（FTL / BBR / BTL / FBR / TOP / RIGHT）。配置大模型 API Key 后还可开启多视角 VQA 自动视觉纠错！",sixViews:j,passed:!0}),{...P,buildRes:C,sixViews:j}}r({stage:"T1",status:"running",detail:`T1 需求精化中（模型: ${t.model}，检索到 ${u.length} 个相似知识库案例）...`});const d=e&&t.enableVision?[{type:"text",text:`User conceptual design request:
${s}

Analyze the text and sketch image, and output a structured parametric CAD specification JSON.`},{type:"image_url",image_url:{url:e}}]:`User conceptual design request:
${s}

Output a structured parametric CAD specification JSON.`,f=await Ld(t,[{role:"system",content:`You are CADDesigner T1 (Requirement Refinement Tool). Translate vague mechanical/industrial CAD requests into concrete millimeter parametric specifications.
Return ONLY valid JSON with this exact schema:
{
  "docName": "short_part_name",
  "summary": "concise Chinese design summary",
  "modelingSteps": ["step 1", "step 2", ...],
  "params": [
    { "key": "snake_case_id", "label": "中文标签", "value": 80, "min": 20, "max": 200, "step": 1, "unit": "mm" }
  ]
}`},{role:"user",content:d}]),p=Dd(f),g=(p.params||[]).map(P=>({key:String(P.key).replace(/[^a-zA-Z0-9_]/g,"_"),label:P.label||P.key,value:Number(P.value)||20,min:Number(P.min)||1,max:Number(P.max)||Math.max(100,Number(P.value)*2),step:Number(P.step)||1,unit:P.unit||"mm"}));r({stage:"T1",status:"done",detail:`需求精化完成：${p.summary}（共 ${g.length} 个驱动参数）`,params:g,docName:p.docName||"AI_Part"});const x=u.map(P=>`### Reference Case: ${P.name}
Parameters: ${JSON.stringify(P.params.map(C=>`${C.key}=${C.value}`))}
\`\`\`js
${P.ecipCode}
\`\`\``).join(`

`);let y=[{role:"system",content:`You are CADDesigner T2 (Knowledge-Constrained ECIP CAD Code Generator).
Write clean, executable JavaScript using ONLY the ECIP API below.
${pT}

${x?`## Retrieved Knowledge Base Cases
${x}`:""}

Output ONLY a JSON object:
{
  "ecipCode": "// valid ECIP JS ending with: return model;"
}`},{role:"user",content:`Detailed Design Specification (D_final):
${JSON.stringify({docName:p.docName,summary:p.summary,modelingSteps:p.modelingSteps,params:g},null,2)}

Generate parametric ECIP code using the exact parameter variable names in \`params\`. End with \`return model;\`.`}];const S=Math.max(1,Number(t.maxRetries)||3);let T="",w=null;for(let P=1;P<=S;P++){r({stage:"T2",status:"running",detail:P===1?"T2 知识约束代码生成中（注入 ECIP API 文档 + 相似案例）...":`T2→T3 自动错误修复迭代 (第 ${P}/${S} 次尝试)...`});const C=await Ld(t,y,{temperature:.25});T=Dd(C).ecipCode||"",r({stage:"T3",status:"running",detail:`正在 OpenCASCADE WASM 内核中执行第 ${P} 版 ECIP 脚本...`,code:T});try{w=await a({docName:p.docName||"AI_Part",mode:"ecip",params:g,ecipCode:T,pipeCode:""}),r({stage:"T3",status:"done",detail:`第 ${P} 次编译通过！包围盒 ${w.metrics.bbox.x}×${w.metrics.bbox.y}×${w.metrics.bbox.z} mm，${w.metrics.faceCount} 解析面，WT=${w.metrics.watertight?"OK":"OPEN"}`,metrics:w.metrics,code:T});break}catch(L){const k=`Execution failed with structured ECIP error:
ErrCau: ${L.ErrCau||L.message}
ErrLoc: ${L.ErrLoc||"unknown"}
CorrAct: ${L.CorrAct||"fix geometry constraints"}`;if(P===S)throw new Error(`经过 ${S} 次自动修复仍执行失败：${L.ErrCau||L.message}`);y.push({role:"assistant",content:C}),y.push({role:"user",content:`${k}

Please fix the ECIP code and return ONLY the corrected JSON { "ecipCode": "..." }.`})}}await new Promise(P=>setTimeout(P,150));const M=l?l():[];let _="已生成 6 视角工程渲染图。",I=!0;if(t.enableVision&&M.length>0){r({stage:"T4",status:"running",detail:"T4 多视角视觉检查中（分析 6 视角几何结构与需求一致性）...",sixViews:M});try{const P=[{type:"text",text:`You are CADDesigner T4 (Visual Feedback Tool).
Design requirement: ${p.summary}
Computed B-Rep metrics: ${JSON.stringify(w.metrics)}
Inspect these 4 key rendered views and output JSON:
{ "pass": true/false, "critique": "concise Chinese visual evaluation and suggestions" }`},...[M[0],M[1],M[4],M[5]].filter(Boolean).map(L=>({type:"image_url",image_url:{url:L.dataUrl}}))],C=await Ld(t,[{role:"user",content:P}],{temperature:.2}),j=Dd(C);I=!!j.pass,_=j.critique||_}catch(P){_=`已渲染 6 视角预览（当前模型未启用视觉分析或返回异常：${P.message}）`}}return r({stage:"T4",status:"done",detail:_,sixViews:M,passed:I}),{docName:p.docName||"AI_Part",summary:p.summary,mode:"ecip",params:g,ecipCode:T,buildRes:w,sixViews:M}}const vT=["做一个 8 孔法兰盘，外径 130，内径 50，厚 18","做一个树莓派开发板外壳，长 95 宽 65 高 28 壁厚 2.5","做一个 L 型加强筋支架，宽 85 高 60 板厚 8","做一个 12 片翅片的铝合金散热器，宽 100 深 75","做一个 M10x40 内六角圆柱头螺钉","做一个天圆地方过渡管道，方形 80 转圆径 48 高 65","做一个 5 圈的螺旋压缩弹簧，半径 18 节距 11"];function yT({onExecuteFromAgent:s,onCaptureSixViews:e,onSaveToCaseKB:t}){const[r,a]=Te.useState(()=>gT()),[l,u]=Te.useState(!1),[d,f]=Te.useState(""),[p,g]=Te.useState(null),[x,y]=Te.useState(!1),[S,T]=Te.useState([{id:"welcome",role:"agent",stage:"INFO",text:`你好！我是集成 CADDesigner（ReAct 四阶段闭环）+ ECIP 范式 + 知识库检索的智能建模助手。
你可以直接输入中文需求（支持附带手绘草图），我会为你自动精化参数、生成可编辑 ECIP 代码并在 OpenCASCADE 内核中重建精确 B-Rep 实体。无需 API Key 即可离线试用常见机械件！`}]),w=Te.useRef(null),M=Te.useRef(null),_=L=>{T(k=>[...k,{id:`m_${Date.now()}_${Math.random()}`,...L}]),setTimeout(()=>{M.current&&(M.current.scrollTop=M.current.scrollHeight)},30)},I=L=>{const k=L.target.files?.[0];if(!k)return;const O=new FileReader;O.onload=()=>g(O.result),O.readAsDataURL(k)},P=async L=>{const k=(L??d).trim();if(!k&&!p||x)return;f("");const O=p;g(null),y(!0),_({role:"user",text:k||"（根据草图生成参数化 CAD 模型）",image:O});try{await xT({prompt:k||"请根据上传的草图设计参数化机械零件",imageDataUrl:O,settings:r,executeInKernel:s,captureSixViews:e,onStageUpdate:E=>{E.status==="done"&&_({role:"agent",stage:E.stage,text:E.detail,sixViews:E.sixViews,passed:E.passed})}})}catch(E){_({role:"agent",stage:"ERR",text:`建模流程中断：${E?.message||E}`})}finally{y(!1)}},C=()=>{_T(r),u(!1)},j=()=>{const L=e?e():[];L.length&&_({role:"agent",stage:"T4",text:"已手动采集当前 B-Rep 模型的 6 视角工程渲染快照（FTL / BBR / BTL / FBR / TOP / RIGHT）。",sixViews:L,passed:!0})};return h.jsxs("div",{className:"agent-pane",children:[h.jsxs("div",{className:"code-toolbar",children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[h.jsx(lo,{size:14,style:{color:"var(--purple)"}}),h.jsx("span",{style:{fontWeight:700,fontSize:12},children:"CADDesigner ReAct 智能体"}),h.jsx("span",{className:"tag-chip",style:{color:r.apiKey?"#86efac":"#fde68a",borderColor:r.apiKey?"rgba(34,197,94,0.35)":"rgba(245,158,11,0.35)"},children:r.apiKey?r.model:"离线合成模式"})]}),h.jsxs("div",{style:{display:"flex",gap:4},children:[h.jsxs("button",{className:"btn btn-xs",onClick:j,title:"采集当前模型 6 视角渲染图 (T4)",children:[h.jsx(Ux,{size:12})," 6视图"]}),h.jsxs("button",{className:"btn btn-xs",onClick:()=>u(L=>!L),title:"配置 OpenAI / DeepSeek / Claude / Gemini API",children:[h.jsx(ev,{size:12})," API 设置"]})]})]}),l&&h.jsxs("div",{style:{padding:12,borderBottom:"1px solid var(--border)",background:"var(--bg-0)",display:"flex",flexDirection:"column",gap:8},children:[h.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[h.jsx("span",{style:{fontWeight:700,fontSize:12},children:"LLM / VLM 后端配置（OpenAI 兼容接口）"}),h.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>u(!1),children:h.jsx(ra,{size:13})})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"Base URL (支持 OpenAI / DeepSeek / 硅基流动 / 本地 Ollama)"}),h.jsx("input",{className:"input",value:r.baseUrl,onChange:L=>a({...r,baseUrl:L.target.value}),placeholder:"https://api.openai.com/v1"})]}),h.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"Model 名称"}),h.jsx("input",{className:"input",value:r.model,onChange:L=>a({...r,model:L.target.value}),placeholder:"gpt-4o / deepseek-chat / claude-sonnet"})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"API Key (仅存本地浏览器)"}),h.jsx("input",{type:"password",className:"input",value:r.apiKey,onChange:L=>a({...r,apiKey:L.target.value}),placeholder:"sk-... (留空则使用离线合成)"})]})]}),h.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[h.jsxs("label",{style:{display:"flex",alignItems:"center",gap:6,fontSize:11.5,color:"var(--text-1)"},children:[h.jsx("input",{type:"checkbox",checked:r.enableVision,onChange:L=>a({...r,enableVision:L.target.checked})}),"开启 T4 多视角视觉检查 & 草图识别 (需模型支持图像)"]}),h.jsx("button",{className:"btn btn-xs btn-primary",onClick:C,children:"保存配置"})]})]}),h.jsxs("div",{className:"agent-messages",ref:M,children:[S.map(L=>h.jsxs("div",{className:`msg-bubble ${L.role}`,children:[L.stage&&L.stage!=="INFO"&&h.jsx("div",{children:h.jsxs("span",{className:`stage-badge ${L.stage==="T1"?"stage-t1":L.stage==="T2"?"stage-t2":L.stage==="T3"?"stage-t3":"stage-t4"}`,children:[L.stage==="T1"&&"T1 · 需求精化",L.stage==="T2"&&"T2 · ECIP 知识约束代码生成",L.stage==="T3"&&"T3 · OpenCASCADE 执行验证",L.stage==="T4"&&"T4 · 6视角视觉反馈",L.stage==="ERR"&&"执行异常"]})}),h.jsx("div",{style:{whiteSpace:"pre-wrap"},children:L.text}),L.image&&h.jsx("img",{src:L.image,alt:"sketch",style:{maxWidth:180,marginTop:8,borderRadius:6,border:"1px solid var(--border)"}}),L.sixViews&&L.sixViews.length>0&&h.jsxs(h.Fragment,{children:[h.jsx("div",{className:"sixview-grid",children:L.sixViews.map(k=>h.jsxs("div",{className:"sixview-cell",children:[h.jsx("img",{src:k.dataUrl,alt:k.label}),h.jsx("span",{className:"sixview-label",children:k.key})]},k.key))}),h.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:8},children:h.jsxs("button",{className:"btn btn-xs btn-purple",onClick:t,children:[h.jsx(Ix,{size:12})," 满意 · 沉淀进案例知识库"]})})]})]},L.id)),x&&h.jsxs("div",{className:"msg-bubble agent",style:{display:"flex",alignItems:"center",gap:8},children:[h.jsx(Nr,{size:14,className:"spin",style:{color:"var(--accent)"}}),h.jsx("span",{children:"ReAct Agent 推理与几何内核计算中..."})]})]}),h.jsxs("div",{className:"agent-composer",children:[h.jsx("div",{className:"quick-prompts",children:vT.slice(0,4).map((L,k)=>h.jsxs("button",{className:"quick-chip",onClick:()=>P(L),disabled:x,children:[L.slice(0,18),"..."]},k))}),p&&h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[h.jsx("img",{src:p,alt:"upload",style:{height:42,borderRadius:5,border:"1px solid var(--accent)"}}),h.jsx("span",{style:{fontSize:11.5,color:"var(--accent)"},children:"已附加参考草图"}),h.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>g(null),children:h.jsx(ra,{size:12})})]}),h.jsxs("div",{style:{display:"flex",gap:6,alignItems:"flex-end"},children:[h.jsx("input",{type:"file",accept:"image/*",ref:w,style:{display:"none"},onChange:I}),h.jsx("button",{className:"btn btn-icon",onClick:()=>w.current?.click(),title:"上传手绘草图 / 零件参考图 (多模态输入)",children:h.jsx(Vx,{size:15})}),h.jsx("textarea",{className:"textarea",rows:2,placeholder:"描述你要设计的机械零件与尺寸，例如：做一个8孔法兰盘，外径120，内径50...",value:d,onChange:L=>f(L.target.value),onKeyDown:L=>{L.key==="Enter"&&!L.shiftKey&&(L.preventDefault(),P())}}),h.jsx("button",{className:"btn btn-primary",style:{height:46,padding:"0 14px"},disabled:x,onClick:()=>P(),children:h.jsx(Jx,{size:15})})]})]})]})}function ST({open:s,onClose:e,onCommitSketch:t}){const[r,a]=Te.useState([[-25,-18],[25,-18],[25,10],[8,10],[8,22],[-25,22]]),[l,u]=Te.useState("XY"),[d,f]=Te.useState(14),[p,g]=Te.useState(0),[x,y]=Te.useState("union"),[S,T]=Te.useState("草图拉伸特征"),[w,M]=Te.useState(2);if(!s)return null;const _=380,I=60,P=([O,E])=>[(O+I)/(I*2)*_,(I-E)/(I*2)*_],C=(O,E)=>{const A=O/_*(I*2)-I,F=I-E/_*(I*2),D=X=>Math.round(X/w)*w;return[D(A),D(F)]},j=O=>{const E=O.currentTarget.getBoundingClientRect(),A=O.clientX-E.left,F=O.clientY-E.top,D=C(A,F);a(X=>[...X,D])},L=O=>{if(O==="L")a([[-30,-20],[30,-20],[30,-4],[-12,-4],[-12,26],[-30,26]]);else if(O==="T")a([[-30,10],[30,10],[30,24],[-30,24]]),a([[-10,-24],[10,-24],[10,8],[32,8],[32,22],[-32,22],[-32,8],[-10,8]]);else if(O==="hex"){const A=[];for(let F=0;F<6;F++){const D=F*Math.PI/3;A.push([Math.round(28*Math.cos(D)),Math.round(28*Math.sin(D))])}a(A)}else O==="rib"&&(a([[0,0],[36,0],[0,32]]),u("YZ"))},k=r.map(O=>P(O).join(",")).join(" ");return h.jsx("div",{className:"modal-backdrop",onClick:e,children:h.jsxs("div",{className:"modal-box",style:{maxWidth:680},onClick:O=>O.stopPropagation(),children:[h.jsxs("div",{className:"modal-header",children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:700},children:[h.jsx(bh,{size:16,style:{color:"var(--accent)"}}),h.jsx("span",{children:"2D 参数化草图编辑器 (点击网格绘点 → 拉伸/切除)"})]}),h.jsx("button",{className:"btn btn-icon btn-ghost",onClick:e,children:h.jsx(ra,{size:16})})]}),h.jsxs("div",{className:"modal-body",style:{display:"flex",gap:16},children:[h.jsxs("div",{children:[h.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8,flexWrap:"wrap"},children:[h.jsx("button",{className:"btn btn-xs",onClick:()=>L("L"),children:"L 型轮廓"}),h.jsx("button",{className:"btn btn-xs",onClick:()=>L("T"),children:"T 型轮廓"}),h.jsx("button",{className:"btn btn-xs",onClick:()=>L("hex"),children:"正六边形"}),h.jsx("button",{className:"btn btn-xs",onClick:()=>L("rib"),children:"三角加强筋"}),h.jsx("button",{className:"btn btn-xs",onClick:()=>a(O=>O.slice(0,-1)),children:"撤销一点"}),h.jsxs("button",{className:"btn btn-xs",onClick:()=>a([]),children:[h.jsx(co,{size:11})," 清空"]})]}),h.jsxs("svg",{width:_,height:_,onClick:j,style:{background:"#090d14",border:"1px solid var(--border-strong)",borderRadius:8,cursor:"crosshair",display:"block"},children:[Array.from({length:13},(O,E)=>{const A=E/12*_,F=E===6;return h.jsxs("g",{children:[h.jsx("line",{x1:A,y1:0,x2:A,y2:_,stroke:F?"#475569":"#1e293b",strokeWidth:F?1.5:1}),h.jsx("line",{x1:0,y1:A,x2:_,y2:A,stroke:F?"#475569":"#1e293b",strokeWidth:F?1.5:1})]},E)}),r.length>=2&&h.jsx("polygon",{points:k,fill:"rgba(56, 189, 248, 0.22)",stroke:"#38bdf8",strokeWidth:"2"}),r.map((O,E)=>{const[A,F]=P(O);return h.jsxs("g",{children:[h.jsx("circle",{cx:A,cy:F,r:4.5,fill:"#38bdf8",stroke:"#0f172a",strokeWidth:1.5}),h.jsxs("text",{x:A+6,y:F-6,fill:"#cbd5e1",fontSize:"10",fontFamily:"monospace",children:["P",E+1,"(",O[0],",",O[1],")"]})]},E)})]}),h.jsxs("div",{style:{fontSize:11,color:"var(--text-2)",marginTop:6},children:["坐标范围: -60 ~ +60 mm | 栅格吸附: ",w," mm | 共 ",r.length," 个顶点"]})]}),h.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:10},children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"特征名称"}),h.jsx("input",{className:"input",value:S,onChange:O=>T(O.target.value)})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"基准草图平面"}),h.jsxs("select",{className:"select",value:l,onChange:O=>u(O.target.value),children:[h.jsx("option",{value:"XY",children:"XY 平面 (SolidWorks 上视基准面)"}),h.jsx("option",{value:"XZ",children:"XZ 平面 (SolidWorks 前视基准面)"}),h.jsx("option",{value:"YZ",children:"YZ 平面 (SolidWorks 右视基准面)"})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"布尔运算方式"}),h.jsxs("select",{className:"select",value:x,onChange:O=>y(O.target.value),children:[h.jsx("option",{value:"union",children:"凸台拉伸 / 合并 (Extrude Boss)"}),h.jsx("option",{value:"cut",children:"切除拉伸 (Extrude Cut)"})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"拉伸深度 (mm)"}),h.jsx("input",{type:"number",className:"input",value:d,onChange:O=>f(Number(O.target.value))})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"基准面偏移 (mm)"}),h.jsx("input",{type:"number",className:"input",value:p,onChange:O=>g(Number(O.target.value))})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"栅格吸附精度 (mm)"}),h.jsxs("select",{className:"select",value:w,onChange:O=>M(Number(O.target.value)),children:[h.jsx("option",{value:1,children:"1 mm"}),h.jsx("option",{value:2,children:"2 mm"}),h.jsx("option",{value:5,children:"5 mm"})]})]})]})]}),h.jsxs("div",{className:"modal-footer",children:[h.jsx("button",{className:"btn",onClick:e,children:"取消"}),h.jsxs("button",{className:"btn btn-primary",disabled:r.length<3,onClick:()=>{t({name:S,plane:l,height:String(d),offset:String(p),operation:x,points:r}),e()},children:[h.jsx(Th,{size:14})," 加入时间线并拉伸"]})]})]})})}const kg={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]};class lc{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new PT(e)}),this.register(function(e){return new LT(e)}),this.register(function(e){return new kT(e)}),this.register(function(e){return new FT(e)}),this.register(function(e){return new OT(e)}),this.register(function(e){return new zT(e)}),this.register(function(e){return new DT(e)}),this.register(function(e){return new IT(e)}),this.register(function(e){return new UT(e)}),this.register(function(e){return new BT(e)}),this.register(function(e){return new jT(e)}),this.register(function(e){return new VT(e)}),this.register(function(e){return new HT(e)}),this.register(function(e){return new GT(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,r,a){const l=new NT,u=[];for(let d=0,f=this.pluginCallbacks.length;d<f;d++)u.push(this.pluginCallbacks[d](l));l.setPlugins(u),l.setTextureUtils(this.textureUtils),l.writeAsync(e,t,a).catch(r)}parseAsync(e,t){const r=this;return new Promise(function(a,l){r.parse(e,a,l,t)})}}const Mt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Id="KHR_mesh_quantization",qn={};qn[ci]=Mt.NEAREST;qn[c_]=Mt.NEAREST_MIPMAP_NEAREST;qn[eo]=Mt.NEAREST_MIPMAP_LINEAR;qn[Ei]=Mt.LINEAR;qn[Xl]=Mt.LINEAR_MIPMAP_NEAREST;qn[Lr]=Mt.LINEAR_MIPMAP_LINEAR;qn[Pr]=Mt.CLAMP_TO_EDGE;qn[ec]=Mt.REPEAT;qn[tc]=Mt.MIRRORED_REPEAT;const Fg={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},MT=new St,Og=12,ET=1179937895,wT=2,zg=8,TT=1313821514,bT=5130562;function ro(s,e){return s.length===e.length&&s.every(function(t,r){return t===e[r]})}function AT(s){return new TextEncoder().encode(s).buffer}function CT(s){return ro(s.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function RT(s,e,t){const r={min:new Array(s.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(s.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let a=e;a<e+t;a++)for(let l=0;l<s.itemSize;l++){let u;s.itemSize>4?u=s.array[a*s.itemSize+l]:(l===0?u=s.getX(a):l===1?u=s.getY(a):l===2?u=s.getZ(a):l===3&&(u=s.getW(a)),s.normalized===!0&&(u=ic.normalize(u,s.array))),r.min[l]=Math.min(r.min[l],u),r.max[l]=Math.max(r.max[l],u)}return r}function j_(s){return Math.ceil(s/4)*4}function Ud(s,e=0){const t=j_(s.byteLength);if(t!==s.byteLength){const r=new Uint8Array(t);if(r.set(new Uint8Array(s)),e!==0)for(let a=s.byteLength;a<t;a++)r[a]=e;return r.buffer}return s}function Bg(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function jg(s,e){if(s.toBlob!==void 0)return new Promise(r=>s.toBlob(r,e));let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),s.convertToBlob({type:e,quality:t})}class NT{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+cc}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,r={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},r),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);const a=this,l=a.buffers,u=a.json;r=a.options;const d=a.extensionsUsed,f=a.extensionsRequired,p=new Blob(l,{type:"application/octet-stream"}),g=Object.keys(d),x=Object.keys(f);if(g.length>0&&(u.extensionsUsed=g),x.length>0&&(u.extensionsRequired=x),u.buffers&&u.buffers.length>0&&(u.buffers[0].byteLength=p.size),r.binary===!0){const y=new FileReader;y.readAsArrayBuffer(p),y.onloadend=function(){const S=Ud(y.result),T=new DataView(new ArrayBuffer(zg));T.setUint32(0,S.byteLength,!0),T.setUint32(4,bT,!0);const w=Ud(AT(JSON.stringify(u)),32),M=new DataView(new ArrayBuffer(zg));M.setUint32(0,w.byteLength,!0),M.setUint32(4,TT,!0);const _=new ArrayBuffer(Og),I=new DataView(_);I.setUint32(0,ET,!0),I.setUint32(4,wT,!0);const P=Og+M.byteLength+w.byteLength+T.byteLength+S.byteLength;I.setUint32(8,P,!0);const C=new Blob([_,M,w,T,S],{type:"application/octet-stream"}),j=new FileReader;j.readAsArrayBuffer(C),j.onloadend=function(){t(j.result)}}}else if(u.buffers&&u.buffers.length>0){const y=new FileReader;y.readAsDataURL(p),y.onloadend=function(){const S=y.result;u.buffers[0].uri=S,t(u)}}else t(u)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;const r=this.options,a=this.extensionsUsed;try{const l=JSON.parse(JSON.stringify(e.userData));if(r.includeCustomExtensions&&l.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(const u in l.gltfExtensions)t.extensions[u]=l.gltfExtensions[u],a[u]=!0;delete l.gltfExtensions}Object.keys(l).length>0&&(t.extras=l)}catch(l){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+l.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){const a=new Map;a.set(!0,this.uid++),a.set(!1,this.uid++),this.uids.set(e,a)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;const r=new J;for(let a=0,l=e.count;a<l;a++)if(Math.abs(r.fromBufferAttribute(e,a).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){const t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);const r=e.clone(),a=new J;for(let l=0,u=r.count;l<u;l++)a.fromBufferAttribute(r,l),a.x===0&&a.y===0&&a.z===0?a.setX(1):a.normalize(),r.setXYZ(l,a.x,a.y,a.z);return t.attributesNormalized.set(e,r),r}applyTextureTransform(e,t){let r=!1;const a={};(t.offset.x!==0||t.offset.y!==0)&&(a.offset=t.offset.toArray(),r=!0),t.rotation!==0&&(a.rotation=t.rotation,r=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(a.scale=t.repeat.toArray(),r=!0),r&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=a,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function r(S){return S.colorSpace===$n?function(w){return w<.04045?w*.0773993808:Math.pow(w*.9478672986+.0521327014,2.4)}:function(w){return w}}e instanceof Cd&&(e=await this.decompressTextureAsync(e)),t instanceof Cd&&(t=await this.decompressTextureAsync(t));const a=e?e.image:null,l=t?t.image:null,u=Math.max(a?a.width:0,l?l.width:0),d=Math.max(a?a.height:0,l?l.height:0),f=Bg();f.width=u,f.height=d;const p=f.getContext("2d",{willReadFrequently:!0});p.fillStyle="#00ffff",p.fillRect(0,0,u,d);const g=p.getImageData(0,0,u,d);if(a){p.drawImage(a,0,0,u,d);const S=r(e),T=p.getImageData(0,0,u,d).data;for(let w=2;w<T.length;w+=4)g.data[w]=S(T[w]/256)*256}if(l){p.drawImage(l,0,0,u,d);const S=r(t),T=p.getImageData(0,0,u,d).data;for(let w=1;w<T.length;w+=4)g.data[w]=S(T[w]/256)*256}p.putImageData(g,0,0);const y=(e||t).clone();return y.source=new kh(f),y.colorSpace=Zi,y.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),y}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){const t=this.json,r=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),r.push(e),0}processBufferView(e,t,r,a,l){const u=this.json;u.bufferViews||(u.bufferViews=[]);let d;switch(t){case Mt.BYTE:case Mt.UNSIGNED_BYTE:d=1;break;case Mt.SHORT:case Mt.UNSIGNED_SHORT:d=2;break;default:d=4}let f=e.itemSize*d;l===Mt.ARRAY_BUFFER&&(f=Math.ceil(f/4)*4);const p=j_(a*f),g=new DataView(new ArrayBuffer(p));let x=0;for(let T=r;T<r+a;T++){for(let w=0;w<e.itemSize;w++){let M;e.itemSize>4?M=e.array[T*e.itemSize+w]:(w===0?M=e.getX(T):w===1?M=e.getY(T):w===2?M=e.getZ(T):w===3&&(M=e.getW(T)),e.normalized===!0&&(M=ic.normalize(M,e.array))),t===Mt.FLOAT?g.setFloat32(x,M,!0):t===Mt.INT?g.setInt32(x,M,!0):t===Mt.UNSIGNED_INT?g.setUint32(x,M,!0):t===Mt.SHORT?g.setInt16(x,M,!0):t===Mt.UNSIGNED_SHORT?g.setUint16(x,M,!0):t===Mt.BYTE?g.setInt8(x,M):t===Mt.UNSIGNED_BYTE&&g.setUint8(x,M),x+=d}x%f!==0&&(x+=f-x%f)}const y={buffer:this.processBuffer(g.buffer),byteOffset:this.byteOffset,byteLength:p};return l!==void 0&&(y.target=l),l===Mt.ARRAY_BUFFER&&(y.byteStride=f),this.byteOffset+=p,u.bufferViews.push(y),{id:u.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){const t=this,r=t.json;return r.bufferViews||(r.bufferViews=[]),new Promise(function(a){const l=new FileReader;l.readAsArrayBuffer(e),l.onloadend=function(){const u=Ud(l.result),d={buffer:t.processBuffer(u),byteOffset:t.byteOffset,byteLength:u.byteLength};t.byteOffset+=u.byteLength,a(r.bufferViews.push(d)-1)}})}processAccessor(e,t,r,a){const l=this.json,u={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"};let d;if(e.array.constructor===Float32Array)d=Mt.FLOAT;else if(e.array.constructor===Int32Array)d=Mt.INT;else if(e.array.constructor===Uint32Array)d=Mt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)d=Mt.SHORT;else if(e.array.constructor===Uint16Array)d=Mt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)d=Mt.BYTE;else if(e.array.constructor===Uint8Array)d=Mt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(r===void 0&&(r=0),(a===void 0||a===1/0)&&(a=e.count),a===0)return null;const f=RT(e,r,a);let p;t!==void 0&&(p=e===t.index?Mt.ELEMENT_ARRAY_BUFFER:Mt.ARRAY_BUFFER);const g=this.processBufferView(e,d,r,a,p),x={bufferView:g.id,byteOffset:g.byteOffset,componentType:d,count:a,max:f.max,min:f.min,type:u[e.itemSize]};return e.normalized===!0&&(x.normalized=!0),l.accessors||(l.accessors=[]),l.accessors.push(x)-1}processImage(e,t,r,a="image/png"){if(e!==null){const l=this,u=l.cache,d=l.json,f=l.options,p=l.pending;u.images.has(e)||u.images.set(e,{});const g=u.images.get(e),x=a+":flipY/"+r.toString();if(g[x]!==void 0)return g[x];d.images||(d.images=[]);const y={mimeType:a},S=Bg();S.width=Math.min(e.width,f.maxTextureSize),S.height=Math.min(e.height,f.maxTextureSize);const T=S.getContext("2d",{willReadFrequently:!0});if(r===!0&&(T.translate(0,S.height),T.scale(1,-1)),e.data!==void 0){t!==oi&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>f.maxTextureSize||e.height>f.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);const M=new Uint8ClampedArray(e.height*e.width*4);for(let _=0;_<M.length;_+=4)M[_+0]=e.data[_+0],M[_+1]=e.data[_+1],M[_+2]=e.data[_+2],M[_+3]=e.data[_+3];T.putImageData(new ImageData(M,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)T.drawImage(e,0,0,S.width,S.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");f.binary===!0?p.push(jg(S,a).then(M=>l.processBufferViewImage(M)).then(M=>{y.bufferView=M})):S.toDataURL!==void 0?y.uri=S.toDataURL(a):p.push(jg(S,a).then(M=>new FileReader().readAsDataURL(M)).then(M=>{y.uri=M}));const w=d.images.push(y)-1;return g[x]=w,w}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){const t=this.json;t.samplers||(t.samplers=[]);const r={magFilter:qn[e.magFilter],minFilter:qn[e.minFilter],wrapS:qn[e.wrapS],wrapT:qn[e.wrapT]};return t.samplers.push(r)-1}async processTextureAsync(e){const r=this.options,a=this.cache,l=this.json;if(a.textures.has(e))return a.textures.get(e);l.textures||(l.textures=[]),e instanceof Cd&&(e=await this.decompressTextureAsync(e,r.maxTextureSize));let u=e.userData.mimeType;u==="image/webp"&&(u="image/png");const d={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,u)};e.name&&(d.name=e.name),await this._invokeAllAsync(async function(p){p.writeTexture&&await p.writeTexture(e,d)});const f=l.textures.push(d)-1;return a.textures.set(e,f),f}async processMaterialAsync(e){const t=this.cache,r=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;r.materials||(r.materials=[]);const a={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");const l=e.color.toArray().concat([e.opacity]);if(ro(l,[1,1,1,1])||(a.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(a.pbrMetallicRoughness.metallicFactor=e.metalness,a.pbrMetallicRoughness.roughnessFactor=e.roughness):(a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){const d=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),f={index:await this.processTextureAsync(d),texCoord:d.channel};this.applyTextureTransform(f,d),a.pbrMetallicRoughness.metallicRoughnessTexture=f}if(e.map){const d={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(d,e.map),a.pbrMetallicRoughness.baseColorTexture=d}if(e.emissive){const d=e.emissive;if(Math.max(d.r,d.g,d.b)>0&&(a.emissiveFactor=e.emissive.toArray()),e.emissiveMap){const p={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(p,e.emissiveMap),a.emissiveTexture=p}}if(e.normalMap){const d={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(d.scale=e.normalScale.x),this.applyTextureTransform(d,e.normalMap),a.normalTexture=d}if(e.aoMap){const d={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(d.strength=e.aoMapIntensity),this.applyTextureTransform(d,e.aoMap),a.occlusionTexture=d}e.transparent?a.alphaMode="BLEND":e.alphaTest>0&&(a.alphaMode="MASK",a.alphaCutoff=e.alphaTest),e.side===ai&&(a.doubleSided=!0),e.name!==""&&(a.name=e.name),this.serializeUserData(e,a),await this._invokeAllAsync(async function(d){d.writeMaterialAsync&&await d.writeMaterialAsync(e,a)});const u=r.materials.push(a)-1;return t.materials.set(e,u),u}async processMeshAsync(e){const t=this.cache,r=this.json,a=[e.geometry.uuid];if(Array.isArray(e.material))for(let C=0,j=e.material.length;C<j;C++)a.push(e.material[C].uuid);else a.push(e.material.uuid);const l=a.join(":");if(t.meshes.has(l))return t.meshes.get(l);const u=e.geometry;let d;e.isLineSegments?d=Mt.LINES:e.isLineLoop?d=Mt.LINE_LOOP:e.isLine?d=Mt.LINE_STRIP:e.isPoints?d=Mt.POINTS:d=e.material.wireframe?Mt.LINES:Mt.TRIANGLES;const f={},p={},g=[],x=[],y={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},S=u.getAttribute("normal");S!==void 0&&!this.isNormalizedNormalAttribute(S)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),u.setAttribute("normal",this.createNormalizedNormalAttribute(S)));let T=null;for(let C in u.attributes){if(C.slice(0,5)==="morph")continue;const j=u.attributes[C];if(C=y[C]||C.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(C)||(C="_"+C),t.attributes.has(this.getUID(j))){p[C]=t.attributes.get(this.getUID(j));continue}T=null;const k=j.array;C==="JOINTS_0"&&!(k instanceof Uint16Array)&&!(k instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),T=new Ht(new Uint16Array(k),j.itemSize,j.normalized)):(k instanceof Uint32Array||k instanceof Int32Array)&&!C.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${C}" converted to type FLOAT.`),T=lc.Utils.toFloat32BufferAttribute(j));const O=this.processAccessor(T||j,u);O!==null&&(C.startsWith("_")||this.detectMeshQuantization(C,j),p[C]=O,t.attributes.set(this.getUID(j),O))}if(S!==void 0&&u.setAttribute("normal",S),Object.keys(p).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){const C=[],j=[],L={};if(e.morphTargetDictionary!==void 0)for(const k in e.morphTargetDictionary)L[e.morphTargetDictionary[k]]=k;for(let k=0;k<e.morphTargetInfluences.length;++k){const O={};let E=!1;for(const A in u.morphAttributes){if(A!=="position"&&A!=="normal"){E||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),E=!0);continue}const F=u.morphAttributes[A][k],D=A.toUpperCase(),X=u.attributes[A];if(t.attributes.has(this.getUID(F,!0))){O[D]=t.attributes.get(this.getUID(F,!0));continue}const Q=F.clone();if(!u.morphTargetsRelative)for(let Y=0,H=F.count;Y<H;Y++)for(let ue=0;ue<F.itemSize;ue++)ue===0&&Q.setX(Y,F.getX(Y)-X.getX(Y)),ue===1&&Q.setY(Y,F.getY(Y)-X.getY(Y)),ue===2&&Q.setZ(Y,F.getZ(Y)-X.getZ(Y)),ue===3&&Q.setW(Y,F.getW(Y)-X.getW(Y));O[D]=this.processAccessor(Q,u),t.attributes.set(this.getUID(X,!0),O[D])}x.push(O),C.push(e.morphTargetInfluences[k]),e.morphTargetDictionary!==void 0&&j.push(L[k])}f.weights=C,j.length>0&&(f.extras={},f.extras.targetNames=j)}const w=Array.isArray(e.material);if(w&&u.groups.length===0)return null;let M=!1;if(w&&u.index===null){const C=[];for(let j=0,L=u.attributes.position.count;j<L;j++)C[j]=j;u.setIndex(C),M=!0}const _=w?e.material:[e.material],I=w?u.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let C=0,j=I.length;C<j;C++){const L={mode:d,attributes:p};if(this.serializeUserData(u,L),x.length>0&&(L.targets=x),u.index!==null){let O=this.getUID(u.index);(I[C].start!==void 0||I[C].count!==void 0)&&(O+=":"+I[C].start+":"+I[C].count),t.attributes.has(O)?L.indices=t.attributes.get(O):(L.indices=this.processAccessor(u.index,u,I[C].start,I[C].count),t.attributes.set(O,L.indices)),L.indices===null&&delete L.indices}const k=await this.processMaterialAsync(_[I[C].materialIndex]);k!==null&&(L.material=k),g.push(L)}M===!0&&u.setIndex(null),f.primitives=g,r.meshes||(r.meshes=[]),await this._invokeAllAsync(function(C){C.writeMesh&&C.writeMesh(e,f)});const P=r.meshes.push(f)-1;return t.meshes.set(l,P),P}detectMeshQuantization(e,t){if(this.extensionsUsed[Id])return;let r;switch(t.array.constructor){case Int8Array:r="byte";break;case Uint8Array:r="unsigned byte";break;case Int16Array:r="short";break;case Uint16Array:r="unsigned short";break;default:return}t.normalized&&(r+=" normalized");const a=e.split("_",1)[0];kg[a]&&kg[a].includes(r)&&(this.extensionsUsed[Id]=!0,this.extensionsRequired[Id]=!0)}processCamera(e){const t=this.json;t.cameras||(t.cameras=[]);const r=e.isOrthographicCamera,a={type:r?"orthographic":"perspective"};return r?a.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:a.perspective={aspectRatio:e.aspect,yfov:ic.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(a.name=e.type),t.cameras.push(a)-1}processAnimation(e,t){const r=this.json,a=this.nodeMap;r.animations||(r.animations=[]),e=lc.Utils.mergeMorphTargetTracks(e.clone(),t);const l=e.tracks,u=[],d=[];for(let f=0;f<l.length;++f){const p=l[f],g=Pt.parseTrackName(p.name);let x=Pt.findNode(t,g.nodeName);const y=Fg[g.propertyName];if(g.objectName==="bones"&&(x.isSkinnedMesh===!0?x=x.skeleton.getBoneByName(g.objectIndex):x=void 0),!x||!y){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',p.name);continue}const S=1;let T=p.values.length/p.times.length;y===Fg.morphTargetInfluences&&(T/=x.morphTargetInfluences.length);let w;p.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(w="CUBICSPLINE",T/=3):p.getInterpolation()===$v?w="STEP":w="LINEAR",d.push({input:this.processAccessor(new Ht(p.times,S)),output:this.processAccessor(new Ht(p.values,T)),interpolation:w}),u.push({sampler:d.length-1,target:{node:a.get(x),path:y}})}return r.animations.push({name:e.name||"clip_"+r.animations.length,samplers:d,channels:u}),r.animations.length-1}processSkin(e){const t=this.json,r=this.nodeMap,a=t.nodes[r.get(e)],l=e.skeleton;if(l===void 0)return null;const u=e.skeleton.bones[0];if(u===void 0)return null;const d=[],f=new Float32Array(l.bones.length*16),p=new zt;for(let x=0;x<l.bones.length;++x)d.push(r.get(l.bones[x])),p.copy(l.boneInverses[x]),p.multiply(e.bindMatrix).toArray(f,x*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Ht(f,16)),joints:d,skeleton:r.get(u)}),a.skin=t.skins.length-1}async processNodeAsync(e){const t=this.json,r=this.options,a=this.nodeMap;t.nodes||(t.nodes=[]);const l={};if(r.trs){const d=e.quaternion.toArray(),f=e.position.toArray(),p=e.scale.toArray();ro(d,[0,0,0,1])||(l.rotation=d),ro(f,[0,0,0])||(l.translation=f),ro(p,[1,1,1])||(l.scale=p)}else e.matrixAutoUpdate&&e.updateMatrix(),CT(e.matrix)===!1&&(l.matrix=e.matrix.elements);if(e.name!==""&&(l.name=String(e.name)),this.serializeUserData(e,l),e.isMesh||e.isLine||e.isPoints){const d=await this.processMeshAsync(e);d!==null&&(l.mesh=d)}else e.isCamera&&(l.camera=this.processCamera(e));if(e.isSkinnedMesh&&this.skins.push(e),e.children.length>0){const d=[];for(let f=0,p=e.children.length;f<p;f++){const g=e.children[f];if(g.visible||r.onlyVisible===!1){const x=await this.processNodeAsync(g);x!==null&&d.push(x)}}d.length>0&&(l.children=d)}await this._invokeAllAsync(function(d){d.writeNode&&d.writeNode(e,l)});const u=t.nodes.push(l)-1;return a.set(e,u),u}async processSceneAsync(e){const t=this.json,r=this.options;t.scenes||(t.scenes=[],t.scene=0);const a={};e.name!==""&&(a.name=e.name),t.scenes.push(a);const l=[];for(let u=0,d=e.children.length;u<d;u++){const f=e.children[u];if(f.visible||r.onlyVisible===!1){const p=await this.processNodeAsync(f);p!==null&&l.push(p)}}l.length>0&&(a.nodes=l),this.serializeUserData(e,a)}async processObjectsAsync(e){const t=new sc;t.name="AuxScene";for(let r=0;r<e.length;r++)t.children.push(e[r]);await this.processSceneAsync(t)}async processInputAsync(e){const t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(a){a.beforeParse&&a.beforeParse(e)});const r=[];for(let a=0;a<e.length;a++)e[a]instanceof sc?await this.processSceneAsync(e[a]):r.push(e[a]);r.length>0&&await this.processObjectsAsync(r);for(let a=0;a<this.skins.length;++a)this.processSkin(this.skins[a]);for(let a=0;a<t.animations.length;++a)this.processAnimation(t.animations[a],e[0]);await this._invokeAllAsync(function(a){a.afterParse&&a.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,r=this.plugins.length;t<r;t++)await e(this.plugins[t])}}class PT{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}const r=this.writer,a=r.json,l=r.extensionsUsed,u={};e.name&&(u.name=e.name),u.color=e.color.toArray(),u.intensity=e.intensity,e.isDirectionalLight?u.type="directional":e.isPointLight?(u.type="point",e.distance>0&&(u.range=e.distance)):e.isSpotLight&&(u.type="spot",e.distance>0&&(u.range=e.distance),u.spot={},u.spot.innerConeAngle=(1-e.penumbra)*e.angle,u.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),l[this.name]||(a.extensions=a.extensions||{},a.extensions[this.name]={lights:[]},l[this.name]=!0);const d=a.extensions[this.name].lights;d.push(u),t.extensions=t.extensions||{},t.extensions[this.name]={light:d.length-1}}}class LT{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;const a=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},a[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}}class DT{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;const r=this.writer,a=r.extensionsUsed,l={};if(l.clearcoatFactor=e.clearcoat,e.clearcoatMap){const u={index:await r.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};r.applyTextureTransform(u,e.clearcoatMap),l.clearcoatTexture=u}if(l.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){const u={index:await r.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};r.applyTextureTransform(u,e.clearcoatRoughnessMap),l.clearcoatRoughnessTexture=u}if(e.clearcoatNormalMap){const u={index:await r.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(u.scale=e.clearcoatNormalScale.x),r.applyTextureTransform(u,e.clearcoatNormalMap),l.clearcoatNormalTexture=u}t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class IT{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;const a=this.writer.extensionsUsed,l={};l.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class UT{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;const r=this.writer,a=r.extensionsUsed,l={};if(l.iridescenceFactor=e.iridescence,e.iridescenceMap){const u={index:await r.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};r.applyTextureTransform(u,e.iridescenceMap),l.iridescenceTexture=u}if(l.iridescenceIor=e.iridescenceIOR,l.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){const u={index:await r.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};r.applyTextureTransform(u,e.iridescenceThicknessMap),l.iridescenceThicknessTexture=u}t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class kT{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const r=this.writer,a=r.extensionsUsed,l={};if(l.transmissionFactor=e.transmission,e.transmissionMap){const u={index:await r.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};r.applyTextureTransform(u,e.transmissionMap),l.transmissionTexture=u}t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class FT{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const r=this.writer,a=r.extensionsUsed,l={};if(l.thicknessFactor=e.thickness,e.thicknessMap){const u={index:await r.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};r.applyTextureTransform(u,e.thicknessMap),l.thicknessTexture=u}e.attenuationDistance!==1/0&&(l.attenuationDistance=e.attenuationDistance),l.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class OT{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;const a=this.writer.extensionsUsed,l={};l.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class zT{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(MT)&&!e.specularIntensityMap&&!e.specularColorMap)return;const r=this.writer,a=r.extensionsUsed,l={};if(e.specularIntensityMap){const u={index:await r.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};r.applyTextureTransform(u,e.specularIntensityMap),l.specularTexture=u}if(e.specularColorMap){const u={index:await r.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};r.applyTextureTransform(u,e.specularColorMap),l.specularColorTexture=u}l.specularFactor=e.specularIntensity,l.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class BT{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;const r=this.writer,a=r.extensionsUsed,l={};if(e.sheenRoughnessMap){const u={index:await r.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};r.applyTextureTransform(u,e.sheenRoughnessMap),l.sheenRoughnessTexture=u}if(e.sheenColorMap){const u={index:await r.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};r.applyTextureTransform(u,e.sheenColorMap),l.sheenColorTexture=u}l.sheenRoughnessFactor=e.sheenRoughness,l.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class jT{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;const r=this.writer,a=r.extensionsUsed,l={};if(e.anisotropyMap){const u={index:await r.processTextureAsync(e.anisotropyMap)};r.applyTextureTransform(u,e.anisotropyMap),l.anisotropyTexture=u}l.anisotropyStrength=e.anisotropy,l.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class VT{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;const a=this.writer.extensionsUsed,l={};l.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class HT{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;const r=this.writer,a=r.extensionsUsed,l={};if(e.bumpMap){const u={index:await r.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};r.applyTextureTransform(u,e.bumpMap),l.bumpTexture=u}l.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=l,a[this.name]=!0}}class GT{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;const r=this.writer,a=e,l=new Float32Array(a.count*3),u=new Float32Array(a.count*4),d=new Float32Array(a.count*3),f=new zt,p=new J,g=new kr,x=new J;for(let S=0;S<a.count;S++)a.getMatrixAt(S,f),f.decompose(p,g,x),p.toArray(l,S*3),g.toArray(u,S*4),x.toArray(d,S*3);const y={TRANSLATION:r.processAccessor(new Ht(l,3)),ROTATION:r.processAccessor(new Ht(u,4)),SCALE:r.processAccessor(new Ht(d,3))};a.instanceColor&&(y._COLOR_0=r.processAccessor(a.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:y},r.extensionsUsed[this.name]=!0,r.extensionsRequired[this.name]=!0}}lc.Utils={insertKeyframe:function(s,e){const r=s.getValueSize(),a=new s.TimeBufferType(s.times.length+1),l=new s.ValueBufferType(s.values.length+r),u=s.createInterpolant(new s.ValueBufferType(r));let d;if(s.times.length===0){a[0]=e;for(let f=0;f<r;f++)l[f]=0;d=0}else if(e<s.times[0]){if(Math.abs(s.times[0]-e)<.001)return 0;a[0]=e,a.set(s.times,1),l.set(u.evaluate(e),0),l.set(s.values,r),d=0}else if(e>s.times[s.times.length-1]){if(Math.abs(s.times[s.times.length-1]-e)<.001)return s.times.length-1;a[a.length-1]=e,a.set(s.times,0),l.set(s.values,0),l.set(u.evaluate(e),s.values.length),d=a.length-1}else for(let f=0;f<s.times.length;f++){if(Math.abs(s.times[f]-e)<.001)return f;if(s.times[f]<e&&s.times[f+1]>e){a.set(s.times.slice(0,f+1),0),a[f+1]=e,a.set(s.times.slice(f+1),f+2),l.set(s.values.slice(0,(f+1)*r),0),l.set(u.evaluate(e),(f+1)*r),l.set(s.values.slice((f+1)*r),(f+2)*r),d=f+1;break}}return s.times=a,s.values=l,d},mergeMorphTargetTracks:function(s,e){const t=[],r={},a=s.tracks;for(let l=0;l<a.length;++l){let u=a[l];const d=Pt.parseTrackName(u.name),f=Pt.findNode(e,d.nodeName);if(d.propertyName!=="morphTargetInfluences"||d.propertyIndex===void 0){t.push(u);continue}if(u.createInterpolant!==u.InterpolantFactoryMethodDiscrete&&u.createInterpolant!==u.InterpolantFactoryMethodLinear){if(u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),u=u.clone(),u.setInterpolation(qv)}const p=f.morphTargetInfluences.length,g=f.morphTargetDictionary[d.propertyIndex];if(g===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+d.propertyIndex);let x;if(r[f.uuid]===void 0){x=u.clone();const S=new x.ValueBufferType(p*x.times.length);for(let T=0;T<x.times.length;T++)S[T*p+g]=x.values[T];x.name=(d.nodeName||"")+".morphTargetInfluences",x.values=S,r[f.uuid]=x,t.push(x);continue}const y=u.createInterpolant(new u.ValueBufferType(1));x=r[f.uuid];for(let S=0;S<x.times.length;S++)x.values[S*p+g]=y.evaluate(x.times[S]);for(let S=0;S<u.times.length;S++){const T=this.insertKeyframe(x,u.times[S]);x.values[T*p+g]=u.values[S]}}return s.tracks=t,s},toFloat32BufferAttribute:function(s){const e=new Ht(new Float32Array(s.count*s.itemSize),s.itemSize,!1);if(!s.normalized&&!s.isInterleavedBufferAttribute)return e.array.set(s.array),e;for(let t=0,r=s.count;t<r;t++)for(let a=0;a<s.itemSize;a++)e.setComponent(t,a,s.getComponent(t,a));return e}};function WT(s,e="ParamCAD_Part"){return new Promise((t,r)=>{const a=new Bn;a.setAttribute("position",new Ht(new Float32Array(s.vertices),3)),a.setAttribute("normal",new Ht(new Float32Array(s.normals),3)),a.setIndex(new Ht(new Uint32Array(s.triangles),1)),a.rotateX(-Math.PI/2),a.scale(.001,.001,.001);const l=new F_({color:9741240,metalness:.55,roughness:.32}),u=new li(a,l);u.name=e;const d=new sc;d.add(u),new lc().parse(d,p=>{a.dispose(),l.dispose(),t(new Blob([p],{type:"model/gltf-binary"}))},p=>{a.dispose(),l.dispose(),r(p)},{binary:!0})})}function XT({open:s,onClose:e,docName:t,params:r,features:a,mode:l,buildResult:u}){const[d,f]=Te.useState(null),[p,g]=Te.useState(""),[x,y]=Te.useState("");if(!s)return null;const S=(t||"ParamCAD_Part").replace(/[\\/:*?"<>|]+/g,"_"),T=async(L,k)=>{f(L),g("");try{await k()}catch(O){g(`导出失败：${O?.ErrCau||O?.message||O}`)}finally{f(null)}},w=()=>T("step",async()=>{const L=await ls.exportSTEP(S);qi(L,`${S}.step`,"application/step"),g(`已导出 ${S}.step（真 B-Rep 实体，毫米单位，可直接拖入 SolidWorks 打开！）`)}),M=()=>T("vba",async()=>{const L=Eh({docName:S,params:r,features:a,mode:l,stepFilename:`${S}.step`});qi(L,`${S}_SolidWorksMacro.bas`,"text/plain;charset=utf-8"),g(`已导出 SolidWorks 参数化宏 ${S}_SolidWorksMacro.bas（含全部全局变量与特征代码）`)}),_=()=>T("eq",async()=>{const L=Ug(r);qi(L,`${S}_Equations.txt`,"text/plain;charset=utf-8"),g(`已导出 SolidWorks 方程式表 ${S}_Equations.txt（工具 → 方程式 → 输入）`)}),I=()=>T("bundle",async()=>{const L=await ls.exportSTEP(S);qi(L,`${S}.step`,"application/step");const k=Eh({docName:S,params:r,features:a,mode:l,stepFilename:`${S}.step`});setTimeout(()=>qi(k,`${S}_SolidWorksMacro.bas`,"text/plain;charset=utf-8"),250);const O=Ug(r);setTimeout(()=>qi(O,`${S}_Equations.txt`,"text/plain;charset=utf-8"),500),g("已一键打包导出 SolidWorks 三件套：STEP 实体 + VBA 宏 + 方程式表！")}),P=()=>T("stl",async()=>{const L=await ls.exportSTL(S,.04);qi(L,`${S}.stl`,"model/stl"),g(`已导出高精度水密二进制 STL：${S}.stl（可直接导入切片软件 3D 打印）`)}),C=()=>T("glb",async()=>{if(!u?.mesh)throw new Error("尚未生成 3D 网格");const L=await WT(u.mesh,S);qi(L,`${S}.glb`,"model/gltf-binary"),g(`已导出 ${S}.glb（可直接拖入您的 AERO STUDIO 3D 产品展台渲染展示！）`)}),j=()=>T("svg",async()=>{const L=await ls.exportBlueprintSVG(S);y(L),qi(L,`${S}_Blueprint.svg`,"image/svg+xml;charset=utf-8"),g(`已生成并下载 4 视图 OpenCASCADE 精确工程图纸：${S}_Blueprint.svg`)});return h.jsx("div",{className:"modal-backdrop",onClick:e,children:h.jsxs("div",{className:"modal-box",style:{maxWidth:820},onClick:L=>L.stopPropagation(),children:[h.jsxs("div",{className:"modal-header",children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9,fontWeight:700,fontSize:15},children:[h.jsx(Js,{size:18,style:{color:"#ef4444"}}),h.jsx("span",{children:"SolidWorks 专业导出中心 & 工程交付"})]}),h.jsx("button",{className:"btn btn-icon btn-ghost",onClick:e,children:h.jsx(ra,{size:16})})]}),h.jsxs("div",{className:"modal-body",children:[h.jsxs("div",{style:{padding:"10px 14px",marginBottom:14,borderRadius:"var(--radius-md)",background:"rgba(239, 68, 68, 0.09)",border:"1px solid rgba(239, 68, 68, 0.35)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12},children:[h.jsxs("div",{style:{fontSize:12,lineHeight:1.55,color:"var(--text-1)"},children:[h.jsx("b",{style:{color:"#fca5a5"},children:"推荐 SolidWorks 导入方式："}),"① 直接将导出的 ",h.jsx("b",{children:".step"})," 拖入 SolidWorks 窗口（OpenCASCADE 真 B-Rep 精确解析曲面，支持配合、测量、CNC 加工与 FeatureWorks 特征识别）； ② 如需保留原生特征树与全局参数，请运行导出的 ",h.jsx("b",{children:".bas VBA 宏"})," 并导入 ",h.jsx("b",{children:"Equations.txt"}),"。"]}),h.jsxs("button",{className:"btn btn-sw",disabled:d!==null,onClick:I,style:{flexShrink:0},children:[d==="bundle"?h.jsx(Nr,{size:14,className:"spin"}):h.jsx(Js,{size:14}),"一键导出 SW 三件套"]})]}),p&&h.jsxs("div",{style:{padding:"8px 12px",marginBottom:12,borderRadius:6,background:"var(--success-dim)",border:"1px solid rgba(34, 197, 94, 0.4)",color:"#bbf7d0",fontSize:12,display:"flex",alignItems:"center",gap:8},children:[h.jsx(Xg,{size:15})," ",p]}),h.jsxs("div",{className:"export-grid",children:[h.jsxs("div",{className:"export-card featured",children:[h.jsxs("div",{className:"export-card-title",children:[h.jsx("span",{children:"SolidWorks STEP B-Rep 实体"}),h.jsx("span",{className:"export-badge sw",children:".STEP (AP214)"})]}),h.jsx("p",{className:"export-desc",children:"由 OpenCASCADE 内核直接导出的 ISO 10303-21 精确边界表示（非三角网格），圆柱面、圆角、通孔在 SolidWorks 中保持解析几何精度（单位：mm）。"}),h.jsxs("button",{className:"btn btn-sw",disabled:d!==null,onClick:w,children:[d==="step"?h.jsx(Nr,{size:14,className:"spin"}):h.jsx(Js,{size:14}),"下载 ",S,".step"]})]}),h.jsxs("div",{className:"export-card featured",children:[h.jsxs("div",{className:"export-card-title",children:[h.jsx("span",{children:"SolidWorks 参数化 VBA 宏"}),h.jsx("span",{className:"export-badge sw",children:".BAS / SWP"})]}),h.jsxs("p",{className:"export-desc",children:["自动生成 SolidWorks API (",h.jsx("code",{children:"SldWorks.ModelDoc2"}),") 宏脚本，自动注册全部全局参数至 EquationMgr 并重建特征树。"]}),h.jsxs("button",{className:"btn btn-primary",disabled:d!==null,onClick:M,children:[d==="vba"?h.jsx(Nr,{size:14,className:"spin"}):h.jsx(Zg,{size:14}),"下载 SolidWorks VBA 宏"]})]}),h.jsxs("div",{className:"export-card",children:[h.jsxs("div",{className:"export-card-title",children:[h.jsx("span",{children:"SolidWorks 全局变量方程式表"}),h.jsx("span",{className:"export-badge",children:".TXT"})]}),h.jsxs("p",{className:"export-desc",children:["包含当前全部 ",r.length," 个参数变量，可在 SolidWorks 中通过「工具 → 方程式 → 输入」直接导入驱动尺寸。"]}),h.jsxs("button",{className:"btn",disabled:d!==null,onClick:_,children:[h.jsx(Bx,{size:14})," 下载 Equations.txt"]})]}),h.jsxs("div",{className:"export-card",children:[h.jsxs("div",{className:"export-card-title",children:[h.jsx("span",{children:"4 视图精确工程图纸 (HLR 消隐)"}),h.jsx("span",{className:"export-badge",children:".SVG"})]}),h.jsx("p",{className:"export-desc",children:"参考 Sculta 工程图能力，基于 OpenCASCADE 隐线消除算法自动生成前/右/俯/等轴四视图矢量工程图。"}),h.jsxs("button",{className:"btn",disabled:d!==null,onClick:j,children:[d==="svg"?h.jsx(Nr,{size:14,className:"spin"}):h.jsx(Fd,{size:14}),"生成并下载 SVG 工程图"]})]}),h.jsxs("div",{className:"export-card",children:[h.jsxs("div",{className:"export-card-title",children:[h.jsx("span",{children:"3D 打印高精度水密网格"}),h.jsx("span",{className:"export-badge",children:".STL"})]}),h.jsx("p",{className:"export-desc",children:"0.04 mm 弦公差二进制水密 STL（毫米单位），可直接导入 Bambu Studio / Cura / PrusaSlicer 切片打印。"}),h.jsxs("button",{className:"btn",disabled:d!==null,onClick:P,children:[d==="stl"?h.jsx(Nr,{size:14,className:"spin"}):h.jsx(Qg,{size:14}),"下载 ",S,".stl"]})]}),h.jsxs("div",{className:"export-card",children:[h.jsxs("div",{className:"export-card-title",children:[h.jsx("span",{children:"Web 渲染 & 展台展示模型"}),h.jsx("span",{className:"export-badge",children:".GLB"})]}),h.jsx("p",{className:"export-desc",children:"标准 glTF 2.0 二进制模型（Y-Up，米制缩放），可直接拖入您的 3D 产品展示程序（AERO STUDIO）进行影棚渲染与视频录制。"}),h.jsxs("button",{className:"btn",disabled:d!==null,onClick:C,children:[d==="glb"?h.jsx(Nr,{size:14,className:"spin"}):h.jsx(Wg,{size:14}),"下载 ",S,".glb"]})]})]}),x&&h.jsxs("div",{style:{marginTop:14},children:[h.jsx("div",{className:"section-title",style:{marginBottom:6},children:"4 视图矢量工程图预览 (OpenCASCADE HLR)"}),h.jsx("div",{style:{border:"1px solid var(--border)",borderRadius:8,overflow:"hidden",background:"#090d14"},dangerouslySetInnerHTML:{__html:x}})]})]}),h.jsx("div",{className:"modal-footer",children:h.jsx("button",{className:"btn",onClick:e,children:"关闭"})})]})})}function $T({open:s,onClose:e,onSelectCase:t,currentDoc:r}){const[a,l]=Te.useState(""),[u,d]=Te.useState(()=>Ja()),[f,p]=Te.useState(""),[g,x]=Te.useState(""),[y,S]=Te.useState(!1);if(Jl.useEffect(()=>{s&&(d(Ja()),p(r?.docName||"自定义参数化零件"))},[s]),!s)return null;const T=u.filter(_=>{if(!a.trim())return!0;const I=a.toLowerCase();return`${_.name} ${_.category} ${_.description} ${(_.tags||[]).join(" ")}`.toLowerCase().includes(I)}),w=()=>{f.trim()&&(sv({name:f.trim(),category:"用户自演化案例",description:g.trim()||"由用户保存并沉淀至知识库的参数化建模案例。",tags:["自定义","user",r.mode],mode:r.mode,params:r.params,features:r.features,ecipCode:r.ecipCode,pipeCode:r.pipeCode}),d(Ja()),S(!1),x(""))},M=(_,I)=>{_.stopPropagation(),av(I),d(Ja())};return h.jsx("div",{className:"modal-backdrop",onClick:e,children:h.jsxs("div",{className:"modal-box",style:{maxWidth:820},onClick:_=>_.stopPropagation(),children:[h.jsxs("div",{className:"modal-header",children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:700,fontSize:15},children:[h.jsx(Gg,{size:17,style:{color:"var(--accent)"}}),h.jsxs("span",{children:["结构化参数案例知识库 (CADDesigner Case KB · 共 ",u.length," 项)"]})]}),h.jsx("button",{className:"btn btn-icon btn-ghost",onClick:e,children:h.jsx(ra,{size:16})})]}),h.jsxs("div",{className:"modal-body",children:[h.jsxs("div",{style:{display:"flex",gap:8,marginBottom:12},children:[h.jsxs("div",{style:{position:"relative",flex:1},children:[h.jsx(n_,{size:14,style:{position:"absolute",left:10,top:9,color:"var(--text-2)"}}),h.jsx("input",{className:"input",style:{paddingLeft:32},placeholder:"搜索工业案例（法兰、外壳、支架、阶梯轴、散热器、螺钉、放样、弹簧...）",value:a,onChange:_=>l(_.target.value)})]}),h.jsxs("button",{className:"btn btn-purple",onClick:()=>S(_=>!_),children:[h.jsx(Zx,{size:14})," 沉淀当前模型到知识库"]})]}),y&&h.jsxs("div",{style:{padding:12,marginBottom:14,borderRadius:8,background:"var(--purple-dim)",border:"1px solid rgba(167, 139, 250, 0.4)",display:"flex",flexDirection:"column",gap:8},children:[h.jsxs("div",{style:{fontWeight:600,color:"#ede9fe",fontSize:12.5},children:[h.jsx(lo,{size:13,style:{display:"inline",marginRight:5}}),"将当前验证通过的参数化零件存入自演化 Case 库（后续 AI Agent 将自动检索复用！）"]}),h.jsx("input",{className:"input",placeholder:"案例名称",value:f,onChange:_=>p(_.target.value)}),h.jsx("input",{className:"input",placeholder:"简要说明用途与关键参数",value:g,onChange:_=>x(_.target.value)}),h.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:6},children:[h.jsx("button",{className:"btn btn-xs",onClick:()=>S(!1),children:"取消"}),h.jsx("button",{className:"btn btn-xs btn-primary",onClick:w,children:"确认保存"})]})]}),h.jsx("div",{className:"case-grid",children:T.map(_=>h.jsxs("div",{className:"case-card",onClick:()=>{t(_),e()},children:[h.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6},children:[h.jsx("span",{style:{fontWeight:700,color:"var(--text-0)",fontSize:13},children:_.name}),h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[h.jsx("span",{className:"export-badge",children:_.category}),_.isUserCase&&h.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:I=>M(I,_.id),title:"删除用户案例",children:h.jsx(co,{size:12})})]})]}),h.jsx("p",{style:{fontSize:11.5,color:"var(--text-2)",lineHeight:1.5},children:_.description}),h.jsxs("div",{style:{display:"flex",gap:4,flexWrap:"wrap",marginTop:2},children:[h.jsxs("span",{className:"tag-chip",style:{color:"var(--accent)"},children:[_.params?.length||0," 参数"]}),h.jsx("span",{className:"tag-chip",children:_.mode.toUpperCase()}),(_.tags||[]).slice(0,4).map(I=>h.jsx("span",{className:"tag-chip",children:I},I))]})]},_.id))})]})]})})}const qT=["⚙️","📦","📐","🔩","🌡️","🔧","🌀","➰","🤖","🛸","🏗️","🧊"];function YT({open:s,onClose:e,onCreate:t}){const[r,a]=Te.useState("自定义法兰支架"),[l,u]=Te.useState("⚙️"),[d,f]=Te.useState("blank"),[p,g]=Te.useState("three_pane");if(!s)return null;const x=()=>{t({name:r,emoji:l,templateId:d,layout:p}),e()};return h.jsx("div",{className:"modal-backdrop",onClick:e,children:h.jsxs("div",{className:"modal-box",style:{maxWidth:640},onClick:y=>y.stopPropagation(),children:[h.jsxs("div",{className:"modal-header",children:[h.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:700,fontSize:14.5},children:[h.jsx(oo,{size:16,style:{color:"var(--accent)"}}),h.jsx("span",{children:"新建参数化建模工作台项目"})]}),h.jsx("button",{className:"btn btn-icon btn-ghost",onClick:e,children:h.jsx(ra,{size:16})})]}),h.jsxs("div",{className:"modal-body",style:{display:"flex",flexDirection:"column",gap:14},children:[h.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr auto",gap:12},children:[h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"1. 项目名称（也将用于 SolidWorks STEP 文件名）"}),h.jsx("input",{className:"input",value:r,onChange:y=>a(y.target.value),placeholder:"例如：电机安装座 / 传感器外壳"})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"图标"}),h.jsx("div",{style:{display:"flex",gap:3,flexWrap:"wrap",maxWidth:210},children:qT.map(y=>h.jsx("button",{className:`btn btn-xs ${l===y?"btn-active":"btn-ghost"}`,style:{width:28,height:28,fontSize:14,padding:0},onClick:()=>u(y),children:y},y))})]})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"2. 选择多窗口分栏布局预设（进入后可随时切换与拖拽缩放）"}),h.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:8},children:cv.map(y=>h.jsxs("div",{onClick:()=>g(y.id),style:{padding:"9px 11px",borderRadius:9,border:`1.5px solid ${p===y.id?"var(--accent)":"var(--border)"}`,background:p===y.id?"var(--accent-dim)":"var(--bg-2)",cursor:"pointer"},children:[h.jsx("div",{style:{fontWeight:700,fontSize:12.5},children:y.label}),h.jsx("div",{style:{fontSize:11,color:"var(--text-2)",marginTop:2},children:y.desc})]},y.id))})]}),h.jsxs("div",{className:"prop-field",children:[h.jsx("span",{className:"prop-label",children:"3. 选择初始模板（或空白起步交由 AI 智能体生成）"}),h.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:7,maxHeight:190,overflowY:"auto"},children:[h.jsxs("div",{onClick:()=>f("blank"),style:{padding:"8px 10px",borderRadius:8,border:`1.5px solid ${d==="blank"?"var(--accent)":"var(--border)"}`,background:d==="blank"?"var(--accent-dim)":"var(--bg-2)",cursor:"pointer"},children:[h.jsx("div",{style:{fontWeight:700,fontSize:12},children:"✨ 空白参数底座"}),h.jsx("div",{style:{fontSize:10.5,color:"var(--text-2)",marginTop:2},children:"从零开始或 AI 生成"})]}),sa.map(y=>h.jsxs("div",{onClick:()=>{f(y.id),a(y.name.split(" ")[0]+"_定制")},style:{padding:"8px 10px",borderRadius:8,border:`1.5px solid ${d===y.id?"var(--accent)":"var(--border)"}`,background:d===y.id?"var(--accent-dim)":"var(--bg-2)",cursor:"pointer"},children:[h.jsx("div",{style:{fontWeight:700,fontSize:12},children:y.name.split(" ")[0]}),h.jsx("div",{style:{fontSize:10.5,color:"var(--text-2)",marginTop:2},children:y.category})]},y.id))]})]})]}),h.jsxs("div",{className:"modal-footer",children:[h.jsx("button",{className:"btn",onClick:e,children:"取消"}),h.jsxs("button",{className:"btn btn-primary",onClick:x,children:[h.jsx(Th,{size:14})," 创建并进入多窗口工作台"]})]})]})})}function KT(){const[s,e]=Te.useState(()=>localStorage.getItem("paramcad_theme")||"dark"),[t,r]=Te.useState(!1),[a,l]=Te.useState(()=>dv()),[u,d]=Te.useState("control_room"),[f,p]=Te.useState("loading"),[g,x]=Te.useState(null),[y,S]=Te.useState(null),[T,w]=Te.useState([]),[M,_]=Te.useState("aluminum"),[I,P]=Te.useState(!1),[C,j]=Te.useState(!1),[L,k]=Te.useState(!1),[O,E]=Te.useState(!1),[A,F]=Te.useState(!1),D=Te.useRef(null),X=Te.useRef(0),Q=Te.useRef(null),Y=Te.useRef(0),H=u==="control_room"?null:a.find(he=>he.id===u)||a[0]||null;Te.useEffect(()=>{document.documentElement.setAttribute("data-theme",s),localStorage.setItem("paramcad_theme",s)},[s]),Te.useEffect(()=>{hv(a)},[a]);const ue=Te.useCallback((he,Re)=>{l(ze=>ze.map(Ue=>{if(Ue.id!==he)return Ue;const W=typeof Re=="function"?Re(Ue):Re;return{...Ue,...W,updatedAt:Date.now()}}))},[]),V=Te.useCallback(he=>{H&&ue(H.id,he)},[H,ue]),ae=Te.useCallback(async(he=null)=>{const Re=he||H;if(!Re)return null;const ze=++X.current;p("busy"),ue(Re.id,{status:"working",statusNote:"OpenCASCADE B-Rep 实体重算中..."});try{const Ue=await ls.build({docName:Re.name,mode:Re.mode||"ecip",params:Re.params||[],features:Re.features||[],code:Re.ecipCode||"",pipeCode:Re.pipeCode||""});return ze!==X.current||(x(Ue),S(null),p("ready"),ue(Re.id,{status:"ready",metrics:Ue.metrics,lastBuildMs:Ue.metrics.buildMs,statusNote:`B-Rep 生成就绪 · ${Ue.metrics.bbox.x}×${Ue.metrics.bbox.y}×${Ue.metrics.bbox.z} mm · ${Ue.metrics.volumeCm3} cm³ (${Ue.metrics.watertight?"WT=OK":"OPEN"})`}),w(W=>[...W.slice(-14),{projectId:Re.id,docName:Re.name,mode:Re.mode,params:JSON.parse(JSON.stringify(Re.params||[])),features:JSON.parse(JSON.stringify(Re.features||[])),ecipCode:Re.ecipCode||"",pipeCode:Re.pipeCode||""}])),Ue}catch(Ue){if(ze!==X.current)throw Ue;const W=Ue?.ErrCau?Ue:{ErrCau:Ue?.message||String(Ue),ErrLoc:"OpenCASCADE Kernel",CorrAct:"检查参数范围、特征顺序或点击「撤销」回滚到上一有效状态。"};throw S(W),p("error"),ue(Re.id,{status:"attention",statusNote:`约束待处理: ${W.ErrCau}`}),W}},[H,ue]);Te.useEffect(()=>{let he=!0;return(async()=>{try{if(p("loading"),await ls.init(),!he)return;p("ready")}catch(Re){if(!he)return;p("error"),S({ErrCau:`OpenCASCADE WASM 初始化失败: ${Re?.ErrCau||Re?.message||Re}`,ErrLoc:"Worker Boot",CorrAct:"请确认浏览器支持 WebAssembly 并刷新页面。"})}})(),()=>{he=!1}},[]),Te.useEffect(()=>{if(!(f==="loading"||!H))return Q.current&&clearTimeout(Q.current),Q.current=setTimeout(()=>{ae(H).then(()=>{setTimeout(()=>D.current?.fitCamera("iso"),60)}).catch(()=>{})},160),()=>{Q.current&&clearTimeout(Q.current)}},[u,f==="loading",H?.mode,H?.params,H?.features]),Te.useEffect(()=>{let he=!0,Re=null;const ze=async()=>{try{const W=await fetch("/paramcad-api/latest",{cache:"no-store"});if(!he||!W.ok)return;P(!0);const mt=await W.json();if(mt?.version&&mt.version!==Y.current&&mt.model){Y.current=mt.version;const et=mt.model,rt=`proj_dsh_${(et.docName||"part").replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_")}`,qe={id:rt,name:et.docName||"DSH_Part",fullName:`${et.docName||"DSH_Part"} (DeepSeek Agent)`,emoji:"🤖",category:"DSH 智能体同步",description:"由 DeepSeek Harness Agent 实时构建并同步的精确参数化 B-Rep 零件。",mode:et.mode||"ecip",layout:"three_pane",status:"working",statusNote:"正在同步 DeepSeek Agent 新建模型...",params:et.params||[],features:et.features||[],ecipCode:et.ecipCode||"",pipeCode:et.pipeCode||"",metrics:null,updatedAt:Date.now(),lastBuildMs:null};l(xt=>xt.some(U=>U.id===rt)?xt.map(U=>U.id===rt?{...U,...qe}:U):[qe,...xt]),d(rt)}Re=setTimeout(ze,1800)}catch{}},Ue=setTimeout(ze,900);return()=>{he=!1,clearTimeout(Ue),clearTimeout(Re)}},[]);const re=he=>{w([]),S(null),d(he)},B=he=>{d(he),setTimeout(()=>k(!0),450)},ee=he=>{const Re=Em(he);l(ze=>[Re,...ze]),d(Re.id)},Ne=he=>{l(Re=>{const ze=Re.filter(Ue=>Ue.id!==he);return u===he&&d("control_room"),ze})},ie=he=>{if(!H){const ze=Em({name:he.name.split(" ")[0],emoji:"⚙️",templateId:he.id,layout:"three_pane"});l(Ue=>[ze,...Ue]),d(ze.id);return}const Re={...H,name:he.name.split(" ")[0],mode:he.mode||"ecip",params:JSON.parse(JSON.stringify(he.params||[])),features:JSON.parse(JSON.stringify(he.features||[])),ecipCode:he.ecipCode||"",pipeCode:he.pipeCode||""};V(Re),ae(Re).then(()=>setTimeout(()=>D.current?.fitCamera("iso"),60)).catch(()=>{})},fe=()=>{if(!H||T.length<2)return;const he=T[T.length-2];w(ze=>ze.slice(0,-1));const Re={...H,name:he.docName,mode:he.mode,params:he.params,features:he.features,ecipCode:he.ecipCode,pipeCode:he.pipeCode};V(Re),ae(Re).catch(()=>{})},Se=he=>{if(!H)return;const Re={id:`sketch_${Date.now()}`,name:he.name||"2D 草图拉伸",type:"sketch_extrude",suppressed:!1,props:he};V(ze=>({mode:"timeline",features:[...ze.features||[],Re]}))},_e=(he,Re)=>{if(!H)return;const ze=Re==="cylindrical"?"circle":Re;if(H.mode==="timeline"){const Ue=he==="shell"?{id:`f_${Date.now()}`,name:`抽壳 (${Re})`,type:"shell",suppressed:!1,props:{face:Re,thickness:"2.5"}}:he==="fillet"?{id:`f_${Date.now()}`,name:`倒圆角 (${ze})`,type:"fillet",suppressed:!1,props:{selector:ze,radius:"2.0"}}:{id:`f_${Date.now()}`,name:`倒斜角 (${ze})`,type:"chamfer",suppressed:!1,props:{selector:ze,distance:"1.5"}};V(W=>({features:[...W.features||[],Ue]}))}else if(H.mode==="ecip"){const Ue=he==="shell"?`model = shell_rsolid(model, "${Re}", 2.5);`:he==="fillet"?`model = fillet_rsolid(model, ql.edges().where(ql.tag("${ze}")), 1.5);`:`model = chamfer_rsolid(model, ql.edges().where(ql.tag("${ze}")), 1.2);`,W=H.ecipCode||"",mt=W.includes("return ")?W.replace(/return\s+([a-zA-Z0-9_]+)\s*;/,(rt,qe)=>`${Ue.replaceAll("model",qe)}
return ${qe};`):`${W}
${Ue}`,et={...H,ecipCode:mt};V({ecipCode:mt}),ae(et).catch(()=>{})}else if(H.mode==="pipe"){const Ue=he==="shell"?`
  | shell("${Re}", 2.5)`:he==="fillet"?`
  | fillet("${ze}", 1.5)`:`
  | chamfer("${ze}", 1.2)`,W=(H.pipeCode||"")+Ue,mt={...H,pipeCode:W};V({pipeCode:W}),ae(mt).catch(()=>{})}},Ce=async({docName:he,mode:Re,params:ze,ecipCode:Ue,pipeCode:W})=>{const mt=H||a[0],et={...mt,name:he||mt.name,mode:Re||"ecip",params:ze||[],features:[],ecipCode:Ue||"",pipeCode:W||mt.pipeCode||""},rt=await ae(et);return ue(mt.id,et),setTimeout(()=>D.current?.fitCamera("iso"),60),rt},Ie=f==="loading"?"加载 OCCT WASM...":f==="busy"?"B-Rep 重算中...":f==="error"?"约束告警":"OCCT B-Rep 就绪";return h.jsxs("div",{className:"wt-shell",children:[h.jsx(fv,{projects:a,activeView:u,onSelectView:he=>{he==="control_room"?d("control_room"):re(he)},collapsed:t,onToggleCollapse:()=>r(he=>!he),onOpenNewProject:()=>F(!0),onDeleteProject:Ne,onOpenCaseKB:()=>E(!0),onOpenExport:()=>k(!0),theme:s,onToggleTheme:()=>e(he=>he==="dark"?"light":"dark"),dshConnected:I}),h.jsx("div",{className:"wt-main",children:u==="control_room"||!H?h.jsx(gv,{projects:a,onOpenProject:re,onQuickExportProject:B,onOpenNewProject:()=>F(!0)}):h.jsxs(h.Fragment,{children:[h.jsxs("header",{className:"topbar",children:[h.jsxs("div",{className:"topbar-left",children:[h.jsxs("button",{className:"btn btn-xs btn-ghost",onClick:()=>d("control_room"),title:"返回控制室总览",children:[h.jsx(Wx,{size:13})," 控制室"]}),h.jsx("span",{style:{color:"var(--border-strong)"},children:"/"}),h.jsx("span",{style:{fontSize:15},children:H.emoji}),h.jsx("input",{className:"doc-title-input",value:H.name,onChange:he=>V({name:he.target.value}),title:"零件名称（用于 SolidWorks 导出文件名）"}),h.jsxs("div",{className:"kernel-pill",children:[h.jsx("span",{className:`kernel-dot ${f}`}),h.jsx("span",{children:Ie})]})]}),h.jsxs("div",{className:"topbar-center",children:[h.jsxs("div",{className:"layout-pills",title:"切换多窗口分栏布局",children:[h.jsxs("button",{className:`layout-pill ${(H.layout||"three_pane")==="three_pane"?"active":""}`,onClick:()=>V({layout:"three_pane"}),children:[h.jsx(qg,{size:12})," 三栏"]}),h.jsxs("button",{className:`layout-pill ${H.layout==="quad_grid"?"active":""}`,onClick:()=>V({layout:"quad_grid"}),children:[h.jsx(Jg,{size:12})," 四窗格"]}),h.jsxs("button",{className:`layout-pill ${H.layout==="split_focus"?"active":""}`,onClick:()=>V({layout:"split_focus"}),children:[h.jsx($g,{size:12})," 双屏"]}),h.jsxs("button",{className:`layout-pill ${H.layout==="zen_3d"?"active":""}`,onClick:()=>V({layout:"zen_3d"}),children:[h.jsx(Hx,{size:12})," 沉浸 3D"]})]}),h.jsxs("button",{className:"btn btn-xs",onClick:()=>j(!0),children:[h.jsx(bh,{size:12})," 2D 草图"]}),T.length>1&&h.jsxs("button",{className:"btn btn-xs",onClick:fe,children:[h.jsx(t_,{size:12})," 撤销"]})]}),h.jsx("div",{className:"topbar-right",children:h.jsxs("button",{className:"btn btn-sm btn-sw",disabled:!g,onClick:()=>k(!0),children:[h.jsx(Js,{size:13})," 导出 SolidWorks"]})})]}),h.jsx(_v,{layout:H.layout||"three_pane",docName:H.name,buildResult:g,hasError:!!y,viewportNode:h.jsx(dT,{ref:D,buildResult:g,isBuilding:f==="busy"||f==="loading",materialKey:M,onMaterialChange:_,onQuickAction:_e}),parameterNode:h.jsx(hT,{mode:H.mode||"ecip",onModeChange:he=>V({mode:he}),params:H.params||[],onParamsChange:he=>V({params:he}),features:H.features||[],onFeaturesChange:he=>V({features:he}),onOpenSketch:()=>j(!0)}),agentNode:h.jsx(yT,{onExecuteFromAgent:Ce,onCaptureSixViews:()=>D.current?.captureSixViews()||[],onSaveToCaseKB:()=>E(!0)}),codeNode:h.jsx(fT,{mode:H.mode||"ecip",onModeChange:he=>V({mode:he}),ecipCode:H.ecipCode||"",onEcipCodeChange:he=>V({ecipCode:he}),pipeCode:H.pipeCode||"",onPipeCodeChange:he=>V({pipeCode:he}),generatedECIP:g?.generatedECIP,params:H.params||[],features:H.features||[],docName:H.name,errorTriple:y,assertions:g?.assertions,txHistory:T,onRollbackTx:fe,onRunBuild:()=>ae(H).catch(()=>{})})})]})}),h.jsx(YT,{open:A,onClose:()=>F(!1),onCreate:ee}),h.jsx(ST,{open:C,onClose:()=>j(!1),onCommitSketch:Se}),H&&h.jsx(XT,{open:L,onClose:()=>k(!1),docName:H.name,params:H.params||[],features:H.features||[],mode:H.mode||"ecip",buildResult:g}),h.jsx($T,{open:O,onClose:()=>E(!1),onSelectCase:ie,currentDoc:H?{docName:H.name,mode:H.mode,params:H.params,features:H.features,ecipCode:H.mode==="timeline"&&g?.generatedECIP||H.ecipCode,pipeCode:H.pipeCode}:{docName:"新零件",mode:"ecip",params:[],features:[],ecipCode:"",pipeCode:""}})]})}Rx.createRoot(document.getElementById("root")).render(h.jsx(Jl.StrictMode,{children:h.jsx(KT,{})}));
