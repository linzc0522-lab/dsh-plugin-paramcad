(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function Fg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Yu={exports:{}},Wo={},$u={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cm;function uv(){if(cm)return _t;cm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function S(B){return B===null||typeof B!="object"?null:(B=g&&B[g]||B["@@iterator"],typeof B=="function"?B:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,T={};function M(B,re,Re){this.props=B,this.context=re,this.refs=T,this.updater=Re||y}M.prototype.isReactComponent={},M.prototype.setState=function(B,re){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,re,"setState")},M.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function v(){}v.prototype=M.prototype;function I(B,re,Re){this.props=B,this.context=re,this.refs=T,this.updater=Re||y}var L=I.prototype=new v;L.constructor=I,w(L,M.prototype),L.isPureReactComponent=!0;var C=Array.isArray,V=Object.prototype.hasOwnProperty,N={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function O(B,re,Re){var ie,fe={},Se=null,se=null;if(re!=null)for(ie in re.ref!==void 0&&(se=re.ref),re.key!==void 0&&(Se=""+re.key),re)V.call(re,ie)&&!k.hasOwnProperty(ie)&&(fe[ie]=re[ie]);var pe=arguments.length-2;if(pe===1)fe.children=Re;else if(1<pe){for(var Me=Array(pe),Ce=0;Ce<pe;Ce++)Me[Ce]=arguments[Ce+2];fe.children=Me}if(B&&B.defaultProps)for(ie in pe=B.defaultProps,pe)fe[ie]===void 0&&(fe[ie]=pe[ie]);return{$$typeof:s,type:B,key:Se,ref:se,props:fe,_owner:N.current}}function E(B,re){return{$$typeof:s,type:B.type,key:re,ref:B.ref,props:B.props,_owner:B._owner}}function A(B){return typeof B=="object"&&B!==null&&B.$$typeof===s}function z(B){var re={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(Re){return re[Re]})}var D=/\/+/g;function j(B,re){return typeof B=="object"&&B!==null&&B.key!=null?z(""+B.key):re.toString(36)}function Q(B,re,Re,ie,fe){var Se=typeof B;(Se==="undefined"||Se==="boolean")&&(B=null);var se=!1;if(B===null)se=!0;else switch(Se){case"string":case"number":se=!0;break;case"object":switch(B.$$typeof){case s:case e:se=!0}}if(se)return se=B,fe=fe(se),B=ie===""?"."+j(se,0):ie,C(fe)?(Re="",B!=null&&(Re=B.replace(D,"$&/")+"/"),Q(fe,re,Re,"",function(Ce){return Ce})):fe!=null&&(A(fe)&&(fe=E(fe,Re+(!fe.key||se&&se.key===fe.key?"":(""+fe.key).replace(D,"$&/")+"/")+B)),re.push(fe)),1;if(se=0,ie=ie===""?".":ie+":",C(B))for(var pe=0;pe<B.length;pe++){Se=B[pe];var Me=ie+j(Se,pe);se+=Q(Se,re,Re,Me,fe)}else if(Me=S(B),typeof Me=="function")for(B=Me.call(B),pe=0;!(Se=B.next()).done;)Se=Se.value,Me=ie+j(Se,pe++),se+=Q(Se,re,Re,Me,fe);else if(Se==="object")throw re=String(B),Error("Objects are not valid as a React child (found: "+(re==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":re)+"). If you meant to render a collection of children, use an array instead.");return se}function q(B,re,Re){if(B==null)return B;var ie=[],fe=0;return Q(B,ie,"","",function(Se){return re.call(Re,Se,fe++)}),ie}function ee(B){if(B._status===-1){var re=B._result;re=re(),re.then(function(Re){(B._status===0||B._status===-1)&&(B._status=1,B._result=Re)},function(Re){(B._status===0||B._status===-1)&&(B._status=2,B._result=Re)}),B._status===-1&&(B._status=0,B._result=re)}if(B._status===1)return B._result.default;throw B._result}var he={current:null},H={transition:null},ue={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:H,ReactCurrentOwner:N};function te(){throw Error("act(...) is not supported in production builds of React.")}return _t.Children={map:q,forEach:function(B,re,Re){q(B,function(){re.apply(this,arguments)},Re)},count:function(B){var re=0;return q(B,function(){re++}),re},toArray:function(B){return q(B,function(re){return re})||[]},only:function(B){if(!A(B))throw Error("React.Children.only expected to receive a single React element child.");return B}},_t.Component=M,_t.Fragment=t,_t.Profiler=o,_t.PureComponent=I,_t.StrictMode=r,_t.Suspense=h,_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,_t.act=te,_t.cloneElement=function(B,re,Re){if(B==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+B+".");var ie=w({},B.props),fe=B.key,Se=B.ref,se=B._owner;if(re!=null){if(re.ref!==void 0&&(Se=re.ref,se=N.current),re.key!==void 0&&(fe=""+re.key),B.type&&B.type.defaultProps)var pe=B.type.defaultProps;for(Me in re)V.call(re,Me)&&!k.hasOwnProperty(Me)&&(ie[Me]=re[Me]===void 0&&pe!==void 0?pe[Me]:re[Me])}var Me=arguments.length-2;if(Me===1)ie.children=Re;else if(1<Me){pe=Array(Me);for(var Ce=0;Ce<Me;Ce++)pe[Ce]=arguments[Ce+2];ie.children=pe}return{$$typeof:s,type:B.type,key:fe,ref:Se,props:ie,_owner:se}},_t.createContext=function(B){return B={$$typeof:u,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},B.Provider={$$typeof:l,_context:B},B.Consumer=B},_t.createElement=O,_t.createFactory=function(B){var re=O.bind(null,B);return re.type=B,re},_t.createRef=function(){return{current:null}},_t.forwardRef=function(B){return{$$typeof:d,render:B}},_t.isValidElement=A,_t.lazy=function(B){return{$$typeof:m,_payload:{_status:-1,_result:B},_init:ee}},_t.memo=function(B,re){return{$$typeof:p,type:B,compare:re===void 0?null:re}},_t.startTransition=function(B){var re=H.transition;H.transition={};try{B()}finally{H.transition=re}},_t.unstable_act=te,_t.useCallback=function(B,re){return he.current.useCallback(B,re)},_t.useContext=function(B){return he.current.useContext(B)},_t.useDebugValue=function(){},_t.useDeferredValue=function(B){return he.current.useDeferredValue(B)},_t.useEffect=function(B,re){return he.current.useEffect(B,re)},_t.useId=function(){return he.current.useId()},_t.useImperativeHandle=function(B,re,Re){return he.current.useImperativeHandle(B,re,Re)},_t.useInsertionEffect=function(B,re){return he.current.useInsertionEffect(B,re)},_t.useLayoutEffect=function(B,re){return he.current.useLayoutEffect(B,re)},_t.useMemo=function(B,re){return he.current.useMemo(B,re)},_t.useReducer=function(B,re,Re){return he.current.useReducer(B,re,Re)},_t.useRef=function(B){return he.current.useRef(B)},_t.useState=function(B){return he.current.useState(B)},_t.useSyncExternalStore=function(B,re,Re){return he.current.useSyncExternalStore(B,re,Re)},_t.useTransition=function(){return he.current.useTransition()},_t.version="18.3.1",_t}var um;function yh(){return um||(um=1,$u.exports=uv()),$u.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dm;function dv(){if(dm)return Wo;dm=1;var s=yh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,p){var m,g={},S=null,y=null;p!==void 0&&(S=""+p),h.key!==void 0&&(S=""+h.key),h.ref!==void 0&&(y=h.ref);for(m in h)r.call(h,m)&&!l.hasOwnProperty(m)&&(g[m]=h[m]);if(d&&d.defaultProps)for(m in h=d.defaultProps,h)g[m]===void 0&&(g[m]=h[m]);return{$$typeof:e,type:d,key:S,ref:y,props:g,_owner:o.current}}return Wo.Fragment=t,Wo.jsx=u,Wo.jsxs=u,Wo}var hm;function hv(){return hm||(hm=1,Yu.exports=dv()),Yu.exports}var x=hv(),Ue=yh();const $l=Fg(Ue);var gl={},qu={exports:{}},Fn={},Ku={exports:{}},Zu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fm;function fv(){return fm||(fm=1,(function(s){function e(H,ue){var te=H.length;H.push(ue);e:for(;0<te;){var B=te-1>>>1,re=H[B];if(0<o(re,ue))H[B]=ue,H[te]=re,te=B;else break e}}function t(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var ue=H[0],te=H.pop();if(te!==ue){H[0]=te;e:for(var B=0,re=H.length,Re=re>>>1;B<Re;){var ie=2*(B+1)-1,fe=H[ie],Se=ie+1,se=H[Se];if(0>o(fe,te))Se<re&&0>o(se,fe)?(H[B]=se,H[Se]=te,B=Se):(H[B]=fe,H[ie]=te,B=ie);else if(Se<re&&0>o(se,te))H[B]=se,H[Se]=te,B=Se;else break e}}return ue}function o(H,ue){var te=H.sortIndex-ue.sortIndex;return te!==0?te:H.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var h=[],p=[],m=1,g=null,S=3,y=!1,w=!1,T=!1,M=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(H){for(var ue=t(p);ue!==null;){if(ue.callback===null)r(p);else if(ue.startTime<=H)r(p),ue.sortIndex=ue.expirationTime,e(h,ue);else break;ue=t(p)}}function C(H){if(T=!1,L(H),!w)if(t(h)!==null)w=!0,ee(V);else{var ue=t(p);ue!==null&&he(C,ue.startTime-H)}}function V(H,ue){w=!1,T&&(T=!1,v(O),O=-1),y=!0;var te=S;try{for(L(ue),g=t(h);g!==null&&(!(g.expirationTime>ue)||H&&!z());){var B=g.callback;if(typeof B=="function"){g.callback=null,S=g.priorityLevel;var re=B(g.expirationTime<=ue);ue=s.unstable_now(),typeof re=="function"?g.callback=re:g===t(h)&&r(h),L(ue)}else r(h);g=t(h)}if(g!==null)var Re=!0;else{var ie=t(p);ie!==null&&he(C,ie.startTime-ue),Re=!1}return Re}finally{g=null,S=te,y=!1}}var N=!1,k=null,O=-1,E=5,A=-1;function z(){return!(s.unstable_now()-A<E)}function D(){if(k!==null){var H=s.unstable_now();A=H;var ue=!0;try{ue=k(!0,H)}finally{ue?j():(N=!1,k=null)}}else N=!1}var j;if(typeof I=="function")j=function(){I(D)};else if(typeof MessageChannel<"u"){var Q=new MessageChannel,q=Q.port2;Q.port1.onmessage=D,j=function(){q.postMessage(null)}}else j=function(){M(D,0)};function ee(H){k=H,N||(N=!0,j())}function he(H,ue){O=M(function(){H(s.unstable_now())},ue)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(H){H.callback=null},s.unstable_continueExecution=function(){w||y||(w=!0,ee(V))},s.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<H?Math.floor(1e3/H):5},s.unstable_getCurrentPriorityLevel=function(){return S},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(H){switch(S){case 1:case 2:case 3:var ue=3;break;default:ue=S}var te=S;S=ue;try{return H()}finally{S=te}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(H,ue){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var te=S;S=H;try{return ue()}finally{S=te}},s.unstable_scheduleCallback=function(H,ue,te){var B=s.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?B+te:B):te=B,H){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=te+re,H={id:m++,callback:ue,priorityLevel:H,startTime:te,expirationTime:re,sortIndex:-1},te>B?(H.sortIndex=te,e(p,H),t(h)===null&&H===t(p)&&(T?(v(O),O=-1):T=!0,he(C,te-B))):(H.sortIndex=re,e(h,H),w||y||(w=!0,ee(V))),H},s.unstable_shouldYield=z,s.unstable_wrapCallback=function(H){var ue=S;return function(){var te=S;S=ue;try{return H.apply(this,arguments)}finally{S=te}}}})(Zu)),Zu}var pm;function pv(){return pm||(pm=1,Ku.exports=fv()),Ku.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mm;function mv(){if(mm)return Fn;mm=1;var s=yh(),e=pv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},g={};function S(n){return h.call(g,n)?!0:h.call(m,n)?!1:p.test(n)?g[n]=!0:(m[n]=!0,!1)}function y(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,c){if(i===null||typeof i>"u"||y(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,a,c,f,_,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=_,this.removeEmptyString=b}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){M[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];M[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){M[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){M[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){M[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){M[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){M[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){M[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){M[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function I(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,I);M[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,I);M[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,I);M[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){M[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),M.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){M[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function L(n,i,a,c){var f=M.hasOwnProperty(i)?M[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,f,c)&&(a=null),c||f===null?S(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,c=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,V=Symbol.for("react.element"),N=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),E=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),z=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),q=Symbol.for("react.memo"),ee=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),H=Symbol.iterator;function ue(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var te=Object.assign,B;function re(n){if(B===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);B=i&&i[1]||""}return`
`+B+n}var Re=!1;function ie(n,i){if(!n||Re)return"";Re=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ae){var c=ae}Reflect.construct(n,[],i)}else{try{i.call()}catch(ae){c=ae}n.call(i.prototype)}else{try{throw Error()}catch(ae){c=ae}n()}}catch(ae){if(ae&&c&&typeof ae.stack=="string"){for(var f=ae.stack.split(`
`),_=c.stack.split(`
`),b=f.length-1,F=_.length-1;1<=b&&0<=F&&f[b]!==_[F];)F--;for(;1<=b&&0<=F;b--,F--)if(f[b]!==_[F]){if(b!==1||F!==1)do if(b--,F--,0>F||f[b]!==_[F]){var G=`
`+f[b].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=b&&0<=F);break}}}finally{Re=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?re(n):""}function fe(n){switch(n.tag){case 5:return re(n.type);case 16:return re("Lazy");case 13:return re("Suspense");case 19:return re("SuspenseList");case 0:case 2:case 15:return n=ie(n.type,!1),n;case 11:return n=ie(n.type.render,!1),n;case 1:return n=ie(n.type,!0),n;default:return""}}function Se(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case k:return"Fragment";case N:return"Portal";case E:return"Profiler";case O:return"StrictMode";case j:return"Suspense";case Q:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case z:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case D:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case q:return i=n.displayName||null,i!==null?i:Se(n.type)||"Memo";case ee:i=n._payload,n=n._init;try{return Se(n(i))}catch{}}return null}function se(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(i);case 8:return i===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function pe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Me(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ce(n){var i=Me(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,_=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(b){c=""+b,_.call(this,b)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(b){c=""+b},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function st(n){n._valueTracker||(n._valueTracker=Ce(n))}function tt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Me(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Ze(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Y(n,i){var a=i.checked;return te({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Gt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=pe(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ct(n,i){i=i.checked,i!=null&&L(n,"checked",i,!1)}function ht(n,i){ct(n,i);var a=pe(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Et(n,i.type,a):i.hasOwnProperty("defaultValue")&&Et(n,i.type,pe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ke(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Et(n,i,a){(i!=="number"||Ze(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var He=Array.isArray;function U(n,i,a,c){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&c&&(n[a].defaultSelected=!0)}else{for(a=""+pe(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function R(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return te({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function oe(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(He(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:pe(a)}}function _e(n,i){var a=pe(i.value),c=pe(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function xe(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function me(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function We(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?me(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pe,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function mt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var we={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ze=["Webkit","ms","Moz","O"];Object.keys(we).forEach(function(n){ze.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),we[i]=we[n]})});function et(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||we.hasOwnProperty(n)&&we[n]?(""+i).trim():i+"px"}function nt(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,f=et(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,f):n[a]=f}}var Be=te({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gt(n,i){if(i){if(Be[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function at(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lt=null;function X(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ne=null,de=null,ge=null;function Ie(n){if(n=Po(n)){if(typeof Ne!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Na(i),Ne(n.stateNode,n.type,i))}}function De(n){de?ge?ge.push(n):ge=[n]:de=n}function lt(){if(de){var n=de,i=ge;if(ge=de=null,Ie(n),i)for(n=0;n<i.length;n++)Ie(i[n])}}function zt(n,i){return n(i)}function Qt(){}var wt=!1;function Pn(n,i,a){if(wt)return n(i,a);wt=!0;try{return zt(n,i,a)}finally{wt=!1,(de!==null||ge!==null)&&(Qt(),lt())}}function Mn(n,i){var a=n.stateNode;if(a===null)return null;var c=Na(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var ds=!1;if(d)try{var nr={};Object.defineProperty(nr,"passive",{get:function(){ds=!0}}),window.addEventListener("test",nr,nr),window.removeEventListener("test",nr,nr)}catch{ds=!1}function Li(n,i,a,c,f,_,b,F,G){var ae=Array.prototype.slice.call(arguments,3);try{i.apply(a,ae)}catch(ye){this.onError(ye)}}var Di=!1,Fr=null,Or=!1,ir=null,da={onError:function(n){Di=!0,Fr=n}};function hs(n,i,a,c,f,_,b,F,G){Di=!1,Fr=null,Li.apply(da,arguments)}function ha(n,i,a,c,f,_,b,F,G){if(hs.apply(this,arguments),Di){if(Di){var ae=Fr;Di=!1,Fr=null}else throw Error(t(198));Or||(Or=!0,ir=ae)}}function wi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function fa(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function pa(n){if(wi(n)!==n)throw Error(t(188))}function mc(n){var i=n.alternate;if(!i){if(i=wi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var f=a.return;if(f===null)break;var _=f.alternate;if(_===null){if(c=f.return,c!==null){a=c;continue}break}if(f.child===_.child){for(_=f.child;_;){if(_===a)return pa(f),n;if(_===c)return pa(f),i;_=_.sibling}throw Error(t(188))}if(a.return!==c.return)a=f,c=_;else{for(var b=!1,F=f.child;F;){if(F===a){b=!0,a=f,c=_;break}if(F===c){b=!0,c=f,a=_;break}F=F.sibling}if(!b){for(F=_.child;F;){if(F===a){b=!0,a=_,c=f;break}if(F===c){b=!0,c=_,a=f;break}F=F.sibling}if(!b)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function P(n){return n=mc(n),n!==null?$(n):null}function $(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=$(n);if(i!==null)return i;n=n.sibling}return null}var le=e.unstable_scheduleCallback,ce=e.unstable_cancelCallback,K=e.unstable_shouldYield,Ae=e.unstable_requestPaint,Te=e.unstable_now,Xe=e.unstable_getCurrentPriorityLevel,Ge=e.unstable_ImmediatePriority,it=e.unstable_UserBlockingPriority,ot=e.unstable_NormalPriority,Ye=e.unstable_LowPriority,Mt=e.unstable_IdlePriority,Nt=null,St=null;function fn(n){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Nt,n,void 0,(n.current.flags&128)===128)}catch{}}var ut=Math.clz32?Math.clz32:Ct,qe=Math.log,di=Math.LN2;function Ct(n){return n>>>=0,n===0?32:31-(qe(n)/di|0)|0}var pn=64,hi=4194304;function Jt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ti(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,f=n.suspendedLanes,_=n.pingedLanes,b=a&268435455;if(b!==0){var F=b&~f;F!==0?c=Jt(F):(_&=b,_!==0&&(c=Jt(_)))}else b=a&~f,b!==0?c=Jt(b):_!==0&&(c=Jt(_));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,_=i&-i,f>=_||f===16&&(_&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-ut(i),f=1<<a,c|=n[a],i&=~f;return c}function kt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Kn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,_=n.pendingLanes;0<_;){var b=31-ut(_),F=1<<b,G=f[b];G===-1?((F&a)===0||(F&c)!==0)&&(f[b]=kt(F,i)):G<=i&&(n.expiredLanes|=F),_&=~F}}function Ii(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function En(){var n=pn;return pn<<=1,(pn&4194240)===0&&(pn=64),n}function Zn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Nn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ut(i),n[i]=a}function ma(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-ut(a),_=1<<f;i[f]=0,c[f]=-1,n[f]=-1,a&=~_}}function gc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-ut(a),f=1<<c;f&i|n[c]&i&&(n[c]|=i),a&=~f}}var Dt=0;function Bh(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Vh,_c,Hh,Gh,jh,vc=!1,ga=[],rr=null,sr=null,or=null,po=new Map,mo=new Map,ar=[],L_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wh(n,i){switch(n){case"focusin":case"focusout":rr=null;break;case"dragenter":case"dragleave":sr=null;break;case"mouseover":case"mouseout":or=null;break;case"pointerover":case"pointerout":po.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":mo.delete(i.pointerId)}}function go(n,i,a,c,f,_){return n===null||n.nativeEvent!==_?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:_,targetContainers:[f]},i!==null&&(i=Po(i),i!==null&&_c(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function D_(n,i,a,c,f){switch(i){case"focusin":return rr=go(rr,n,i,a,c,f),!0;case"dragenter":return sr=go(sr,n,i,a,c,f),!0;case"mouseover":return or=go(or,n,i,a,c,f),!0;case"pointerover":var _=f.pointerId;return po.set(_,go(po.get(_)||null,n,i,a,c,f)),!0;case"gotpointercapture":return _=f.pointerId,mo.set(_,go(mo.get(_)||null,n,i,a,c,f)),!0}return!1}function Xh(n){var i=zr(n.target);if(i!==null){var a=wi(i);if(a!==null){if(i=a.tag,i===13){if(i=fa(a),i!==null){n.blockedOn=i,jh(n.priority,function(){Hh(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function _a(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=yc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Lt=c,a.target.dispatchEvent(c),Lt=null}else return i=Po(a),i!==null&&_c(i),n.blockedOn=a,!1;i.shift()}return!0}function Yh(n,i,a){_a(n)&&a.delete(i)}function I_(){vc=!1,rr!==null&&_a(rr)&&(rr=null),sr!==null&&_a(sr)&&(sr=null),or!==null&&_a(or)&&(or=null),po.forEach(Yh),mo.forEach(Yh)}function _o(n,i){n.blockedOn===i&&(n.blockedOn=null,vc||(vc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,I_)))}function vo(n){function i(f){return _o(f,n)}if(0<ga.length){_o(ga[0],n);for(var a=1;a<ga.length;a++){var c=ga[a];c.blockedOn===n&&(c.blockedOn=null)}}for(rr!==null&&_o(rr,n),sr!==null&&_o(sr,n),or!==null&&_o(or,n),po.forEach(i),mo.forEach(i),a=0;a<ar.length;a++)c=ar[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<ar.length&&(a=ar[0],a.blockedOn===null);)Xh(a),a.blockedOn===null&&ar.shift()}var fs=C.ReactCurrentBatchConfig,va=!0;function U_(n,i,a,c){var f=Dt,_=fs.transition;fs.transition=null;try{Dt=1,xc(n,i,a,c)}finally{Dt=f,fs.transition=_}}function k_(n,i,a,c){var f=Dt,_=fs.transition;fs.transition=null;try{Dt=4,xc(n,i,a,c)}finally{Dt=f,fs.transition=_}}function xc(n,i,a,c){if(va){var f=yc(n,i,a,c);if(f===null)Fc(n,i,c,xa,a),Wh(n,c);else if(D_(f,n,i,a,c))c.stopPropagation();else if(Wh(n,c),i&4&&-1<L_.indexOf(n)){for(;f!==null;){var _=Po(f);if(_!==null&&Vh(_),_=yc(n,i,a,c),_===null&&Fc(n,i,c,xa,a),_===f)break;f=_}f!==null&&c.stopPropagation()}else Fc(n,i,c,null,a)}}var xa=null;function yc(n,i,a,c){if(xa=null,n=X(c),n=zr(n),n!==null)if(i=wi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=fa(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return xa=n,null}function $h(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xe()){case Ge:return 1;case it:return 4;case ot:case Ye:return 16;case Mt:return 536870912;default:return 16}default:return 16}}var lr=null,Sc=null,ya=null;function qh(){if(ya)return ya;var n,i=Sc,a=i.length,c,f="value"in lr?lr.value:lr.textContent,_=f.length;for(n=0;n<a&&i[n]===f[n];n++);var b=a-n;for(c=1;c<=b&&i[a-c]===f[_-c];c++);return ya=f.slice(n,1<c?1-c:void 0)}function Sa(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Ma(){return!0}function Kh(){return!1}function Vn(n){function i(a,c,f,_,b){this._reactName=a,this._targetInst=f,this.type=c,this.nativeEvent=_,this.target=b,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(a=n[F],this[F]=a?a(_):_[F]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Ma:Kh,this.isPropagationStopped=Kh,this}return te(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ma)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ma)},persist:function(){},isPersistent:Ma}),i}var ps={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mc=Vn(ps),xo=te({},ps,{view:0,detail:0}),F_=Vn(xo),Ec,wc,yo,Ea=te({},xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==yo&&(yo&&n.type==="mousemove"?(Ec=n.screenX-yo.screenX,wc=n.screenY-yo.screenY):wc=Ec=0,yo=n),Ec)},movementY:function(n){return"movementY"in n?n.movementY:wc}}),Zh=Vn(Ea),O_=te({},Ea,{dataTransfer:0}),z_=Vn(O_),B_=te({},xo,{relatedTarget:0}),Tc=Vn(B_),V_=te({},ps,{animationName:0,elapsedTime:0,pseudoElement:0}),H_=Vn(V_),G_=te({},ps,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),j_=Vn(G_),W_=te({},ps,{data:0}),Qh=Vn(W_),X_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Y_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function q_(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=$_[n])?!!i[n]:!1}function bc(){return q_}var K_=te({},xo,{key:function(n){if(n.key){var i=X_[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Sa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Y_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bc,charCode:function(n){return n.type==="keypress"?Sa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Sa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Z_=Vn(K_),Q_=te({},Ea,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jh=Vn(Q_),J_=te({},xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bc}),e0=Vn(J_),t0=te({},ps,{propertyName:0,elapsedTime:0,pseudoElement:0}),n0=Vn(t0),i0=te({},Ea,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),r0=Vn(i0),s0=[9,13,27,32],Ac=d&&"CompositionEvent"in window,So=null;d&&"documentMode"in document&&(So=document.documentMode);var o0=d&&"TextEvent"in window&&!So,ef=d&&(!Ac||So&&8<So&&11>=So),tf=" ",nf=!1;function rf(n,i){switch(n){case"keyup":return s0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ms=!1;function a0(n,i){switch(n){case"compositionend":return sf(i);case"keypress":return i.which!==32?null:(nf=!0,tf);case"textInput":return n=i.data,n===tf&&nf?null:n;default:return null}}function l0(n,i){if(ms)return n==="compositionend"||!Ac&&rf(n,i)?(n=qh(),ya=Sc=lr=null,ms=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return ef&&i.locale!=="ko"?null:i.data;default:return null}}var c0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function of(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!c0[n.type]:i==="textarea"}function af(n,i,a,c){De(c),i=Ca(i,"onChange"),0<i.length&&(a=new Mc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Mo=null,Eo=null;function u0(n){Tf(n,0)}function wa(n){var i=ys(n);if(tt(i))return n}function d0(n,i){if(n==="change")return i}var lf=!1;if(d){var Cc;if(d){var Rc="oninput"in document;if(!Rc){var cf=document.createElement("div");cf.setAttribute("oninput","return;"),Rc=typeof cf.oninput=="function"}Cc=Rc}else Cc=!1;lf=Cc&&(!document.documentMode||9<document.documentMode)}function uf(){Mo&&(Mo.detachEvent("onpropertychange",df),Eo=Mo=null)}function df(n){if(n.propertyName==="value"&&wa(Eo)){var i=[];af(i,Eo,n,X(n)),Pn(u0,i)}}function h0(n,i,a){n==="focusin"?(uf(),Mo=i,Eo=a,Mo.attachEvent("onpropertychange",df)):n==="focusout"&&uf()}function f0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return wa(Eo)}function p0(n,i){if(n==="click")return wa(i)}function m0(n,i){if(n==="input"||n==="change")return wa(i)}function g0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var fi=typeof Object.is=="function"?Object.is:g0;function wo(n,i){if(fi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var f=a[c];if(!h.call(i,f)||!fi(n[f],i[f]))return!1}return!0}function hf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ff(n,i){var a=hf(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=hf(a)}}function pf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?pf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function mf(){for(var n=window,i=Ze();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Ze(n.document)}return i}function Pc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function _0(n){var i=mf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&pf(a.ownerDocument.documentElement,a)){if(c!==null&&Pc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,_=Math.min(c.start,f);c=c.end===void 0?_:Math.min(c.end,f),!n.extend&&_>c&&(f=c,c=_,_=f),f=ff(a,_);var b=ff(a,c);f&&b&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),_>c?(n.addRange(i),n.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var v0=d&&"documentMode"in document&&11>=document.documentMode,gs=null,Nc=null,To=null,Lc=!1;function gf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Lc||gs==null||gs!==Ze(c)||(c=gs,"selectionStart"in c&&Pc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),To&&wo(To,c)||(To=c,c=Ca(Nc,"onSelect"),0<c.length&&(i=new Mc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=gs)))}function Ta(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var _s={animationend:Ta("Animation","AnimationEnd"),animationiteration:Ta("Animation","AnimationIteration"),animationstart:Ta("Animation","AnimationStart"),transitionend:Ta("Transition","TransitionEnd")},Dc={},_f={};d&&(_f=document.createElement("div").style,"AnimationEvent"in window||(delete _s.animationend.animation,delete _s.animationiteration.animation,delete _s.animationstart.animation),"TransitionEvent"in window||delete _s.transitionend.transition);function ba(n){if(Dc[n])return Dc[n];if(!_s[n])return n;var i=_s[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in _f)return Dc[n]=i[a];return n}var vf=ba("animationend"),xf=ba("animationiteration"),yf=ba("animationstart"),Sf=ba("transitionend"),Mf=new Map,Ef="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function cr(n,i){Mf.set(n,i),l(i,[n])}for(var Ic=0;Ic<Ef.length;Ic++){var Uc=Ef[Ic],x0=Uc.toLowerCase(),y0=Uc[0].toUpperCase()+Uc.slice(1);cr(x0,"on"+y0)}cr(vf,"onAnimationEnd"),cr(xf,"onAnimationIteration"),cr(yf,"onAnimationStart"),cr("dblclick","onDoubleClick"),cr("focusin","onFocus"),cr("focusout","onBlur"),cr(Sf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),S0=new Set("cancel close invalid load scroll toggle".split(" ").concat(bo));function wf(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,ha(c,i,void 0,n),n.currentTarget=null}function Tf(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],f=c.event;c=c.listeners;e:{var _=void 0;if(i)for(var b=c.length-1;0<=b;b--){var F=c[b],G=F.instance,ae=F.currentTarget;if(F=F.listener,G!==_&&f.isPropagationStopped())break e;wf(f,F,ae),_=G}else for(b=0;b<c.length;b++){if(F=c[b],G=F.instance,ae=F.currentTarget,F=F.listener,G!==_&&f.isPropagationStopped())break e;wf(f,F,ae),_=G}}}if(Or)throw n=ir,Or=!1,ir=null,n}function Bt(n,i){var a=i[Gc];a===void 0&&(a=i[Gc]=new Set);var c=n+"__bubble";a.has(c)||(bf(i,n,2,!1),a.add(c))}function kc(n,i,a){var c=0;i&&(c|=4),bf(a,n,c,i)}var Aa="_reactListening"+Math.random().toString(36).slice(2);function Ao(n){if(!n[Aa]){n[Aa]=!0,r.forEach(function(a){a!=="selectionchange"&&(S0.has(a)||kc(a,!1,n),kc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Aa]||(i[Aa]=!0,kc("selectionchange",!1,i))}}function bf(n,i,a,c){switch($h(i)){case 1:var f=U_;break;case 4:f=k_;break;default:f=xc}a=f.bind(null,i,a,n),f=void 0,!ds||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function Fc(n,i,a,c,f){var _=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var b=c.tag;if(b===3||b===4){var F=c.stateNode.containerInfo;if(F===f||F.nodeType===8&&F.parentNode===f)break;if(b===4)for(b=c.return;b!==null;){var G=b.tag;if((G===3||G===4)&&(G=b.stateNode.containerInfo,G===f||G.nodeType===8&&G.parentNode===f))return;b=b.return}for(;F!==null;){if(b=zr(F),b===null)return;if(G=b.tag,G===5||G===6){c=_=b;continue e}F=F.parentNode}}c=c.return}Pn(function(){var ae=_,ye=X(a),Ee=[];e:{var ve=Mf.get(n);if(ve!==void 0){var ke=Mc,Ve=n;switch(n){case"keypress":if(Sa(a)===0)break e;case"keydown":case"keyup":ke=Z_;break;case"focusin":Ve="focus",ke=Tc;break;case"focusout":Ve="blur",ke=Tc;break;case"beforeblur":case"afterblur":ke=Tc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ke=Zh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ke=z_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ke=e0;break;case vf:case xf:case yf:ke=H_;break;case Sf:ke=n0;break;case"scroll":ke=F_;break;case"wheel":ke=r0;break;case"copy":case"cut":case"paste":ke=j_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ke=Jh}var je=(i&4)!==0,qt=!je&&n==="scroll",J=je?ve!==null?ve+"Capture":null:ve;je=[];for(var W=ae,ne;W!==null;){ne=W;var be=ne.stateNode;if(ne.tag===5&&be!==null&&(ne=be,J!==null&&(be=Mn(W,J),be!=null&&je.push(Co(W,be,ne)))),qt)break;W=W.return}0<je.length&&(ve=new ke(ve,Ve,null,a,ye),Ee.push({event:ve,listeners:je}))}}if((i&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",ke=n==="mouseout"||n==="pointerout",ve&&a!==Lt&&(Ve=a.relatedTarget||a.fromElement)&&(zr(Ve)||Ve[Ui]))break e;if((ke||ve)&&(ve=ye.window===ye?ye:(ve=ye.ownerDocument)?ve.defaultView||ve.parentWindow:window,ke?(Ve=a.relatedTarget||a.toElement,ke=ae,Ve=Ve?zr(Ve):null,Ve!==null&&(qt=wi(Ve),Ve!==qt||Ve.tag!==5&&Ve.tag!==6)&&(Ve=null)):(ke=null,Ve=ae),ke!==Ve)){if(je=Zh,be="onMouseLeave",J="onMouseEnter",W="mouse",(n==="pointerout"||n==="pointerover")&&(je=Jh,be="onPointerLeave",J="onPointerEnter",W="pointer"),qt=ke==null?ve:ys(ke),ne=Ve==null?ve:ys(Ve),ve=new je(be,W+"leave",ke,a,ye),ve.target=qt,ve.relatedTarget=ne,be=null,zr(ye)===ae&&(je=new je(J,W+"enter",Ve,a,ye),je.target=ne,je.relatedTarget=qt,be=je),qt=be,ke&&Ve)t:{for(je=ke,J=Ve,W=0,ne=je;ne;ne=vs(ne))W++;for(ne=0,be=J;be;be=vs(be))ne++;for(;0<W-ne;)je=vs(je),W--;for(;0<ne-W;)J=vs(J),ne--;for(;W--;){if(je===J||J!==null&&je===J.alternate)break t;je=vs(je),J=vs(J)}je=null}else je=null;ke!==null&&Af(Ee,ve,ke,je,!1),Ve!==null&&qt!==null&&Af(Ee,qt,Ve,je,!0)}}e:{if(ve=ae?ys(ae):window,ke=ve.nodeName&&ve.nodeName.toLowerCase(),ke==="select"||ke==="input"&&ve.type==="file")var $e=d0;else if(of(ve))if(lf)$e=m0;else{$e=f0;var Qe=h0}else(ke=ve.nodeName)&&ke.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&($e=p0);if($e&&($e=$e(n,ae))){af(Ee,$e,a,ye);break e}Qe&&Qe(n,ve,ae),n==="focusout"&&(Qe=ve._wrapperState)&&Qe.controlled&&ve.type==="number"&&Et(ve,"number",ve.value)}switch(Qe=ae?ys(ae):window,n){case"focusin":(of(Qe)||Qe.contentEditable==="true")&&(gs=Qe,Nc=ae,To=null);break;case"focusout":To=Nc=gs=null;break;case"mousedown":Lc=!0;break;case"contextmenu":case"mouseup":case"dragend":Lc=!1,gf(Ee,a,ye);break;case"selectionchange":if(v0)break;case"keydown":case"keyup":gf(Ee,a,ye)}var Je;if(Ac)e:{switch(n){case"compositionstart":var rt="onCompositionStart";break e;case"compositionend":rt="onCompositionEnd";break e;case"compositionupdate":rt="onCompositionUpdate";break e}rt=void 0}else ms?rf(n,a)&&(rt="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(rt="onCompositionStart");rt&&(ef&&a.locale!=="ko"&&(ms||rt!=="onCompositionStart"?rt==="onCompositionEnd"&&ms&&(Je=qh()):(lr=ye,Sc="value"in lr?lr.value:lr.textContent,ms=!0)),Qe=Ca(ae,rt),0<Qe.length&&(rt=new Qh(rt,n,null,a,ye),Ee.push({event:rt,listeners:Qe}),Je?rt.data=Je:(Je=sf(a),Je!==null&&(rt.data=Je)))),(Je=o0?a0(n,a):l0(n,a))&&(ae=Ca(ae,"onBeforeInput"),0<ae.length&&(ye=new Qh("onBeforeInput","beforeinput",null,a,ye),Ee.push({event:ye,listeners:ae}),ye.data=Je))}Tf(Ee,i)})}function Co(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Ca(n,i){for(var a=i+"Capture",c=[];n!==null;){var f=n,_=f.stateNode;f.tag===5&&_!==null&&(f=_,_=Mn(n,a),_!=null&&c.unshift(Co(n,_,f)),_=Mn(n,i),_!=null&&c.push(Co(n,_,f))),n=n.return}return c}function vs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Af(n,i,a,c,f){for(var _=i._reactName,b=[];a!==null&&a!==c;){var F=a,G=F.alternate,ae=F.stateNode;if(G!==null&&G===c)break;F.tag===5&&ae!==null&&(F=ae,f?(G=Mn(a,_),G!=null&&b.unshift(Co(a,G,F))):f||(G=Mn(a,_),G!=null&&b.push(Co(a,G,F)))),a=a.return}b.length!==0&&n.push({event:i,listeners:b})}var M0=/\r\n?/g,E0=/\u0000|\uFFFD/g;function Cf(n){return(typeof n=="string"?n:""+n).replace(M0,`
`).replace(E0,"")}function Ra(n,i,a){if(i=Cf(i),Cf(n)!==i&&a)throw Error(t(425))}function Pa(){}var Oc=null,zc=null;function Bc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Vc=typeof setTimeout=="function"?setTimeout:void 0,w0=typeof clearTimeout=="function"?clearTimeout:void 0,Rf=typeof Promise=="function"?Promise:void 0,T0=typeof queueMicrotask=="function"?queueMicrotask:typeof Rf<"u"?function(n){return Rf.resolve(null).then(n).catch(b0)}:Vc;function b0(n){setTimeout(function(){throw n})}function Hc(n,i){var a=i,c=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(c===0){n.removeChild(f),vo(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=f}while(a);vo(i)}function ur(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Pf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var xs=Math.random().toString(36).slice(2),bi="__reactFiber$"+xs,Ro="__reactProps$"+xs,Ui="__reactContainer$"+xs,Gc="__reactEvents$"+xs,A0="__reactListeners$"+xs,C0="__reactHandles$"+xs;function zr(n){var i=n[bi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Ui]||a[bi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Pf(n);n!==null;){if(a=n[bi])return a;n=Pf(n)}return i}n=a,a=n.parentNode}return null}function Po(n){return n=n[bi]||n[Ui],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ys(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Na(n){return n[Ro]||null}var jc=[],Ss=-1;function dr(n){return{current:n}}function Vt(n){0>Ss||(n.current=jc[Ss],jc[Ss]=null,Ss--)}function Ft(n,i){Ss++,jc[Ss]=n.current,n.current=i}var hr={},mn=dr(hr),Ln=dr(!1),Br=hr;function Ms(n,i){var a=n.type.contextTypes;if(!a)return hr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},_;for(_ in a)f[_]=i[_];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Dn(n){return n=n.childContextTypes,n!=null}function La(){Vt(Ln),Vt(mn)}function Nf(n,i,a){if(mn.current!==hr)throw Error(t(168));Ft(mn,i),Ft(Ln,a)}function Lf(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,se(n)||"Unknown",f));return te({},a,c)}function Da(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||hr,Br=mn.current,Ft(mn,n),Ft(Ln,Ln.current),!0}function Df(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Lf(n,i,Br),c.__reactInternalMemoizedMergedChildContext=n,Vt(Ln),Vt(mn),Ft(mn,n)):Vt(Ln),Ft(Ln,a)}var ki=null,Ia=!1,Wc=!1;function If(n){ki===null?ki=[n]:ki.push(n)}function R0(n){Ia=!0,If(n)}function fr(){if(!Wc&&ki!==null){Wc=!0;var n=0,i=Dt;try{var a=ki;for(Dt=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}ki=null,Ia=!1}catch(f){throw ki!==null&&(ki=ki.slice(n+1)),le(Ge,fr),f}finally{Dt=i,Wc=!1}}return null}var Es=[],ws=0,Ua=null,ka=0,Qn=[],Jn=0,Vr=null,Fi=1,Oi="";function Hr(n,i){Es[ws++]=ka,Es[ws++]=Ua,Ua=n,ka=i}function Uf(n,i,a){Qn[Jn++]=Fi,Qn[Jn++]=Oi,Qn[Jn++]=Vr,Vr=n;var c=Fi;n=Oi;var f=32-ut(c)-1;c&=~(1<<f),a+=1;var _=32-ut(i)+f;if(30<_){var b=f-f%5;_=(c&(1<<b)-1).toString(32),c>>=b,f-=b,Fi=1<<32-ut(i)+f|a<<f|c,Oi=_+n}else Fi=1<<_|a<<f|c,Oi=n}function Xc(n){n.return!==null&&(Hr(n,1),Uf(n,1,0))}function Yc(n){for(;n===Ua;)Ua=Es[--ws],Es[ws]=null,ka=Es[--ws],Es[ws]=null;for(;n===Vr;)Vr=Qn[--Jn],Qn[Jn]=null,Oi=Qn[--Jn],Qn[Jn]=null,Fi=Qn[--Jn],Qn[Jn]=null}var Hn=null,Gn=null,jt=!1,pi=null;function kf(n,i){var a=ii(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Ff(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Hn=n,Gn=ur(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Hn=n,Gn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Vr!==null?{id:Fi,overflow:Oi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ii(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Hn=n,Gn=null,!0):!1;default:return!1}}function $c(n){return(n.mode&1)!==0&&(n.flags&128)===0}function qc(n){if(jt){var i=Gn;if(i){var a=i;if(!Ff(n,i)){if($c(n))throw Error(t(418));i=ur(a.nextSibling);var c=Hn;i&&Ff(n,i)?kf(c,a):(n.flags=n.flags&-4097|2,jt=!1,Hn=n)}}else{if($c(n))throw Error(t(418));n.flags=n.flags&-4097|2,jt=!1,Hn=n}}}function Of(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Hn=n}function Fa(n){if(n!==Hn)return!1;if(!jt)return Of(n),jt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Bc(n.type,n.memoizedProps)),i&&(i=Gn)){if($c(n))throw zf(),Error(t(418));for(;i;)kf(n,i),i=ur(i.nextSibling)}if(Of(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Gn=ur(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Gn=null}}else Gn=Hn?ur(n.stateNode.nextSibling):null;return!0}function zf(){for(var n=Gn;n;)n=ur(n.nextSibling)}function Ts(){Gn=Hn=null,jt=!1}function Kc(n){pi===null?pi=[n]:pi.push(n)}var P0=C.ReactCurrentBatchConfig;function No(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var f=c,_=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===_?i.ref:(i=function(b){var F=f.refs;b===null?delete F[_]:F[_]=b},i._stringRef=_,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Oa(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Bf(n){var i=n._init;return i(n._payload)}function Vf(n){function i(J,W){if(n){var ne=J.deletions;ne===null?(J.deletions=[W],J.flags|=16):ne.push(W)}}function a(J,W){if(!n)return null;for(;W!==null;)i(J,W),W=W.sibling;return null}function c(J,W){for(J=new Map;W!==null;)W.key!==null?J.set(W.key,W):J.set(W.index,W),W=W.sibling;return J}function f(J,W){return J=Sr(J,W),J.index=0,J.sibling=null,J}function _(J,W,ne){return J.index=ne,n?(ne=J.alternate,ne!==null?(ne=ne.index,ne<W?(J.flags|=2,W):ne):(J.flags|=2,W)):(J.flags|=1048576,W)}function b(J){return n&&J.alternate===null&&(J.flags|=2),J}function F(J,W,ne,be){return W===null||W.tag!==6?(W=Vu(ne,J.mode,be),W.return=J,W):(W=f(W,ne),W.return=J,W)}function G(J,W,ne,be){var $e=ne.type;return $e===k?ye(J,W,ne.props.children,be,ne.key):W!==null&&(W.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===ee&&Bf($e)===W.type)?(be=f(W,ne.props),be.ref=No(J,W,ne),be.return=J,be):(be=ll(ne.type,ne.key,ne.props,null,J.mode,be),be.ref=No(J,W,ne),be.return=J,be)}function ae(J,W,ne,be){return W===null||W.tag!==4||W.stateNode.containerInfo!==ne.containerInfo||W.stateNode.implementation!==ne.implementation?(W=Hu(ne,J.mode,be),W.return=J,W):(W=f(W,ne.children||[]),W.return=J,W)}function ye(J,W,ne,be,$e){return W===null||W.tag!==7?(W=Kr(ne,J.mode,be,$e),W.return=J,W):(W=f(W,ne),W.return=J,W)}function Ee(J,W,ne){if(typeof W=="string"&&W!==""||typeof W=="number")return W=Vu(""+W,J.mode,ne),W.return=J,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case V:return ne=ll(W.type,W.key,W.props,null,J.mode,ne),ne.ref=No(J,null,W),ne.return=J,ne;case N:return W=Hu(W,J.mode,ne),W.return=J,W;case ee:var be=W._init;return Ee(J,be(W._payload),ne)}if(He(W)||ue(W))return W=Kr(W,J.mode,ne,null),W.return=J,W;Oa(J,W)}return null}function ve(J,W,ne,be){var $e=W!==null?W.key:null;if(typeof ne=="string"&&ne!==""||typeof ne=="number")return $e!==null?null:F(J,W,""+ne,be);if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case V:return ne.key===$e?G(J,W,ne,be):null;case N:return ne.key===$e?ae(J,W,ne,be):null;case ee:return $e=ne._init,ve(J,W,$e(ne._payload),be)}if(He(ne)||ue(ne))return $e!==null?null:ye(J,W,ne,be,null);Oa(J,ne)}return null}function ke(J,W,ne,be,$e){if(typeof be=="string"&&be!==""||typeof be=="number")return J=J.get(ne)||null,F(W,J,""+be,$e);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case V:return J=J.get(be.key===null?ne:be.key)||null,G(W,J,be,$e);case N:return J=J.get(be.key===null?ne:be.key)||null,ae(W,J,be,$e);case ee:var Qe=be._init;return ke(J,W,ne,Qe(be._payload),$e)}if(He(be)||ue(be))return J=J.get(ne)||null,ye(W,J,be,$e,null);Oa(W,be)}return null}function Ve(J,W,ne,be){for(var $e=null,Qe=null,Je=W,rt=W=0,ln=null;Je!==null&&rt<ne.length;rt++){Je.index>rt?(ln=Je,Je=null):ln=Je.sibling;var Rt=ve(J,Je,ne[rt],be);if(Rt===null){Je===null&&(Je=ln);break}n&&Je&&Rt.alternate===null&&i(J,Je),W=_(Rt,W,rt),Qe===null?$e=Rt:Qe.sibling=Rt,Qe=Rt,Je=ln}if(rt===ne.length)return a(J,Je),jt&&Hr(J,rt),$e;if(Je===null){for(;rt<ne.length;rt++)Je=Ee(J,ne[rt],be),Je!==null&&(W=_(Je,W,rt),Qe===null?$e=Je:Qe.sibling=Je,Qe=Je);return jt&&Hr(J,rt),$e}for(Je=c(J,Je);rt<ne.length;rt++)ln=ke(Je,J,rt,ne[rt],be),ln!==null&&(n&&ln.alternate!==null&&Je.delete(ln.key===null?rt:ln.key),W=_(ln,W,rt),Qe===null?$e=ln:Qe.sibling=ln,Qe=ln);return n&&Je.forEach(function(Mr){return i(J,Mr)}),jt&&Hr(J,rt),$e}function je(J,W,ne,be){var $e=ue(ne);if(typeof $e!="function")throw Error(t(150));if(ne=$e.call(ne),ne==null)throw Error(t(151));for(var Qe=$e=null,Je=W,rt=W=0,ln=null,Rt=ne.next();Je!==null&&!Rt.done;rt++,Rt=ne.next()){Je.index>rt?(ln=Je,Je=null):ln=Je.sibling;var Mr=ve(J,Je,Rt.value,be);if(Mr===null){Je===null&&(Je=ln);break}n&&Je&&Mr.alternate===null&&i(J,Je),W=_(Mr,W,rt),Qe===null?$e=Mr:Qe.sibling=Mr,Qe=Mr,Je=ln}if(Rt.done)return a(J,Je),jt&&Hr(J,rt),$e;if(Je===null){for(;!Rt.done;rt++,Rt=ne.next())Rt=Ee(J,Rt.value,be),Rt!==null&&(W=_(Rt,W,rt),Qe===null?$e=Rt:Qe.sibling=Rt,Qe=Rt);return jt&&Hr(J,rt),$e}for(Je=c(J,Je);!Rt.done;rt++,Rt=ne.next())Rt=ke(Je,J,rt,Rt.value,be),Rt!==null&&(n&&Rt.alternate!==null&&Je.delete(Rt.key===null?rt:Rt.key),W=_(Rt,W,rt),Qe===null?$e=Rt:Qe.sibling=Rt,Qe=Rt);return n&&Je.forEach(function(cv){return i(J,cv)}),jt&&Hr(J,rt),$e}function qt(J,W,ne,be){if(typeof ne=="object"&&ne!==null&&ne.type===k&&ne.key===null&&(ne=ne.props.children),typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case V:e:{for(var $e=ne.key,Qe=W;Qe!==null;){if(Qe.key===$e){if($e=ne.type,$e===k){if(Qe.tag===7){a(J,Qe.sibling),W=f(Qe,ne.props.children),W.return=J,J=W;break e}}else if(Qe.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===ee&&Bf($e)===Qe.type){a(J,Qe.sibling),W=f(Qe,ne.props),W.ref=No(J,Qe,ne),W.return=J,J=W;break e}a(J,Qe);break}else i(J,Qe);Qe=Qe.sibling}ne.type===k?(W=Kr(ne.props.children,J.mode,be,ne.key),W.return=J,J=W):(be=ll(ne.type,ne.key,ne.props,null,J.mode,be),be.ref=No(J,W,ne),be.return=J,J=be)}return b(J);case N:e:{for(Qe=ne.key;W!==null;){if(W.key===Qe)if(W.tag===4&&W.stateNode.containerInfo===ne.containerInfo&&W.stateNode.implementation===ne.implementation){a(J,W.sibling),W=f(W,ne.children||[]),W.return=J,J=W;break e}else{a(J,W);break}else i(J,W);W=W.sibling}W=Hu(ne,J.mode,be),W.return=J,J=W}return b(J);case ee:return Qe=ne._init,qt(J,W,Qe(ne._payload),be)}if(He(ne))return Ve(J,W,ne,be);if(ue(ne))return je(J,W,ne,be);Oa(J,ne)}return typeof ne=="string"&&ne!==""||typeof ne=="number"?(ne=""+ne,W!==null&&W.tag===6?(a(J,W.sibling),W=f(W,ne),W.return=J,J=W):(a(J,W),W=Vu(ne,J.mode,be),W.return=J,J=W),b(J)):a(J,W)}return qt}var bs=Vf(!0),Hf=Vf(!1),za=dr(null),Ba=null,As=null,Zc=null;function Qc(){Zc=As=Ba=null}function Jc(n){var i=za.current;Vt(za),n._currentValue=i}function eu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Cs(n,i){Ba=n,Zc=As=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(In=!0),n.firstContext=null)}function ei(n){var i=n._currentValue;if(Zc!==n)if(n={context:n,memoizedValue:i,next:null},As===null){if(Ba===null)throw Error(t(308));As=n,Ba.dependencies={lanes:0,firstContext:n}}else As=As.next=n;return i}var Gr=null;function tu(n){Gr===null?Gr=[n]:Gr.push(n)}function Gf(n,i,a,c){var f=i.interleaved;return f===null?(a.next=a,tu(i)):(a.next=f.next,f.next=a),i.interleaved=a,zi(n,c)}function zi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var pr=!1;function nu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function jf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Bi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function mr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,zi(n,a)}return f=c.interleaved,f===null?(i.next=i,tu(c)):(i.next=f.next,f.next=i),c.interleaved=i,zi(n,a)}function Va(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,gc(n,a)}}function Wf(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var f=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var b={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?f=_=b:_=_.next=b,a=a.next}while(a!==null);_===null?f=_=i:_=_.next=i}else f=_=i;a={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:_,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Ha(n,i,a,c){var f=n.updateQueue;pr=!1;var _=f.firstBaseUpdate,b=f.lastBaseUpdate,F=f.shared.pending;if(F!==null){f.shared.pending=null;var G=F,ae=G.next;G.next=null,b===null?_=ae:b.next=ae,b=G;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,F=ye.lastBaseUpdate,F!==b&&(F===null?ye.firstBaseUpdate=ae:F.next=ae,ye.lastBaseUpdate=G))}if(_!==null){var Ee=f.baseState;b=0,ye=ae=G=null,F=_;do{var ve=F.lane,ke=F.eventTime;if((c&ve)===ve){ye!==null&&(ye=ye.next={eventTime:ke,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var Ve=n,je=F;switch(ve=i,ke=a,je.tag){case 1:if(Ve=je.payload,typeof Ve=="function"){Ee=Ve.call(ke,Ee,ve);break e}Ee=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=je.payload,ve=typeof Ve=="function"?Ve.call(ke,Ee,ve):Ve,ve==null)break e;Ee=te({},Ee,ve);break e;case 2:pr=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,ve=f.effects,ve===null?f.effects=[F]:ve.push(F))}else ke={eventTime:ke,lane:ve,tag:F.tag,payload:F.payload,callback:F.callback,next:null},ye===null?(ae=ye=ke,G=Ee):ye=ye.next=ke,b|=ve;if(F=F.next,F===null){if(F=f.shared.pending,F===null)break;ve=F,F=ve.next,ve.next=null,f.lastBaseUpdate=ve,f.shared.pending=null}}while(!0);if(ye===null&&(G=Ee),f.baseState=G,f.firstBaseUpdate=ae,f.lastBaseUpdate=ye,i=f.shared.interleaved,i!==null){f=i;do b|=f.lane,f=f.next;while(f!==i)}else _===null&&(f.shared.lanes=0);Xr|=b,n.lanes=b,n.memoizedState=Ee}}function Xf(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=a,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var Lo={},Ai=dr(Lo),Do=dr(Lo),Io=dr(Lo);function jr(n){if(n===Lo)throw Error(t(174));return n}function iu(n,i){switch(Ft(Io,i),Ft(Do,n),Ft(Ai,Lo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:We(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=We(i,n)}Vt(Ai),Ft(Ai,i)}function Rs(){Vt(Ai),Vt(Do),Vt(Io)}function Yf(n){jr(Io.current);var i=jr(Ai.current),a=We(i,n.type);i!==a&&(Ft(Do,n),Ft(Ai,a))}function ru(n){Do.current===n&&(Vt(Ai),Vt(Do))}var Wt=dr(0);function Ga(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var su=[];function ou(){for(var n=0;n<su.length;n++)su[n]._workInProgressVersionPrimary=null;su.length=0}var ja=C.ReactCurrentDispatcher,au=C.ReactCurrentBatchConfig,Wr=0,Xt=null,en=null,on=null,Wa=!1,Uo=!1,ko=0,N0=0;function gn(){throw Error(t(321))}function lu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!fi(n[a],i[a]))return!1;return!0}function cu(n,i,a,c,f,_){if(Wr=_,Xt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,ja.current=n===null||n.memoizedState===null?U0:k0,n=a(c,f),Uo){_=0;do{if(Uo=!1,ko=0,25<=_)throw Error(t(301));_+=1,on=en=null,i.updateQueue=null,ja.current=F0,n=a(c,f)}while(Uo)}if(ja.current=$a,i=en!==null&&en.next!==null,Wr=0,on=en=Xt=null,Wa=!1,i)throw Error(t(300));return n}function uu(){var n=ko!==0;return ko=0,n}function Ci(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?Xt.memoizedState=on=n:on=on.next=n,on}function ti(){if(en===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=en.next;var i=on===null?Xt.memoizedState:on.next;if(i!==null)on=i,en=n;else{if(n===null)throw Error(t(310));en=n,n={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},on===null?Xt.memoizedState=on=n:on=on.next=n}return on}function Fo(n,i){return typeof i=="function"?i(n):i}function du(n){var i=ti(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=en,f=c.baseQueue,_=a.pending;if(_!==null){if(f!==null){var b=f.next;f.next=_.next,_.next=b}c.baseQueue=f=_,a.pending=null}if(f!==null){_=f.next,c=c.baseState;var F=b=null,G=null,ae=_;do{var ye=ae.lane;if((Wr&ye)===ye)G!==null&&(G=G.next={lane:0,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null}),c=ae.hasEagerState?ae.eagerState:n(c,ae.action);else{var Ee={lane:ye,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null};G===null?(F=G=Ee,b=c):G=G.next=Ee,Xt.lanes|=ye,Xr|=ye}ae=ae.next}while(ae!==null&&ae!==_);G===null?b=c:G.next=F,fi(c,i.memoizedState)||(In=!0),i.memoizedState=c,i.baseState=b,i.baseQueue=G,a.lastRenderedState=c}if(n=a.interleaved,n!==null){f=n;do _=f.lane,Xt.lanes|=_,Xr|=_,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function hu(n){var i=ti(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,f=a.pending,_=i.memoizedState;if(f!==null){a.pending=null;var b=f=f.next;do _=n(_,b.action),b=b.next;while(b!==f);fi(_,i.memoizedState)||(In=!0),i.memoizedState=_,i.baseQueue===null&&(i.baseState=_),a.lastRenderedState=_}return[_,c]}function $f(){}function qf(n,i){var a=Xt,c=ti(),f=i(),_=!fi(c.memoizedState,f);if(_&&(c.memoizedState=f,In=!0),c=c.queue,fu(Qf.bind(null,a,c,n),[n]),c.getSnapshot!==i||_||on!==null&&on.memoizedState.tag&1){if(a.flags|=2048,Oo(9,Zf.bind(null,a,c,f,i),void 0,null),an===null)throw Error(t(349));(Wr&30)!==0||Kf(a,i,f)}return f}function Kf(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Xt.updateQueue,i===null?(i={lastEffect:null,stores:null},Xt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Zf(n,i,a,c){i.value=a,i.getSnapshot=c,Jf(i)&&ep(n)}function Qf(n,i,a){return a(function(){Jf(i)&&ep(n)})}function Jf(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!fi(n,a)}catch{return!0}}function ep(n){var i=zi(n,1);i!==null&&vi(i,n,1,-1)}function tp(n){var i=Ci();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:n},i.queue=n,n=n.dispatch=I0.bind(null,Xt,n),[i.memoizedState,n]}function Oo(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Xt.updateQueue,i===null?(i={lastEffect:null,stores:null},Xt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function np(){return ti().memoizedState}function Xa(n,i,a,c){var f=Ci();Xt.flags|=n,f.memoizedState=Oo(1|i,a,void 0,c===void 0?null:c)}function Ya(n,i,a,c){var f=ti();c=c===void 0?null:c;var _=void 0;if(en!==null){var b=en.memoizedState;if(_=b.destroy,c!==null&&lu(c,b.deps)){f.memoizedState=Oo(i,a,_,c);return}}Xt.flags|=n,f.memoizedState=Oo(1|i,a,_,c)}function ip(n,i){return Xa(8390656,8,n,i)}function fu(n,i){return Ya(2048,8,n,i)}function rp(n,i){return Ya(4,2,n,i)}function sp(n,i){return Ya(4,4,n,i)}function op(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function ap(n,i,a){return a=a!=null?a.concat([n]):null,Ya(4,4,op.bind(null,i,n),a)}function pu(){}function lp(n,i){var a=ti();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&lu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function cp(n,i){var a=ti();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&lu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function up(n,i,a){return(Wr&21)===0?(n.baseState&&(n.baseState=!1,In=!0),n.memoizedState=a):(fi(a,i)||(a=En(),Xt.lanes|=a,Xr|=a,n.baseState=!0),i)}function L0(n,i){var a=Dt;Dt=a!==0&&4>a?a:4,n(!0);var c=au.transition;au.transition={};try{n(!1),i()}finally{Dt=a,au.transition=c}}function dp(){return ti().memoizedState}function D0(n,i,a){var c=xr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},hp(n))fp(i,a);else if(a=Gf(n,i,a,c),a!==null){var f=Tn();vi(a,n,c,f),pp(a,i,c)}}function I0(n,i,a){var c=xr(n),f={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(hp(n))fp(i,f);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=i.lastRenderedReducer,_!==null))try{var b=i.lastRenderedState,F=_(b,a);if(f.hasEagerState=!0,f.eagerState=F,fi(F,b)){var G=i.interleaved;G===null?(f.next=f,tu(i)):(f.next=G.next,G.next=f),i.interleaved=f;return}}catch{}finally{}a=Gf(n,i,f,c),a!==null&&(f=Tn(),vi(a,n,c,f),pp(a,i,c))}}function hp(n){var i=n.alternate;return n===Xt||i!==null&&i===Xt}function fp(n,i){Uo=Wa=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function pp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,gc(n,a)}}var $a={readContext:ei,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},U0={readContext:ei,useCallback:function(n,i){return Ci().memoizedState=[n,i===void 0?null:i],n},useContext:ei,useEffect:ip,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Xa(4194308,4,op.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Xa(4194308,4,n,i)},useInsertionEffect:function(n,i){return Xa(4,2,n,i)},useMemo:function(n,i){var a=Ci();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ci();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=D0.bind(null,Xt,n),[c.memoizedState,n]},useRef:function(n){var i=Ci();return n={current:n},i.memoizedState=n},useState:tp,useDebugValue:pu,useDeferredValue:function(n){return Ci().memoizedState=n},useTransition:function(){var n=tp(!1),i=n[0];return n=L0.bind(null,n[1]),Ci().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Xt,f=Ci();if(jt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),an===null)throw Error(t(349));(Wr&30)!==0||Kf(c,i,a)}f.memoizedState=a;var _={value:a,getSnapshot:i};return f.queue=_,ip(Qf.bind(null,c,_,n),[n]),c.flags|=2048,Oo(9,Zf.bind(null,c,_,a,i),void 0,null),a},useId:function(){var n=Ci(),i=an.identifierPrefix;if(jt){var a=Oi,c=Fi;a=(c&~(1<<32-ut(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=ko++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=N0++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},k0={readContext:ei,useCallback:lp,useContext:ei,useEffect:fu,useImperativeHandle:ap,useInsertionEffect:rp,useLayoutEffect:sp,useMemo:cp,useReducer:du,useRef:np,useState:function(){return du(Fo)},useDebugValue:pu,useDeferredValue:function(n){var i=ti();return up(i,en.memoizedState,n)},useTransition:function(){var n=du(Fo)[0],i=ti().memoizedState;return[n,i]},useMutableSource:$f,useSyncExternalStore:qf,useId:dp,unstable_isNewReconciler:!1},F0={readContext:ei,useCallback:lp,useContext:ei,useEffect:fu,useImperativeHandle:ap,useInsertionEffect:rp,useLayoutEffect:sp,useMemo:cp,useReducer:hu,useRef:np,useState:function(){return hu(Fo)},useDebugValue:pu,useDeferredValue:function(n){var i=ti();return en===null?i.memoizedState=n:up(i,en.memoizedState,n)},useTransition:function(){var n=hu(Fo)[0],i=ti().memoizedState;return[n,i]},useMutableSource:$f,useSyncExternalStore:qf,useId:dp,unstable_isNewReconciler:!1};function mi(n,i){if(n&&n.defaultProps){i=te({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function mu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:te({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var qa={isMounted:function(n){return(n=n._reactInternals)?wi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Tn(),f=xr(n),_=Bi(c,f);_.payload=i,a!=null&&(_.callback=a),i=mr(n,_,f),i!==null&&(vi(i,n,f,c),Va(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Tn(),f=xr(n),_=Bi(c,f);_.tag=1,_.payload=i,a!=null&&(_.callback=a),i=mr(n,_,f),i!==null&&(vi(i,n,f,c),Va(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Tn(),c=xr(n),f=Bi(a,c);f.tag=2,i!=null&&(f.callback=i),i=mr(n,f,c),i!==null&&(vi(i,n,c,a),Va(i,n,c))}};function mp(n,i,a,c,f,_,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,_,b):i.prototype&&i.prototype.isPureReactComponent?!wo(a,c)||!wo(f,_):!0}function gp(n,i,a){var c=!1,f=hr,_=i.contextType;return typeof _=="object"&&_!==null?_=ei(_):(f=Dn(i)?Br:mn.current,c=i.contextTypes,_=(c=c!=null)?Ms(n,f):hr),i=new i(a,_),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=qa,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=_),i}function _p(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&qa.enqueueReplaceState(i,i.state,null)}function gu(n,i,a,c){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},nu(n);var _=i.contextType;typeof _=="object"&&_!==null?f.context=ei(_):(_=Dn(i)?Br:mn.current,f.context=Ms(n,_)),f.state=n.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(mu(n,i,_,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&qa.enqueueReplaceState(f,f.state,null),Ha(n,a,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Ps(n,i){try{var a="",c=i;do a+=fe(c),c=c.return;while(c);var f=a}catch(_){f=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:i,stack:f,digest:null}}function _u(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function vu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var O0=typeof WeakMap=="function"?WeakMap:Map;function vp(n,i,a){a=Bi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){nl||(nl=!0,Du=c),vu(n,i)},a}function xp(n,i,a){a=Bi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;a.payload=function(){return c(f)},a.callback=function(){vu(n,i)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){vu(n,i),typeof c!="function"&&(_r===null?_r=new Set([this]):_r.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),a}function yp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new O0;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(a)||(f.add(a),n=Q0.bind(null,n,i,a),i.then(n,n))}function Sp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Mp(n,i,a,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Bi(-1,1),i.tag=2,mr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var z0=C.ReactCurrentOwner,In=!1;function wn(n,i,a,c){i.child=n===null?Hf(i,null,a,c):bs(i,n.child,a,c)}function Ep(n,i,a,c,f){a=a.render;var _=i.ref;return Cs(i,f),c=cu(n,i,a,c,_,f),a=uu(),n!==null&&!In?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Vi(n,i,f)):(jt&&a&&Xc(i),i.flags|=1,wn(n,i,c,f),i.child)}function wp(n,i,a,c,f){if(n===null){var _=a.type;return typeof _=="function"&&!Bu(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=_,Tp(n,i,_,c,f)):(n=ll(a.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(_=n.child,(n.lanes&f)===0){var b=_.memoizedProps;if(a=a.compare,a=a!==null?a:wo,a(b,c)&&n.ref===i.ref)return Vi(n,i,f)}return i.flags|=1,n=Sr(_,c),n.ref=i.ref,n.return=i,i.child=n}function Tp(n,i,a,c,f){if(n!==null){var _=n.memoizedProps;if(wo(_,c)&&n.ref===i.ref)if(In=!1,i.pendingProps=c=_,(n.lanes&f)!==0)(n.flags&131072)!==0&&(In=!0);else return i.lanes=n.lanes,Vi(n,i,f)}return xu(n,i,a,c,f)}function bp(n,i,a){var c=i.pendingProps,f=c.children,_=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(Ls,jn),jn|=a;else{if((a&1073741824)===0)return n=_!==null?_.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ft(Ls,jn),jn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=_!==null?_.baseLanes:a,Ft(Ls,jn),jn|=c}else _!==null?(c=_.baseLanes|a,i.memoizedState=null):c=a,Ft(Ls,jn),jn|=c;return wn(n,i,f,a),i.child}function Ap(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function xu(n,i,a,c,f){var _=Dn(a)?Br:mn.current;return _=Ms(i,_),Cs(i,f),a=cu(n,i,a,c,_,f),c=uu(),n!==null&&!In?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Vi(n,i,f)):(jt&&c&&Xc(i),i.flags|=1,wn(n,i,a,f),i.child)}function Cp(n,i,a,c,f){if(Dn(a)){var _=!0;Da(i)}else _=!1;if(Cs(i,f),i.stateNode===null)Za(n,i),gp(i,a,c),gu(i,a,c,f),c=!0;else if(n===null){var b=i.stateNode,F=i.memoizedProps;b.props=F;var G=b.context,ae=a.contextType;typeof ae=="object"&&ae!==null?ae=ei(ae):(ae=Dn(a)?Br:mn.current,ae=Ms(i,ae));var ye=a.getDerivedStateFromProps,Ee=typeof ye=="function"||typeof b.getSnapshotBeforeUpdate=="function";Ee||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(F!==c||G!==ae)&&_p(i,b,c,ae),pr=!1;var ve=i.memoizedState;b.state=ve,Ha(i,c,b,f),G=i.memoizedState,F!==c||ve!==G||Ln.current||pr?(typeof ye=="function"&&(mu(i,a,ye,c),G=i.memoizedState),(F=pr||mp(i,a,F,c,ve,G,ae))?(Ee||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=G),b.props=c,b.state=G,b.context=ae,c=F):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{b=i.stateNode,jf(n,i),F=i.memoizedProps,ae=i.type===i.elementType?F:mi(i.type,F),b.props=ae,Ee=i.pendingProps,ve=b.context,G=a.contextType,typeof G=="object"&&G!==null?G=ei(G):(G=Dn(a)?Br:mn.current,G=Ms(i,G));var ke=a.getDerivedStateFromProps;(ye=typeof ke=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(F!==Ee||ve!==G)&&_p(i,b,c,G),pr=!1,ve=i.memoizedState,b.state=ve,Ha(i,c,b,f);var Ve=i.memoizedState;F!==Ee||ve!==Ve||Ln.current||pr?(typeof ke=="function"&&(mu(i,a,ke,c),Ve=i.memoizedState),(ae=pr||mp(i,a,ae,c,ve,Ve,G)||!1)?(ye||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(c,Ve,G),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(c,Ve,G)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||F===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ve),b.props=c,b.state=Ve,b.context=G,c=ae):(typeof b.componentDidUpdate!="function"||F===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),c=!1)}return yu(n,i,a,c,_,f)}function yu(n,i,a,c,f,_){Ap(n,i);var b=(i.flags&128)!==0;if(!c&&!b)return f&&Df(i,a,!1),Vi(n,i,_);c=i.stateNode,z0.current=i;var F=b&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&b?(i.child=bs(i,n.child,null,_),i.child=bs(i,null,F,_)):wn(n,i,F,_),i.memoizedState=c.state,f&&Df(i,a,!0),i.child}function Rp(n){var i=n.stateNode;i.pendingContext?Nf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Nf(n,i.context,!1),iu(n,i.containerInfo)}function Pp(n,i,a,c,f){return Ts(),Kc(f),i.flags|=256,wn(n,i,a,c),i.child}var Su={dehydrated:null,treeContext:null,retryLane:0};function Mu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Np(n,i,a){var c=i.pendingProps,f=Wt.current,_=!1,b=(i.flags&128)!==0,F;if((F=b)||(F=n!==null&&n.memoizedState===null?!1:(f&2)!==0),F?(_=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),Ft(Wt,f&1),n===null)return qc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=c.children,n=c.fallback,_?(c=i.mode,_=i.child,b={mode:"hidden",children:b},(c&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=b):_=cl(b,c,0,null),n=Kr(n,c,a,null),_.return=i,n.return=i,_.sibling=n,i.child=_,i.child.memoizedState=Mu(a),i.memoizedState=Su,n):Eu(i,b));if(f=n.memoizedState,f!==null&&(F=f.dehydrated,F!==null))return B0(n,i,b,c,F,f,a);if(_){_=c.fallback,b=i.mode,f=n.child,F=f.sibling;var G={mode:"hidden",children:c.children};return(b&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=G,i.deletions=null):(c=Sr(f,G),c.subtreeFlags=f.subtreeFlags&14680064),F!==null?_=Sr(F,_):(_=Kr(_,b,a,null),_.flags|=2),_.return=i,c.return=i,c.sibling=_,i.child=c,c=_,_=i.child,b=n.child.memoizedState,b=b===null?Mu(a):{baseLanes:b.baseLanes|a,cachePool:null,transitions:b.transitions},_.memoizedState=b,_.childLanes=n.childLanes&~a,i.memoizedState=Su,c}return _=n.child,n=_.sibling,c=Sr(_,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function Eu(n,i){return i=cl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Ka(n,i,a,c){return c!==null&&Kc(c),bs(i,n.child,null,a),n=Eu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function B0(n,i,a,c,f,_,b){if(a)return i.flags&256?(i.flags&=-257,c=_u(Error(t(422))),Ka(n,i,b,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(_=c.fallback,f=i.mode,c=cl({mode:"visible",children:c.children},f,0,null),_=Kr(_,f,b,null),_.flags|=2,c.return=i,_.return=i,c.sibling=_,i.child=c,(i.mode&1)!==0&&bs(i,n.child,null,b),i.child.memoizedState=Mu(b),i.memoizedState=Su,_);if((i.mode&1)===0)return Ka(n,i,b,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var F=c.dgst;return c=F,_=Error(t(419)),c=_u(_,c,void 0),Ka(n,i,b,c)}if(F=(b&n.childLanes)!==0,In||F){if(c=an,c!==null){switch(b&-b){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|b))!==0?0:f,f!==0&&f!==_.retryLane&&(_.retryLane=f,zi(n,f),vi(c,n,f,-1))}return zu(),c=_u(Error(t(421))),Ka(n,i,b,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=J0.bind(null,n),f._reactRetry=i,null):(n=_.treeContext,Gn=ur(f.nextSibling),Hn=i,jt=!0,pi=null,n!==null&&(Qn[Jn++]=Fi,Qn[Jn++]=Oi,Qn[Jn++]=Vr,Fi=n.id,Oi=n.overflow,Vr=i),i=Eu(i,c.children),i.flags|=4096,i)}function Lp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),eu(n.return,i,a)}function wu(n,i,a,c,f){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:f}:(_.isBackwards=i,_.rendering=null,_.renderingStartTime=0,_.last=c,_.tail=a,_.tailMode=f)}function Dp(n,i,a){var c=i.pendingProps,f=c.revealOrder,_=c.tail;if(wn(n,i,c.children,a),c=Wt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Lp(n,a,i);else if(n.tag===19)Lp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ft(Wt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&Ga(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),wu(i,!1,f,a,_);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Ga(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}wu(i,!0,a,null,_);break;case"together":wu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Za(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Vi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Xr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Sr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Sr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function V0(n,i,a){switch(i.tag){case 3:Rp(i),Ts();break;case 5:Yf(i);break;case 1:Dn(i.type)&&Da(i);break;case 4:iu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;Ft(za,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ft(Wt,Wt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Np(n,i,a):(Ft(Wt,Wt.current&1),n=Vi(n,i,a),n!==null?n.sibling:null);Ft(Wt,Wt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Dp(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Ft(Wt,Wt.current),c)break;return null;case 22:case 23:return i.lanes=0,bp(n,i,a)}return Vi(n,i,a)}var Ip,Tu,Up,kp;Ip=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Tu=function(){},Up=function(n,i,a,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,jr(Ai.current);var _=null;switch(a){case"input":f=Y(n,f),c=Y(n,c),_=[];break;case"select":f=te({},f,{value:void 0}),c=te({},c,{value:void 0}),_=[];break;case"textarea":f=R(n,f),c=R(n,c),_=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Pa)}gt(a,c);var b;a=null;for(ae in f)if(!c.hasOwnProperty(ae)&&f.hasOwnProperty(ae)&&f[ae]!=null)if(ae==="style"){var F=f[ae];for(b in F)F.hasOwnProperty(b)&&(a||(a={}),a[b]="")}else ae!=="dangerouslySetInnerHTML"&&ae!=="children"&&ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&ae!=="autoFocus"&&(o.hasOwnProperty(ae)?_||(_=[]):(_=_||[]).push(ae,null));for(ae in c){var G=c[ae];if(F=f?.[ae],c.hasOwnProperty(ae)&&G!==F&&(G!=null||F!=null))if(ae==="style")if(F){for(b in F)!F.hasOwnProperty(b)||G&&G.hasOwnProperty(b)||(a||(a={}),a[b]="");for(b in G)G.hasOwnProperty(b)&&F[b]!==G[b]&&(a||(a={}),a[b]=G[b])}else a||(_||(_=[]),_.push(ae,a)),a=G;else ae==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,F=F?F.__html:void 0,G!=null&&F!==G&&(_=_||[]).push(ae,G)):ae==="children"?typeof G!="string"&&typeof G!="number"||(_=_||[]).push(ae,""+G):ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&(o.hasOwnProperty(ae)?(G!=null&&ae==="onScroll"&&Bt("scroll",n),_||F===G||(_=[])):(_=_||[]).push(ae,G))}a&&(_=_||[]).push("style",a);var ae=_;(i.updateQueue=ae)&&(i.flags|=4)}},kp=function(n,i,a,c){a!==c&&(i.flags|=4)};function zo(n,i){if(!jt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function _n(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function H0(n,i,a){var c=i.pendingProps;switch(Yc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(i),null;case 1:return Dn(i.type)&&La(),_n(i),null;case 3:return c=i.stateNode,Rs(),Vt(Ln),Vt(mn),ou(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Fa(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,pi!==null&&(ku(pi),pi=null))),Tu(n,i),_n(i),null;case 5:ru(i);var f=jr(Io.current);if(a=i.type,n!==null&&i.stateNode!=null)Up(n,i,a,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return _n(i),null}if(n=jr(Ai.current),Fa(i)){c=i.stateNode,a=i.type;var _=i.memoizedProps;switch(c[bi]=i,c[Ro]=_,n=(i.mode&1)!==0,a){case"dialog":Bt("cancel",c),Bt("close",c);break;case"iframe":case"object":case"embed":Bt("load",c);break;case"video":case"audio":for(f=0;f<bo.length;f++)Bt(bo[f],c);break;case"source":Bt("error",c);break;case"img":case"image":case"link":Bt("error",c),Bt("load",c);break;case"details":Bt("toggle",c);break;case"input":Gt(c,_),Bt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!_.multiple},Bt("invalid",c);break;case"textarea":oe(c,_),Bt("invalid",c)}gt(a,_),f=null;for(var b in _)if(_.hasOwnProperty(b)){var F=_[b];b==="children"?typeof F=="string"?c.textContent!==F&&(_.suppressHydrationWarning!==!0&&Ra(c.textContent,F,n),f=["children",F]):typeof F=="number"&&c.textContent!==""+F&&(_.suppressHydrationWarning!==!0&&Ra(c.textContent,F,n),f=["children",""+F]):o.hasOwnProperty(b)&&F!=null&&b==="onScroll"&&Bt("scroll",c)}switch(a){case"input":st(c),Ke(c,_,!0);break;case"textarea":st(c),xe(c);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(c.onclick=Pa)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{b=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=me(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=b.createElement(a,{is:c.is}):(n=b.createElement(a),a==="select"&&(b=n,c.multiple?b.multiple=!0:c.size&&(b.size=c.size))):n=b.createElementNS(n,a),n[bi]=i,n[Ro]=c,Ip(n,i,!1,!1),i.stateNode=n;e:{switch(b=at(a,c),a){case"dialog":Bt("cancel",n),Bt("close",n),f=c;break;case"iframe":case"object":case"embed":Bt("load",n),f=c;break;case"video":case"audio":for(f=0;f<bo.length;f++)Bt(bo[f],n);f=c;break;case"source":Bt("error",n),f=c;break;case"img":case"image":case"link":Bt("error",n),Bt("load",n),f=c;break;case"details":Bt("toggle",n),f=c;break;case"input":Gt(n,c),f=Y(n,c),Bt("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=te({},c,{value:void 0}),Bt("invalid",n);break;case"textarea":oe(n,c),f=R(n,c),Bt("invalid",n);break;default:f=c}gt(a,f),F=f;for(_ in F)if(F.hasOwnProperty(_)){var G=F[_];_==="style"?nt(n,G):_==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&Fe(n,G)):_==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&mt(n,G):typeof G=="number"&&mt(n,""+G):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?G!=null&&_==="onScroll"&&Bt("scroll",n):G!=null&&L(n,_,G,b))}switch(a){case"input":st(n),Ke(n,c,!1);break;case"textarea":st(n),xe(n);break;case"option":c.value!=null&&n.setAttribute("value",""+pe(c.value));break;case"select":n.multiple=!!c.multiple,_=c.value,_!=null?U(n,!!c.multiple,_,!1):c.defaultValue!=null&&U(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=Pa)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return _n(i),null;case 6:if(n&&i.stateNode!=null)kp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=jr(Io.current),jr(Ai.current),Fa(i)){if(c=i.stateNode,a=i.memoizedProps,c[bi]=i,(_=c.nodeValue!==a)&&(n=Hn,n!==null))switch(n.tag){case 3:Ra(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ra(c.nodeValue,a,(n.mode&1)!==0)}_&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[bi]=i,i.stateNode=c}return _n(i),null;case 13:if(Vt(Wt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(jt&&Gn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)zf(),Ts(),i.flags|=98560,_=!1;else if(_=Fa(i),c!==null&&c.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=i.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[bi]=i}else Ts(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;_n(i),_=!1}else pi!==null&&(ku(pi),pi=null),_=!0;if(!_)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Wt.current&1)!==0?tn===0&&(tn=3):zu())),i.updateQueue!==null&&(i.flags|=4),_n(i),null);case 4:return Rs(),Tu(n,i),n===null&&Ao(i.stateNode.containerInfo),_n(i),null;case 10:return Jc(i.type._context),_n(i),null;case 17:return Dn(i.type)&&La(),_n(i),null;case 19:if(Vt(Wt),_=i.memoizedState,_===null)return _n(i),null;if(c=(i.flags&128)!==0,b=_.rendering,b===null)if(c)zo(_,!1);else{if(tn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(b=Ga(n),b!==null){for(i.flags|=128,zo(_,!1),c=b.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)_=a,n=c,_.flags&=14680066,b=_.alternate,b===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=b.childLanes,_.lanes=b.lanes,_.child=b.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=b.memoizedProps,_.memoizedState=b.memoizedState,_.updateQueue=b.updateQueue,_.type=b.type,n=b.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ft(Wt,Wt.current&1|2),i.child}n=n.sibling}_.tail!==null&&Te()>Ds&&(i.flags|=128,c=!0,zo(_,!1),i.lanes=4194304)}else{if(!c)if(n=Ga(b),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),zo(_,!0),_.tail===null&&_.tailMode==="hidden"&&!b.alternate&&!jt)return _n(i),null}else 2*Te()-_.renderingStartTime>Ds&&a!==1073741824&&(i.flags|=128,c=!0,zo(_,!1),i.lanes=4194304);_.isBackwards?(b.sibling=i.child,i.child=b):(a=_.last,a!==null?a.sibling=b:i.child=b,_.last=b)}return _.tail!==null?(i=_.tail,_.rendering=i,_.tail=i.sibling,_.renderingStartTime=Te(),i.sibling=null,a=Wt.current,Ft(Wt,c?a&1|2:a&1),i):(_n(i),null);case 22:case 23:return Ou(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(jn&1073741824)!==0&&(_n(i),i.subtreeFlags&6&&(i.flags|=8192)):_n(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function G0(n,i){switch(Yc(i),i.tag){case 1:return Dn(i.type)&&La(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Rs(),Vt(Ln),Vt(mn),ou(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return ru(i),null;case 13:if(Vt(Wt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ts()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Vt(Wt),null;case 4:return Rs(),null;case 10:return Jc(i.type._context),null;case 22:case 23:return Ou(),null;case 24:return null;default:return null}}var Qa=!1,vn=!1,j0=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function Ns(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Yt(n,i,c)}else a.current=null}function bu(n,i,a){try{a()}catch(c){Yt(n,i,c)}}var Fp=!1;function W0(n,i){if(Oc=va,n=mf(),Pc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var f=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var b=0,F=-1,G=-1,ae=0,ye=0,Ee=n,ve=null;t:for(;;){for(var ke;Ee!==a||f!==0&&Ee.nodeType!==3||(F=b+f),Ee!==_||c!==0&&Ee.nodeType!==3||(G=b+c),Ee.nodeType===3&&(b+=Ee.nodeValue.length),(ke=Ee.firstChild)!==null;)ve=Ee,Ee=ke;for(;;){if(Ee===n)break t;if(ve===a&&++ae===f&&(F=b),ve===_&&++ye===c&&(G=b),(ke=Ee.nextSibling)!==null)break;Ee=ve,ve=Ee.parentNode}Ee=ke}a=F===-1||G===-1?null:{start:F,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(zc={focusedElem:n,selectionRange:a},va=!1,Oe=i;Oe!==null;)if(i=Oe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Oe=n;else for(;Oe!==null;){i=Oe;try{var Ve=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ve!==null){var je=Ve.memoizedProps,qt=Ve.memoizedState,J=i.stateNode,W=J.getSnapshotBeforeUpdate(i.elementType===i.type?je:mi(i.type,je),qt);J.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var ne=i.stateNode.containerInfo;ne.nodeType===1?ne.textContent="":ne.nodeType===9&&ne.documentElement&&ne.removeChild(ne.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(be){Yt(i,i.return,be)}if(n=i.sibling,n!==null){n.return=i.return,Oe=n;break}Oe=i.return}return Ve=Fp,Fp=!1,Ve}function Bo(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var _=f.destroy;f.destroy=void 0,_!==void 0&&bu(i,a,_)}f=f.next}while(f!==c)}}function Ja(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Au(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Op(n){var i=n.alternate;i!==null&&(n.alternate=null,Op(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[bi],delete i[Ro],delete i[Gc],delete i[A0],delete i[C0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function zp(n){return n.tag===5||n.tag===3||n.tag===4}function Bp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||zp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Cu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Pa));else if(c!==4&&(n=n.child,n!==null))for(Cu(n,i,a),n=n.sibling;n!==null;)Cu(n,i,a),n=n.sibling}function Ru(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Ru(n,i,a),n=n.sibling;n!==null;)Ru(n,i,a),n=n.sibling}var dn=null,gi=!1;function gr(n,i,a){for(a=a.child;a!==null;)Vp(n,i,a),a=a.sibling}function Vp(n,i,a){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Nt,a)}catch{}switch(a.tag){case 5:vn||Ns(a,i);case 6:var c=dn,f=gi;dn=null,gr(n,i,a),dn=c,gi=f,dn!==null&&(gi?(n=dn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):dn.removeChild(a.stateNode));break;case 18:dn!==null&&(gi?(n=dn,a=a.stateNode,n.nodeType===8?Hc(n.parentNode,a):n.nodeType===1&&Hc(n,a),vo(n)):Hc(dn,a.stateNode));break;case 4:c=dn,f=gi,dn=a.stateNode.containerInfo,gi=!0,gr(n,i,a),dn=c,gi=f;break;case 0:case 11:case 14:case 15:if(!vn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var _=f,b=_.destroy;_=_.tag,b!==void 0&&((_&2)!==0||(_&4)!==0)&&bu(a,i,b),f=f.next}while(f!==c)}gr(n,i,a);break;case 1:if(!vn&&(Ns(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(F){Yt(a,i,F)}gr(n,i,a);break;case 21:gr(n,i,a);break;case 22:a.mode&1?(vn=(c=vn)||a.memoizedState!==null,gr(n,i,a),vn=c):gr(n,i,a);break;default:gr(n,i,a)}}function Hp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new j0),i.forEach(function(c){var f=ev.bind(null,n,c);a.has(c)||(a.add(c),c.then(f,f))})}}function _i(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var f=a[c];try{var _=n,b=i,F=b;e:for(;F!==null;){switch(F.tag){case 5:dn=F.stateNode,gi=!1;break e;case 3:dn=F.stateNode.containerInfo,gi=!0;break e;case 4:dn=F.stateNode.containerInfo,gi=!0;break e}F=F.return}if(dn===null)throw Error(t(160));Vp(_,b,f),dn=null,gi=!1;var G=f.alternate;G!==null&&(G.return=null),f.return=null}catch(ae){Yt(f,i,ae)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Gp(i,n),i=i.sibling}function Gp(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(_i(i,n),Ri(n),c&4){try{Bo(3,n,n.return),Ja(3,n)}catch(je){Yt(n,n.return,je)}try{Bo(5,n,n.return)}catch(je){Yt(n,n.return,je)}}break;case 1:_i(i,n),Ri(n),c&512&&a!==null&&Ns(a,a.return);break;case 5:if(_i(i,n),Ri(n),c&512&&a!==null&&Ns(a,a.return),n.flags&32){var f=n.stateNode;try{mt(f,"")}catch(je){Yt(n,n.return,je)}}if(c&4&&(f=n.stateNode,f!=null)){var _=n.memoizedProps,b=a!==null?a.memoizedProps:_,F=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{F==="input"&&_.type==="radio"&&_.name!=null&&ct(f,_),at(F,b);var ae=at(F,_);for(b=0;b<G.length;b+=2){var ye=G[b],Ee=G[b+1];ye==="style"?nt(f,Ee):ye==="dangerouslySetInnerHTML"?Fe(f,Ee):ye==="children"?mt(f,Ee):L(f,ye,Ee,ae)}switch(F){case"input":ht(f,_);break;case"textarea":_e(f,_);break;case"select":var ve=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!_.multiple;var ke=_.value;ke!=null?U(f,!!_.multiple,ke,!1):ve!==!!_.multiple&&(_.defaultValue!=null?U(f,!!_.multiple,_.defaultValue,!0):U(f,!!_.multiple,_.multiple?[]:"",!1))}f[Ro]=_}catch(je){Yt(n,n.return,je)}}break;case 6:if(_i(i,n),Ri(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,_=n.memoizedProps;try{f.nodeValue=_}catch(je){Yt(n,n.return,je)}}break;case 3:if(_i(i,n),Ri(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{vo(i.containerInfo)}catch(je){Yt(n,n.return,je)}break;case 4:_i(i,n),Ri(n);break;case 13:_i(i,n),Ri(n),f=n.child,f.flags&8192&&(_=f.memoizedState!==null,f.stateNode.isHidden=_,!_||f.alternate!==null&&f.alternate.memoizedState!==null||(Lu=Te())),c&4&&Hp(n);break;case 22:if(ye=a!==null&&a.memoizedState!==null,n.mode&1?(vn=(ae=vn)||ye,_i(i,n),vn=ae):_i(i,n),Ri(n),c&8192){if(ae=n.memoizedState!==null,(n.stateNode.isHidden=ae)&&!ye&&(n.mode&1)!==0)for(Oe=n,ye=n.child;ye!==null;){for(Ee=Oe=ye;Oe!==null;){switch(ve=Oe,ke=ve.child,ve.tag){case 0:case 11:case 14:case 15:Bo(4,ve,ve.return);break;case 1:Ns(ve,ve.return);var Ve=ve.stateNode;if(typeof Ve.componentWillUnmount=="function"){c=ve,a=ve.return;try{i=c,Ve.props=i.memoizedProps,Ve.state=i.memoizedState,Ve.componentWillUnmount()}catch(je){Yt(c,a,je)}}break;case 5:Ns(ve,ve.return);break;case 22:if(ve.memoizedState!==null){Xp(Ee);continue}}ke!==null?(ke.return=ve,Oe=ke):Xp(Ee)}ye=ye.sibling}e:for(ye=null,Ee=n;;){if(Ee.tag===5){if(ye===null){ye=Ee;try{f=Ee.stateNode,ae?(_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(F=Ee.stateNode,G=Ee.memoizedProps.style,b=G!=null&&G.hasOwnProperty("display")?G.display:null,F.style.display=et("display",b))}catch(je){Yt(n,n.return,je)}}}else if(Ee.tag===6){if(ye===null)try{Ee.stateNode.nodeValue=ae?"":Ee.memoizedProps}catch(je){Yt(n,n.return,je)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;ye===Ee&&(ye=null),Ee=Ee.return}ye===Ee&&(ye=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:_i(i,n),Ri(n),c&4&&Hp(n);break;case 21:break;default:_i(i,n),Ri(n)}}function Ri(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(zp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(mt(f,""),c.flags&=-33);var _=Bp(n);Ru(n,_,f);break;case 3:case 4:var b=c.stateNode.containerInfo,F=Bp(n);Cu(n,F,b);break;default:throw Error(t(161))}}catch(G){Yt(n,n.return,G)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function X0(n,i,a){Oe=n,jp(n)}function jp(n,i,a){for(var c=(n.mode&1)!==0;Oe!==null;){var f=Oe,_=f.child;if(f.tag===22&&c){var b=f.memoizedState!==null||Qa;if(!b){var F=f.alternate,G=F!==null&&F.memoizedState!==null||vn;F=Qa;var ae=vn;if(Qa=b,(vn=G)&&!ae)for(Oe=f;Oe!==null;)b=Oe,G=b.child,b.tag===22&&b.memoizedState!==null?Yp(f):G!==null?(G.return=b,Oe=G):Yp(f);for(;_!==null;)Oe=_,jp(_),_=_.sibling;Oe=f,Qa=F,vn=ae}Wp(n)}else(f.subtreeFlags&8772)!==0&&_!==null?(_.return=f,Oe=_):Wp(n)}}function Wp(n){for(;Oe!==null;){var i=Oe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:vn||Ja(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!vn)if(a===null)c.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:mi(i.type,a.memoizedProps);c.componentDidUpdate(f,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var _=i.updateQueue;_!==null&&Xf(i,_,c);break;case 3:var b=i.updateQueue;if(b!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Xf(i,b,a)}break;case 5:var F=i.stateNode;if(a===null&&i.flags&4){a=F;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ae=i.alternate;if(ae!==null){var ye=ae.memoizedState;if(ye!==null){var Ee=ye.dehydrated;Ee!==null&&vo(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}vn||i.flags&512&&Au(i)}catch(ve){Yt(i,i.return,ve)}}if(i===n){Oe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function Xp(n){for(;Oe!==null;){var i=Oe;if(i===n){Oe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function Yp(n){for(;Oe!==null;){var i=Oe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Ja(4,i)}catch(G){Yt(i,a,G)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(G){Yt(i,f,G)}}var _=i.return;try{Au(i)}catch(G){Yt(i,_,G)}break;case 5:var b=i.return;try{Au(i)}catch(G){Yt(i,b,G)}}}catch(G){Yt(i,i.return,G)}if(i===n){Oe=null;break}var F=i.sibling;if(F!==null){F.return=i.return,Oe=F;break}Oe=i.return}}var Y0=Math.ceil,el=C.ReactCurrentDispatcher,Pu=C.ReactCurrentOwner,ni=C.ReactCurrentBatchConfig,Tt=0,an=null,Kt=null,hn=0,jn=0,Ls=dr(0),tn=0,Vo=null,Xr=0,tl=0,Nu=0,Ho=null,Un=null,Lu=0,Ds=1/0,Hi=null,nl=!1,Du=null,_r=null,il=!1,vr=null,rl=0,Go=0,Iu=null,sl=-1,ol=0;function Tn(){return(Tt&6)!==0?Te():sl!==-1?sl:sl=Te()}function xr(n){return(n.mode&1)===0?1:(Tt&2)!==0&&hn!==0?hn&-hn:P0.transition!==null?(ol===0&&(ol=En()),ol):(n=Dt,n!==0||(n=window.event,n=n===void 0?16:$h(n.type)),n)}function vi(n,i,a,c){if(50<Go)throw Go=0,Iu=null,Error(t(185));Nn(n,a,c),((Tt&2)===0||n!==an)&&(n===an&&((Tt&2)===0&&(tl|=a),tn===4&&yr(n,hn)),kn(n,c),a===1&&Tt===0&&(i.mode&1)===0&&(Ds=Te()+500,Ia&&fr()))}function kn(n,i){var a=n.callbackNode;Kn(n,i);var c=Ti(n,n===an?hn:0);if(c===0)a!==null&&ce(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&ce(a),i===1)n.tag===0?R0(qp.bind(null,n)):If(qp.bind(null,n)),T0(function(){(Tt&6)===0&&fr()}),a=null;else{switch(Bh(c)){case 1:a=Ge;break;case 4:a=it;break;case 16:a=ot;break;case 536870912:a=Mt;break;default:a=ot}a=im(a,$p.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function $p(n,i){if(sl=-1,ol=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Is()&&n.callbackNode!==a)return null;var c=Ti(n,n===an?hn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=al(n,c);else{i=c;var f=Tt;Tt|=2;var _=Zp();(an!==n||hn!==i)&&(Hi=null,Ds=Te()+500,$r(n,i));do try{K0();break}catch(F){Kp(n,F)}while(!0);Qc(),el.current=_,Tt=f,Kt!==null?i=0:(an=null,hn=0,i=tn)}if(i!==0){if(i===2&&(f=Ii(n),f!==0&&(c=f,i=Uu(n,f))),i===1)throw a=Vo,$r(n,0),yr(n,c),kn(n,Te()),a;if(i===6)yr(n,c);else{if(f=n.current.alternate,(c&30)===0&&!$0(f)&&(i=al(n,c),i===2&&(_=Ii(n),_!==0&&(c=_,i=Uu(n,_))),i===1))throw a=Vo,$r(n,0),yr(n,c),kn(n,Te()),a;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:qr(n,Un,Hi);break;case 3:if(yr(n,c),(c&130023424)===c&&(i=Lu+500-Te(),10<i)){if(Ti(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){Tn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Vc(qr.bind(null,n,Un,Hi),i);break}qr(n,Un,Hi);break;case 4:if(yr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var b=31-ut(c);_=1<<b,b=i[b],b>f&&(f=b),c&=~_}if(c=f,c=Te()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Y0(c/1960))-c,10<c){n.timeoutHandle=Vc(qr.bind(null,n,Un,Hi),c);break}qr(n,Un,Hi);break;case 5:qr(n,Un,Hi);break;default:throw Error(t(329))}}}return kn(n,Te()),n.callbackNode===a?$p.bind(null,n):null}function Uu(n,i){var a=Ho;return n.current.memoizedState.isDehydrated&&($r(n,i).flags|=256),n=al(n,i),n!==2&&(i=Un,Un=a,i!==null&&ku(i)),n}function ku(n){Un===null?Un=n:Un.push.apply(Un,n)}function $0(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var f=a[c],_=f.getSnapshot;f=f.value;try{if(!fi(_(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function yr(n,i){for(i&=~Nu,i&=~tl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ut(i),c=1<<a;n[a]=-1,i&=~c}}function qp(n){if((Tt&6)!==0)throw Error(t(327));Is();var i=Ti(n,0);if((i&1)===0)return kn(n,Te()),null;var a=al(n,i);if(n.tag!==0&&a===2){var c=Ii(n);c!==0&&(i=c,a=Uu(n,c))}if(a===1)throw a=Vo,$r(n,0),yr(n,i),kn(n,Te()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,qr(n,Un,Hi),kn(n,Te()),null}function Fu(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(Ds=Te()+500,Ia&&fr())}}function Yr(n){vr!==null&&vr.tag===0&&(Tt&6)===0&&Is();var i=Tt;Tt|=1;var a=ni.transition,c=Dt;try{if(ni.transition=null,Dt=1,n)return n()}finally{Dt=c,ni.transition=a,Tt=i,(Tt&6)===0&&fr()}}function Ou(){jn=Ls.current,Vt(Ls)}function $r(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,w0(a)),Kt!==null)for(a=Kt.return;a!==null;){var c=a;switch(Yc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&La();break;case 3:Rs(),Vt(Ln),Vt(mn),ou();break;case 5:ru(c);break;case 4:Rs();break;case 13:Vt(Wt);break;case 19:Vt(Wt);break;case 10:Jc(c.type._context);break;case 22:case 23:Ou()}a=a.return}if(an=n,Kt=n=Sr(n.current,null),hn=jn=i,tn=0,Vo=null,Nu=tl=Xr=0,Un=Ho=null,Gr!==null){for(i=0;i<Gr.length;i++)if(a=Gr[i],c=a.interleaved,c!==null){a.interleaved=null;var f=c.next,_=a.pending;if(_!==null){var b=_.next;_.next=f,c.next=b}a.pending=c}Gr=null}return n}function Kp(n,i){do{var a=Kt;try{if(Qc(),ja.current=$a,Wa){for(var c=Xt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Wa=!1}if(Wr=0,on=en=Xt=null,Uo=!1,ko=0,Pu.current=null,a===null||a.return===null){tn=1,Vo=i,Kt=null;break}e:{var _=n,b=a.return,F=a,G=i;if(i=hn,F.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var ae=G,ye=F,Ee=ye.tag;if((ye.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var ve=ye.alternate;ve?(ye.updateQueue=ve.updateQueue,ye.memoizedState=ve.memoizedState,ye.lanes=ve.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var ke=Sp(b);if(ke!==null){ke.flags&=-257,Mp(ke,b,F,_,i),ke.mode&1&&yp(_,ae,i),i=ke,G=ae;var Ve=i.updateQueue;if(Ve===null){var je=new Set;je.add(G),i.updateQueue=je}else Ve.add(G);break e}else{if((i&1)===0){yp(_,ae,i),zu();break e}G=Error(t(426))}}else if(jt&&F.mode&1){var qt=Sp(b);if(qt!==null){(qt.flags&65536)===0&&(qt.flags|=256),Mp(qt,b,F,_,i),Kc(Ps(G,F));break e}}_=G=Ps(G,F),tn!==4&&(tn=2),Ho===null?Ho=[_]:Ho.push(_),_=b;do{switch(_.tag){case 3:_.flags|=65536,i&=-i,_.lanes|=i;var J=vp(_,G,i);Wf(_,J);break e;case 1:F=G;var W=_.type,ne=_.stateNode;if((_.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||ne!==null&&typeof ne.componentDidCatch=="function"&&(_r===null||!_r.has(ne)))){_.flags|=65536,i&=-i,_.lanes|=i;var be=xp(_,F,i);Wf(_,be);break e}}_=_.return}while(_!==null)}Jp(a)}catch($e){i=$e,Kt===a&&a!==null&&(Kt=a=a.return);continue}break}while(!0)}function Zp(){var n=el.current;return el.current=$a,n===null?$a:n}function zu(){(tn===0||tn===3||tn===2)&&(tn=4),an===null||(Xr&268435455)===0&&(tl&268435455)===0||yr(an,hn)}function al(n,i){var a=Tt;Tt|=2;var c=Zp();(an!==n||hn!==i)&&(Hi=null,$r(n,i));do try{q0();break}catch(f){Kp(n,f)}while(!0);if(Qc(),Tt=a,el.current=c,Kt!==null)throw Error(t(261));return an=null,hn=0,tn}function q0(){for(;Kt!==null;)Qp(Kt)}function K0(){for(;Kt!==null&&!K();)Qp(Kt)}function Qp(n){var i=nm(n.alternate,n,jn);n.memoizedProps=n.pendingProps,i===null?Jp(n):Kt=i,Pu.current=null}function Jp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=H0(a,i,jn),a!==null){Kt=a;return}}else{if(a=G0(a,i),a!==null){a.flags&=32767,Kt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{tn=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=n}while(i!==null);tn===0&&(tn=5)}function qr(n,i,a){var c=Dt,f=ni.transition;try{ni.transition=null,Dt=1,Z0(n,i,a,c)}finally{ni.transition=f,Dt=c}return null}function Z0(n,i,a,c){do Is();while(vr!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=a.lanes|a.childLanes;if(ma(n,_),n===an&&(Kt=an=null,hn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||il||(il=!0,im(ot,function(){return Is(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=ni.transition,ni.transition=null;var b=Dt;Dt=1;var F=Tt;Tt|=4,Pu.current=null,W0(n,a),Gp(a,n),_0(zc),va=!!Oc,zc=Oc=null,n.current=a,X0(a),Ae(),Tt=F,Dt=b,ni.transition=_}else n.current=a;if(il&&(il=!1,vr=n,rl=f),_=n.pendingLanes,_===0&&(_r=null),fn(a.stateNode),kn(n,Te()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],c(f.value,{componentStack:f.stack,digest:f.digest});if(nl)throw nl=!1,n=Du,Du=null,n;return(rl&1)!==0&&n.tag!==0&&Is(),_=n.pendingLanes,(_&1)!==0?n===Iu?Go++:(Go=0,Iu=n):Go=0,fr(),null}function Is(){if(vr!==null){var n=Bh(rl),i=ni.transition,a=Dt;try{if(ni.transition=null,Dt=16>n?16:n,vr===null)var c=!1;else{if(n=vr,vr=null,rl=0,(Tt&6)!==0)throw Error(t(331));var f=Tt;for(Tt|=4,Oe=n.current;Oe!==null;){var _=Oe,b=_.child;if((Oe.flags&16)!==0){var F=_.deletions;if(F!==null){for(var G=0;G<F.length;G++){var ae=F[G];for(Oe=ae;Oe!==null;){var ye=Oe;switch(ye.tag){case 0:case 11:case 15:Bo(8,ye,_)}var Ee=ye.child;if(Ee!==null)Ee.return=ye,Oe=Ee;else for(;Oe!==null;){ye=Oe;var ve=ye.sibling,ke=ye.return;if(Op(ye),ye===ae){Oe=null;break}if(ve!==null){ve.return=ke,Oe=ve;break}Oe=ke}}}var Ve=_.alternate;if(Ve!==null){var je=Ve.child;if(je!==null){Ve.child=null;do{var qt=je.sibling;je.sibling=null,je=qt}while(je!==null)}}Oe=_}}if((_.subtreeFlags&2064)!==0&&b!==null)b.return=_,Oe=b;else e:for(;Oe!==null;){if(_=Oe,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:Bo(9,_,_.return)}var J=_.sibling;if(J!==null){J.return=_.return,Oe=J;break e}Oe=_.return}}var W=n.current;for(Oe=W;Oe!==null;){b=Oe;var ne=b.child;if((b.subtreeFlags&2064)!==0&&ne!==null)ne.return=b,Oe=ne;else e:for(b=W;Oe!==null;){if(F=Oe,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:Ja(9,F)}}catch($e){Yt(F,F.return,$e)}if(F===b){Oe=null;break e}var be=F.sibling;if(be!==null){be.return=F.return,Oe=be;break e}Oe=F.return}}if(Tt=f,fr(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Nt,n)}catch{}c=!0}return c}finally{Dt=a,ni.transition=i}}return!1}function em(n,i,a){i=Ps(a,i),i=vp(n,i,1),n=mr(n,i,1),i=Tn(),n!==null&&(Nn(n,1,i),kn(n,i))}function Yt(n,i,a){if(n.tag===3)em(n,n,a);else for(;i!==null;){if(i.tag===3){em(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(_r===null||!_r.has(c))){n=Ps(a,n),n=xp(i,n,1),i=mr(i,n,1),n=Tn(),i!==null&&(Nn(i,1,n),kn(i,n));break}}i=i.return}}function Q0(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Tn(),n.pingedLanes|=n.suspendedLanes&a,an===n&&(hn&a)===a&&(tn===4||tn===3&&(hn&130023424)===hn&&500>Te()-Lu?$r(n,0):Nu|=a),kn(n,i)}function tm(n,i){i===0&&((n.mode&1)===0?i=1:(i=hi,hi<<=1,(hi&130023424)===0&&(hi=4194304)));var a=Tn();n=zi(n,i),n!==null&&(Nn(n,i,a),kn(n,a))}function J0(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),tm(n,a)}function ev(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),tm(n,a)}var nm;nm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Ln.current)In=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return In=!1,V0(n,i,a);In=(n.flags&131072)!==0}else In=!1,jt&&(i.flags&1048576)!==0&&Uf(i,ka,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Za(n,i),n=i.pendingProps;var f=Ms(i,mn.current);Cs(i,a),f=cu(null,i,c,n,f,a);var _=uu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Dn(c)?(_=!0,Da(i)):_=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,nu(i),f.updater=qa,i.stateNode=f,f._reactInternals=i,gu(i,c,n,a),i=yu(null,i,c,!0,_,a)):(i.tag=0,jt&&_&&Xc(i),wn(null,i,f,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Za(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=nv(c),n=mi(c,n),f){case 0:i=xu(null,i,c,n,a);break e;case 1:i=Cp(null,i,c,n,a);break e;case 11:i=Ep(null,i,c,n,a);break e;case 14:i=wp(null,i,c,mi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:mi(c,f),xu(n,i,c,f,a);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:mi(c,f),Cp(n,i,c,f,a);case 3:e:{if(Rp(i),n===null)throw Error(t(387));c=i.pendingProps,_=i.memoizedState,f=_.element,jf(n,i),Ha(i,c,null,a);var b=i.memoizedState;if(c=b.element,_.isDehydrated)if(_={element:c,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=_,i.memoizedState=_,i.flags&256){f=Ps(Error(t(423)),i),i=Pp(n,i,c,a,f);break e}else if(c!==f){f=Ps(Error(t(424)),i),i=Pp(n,i,c,a,f);break e}else for(Gn=ur(i.stateNode.containerInfo.firstChild),Hn=i,jt=!0,pi=null,a=Hf(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ts(),c===f){i=Vi(n,i,a);break e}wn(n,i,c,a)}i=i.child}return i;case 5:return Yf(i),n===null&&qc(i),c=i.type,f=i.pendingProps,_=n!==null?n.memoizedProps:null,b=f.children,Bc(c,f)?b=null:_!==null&&Bc(c,_)&&(i.flags|=32),Ap(n,i),wn(n,i,b,a),i.child;case 6:return n===null&&qc(i),null;case 13:return Np(n,i,a);case 4:return iu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=bs(i,null,c,a):wn(n,i,c,a),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:mi(c,f),Ep(n,i,c,f,a);case 7:return wn(n,i,i.pendingProps,a),i.child;case 8:return wn(n,i,i.pendingProps.children,a),i.child;case 12:return wn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,_=i.memoizedProps,b=f.value,Ft(za,c._currentValue),c._currentValue=b,_!==null)if(fi(_.value,b)){if(_.children===f.children&&!Ln.current){i=Vi(n,i,a);break e}}else for(_=i.child,_!==null&&(_.return=i);_!==null;){var F=_.dependencies;if(F!==null){b=_.child;for(var G=F.firstContext;G!==null;){if(G.context===c){if(_.tag===1){G=Bi(-1,a&-a),G.tag=2;var ae=_.updateQueue;if(ae!==null){ae=ae.shared;var ye=ae.pending;ye===null?G.next=G:(G.next=ye.next,ye.next=G),ae.pending=G}}_.lanes|=a,G=_.alternate,G!==null&&(G.lanes|=a),eu(_.return,a,i),F.lanes|=a;break}G=G.next}}else if(_.tag===10)b=_.type===i.type?null:_.child;else if(_.tag===18){if(b=_.return,b===null)throw Error(t(341));b.lanes|=a,F=b.alternate,F!==null&&(F.lanes|=a),eu(b,a,i),b=_.sibling}else b=_.child;if(b!==null)b.return=_;else for(b=_;b!==null;){if(b===i){b=null;break}if(_=b.sibling,_!==null){_.return=b.return,b=_;break}b=b.return}_=b}wn(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,Cs(i,a),f=ei(f),c=c(f),i.flags|=1,wn(n,i,c,a),i.child;case 14:return c=i.type,f=mi(c,i.pendingProps),f=mi(c.type,f),wp(n,i,c,f,a);case 15:return Tp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:mi(c,f),Za(n,i),i.tag=1,Dn(c)?(n=!0,Da(i)):n=!1,Cs(i,a),gp(i,c,f),gu(i,c,f,a),yu(null,i,c,!0,n,a);case 19:return Dp(n,i,a);case 22:return bp(n,i,a)}throw Error(t(156,i.tag))};function im(n,i){return le(n,i)}function tv(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(n,i,a,c){return new tv(n,i,a,c)}function Bu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function nv(n){if(typeof n=="function")return Bu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===D)return 11;if(n===q)return 14}return 2}function Sr(n,i){var a=n.alternate;return a===null?(a=ii(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function ll(n,i,a,c,f,_){var b=2;if(c=n,typeof n=="function")Bu(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case k:return Kr(a.children,f,_,i);case O:b=8,f|=8;break;case E:return n=ii(12,a,i,f|2),n.elementType=E,n.lanes=_,n;case j:return n=ii(13,a,i,f),n.elementType=j,n.lanes=_,n;case Q:return n=ii(19,a,i,f),n.elementType=Q,n.lanes=_,n;case he:return cl(a,f,_,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:b=10;break e;case z:b=9;break e;case D:b=11;break e;case q:b=14;break e;case ee:b=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ii(b,a,i,f),i.elementType=n,i.type=c,i.lanes=_,i}function Kr(n,i,a,c){return n=ii(7,n,c,i),n.lanes=a,n}function cl(n,i,a,c){return n=ii(22,n,c,i),n.elementType=he,n.lanes=a,n.stateNode={isHidden:!1},n}function Vu(n,i,a){return n=ii(6,n,null,i),n.lanes=a,n}function Hu(n,i,a){return i=ii(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function iv(n,i,a,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zn(0),this.expirationTimes=Zn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zn(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Gu(n,i,a,c,f,_,b,F,G){return n=new iv(n,i,a,F,G),i===1?(i=1,_===!0&&(i|=8)):i=0,_=ii(3,null,null,i),n.current=_,_.stateNode=n,_.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},nu(_),n}function rv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function rm(n){if(!n)return hr;n=n._reactInternals;e:{if(wi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Dn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Dn(a))return Lf(n,a,i)}return i}function sm(n,i,a,c,f,_,b,F,G){return n=Gu(a,c,!0,n,f,_,b,F,G),n.context=rm(null),a=n.current,c=Tn(),f=xr(a),_=Bi(c,f),_.callback=i??null,mr(a,_,f),n.current.lanes=f,Nn(n,f,c),kn(n,c),n}function ul(n,i,a,c){var f=i.current,_=Tn(),b=xr(f);return a=rm(a),i.context===null?i.context=a:i.pendingContext=a,i=Bi(_,b),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=mr(f,i,b),n!==null&&(vi(n,f,b,_),Va(n,f,b)),b}function dl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function om(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function ju(n,i){om(n,i),(n=n.alternate)&&om(n,i)}function sv(){return null}var am=typeof reportError=="function"?reportError:function(n){console.error(n)};function Wu(n){this._internalRoot=n}hl.prototype.render=Wu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));ul(n,i,null,null)},hl.prototype.unmount=Wu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Yr(function(){ul(null,n,null,null)}),i[Ui]=null}};function hl(n){this._internalRoot=n}hl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Gh();n={blockedOn:null,target:n,priority:i};for(var a=0;a<ar.length&&i!==0&&i<ar[a].priority;a++);ar.splice(a,0,n),a===0&&Xh(n)}};function Xu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function fl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function lm(){}function ov(n,i,a,c,f){if(f){if(typeof c=="function"){var _=c;c=function(){var ae=dl(b);_.call(ae)}}var b=sm(i,c,n,0,null,!1,!1,"",lm);return n._reactRootContainer=b,n[Ui]=b.current,Ao(n.nodeType===8?n.parentNode:n),Yr(),b}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var F=c;c=function(){var ae=dl(G);F.call(ae)}}var G=Gu(n,0,!1,null,null,!1,!1,"",lm);return n._reactRootContainer=G,n[Ui]=G.current,Ao(n.nodeType===8?n.parentNode:n),Yr(function(){ul(i,G,a,c)}),G}function pl(n,i,a,c,f){var _=a._reactRootContainer;if(_){var b=_;if(typeof f=="function"){var F=f;f=function(){var G=dl(b);F.call(G)}}ul(i,b,n,f)}else b=ov(a,i,n,f,c);return dl(b)}Vh=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=Jt(i.pendingLanes);a!==0&&(gc(i,a|1),kn(i,Te()),(Tt&6)===0&&(Ds=Te()+500,fr()))}break;case 13:Yr(function(){var c=zi(n,1);if(c!==null){var f=Tn();vi(c,n,1,f)}}),ju(n,1)}},_c=function(n){if(n.tag===13){var i=zi(n,134217728);if(i!==null){var a=Tn();vi(i,n,134217728,a)}ju(n,134217728)}},Hh=function(n){if(n.tag===13){var i=xr(n),a=zi(n,i);if(a!==null){var c=Tn();vi(a,n,i,c)}ju(n,i)}},Gh=function(){return Dt},jh=function(n,i){var a=Dt;try{return Dt=n,i()}finally{Dt=a}},Ne=function(n,i,a){switch(i){case"input":if(ht(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var f=Na(c);if(!f)throw Error(t(90));tt(c),ht(c,f)}}}break;case"textarea":_e(n,a);break;case"select":i=a.value,i!=null&&U(n,!!a.multiple,i,!1)}},zt=Fu,Qt=Yr;var av={usingClientEntryPoint:!1,Events:[Po,ys,Na,De,lt,Fu]},jo={findFiberByHostInstance:zr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},lv={bundleType:jo.bundleType,version:jo.version,rendererPackageName:jo.rendererPackageName,rendererConfig:jo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=P(n),n===null?null:n.stateNode},findFiberByHostInstance:jo.findFiberByHostInstance||sv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ml=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ml.isDisabled&&ml.supportsFiber)try{Nt=ml.inject(lv),St=ml}catch{}}return Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=av,Fn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Xu(i))throw Error(t(200));return rv(n,i,null,a)},Fn.createRoot=function(n,i){if(!Xu(n))throw Error(t(299));var a=!1,c="",f=am;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Gu(n,1,!1,null,null,a,!1,c,f),n[Ui]=i.current,Ao(n.nodeType===8?n.parentNode:n),new Wu(i)},Fn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=P(i),n=n===null?null:n.stateNode,n},Fn.flushSync=function(n){return Yr(n)},Fn.hydrate=function(n,i,a){if(!fl(i))throw Error(t(200));return pl(null,n,i,!0,a)},Fn.hydrateRoot=function(n,i,a){if(!Xu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,f=!1,_="",b=am;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(b=a.onRecoverableError)),i=sm(i,null,n,1,a??null,f,!1,_,b),n[Ui]=i.current,Ao(n),c)for(n=0;n<c.length;n++)a=c[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new hl(i)},Fn.render=function(n,i,a){if(!fl(i))throw Error(t(200));return pl(null,n,i,!1,a)},Fn.unmountComponentAtNode=function(n){if(!fl(n))throw Error(t(40));return n._reactRootContainer?(Yr(function(){pl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ui]=null})}),!0):!1},Fn.unstable_batchedUpdates=Fu,Fn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!fl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return pl(n,i,a,!1,c)},Fn.version="18.3.1-next-f1338f8080-20240426",Fn}var gm;function gv(){if(gm)return qu.exports;gm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),qu.exports=mv(),qu.exports}var _m;function _v(){if(_m)return gl;_m=1;var s=gv();return gl.createRoot=s.createRoot,gl.hydrateRoot=s.hydrateRoot,gl}var vv=_v();const xv=Fg(vv);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Og=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Sv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=Ue.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...d},h)=>Ue.createElement("svg",{ref:h,...Sv,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:Og("lucide",o),...d},[...u.map(([p,m])=>Ue.createElement(p,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yt=(s,e)=>{const t=Ue.forwardRef(({className:r,...o},l)=>Ue.createElement(Mv,{ref:l,iconNode:e,className:Og(`lucide-${yv(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=yt("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=yt("BookmarkPlus",[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}],["line",{x1:"12",x2:"12",y1:"7",y2:"13",key:"1cppfj"}],["line",{x1:"15",x2:"9",y1:"10",y2:"10",key:"1gty7f"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg=yt("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=yt("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=yt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=yt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=yt("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hg=yt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gg=yt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=yt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=yt("Cuboid",[["path",{d:"m21.12 6.4-6.05-4.06a2 2 0 0 0-2.17-.05L2.95 8.41a2 2 0 0 0-.95 1.7v5.82a2 2 0 0 0 .88 1.66l6.05 4.07a2 2 0 0 0 2.17.05l9.95-6.12a2 2 0 0 0 .95-1.7V8.06a2 2 0 0 0-.88-1.66Z",key:"1u2ovd"}],["path",{d:"M10 22v-8L2.25 9.15",key:"11pn4q"}],["path",{d:"m10 14 11.77-6.87",key:"1kt1wh"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bl=yt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=yt("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wg=yt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg=yt("FileCode2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rv=yt("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pv=yt("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=yt("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yg=yt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rs=yt("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=yt("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=yt("PenTool",[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dv=yt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vm=yt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $g=yt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iv=yt("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uv=yt("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kv=yt("Scissors",[["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M8.12 8.12 12 12",key:"1alkpv"}],["path",{d:"M20 4 8.12 15.88",key:"xgtan2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M14.8 14.8 20 20",key:"ptml3r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fv=yt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=yt("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zv=yt("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bv=yt("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oc=yt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vv=yt("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ql=yt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hv=yt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sa=yt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);class Gv{constructor(){this.worker=null,this.seq=1,this.pending=new Map,this.readyPromise=null}ensureWorker(){return this.worker||(this.worker=new Worker(new URL(""+new URL("cadWorker-BphHOCvm.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=e=>{const{id:t,ok:r,data:o,error:l}=e.data,u=this.pending.get(t);u&&(this.pending.delete(t),r?u.resolve(o):u.reject(l))},this.worker.onerror=e=>{for(const t of this.pending.values())t.reject({ErrCau:e.message||"CAD Web Worker crashed",ErrLoc:"OpenCASCADE WASM Worker",CorrAct:"Reload the page or reduce geometric complexity."});this.pending.clear()}),this.worker}call(e,t={}){const r=this.ensureWorker(),o=this.seq++;return new Promise((l,u)=>{this.pending.set(o,{resolve:l,reject:u}),r.postMessage({id:o,type:e,payload:t})})}init(){return this.readyPromise||(this.readyPromise=this.call("INIT")),this.readyPromise}build(e){return this.call("BUILD",e)}async exportSTEP(e){const{buffer:t,mime:r}=await this.call("EXPORT_STEP",{docName:e});return new Blob([t],{type:r})}async exportSTL(e,t=.04){const{buffer:r,mime:o}=await this.call("EXPORT_STL",{docName:e,tolerance:t});return new Blob([r],{type:o})}async exportBlueprintSVG(e){const{svg:t}=await this.call("EXPORT_SVG",{docName:e});return t}}const Ks=new Gv,Mh="paramcad_user_cases_v1",Kl=[{id:"flange_8hole",name:"工业 8 孔法兰盘 (Bolt Flange)",category:"标准连接件",tags:["法兰","flange","螺栓孔","圆周阵列","管道","倒角","revolve"],description:"对应 CADDesigner Fig.1 经典案例：带中心凸台、通孔与均匀分布螺栓孔的工业法兰盘，可直接导出 STEP 至 SolidWorks 装配。",mode:"timeline",params:[{key:"d_out",label:"法兰外径",value:120,min:60,max:240,step:2,unit:"mm"},{key:"d_in",label:"中心通孔径",value:46,min:16,max:110,step:2,unit:"mm"},{key:"flange_t",label:"法兰盘厚度",value:16,min:6,max:40,step:1,unit:"mm"},{key:"hub_d",label:"中心凸台外径",value:68,min:30,max:140,step:2,unit:"mm"},{key:"hub_h",label:"凸台总高",value:30,min:16,max:70,step:1,unit:"mm"},{key:"pcd",label:"螺栓分度圆",value:94,min:45,max:200,step:2,unit:"mm"},{key:"hole_d",label:"螺栓孔径",value:11,min:4,max:24,step:.5,unit:"mm"},{key:"hole_n",label:"螺栓孔数量",value:8,min:3,max:16,step:1,unit:"cnt"},{key:"chamfer_d",label:"顶部倒斜角",value:1.5,min:.4,max:4,step:.1,unit:"mm"}],features:[{id:"f1",name:"法兰底座盘",type:"cylinder",suppressed:!1,props:{radius:"d_out / 2",height:"flange_t",x:"0",y:"0",z:"0",operation:"union"}},{id:"f2",name:"中心加强凸台",type:"cylinder",suppressed:!1,props:{radius:"hub_d / 2",height:"hub_h",x:"0",y:"0",z:"0",operation:"union"}},{id:"f3",name:"中心轴通孔",type:"cylinder",suppressed:!1,props:{radius:"d_in / 2",height:"hub_h + 10",x:"0",y:"0",z:"-5",operation:"cut"}},{id:"f4",name:"圆周螺栓孔阵列",type:"hole_pattern",suppressed:!1,props:{patternType:"radial",diameter:"hole_d",count:"hole_n",pcd:"pcd"}},{id:"f5",name:"顶面边倒斜角",type:"chamfer",suppressed:!1,props:{selector:"top",distance:"chamfer_d"}}],pipeCode:`cyl(d_out / 2, flange_t)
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
return spring;`}];function Eh(){try{const s=localStorage.getItem(Mh);if(!s)return[];const e=JSON.parse(s);return Array.isArray(e)?e:[]}catch{return[]}}function jv(s){const e=Eh(),t={...s,id:s.id||`user_${Date.now()}`,isUserCase:!0,savedAt:new Date().toISOString()},r=[t,...e.filter(o=>o.id!==t.id)];return localStorage.setItem(Mh,JSON.stringify(r)),r}function Wv(s){const t=Eh().filter(r=>r.id!==s);return localStorage.setItem(Mh,JSON.stringify(t)),t}function Zo(){return[...Eh(),...Kl]}function Xv(s,e=2){const t=String(s).toLowerCase(),o=Zo().map(l=>{let u=0;const d=`${l.name} ${l.category} ${l.description} ${(l.tags||[]).join(" ")}`.toLowerCase();for(const p of l.tags||[])t.includes(p.toLowerCase())&&(u+=4);const h=t.split(/[\s,，。、；;+-]+/).filter(p=>p.length>=2);for(const p of h)d.includes(p)&&(u+=2);return{item:l,score:u}});return o.sort((l,u)=>u.score-l.score),o.filter(l=>l.score>0).slice(0,e).map(l=>l.item)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ac="170",Js={ROTATE:0,DOLLY:1,PAN:2},Zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yv=0,xm=1,$v=2,qg=1,qv=2,qi=3,Ir=0,zn=1,ai=2,Lr=0,eo=1,ym=2,Sm=3,Mm=4,Kv=5,os=100,Zv=101,Qv=102,Jv=103,ex=104,tx=200,nx=201,ix=202,rx=203,Id=204,Ud=205,sx=206,ox=207,ax=208,lx=209,cx=210,ux=211,dx=212,hx=213,fx=214,kd=0,Fd=1,Od=2,io=3,zd=4,Bd=5,Vd=6,Hd=7,Kg=0,px=1,mx=2,Dr=0,gx=1,_x=2,vx=3,Zg=4,xx=5,yx=6,Sx=7,Qg=300,ro=301,so=302,Gd=303,jd=304,lc=306,Zl=1e3,Pr=1001,Ql=1002,ui=1003,Jg=1004,Qo=1005,Ei=1006,Vl=1007,Nr=1008,tr=1009,e_=1010,t_=1011,oa=1012,wh=1013,ls=1014,Qi=1015,la=1016,Th=1017,bh=1018,oo=1020,n_=35902,i_=1021,r_=1022,li=1023,s_=1024,o_=1025,to=1026,ao=1027,a_=1028,Ah=1029,l_=1030,Ch=1031,Rh=1033,Hl=33776,Gl=33777,jl=33778,Wl=33779,Wd=35840,Xd=35841,Yd=35842,$d=35843,qd=36196,Kd=37492,Zd=37496,Qd=37808,Jd=37809,eh=37810,th=37811,nh=37812,ih=37813,rh=37814,sh=37815,oh=37816,ah=37817,lh=37818,ch=37819,uh=37820,dh=37821,Xl=36492,hh=36494,fh=36495,c_=36283,ph=36284,mh=36285,gh=36286,Mx=2300,Ex=2301,wx=3200,Tx=3201,u_=0,bx=1,Zi="",Yn="srgb",co="srgb-linear",cc="linear",It="srgb",Us=7680,Em=519,Ax=512,Cx=513,Rx=514,d_=515,Px=516,Nx=517,Lx=518,Dx=519,wm=35044,Tm="300 es",Ji=2e3,Jl=2001;class us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bm=1234567;const ia=Math.PI/180,aa=180/Math.PI;function uo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[r&255]+xn[r>>8&255]+xn[r>>16&255]+xn[r>>24&255]).toLowerCase()}function Sn(s,e,t){return Math.max(e,Math.min(t,s))}function Ph(s,e){return(s%e+e)%e}function Ix(s,e,t,r,o){return r+(s-e)*(o-r)/(t-e)}function Ux(s,e,t){return s!==e?(t-s)/(e-s):0}function ra(s,e,t){return(1-t)*s+t*e}function kx(s,e,t,r){return ra(s,e,1-Math.exp(-t*r))}function Fx(s,e=1){return e-Math.abs(Ph(s,e*2)-e)}function Ox(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function zx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Bx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Vx(s,e){return s+Math.random()*(e-s)}function Hx(s){return s*(.5-Math.random())}function Gx(s){s!==void 0&&(bm=s);let e=bm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jx(s){return s*ia}function Wx(s){return s*aa}function Xx(s){return(s&s-1)===0&&s!==0}function Yx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function $x(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qx(s,e,t,r,o){const l=Math.cos,u=Math.sin,d=l(t/2),h=u(t/2),p=l((e+r)/2),m=u((e+r)/2),g=l((e-r)/2),S=u((e-r)/2),y=l((r-e)/2),w=u((r-e)/2);switch(o){case"XYX":s.set(d*m,h*g,h*S,d*p);break;case"YZY":s.set(h*S,d*m,h*g,d*p);break;case"ZXZ":s.set(h*g,h*S,d*m,d*p);break;case"XZX":s.set(d*m,h*w,h*y,d*p);break;case"YXY":s.set(h*y,d*m,h*w,d*p);break;case"ZYZ":s.set(h*w,h*y,d*m,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function qs(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function An(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ec={DEG2RAD:ia,RAD2DEG:aa,generateUUID:uo,clamp:Sn,euclideanModulo:Ph,mapLinear:Ix,inverseLerp:Ux,lerp:ra,damp:kx,pingpong:Fx,smoothstep:Ox,smootherstep:zx,randInt:Bx,randFloat:Vx,randFloatSpread:Hx,seededRandom:Gx,degToRad:jx,radToDeg:Wx,isPowerOfTwo:Xx,ceilPowerOfTwo:Yx,floorPowerOfTwo:$x,setQuaternionFromProperEuler:qx,normalize:An,denormalize:qs};class dt{constructor(e=0,t=0){dt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Sn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,t,r,o,l,u,d,h,p){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,h,p)}set(e,t,r,o,l,u,d,h,p){const m=this.elements;return m[0]=e,m[1]=o,m[2]=d,m[3]=t,m[4]=l,m[5]=h,m[6]=r,m[7]=u,m[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[3],h=r[6],p=r[1],m=r[4],g=r[7],S=r[2],y=r[5],w=r[8],T=o[0],M=o[3],v=o[6],I=o[1],L=o[4],C=o[7],V=o[2],N=o[5],k=o[8];return l[0]=u*T+d*I+h*V,l[3]=u*M+d*L+h*N,l[6]=u*v+d*C+h*k,l[1]=p*T+m*I+g*V,l[4]=p*M+m*L+g*N,l[7]=p*v+m*C+g*k,l[2]=S*T+y*I+w*V,l[5]=S*M+y*L+w*N,l[8]=S*v+y*C+w*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],m=e[8];return t*u*m-t*d*p-r*l*m+r*d*h+o*l*p-o*u*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],m=e[8],g=m*u-d*p,S=d*h-m*l,y=p*l-u*h,w=t*g+r*S+o*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=g*T,e[1]=(o*p-m*r)*T,e[2]=(d*r-o*u)*T,e[3]=S*T,e[4]=(m*t-o*h)*T,e[5]=(o*l-d*t)*T,e[6]=y*T,e[7]=(r*h-p*t)*T,e[8]=(u*t-r*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,d){const h=Math.cos(l),p=Math.sin(l);return this.set(r*h,r*p,-r*(h*u+p*d)+u+e,-o*p,o*h,-o*(-p*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Qu.makeScale(e,t)),this}rotate(e){return this.premultiply(Qu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qu=new ft;function h_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function tc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Kx(){const s=tc("canvas");return s.style.display="block",s}const Am={};function Jo(s){s in Am||(Am[s]=!0,console.warn(s))}function Zx(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Qx(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Jx(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const At={enabled:!0,workingColorSpace:co,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===It&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===It&&(s.r=no(s.r),s.g=no(s.g),s.b=no(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?cc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function er(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function no(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Cm=[.64,.33,.3,.6,.15,.06],Rm=[.2126,.7152,.0722],Pm=[.3127,.329],Nm=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At.define({[co]:{primaries:Cm,whitePoint:Pm,transfer:cc,toXYZ:Nm,fromXYZ:Lm,luminanceCoefficients:Rm,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:Cm,whitePoint:Pm,transfer:It,toXYZ:Nm,fromXYZ:Lm,luminanceCoefficients:Rm,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}});let ks;class ey{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ks===void 0&&(ks=tc("canvas")),ks.width=e.width,ks.height=e.height;const r=ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=tc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=er(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(er(t[r]/255)*255):t[r]=er(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ty=0;class Nh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=uo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(Ju(o[u].image)):l.push(Ju(o[u]))}else l=Ju(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Ju(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ey.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ny=0;class Rn extends us{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,r=Pr,o=Pr,l=Ei,u=Nr,d=li,h=tr,p=Rn.DEFAULT_ANISOTROPY,m=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=uo(),this.name="",this.source=new Nh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=h,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zl:e.x=e.x-Math.floor(e.x);break;case Pr:e.x=e.x<0?0:1;break;case Ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zl:e.y=e.y-Math.floor(e.y);break;case Pr:e.y=e.y<0?0:1;break;case Ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Qg;Rn.DEFAULT_ANISOTROPY=1;class $t{constructor(e=0,t=0,r=0,o=1){$t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,p=h[0],m=h[4],g=h[8],S=h[1],y=h[5],w=h[9],T=h[2],M=h[6],v=h[10];if(Math.abs(m-S)<.01&&Math.abs(g-T)<.01&&Math.abs(w-M)<.01){if(Math.abs(m+S)<.1&&Math.abs(g+T)<.1&&Math.abs(w+M)<.1&&Math.abs(p+y+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(p+1)/2,C=(y+1)/2,V=(v+1)/2,N=(m+S)/4,k=(g+T)/4,O=(w+M)/4;return L>C&&L>V?L<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(L),o=N/r,l=k/r):C>V?C<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(C),r=N/o,l=O/o):V<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(V),r=k/l,o=O/l),this.set(r,o,l,t),this}let I=Math.sqrt((M-w)*(M-w)+(g-T)*(g-T)+(S-m)*(S-m));return Math.abs(I)<.001&&(I=1),this.x=(M-w)/I,this.y=(g-T)/I,this.z=(S-m)/I,this.w=Math.acos((p+y+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class iy extends us{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Rn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Nh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cs extends iy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class f_ extends Rn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=ui,this.minFilter=ui,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ry extends Rn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=ui,this.minFilter=ui,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ur{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,d){let h=r[o+0],p=r[o+1],m=r[o+2],g=r[o+3];const S=l[u+0],y=l[u+1],w=l[u+2],T=l[u+3];if(d===0){e[t+0]=h,e[t+1]=p,e[t+2]=m,e[t+3]=g;return}if(d===1){e[t+0]=S,e[t+1]=y,e[t+2]=w,e[t+3]=T;return}if(g!==T||h!==S||p!==y||m!==w){let M=1-d;const v=h*S+p*y+m*w+g*T,I=v>=0?1:-1,L=1-v*v;if(L>Number.EPSILON){const V=Math.sqrt(L),N=Math.atan2(V,v*I);M=Math.sin(M*N)/V,d=Math.sin(d*N)/V}const C=d*I;if(h=h*M+S*C,p=p*M+y*C,m=m*M+w*C,g=g*M+T*C,M===1-d){const V=1/Math.sqrt(h*h+p*p+m*m+g*g);h*=V,p*=V,m*=V,g*=V}}e[t]=h,e[t+1]=p,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,l,u){const d=r[o],h=r[o+1],p=r[o+2],m=r[o+3],g=l[u],S=l[u+1],y=l[u+2],w=l[u+3];return e[t]=d*w+m*g+h*y-p*S,e[t+1]=h*w+m*S+p*g-d*y,e[t+2]=p*w+m*y+d*S-h*g,e[t+3]=m*w-d*g-h*S-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,p=d(r/2),m=d(o/2),g=d(l/2),S=h(r/2),y=h(o/2),w=h(l/2);switch(u){case"XYZ":this._x=S*m*g+p*y*w,this._y=p*y*g-S*m*w,this._z=p*m*w+S*y*g,this._w=p*m*g-S*y*w;break;case"YXZ":this._x=S*m*g+p*y*w,this._y=p*y*g-S*m*w,this._z=p*m*w-S*y*g,this._w=p*m*g+S*y*w;break;case"ZXY":this._x=S*m*g-p*y*w,this._y=p*y*g+S*m*w,this._z=p*m*w+S*y*g,this._w=p*m*g-S*y*w;break;case"ZYX":this._x=S*m*g-p*y*w,this._y=p*y*g+S*m*w,this._z=p*m*w-S*y*g,this._w=p*m*g+S*y*w;break;case"YZX":this._x=S*m*g+p*y*w,this._y=p*y*g+S*m*w,this._z=p*m*w-S*y*g,this._w=p*m*g-S*y*w;break;case"XZY":this._x=S*m*g-p*y*w,this._y=p*y*g-S*m*w,this._z=p*m*w+S*y*g,this._w=p*m*g+S*y*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],d=t[5],h=t[9],p=t[2],m=t[6],g=t[10],S=r+d+g;if(S>0){const y=.5/Math.sqrt(S+1);this._w=.25/y,this._x=(m-h)*y,this._y=(l-p)*y,this._z=(u-o)*y}else if(r>d&&r>g){const y=2*Math.sqrt(1+r-d-g);this._w=(m-h)/y,this._x=.25*y,this._y=(o+u)/y,this._z=(l+p)/y}else if(d>g){const y=2*Math.sqrt(1+d-r-g);this._w=(l-p)/y,this._x=(o+u)/y,this._y=.25*y,this._z=(h+m)/y}else{const y=2*Math.sqrt(1+g-r-d);this._w=(u-o)/y,this._x=(l+p)/y,this._y=(h+m)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Sn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,d=t._x,h=t._y,p=t._z,m=t._w;return this._x=r*m+u*d+o*p-l*h,this._y=o*m+u*h+l*d-r*p,this._z=l*m+u*p+r*h-o*d,this._w=u*m-r*d-o*h-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const y=1-t;return this._w=y*u+t*this._w,this._x=y*r+t*this._x,this._y=y*o+t*this._y,this._z=y*l+t*this._z,this.normalize(),this}const p=Math.sqrt(h),m=Math.atan2(p,d),g=Math.sin((1-t)*m)/p,S=Math.sin(t*m)/p;return this._w=u*g+this._w*S,this._x=r*g+this._x*S,this._y=o*g+this._y*S,this._z=l*g+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,t=0,r=0){Z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,d=e.z,h=e.w,p=2*(u*o-d*r),m=2*(d*t-l*o),g=2*(l*r-u*t);return this.x=t+h*p+u*g-d*m,this.y=r+h*m+d*p-l*g,this.z=o+h*g+l*m-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*u-r*h,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return ed.copy(this).projectOnVector(e),this.sub(ed)}reflect(e){return this.sub(ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Sn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ed=new Z,Dm=new Ur;class ca{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,xi):xi.fromBufferAttribute(l,u),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_l.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),_l.copy(r.boundingBox)),_l.applyMatrix4(e.matrixWorld),this.union(_l)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),vl.subVectors(this.max,Xo),Fs.subVectors(e.a,Xo),Os.subVectors(e.b,Xo),zs.subVectors(e.c,Xo),Er.subVectors(Os,Fs),wr.subVectors(zs,Os),Zr.subVectors(Fs,zs);let t=[0,-Er.z,Er.y,0,-wr.z,wr.y,0,-Zr.z,Zr.y,Er.z,0,-Er.x,wr.z,0,-wr.x,Zr.z,0,-Zr.x,-Er.y,Er.x,0,-wr.y,wr.x,0,-Zr.y,Zr.x,0];return!td(t,Fs,Os,zs,vl)||(t=[1,0,0,0,1,0,0,0,1],!td(t,Fs,Os,zs,vl))?!1:(xl.crossVectors(Er,wr),t=[xl.x,xl.y,xl.z],td(t,Fs,Os,zs,vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Gi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],xi=new Z,_l=new ca,Fs=new Z,Os=new Z,zs=new Z,Er=new Z,wr=new Z,Zr=new Z,Xo=new Z,vl=new Z,xl=new Z,Qr=new Z;function td(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){Qr.fromArray(s,l);const d=o.x*Math.abs(Qr.x)+o.y*Math.abs(Qr.y)+o.z*Math.abs(Qr.z),h=e.dot(Qr),p=t.dot(Qr),m=r.dot(Qr);if(Math.max(-Math.max(h,p,m),Math.min(h,p,m))>d)return!1}return!0}const sy=new ca,Yo=new Z,nd=new Z;class uc{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):sy.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);const t=Yo.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Yo,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(nd)),this.expandByPoint(Yo.copy(e.center).sub(nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ji=new Z,id=new Z,yl=new Z,Tr=new Z,rd=new Z,Sl=new Z,sd=new Z;class dc{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){id.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(id);const l=e.distanceTo(t)*.5,u=-this.direction.dot(yl),d=Tr.dot(this.direction),h=-Tr.dot(yl),p=Tr.lengthSq(),m=Math.abs(1-u*u);let g,S,y,w;if(m>0)if(g=u*h-d,S=u*d-h,w=l*m,g>=0)if(S>=-w)if(S<=w){const T=1/m;g*=T,S*=T,y=g*(g+u*S+2*d)+S*(u*g+S+2*h)+p}else S=l,g=Math.max(0,-(u*S+d)),y=-g*g+S*(S+2*h)+p;else S=-l,g=Math.max(0,-(u*S+d)),y=-g*g+S*(S+2*h)+p;else S<=-w?(g=Math.max(0,-(-u*l+d)),S=g>0?-l:Math.min(Math.max(-l,-h),l),y=-g*g+S*(S+2*h)+p):S<=w?(g=0,S=Math.min(Math.max(-l,-h),l),y=S*(S+2*h)+p):(g=Math.max(0,-(u*l+d)),S=g>0?l:Math.min(Math.max(-l,-h),l),y=-g*g+S*(S+2*h)+p);else S=u>0?-l:l,g=Math.max(0,-(u*S+d)),y=-g*g+S*(S+2*h)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(id).addScaledVector(yl,S),y}intersectSphere(e,t){ji.subVectors(e.center,this.origin);const r=ji.dot(this.direction),o=ji.dot(ji)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=r-u,h=r+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,d,h;const p=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,S=this.origin;return p>=0?(r=(e.min.x-S.x)*p,o=(e.max.x-S.x)*p):(r=(e.max.x-S.x)*p,o=(e.min.x-S.x)*p),m>=0?(l=(e.min.y-S.y)*m,u=(e.max.y-S.y)*m):(l=(e.max.y-S.y)*m,u=(e.min.y-S.y)*m),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),g>=0?(d=(e.min.z-S.z)*g,h=(e.max.z-S.z)*g):(d=(e.max.z-S.z)*g,h=(e.min.z-S.z)*g),r>h||d>o)||((d>r||r!==r)&&(r=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,r,o,l){rd.subVectors(t,e),Sl.subVectors(r,e),sd.crossVectors(rd,Sl);let u=this.direction.dot(sd),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Tr.subVectors(this.origin,e);const h=d*this.direction.dot(Sl.crossVectors(Tr,Sl));if(h<0)return null;const p=d*this.direction.dot(rd.cross(Tr));if(p<0||h+p>u)return null;const m=-d*Tr.dot(sd);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot{constructor(e,t,r,o,l,u,d,h,p,m,g,S,y,w,T,M){Ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,h,p,m,g,S,y,w,T,M)}set(e,t,r,o,l,u,d,h,p,m,g,S,y,w,T,M){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=o,v[1]=l,v[5]=u,v[9]=d,v[13]=h,v[2]=p,v[6]=m,v[10]=g,v[14]=S,v[3]=y,v[7]=w,v[11]=T,v[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ot().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Bs.setFromMatrixColumn(e,0).length(),l=1/Bs.setFromMatrixColumn(e,1).length(),u=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),h=Math.cos(o),p=Math.sin(o),m=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const S=u*m,y=u*g,w=d*m,T=d*g;t[0]=h*m,t[4]=-h*g,t[8]=p,t[1]=y+w*p,t[5]=S-T*p,t[9]=-d*h,t[2]=T-S*p,t[6]=w+y*p,t[10]=u*h}else if(e.order==="YXZ"){const S=h*m,y=h*g,w=p*m,T=p*g;t[0]=S+T*d,t[4]=w*d-y,t[8]=u*p,t[1]=u*g,t[5]=u*m,t[9]=-d,t[2]=y*d-w,t[6]=T+S*d,t[10]=u*h}else if(e.order==="ZXY"){const S=h*m,y=h*g,w=p*m,T=p*g;t[0]=S-T*d,t[4]=-u*g,t[8]=w+y*d,t[1]=y+w*d,t[5]=u*m,t[9]=T-S*d,t[2]=-u*p,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const S=u*m,y=u*g,w=d*m,T=d*g;t[0]=h*m,t[4]=w*p-y,t[8]=S*p+T,t[1]=h*g,t[5]=T*p+S,t[9]=y*p-w,t[2]=-p,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const S=u*h,y=u*p,w=d*h,T=d*p;t[0]=h*m,t[4]=T-S*g,t[8]=w*g+y,t[1]=g,t[5]=u*m,t[9]=-d*m,t[2]=-p*m,t[6]=y*g+w,t[10]=S-T*g}else if(e.order==="XZY"){const S=u*h,y=u*p,w=d*h,T=d*p;t[0]=h*m,t[4]=-g,t[8]=p*m,t[1]=S*g+T,t[5]=u*m,t[9]=y*g-w,t[2]=w*g-y,t[6]=d*m,t[10]=T*g+S}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oy,e,ay)}lookAt(e,t,r){const o=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),br.crossVectors(r,Wn),br.lengthSq()===0&&(Math.abs(r.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),br.crossVectors(r,Wn)),br.normalize(),Ml.crossVectors(Wn,br),o[0]=br.x,o[4]=Ml.x,o[8]=Wn.x,o[1]=br.y,o[5]=Ml.y,o[9]=Wn.y,o[2]=br.z,o[6]=Ml.z,o[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[4],h=r[8],p=r[12],m=r[1],g=r[5],S=r[9],y=r[13],w=r[2],T=r[6],M=r[10],v=r[14],I=r[3],L=r[7],C=r[11],V=r[15],N=o[0],k=o[4],O=o[8],E=o[12],A=o[1],z=o[5],D=o[9],j=o[13],Q=o[2],q=o[6],ee=o[10],he=o[14],H=o[3],ue=o[7],te=o[11],B=o[15];return l[0]=u*N+d*A+h*Q+p*H,l[4]=u*k+d*z+h*q+p*ue,l[8]=u*O+d*D+h*ee+p*te,l[12]=u*E+d*j+h*he+p*B,l[1]=m*N+g*A+S*Q+y*H,l[5]=m*k+g*z+S*q+y*ue,l[9]=m*O+g*D+S*ee+y*te,l[13]=m*E+g*j+S*he+y*B,l[2]=w*N+T*A+M*Q+v*H,l[6]=w*k+T*z+M*q+v*ue,l[10]=w*O+T*D+M*ee+v*te,l[14]=w*E+T*j+M*he+v*B,l[3]=I*N+L*A+C*Q+V*H,l[7]=I*k+L*z+C*q+V*ue,l[11]=I*O+L*D+C*ee+V*te,l[15]=I*E+L*j+C*he+V*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],d=e[5],h=e[9],p=e[13],m=e[2],g=e[6],S=e[10],y=e[14],w=e[3],T=e[7],M=e[11],v=e[15];return w*(+l*h*g-o*p*g-l*d*S+r*p*S+o*d*y-r*h*y)+T*(+t*h*y-t*p*S+l*u*S-o*u*y+o*p*m-l*h*m)+M*(+t*p*g-t*d*y-l*u*g+r*u*y+l*d*m-r*p*m)+v*(-o*d*m-t*h*g+t*d*S+o*u*g-r*u*S+r*h*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],m=e[8],g=e[9],S=e[10],y=e[11],w=e[12],T=e[13],M=e[14],v=e[15],I=g*M*p-T*S*p+T*h*y-d*M*y-g*h*v+d*S*v,L=w*S*p-m*M*p-w*h*y+u*M*y+m*h*v-u*S*v,C=m*T*p-w*g*p+w*d*y-u*T*y-m*d*v+u*g*v,V=w*g*h-m*T*h-w*d*S+u*T*S+m*d*M-u*g*M,N=t*I+r*L+o*C+l*V;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/N;return e[0]=I*k,e[1]=(T*S*l-g*M*l-T*o*y+r*M*y+g*o*v-r*S*v)*k,e[2]=(d*M*l-T*h*l+T*o*p-r*M*p-d*o*v+r*h*v)*k,e[3]=(g*h*l-d*S*l-g*o*p+r*S*p+d*o*y-r*h*y)*k,e[4]=L*k,e[5]=(m*M*l-w*S*l+w*o*y-t*M*y-m*o*v+t*S*v)*k,e[6]=(w*h*l-u*M*l-w*o*p+t*M*p+u*o*v-t*h*v)*k,e[7]=(u*S*l-m*h*l+m*o*p-t*S*p-u*o*y+t*h*y)*k,e[8]=C*k,e[9]=(w*g*l-m*T*l-w*r*y+t*T*y+m*r*v-t*g*v)*k,e[10]=(u*T*l-w*d*l+w*r*p-t*T*p-u*r*v+t*d*v)*k,e[11]=(m*d*l-u*g*l-m*r*p+t*g*p+u*r*y-t*d*y)*k,e[12]=V*k,e[13]=(m*T*o-w*g*o+w*r*S-t*T*S-m*r*M+t*g*M)*k,e[14]=(w*d*o-u*T*o-w*r*h+t*T*h+u*r*M-t*d*M)*k,e[15]=(u*g*o-m*d*o+m*r*h-t*g*h-u*r*S+t*d*S)*k,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,d=e.y,h=e.z,p=l*u,m=l*d;return this.set(p*u+r,p*d-o*h,p*h+o*d,0,p*d+o*h,m*d+r,m*h-o*u,0,p*h-o*d,m*h+o*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,p=l+l,m=u+u,g=d+d,S=l*p,y=l*m,w=l*g,T=u*m,M=u*g,v=d*g,I=h*p,L=h*m,C=h*g,V=r.x,N=r.y,k=r.z;return o[0]=(1-(T+v))*V,o[1]=(y+C)*V,o[2]=(w-L)*V,o[3]=0,o[4]=(y-C)*N,o[5]=(1-(S+v))*N,o[6]=(M+I)*N,o[7]=0,o[8]=(w+L)*k,o[9]=(M-I)*k,o[10]=(1-(S+T))*k,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Bs.set(o[0],o[1],o[2]).length();const u=Bs.set(o[4],o[5],o[6]).length(),d=Bs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],yi.copy(this);const p=1/l,m=1/u,g=1/d;return yi.elements[0]*=p,yi.elements[1]*=p,yi.elements[2]*=p,yi.elements[4]*=m,yi.elements[5]*=m,yi.elements[6]*=m,yi.elements[8]*=g,yi.elements[9]*=g,yi.elements[10]*=g,t.setFromRotationMatrix(yi),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,o,l,u,d=Ji){const h=this.elements,p=2*l/(t-e),m=2*l/(r-o),g=(t+e)/(t-e),S=(r+o)/(r-o);let y,w;if(d===Ji)y=-(u+l)/(u-l),w=-2*u*l/(u-l);else if(d===Jl)y=-u/(u-l),w=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=p,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=m,h[9]=S,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,u,d=Ji){const h=this.elements,p=1/(t-e),m=1/(r-o),g=1/(u-l),S=(t+e)*p,y=(r+o)*m;let w,T;if(d===Ji)w=(u+l)*g,T=-2*g;else if(d===Jl)w=l*g,T=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*p,h[4]=0,h[8]=0,h[12]=-S,h[1]=0,h[5]=2*m,h[9]=0,h[13]=-y,h[2]=0,h[6]=0,h[10]=T,h[14]=-w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Bs=new Z,yi=new Ot,oy=new Z(0,0,0),ay=new Z(1,1,1),br=new Z,Ml=new Z,Wn=new Z,Im=new Ot,Um=new Ur;class Ni{constructor(e=0,t=0,r=0,o=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],p=o[5],m=o[9],g=o[2],S=o[6],y=o[10];switch(t){case"XYZ":this._y=Math.asin(Sn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,y),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Sn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(Sn(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Sn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(S,y),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(Sn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,p),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-m,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Im.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Im,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Um.setFromEuler(this),this.setFromQuaternion(Um,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class Lh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ly=0;const km=new Z,Vs=new Ur,Wi=new Ot,El=new Z,$o=new Z,cy=new Z,uy=new Ur,Fm=new Z(1,0,0),Om=new Z(0,1,0),zm=new Z(0,0,1),Bm={type:"added"},dy={type:"removed"},Hs={type:"childadded",child:null},od={type:"childremoved",child:null};class un extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new Z,t=new Ni,r=new Ur,o=new Z(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ot},normalMatrix:{value:new ft}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Fm,e)}rotateY(e){return this.rotateOnAxis(Om,e)}rotateZ(e){return this.rotateOnAxis(zm,e)}translateOnAxis(e,t){return km.copy(e).applyQuaternion(this.quaternion),this.position.add(km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fm,e)}translateY(e){return this.translateOnAxis(Om,e)}translateZ(e){return this.translateOnAxis(zm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?El.copy(e):El.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt($o,El,this.up):Wi.lookAt(El,$o,this.up),this.quaternion.setFromRotationMatrix(Wi),o&&(Wi.extractRotation(o.matrixWorld),Vs.setFromRotationMatrix(Wi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bm),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dy),od.child=e,this.dispatchEvent(od),od.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bm),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,cy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,uy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let p=0,m=h.length;p<m;p++){const g=h[p];l(e.shapes,g)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,p=this.material.length;h<p;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),p=u(e.textures),m=u(e.images),g=u(e.shapes),S=u(e.skeletons),y=u(e.animations),w=u(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),p.length>0&&(r.textures=p),m.length>0&&(r.images=m),g.length>0&&(r.shapes=g),S.length>0&&(r.skeletons=S),y.length>0&&(r.animations=y),w.length>0&&(r.nodes=w)}return r.object=o,r;function u(d){const h=[];for(const p in d){const m=d[p];delete m.metadata,h.push(m)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}un.DEFAULT_UP=new Z(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new Z,Xi=new Z,ad=new Z,Yi=new Z,Gs=new Z,js=new Z,Vm=new Z,ld=new Z,cd=new Z,ud=new Z,dd=new $t,hd=new $t,fd=new $t;class Mi{constructor(e=new Z,t=new Z,r=new Z){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Si.subVectors(e,t),o.cross(Si);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Si.subVectors(o,t),Xi.subVectors(r,t),ad.subVectors(e,t);const u=Si.dot(Si),d=Si.dot(Xi),h=Si.dot(ad),p=Xi.dot(Xi),m=Xi.dot(ad),g=u*p-d*d;if(g===0)return l.set(0,0,0),null;const S=1/g,y=(p*h-d*m)*S,w=(u*m-d*h)*S;return l.set(1-y-w,w,y)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,r,o,l,u,d,h){return this.getBarycoord(e,t,r,o,Yi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Yi.x),h.addScaledVector(u,Yi.y),h.addScaledVector(d,Yi.z),h)}static getInterpolatedAttribute(e,t,r,o,l,u){return dd.setScalar(0),hd.setScalar(0),fd.setScalar(0),dd.fromBufferAttribute(e,t),hd.fromBufferAttribute(e,r),fd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(dd,l.x),u.addScaledVector(hd,l.y),u.addScaledVector(fd,l.z),u}static isFrontFacing(e,t,r,o){return Si.subVectors(r,t),Xi.subVectors(e,t),Si.cross(Xi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Si.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Mi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,d;Gs.subVectors(o,r),js.subVectors(l,r),ld.subVectors(e,r);const h=Gs.dot(ld),p=js.dot(ld);if(h<=0&&p<=0)return t.copy(r);cd.subVectors(e,o);const m=Gs.dot(cd),g=js.dot(cd);if(m>=0&&g<=m)return t.copy(o);const S=h*g-m*p;if(S<=0&&h>=0&&m<=0)return u=h/(h-m),t.copy(r).addScaledVector(Gs,u);ud.subVectors(e,l);const y=Gs.dot(ud),w=js.dot(ud);if(w>=0&&y<=w)return t.copy(l);const T=y*p-h*w;if(T<=0&&p>=0&&w<=0)return d=p/(p-w),t.copy(r).addScaledVector(js,d);const M=m*w-y*g;if(M<=0&&g-m>=0&&y-w>=0)return Vm.subVectors(l,o),d=(g-m)/(g-m+(y-w)),t.copy(o).addScaledVector(Vm,d);const v=1/(M+T+S);return u=T*v,d=S*v,t.copy(r).addScaledVector(Gs,u).addScaledVector(js,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const p_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},wl={h:0,s:0,l:0};function pd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class vt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=r,At.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=At.workingColorSpace){if(e=Ph(e,1),t=Sn(t,0,1),r=Sn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=pd(u,l,e+1/3),this.g=pd(u,l,e),this.b=pd(u,l,e-1/3)}return At.toWorkingColorSpace(this,o),this}setStyle(e,t=Yn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){const r=p_[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return At.fromWorkingColorSpace(yn.copy(this),e),Math.round(Sn(yn.r*255,0,255))*65536+Math.round(Sn(yn.g*255,0,255))*256+Math.round(Sn(yn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(yn.copy(this),t);const r=yn.r,o=yn.g,l=yn.b,u=Math.max(r,o,l),d=Math.min(r,o,l);let h,p;const m=(d+u)/2;if(d===u)h=0,p=0;else{const g=u-d;switch(p=m<=.5?g/(u+d):g/(2-u-d),u){case r:h=(o-l)/g+(o<l?6:0);break;case o:h=(l-r)/g+2;break;case l:h=(r-o)/g+4;break}h/=6}return e.h=h,e.s=p,e.l=m,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Yn){At.fromWorkingColorSpace(yn.copy(this),e);const t=yn.r,r=yn.g,o=yn.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(wl);const r=ra(Ar.h,wl.h,t),o=ra(Ar.s,wl.s,t),l=ra(Ar.l,wl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new vt;vt.NAMES=p_;let hy=0;class ho extends us{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=uo(),this.name="",this.blending=eo,this.side=Ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Ud,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Em,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==eo&&(r.blending=this.blending),this.side!==Ir&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Id&&(r.blendSrc=this.blendSrc),this.blendDst!==Ud&&(r.blendDst=this.blendDst),this.blendEquation!==os&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Em&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Dh extends ho{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Kg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new Z,Tl=new dt;class Ht{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=wm,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXY(t,Tl.x,Tl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=qs(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=An(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),r=An(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),r=An(r,this.array),o=An(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),r=An(r,this.array),o=An(o,this.array),l=An(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wm&&(e.usage=this.usage),e}}class m_ extends Ht{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class g_ extends Ht{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class qn extends Ht{constructor(e,t,r){super(new Float32Array(e),t,r)}}let fy=0;const ri=new Ot,md=new un,Ws=new Z,Xn=new ca,qo=new ca,cn=new Z;class Bn extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(h_(e)?g_:m_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ft().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,r){return ri.makeTranslation(e,t,r),this.applyMatrix4(ri),this}scale(e,t,r){return ri.makeScale(e,t,r),this.applyMatrix4(ri),this}lookAt(e){return md.lookAt(e),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new qn(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ca);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Xn.setFromBufferAttribute(l),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const r=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];qo.setFromBufferAttribute(d),this.morphTargetsRelative?(cn.addVectors(Xn.min,qo.min),Xn.expandByPoint(cn),cn.addVectors(Xn.max,qo.max),Xn.expandByPoint(cn)):(Xn.expandByPoint(qo.min),Xn.expandByPoint(qo.max))}Xn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)cn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(cn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let p=0,m=d.count;p<m;p++)cn.fromBufferAttribute(d,p),h&&(Ws.fromBufferAttribute(e,p),cn.add(Ws)),o=Math.max(o,r.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let O=0;O<r.count;O++)d[O]=new Z,h[O]=new Z;const p=new Z,m=new Z,g=new Z,S=new dt,y=new dt,w=new dt,T=new Z,M=new Z;function v(O,E,A){p.fromBufferAttribute(r,O),m.fromBufferAttribute(r,E),g.fromBufferAttribute(r,A),S.fromBufferAttribute(l,O),y.fromBufferAttribute(l,E),w.fromBufferAttribute(l,A),m.sub(p),g.sub(p),y.sub(S),w.sub(S);const z=1/(y.x*w.y-w.x*y.y);isFinite(z)&&(T.copy(m).multiplyScalar(w.y).addScaledVector(g,-y.y).multiplyScalar(z),M.copy(g).multiplyScalar(y.x).addScaledVector(m,-w.x).multiplyScalar(z),d[O].add(T),d[E].add(T),d[A].add(T),h[O].add(M),h[E].add(M),h[A].add(M))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let O=0,E=I.length;O<E;++O){const A=I[O],z=A.start,D=A.count;for(let j=z,Q=z+D;j<Q;j+=3)v(e.getX(j+0),e.getX(j+1),e.getX(j+2))}const L=new Z,C=new Z,V=new Z,N=new Z;function k(O){V.fromBufferAttribute(o,O),N.copy(V);const E=d[O];L.copy(E),L.sub(V.multiplyScalar(V.dot(E))).normalize(),C.crossVectors(N,E);const z=C.dot(h[O])<0?-1:1;u.setXYZW(O,L.x,L.y,L.z,z)}for(let O=0,E=I.length;O<E;++O){const A=I[O],z=A.start,D=A.count;for(let j=z,Q=z+D;j<Q;j+=3)k(e.getX(j+0)),k(e.getX(j+1)),k(e.getX(j+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let S=0,y=r.count;S<y;S++)r.setXYZ(S,0,0,0);const o=new Z,l=new Z,u=new Z,d=new Z,h=new Z,p=new Z,m=new Z,g=new Z;if(e)for(let S=0,y=e.count;S<y;S+=3){const w=e.getX(S+0),T=e.getX(S+1),M=e.getX(S+2);o.fromBufferAttribute(t,w),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,M),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),d.fromBufferAttribute(r,w),h.fromBufferAttribute(r,T),p.fromBufferAttribute(r,M),d.add(m),h.add(m),p.add(m),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(M,p.x,p.y,p.z)}else for(let S=0,y=t.count;S<y;S+=3)o.fromBufferAttribute(t,S+0),l.fromBufferAttribute(t,S+1),u.fromBufferAttribute(t,S+2),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),r.setXYZ(S+0,m.x,m.y,m.z),r.setXYZ(S+1,m.x,m.y,m.z),r.setXYZ(S+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(d,h){const p=d.array,m=d.itemSize,g=d.normalized,S=new p.constructor(h.length*m);let y=0,w=0;for(let T=0,M=h.length;T<M;T++){d.isInterleavedBufferAttribute?y=h[T]*d.data.stride+d.offset:y=h[T]*m;for(let v=0;v<m;v++)S[w++]=p[y++]}return new Ht(S,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bn,r=this.index.array,o=this.attributes;for(const d in o){const h=o[d],p=e(h,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const h=[],p=l[d];for(let m=0,g=p.length;m<g;m++){const S=p[m],y=e(S,r);h.push(y)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const p=r[h];e.data.attributes[h]=p.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],m=[];for(let g=0,S=p.length;g<S;g++){const y=p[g];m.push(y.toJSON(e.data))}m.length>0&&(o[h]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const p in o){const m=o[p];this.setAttribute(p,m.clone(t))}const l=e.morphAttributes;for(const p in l){const m=[],g=l[p];for(let S=0,y=g.length;S<y;S++)m.push(g[S].clone(t));this.morphAttributes[p]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,m=u.length;p<m;p++){const g=u[p];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hm=new Ot,Jr=new dc,bl=new uc,Gm=new Z,Al=new Z,Cl=new Z,Rl=new Z,gd=new Z,Pl=new Z,jm=new Z,Nl=new Z;class ci extends un{constructor(e=new Bn,t=new Dh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){Pl.set(0,0,0);for(let h=0,p=l.length;h<p;h++){const m=d[h],g=l[h];m!==0&&(gd.fromBufferAttribute(g,e),u?Pl.addScaledVector(gd,m):Pl.addScaledVector(gd.sub(t),m))}t.add(Pl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),bl.copy(r.boundingSphere),bl.applyMatrix4(l),Jr.copy(e.ray).recast(e.near),!(bl.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(bl,Gm)===null||Jr.origin.distanceToSquared(Gm)>(e.far-e.near)**2))&&(Hm.copy(l).invert(),Jr.copy(e.ray).applyMatrix4(Hm),!(r.boundingBox!==null&&Jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,p=l.attributes.uv,m=l.attributes.uv1,g=l.attributes.normal,S=l.groups,y=l.drawRange;if(d!==null)if(Array.isArray(u))for(let w=0,T=S.length;w<T;w++){const M=S[w],v=u[M.materialIndex],I=Math.max(M.start,y.start),L=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let C=I,V=L;C<V;C+=3){const N=d.getX(C),k=d.getX(C+1),O=d.getX(C+2);o=Ll(this,v,e,r,p,m,g,N,k,O),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=M.materialIndex,t.push(o))}}else{const w=Math.max(0,y.start),T=Math.min(d.count,y.start+y.count);for(let M=w,v=T;M<v;M+=3){const I=d.getX(M),L=d.getX(M+1),C=d.getX(M+2);o=Ll(this,u,e,r,p,m,g,I,L,C),o&&(o.faceIndex=Math.floor(M/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let w=0,T=S.length;w<T;w++){const M=S[w],v=u[M.materialIndex],I=Math.max(M.start,y.start),L=Math.min(h.count,Math.min(M.start+M.count,y.start+y.count));for(let C=I,V=L;C<V;C+=3){const N=C,k=C+1,O=C+2;o=Ll(this,v,e,r,p,m,g,N,k,O),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=M.materialIndex,t.push(o))}}else{const w=Math.max(0,y.start),T=Math.min(h.count,y.start+y.count);for(let M=w,v=T;M<v;M+=3){const I=M,L=M+1,C=M+2;o=Ll(this,u,e,r,p,m,g,I,L,C),o&&(o.faceIndex=Math.floor(M/3),t.push(o))}}}}function py(s,e,t,r,o,l,u,d){let h;if(e.side===zn?h=r.intersectTriangle(u,l,o,!0,d):h=r.intersectTriangle(o,l,u,e.side===Ir,d),h===null)return null;Nl.copy(d),Nl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Nl);return p<t.near||p>t.far?null:{distance:p,point:Nl.clone(),object:s}}function Ll(s,e,t,r,o,l,u,d,h,p){s.getVertexPosition(d,Al),s.getVertexPosition(h,Cl),s.getVertexPosition(p,Rl);const m=py(s,e,t,r,Al,Cl,Rl,jm);if(m){const g=new Z;Mi.getBarycoord(jm,Al,Cl,Rl,g),o&&(m.uv=Mi.getInterpolatedAttribute(o,d,h,p,g,new dt)),l&&(m.uv1=Mi.getInterpolatedAttribute(l,d,h,p,g,new dt)),u&&(m.normal=Mi.getInterpolatedAttribute(u,d,h,p,g,new Z),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const S={a:d,b:h,c:p,normal:new Z,materialIndex:0};Mi.getNormal(Al,Cl,Rl,S.normal),m.face=S,m.barycoord=g}return m}class ua extends Bn{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],p=[],m=[],g=[];let S=0,y=0;w("z","y","x",-1,-1,r,t,e,u,l,0),w("z","y","x",1,-1,r,t,-e,u,l,1),w("x","z","y",1,1,e,r,t,o,u,2),w("x","z","y",1,-1,e,r,-t,o,u,3),w("x","y","z",1,-1,e,t,r,o,l,4),w("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new qn(p,3)),this.setAttribute("normal",new qn(m,3)),this.setAttribute("uv",new qn(g,2));function w(T,M,v,I,L,C,V,N,k,O,E){const A=C/k,z=V/O,D=C/2,j=V/2,Q=N/2,q=k+1,ee=O+1;let he=0,H=0;const ue=new Z;for(let te=0;te<ee;te++){const B=te*z-j;for(let re=0;re<q;re++){const Re=re*A-D;ue[T]=Re*I,ue[M]=B*L,ue[v]=Q,p.push(ue.x,ue.y,ue.z),ue[T]=0,ue[M]=0,ue[v]=N>0?1:-1,m.push(ue.x,ue.y,ue.z),g.push(re/k),g.push(1-te/O),he+=1}}for(let te=0;te<O;te++)for(let B=0;B<k;B++){const re=S+B+q*te,Re=S+B+q*(te+1),ie=S+(B+1)+q*(te+1),fe=S+(B+1)+q*te;h.push(re,Re,fe),h.push(Re,ie,fe),H+=6}d.addGroup(y,H,E),y+=H,S+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function lo(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Cn(s){const e={};for(let t=0;t<s.length;t++){const r=lo(s[t]);for(const o in r)e[o]=r[o]}return e}function my(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function __(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const gy={clone:lo,merge:Cn};var _y=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kr extends ho{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_y,this.fragmentShader=vy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lo(e.uniforms),this.uniformsGroups=my(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class v_ extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cr=new Z,Wm=new dt,Xm=new dt;class oi extends v_{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,Wm,Xm),t.subVectors(Xm,Wm)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ia*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*r/p,o*=u.width/h,r*=u.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xs=-90,Ys=1;class xy extends un{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new oi(Xs,Ys,e,t);o.layers=this.layers,this.add(o);const l=new oi(Xs,Ys,e,t);l.layers=this.layers,this.add(l);const u=new oi(Xs,Ys,e,t);u.layers=this.layers,this.add(u);const d=new oi(Xs,Ys,e,t);d.layers=this.layers,this.add(d);const h=new oi(Xs,Ys,e,t);h.layers=this.layers,this.add(h);const p=new oi(Xs,Ys,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,d,h]=t;for(const p of t)this.remove(p);if(e===Ji)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Jl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,p,m]=this.children,g=e.getRenderTarget(),S=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,d),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,p),r.texture.generateMipmaps=T,e.setRenderTarget(r,5,o),e.render(t,m),e.setRenderTarget(g,S,y),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class x_ extends Rn{constructor(e,t,r,o,l,u,d,h,p,m){e=e!==void 0?e:[],t=t!==void 0?t:ro,super(e,t,r,o,l,u,d,h,p,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yy extends cs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new x_(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ua(5,5,5),l=new kr({name:"CubemapFromEquirect",uniforms:lo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:zn,blending:Lr});l.uniforms.tEquirect.value=t;const u=new ci(o,l),d=t.minFilter;return t.minFilter===Nr&&(t.minFilter=Ei),new xy(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const _d=new Z,Sy=new Z,My=new ft;class Ki{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=_d.subVectors(r,t).cross(Sy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(_d),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||My.getNormalMatrix(e),o=this.coplanarPoint(_d).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new uc,Dl=new Z;class Ih{constructor(e=new Ki,t=new Ki,r=new Ki,o=new Ki,l=new Ki,u=new Ki){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ji){const r=this.planes,o=e.elements,l=o[0],u=o[1],d=o[2],h=o[3],p=o[4],m=o[5],g=o[6],S=o[7],y=o[8],w=o[9],T=o[10],M=o[11],v=o[12],I=o[13],L=o[14],C=o[15];if(r[0].setComponents(h-l,S-p,M-y,C-v).normalize(),r[1].setComponents(h+l,S+p,M+y,C+v).normalize(),r[2].setComponents(h+u,S+m,M+w,C+I).normalize(),r[3].setComponents(h-u,S-m,M-w,C-I).normalize(),r[4].setComponents(h-d,S-g,M-T,C-L).normalize(),t===Ji)r[5].setComponents(h+d,S+g,M+T,C+L).normalize();else if(t===Jl)r[5].setComponents(d,g,T,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Dl.x=o.normal.x>0?e.max.x:e.min.x,Dl.y=o.normal.y>0?e.max.y:e.min.y,Dl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function y_(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Ey(s){const e=new WeakMap;function t(d,h){const p=d.array,m=d.usage,g=p.byteLength,S=s.createBuffer();s.bindBuffer(h,S),s.bufferData(h,p,m),d.onUploadCallback();let y;if(p instanceof Float32Array)y=s.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=s.SHORT;else if(p instanceof Uint32Array)y=s.UNSIGNED_INT;else if(p instanceof Int32Array)y=s.INT;else if(p instanceof Int8Array)y=s.BYTE;else if(p instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,h,p){const m=h.array,g=h.updateRanges;if(s.bindBuffer(p,d),g.length===0)s.bufferSubData(p,0,m);else{g.sort((y,w)=>y.start-w.start);let S=0;for(let y=1;y<g.length;y++){const w=g[S],T=g[y];T.start<=w.start+w.count+1?w.count=Math.max(w.count,T.start+T.count-w.start):(++S,g[S]=T)}g.length=S+1;for(let y=0,w=g.length;y<w;y++){const T=g[y];s.bufferSubData(p,T.start*m.BYTES_PER_ELEMENT,m,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const m=e.get(d);(!m||m.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,h));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,h),p.version=d.version}}return{get:o,remove:l,update:u}}class hc extends Bn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(r),h=Math.floor(o),p=d+1,m=h+1,g=e/d,S=t/h,y=[],w=[],T=[],M=[];for(let v=0;v<m;v++){const I=v*S-u;for(let L=0;L<p;L++){const C=L*g-l;w.push(C,-I,0),T.push(0,0,1),M.push(L/d),M.push(1-v/h)}}for(let v=0;v<h;v++)for(let I=0;I<d;I++){const L=I+p*v,C=I+p*(v+1),V=I+1+p*(v+1),N=I+1+p*v;y.push(L,C,N),y.push(C,V,N)}this.setIndex(y),this.setAttribute("position",new qn(w,3)),this.setAttribute("normal",new qn(T,3)),this.setAttribute("uv",new qn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hc(e.width,e.height,e.widthSegments,e.heightSegments)}}var wy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ty=`#ifdef USE_ALPHAHASH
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
#endif`,by=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ay=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ry=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Py=`#ifdef USE_AOMAP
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
#endif`,Ny=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ly=`#ifdef USE_BATCHING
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
#endif`,Dy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ky=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fy=`#ifdef USE_IRIDESCENCE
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
#endif`,Oy=`#ifdef USE_BUMPMAP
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
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yy=`#define PI 3.141592653589793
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
} // validated`,$y=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qy=`vec3 transformedNormal = objectNormal;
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
#endif`,Ky=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eS="gl_FragColor = linearToOutputTexel( gl_FragColor );",tS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nS=`#ifdef USE_ENVMAP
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
#endif`,iS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rS=`#ifdef USE_ENVMAP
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
#endif`,sS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oS=`#ifdef USE_ENVMAP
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
#endif`,aS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dS=`#ifdef USE_GRADIENTMAP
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
}`,hS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mS=`uniform bool receiveShadow;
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
#endif`,gS=`#ifdef USE_ENVMAP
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
#endif`,_S=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SS=`PhysicalMaterial material;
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
#endif`,MS=`struct PhysicalMaterial {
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
}`,ES=`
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
#endif`,wS=`#if defined( RE_IndirectDiffuse )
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
#endif`,TS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,AS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,PS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,NS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,LS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,DS=`#if defined( USE_POINTS_UV )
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
#endif`,IS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,US=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,FS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,OS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zS=`#ifdef USE_MORPHTARGETS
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
#endif`,BS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,HS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,GS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,XS=`#ifdef USE_NORMALMAP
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
#endif`,YS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$S=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ZS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,QS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lM=`float getShadowMask() {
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
}`,cM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uM=`#ifdef USE_SKINNING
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
#endif`,dM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hM=`#ifdef USE_SKINNING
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
#endif`,fM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_M=`#ifdef USE_TRANSMISSION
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
#endif`,vM=`#ifdef USE_TRANSMISSION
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const EM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wM=`uniform sampler2D t2D;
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RM=`#include <common>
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
}`,PM=`#if DEPTH_PACKING == 3200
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
}`,NM=`#define DISTANCE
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
}`,LM=`#define DISTANCE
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
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UM=`uniform float scale;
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
}`,kM=`uniform vec3 diffuse;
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
}`,FM=`#include <common>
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
}`,OM=`uniform vec3 diffuse;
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
}`,zM=`#define LAMBERT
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
}`,BM=`#define LAMBERT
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
}`,VM=`#define MATCAP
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
}`,HM=`#define MATCAP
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
}`,GM=`#define NORMAL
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
}`,jM=`#define NORMAL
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
}`,WM=`#define PHONG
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
}`,XM=`#define PHONG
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
}`,YM=`#define STANDARD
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
}`,$M=`#define STANDARD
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
}`,qM=`#define TOON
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
}`,KM=`#define TOON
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
}`,ZM=`uniform float size;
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
}`,QM=`uniform vec3 diffuse;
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
}`,JM=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:wy,alphahash_pars_fragment:Ty,alphamap_fragment:by,alphamap_pars_fragment:Ay,alphatest_fragment:Cy,alphatest_pars_fragment:Ry,aomap_fragment:Py,aomap_pars_fragment:Ny,batching_pars_vertex:Ly,batching_vertex:Dy,begin_vertex:Iy,beginnormal_vertex:Uy,bsdfs:ky,iridescence_fragment:Fy,bumpmap_pars_fragment:Oy,clipping_planes_fragment:zy,clipping_planes_pars_fragment:By,clipping_planes_pars_vertex:Vy,clipping_planes_vertex:Hy,color_fragment:Gy,color_pars_fragment:jy,color_pars_vertex:Wy,color_vertex:Xy,common:Yy,cube_uv_reflection_fragment:$y,defaultnormal_vertex:qy,displacementmap_pars_vertex:Ky,displacementmap_vertex:Zy,emissivemap_fragment:Qy,emissivemap_pars_fragment:Jy,colorspace_fragment:eS,colorspace_pars_fragment:tS,envmap_fragment:nS,envmap_common_pars_fragment:iS,envmap_pars_fragment:rS,envmap_pars_vertex:sS,envmap_physical_pars_fragment:gS,envmap_vertex:oS,fog_vertex:aS,fog_pars_vertex:lS,fog_fragment:cS,fog_pars_fragment:uS,gradientmap_pars_fragment:dS,lightmap_pars_fragment:hS,lights_lambert_fragment:fS,lights_lambert_pars_fragment:pS,lights_pars_begin:mS,lights_toon_fragment:_S,lights_toon_pars_fragment:vS,lights_phong_fragment:xS,lights_phong_pars_fragment:yS,lights_physical_fragment:SS,lights_physical_pars_fragment:MS,lights_fragment_begin:ES,lights_fragment_maps:wS,lights_fragment_end:TS,logdepthbuf_fragment:bS,logdepthbuf_pars_fragment:AS,logdepthbuf_pars_vertex:CS,logdepthbuf_vertex:RS,map_fragment:PS,map_pars_fragment:NS,map_particle_fragment:LS,map_particle_pars_fragment:DS,metalnessmap_fragment:IS,metalnessmap_pars_fragment:US,morphinstance_vertex:kS,morphcolor_vertex:FS,morphnormal_vertex:OS,morphtarget_pars_vertex:zS,morphtarget_vertex:BS,normal_fragment_begin:VS,normal_fragment_maps:HS,normal_pars_fragment:GS,normal_pars_vertex:jS,normal_vertex:WS,normalmap_pars_fragment:XS,clearcoat_normal_fragment_begin:YS,clearcoat_normal_fragment_maps:$S,clearcoat_pars_fragment:qS,iridescence_pars_fragment:KS,opaque_fragment:ZS,packing:QS,premultiplied_alpha_fragment:JS,project_vertex:eM,dithering_fragment:tM,dithering_pars_fragment:nM,roughnessmap_fragment:iM,roughnessmap_pars_fragment:rM,shadowmap_pars_fragment:sM,shadowmap_pars_vertex:oM,shadowmap_vertex:aM,shadowmask_pars_fragment:lM,skinbase_vertex:cM,skinning_pars_vertex:uM,skinning_vertex:dM,skinnormal_vertex:hM,specularmap_fragment:fM,specularmap_pars_fragment:pM,tonemapping_fragment:mM,tonemapping_pars_fragment:gM,transmission_fragment:_M,transmission_pars_fragment:vM,uv_pars_fragment:xM,uv_pars_vertex:yM,uv_vertex:SM,worldpos_vertex:MM,background_vert:EM,background_frag:wM,backgroundCube_vert:TM,backgroundCube_frag:bM,cube_vert:AM,cube_frag:CM,depth_vert:RM,depth_frag:PM,distanceRGBA_vert:NM,distanceRGBA_frag:LM,equirect_vert:DM,equirect_frag:IM,linedashed_vert:UM,linedashed_frag:kM,meshbasic_vert:FM,meshbasic_frag:OM,meshlambert_vert:zM,meshlambert_frag:BM,meshmatcap_vert:VM,meshmatcap_frag:HM,meshnormal_vert:GM,meshnormal_frag:jM,meshphong_vert:WM,meshphong_frag:XM,meshphysical_vert:YM,meshphysical_frag:$M,meshtoon_vert:qM,meshtoon_frag:KM,points_vert:ZM,points_frag:QM,shadow_vert:JM,shadow_frag:e1,sprite_vert:t1,sprite_frag:n1},Le={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Pi={basic:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new vt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Cn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Cn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new vt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Cn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Cn([Le.points,Le.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Cn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Cn([Le.common,Le.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Cn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Cn([Le.sprite,Le.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Cn([Le.common,Le.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Cn([Le.lights,Le.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Pi.physical={uniforms:Cn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const Il={r:0,b:0,g:0},ts=new Ni,i1=new Ot;function r1(s,e,t,r,o,l,u){const d=new vt(0);let h=l===!0?0:1,p,m,g=null,S=0,y=null;function w(I){let L=I.isScene===!0?I.background:null;return L&&L.isTexture&&(L=(I.backgroundBlurriness>0?t:e).get(L)),L}function T(I){let L=!1;const C=w(I);C===null?v(d,h):C&&C.isColor&&(v(C,1),L=!0);const V=s.xr.getEnvironmentBlendMode();V==="additive"?r.buffers.color.setClear(0,0,0,1,u):V==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||L)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(I,L){const C=w(L);C&&(C.isCubeTexture||C.mapping===lc)?(m===void 0&&(m=new ci(new ua(1,1,1),new kr({name:"BackgroundCubeMaterial",uniforms:lo(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(V,N,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),ts.copy(L.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),m.material.uniforms.envMap.value=C,m.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(i1.makeRotationFromEuler(ts)),m.material.toneMapped=At.getTransfer(C.colorSpace)!==It,(g!==C||S!==C.version||y!==s.toneMapping)&&(m.material.needsUpdate=!0,g=C,S=C.version,y=s.toneMapping),m.layers.enableAll(),I.unshift(m,m.geometry,m.material,0,0,null)):C&&C.isTexture&&(p===void 0&&(p=new ci(new hc(2,2),new kr({name:"BackgroundMaterial",uniforms:lo(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.toneMapped=At.getTransfer(C.colorSpace)!==It,C.matrixAutoUpdate===!0&&C.updateMatrix(),p.material.uniforms.uvTransform.value.copy(C.matrix),(g!==C||S!==C.version||y!==s.toneMapping)&&(p.material.needsUpdate=!0,g=C,S=C.version,y=s.toneMapping),p.layers.enableAll(),I.unshift(p,p.geometry,p.material,0,0,null))}function v(I,L){I.getRGB(Il,__(s)),r.buffers.color.setClear(Il.r,Il.g,Il.b,L,u)}return{getClearColor:function(){return d},setClearColor:function(I,L=1){d.set(I),h=L,v(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(I){h=I,v(d,h)},render:T,addToRenderList:M}}function s1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=S(null);let l=o,u=!1;function d(A,z,D,j,Q){let q=!1;const ee=g(j,D,z);l!==ee&&(l=ee,p(l.object)),q=y(A,j,D,Q),q&&w(A,j,D,Q),Q!==null&&e.update(Q,s.ELEMENT_ARRAY_BUFFER),(q||u)&&(u=!1,C(A,z,D,j),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function h(){return s.createVertexArray()}function p(A){return s.bindVertexArray(A)}function m(A){return s.deleteVertexArray(A)}function g(A,z,D){const j=D.wireframe===!0;let Q=r[A.id];Q===void 0&&(Q={},r[A.id]=Q);let q=Q[z.id];q===void 0&&(q={},Q[z.id]=q);let ee=q[j];return ee===void 0&&(ee=S(h()),q[j]=ee),ee}function S(A){const z=[],D=[],j=[];for(let Q=0;Q<t;Q++)z[Q]=0,D[Q]=0,j[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:j,object:A,attributes:{},index:null}}function y(A,z,D,j){const Q=l.attributes,q=z.attributes;let ee=0;const he=D.getAttributes();for(const H in he)if(he[H].location>=0){const te=Q[H];let B=q[H];if(B===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(B=A.instanceColor)),te===void 0||te.attribute!==B||B&&te.data!==B.data)return!0;ee++}return l.attributesNum!==ee||l.index!==j}function w(A,z,D,j){const Q={},q=z.attributes;let ee=0;const he=D.getAttributes();for(const H in he)if(he[H].location>=0){let te=q[H];te===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(te=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(te=A.instanceColor));const B={};B.attribute=te,te&&te.data&&(B.data=te.data),Q[H]=B,ee++}l.attributes=Q,l.attributesNum=ee,l.index=j}function T(){const A=l.newAttributes;for(let z=0,D=A.length;z<D;z++)A[z]=0}function M(A){v(A,0)}function v(A,z){const D=l.newAttributes,j=l.enabledAttributes,Q=l.attributeDivisors;D[A]=1,j[A]===0&&(s.enableVertexAttribArray(A),j[A]=1),Q[A]!==z&&(s.vertexAttribDivisor(A,z),Q[A]=z)}function I(){const A=l.newAttributes,z=l.enabledAttributes;for(let D=0,j=z.length;D<j;D++)z[D]!==A[D]&&(s.disableVertexAttribArray(D),z[D]=0)}function L(A,z,D,j,Q,q,ee){ee===!0?s.vertexAttribIPointer(A,z,D,Q,q):s.vertexAttribPointer(A,z,D,j,Q,q)}function C(A,z,D,j){T();const Q=j.attributes,q=D.getAttributes(),ee=z.defaultAttributeValues;for(const he in q){const H=q[he];if(H.location>=0){let ue=Q[he];if(ue===void 0&&(he==="instanceMatrix"&&A.instanceMatrix&&(ue=A.instanceMatrix),he==="instanceColor"&&A.instanceColor&&(ue=A.instanceColor)),ue!==void 0){const te=ue.normalized,B=ue.itemSize,re=e.get(ue);if(re===void 0)continue;const Re=re.buffer,ie=re.type,fe=re.bytesPerElement,Se=ie===s.INT||ie===s.UNSIGNED_INT||ue.gpuType===wh;if(ue.isInterleavedBufferAttribute){const se=ue.data,pe=se.stride,Me=ue.offset;if(se.isInstancedInterleavedBuffer){for(let Ce=0;Ce<H.locationSize;Ce++)v(H.location+Ce,se.meshPerAttribute);A.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ce=0;Ce<H.locationSize;Ce++)M(H.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let Ce=0;Ce<H.locationSize;Ce++)L(H.location+Ce,B/H.locationSize,ie,te,pe*fe,(Me+B/H.locationSize*Ce)*fe,Se)}else{if(ue.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)v(H.location+se,ue.meshPerAttribute);A.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let se=0;se<H.locationSize;se++)M(H.location+se);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let se=0;se<H.locationSize;se++)L(H.location+se,B/H.locationSize,ie,te,B*fe,B/H.locationSize*se*fe,Se)}}else if(ee!==void 0){const te=ee[he];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(H.location,te);break;case 3:s.vertexAttrib3fv(H.location,te);break;case 4:s.vertexAttrib4fv(H.location,te);break;default:s.vertexAttrib1fv(H.location,te)}}}}I()}function V(){O();for(const A in r){const z=r[A];for(const D in z){const j=z[D];for(const Q in j)m(j[Q].object),delete j[Q];delete z[D]}delete r[A]}}function N(A){if(r[A.id]===void 0)return;const z=r[A.id];for(const D in z){const j=z[D];for(const Q in j)m(j[Q].object),delete j[Q];delete z[D]}delete r[A.id]}function k(A){for(const z in r){const D=r[z];if(D[A.id]===void 0)continue;const j=D[A.id];for(const Q in j)m(j[Q].object),delete j[Q];delete D[A.id]}}function O(){E(),u=!0,l!==o&&(l=o,p(l.object))}function E(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:O,resetDefaultState:E,dispose:V,releaseStatesOfGeometry:N,releaseStatesOfProgram:k,initAttributes:T,enableAttribute:M,disableUnusedAttributes:I}}function o1(s,e,t){let r;function o(p){r=p}function l(p,m){s.drawArrays(r,p,m),t.update(m,r,1)}function u(p,m,g){g!==0&&(s.drawArraysInstanced(r,p,m,g),t.update(m,r,g))}function d(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,m,0,g);let y=0;for(let w=0;w<g;w++)y+=m[w];t.update(y,r,1)}function h(p,m,g,S){if(g===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let w=0;w<p.length;w++)u(p[w],m[w],S[w]);else{y.multiDrawArraysInstancedWEBGL(r,p,0,m,0,S,0,g);let w=0;for(let T=0;T<g;T++)w+=m[T]*S[T];t.update(w,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function a1(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(k){return!(k!==li&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(k){const O=k===la&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==tr&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==Qi&&!O)}function h(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const m=h(p);m!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",m,"instead."),p=m);const g=t.logarithmicDepthBuffer===!0,S=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),I=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),V=w>0,N=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:g,reverseDepthBuffer:S,maxTextures:y,maxVertexTextures:w,maxTextureSize:T,maxCubemapSize:M,maxAttributes:v,maxVertexUniforms:I,maxVaryings:L,maxFragmentUniforms:C,vertexTextures:V,maxSamples:N}}function l1(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Ki,d=new ft,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,S){const y=g.length!==0||S||r!==0||o;return o=S,r=g.length,y},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,S){t=m(g,S,0)},this.setState=function(g,S,y){const w=g.clippingPlanes,T=g.clipIntersection,M=g.clipShadows,v=s.get(g);if(!o||w===null||w.length===0||l&&!M)l?m(null):p();else{const I=l?0:r,L=I*4;let C=v.clippingState||null;h.value=C,C=m(w,S,L,y);for(let V=0;V!==L;++V)C[V]=t[V];v.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=I}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(g,S,y,w){const T=g!==null?g.length:0;let M=null;if(T!==0){if(M=h.value,w!==!0||M===null){const v=y+T*4,I=S.matrixWorldInverse;d.getNormalMatrix(I),(M===null||M.length<v)&&(M=new Float32Array(v));for(let L=0,C=y;L!==T;++L,C+=4)u.copy(g[L]).applyMatrix4(I,d),u.normal.toArray(M,C),M[C+3]=u.constant}h.value=M,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function c1(s){let e=new WeakMap;function t(u,d){return d===Gd?u.mapping=ro:d===jd&&(u.mapping=so),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Gd||d===jd)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const p=new yy(h.height);return p.fromEquirectangularTexture(s,u),e.set(u,p),u.addEventListener("dispose",o),t(p.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class S_ extends v_{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,d-=m*this.view.offsetY,h=d-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Qs=4,Ym=[.125,.215,.35,.446,.526,.582],as=20,vd=new S_,$m=new vt;let xd=null,yd=0,Sd=0,Md=!1;const ss=(1+Math.sqrt(5))/2,$s=1/ss,qm=[new Z(-ss,$s,0),new Z(ss,$s,0),new Z(-$s,0,ss),new Z($s,0,ss),new Z(0,ss,-$s),new Z(0,ss,$s),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class Km{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){xd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xd,yd,Sd),this._renderer.xr.enabled=Md,e.scissorTest=!1,Ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ro||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:la,format:li,colorSpace:co,depthBuffer:!1},o=Zm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zm(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u1(l)),this._blurMaterial=d1(l,e,t)}return o}_compileMaterial(e){const t=new ci(this._lodPlanes[0],e);this._renderer.compile(t,vd)}_sceneToCubeUV(e,t,r,o){const d=new oi(90,1,t,r),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,S=m.toneMapping;m.getClearColor($m),m.toneMapping=Dr,m.autoClear=!1;const y=new Dh({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),w=new ci(new ua,y);let T=!1;const M=e.background;M?M.isColor&&(y.color.copy(M),e.background=null,T=!0):(y.color.copy($m),T=!0);for(let v=0;v<6;v++){const I=v%3;I===0?(d.up.set(0,h[v],0),d.lookAt(p[v],0,0)):I===1?(d.up.set(0,0,h[v]),d.lookAt(0,p[v],0)):(d.up.set(0,h[v],0),d.lookAt(0,0,p[v]));const L=this._cubeSize;Ul(o,I*L,v>2?L:0,L,L),m.setRenderTarget(o),T&&m.render(w,d),m.render(e,d)}w.geometry.dispose(),w.material.dispose(),m.toneMapping=S,m.autoClear=g,e.background=M}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===ro||e.mapping===so;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qm());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new ci(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Ul(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,vd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=qm[(o-l-1)%qm.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,d){const h=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new ci(this._lodPlanes[o],p),S=p.uniforms,y=this._sizeLods[r]-1,w=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*as-1),T=l/w,M=isFinite(l)?1+Math.floor(m*T):as;M>as&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${as}`);const v=[];let I=0;for(let k=0;k<as;++k){const O=k/T,E=Math.exp(-O*O/2);v.push(E),k===0?I+=E:k<M&&(I+=2*E)}for(let k=0;k<v.length;k++)v[k]=v[k]/I;S.envMap.value=e.texture,S.samples.value=M,S.weights.value=v,S.latitudinal.value=u==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:L}=this;S.dTheta.value=w,S.mipInt.value=L-r;const C=this._sizeLods[o],V=3*C*(o>L-Qs?o-L+Qs:0),N=4*(this._cubeSize-C);Ul(t,V,N,3*C,2*C),h.setRenderTarget(t),h.render(g,vd)}}function u1(s){const e=[],t=[],r=[];let o=s;const l=s-Qs+1+Ym.length;for(let u=0;u<l;u++){const d=Math.pow(2,o);t.push(d);let h=1/d;u>s-Qs?h=Ym[u-s+Qs-1]:u===0&&(h=0),r.push(h);const p=1/(d-2),m=-p,g=1+p,S=[m,m,g,m,g,g,m,m,g,g,m,g],y=6,w=6,T=3,M=2,v=1,I=new Float32Array(T*w*y),L=new Float32Array(M*w*y),C=new Float32Array(v*w*y);for(let N=0;N<y;N++){const k=N%3*2/3-1,O=N>2?0:-1,E=[k,O,0,k+2/3,O,0,k+2/3,O+1,0,k,O,0,k+2/3,O+1,0,k,O+1,0];I.set(E,T*w*N),L.set(S,M*w*N);const A=[N,N,N,N,N,N];C.set(A,v*w*N)}const V=new Bn;V.setAttribute("position",new Ht(I,T)),V.setAttribute("uv",new Ht(L,M)),V.setAttribute("faceIndex",new Ht(C,v)),e.push(V),o>Qs&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Zm(s,e,t){const r=new cs(s,e,t);return r.texture.mapping=lc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ul(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function d1(s,e,t){const r=new Float32Array(as),o=new Z(0,1,0);return new kr({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Qm(){return new kr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Jm(){return new kr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function h1(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const h=d.mapping,p=h===Gd||h===jd,m=h===ro||h===so;if(p||m){let g=e.get(d);const S=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return t===null&&(t=new Km(s)),g=p?t.fromEquirectangular(d,g):t.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const y=d.image;return p&&y&&y.height>0||m&&y&&o(y)?(t===null&&(t=new Km(s)),g=p?t.fromEquirectangular(d):t.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",l),g.texture):null}}}return d}function o(d){let h=0;const p=6;for(let m=0;m<p;m++)d[m]!==void 0&&h++;return h===p}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function f1(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Jo("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function p1(s,e,t,r){const o={},l=new WeakMap;function u(g){const S=g.target;S.index!==null&&e.remove(S.index);for(const w in S.attributes)e.remove(S.attributes[w]);for(const w in S.morphAttributes){const T=S.morphAttributes[w];for(let M=0,v=T.length;M<v;M++)e.remove(T[M])}S.removeEventListener("dispose",u),delete o[S.id];const y=l.get(S);y&&(e.remove(y),l.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function d(g,S){return o[S.id]===!0||(S.addEventListener("dispose",u),o[S.id]=!0,t.memory.geometries++),S}function h(g){const S=g.attributes;for(const w in S)e.update(S[w],s.ARRAY_BUFFER);const y=g.morphAttributes;for(const w in y){const T=y[w];for(let M=0,v=T.length;M<v;M++)e.update(T[M],s.ARRAY_BUFFER)}}function p(g){const S=[],y=g.index,w=g.attributes.position;let T=0;if(y!==null){const I=y.array;T=y.version;for(let L=0,C=I.length;L<C;L+=3){const V=I[L+0],N=I[L+1],k=I[L+2];S.push(V,N,N,k,k,V)}}else if(w!==void 0){const I=w.array;T=w.version;for(let L=0,C=I.length/3-1;L<C;L+=3){const V=L+0,N=L+1,k=L+2;S.push(V,N,N,k,k,V)}}else return;const M=new(h_(S)?g_:m_)(S,1);M.version=T;const v=l.get(g);v&&e.remove(v),l.set(g,M)}function m(g){const S=l.get(g);if(S){const y=g.index;y!==null&&S.version<y.version&&p(g)}else p(g);return l.get(g)}return{get:d,update:h,getWireframeAttribute:m}}function m1(s,e,t){let r;function o(S){r=S}let l,u;function d(S){l=S.type,u=S.bytesPerElement}function h(S,y){s.drawElements(r,y,l,S*u),t.update(y,r,1)}function p(S,y,w){w!==0&&(s.drawElementsInstanced(r,y,l,S*u,w),t.update(y,r,w))}function m(S,y,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,l,S,0,w);let M=0;for(let v=0;v<w;v++)M+=y[v];t.update(M,r,1)}function g(S,y,w,T){if(w===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let v=0;v<S.length;v++)p(S[v]/u,y[v],T[v]);else{M.multiDrawElementsInstancedWEBGL(r,y,0,l,S,0,T,0,w);let v=0;for(let I=0;I<w;I++)v+=y[I]*T[I];t.update(v,r,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=p,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function g1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function _1(s,e,t){const r=new WeakMap,o=new $t;function l(u,d,h){const p=u.morphTargetInfluences,m=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=m!==void 0?m.length:0;let S=r.get(d);if(S===void 0||S.count!==g){let E=function(){k.dispose(),r.delete(d),d.removeEventListener("dispose",E)};S!==void 0&&S.texture.dispose();const y=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,T=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],v=d.morphAttributes.normal||[],I=d.morphAttributes.color||[];let L=0;y===!0&&(L=1),w===!0&&(L=2),T===!0&&(L=3);let C=d.attributes.position.count*L,V=1;C>e.maxTextureSize&&(V=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const N=new Float32Array(C*V*4*g),k=new f_(N,C,V,g);k.type=Qi,k.needsUpdate=!0;const O=L*4;for(let A=0;A<g;A++){const z=M[A],D=v[A],j=I[A],Q=C*V*4*A;for(let q=0;q<z.count;q++){const ee=q*O;y===!0&&(o.fromBufferAttribute(z,q),N[Q+ee+0]=o.x,N[Q+ee+1]=o.y,N[Q+ee+2]=o.z,N[Q+ee+3]=0),w===!0&&(o.fromBufferAttribute(D,q),N[Q+ee+4]=o.x,N[Q+ee+5]=o.y,N[Q+ee+6]=o.z,N[Q+ee+7]=0),T===!0&&(o.fromBufferAttribute(j,q),N[Q+ee+8]=o.x,N[Q+ee+9]=o.y,N[Q+ee+10]=o.z,N[Q+ee+11]=j.itemSize===4?o.w:1)}}S={count:g,texture:k,size:new dt(C,V)},r.set(d,S),d.addEventListener("dispose",E)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let y=0;for(let T=0;T<p.length;T++)y+=p[T];const w=d.morphTargetsRelative?1:1-y;h.getUniforms().setValue(s,"morphTargetBaseInfluence",w),h.getUniforms().setValue(s,"morphTargetInfluences",p)}h.getUniforms().setValue(s,"morphTargetsTexture",S.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",S.size)}return{update:l}}function v1(s,e,t,r){let o=new WeakMap;function l(h){const p=r.render.frame,m=h.geometry,g=e.get(h,m);if(o.get(g)!==p&&(e.update(g),o.set(g,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==p&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,p))),h.isSkinnedMesh){const S=h.skeleton;o.get(S)!==p&&(S.update(),o.set(S,p))}return g}function u(){o=new WeakMap}function d(h){const p=h.target;p.removeEventListener("dispose",d),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}class M_ extends Rn{constructor(e,t,r,o,l,u,d,h,p,m=to){if(m!==to&&m!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===to&&(r=ls),r===void 0&&m===ao&&(r=oo),super(null,o,l,u,d,h,m,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:ui,this.minFilter=h!==void 0?h:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const E_=new Rn,eg=new M_(1,1),w_=new f_,T_=new ry,b_=new x_,tg=[],ng=[],ig=new Float32Array(16),rg=new Float32Array(9),sg=new Float32Array(4);function fo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=tg[o];if(l===void 0&&(l=new Float32Array(o),tg[o]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function rn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function sn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function fc(s,e){let t=ng[e];t===void 0&&(t=new Int32Array(e),ng[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function x1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function y1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2fv(this.addr,e),sn(t,e)}}function S1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;s.uniform3fv(this.addr,e),sn(t,e)}}function M1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4fv(this.addr,e),sn(t,e)}}function E1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;sg.set(r),s.uniformMatrix2fv(this.addr,!1,sg),sn(t,r)}}function w1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;rg.set(r),s.uniformMatrix3fv(this.addr,!1,rg),sn(t,r)}}function T1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;ig.set(r),s.uniformMatrix4fv(this.addr,!1,ig),sn(t,r)}}function b1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function A1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2iv(this.addr,e),sn(t,e)}}function C1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3iv(this.addr,e),sn(t,e)}}function R1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4iv(this.addr,e),sn(t,e)}}function P1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function N1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2uiv(this.addr,e),sn(t,e)}}function L1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3uiv(this.addr,e),sn(t,e)}}function D1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4uiv(this.addr,e),sn(t,e)}}function I1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(eg.compareFunction=d_,l=eg):l=E_,t.setTexture2D(e||l,o)}function U1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||T_,o)}function k1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||b_,o)}function F1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||w_,o)}function O1(s){switch(s){case 5126:return x1;case 35664:return y1;case 35665:return S1;case 35666:return M1;case 35674:return E1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return b1;case 35667:case 35671:return A1;case 35668:case 35672:return C1;case 35669:case 35673:return R1;case 5125:return P1;case 36294:return N1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return F1}}function z1(s,e){s.uniform1fv(this.addr,e)}function B1(s,e){const t=fo(e,this.size,2);s.uniform2fv(this.addr,t)}function V1(s,e){const t=fo(e,this.size,3);s.uniform3fv(this.addr,t)}function H1(s,e){const t=fo(e,this.size,4);s.uniform4fv(this.addr,t)}function G1(s,e){const t=fo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function j1(s,e){const t=fo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function W1(s,e){const t=fo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function X1(s,e){s.uniform1iv(this.addr,e)}function Y1(s,e){s.uniform2iv(this.addr,e)}function $1(s,e){s.uniform3iv(this.addr,e)}function q1(s,e){s.uniform4iv(this.addr,e)}function K1(s,e){s.uniform1uiv(this.addr,e)}function Z1(s,e){s.uniform2uiv(this.addr,e)}function Q1(s,e){s.uniform3uiv(this.addr,e)}function J1(s,e){s.uniform4uiv(this.addr,e)}function eE(s,e,t){const r=this.cache,o=e.length,l=fc(t,o);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||E_,l[u])}function tE(s,e,t){const r=this.cache,o=e.length,l=fc(t,o);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||T_,l[u])}function nE(s,e,t){const r=this.cache,o=e.length,l=fc(t,o);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||b_,l[u])}function iE(s,e,t){const r=this.cache,o=e.length,l=fc(t,o);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||w_,l[u])}function rE(s){switch(s){case 5126:return z1;case 35664:return B1;case 35665:return V1;case 35666:return H1;case 35674:return G1;case 35675:return j1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return Y1;case 35668:case 35672:return $1;case 35669:case 35673:return q1;case 5125:return K1;case 36294:return Z1;case 36295:return Q1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return eE;case 35679:case 36299:case 36307:return tE;case 35680:case 36300:case 36308:case 36293:return nE;case 36289:case 36303:case 36311:case 36292:return iE}}class sE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=O1(t.type)}}class oE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rE(t.type)}}class aE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const Ed=/(\w+)(\])?(\[|\.)?/g;function og(s,e){s.seq.push(e),s.map[e.id]=e}function lE(s,e,t){const r=s.name,o=r.length;for(Ed.lastIndex=0;;){const l=Ed.exec(r),u=Ed.lastIndex;let d=l[1];const h=l[2]==="]",p=l[3];if(h&&(d=d|0),p===void 0||p==="["&&u+2===o){og(t,p===void 0?new sE(d,s,e):new oE(d,s,e));break}else{let g=t.map[d];g===void 0&&(g=new aE(d),og(t,g)),t=g}}}class Yl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);lE(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function ag(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const cE=37297;let uE=0;function dE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const lg=new ft;function hE(s){At._getMatrix(lg,At.workingColorSpace,s);const e=`mat3( ${lg.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case cc:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function cg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+dE(s.getShaderSource(e),u)}else return o}function fE(s,e){const t=hE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pE(s,e){let t;switch(e){case gx:t="Linear";break;case _x:t="Reinhard";break;case vx:t="Cineon";break;case Zg:t="ACESFilmic";break;case yx:t="AgX";break;case Sx:t="Neutral";break;case xx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const kl=new Z;function mE(){At.getLuminanceCoefficients(kl);const s=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function _E(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function vE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function ea(s){return s!==""}function ug(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xE=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(s){return s.replace(xE,SE)}const yE=new Map;function SE(s,e){let t=pt[e];if(t===void 0){const r=yE.get(e);if(r!==void 0)t=pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return _h(t)}const ME=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hg(s){return s.replace(ME,EE)}function EE(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function fg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function wE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===qg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===qv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qi&&(e="SHADOWMAP_TYPE_VSM"),e}function TE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ro:case so:e="ENVMAP_TYPE_CUBE";break;case lc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case so:e="ENVMAP_MODE_REFRACTION";break}return e}function AE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Kg:e="ENVMAP_BLENDING_MULTIPLY";break;case px:e="ENVMAP_BLENDING_MIX";break;case mx:e="ENVMAP_BLENDING_ADD";break}return e}function CE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function RE(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=wE(t),p=TE(t),m=bE(t),g=AE(t),S=CE(t),y=gE(t),w=_E(l),T=o.createProgram();let M,v,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(ea).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(ea).join(`
`),v.length>0&&(v+=`
`)):(M=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),v=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dr?"#define TONE_MAPPING":"",t.toneMapping!==Dr?pt.tonemapping_pars_fragment:"",t.toneMapping!==Dr?pE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,fE("linearToOutputTexel",t.outputColorSpace),mE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),u=_h(u),u=ug(u,t),u=dg(u,t),d=_h(d),d=ug(d,t),d=dg(d,t),u=hg(u),d=hg(d),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===Tm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const L=I+M+u,C=I+v+d,V=ag(o,o.VERTEX_SHADER,L),N=ag(o,o.FRAGMENT_SHADER,C);o.attachShader(T,V),o.attachShader(T,N),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function k(z){if(s.debug.checkShaderErrors){const D=o.getProgramInfoLog(T).trim(),j=o.getShaderInfoLog(V).trim(),Q=o.getShaderInfoLog(N).trim();let q=!0,ee=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,T,V,N);else{const he=cg(o,V,"vertex"),H=cg(o,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+D+`
`+he+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(j===""||Q==="")&&(ee=!1);ee&&(z.diagnostics={runnable:q,programLog:D,vertexShader:{log:j,prefix:M},fragmentShader:{log:Q,prefix:v}})}o.deleteShader(V),o.deleteShader(N),O=new Yl(o,T),E=vE(o,T)}let O;this.getUniforms=function(){return O===void 0&&k(this),O};let E;this.getAttributes=function(){return E===void 0&&k(this),E};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=o.getProgramParameter(T,cE)),A},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uE++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=V,this.fragmentShader=N,this}let PE=0;class NE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new LE(e),t.set(e,r)),r}}class LE{constructor(e){this.id=PE++,this.code=e,this.usedTimes=0}}function DE(s,e,t,r,o,l,u){const d=new Lh,h=new NE,p=new Set,m=[],g=o.logarithmicDepthBuffer,S=o.vertexTextures;let y=o.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(E){return p.add(E),E===0?"uv":`uv${E}`}function M(E,A,z,D,j){const Q=D.fog,q=j.geometry,ee=E.isMeshStandardMaterial?D.environment:null,he=(E.isMeshStandardMaterial?t:e).get(E.envMap||ee),H=he&&he.mapping===lc?he.image.height:null,ue=w[E.type];E.precision!==null&&(y=o.getMaxPrecision(E.precision),y!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",y,"instead."));const te=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,B=te!==void 0?te.length:0;let re=0;q.morphAttributes.position!==void 0&&(re=1),q.morphAttributes.normal!==void 0&&(re=2),q.morphAttributes.color!==void 0&&(re=3);let Re,ie,fe,Se;if(ue){const wt=Pi[ue];Re=wt.vertexShader,ie=wt.fragmentShader}else Re=E.vertexShader,ie=E.fragmentShader,h.update(E),fe=h.getVertexShaderID(E),Se=h.getFragmentShaderID(E);const se=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),Me=j.isInstancedMesh===!0,Ce=j.isBatchedMesh===!0,st=!!E.map,tt=!!E.matcap,Ze=!!he,Y=!!E.aoMap,Gt=!!E.lightMap,ct=!!E.bumpMap,ht=!!E.normalMap,Ke=!!E.displacementMap,Et=!!E.emissiveMap,He=!!E.metalnessMap,U=!!E.roughnessMap,R=E.anisotropy>0,oe=E.clearcoat>0,_e=E.dispersion>0,xe=E.iridescence>0,me=E.sheen>0,We=E.transmission>0,Pe=R&&!!E.anisotropyMap,Fe=oe&&!!E.clearcoatMap,mt=oe&&!!E.clearcoatNormalMap,we=oe&&!!E.clearcoatRoughnessMap,ze=xe&&!!E.iridescenceMap,et=xe&&!!E.iridescenceThicknessMap,nt=me&&!!E.sheenColorMap,Be=me&&!!E.sheenRoughnessMap,gt=!!E.specularMap,at=!!E.specularColorMap,Lt=!!E.specularIntensityMap,X=We&&!!E.transmissionMap,Ne=We&&!!E.thicknessMap,de=!!E.gradientMap,ge=!!E.alphaMap,Ie=E.alphaTest>0,De=!!E.alphaHash,lt=!!E.extensions;let zt=Dr;E.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(zt=s.toneMapping);const Qt={shaderID:ue,shaderType:E.type,shaderName:E.name,vertexShader:Re,fragmentShader:ie,defines:E.defines,customVertexShaderID:fe,customFragmentShaderID:Se,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:y,batching:Ce,batchingColor:Ce&&j._colorsTexture!==null,instancing:Me,instancingColor:Me&&j.instanceColor!==null,instancingMorph:Me&&j.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:co,alphaToCoverage:!!E.alphaToCoverage,map:st,matcap:tt,envMap:Ze,envMapMode:Ze&&he.mapping,envMapCubeUVHeight:H,aoMap:Y,lightMap:Gt,bumpMap:ct,normalMap:ht,displacementMap:S&&Ke,emissiveMap:Et,normalMapObjectSpace:ht&&E.normalMapType===bx,normalMapTangentSpace:ht&&E.normalMapType===u_,metalnessMap:He,roughnessMap:U,anisotropy:R,anisotropyMap:Pe,clearcoat:oe,clearcoatMap:Fe,clearcoatNormalMap:mt,clearcoatRoughnessMap:we,dispersion:_e,iridescence:xe,iridescenceMap:ze,iridescenceThicknessMap:et,sheen:me,sheenColorMap:nt,sheenRoughnessMap:Be,specularMap:gt,specularColorMap:at,specularIntensityMap:Lt,transmission:We,transmissionMap:X,thicknessMap:Ne,gradientMap:de,opaque:E.transparent===!1&&E.blending===eo&&E.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ie,alphaHash:De,combine:E.combine,mapUv:st&&T(E.map.channel),aoMapUv:Y&&T(E.aoMap.channel),lightMapUv:Gt&&T(E.lightMap.channel),bumpMapUv:ct&&T(E.bumpMap.channel),normalMapUv:ht&&T(E.normalMap.channel),displacementMapUv:Ke&&T(E.displacementMap.channel),emissiveMapUv:Et&&T(E.emissiveMap.channel),metalnessMapUv:He&&T(E.metalnessMap.channel),roughnessMapUv:U&&T(E.roughnessMap.channel),anisotropyMapUv:Pe&&T(E.anisotropyMap.channel),clearcoatMapUv:Fe&&T(E.clearcoatMap.channel),clearcoatNormalMapUv:mt&&T(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&T(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&T(E.iridescenceMap.channel),iridescenceThicknessMapUv:et&&T(E.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&T(E.sheenColorMap.channel),sheenRoughnessMapUv:Be&&T(E.sheenRoughnessMap.channel),specularMapUv:gt&&T(E.specularMap.channel),specularColorMapUv:at&&T(E.specularColorMap.channel),specularIntensityMapUv:Lt&&T(E.specularIntensityMap.channel),transmissionMapUv:X&&T(E.transmissionMap.channel),thicknessMapUv:Ne&&T(E.thicknessMap.channel),alphaMapUv:ge&&T(E.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ht||R),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!q.attributes.uv&&(st||ge),fog:!!Q,useFog:E.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:pe,skinning:j.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:re,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:zt,decodeVideoTexture:st&&E.map.isVideoTexture===!0&&At.getTransfer(E.map.colorSpace)===It,decodeVideoTextureEmissive:Et&&E.emissiveMap.isVideoTexture===!0&&At.getTransfer(E.emissiveMap.colorSpace)===It,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ai,flipSided:E.side===zn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:lt&&E.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&E.extensions.multiDraw===!0||Ce)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Qt.vertexUv1s=p.has(1),Qt.vertexUv2s=p.has(2),Qt.vertexUv3s=p.has(3),p.clear(),Qt}function v(E){const A=[];if(E.shaderID?A.push(E.shaderID):(A.push(E.customVertexShaderID),A.push(E.customFragmentShaderID)),E.defines!==void 0)for(const z in E.defines)A.push(z),A.push(E.defines[z]);return E.isRawShaderMaterial===!1&&(I(A,E),L(A,E),A.push(s.outputColorSpace)),A.push(E.customProgramCacheKey),A.join()}function I(E,A){E.push(A.precision),E.push(A.outputColorSpace),E.push(A.envMapMode),E.push(A.envMapCubeUVHeight),E.push(A.mapUv),E.push(A.alphaMapUv),E.push(A.lightMapUv),E.push(A.aoMapUv),E.push(A.bumpMapUv),E.push(A.normalMapUv),E.push(A.displacementMapUv),E.push(A.emissiveMapUv),E.push(A.metalnessMapUv),E.push(A.roughnessMapUv),E.push(A.anisotropyMapUv),E.push(A.clearcoatMapUv),E.push(A.clearcoatNormalMapUv),E.push(A.clearcoatRoughnessMapUv),E.push(A.iridescenceMapUv),E.push(A.iridescenceThicknessMapUv),E.push(A.sheenColorMapUv),E.push(A.sheenRoughnessMapUv),E.push(A.specularMapUv),E.push(A.specularColorMapUv),E.push(A.specularIntensityMapUv),E.push(A.transmissionMapUv),E.push(A.thicknessMapUv),E.push(A.combine),E.push(A.fogExp2),E.push(A.sizeAttenuation),E.push(A.morphTargetsCount),E.push(A.morphAttributeCount),E.push(A.numDirLights),E.push(A.numPointLights),E.push(A.numSpotLights),E.push(A.numSpotLightMaps),E.push(A.numHemiLights),E.push(A.numRectAreaLights),E.push(A.numDirLightShadows),E.push(A.numPointLightShadows),E.push(A.numSpotLightShadows),E.push(A.numSpotLightShadowsWithMaps),E.push(A.numLightProbes),E.push(A.shadowMapType),E.push(A.toneMapping),E.push(A.numClippingPlanes),E.push(A.numClipIntersection),E.push(A.depthPacking)}function L(E,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),E.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),E.push(d.mask)}function C(E){const A=w[E.type];let z;if(A){const D=Pi[A];z=gy.clone(D.uniforms)}else z=E.uniforms;return z}function V(E,A){let z;for(let D=0,j=m.length;D<j;D++){const Q=m[D];if(Q.cacheKey===A){z=Q,++z.usedTimes;break}}return z===void 0&&(z=new RE(s,A,E,l),m.push(z)),z}function N(E){if(--E.usedTimes===0){const A=m.indexOf(E);m[A]=m[m.length-1],m.pop(),E.destroy()}}function k(E){h.remove(E)}function O(){h.dispose()}return{getParameters:M,getProgramCacheKey:v,getUniforms:C,acquireProgram:V,releaseProgram:N,releaseShaderCache:k,programs:m,dispose:O}}function IE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,h){s.get(u)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function UE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function pg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function mg(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(g,S,y,w,T,M){let v=s[e];return v===void 0?(v={id:g.id,object:g,geometry:S,material:y,groupOrder:w,renderOrder:g.renderOrder,z:T,group:M},s[e]=v):(v.id=g.id,v.object=g,v.geometry=S,v.material=y,v.groupOrder=w,v.renderOrder=g.renderOrder,v.z=T,v.group=M),e++,v}function d(g,S,y,w,T,M){const v=u(g,S,y,w,T,M);y.transmission>0?r.push(v):y.transparent===!0?o.push(v):t.push(v)}function h(g,S,y,w,T,M){const v=u(g,S,y,w,T,M);y.transmission>0?r.unshift(v):y.transparent===!0?o.unshift(v):t.unshift(v)}function p(g,S){t.length>1&&t.sort(g||UE),r.length>1&&r.sort(S||pg),o.length>1&&o.sort(S||pg)}function m(){for(let g=e,S=s.length;g<S;g++){const y=s[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:h,finish:m,sort:p}}function kE(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new mg,s.set(r,[u])):o>=l.length?(u=new mg,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function FE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new vt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return s[e.id]=t,t}}}function OE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let zE=0;function BE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function VE(s){const e=new FE,t=OE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new Z);const o=new Z,l=new Ot,u=new Ot;function d(p){let m=0,g=0,S=0;for(let E=0;E<9;E++)r.probe[E].set(0,0,0);let y=0,w=0,T=0,M=0,v=0,I=0,L=0,C=0,V=0,N=0,k=0;p.sort(BE);for(let E=0,A=p.length;E<A;E++){const z=p[E],D=z.color,j=z.intensity,Q=z.distance,q=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)m+=D.r*j,g+=D.g*j,S+=D.b*j;else if(z.isLightProbe){for(let ee=0;ee<9;ee++)r.probe[ee].addScaledVector(z.sh.coefficients[ee],j);k++}else if(z.isDirectionalLight){const ee=e.get(z);if(ee.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const he=z.shadow,H=t.get(z);H.shadowIntensity=he.intensity,H.shadowBias=he.bias,H.shadowNormalBias=he.normalBias,H.shadowRadius=he.radius,H.shadowMapSize=he.mapSize,r.directionalShadow[y]=H,r.directionalShadowMap[y]=q,r.directionalShadowMatrix[y]=z.shadow.matrix,I++}r.directional[y]=ee,y++}else if(z.isSpotLight){const ee=e.get(z);ee.position.setFromMatrixPosition(z.matrixWorld),ee.color.copy(D).multiplyScalar(j),ee.distance=Q,ee.coneCos=Math.cos(z.angle),ee.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ee.decay=z.decay,r.spot[T]=ee;const he=z.shadow;if(z.map&&(r.spotLightMap[V]=z.map,V++,he.updateMatrices(z),z.castShadow&&N++),r.spotLightMatrix[T]=he.matrix,z.castShadow){const H=t.get(z);H.shadowIntensity=he.intensity,H.shadowBias=he.bias,H.shadowNormalBias=he.normalBias,H.shadowRadius=he.radius,H.shadowMapSize=he.mapSize,r.spotShadow[T]=H,r.spotShadowMap[T]=q,C++}T++}else if(z.isRectAreaLight){const ee=e.get(z);ee.color.copy(D).multiplyScalar(j),ee.halfWidth.set(z.width*.5,0,0),ee.halfHeight.set(0,z.height*.5,0),r.rectArea[M]=ee,M++}else if(z.isPointLight){const ee=e.get(z);if(ee.color.copy(z.color).multiplyScalar(z.intensity),ee.distance=z.distance,ee.decay=z.decay,z.castShadow){const he=z.shadow,H=t.get(z);H.shadowIntensity=he.intensity,H.shadowBias=he.bias,H.shadowNormalBias=he.normalBias,H.shadowRadius=he.radius,H.shadowMapSize=he.mapSize,H.shadowCameraNear=he.camera.near,H.shadowCameraFar=he.camera.far,r.pointShadow[w]=H,r.pointShadowMap[w]=q,r.pointShadowMatrix[w]=z.shadow.matrix,L++}r.point[w]=ee,w++}else if(z.isHemisphereLight){const ee=e.get(z);ee.skyColor.copy(z.color).multiplyScalar(j),ee.groundColor.copy(z.groundColor).multiplyScalar(j),r.hemi[v]=ee,v++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=g,r.ambient[2]=S;const O=r.hash;(O.directionalLength!==y||O.pointLength!==w||O.spotLength!==T||O.rectAreaLength!==M||O.hemiLength!==v||O.numDirectionalShadows!==I||O.numPointShadows!==L||O.numSpotShadows!==C||O.numSpotMaps!==V||O.numLightProbes!==k)&&(r.directional.length=y,r.spot.length=T,r.rectArea.length=M,r.point.length=w,r.hemi.length=v,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=C+V-N,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=k,O.directionalLength=y,O.pointLength=w,O.spotLength=T,O.rectAreaLength=M,O.hemiLength=v,O.numDirectionalShadows=I,O.numPointShadows=L,O.numSpotShadows=C,O.numSpotMaps=V,O.numLightProbes=k,r.version=zE++)}function h(p,m){let g=0,S=0,y=0,w=0,T=0;const M=m.matrixWorldInverse;for(let v=0,I=p.length;v<I;v++){const L=p[v];if(L.isDirectionalLight){const C=r.directional[g];C.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(M),g++}else if(L.isSpotLight){const C=r.spot[y];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),C.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(M),y++}else if(L.isRectAreaLight){const C=r.rectArea[w];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),u.identity(),l.copy(L.matrixWorld),l.premultiply(M),u.extractRotation(l),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),C.halfWidth.applyMatrix4(u),C.halfHeight.applyMatrix4(u),w++}else if(L.isPointLight){const C=r.point[S];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),S++}else if(L.isHemisphereLight){const C=r.hemi[T];C.direction.setFromMatrixPosition(L.matrixWorld),C.direction.transformDirection(M),T++}}}return{setup:d,setupView:h,state:r}}function gg(s){const e=new VE(s),t=[],r=[];function o(m){p.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function u(m){r.push(m)}function d(){e.setup(t)}function h(m){e.setupView(t,m)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function HE(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new gg(s),e.set(o,[d])):l>=u.length?(d=new gg(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class GE extends ho{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jE extends ho{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const WE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XE=`uniform sampler2D shadow_pass;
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
}`;function YE(s,e,t){let r=new Ih;const o=new dt,l=new dt,u=new $t,d=new GE({depthPacking:Tx}),h=new jE,p={},m=t.maxTextureSize,g={[Ir]:zn,[zn]:Ir,[ai]:ai},S=new kr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:WE,fragmentShader:XE}),y=S.clone();y.defines.HORIZONTAL_PASS=1;const w=new Bn;w.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new ci(w,S),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qg;let v=this.type;this.render=function(N,k,O){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||N.length===0)return;const E=s.getRenderTarget(),A=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Lr),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const j=v!==qi&&this.type===qi,Q=v===qi&&this.type!==qi;for(let q=0,ee=N.length;q<ee;q++){const he=N[q],H=he.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const ue=H.getFrameExtents();if(o.multiply(ue),l.copy(H.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/ue.x),o.x=l.x*ue.x,H.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/ue.y),o.y=l.y*ue.y,H.mapSize.y=l.y)),H.map===null||j===!0||Q===!0){const B=this.type!==qi?{minFilter:ui,magFilter:ui}:{};H.map!==null&&H.map.dispose(),H.map=new cs(o.x,o.y,B),H.map.texture.name=he.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const te=H.getViewportCount();for(let B=0;B<te;B++){const re=H.getViewport(B);u.set(l.x*re.x,l.y*re.y,l.x*re.z,l.y*re.w),D.viewport(u),H.updateMatrices(he,B),r=H.getFrustum(),C(k,O,H.camera,he,this.type)}H.isPointLightShadow!==!0&&this.type===qi&&I(H,O),H.needsUpdate=!1}v=this.type,M.needsUpdate=!1,s.setRenderTarget(E,A,z)};function I(N,k){const O=e.update(T);S.defines.VSM_SAMPLES!==N.blurSamples&&(S.defines.VSM_SAMPLES=N.blurSamples,y.defines.VSM_SAMPLES=N.blurSamples,S.needsUpdate=!0,y.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new cs(o.x,o.y)),S.uniforms.shadow_pass.value=N.map.texture,S.uniforms.resolution.value=N.mapSize,S.uniforms.radius.value=N.radius,s.setRenderTarget(N.mapPass),s.clear(),s.renderBufferDirect(k,null,O,S,T,null),y.uniforms.shadow_pass.value=N.mapPass.texture,y.uniforms.resolution.value=N.mapSize,y.uniforms.radius.value=N.radius,s.setRenderTarget(N.map),s.clear(),s.renderBufferDirect(k,null,O,y,T,null)}function L(N,k,O,E){let A=null;const z=O.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(z!==void 0)A=z;else if(A=O.isPointLight===!0?h:d,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const D=A.uuid,j=k.uuid;let Q=p[D];Q===void 0&&(Q={},p[D]=Q);let q=Q[j];q===void 0&&(q=A.clone(),Q[j]=q,k.addEventListener("dispose",V)),A=q}if(A.visible=k.visible,A.wireframe=k.wireframe,E===qi?A.side=k.shadowSide!==null?k.shadowSide:k.side:A.side=k.shadowSide!==null?k.shadowSide:g[k.side],A.alphaMap=k.alphaMap,A.alphaTest=k.alphaTest,A.map=k.map,A.clipShadows=k.clipShadows,A.clippingPlanes=k.clippingPlanes,A.clipIntersection=k.clipIntersection,A.displacementMap=k.displacementMap,A.displacementScale=k.displacementScale,A.displacementBias=k.displacementBias,A.wireframeLinewidth=k.wireframeLinewidth,A.linewidth=k.linewidth,O.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const D=s.properties.get(A);D.light=O}return A}function C(N,k,O,E,A){if(N.visible===!1)return;if(N.layers.test(k.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&A===qi)&&(!N.frustumCulled||r.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,N.matrixWorld);const j=e.update(N),Q=N.material;if(Array.isArray(Q)){const q=j.groups;for(let ee=0,he=q.length;ee<he;ee++){const H=q[ee],ue=Q[H.materialIndex];if(ue&&ue.visible){const te=L(N,ue,E,A);N.onBeforeShadow(s,N,k,O,j,te,H),s.renderBufferDirect(O,null,j,te,N,H),N.onAfterShadow(s,N,k,O,j,te,H)}}}else if(Q.visible){const q=L(N,Q,E,A);N.onBeforeShadow(s,N,k,O,j,q,null),s.renderBufferDirect(O,null,j,q,N,null),N.onAfterShadow(s,N,k,O,j,q,null)}}const D=N.children;for(let j=0,Q=D.length;j<Q;j++)C(D[j],k,O,E,A)}function V(N){N.target.removeEventListener("dispose",V);for(const O in p){const E=p[O],A=N.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}const $E={[kd]:Fd,[Od]:Vd,[zd]:Hd,[io]:Bd,[Fd]:kd,[Vd]:Od,[Hd]:zd,[Bd]:io};function qE(s,e){function t(){let X=!1;const Ne=new $t;let de=null;const ge=new $t(0,0,0,0);return{setMask:function(Ie){de!==Ie&&!X&&(s.colorMask(Ie,Ie,Ie,Ie),de=Ie)},setLocked:function(Ie){X=Ie},setClear:function(Ie,De,lt,zt,Qt){Qt===!0&&(Ie*=zt,De*=zt,lt*=zt),Ne.set(Ie,De,lt,zt),ge.equals(Ne)===!1&&(s.clearColor(Ie,De,lt,zt),ge.copy(Ne))},reset:function(){X=!1,de=null,ge.set(-1,0,0,0)}}}function r(){let X=!1,Ne=!1,de=null,ge=null,Ie=null;return{setReversed:function(De){if(Ne!==De){const lt=e.get("EXT_clip_control");Ne?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT);const zt=Ie;Ie=null,this.setClear(zt)}Ne=De},getReversed:function(){return Ne},setTest:function(De){De?se(s.DEPTH_TEST):pe(s.DEPTH_TEST)},setMask:function(De){de!==De&&!X&&(s.depthMask(De),de=De)},setFunc:function(De){if(Ne&&(De=$E[De]),ge!==De){switch(De){case kd:s.depthFunc(s.NEVER);break;case Fd:s.depthFunc(s.ALWAYS);break;case Od:s.depthFunc(s.LESS);break;case io:s.depthFunc(s.LEQUAL);break;case zd:s.depthFunc(s.EQUAL);break;case Bd:s.depthFunc(s.GEQUAL);break;case Vd:s.depthFunc(s.GREATER);break;case Hd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=De}},setLocked:function(De){X=De},setClear:function(De){Ie!==De&&(Ne&&(De=1-De),s.clearDepth(De),Ie=De)},reset:function(){X=!1,de=null,ge=null,Ie=null,Ne=!1}}}function o(){let X=!1,Ne=null,de=null,ge=null,Ie=null,De=null,lt=null,zt=null,Qt=null;return{setTest:function(wt){X||(wt?se(s.STENCIL_TEST):pe(s.STENCIL_TEST))},setMask:function(wt){Ne!==wt&&!X&&(s.stencilMask(wt),Ne=wt)},setFunc:function(wt,Pn,Mn){(de!==wt||ge!==Pn||Ie!==Mn)&&(s.stencilFunc(wt,Pn,Mn),de=wt,ge=Pn,Ie=Mn)},setOp:function(wt,Pn,Mn){(De!==wt||lt!==Pn||zt!==Mn)&&(s.stencilOp(wt,Pn,Mn),De=wt,lt=Pn,zt=Mn)},setLocked:function(wt){X=wt},setClear:function(wt){Qt!==wt&&(s.clearStencil(wt),Qt=wt)},reset:function(){X=!1,Ne=null,de=null,ge=null,Ie=null,De=null,lt=null,zt=null,Qt=null}}}const l=new t,u=new r,d=new o,h=new WeakMap,p=new WeakMap;let m={},g={},S=new WeakMap,y=[],w=null,T=!1,M=null,v=null,I=null,L=null,C=null,V=null,N=null,k=new vt(0,0,0),O=0,E=!1,A=null,z=null,D=null,j=null,Q=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ee=!1,he=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(H)[1]),ee=he>=1):H.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),ee=he>=2);let ue=null,te={};const B=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),Re=new $t().fromArray(B),ie=new $t().fromArray(re);function fe(X,Ne,de,ge){const Ie=new Uint8Array(4),De=s.createTexture();s.bindTexture(X,De),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let lt=0;lt<de;lt++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Ne,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,Ie):s.texImage2D(Ne+lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ie);return De}const Se={};Se[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),se(s.DEPTH_TEST),u.setFunc(io),ct(!1),ht(xm),se(s.CULL_FACE),Y(Lr);function se(X){m[X]!==!0&&(s.enable(X),m[X]=!0)}function pe(X){m[X]!==!1&&(s.disable(X),m[X]=!1)}function Me(X,Ne){return g[X]!==Ne?(s.bindFramebuffer(X,Ne),g[X]=Ne,X===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Ne),X===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Ce(X,Ne){let de=y,ge=!1;if(X){de=S.get(Ne),de===void 0&&(de=[],S.set(Ne,de));const Ie=X.textures;if(de.length!==Ie.length||de[0]!==s.COLOR_ATTACHMENT0){for(let De=0,lt=Ie.length;De<lt;De++)de[De]=s.COLOR_ATTACHMENT0+De;de.length=Ie.length,ge=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,ge=!0);ge&&s.drawBuffers(de)}function st(X){return w!==X?(s.useProgram(X),w=X,!0):!1}const tt={[os]:s.FUNC_ADD,[Zv]:s.FUNC_SUBTRACT,[Qv]:s.FUNC_REVERSE_SUBTRACT};tt[Jv]=s.MIN,tt[ex]=s.MAX;const Ze={[tx]:s.ZERO,[nx]:s.ONE,[ix]:s.SRC_COLOR,[Id]:s.SRC_ALPHA,[cx]:s.SRC_ALPHA_SATURATE,[ax]:s.DST_COLOR,[sx]:s.DST_ALPHA,[rx]:s.ONE_MINUS_SRC_COLOR,[Ud]:s.ONE_MINUS_SRC_ALPHA,[lx]:s.ONE_MINUS_DST_COLOR,[ox]:s.ONE_MINUS_DST_ALPHA,[ux]:s.CONSTANT_COLOR,[dx]:s.ONE_MINUS_CONSTANT_COLOR,[hx]:s.CONSTANT_ALPHA,[fx]:s.ONE_MINUS_CONSTANT_ALPHA};function Y(X,Ne,de,ge,Ie,De,lt,zt,Qt,wt){if(X===Lr){T===!0&&(pe(s.BLEND),T=!1);return}if(T===!1&&(se(s.BLEND),T=!0),X!==Kv){if(X!==M||wt!==E){if((v!==os||C!==os)&&(s.blendEquation(s.FUNC_ADD),v=os,C=os),wt)switch(X){case eo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ym:s.blendFunc(s.ONE,s.ONE);break;case Sm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case eo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ym:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Sm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}I=null,L=null,V=null,N=null,k.set(0,0,0),O=0,M=X,E=wt}return}Ie=Ie||Ne,De=De||de,lt=lt||ge,(Ne!==v||Ie!==C)&&(s.blendEquationSeparate(tt[Ne],tt[Ie]),v=Ne,C=Ie),(de!==I||ge!==L||De!==V||lt!==N)&&(s.blendFuncSeparate(Ze[de],Ze[ge],Ze[De],Ze[lt]),I=de,L=ge,V=De,N=lt),(zt.equals(k)===!1||Qt!==O)&&(s.blendColor(zt.r,zt.g,zt.b,Qt),k.copy(zt),O=Qt),M=X,E=!1}function Gt(X,Ne){X.side===ai?pe(s.CULL_FACE):se(s.CULL_FACE);let de=X.side===zn;Ne&&(de=!de),ct(de),X.blending===eo&&X.transparent===!1?Y(Lr):Y(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),u.setFunc(X.depthFunc),u.setTest(X.depthTest),u.setMask(X.depthWrite),l.setMask(X.colorWrite);const ge=X.stencilWrite;d.setTest(ge),ge&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Et(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(X){A!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),A=X)}function ht(X){X!==Yv?(se(s.CULL_FACE),X!==z&&(X===xm?s.cullFace(s.BACK):X===$v?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pe(s.CULL_FACE),z=X}function Ke(X){X!==D&&(ee&&s.lineWidth(X),D=X)}function Et(X,Ne,de){X?(se(s.POLYGON_OFFSET_FILL),(j!==Ne||Q!==de)&&(s.polygonOffset(Ne,de),j=Ne,Q=de)):pe(s.POLYGON_OFFSET_FILL)}function He(X){X?se(s.SCISSOR_TEST):pe(s.SCISSOR_TEST)}function U(X){X===void 0&&(X=s.TEXTURE0+q-1),ue!==X&&(s.activeTexture(X),ue=X)}function R(X,Ne,de){de===void 0&&(ue===null?de=s.TEXTURE0+q-1:de=ue);let ge=te[de];ge===void 0&&(ge={type:void 0,texture:void 0},te[de]=ge),(ge.type!==X||ge.texture!==Ne)&&(ue!==de&&(s.activeTexture(de),ue=de),s.bindTexture(X,Ne||Se[X]),ge.type=X,ge.texture=Ne)}function oe(){const X=te[ue];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function _e(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function We(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function we(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ze(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(X){Re.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),Re.copy(X))}function Be(X){ie.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),ie.copy(X))}function gt(X,Ne){let de=p.get(Ne);de===void 0&&(de=new WeakMap,p.set(Ne,de));let ge=de.get(X);ge===void 0&&(ge=s.getUniformBlockIndex(Ne,X.name),de.set(X,ge))}function at(X,Ne){const ge=p.get(Ne).get(X);h.get(Ne)!==ge&&(s.uniformBlockBinding(Ne,ge,X.__bindingPointIndex),h.set(Ne,ge))}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},ue=null,te={},g={},S=new WeakMap,y=[],w=null,T=!1,M=null,v=null,I=null,L=null,C=null,V=null,N=null,k=new vt(0,0,0),O=0,E=!1,A=null,z=null,D=null,j=null,Q=null,Re.set(0,0,s.canvas.width,s.canvas.height),ie.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:se,disable:pe,bindFramebuffer:Me,drawBuffers:Ce,useProgram:st,setBlending:Y,setMaterial:Gt,setFlipSided:ct,setCullFace:ht,setLineWidth:Ke,setPolygonOffset:Et,setScissorTest:He,activeTexture:U,bindTexture:R,unbindTexture:oe,compressedTexImage2D:_e,compressedTexImage3D:xe,texImage2D:ze,texImage3D:et,updateUBOMapping:gt,uniformBlockBinding:at,texStorage2D:mt,texStorage3D:we,texSubImage2D:me,texSubImage3D:We,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Fe,scissor:nt,viewport:Be,reset:Lt}}function _g(s,e,t,r){const o=KE(r);switch(t){case i_:return s*e;case s_:return s*e;case o_:return s*e*2;case a_:return s*e/o.components*o.byteLength;case Ah:return s*e/o.components*o.byteLength;case l_:return s*e*2/o.components*o.byteLength;case Ch:return s*e*2/o.components*o.byteLength;case r_:return s*e*3/o.components*o.byteLength;case li:return s*e*4/o.components*o.byteLength;case Rh:return s*e*4/o.components*o.byteLength;case Hl:case Gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case jl:case Wl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xd:case $d:return Math.max(s,16)*Math.max(e,8)/4;case Wd:case Yd:return Math.max(s,8)*Math.max(e,8)/2;case qd:case Kd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Zd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case eh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case th:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case nh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ih:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case rh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case sh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case oh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ah:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case lh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ch:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case uh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case dh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Xl:case hh:case fh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case c_:case ph:return Math.ceil(s/4)*Math.ceil(e/4)*8;case mh:case gh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function KE(s){switch(s){case tr:case e_:return{byteLength:1,components:1};case oa:case t_:case la:return{byteLength:2,components:1};case Th:case bh:return{byteLength:2,components:4};case ls:case wh:case Qi:return{byteLength:4,components:1};case n_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ZE(s,e,t,r,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new dt,m=new WeakMap;let g;const S=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(U,R){return y?new OffscreenCanvas(U,R):tc("canvas")}function T(U,R,oe){let _e=1;const xe=He(U);if((xe.width>oe||xe.height>oe)&&(_e=oe/Math.max(xe.width,xe.height)),_e<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const me=Math.floor(_e*xe.width),We=Math.floor(_e*xe.height);g===void 0&&(g=w(me,We));const Pe=R?w(me,We):g;return Pe.width=me,Pe.height=We,Pe.getContext("2d").drawImage(U,0,0,me,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+me+"x"+We+")."),Pe}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),U;return U}function M(U){return U.generateMipmaps}function v(U){s.generateMipmap(U)}function I(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(U,R,oe,_e,xe=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let me=R;if(R===s.RED&&(oe===s.FLOAT&&(me=s.R32F),oe===s.HALF_FLOAT&&(me=s.R16F),oe===s.UNSIGNED_BYTE&&(me=s.R8)),R===s.RED_INTEGER&&(oe===s.UNSIGNED_BYTE&&(me=s.R8UI),oe===s.UNSIGNED_SHORT&&(me=s.R16UI),oe===s.UNSIGNED_INT&&(me=s.R32UI),oe===s.BYTE&&(me=s.R8I),oe===s.SHORT&&(me=s.R16I),oe===s.INT&&(me=s.R32I)),R===s.RG&&(oe===s.FLOAT&&(me=s.RG32F),oe===s.HALF_FLOAT&&(me=s.RG16F),oe===s.UNSIGNED_BYTE&&(me=s.RG8)),R===s.RG_INTEGER&&(oe===s.UNSIGNED_BYTE&&(me=s.RG8UI),oe===s.UNSIGNED_SHORT&&(me=s.RG16UI),oe===s.UNSIGNED_INT&&(me=s.RG32UI),oe===s.BYTE&&(me=s.RG8I),oe===s.SHORT&&(me=s.RG16I),oe===s.INT&&(me=s.RG32I)),R===s.RGB_INTEGER&&(oe===s.UNSIGNED_BYTE&&(me=s.RGB8UI),oe===s.UNSIGNED_SHORT&&(me=s.RGB16UI),oe===s.UNSIGNED_INT&&(me=s.RGB32UI),oe===s.BYTE&&(me=s.RGB8I),oe===s.SHORT&&(me=s.RGB16I),oe===s.INT&&(me=s.RGB32I)),R===s.RGBA_INTEGER&&(oe===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),oe===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),oe===s.UNSIGNED_INT&&(me=s.RGBA32UI),oe===s.BYTE&&(me=s.RGBA8I),oe===s.SHORT&&(me=s.RGBA16I),oe===s.INT&&(me=s.RGBA32I)),R===s.RGB&&oe===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),R===s.RGBA){const We=xe?cc:At.getTransfer(_e);oe===s.FLOAT&&(me=s.RGBA32F),oe===s.HALF_FLOAT&&(me=s.RGBA16F),oe===s.UNSIGNED_BYTE&&(me=We===It?s.SRGB8_ALPHA8:s.RGBA8),oe===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),oe===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function C(U,R){let oe;return U?R===null||R===ls||R===oo?oe=s.DEPTH24_STENCIL8:R===Qi?oe=s.DEPTH32F_STENCIL8:R===oa&&(oe=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ls||R===oo?oe=s.DEPTH_COMPONENT24:R===Qi?oe=s.DEPTH_COMPONENT32F:R===oa&&(oe=s.DEPTH_COMPONENT16),oe}function V(U,R){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==ui&&U.minFilter!==Ei?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function N(U){const R=U.target;R.removeEventListener("dispose",N),O(R),R.isVideoTexture&&m.delete(R)}function k(U){const R=U.target;R.removeEventListener("dispose",k),A(R)}function O(U){const R=r.get(U);if(R.__webglInit===void 0)return;const oe=U.source,_e=S.get(oe);if(_e){const xe=_e[R.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&E(U),Object.keys(_e).length===0&&S.delete(oe)}r.remove(U)}function E(U){const R=r.get(U);s.deleteTexture(R.__webglTexture);const oe=U.source,_e=S.get(oe);delete _e[R.__cacheKey],u.memory.textures--}function A(U){const R=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(R.__webglFramebuffer[_e]))for(let xe=0;xe<R.__webglFramebuffer[_e].length;xe++)s.deleteFramebuffer(R.__webglFramebuffer[_e][xe]);else s.deleteFramebuffer(R.__webglFramebuffer[_e]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[_e])}else{if(Array.isArray(R.__webglFramebuffer))for(let _e=0;_e<R.__webglFramebuffer.length;_e++)s.deleteFramebuffer(R.__webglFramebuffer[_e]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let _e=0;_e<R.__webglColorRenderbuffer.length;_e++)R.__webglColorRenderbuffer[_e]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[_e]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const oe=U.textures;for(let _e=0,xe=oe.length;_e<xe;_e++){const me=r.get(oe[_e]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),u.memory.textures--),r.remove(oe[_e])}r.remove(U)}let z=0;function D(){z=0}function j(){const U=z;return U>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+o.maxTextures),z+=1,U}function Q(U){const R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function q(U,R){const oe=r.get(U);if(U.isVideoTexture&&Ke(U),U.isRenderTargetTexture===!1&&U.version>0&&oe.__version!==U.version){const _e=U.image;if(_e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(oe,U,R);return}}t.bindTexture(s.TEXTURE_2D,oe.__webglTexture,s.TEXTURE0+R)}function ee(U,R){const oe=r.get(U);if(U.version>0&&oe.__version!==U.version){ie(oe,U,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,oe.__webglTexture,s.TEXTURE0+R)}function he(U,R){const oe=r.get(U);if(U.version>0&&oe.__version!==U.version){ie(oe,U,R);return}t.bindTexture(s.TEXTURE_3D,oe.__webglTexture,s.TEXTURE0+R)}function H(U,R){const oe=r.get(U);if(U.version>0&&oe.__version!==U.version){fe(oe,U,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture,s.TEXTURE0+R)}const ue={[Zl]:s.REPEAT,[Pr]:s.CLAMP_TO_EDGE,[Ql]:s.MIRRORED_REPEAT},te={[ui]:s.NEAREST,[Jg]:s.NEAREST_MIPMAP_NEAREST,[Qo]:s.NEAREST_MIPMAP_LINEAR,[Ei]:s.LINEAR,[Vl]:s.LINEAR_MIPMAP_NEAREST,[Nr]:s.LINEAR_MIPMAP_LINEAR},B={[Ax]:s.NEVER,[Dx]:s.ALWAYS,[Cx]:s.LESS,[d_]:s.LEQUAL,[Rx]:s.EQUAL,[Lx]:s.GEQUAL,[Px]:s.GREATER,[Nx]:s.NOTEQUAL};function re(U,R){if(R.type===Qi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ei||R.magFilter===Vl||R.magFilter===Qo||R.magFilter===Nr||R.minFilter===Ei||R.minFilter===Vl||R.minFilter===Qo||R.minFilter===Nr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,ue[R.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,ue[R.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,ue[R.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,te[R.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,te[R.minFilter]),R.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,B[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ui||R.minFilter!==Qo&&R.minFilter!==Nr||R.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const oe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function Re(U,R){let oe=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",N));const _e=R.source;let xe=S.get(_e);xe===void 0&&(xe={},S.set(_e,xe));const me=Q(R);if(me!==U.__cacheKey){xe[me]===void 0&&(xe[me]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,oe=!0),xe[me].usedTimes++;const We=xe[U.__cacheKey];We!==void 0&&(xe[U.__cacheKey].usedTimes--,We.usedTimes===0&&E(R)),U.__cacheKey=me,U.__webglTexture=xe[me].texture}return oe}function ie(U,R,oe){let _e=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(_e=s.TEXTURE_3D);const xe=Re(U,R),me=R.source;t.bindTexture(_e,U.__webglTexture,s.TEXTURE0+oe);const We=r.get(me);if(me.version!==We.__version||xe===!0){t.activeTexture(s.TEXTURE0+oe);const Pe=At.getPrimaries(At.workingColorSpace),Fe=R.colorSpace===Zi?null:At.getPrimaries(R.colorSpace),mt=R.colorSpace===Zi||Pe===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let we=T(R.image,!1,o.maxTextureSize);we=Et(R,we);const ze=l.convert(R.format,R.colorSpace),et=l.convert(R.type);let nt=L(R.internalFormat,ze,et,R.colorSpace,R.isVideoTexture);re(_e,R);let Be;const gt=R.mipmaps,at=R.isVideoTexture!==!0,Lt=We.__version===void 0||xe===!0,X=me.dataReady,Ne=V(R,we);if(R.isDepthTexture)nt=C(R.format===ao,R.type),Lt&&(at?t.texStorage2D(s.TEXTURE_2D,1,nt,we.width,we.height):t.texImage2D(s.TEXTURE_2D,0,nt,we.width,we.height,0,ze,et,null));else if(R.isDataTexture)if(gt.length>0){at&&Lt&&t.texStorage2D(s.TEXTURE_2D,Ne,nt,gt[0].width,gt[0].height);for(let de=0,ge=gt.length;de<ge;de++)Be=gt[de],at?X&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Be.width,Be.height,ze,et,Be.data):t.texImage2D(s.TEXTURE_2D,de,nt,Be.width,Be.height,0,ze,et,Be.data);R.generateMipmaps=!1}else at?(Lt&&t.texStorage2D(s.TEXTURE_2D,Ne,nt,we.width,we.height),X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we.width,we.height,ze,et,we.data)):t.texImage2D(s.TEXTURE_2D,0,nt,we.width,we.height,0,ze,et,we.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){at&&Lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,nt,gt[0].width,gt[0].height,we.depth);for(let de=0,ge=gt.length;de<ge;de++)if(Be=gt[de],R.format!==li)if(ze!==null)if(at){if(X)if(R.layerUpdates.size>0){const Ie=_g(Be.width,Be.height,R.format,R.type);for(const De of R.layerUpdates){const lt=Be.data.subarray(De*Ie/Be.data.BYTES_PER_ELEMENT,(De+1)*Ie/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,De,Be.width,Be.height,1,ze,lt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Be.width,Be.height,we.depth,ze,Be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,nt,Be.width,Be.height,we.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?X&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Be.width,Be.height,we.depth,ze,et,Be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,nt,Be.width,Be.height,we.depth,0,ze,et,Be.data)}else{at&&Lt&&t.texStorage2D(s.TEXTURE_2D,Ne,nt,gt[0].width,gt[0].height);for(let de=0,ge=gt.length;de<ge;de++)Be=gt[de],R.format!==li?ze!==null?at?X&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,Be.width,Be.height,ze,Be.data):t.compressedTexImage2D(s.TEXTURE_2D,de,nt,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?X&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Be.width,Be.height,ze,et,Be.data):t.texImage2D(s.TEXTURE_2D,de,nt,Be.width,Be.height,0,ze,et,Be.data)}else if(R.isDataArrayTexture)if(at){if(Lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,nt,we.width,we.height,we.depth),X)if(R.layerUpdates.size>0){const de=_g(we.width,we.height,R.format,R.type);for(const ge of R.layerUpdates){const Ie=we.data.subarray(ge*de/we.data.BYTES_PER_ELEMENT,(ge+1)*de/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ge,we.width,we.height,1,ze,et,Ie)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,ze,et,we.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,nt,we.width,we.height,we.depth,0,ze,et,we.data);else if(R.isData3DTexture)at?(Lt&&t.texStorage3D(s.TEXTURE_3D,Ne,nt,we.width,we.height,we.depth),X&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,ze,et,we.data)):t.texImage3D(s.TEXTURE_3D,0,nt,we.width,we.height,we.depth,0,ze,et,we.data);else if(R.isFramebufferTexture){if(Lt)if(at)t.texStorage2D(s.TEXTURE_2D,Ne,nt,we.width,we.height);else{let de=we.width,ge=we.height;for(let Ie=0;Ie<Ne;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,nt,de,ge,0,ze,et,null),de>>=1,ge>>=1}}else if(gt.length>0){if(at&&Lt){const de=He(gt[0]);t.texStorage2D(s.TEXTURE_2D,Ne,nt,de.width,de.height)}for(let de=0,ge=gt.length;de<ge;de++)Be=gt[de],at?X&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,ze,et,Be):t.texImage2D(s.TEXTURE_2D,de,nt,ze,et,Be);R.generateMipmaps=!1}else if(at){if(Lt){const de=He(we);t.texStorage2D(s.TEXTURE_2D,Ne,nt,de.width,de.height)}X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ze,et,we)}else t.texImage2D(s.TEXTURE_2D,0,nt,ze,et,we);M(R)&&v(_e),We.__version=me.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function fe(U,R,oe){if(R.image.length!==6)return;const _e=Re(U,R),xe=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+oe);const me=r.get(xe);if(xe.version!==me.__version||_e===!0){t.activeTexture(s.TEXTURE0+oe);const We=At.getPrimaries(At.workingColorSpace),Pe=R.colorSpace===Zi?null:At.getPrimaries(R.colorSpace),Fe=R.colorSpace===Zi||We===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const mt=R.isCompressedTexture||R.image[0].isCompressedTexture,we=R.image[0]&&R.image[0].isDataTexture,ze=[];for(let ge=0;ge<6;ge++)!mt&&!we?ze[ge]=T(R.image[ge],!0,o.maxCubemapSize):ze[ge]=we?R.image[ge].image:R.image[ge],ze[ge]=Et(R,ze[ge]);const et=ze[0],nt=l.convert(R.format,R.colorSpace),Be=l.convert(R.type),gt=L(R.internalFormat,nt,Be,R.colorSpace),at=R.isVideoTexture!==!0,Lt=me.__version===void 0||_e===!0,X=xe.dataReady;let Ne=V(R,et);re(s.TEXTURE_CUBE_MAP,R);let de;if(mt){at&&Lt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,gt,et.width,et.height);for(let ge=0;ge<6;ge++){de=ze[ge].mipmaps;for(let Ie=0;Ie<de.length;Ie++){const De=de[Ie];R.format!==li?nt!==null?at?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,0,0,De.width,De.height,nt,De.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,gt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,0,0,De.width,De.height,nt,Be,De.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,gt,De.width,De.height,0,nt,Be,De.data)}}}else{if(de=R.mipmaps,at&&Lt){de.length>0&&Ne++;const ge=He(ze[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,gt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(we){at?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ze[ge].width,ze[ge].height,nt,Be,ze[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,gt,ze[ge].width,ze[ge].height,0,nt,Be,ze[ge].data);for(let Ie=0;Ie<de.length;Ie++){const lt=de[Ie].image[ge].image;at?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,0,0,lt.width,lt.height,nt,Be,lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,gt,lt.width,lt.height,0,nt,Be,lt.data)}}else{at?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,nt,Be,ze[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,gt,nt,Be,ze[ge]);for(let Ie=0;Ie<de.length;Ie++){const De=de[Ie];at?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,0,0,nt,Be,De.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,gt,nt,Be,De.image[ge])}}}M(R)&&v(s.TEXTURE_CUBE_MAP),me.__version=xe.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Se(U,R,oe,_e,xe,me){const We=l.convert(oe.format,oe.colorSpace),Pe=l.convert(oe.type),Fe=L(oe.internalFormat,We,Pe,oe.colorSpace),mt=r.get(R),we=r.get(oe);if(we.__renderTarget=R,!mt.__hasExternalTextures){const ze=Math.max(1,R.width>>me),et=Math.max(1,R.height>>me);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?t.texImage3D(xe,me,Fe,ze,et,R.depth,0,We,Pe,null):t.texImage2D(xe,me,Fe,ze,et,0,We,Pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),ht(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,xe,we.__webglTexture,0,ct(R)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,xe,we.__webglTexture,me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function se(U,R,oe){if(s.bindRenderbuffer(s.RENDERBUFFER,U),R.depthBuffer){const _e=R.depthTexture,xe=_e&&_e.isDepthTexture?_e.type:null,me=C(R.stencilBuffer,xe),We=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=ct(R);ht(R)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,me,R.width,R.height):oe?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,me,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,me,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,We,s.RENDERBUFFER,U)}else{const _e=R.textures;for(let xe=0;xe<_e.length;xe++){const me=_e[xe],We=l.convert(me.format,me.colorSpace),Pe=l.convert(me.type),Fe=L(me.internalFormat,We,Pe,me.colorSpace),mt=ct(R);oe&&ht(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,Fe,R.width,R.height):ht(R)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,Fe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pe(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _e=r.get(R.depthTexture);_e.__renderTarget=R,(!_e.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),q(R.depthTexture,0);const xe=_e.__webglTexture,me=ct(R);if(R.depthTexture.format===to)ht(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(R.depthTexture.format===ao)ht(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Me(U){const R=r.get(U),oe=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){const _e=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),_e){const xe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,_e.removeEventListener("dispose",xe)};_e.addEventListener("dispose",xe),R.__depthDisposeCallback=xe}R.__boundDepthTexture=_e}if(U.depthTexture&&!R.__autoAllocateDepthBuffer){if(oe)throw new Error("target.depthTexture not supported in Cube render targets");pe(R.__webglFramebuffer,U)}else if(oe){R.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[_e]),R.__webglDepthbuffer[_e]===void 0)R.__webglDepthbuffer[_e]=s.createRenderbuffer(),se(R.__webglDepthbuffer[_e],U,!1);else{const xe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=R.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,me)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),se(R.__webglDepthbuffer,U,!1);else{const _e=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,xe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(U,R,oe){const _e=r.get(U);R!==void 0&&Se(_e.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),oe!==void 0&&Me(U)}function st(U){const R=U.texture,oe=r.get(U),_e=r.get(R);U.addEventListener("dispose",k);const xe=U.textures,me=U.isWebGLCubeRenderTarget===!0,We=xe.length>1;if(We||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=R.version,u.memory.textures++),me){oe.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(R.mipmaps&&R.mipmaps.length>0){oe.__webglFramebuffer[Pe]=[];for(let Fe=0;Fe<R.mipmaps.length;Fe++)oe.__webglFramebuffer[Pe][Fe]=s.createFramebuffer()}else oe.__webglFramebuffer[Pe]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){oe.__webglFramebuffer=[];for(let Pe=0;Pe<R.mipmaps.length;Pe++)oe.__webglFramebuffer[Pe]=s.createFramebuffer()}else oe.__webglFramebuffer=s.createFramebuffer();if(We)for(let Pe=0,Fe=xe.length;Pe<Fe;Pe++){const mt=r.get(xe[Pe]);mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture(),u.memory.textures++)}if(U.samples>0&&ht(U)===!1){oe.__webglMultisampledFramebuffer=s.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let Pe=0;Pe<xe.length;Pe++){const Fe=xe[Pe];oe.__webglColorRenderbuffer[Pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,oe.__webglColorRenderbuffer[Pe]);const mt=l.convert(Fe.format,Fe.colorSpace),we=l.convert(Fe.type),ze=L(Fe.internalFormat,mt,we,Fe.colorSpace,U.isXRRenderTarget===!0),et=ct(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,ze,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,oe.__webglColorRenderbuffer[Pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(oe.__webglDepthRenderbuffer=s.createRenderbuffer(),se(oe.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),re(s.TEXTURE_CUBE_MAP,R);for(let Pe=0;Pe<6;Pe++)if(R.mipmaps&&R.mipmaps.length>0)for(let Fe=0;Fe<R.mipmaps.length;Fe++)Se(oe.__webglFramebuffer[Pe][Fe],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Fe);else Se(oe.__webglFramebuffer[Pe],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);M(R)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Pe=0,Fe=xe.length;Pe<Fe;Pe++){const mt=xe[Pe],we=r.get(mt);t.bindTexture(s.TEXTURE_2D,we.__webglTexture),re(s.TEXTURE_2D,mt),Se(oe.__webglFramebuffer,U,mt,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,0),M(mt)&&v(s.TEXTURE_2D)}t.unbindTexture()}else{let Pe=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Pe=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,_e.__webglTexture),re(Pe,R),R.mipmaps&&R.mipmaps.length>0)for(let Fe=0;Fe<R.mipmaps.length;Fe++)Se(oe.__webglFramebuffer[Fe],U,R,s.COLOR_ATTACHMENT0,Pe,Fe);else Se(oe.__webglFramebuffer,U,R,s.COLOR_ATTACHMENT0,Pe,0);M(R)&&v(Pe),t.unbindTexture()}U.depthBuffer&&Me(U)}function tt(U){const R=U.textures;for(let oe=0,_e=R.length;oe<_e;oe++){const xe=R[oe];if(M(xe)){const me=I(U),We=r.get(xe).__webglTexture;t.bindTexture(me,We),v(me),t.unbindTexture()}}}const Ze=[],Y=[];function Gt(U){if(U.samples>0){if(ht(U)===!1){const R=U.textures,oe=U.width,_e=U.height;let xe=s.COLOR_BUFFER_BIT;const me=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,We=r.get(U),Pe=R.length>1;if(Pe)for(let Fe=0;Fe<R.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Fe=0;Fe<R.length;Fe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),Pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,We.__webglColorRenderbuffer[Fe]);const mt=r.get(R[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,mt,0)}s.blitFramebuffer(0,0,oe,_e,0,0,oe,_e,xe,s.NEAREST),h===!0&&(Ze.length=0,Y.length=0,Ze.push(s.COLOR_ATTACHMENT0+Fe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ze.push(me),Y.push(me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Y)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Pe)for(let Fe=0;Fe<R.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,We.__webglColorRenderbuffer[Fe]);const mt=r.get(R[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,mt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&h){const R=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function ct(U){return Math.min(o.maxSamples,U.samples)}function ht(U){const R=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ke(U){const R=u.render.frame;m.get(U)!==R&&(m.set(U,R),U.update())}function Et(U,R){const oe=U.colorSpace,_e=U.format,xe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||oe!==co&&oe!==Zi&&(At.getTransfer(oe)===It?(_e!==li||xe!==tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",oe)),R}function He(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(p.width=U.naturalWidth||U.width,p.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(p.width=U.displayWidth,p.height=U.displayHeight):(p.width=U.width,p.height=U.height),p}this.allocateTextureUnit=j,this.resetTextureUnits=D,this.setTexture2D=q,this.setTexture2DArray=ee,this.setTexture3D=he,this.setTextureCube=H,this.rebindTextures=Ce,this.setupRenderTarget=st,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ht}function QE(s,e){function t(r,o=Zi){let l;const u=At.getTransfer(o);if(r===tr)return s.UNSIGNED_BYTE;if(r===Th)return s.UNSIGNED_SHORT_4_4_4_4;if(r===bh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===n_)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===e_)return s.BYTE;if(r===t_)return s.SHORT;if(r===oa)return s.UNSIGNED_SHORT;if(r===wh)return s.INT;if(r===ls)return s.UNSIGNED_INT;if(r===Qi)return s.FLOAT;if(r===la)return s.HALF_FLOAT;if(r===i_)return s.ALPHA;if(r===r_)return s.RGB;if(r===li)return s.RGBA;if(r===s_)return s.LUMINANCE;if(r===o_)return s.LUMINANCE_ALPHA;if(r===to)return s.DEPTH_COMPONENT;if(r===ao)return s.DEPTH_STENCIL;if(r===a_)return s.RED;if(r===Ah)return s.RED_INTEGER;if(r===l_)return s.RG;if(r===Ch)return s.RG_INTEGER;if(r===Rh)return s.RGBA_INTEGER;if(r===Hl||r===Gl||r===jl||r===Wl)if(u===It)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Hl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Gl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Wl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Hl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Gl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===jl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Wl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Wd||r===Xd||r===Yd||r===$d)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Wd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Xd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Yd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$d)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===qd||r===Kd||r===Zd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===qd||r===Kd)return u===It?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Zd)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Qd||r===Jd||r===eh||r===th||r===nh||r===ih||r===rh||r===sh||r===oh||r===ah||r===lh||r===ch||r===uh||r===dh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Qd)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Jd)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===eh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===th)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===nh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ih)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===rh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===sh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===oh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ah)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===lh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ch)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===uh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===dh)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Xl||r===hh||r===fh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Xl)return u===It?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===hh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===fh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===c_||r===ph||r===mh||r===gh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Xl)return l.COMPRESSED_RED_RGTC1_EXT;if(r===ph)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===mh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===gh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===oo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class JE extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ta extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ew={type:"move"};class wd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ta,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ta,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ta,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const d=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const T of e.hand.values()){const M=t.getJointPose(T,r),v=this._getHandJoint(p,T);M!==null&&(v.matrix.fromArray(M.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=M.radius),v.visible=M!==null}const m=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],S=m.position.distanceTo(g.position),y=.02,w=.005;p.inputState.pinching&&S>y+w?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&S<=y-w&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(ew)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ta;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const tw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nw=`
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

}`;class iw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Rn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new kr({vertexShader:tw,fragmentShader:nw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ci(new hc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rw extends us{constructor(e,t){super();const r=this;let o=null,l=1,u=null,d="local-floor",h=1,p=null,m=null,g=null,S=null,y=null,w=null;const T=new iw,M=t.getContextAttributes();let v=null,I=null;const L=[],C=[],V=new dt;let N=null;const k=new oi;k.viewport=new $t;const O=new oi;O.viewport=new $t;const E=[k,O],A=new JE;let z=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let fe=L[ie];return fe===void 0&&(fe=new wd,L[ie]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ie){let fe=L[ie];return fe===void 0&&(fe=new wd,L[ie]=fe),fe.getGripSpace()},this.getHand=function(ie){let fe=L[ie];return fe===void 0&&(fe=new wd,L[ie]=fe),fe.getHandSpace()};function j(ie){const fe=C.indexOf(ie.inputSource);if(fe===-1)return;const Se=L[fe];Se!==void 0&&(Se.update(ie.inputSource,ie.frame,p||u),Se.dispatchEvent({type:ie.type,data:ie.inputSource}))}function Q(){o.removeEventListener("select",j),o.removeEventListener("selectstart",j),o.removeEventListener("selectend",j),o.removeEventListener("squeeze",j),o.removeEventListener("squeezestart",j),o.removeEventListener("squeezeend",j),o.removeEventListener("end",Q),o.removeEventListener("inputsourceschange",q);for(let ie=0;ie<L.length;ie++){const fe=C[ie];fe!==null&&(C[ie]=null,L[ie].disconnect(fe))}z=null,D=null,T.reset(),e.setRenderTarget(v),y=null,S=null,g=null,o=null,I=null,Re.stop(),r.isPresenting=!1,e.setPixelRatio(N),e.setSize(V.width,V.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){l=ie,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){d=ie,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(ie){p=ie},this.getBaseLayer=function(){return S!==null?S:y},this.getBinding=function(){return g},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(ie){if(o=ie,o!==null){if(v=e.getRenderTarget(),o.addEventListener("select",j),o.addEventListener("selectstart",j),o.addEventListener("selectend",j),o.addEventListener("squeeze",j),o.addEventListener("squeezestart",j),o.addEventListener("squeezeend",j),o.addEventListener("end",Q),o.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(V),o.renderState.layers===void 0){const fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(o,t,fe),o.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),I=new cs(y.framebufferWidth,y.framebufferHeight,{format:li,type:tr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let fe=null,Se=null,se=null;M.depth&&(se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=M.stencil?ao:to,Se=M.stencil?oo:ls);const pe={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:l};g=new XRWebGLBinding(o,t),S=g.createProjectionLayer(pe),o.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),I=new cs(S.textureWidth,S.textureHeight,{format:li,type:tr,depthTexture:new M_(S.textureWidth,S.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(h),p=null,u=await o.requestReferenceSpace(d),Re.setContext(o),Re.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function q(ie){for(let fe=0;fe<ie.removed.length;fe++){const Se=ie.removed[fe],se=C.indexOf(Se);se>=0&&(C[se]=null,L[se].disconnect(Se))}for(let fe=0;fe<ie.added.length;fe++){const Se=ie.added[fe];let se=C.indexOf(Se);if(se===-1){for(let Me=0;Me<L.length;Me++)if(Me>=C.length){C.push(Se),se=Me;break}else if(C[Me]===null){C[Me]=Se,se=Me;break}if(se===-1)break}const pe=L[se];pe&&pe.connect(Se)}}const ee=new Z,he=new Z;function H(ie,fe,Se){ee.setFromMatrixPosition(fe.matrixWorld),he.setFromMatrixPosition(Se.matrixWorld);const se=ee.distanceTo(he),pe=fe.projectionMatrix.elements,Me=Se.projectionMatrix.elements,Ce=pe[14]/(pe[10]-1),st=pe[14]/(pe[10]+1),tt=(pe[9]+1)/pe[5],Ze=(pe[9]-1)/pe[5],Y=(pe[8]-1)/pe[0],Gt=(Me[8]+1)/Me[0],ct=Ce*Y,ht=Ce*Gt,Ke=se/(-Y+Gt),Et=Ke*-Y;if(fe.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Et),ie.translateZ(Ke),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),pe[10]===-1)ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const He=Ce+Ke,U=st+Ke,R=ct-Et,oe=ht+(se-Et),_e=tt*st/U*He,xe=Ze*st/U*He;ie.projectionMatrix.makePerspective(R,oe,_e,xe,He,U),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function ue(ie,fe){fe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(fe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(o===null)return;let fe=ie.near,Se=ie.far;T.texture!==null&&(T.depthNear>0&&(fe=T.depthNear),T.depthFar>0&&(Se=T.depthFar)),A.near=O.near=k.near=fe,A.far=O.far=k.far=Se,(z!==A.near||D!==A.far)&&(o.updateRenderState({depthNear:A.near,depthFar:A.far}),z=A.near,D=A.far),k.layers.mask=ie.layers.mask|2,O.layers.mask=ie.layers.mask|4,A.layers.mask=k.layers.mask|O.layers.mask;const se=ie.parent,pe=A.cameras;ue(A,se);for(let Me=0;Me<pe.length;Me++)ue(pe[Me],se);pe.length===2?H(A,k,O):A.projectionMatrix.copy(k.projectionMatrix),te(ie,A,se)};function te(ie,fe,Se){Se===null?ie.matrix.copy(fe.matrixWorld):(ie.matrix.copy(Se.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(fe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=aa*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(S===null&&y===null))return h},this.setFoveation=function(ie){h=ie,S!==null&&(S.fixedFoveation=ie),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=ie)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(A)};let B=null;function re(ie,fe){if(m=fe.getViewerPose(p||u),w=fe,m!==null){const Se=m.views;y!==null&&(e.setRenderTargetFramebuffer(I,y.framebuffer),e.setRenderTarget(I));let se=!1;Se.length!==A.cameras.length&&(A.cameras.length=0,se=!0);for(let Me=0;Me<Se.length;Me++){const Ce=Se[Me];let st=null;if(y!==null)st=y.getViewport(Ce);else{const Ze=g.getViewSubImage(S,Ce);st=Ze.viewport,Me===0&&(e.setRenderTargetTextures(I,Ze.colorTexture,S.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(I))}let tt=E[Me];tt===void 0&&(tt=new oi,tt.layers.enable(Me),tt.viewport=new $t,E[Me]=tt),tt.matrix.fromArray(Ce.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ce.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(st.x,st.y,st.width,st.height),Me===0&&(A.matrix.copy(tt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),se===!0&&A.cameras.push(tt)}const pe=o.enabledFeatures;if(pe&&pe.includes("depth-sensing")){const Me=g.getDepthInformation(Se[0]);Me&&Me.isValid&&Me.texture&&T.init(e,Me,o.renderState)}}for(let Se=0;Se<L.length;Se++){const se=C[Se],pe=L[Se];se!==null&&pe!==void 0&&pe.update(se,fe,p||u)}B&&B(ie,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),w=null}const Re=new y_;Re.setAnimationLoop(re),this.setAnimationLoop=function(ie){B=ie},this.dispose=function(){}}}const ns=new Ni,sw=new Ot;function ow(s,e){function t(M,v){M.matrixAutoUpdate===!0&&M.updateMatrix(),v.value.copy(M.matrix)}function r(M,v){v.color.getRGB(M.fogColor.value,__(s)),v.isFog?(M.fogNear.value=v.near,M.fogFar.value=v.far):v.isFogExp2&&(M.fogDensity.value=v.density)}function o(M,v,I,L,C){v.isMeshBasicMaterial||v.isMeshLambertMaterial?l(M,v):v.isMeshToonMaterial?(l(M,v),g(M,v)):v.isMeshPhongMaterial?(l(M,v),m(M,v)):v.isMeshStandardMaterial?(l(M,v),S(M,v),v.isMeshPhysicalMaterial&&y(M,v,C)):v.isMeshMatcapMaterial?(l(M,v),w(M,v)):v.isMeshDepthMaterial?l(M,v):v.isMeshDistanceMaterial?(l(M,v),T(M,v)):v.isMeshNormalMaterial?l(M,v):v.isLineBasicMaterial?(u(M,v),v.isLineDashedMaterial&&d(M,v)):v.isPointsMaterial?h(M,v,I,L):v.isSpriteMaterial?p(M,v):v.isShadowMaterial?(M.color.value.copy(v.color),M.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(M,v){M.opacity.value=v.opacity,v.color&&M.diffuse.value.copy(v.color),v.emissive&&M.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(M.map.value=v.map,t(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,t(v.alphaMap,M.alphaMapTransform)),v.bumpMap&&(M.bumpMap.value=v.bumpMap,t(v.bumpMap,M.bumpMapTransform),M.bumpScale.value=v.bumpScale,v.side===zn&&(M.bumpScale.value*=-1)),v.normalMap&&(M.normalMap.value=v.normalMap,t(v.normalMap,M.normalMapTransform),M.normalScale.value.copy(v.normalScale),v.side===zn&&M.normalScale.value.negate()),v.displacementMap&&(M.displacementMap.value=v.displacementMap,t(v.displacementMap,M.displacementMapTransform),M.displacementScale.value=v.displacementScale,M.displacementBias.value=v.displacementBias),v.emissiveMap&&(M.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,M.emissiveMapTransform)),v.specularMap&&(M.specularMap.value=v.specularMap,t(v.specularMap,M.specularMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest);const I=e.get(v),L=I.envMap,C=I.envMapRotation;L&&(M.envMap.value=L,ns.copy(C),ns.x*=-1,ns.y*=-1,ns.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),M.envMapRotation.value.setFromMatrix4(sw.makeRotationFromEuler(ns)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=v.reflectivity,M.ior.value=v.ior,M.refractionRatio.value=v.refractionRatio),v.lightMap&&(M.lightMap.value=v.lightMap,M.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,M.lightMapTransform)),v.aoMap&&(M.aoMap.value=v.aoMap,M.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,M.aoMapTransform))}function u(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,v.map&&(M.map.value=v.map,t(v.map,M.mapTransform))}function d(M,v){M.dashSize.value=v.dashSize,M.totalSize.value=v.dashSize+v.gapSize,M.scale.value=v.scale}function h(M,v,I,L){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.size.value=v.size*I,M.scale.value=L*.5,v.map&&(M.map.value=v.map,t(v.map,M.uvTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,t(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function p(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.rotation.value=v.rotation,v.map&&(M.map.value=v.map,t(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,t(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function m(M,v){M.specular.value.copy(v.specular),M.shininess.value=Math.max(v.shininess,1e-4)}function g(M,v){v.gradientMap&&(M.gradientMap.value=v.gradientMap)}function S(M,v){M.metalness.value=v.metalness,v.metalnessMap&&(M.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,M.metalnessMapTransform)),M.roughness.value=v.roughness,v.roughnessMap&&(M.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,M.roughnessMapTransform)),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)}function y(M,v,I){M.ior.value=v.ior,v.sheen>0&&(M.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),M.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(M.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,M.sheenColorMapTransform)),v.sheenRoughnessMap&&(M.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,M.sheenRoughnessMapTransform))),v.clearcoat>0&&(M.clearcoat.value=v.clearcoat,M.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(M.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,M.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(M.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===zn&&M.clearcoatNormalScale.value.negate())),v.dispersion>0&&(M.dispersion.value=v.dispersion),v.iridescence>0&&(M.iridescence.value=v.iridescence,M.iridescenceIOR.value=v.iridescenceIOR,M.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(M.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,M.iridescenceMapTransform)),v.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),v.transmission>0&&(M.transmission.value=v.transmission,M.transmissionSamplerMap.value=I.texture,M.transmissionSamplerSize.value.set(I.width,I.height),v.transmissionMap&&(M.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,M.transmissionMapTransform)),M.thickness.value=v.thickness,v.thicknessMap&&(M.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=v.attenuationDistance,M.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(M.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(M.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=v.specularIntensity,M.specularColor.value.copy(v.specularColor),v.specularColorMap&&(M.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,M.specularColorMapTransform)),v.specularIntensityMap&&(M.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,M.specularIntensityMapTransform))}function w(M,v){v.matcap&&(M.matcap.value=v.matcap)}function T(M,v){const I=e.get(v).light;M.referencePosition.value.setFromMatrixPosition(I.matrixWorld),M.nearDistance.value=I.shadow.camera.near,M.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function aw(s,e,t,r){let o={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(I,L){const C=L.program;r.uniformBlockBinding(I,C)}function p(I,L){let C=o[I.id];C===void 0&&(w(I),C=m(I),o[I.id]=C,I.addEventListener("dispose",M));const V=L.program;r.updateUBOMapping(I,V);const N=e.render.frame;l[I.id]!==N&&(S(I),l[I.id]=N)}function m(I){const L=g();I.__bindingPointIndex=L;const C=s.createBuffer(),V=I.__size,N=I.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,V,N),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,C),C}function g(){for(let I=0;I<d;I++)if(u.indexOf(I)===-1)return u.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(I){const L=o[I.id],C=I.uniforms,V=I.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let N=0,k=C.length;N<k;N++){const O=Array.isArray(C[N])?C[N]:[C[N]];for(let E=0,A=O.length;E<A;E++){const z=O[E];if(y(z,N,E,V)===!0){const D=z.__offset,j=Array.isArray(z.value)?z.value:[z.value];let Q=0;for(let q=0;q<j.length;q++){const ee=j[q],he=T(ee);typeof ee=="number"||typeof ee=="boolean"?(z.__data[0]=ee,s.bufferSubData(s.UNIFORM_BUFFER,D+Q,z.__data)):ee.isMatrix3?(z.__data[0]=ee.elements[0],z.__data[1]=ee.elements[1],z.__data[2]=ee.elements[2],z.__data[3]=0,z.__data[4]=ee.elements[3],z.__data[5]=ee.elements[4],z.__data[6]=ee.elements[5],z.__data[7]=0,z.__data[8]=ee.elements[6],z.__data[9]=ee.elements[7],z.__data[10]=ee.elements[8],z.__data[11]=0):(ee.toArray(z.__data,Q),Q+=he.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(I,L,C,V){const N=I.value,k=L+"_"+C;if(V[k]===void 0)return typeof N=="number"||typeof N=="boolean"?V[k]=N:V[k]=N.clone(),!0;{const O=V[k];if(typeof N=="number"||typeof N=="boolean"){if(O!==N)return V[k]=N,!0}else if(O.equals(N)===!1)return O.copy(N),!0}return!1}function w(I){const L=I.uniforms;let C=0;const V=16;for(let k=0,O=L.length;k<O;k++){const E=Array.isArray(L[k])?L[k]:[L[k]];for(let A=0,z=E.length;A<z;A++){const D=E[A],j=Array.isArray(D.value)?D.value:[D.value];for(let Q=0,q=j.length;Q<q;Q++){const ee=j[Q],he=T(ee),H=C%V,ue=H%he.boundary,te=H+ue;C+=ue,te!==0&&V-te<he.storage&&(C+=V-te),D.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=C,C+=he.storage}}}const N=C%V;return N>0&&(C+=V-N),I.__size=C,I.__cache={},this}function T(I){const L={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(L.boundary=4,L.storage=4):I.isVector2?(L.boundary=8,L.storage=8):I.isVector3||I.isColor?(L.boundary=16,L.storage=12):I.isVector4?(L.boundary=16,L.storage=16):I.isMatrix3?(L.boundary=48,L.storage=48):I.isMatrix4?(L.boundary=64,L.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),L}function M(I){const L=I.target;L.removeEventListener("dispose",M);const C=u.indexOf(L.__bindingPointIndex);u.splice(C,1),s.deleteBuffer(o[L.id]),delete o[L.id],delete l[L.id]}function v(){for(const I in o)s.deleteBuffer(o[I]);u=[],o={},l={}}return{bind:h,update:p,dispose:v}}class lw{constructor(e={}){const{canvas:t=Kx(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=u;const w=new Uint32Array(4),T=new Int32Array(4);let M=null,v=null;const I=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yn,this.toneMapping=Dr,this.toneMappingExposure=1;const C=this;let V=!1,N=0,k=0,O=null,E=-1,A=null;const z=new $t,D=new $t;let j=null;const Q=new vt(0);let q=0,ee=t.width,he=t.height,H=1,ue=null,te=null;const B=new $t(0,0,ee,he),re=new $t(0,0,ee,he);let Re=!1;const ie=new Ih;let fe=!1,Se=!1;const se=new Ot,pe=new Ot,Me=new Z,Ce=new $t,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function Ze(){return O===null?H:1}let Y=r;function Gt(P,$){return t.getContext(P,$)}try{const P={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ac}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",De,!1),Y===null){const $="webgl2";if(Y=Gt($,P),Y===null)throw Gt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ct,ht,Ke,Et,He,U,R,oe,_e,xe,me,We,Pe,Fe,mt,we,ze,et,nt,Be,gt,at,Lt,X;function Ne(){ct=new f1(Y),ct.init(),at=new QE(Y,ct),ht=new a1(Y,ct,e,at),Ke=new qE(Y,ct),ht.reverseDepthBuffer&&S&&Ke.buffers.depth.setReversed(!0),Et=new g1(Y),He=new IE,U=new ZE(Y,ct,Ke,He,ht,at,Et),R=new c1(C),oe=new h1(C),_e=new Ey(Y),Lt=new s1(Y,_e),xe=new p1(Y,_e,Et,Lt),me=new v1(Y,xe,_e,Et),nt=new _1(Y,ht,U),we=new l1(He),We=new DE(C,R,oe,ct,ht,Lt,we),Pe=new ow(C,He),Fe=new kE,mt=new HE(ct),et=new r1(C,R,oe,Ke,me,y,h),ze=new YE(C,me,ht),X=new aw(Y,Et,ht,Ke),Be=new o1(Y,ct,Et),gt=new m1(Y,ct,Et),Et.programs=We.programs,C.capabilities=ht,C.extensions=ct,C.properties=He,C.renderLists=Fe,C.shadowMap=ze,C.state=Ke,C.info=Et}Ne();const de=new rw(C,Y);this.xr=de,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const P=ct.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ct.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P!==void 0&&(H=P,this.setSize(ee,he,!1))},this.getSize=function(P){return P.set(ee,he)},this.setSize=function(P,$,le=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=P,he=$,t.width=Math.floor(P*H),t.height=Math.floor($*H),le===!0&&(t.style.width=P+"px",t.style.height=$+"px"),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(ee*H,he*H).floor()},this.setDrawingBufferSize=function(P,$,le){ee=P,he=$,H=le,t.width=Math.floor(P*le),t.height=Math.floor($*le),this.setViewport(0,0,P,$)},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(B)},this.setViewport=function(P,$,le,ce){P.isVector4?B.set(P.x,P.y,P.z,P.w):B.set(P,$,le,ce),Ke.viewport(z.copy(B).multiplyScalar(H).round())},this.getScissor=function(P){return P.copy(re)},this.setScissor=function(P,$,le,ce){P.isVector4?re.set(P.x,P.y,P.z,P.w):re.set(P,$,le,ce),Ke.scissor(D.copy(re).multiplyScalar(H).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(P){Ke.setScissorTest(Re=P)},this.setOpaqueSort=function(P){ue=P},this.setTransparentSort=function(P){te=P},this.getClearColor=function(P){return P.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor.apply(et,arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha.apply(et,arguments)},this.clear=function(P=!0,$=!0,le=!0){let ce=0;if(P){let K=!1;if(O!==null){const Ae=O.texture.format;K=Ae===Rh||Ae===Ch||Ae===Ah}if(K){const Ae=O.texture.type,Te=Ae===tr||Ae===ls||Ae===oa||Ae===oo||Ae===Th||Ae===bh,Xe=et.getClearColor(),Ge=et.getClearAlpha(),it=Xe.r,ot=Xe.g,Ye=Xe.b;Te?(w[0]=it,w[1]=ot,w[2]=Ye,w[3]=Ge,Y.clearBufferuiv(Y.COLOR,0,w)):(T[0]=it,T[1]=ot,T[2]=Ye,T[3]=Ge,Y.clearBufferiv(Y.COLOR,0,T))}else ce|=Y.COLOR_BUFFER_BIT}$&&(ce|=Y.DEPTH_BUFFER_BIT),le&&(ce|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Fe.dispose(),mt.dispose(),He.dispose(),R.dispose(),oe.dispose(),me.dispose(),Lt.dispose(),X.dispose(),We.dispose(),de.dispose(),de.removeEventListener("sessionstart",ds),de.removeEventListener("sessionend",nr),Li.stop()};function ge(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const P=Et.autoReset,$=ze.enabled,le=ze.autoUpdate,ce=ze.needsUpdate,K=ze.type;Ne(),Et.autoReset=P,ze.enabled=$,ze.autoUpdate=le,ze.needsUpdate=ce,ze.type=K}function De(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function lt(P){const $=P.target;$.removeEventListener("dispose",lt),zt($)}function zt(P){Qt(P),He.remove(P)}function Qt(P){const $=He.get(P).programs;$!==void 0&&($.forEach(function(le){We.releaseProgram(le)}),P.isShaderMaterial&&We.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,le,ce,K,Ae){$===null&&($=st);const Te=K.isMesh&&K.matrixWorld.determinant()<0,Xe=fa(P,$,le,ce,K);Ke.setMaterial(ce,Te);let Ge=le.index,it=1;if(ce.wireframe===!0){if(Ge=xe.getWireframeAttribute(le),Ge===void 0)return;it=2}const ot=le.drawRange,Ye=le.attributes.position;let Mt=ot.start*it,Nt=(ot.start+ot.count)*it;Ae!==null&&(Mt=Math.max(Mt,Ae.start*it),Nt=Math.min(Nt,(Ae.start+Ae.count)*it)),Ge!==null?(Mt=Math.max(Mt,0),Nt=Math.min(Nt,Ge.count)):Ye!=null&&(Mt=Math.max(Mt,0),Nt=Math.min(Nt,Ye.count));const St=Nt-Mt;if(St<0||St===1/0)return;Lt.setup(K,ce,Xe,le,Ge);let fn,ut=Be;if(Ge!==null&&(fn=_e.get(Ge),ut=gt,ut.setIndex(fn)),K.isMesh)ce.wireframe===!0?(Ke.setLineWidth(ce.wireframeLinewidth*Ze()),ut.setMode(Y.LINES)):ut.setMode(Y.TRIANGLES);else if(K.isLine){let qe=ce.linewidth;qe===void 0&&(qe=1),Ke.setLineWidth(qe*Ze()),K.isLineSegments?ut.setMode(Y.LINES):K.isLineLoop?ut.setMode(Y.LINE_LOOP):ut.setMode(Y.LINE_STRIP)}else K.isPoints?ut.setMode(Y.POINTS):K.isSprite&&ut.setMode(Y.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ut.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))ut.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const qe=K._multiDrawStarts,di=K._multiDrawCounts,Ct=K._multiDrawCount,pn=Ge?_e.get(Ge).bytesPerElement:1,hi=He.get(ce).currentProgram.getUniforms();for(let Jt=0;Jt<Ct;Jt++)hi.setValue(Y,"_gl_DrawID",Jt),ut.render(qe[Jt]/pn,di[Jt])}else if(K.isInstancedMesh)ut.renderInstances(Mt,St,K.count);else if(le.isInstancedBufferGeometry){const qe=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,di=Math.min(le.instanceCount,qe);ut.renderInstances(Mt,St,di)}else ut.render(Mt,St)};function wt(P,$,le){P.transparent===!0&&P.side===ai&&P.forceSinglePass===!1?(P.side=zn,P.needsUpdate=!0,hs(P,$,le),P.side=Ir,P.needsUpdate=!0,hs(P,$,le),P.side=ai):hs(P,$,le)}this.compile=function(P,$,le=null){le===null&&(le=P),v=mt.get(le),v.init($),L.push(v),le.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(v.pushLight(K),K.castShadow&&v.pushShadow(K))}),P!==le&&P.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(v.pushLight(K),K.castShadow&&v.pushShadow(K))}),v.setupLights();const ce=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ae=K.material;if(Ae)if(Array.isArray(Ae))for(let Te=0;Te<Ae.length;Te++){const Xe=Ae[Te];wt(Xe,le,K),ce.add(Xe)}else wt(Ae,le,K),ce.add(Ae)}),L.pop(),v=null,ce},this.compileAsync=function(P,$,le=null){const ce=this.compile(P,$,le);return new Promise(K=>{function Ae(){if(ce.forEach(function(Te){He.get(Te).currentProgram.isReady()&&ce.delete(Te)}),ce.size===0){K(P);return}setTimeout(Ae,10)}ct.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Pn=null;function Mn(P){Pn&&Pn(P)}function ds(){Li.stop()}function nr(){Li.start()}const Li=new y_;Li.setAnimationLoop(Mn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(P){Pn=P,de.setAnimationLoop(P),P===null?Li.stop():Li.start()},de.addEventListener("sessionstart",ds),de.addEventListener("sessionend",nr),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera($),$=de.getCamera()),P.isScene===!0&&P.onBeforeRender(C,P,$,O),v=mt.get(P,L.length),v.init($),L.push(v),pe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ie.setFromProjectionMatrix(pe),Se=this.localClippingEnabled,fe=we.init(this.clippingPlanes,Se),M=Fe.get(P,I.length),M.init(),I.push(M),de.enabled===!0&&de.isPresenting===!0){const Ae=C.xr.getDepthSensingMesh();Ae!==null&&Di(Ae,$,-1/0,C.sortObjects)}Di(P,$,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(ue,te),tt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,tt&&et.addToRenderList(M,P),this.info.render.frame++,fe===!0&&we.beginShadows();const le=v.state.shadowsArray;ze.render(le,P,$),fe===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const ce=M.opaque,K=M.transmissive;if(v.setupLights(),$.isArrayCamera){const Ae=$.cameras;if(K.length>0)for(let Te=0,Xe=Ae.length;Te<Xe;Te++){const Ge=Ae[Te];Or(ce,K,P,Ge)}tt&&et.render(P);for(let Te=0,Xe=Ae.length;Te<Xe;Te++){const Ge=Ae[Te];Fr(M,P,Ge,Ge.viewport)}}else K.length>0&&Or(ce,K,P,$),tt&&et.render(P),Fr(M,P,$);O!==null&&(U.updateMultisampleRenderTarget(O),U.updateRenderTargetMipmap(O)),P.isScene===!0&&P.onAfterRender(C,P,$),Lt.resetDefaultState(),E=-1,A=null,L.pop(),L.length>0?(v=L[L.length-1],fe===!0&&we.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,I.pop(),I.length>0?M=I[I.length-1]:M=null};function Di(P,$,le,ce){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)le=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ie.intersectsSprite(P)){ce&&Ce.setFromMatrixPosition(P.matrixWorld).applyMatrix4(pe);const Te=me.update(P),Xe=P.material;Xe.visible&&M.push(P,Te,Xe,le,Ce.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ie.intersectsObject(P))){const Te=me.update(P),Xe=P.material;if(ce&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ce.copy(P.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ce.copy(Te.boundingSphere.center)),Ce.applyMatrix4(P.matrixWorld).applyMatrix4(pe)),Array.isArray(Xe)){const Ge=Te.groups;for(let it=0,ot=Ge.length;it<ot;it++){const Ye=Ge[it],Mt=Xe[Ye.materialIndex];Mt&&Mt.visible&&M.push(P,Te,Mt,le,Ce.z,Ye)}}else Xe.visible&&M.push(P,Te,Xe,le,Ce.z,null)}}const Ae=P.children;for(let Te=0,Xe=Ae.length;Te<Xe;Te++)Di(Ae[Te],$,le,ce)}function Fr(P,$,le,ce){const K=P.opaque,Ae=P.transmissive,Te=P.transparent;v.setupLightsView(le),fe===!0&&we.setGlobalState(C.clippingPlanes,le),ce&&Ke.viewport(z.copy(ce)),K.length>0&&ir(K,$,le),Ae.length>0&&ir(Ae,$,le),Te.length>0&&ir(Te,$,le),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function Or(P,$,le,ce){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ce.id]===void 0&&(v.state.transmissionRenderTarget[ce.id]=new cs(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?la:tr,minFilter:Nr,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const Ae=v.state.transmissionRenderTarget[ce.id],Te=ce.viewport||z;Ae.setSize(Te.z,Te.w);const Xe=C.getRenderTarget();C.setRenderTarget(Ae),C.getClearColor(Q),q=C.getClearAlpha(),q<1&&C.setClearColor(16777215,.5),C.clear(),tt&&et.render(le);const Ge=C.toneMapping;C.toneMapping=Dr;const it=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),v.setupLightsView(ce),fe===!0&&we.setGlobalState(C.clippingPlanes,ce),ir(P,le,ce),U.updateMultisampleRenderTarget(Ae),U.updateRenderTargetMipmap(Ae),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Ye=0,Mt=$.length;Ye<Mt;Ye++){const Nt=$[Ye],St=Nt.object,fn=Nt.geometry,ut=Nt.material,qe=Nt.group;if(ut.side===ai&&St.layers.test(ce.layers)){const di=ut.side;ut.side=zn,ut.needsUpdate=!0,da(St,le,ce,fn,ut,qe),ut.side=di,ut.needsUpdate=!0,ot=!0}}ot===!0&&(U.updateMultisampleRenderTarget(Ae),U.updateRenderTargetMipmap(Ae))}C.setRenderTarget(Xe),C.setClearColor(Q,q),it!==void 0&&(ce.viewport=it),C.toneMapping=Ge}function ir(P,$,le){const ce=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Ae=P.length;K<Ae;K++){const Te=P[K],Xe=Te.object,Ge=Te.geometry,it=ce===null?Te.material:ce,ot=Te.group;Xe.layers.test(le.layers)&&da(Xe,$,le,Ge,it,ot)}}function da(P,$,le,ce,K,Ae){P.onBeforeRender(C,$,le,ce,K,Ae),P.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(C,$,le,ce,P,Ae),K.transparent===!0&&K.side===ai&&K.forceSinglePass===!1?(K.side=zn,K.needsUpdate=!0,C.renderBufferDirect(le,$,ce,K,P,Ae),K.side=Ir,K.needsUpdate=!0,C.renderBufferDirect(le,$,ce,K,P,Ae),K.side=ai):C.renderBufferDirect(le,$,ce,K,P,Ae),P.onAfterRender(C,$,le,ce,K,Ae)}function hs(P,$,le){$.isScene!==!0&&($=st);const ce=He.get(P),K=v.state.lights,Ae=v.state.shadowsArray,Te=K.state.version,Xe=We.getParameters(P,K.state,Ae,$,le),Ge=We.getProgramCacheKey(Xe);let it=ce.programs;ce.environment=P.isMeshStandardMaterial?$.environment:null,ce.fog=$.fog,ce.envMap=(P.isMeshStandardMaterial?oe:R).get(P.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,it===void 0&&(P.addEventListener("dispose",lt),it=new Map,ce.programs=it);let ot=it.get(Ge);if(ot!==void 0){if(ce.currentProgram===ot&&ce.lightsStateVersion===Te)return wi(P,Xe),ot}else Xe.uniforms=We.getUniforms(P),P.onBeforeCompile(Xe,C),ot=We.acquireProgram(Xe,Ge),it.set(Ge,ot),ce.uniforms=Xe.uniforms;const Ye=ce.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ye.clippingPlanes=we.uniform),wi(P,Xe),ce.needsLights=mc(P),ce.lightsStateVersion=Te,ce.needsLights&&(Ye.ambientLightColor.value=K.state.ambient,Ye.lightProbe.value=K.state.probe,Ye.directionalLights.value=K.state.directional,Ye.directionalLightShadows.value=K.state.directionalShadow,Ye.spotLights.value=K.state.spot,Ye.spotLightShadows.value=K.state.spotShadow,Ye.rectAreaLights.value=K.state.rectArea,Ye.ltc_1.value=K.state.rectAreaLTC1,Ye.ltc_2.value=K.state.rectAreaLTC2,Ye.pointLights.value=K.state.point,Ye.pointLightShadows.value=K.state.pointShadow,Ye.hemisphereLights.value=K.state.hemi,Ye.directionalShadowMap.value=K.state.directionalShadowMap,Ye.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ye.spotShadowMap.value=K.state.spotShadowMap,Ye.spotLightMatrix.value=K.state.spotLightMatrix,Ye.spotLightMap.value=K.state.spotLightMap,Ye.pointShadowMap.value=K.state.pointShadowMap,Ye.pointShadowMatrix.value=K.state.pointShadowMatrix),ce.currentProgram=ot,ce.uniformsList=null,ot}function ha(P){if(P.uniformsList===null){const $=P.currentProgram.getUniforms();P.uniformsList=Yl.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function wi(P,$){const le=He.get(P);le.outputColorSpace=$.outputColorSpace,le.batching=$.batching,le.batchingColor=$.batchingColor,le.instancing=$.instancing,le.instancingColor=$.instancingColor,le.instancingMorph=$.instancingMorph,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}function fa(P,$,le,ce,K){$.isScene!==!0&&($=st),U.resetTextureUnits();const Ae=$.fog,Te=ce.isMeshStandardMaterial?$.environment:null,Xe=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:co,Ge=(ce.isMeshStandardMaterial?oe:R).get(ce.envMap||Te),it=ce.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ot=!!le.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Ye=!!le.morphAttributes.position,Mt=!!le.morphAttributes.normal,Nt=!!le.morphAttributes.color;let St=Dr;ce.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(St=C.toneMapping);const fn=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,ut=fn!==void 0?fn.length:0,qe=He.get(ce),di=v.state.lights;if(fe===!0&&(Se===!0||P!==A)){const En=P===A&&ce.id===E;we.setState(ce,P,En)}let Ct=!1;ce.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==di.state.version||qe.outputColorSpace!==Xe||K.isBatchedMesh&&qe.batching===!1||!K.isBatchedMesh&&qe.batching===!0||K.isBatchedMesh&&qe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&qe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&qe.instancing===!1||!K.isInstancedMesh&&qe.instancing===!0||K.isSkinnedMesh&&qe.skinning===!1||!K.isSkinnedMesh&&qe.skinning===!0||K.isInstancedMesh&&qe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&qe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&qe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&qe.instancingMorph===!1&&K.morphTexture!==null||qe.envMap!==Ge||ce.fog===!0&&qe.fog!==Ae||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==we.numPlanes||qe.numIntersection!==we.numIntersection)||qe.vertexAlphas!==it||qe.vertexTangents!==ot||qe.morphTargets!==Ye||qe.morphNormals!==Mt||qe.morphColors!==Nt||qe.toneMapping!==St||qe.morphTargetsCount!==ut)&&(Ct=!0):(Ct=!0,qe.__version=ce.version);let pn=qe.currentProgram;Ct===!0&&(pn=hs(ce,$,K));let hi=!1,Jt=!1,Ti=!1;const kt=pn.getUniforms(),Kn=qe.uniforms;if(Ke.useProgram(pn.program)&&(hi=!0,Jt=!0,Ti=!0),ce.id!==E&&(E=ce.id,Jt=!0),hi||A!==P){Ke.buffers.depth.getReversed()?(se.copy(P.projectionMatrix),Qx(se),Jx(se),kt.setValue(Y,"projectionMatrix",se)):kt.setValue(Y,"projectionMatrix",P.projectionMatrix),kt.setValue(Y,"viewMatrix",P.matrixWorldInverse);const Zn=kt.map.cameraPosition;Zn!==void 0&&Zn.setValue(Y,Me.setFromMatrixPosition(P.matrixWorld)),ht.logarithmicDepthBuffer&&kt.setValue(Y,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&kt.setValue(Y,"isOrthographic",P.isOrthographicCamera===!0),A!==P&&(A=P,Jt=!0,Ti=!0)}if(K.isSkinnedMesh){kt.setOptional(Y,K,"bindMatrix"),kt.setOptional(Y,K,"bindMatrixInverse");const En=K.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),kt.setValue(Y,"boneTexture",En.boneTexture,U))}K.isBatchedMesh&&(kt.setOptional(Y,K,"batchingTexture"),kt.setValue(Y,"batchingTexture",K._matricesTexture,U),kt.setOptional(Y,K,"batchingIdTexture"),kt.setValue(Y,"batchingIdTexture",K._indirectTexture,U),kt.setOptional(Y,K,"batchingColorTexture"),K._colorsTexture!==null&&kt.setValue(Y,"batchingColorTexture",K._colorsTexture,U));const Ii=le.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&nt.update(K,le,pn),(Jt||qe.receiveShadow!==K.receiveShadow)&&(qe.receiveShadow=K.receiveShadow,kt.setValue(Y,"receiveShadow",K.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Kn.envMap.value=Ge,Kn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&$.environment!==null&&(Kn.envMapIntensity.value=$.environmentIntensity),Jt&&(kt.setValue(Y,"toneMappingExposure",C.toneMappingExposure),qe.needsLights&&pa(Kn,Ti),Ae&&ce.fog===!0&&Pe.refreshFogUniforms(Kn,Ae),Pe.refreshMaterialUniforms(Kn,ce,H,he,v.state.transmissionRenderTarget[P.id]),Yl.upload(Y,ha(qe),Kn,U)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Yl.upload(Y,ha(qe),Kn,U),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&kt.setValue(Y,"center",K.center),kt.setValue(Y,"modelViewMatrix",K.modelViewMatrix),kt.setValue(Y,"normalMatrix",K.normalMatrix),kt.setValue(Y,"modelMatrix",K.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){const En=ce.uniformsGroups;for(let Zn=0,Nn=En.length;Zn<Nn;Zn++){const ma=En[Zn];X.update(ma,pn),X.bind(ma,pn)}}return pn}function pa(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function mc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,$,le){He.get(P.texture).__webglTexture=$,He.get(P.depthTexture).__webglTexture=le;const ce=He.get(P);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=le===void 0,ce.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,$){const le=He.get(P);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(P,$=0,le=0){O=P,N=$,k=le;let ce=!0,K=null,Ae=!1,Te=!1;if(P){const Ge=He.get(P);if(Ge.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(Y.FRAMEBUFFER,null),ce=!1;else if(Ge.__webglFramebuffer===void 0)U.setupRenderTarget(P);else if(Ge.__hasExternalTextures)U.rebindTextures(P,He.get(P.texture).__webglTexture,He.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ye=P.depthTexture;if(Ge.__boundDepthTexture!==Ye){if(Ye!==null&&He.has(Ye)&&(P.width!==Ye.image.width||P.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(P)}}const it=P.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Te=!0);const ot=He.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ot[$])?K=ot[$][le]:K=ot[$],Ae=!0):P.samples>0&&U.useMultisampledRTT(P)===!1?K=He.get(P).__webglMultisampledFramebuffer:Array.isArray(ot)?K=ot[le]:K=ot,z.copy(P.viewport),D.copy(P.scissor),j=P.scissorTest}else z.copy(B).multiplyScalar(H).floor(),D.copy(re).multiplyScalar(H).floor(),j=Re;if(Ke.bindFramebuffer(Y.FRAMEBUFFER,K)&&ce&&Ke.drawBuffers(P,K),Ke.viewport(z),Ke.scissor(D),Ke.setScissorTest(j),Ae){const Ge=He.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ge.__webglTexture,le)}else if(Te){const Ge=He.get(P.texture),it=$||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ge.__webglTexture,le||0,it)}E=-1},this.readRenderTargetPixels=function(P,$,le,ce,K,Ae,Te){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=He.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Te!==void 0&&(Xe=Xe[Te]),Xe){Ke.bindFramebuffer(Y.FRAMEBUFFER,Xe);try{const Ge=P.texture,it=Ge.format,ot=Ge.type;if(!ht.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-ce&&le>=0&&le<=P.height-K&&Y.readPixels($,le,ce,K,at.convert(it),at.convert(ot),Ae)}finally{const Ge=O!==null?He.get(O).__webglFramebuffer:null;Ke.bindFramebuffer(Y.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(P,$,le,ce,K,Ae,Te){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=He.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Te!==void 0&&(Xe=Xe[Te]),Xe){const Ge=P.texture,it=Ge.format,ot=Ge.type;if(!ht.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=P.width-ce&&le>=0&&le<=P.height-K){Ke.bindFramebuffer(Y.FRAMEBUFFER,Xe);const Ye=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ye),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ae.byteLength,Y.STREAM_READ),Y.readPixels($,le,ce,K,at.convert(it),at.convert(ot),0);const Mt=O!==null?He.get(O).__webglFramebuffer:null;Ke.bindFramebuffer(Y.FRAMEBUFFER,Mt);const Nt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Zx(Y,Nt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ye),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ae),Y.deleteBuffer(Ye),Y.deleteSync(Nt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,$=null,le=0){P.isTexture!==!0&&(Jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,P=arguments[1]);const ce=Math.pow(2,-le),K=Math.floor(P.image.width*ce),Ae=Math.floor(P.image.height*ce),Te=$!==null?$.x:0,Xe=$!==null?$.y:0;U.setTexture2D(P,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,le,0,0,Te,Xe,K,Ae),Ke.unbindTexture()},this.copyTextureToTexture=function(P,$,le=null,ce=null,K=0){P.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,P=arguments[1],$=arguments[2],K=arguments[3]||0,le=null);let Ae,Te,Xe,Ge,it,ot,Ye,Mt,Nt;const St=P.isCompressedTexture?P.mipmaps[K]:P.image;le!==null?(Ae=le.max.x-le.min.x,Te=le.max.y-le.min.y,Xe=le.isBox3?le.max.z-le.min.z:1,Ge=le.min.x,it=le.min.y,ot=le.isBox3?le.min.z:0):(Ae=St.width,Te=St.height,Xe=St.depth||1,Ge=0,it=0,ot=0),ce!==null?(Ye=ce.x,Mt=ce.y,Nt=ce.z):(Ye=0,Mt=0,Nt=0);const fn=at.convert($.format),ut=at.convert($.type);let qe;$.isData3DTexture?(U.setTexture3D($,0),qe=Y.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(U.setTexture2DArray($,0),qe=Y.TEXTURE_2D_ARRAY):(U.setTexture2D($,0),qe=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,$.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,$.unpackAlignment);const di=Y.getParameter(Y.UNPACK_ROW_LENGTH),Ct=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),pn=Y.getParameter(Y.UNPACK_SKIP_PIXELS),hi=Y.getParameter(Y.UNPACK_SKIP_ROWS),Jt=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,St.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,St.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ge),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,it),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,ot);const Ti=P.isDataArrayTexture||P.isData3DTexture,kt=$.isDataArrayTexture||$.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Kn=He.get(P),Ii=He.get($),En=He.get(Kn.__renderTarget),Zn=He.get(Ii.__renderTarget);Ke.bindFramebuffer(Y.READ_FRAMEBUFFER,En.__webglFramebuffer),Ke.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Nn=0;Nn<Xe;Nn++)Ti&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,He.get(P).__webglTexture,K,ot+Nn),P.isDepthTexture?(kt&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,He.get($).__webglTexture,K,Nt+Nn),Y.blitFramebuffer(Ge,it,Ae,Te,Ye,Mt,Ae,Te,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):kt?Y.copyTexSubImage3D(qe,K,Ye,Mt,Nt+Nn,Ge,it,Ae,Te):Y.copyTexSubImage2D(qe,K,Ye,Mt,Nt+Nn,Ge,it,Ae,Te);Ke.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else kt?P.isDataTexture||P.isData3DTexture?Y.texSubImage3D(qe,K,Ye,Mt,Nt,Ae,Te,Xe,fn,ut,St.data):$.isCompressedArrayTexture?Y.compressedTexSubImage3D(qe,K,Ye,Mt,Nt,Ae,Te,Xe,fn,St.data):Y.texSubImage3D(qe,K,Ye,Mt,Nt,Ae,Te,Xe,fn,ut,St):P.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,K,Ye,Mt,Ae,Te,fn,ut,St.data):P.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,K,Ye,Mt,St.width,St.height,fn,St.data):Y.texSubImage2D(Y.TEXTURE_2D,K,Ye,Mt,Ae,Te,fn,ut,St);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,di),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ct),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,pn),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,hi),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Jt),K===0&&$.generateMipmaps&&Y.generateMipmap(qe),Ke.unbindTexture()},this.copyTextureToTexture3D=function(P,$,le=null,ce=null,K=0){return P.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ce=arguments[1]||null,P=arguments[2],$=arguments[3],K=arguments[4]||0),Jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,$,le,ce,K)},this.initRenderTarget=function(P){He.get(P).__webglFramebuffer===void 0&&U.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?U.setTextureCube(P,0):P.isData3DTexture?U.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?U.setTexture2DArray(P,0):U.setTexture2D(P,0),Ke.unbindTexture()},this.resetState=function(){N=0,k=0,O=null,Ke.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}class nc extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pc extends ho{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ic=new Z,rc=new Z,vg=new Ot,Ko=new dc,Fl=new uc,Td=new Z,xg=new Z;class cw extends un{constructor(e=new Bn,t=new pc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)ic.fromBufferAttribute(t,o-1),rc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=ic.distanceTo(rc);e.setAttribute("lineDistance",new qn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Fl.copy(r.boundingSphere),Fl.applyMatrix4(o),Fl.radius+=l,e.ray.intersectsSphere(Fl)===!1)return;vg.copy(o).invert(),Ko.copy(e.ray).applyMatrix4(vg);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,p=this.isLineSegments?2:1,m=r.index,S=r.attributes.position;if(m!==null){const y=Math.max(0,u.start),w=Math.min(m.count,u.start+u.count);for(let T=y,M=w-1;T<M;T+=p){const v=m.getX(T),I=m.getX(T+1),L=Ol(this,e,Ko,h,v,I);L&&t.push(L)}if(this.isLineLoop){const T=m.getX(w-1),M=m.getX(y),v=Ol(this,e,Ko,h,T,M);v&&t.push(v)}}else{const y=Math.max(0,u.start),w=Math.min(S.count,u.start+u.count);for(let T=y,M=w-1;T<M;T+=p){const v=Ol(this,e,Ko,h,T,T+1);v&&t.push(v)}if(this.isLineLoop){const T=Ol(this,e,Ko,h,w-1,y);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Ol(s,e,t,r,o,l){const u=s.geometry.attributes.position;if(ic.fromBufferAttribute(u,o),rc.fromBufferAttribute(u,l),t.distanceSqToSegment(ic,rc,Td,xg)>r)return;Td.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Td);if(!(h<e.near||h>e.far))return{distance:h,point:xg.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const yg=new Z,Sg=new Z;class kh extends cw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)yg.fromBufferAttribute(t,o),Sg.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+yg.distanceTo(Sg);e.setAttribute("lineDistance",new qn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bd extends Rn{constructor(e,t,r,o,l,u,d,h,p,m,g,S){super(null,u,d,h,p,m,o,l,g,S),this.isCompressedTexture=!0,this.image={width:t,height:r},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class A_ extends ho{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=u_,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class C_ extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class uw extends C_{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ad=new Ot,Mg=new Z,Eg=new Z;class dw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ih,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;Mg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mg),Eg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eg),t.updateMatrixWorld(),Ad.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Ad)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class hw extends dw{constructor(){super(new S_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cd extends C_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new hw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Fh="\\[\\]\\.:\\/",fw=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",pw="[^"+Fh.replace("\\.","")+"]",mw=/((?:WC+[\/:])*)/.source.replace("WC",Oh),gw=/(WCOD+)?/.source.replace("WCOD",pw),_w=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),vw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),xw=new RegExp("^"+mw+gw+_w+vw+"$"),yw=["material","materials","bones","map"];class Sw{constructor(e,t,r){const o=r||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,o)}getValue(e,t){this.bind();const r=this._targetGroup.nCachedObjects_,o=this._bindings[r];o!==void 0&&o.getValue(e,t)}setValue(e,t){const r=this._bindings;for(let o=this._targetGroup.nCachedObjects_,l=r.length;o!==l;++o)r[o].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}}class Pt{constructor(e,t,r){this.path=t,this.parsedPath=r||Pt.parseTrackName(t),this.node=Pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,r){return e&&e.isAnimationObjectGroup?new Pt.Composite(e,t,r):new Pt(e,t,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fw,"")}static parseTrackName(e){const t=xw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const r={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},o=r.nodeName&&r.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){const l=r.nodeName.substring(o+1);yw.indexOf(l)!==-1&&(r.nodeName=r.nodeName.substring(0,o),r.objectName=l)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const r=e.skeleton.getBoneByName(t);if(r!==void 0)return r}if(e.children){const r=function(l){for(let u=0;u<l.length;u++){const d=l[u];if(d.name===t||d.uuid===t)return d;const h=r(d.children);if(h)return h}return null},o=r(e.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const r=this.resolvedProperty;for(let o=0,l=r.length;o!==l;++o)e[t++]=r[o]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const r=this.resolvedProperty;for(let o=0,l=r.length;o!==l;++o)r[o]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const r=this.resolvedProperty;for(let o=0,l=r.length;o!==l;++o)r[o]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const r=this.resolvedProperty;for(let o=0,l=r.length;o!==l;++o)r[o]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,r=t.objectName,o=t.propertyName;let l=t.propertyIndex;if(e||(e=Pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let p=t.objectIndex;switch(r){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===p){p=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(p!==void 0){if(e[p]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[p]}}const u=e[o];if(u===void 0){const p=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+p+"."+o+" but it wasn't found.",e);return}let d=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?d=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(d=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(l!==void 0){if(o==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[l]!==void 0&&(l=e.morphTargetDictionary[l])}h=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=l}else u.fromArray!==void 0&&u.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=u):Array.isArray(u)?(h=this.BindingType.EntireArray,this.resolvedProperty=u):this.propertyName=o;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Pt.Composite=Sw;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const wg=new Ot;class Mw{constructor(e,t,r=0,o=1/0){this.ray=new dc(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new Lh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wg),this}intersectObject(e,t=!0,r=[]){return vh(e,this,r,t),r.sort(Tg),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)vh(e[o],this,r,t);return r.sort(Tg),r}}function Tg(s,e){return s.distance-e.distance}function vh(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=s.children;for(let u=0,d=l.length;u<d;u++)vh(l[u],e,t,!0)}}class bg{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Sn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ew extends kh{constructor(e=10,t=10,r=4473924,o=8947848){r=new vt(r),o=new vt(o);const l=t/2,u=e/t,d=e/2,h=[],p=[];for(let S=0,y=0,w=-d;S<=t;S++,w+=u){h.push(-d,0,w,d,0,w),h.push(w,0,-d,w,0,d);const T=S===l?r:o;T.toArray(p,y),y+=3,T.toArray(p,y),y+=3,T.toArray(p,y),y+=3,T.toArray(p,y),y+=3}const m=new Bn;m.setAttribute("position",new qn(h,3)),m.setAttribute("color",new qn(p,3));const g=new pc({vertexColors:!0,toneMapped:!1});super(m,g),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class ww extends kh{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],r=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],o=new Bn;o.setAttribute("position",new qn(t,3)),o.setAttribute("color",new qn(r,3));const l=new pc({vertexColors:!0,toneMapped:!1});super(o,l),this.type="AxesHelper"}setColors(e,t,r){const o=new vt,l=this.geometry.attributes.color.array;return o.set(e),o.toArray(l,0),o.toArray(l,3),o.set(t),o.toArray(l,6),o.toArray(l,9),o.set(r),o.toArray(l,12),o.toArray(l,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Tw extends us{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);const Ag={type:"change"},zh={type:"start"},R_={type:"end"},zl=new dc,Cg=new Ki,bw=Math.cos(70*ec.DEG2RAD),nn=new Z,On=2*Math.PI,Ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rd=1e-6;class Aw extends Tw{constructor(e,t=null){super(e,t),this.state=Ut.NONE,this.enabled=!0,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Js.ROTATE,MIDDLE:Js.DOLLY,RIGHT:Js.PAN},this.touches={ONE:Zs.ROTATE,TWO:Zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new Ur,this._lastTargetPosition=new Z,this._quat=new Ur().setFromUnitVectors(e.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bg,this._sphericalDelta=new bg,this._scale=1,this._panOffset=new Z,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new Z,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Rw.bind(this),this._onPointerDown=Cw.bind(this),this._onPointerUp=Pw.bind(this),this._onContextMenu=Fw.bind(this),this._onMouseWheel=Dw.bind(this),this._onKeyDown=Iw.bind(this),this._onTouchStart=Uw.bind(this),this._onTouchMove=kw.bind(this),this._onMouseDown=Nw.bind(this),this._onMouseMove=Lw.bind(this),this._interceptControlDown=Ow.bind(this),this._interceptControlUp=zw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ag),this.update(),this.state=Ut.NONE}update(e=null){const t=this.object.position;nn.copy(t).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===Ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=On:r>Math.PI&&(r-=On),o<-Math.PI?o+=On:o>Math.PI&&(o-=On),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),t.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=nn.length();u=this._clampDistance(d*this._scale);const h=d-u;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new Z(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const p=new Z(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),u=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(zl.origin.copy(this.object.position),zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zl.direction))<bw?this.object.lookAt(this.target):(Cg.setFromNormalAndCoplanarPoint(this.object.up,this.target),zl.intersectPlane(Cg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Rd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rd||this._lastTargetPosition.distanceToSquared(this.target)>Rd?(this.dispatchEvent(Ag),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nn.setFromMatrixColumn(t,0),nn.multiplyScalar(-e),this._panOffset.add(nn)}_panUp(e,t){this.screenSpacePanning===!0?nn.setFromMatrixColumn(t,1):(nn.setFromMatrixColumn(t,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(e),this._panOffset.add(nn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;nn.copy(o).sub(this.target);let l=nn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new dt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function Cw(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Rw(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Pw(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(R_),this.state=Ut.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Nw(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ut.DOLLY;break;case Js.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ut.ROTATE}break;case Js.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ut.PAN}break;default:this.state=Ut.NONE}this.state!==Ut.NONE&&this.dispatchEvent(zh)}function Lw(s){switch(this.state){case Ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Dw(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ut.NONE||(s.preventDefault(),this.dispatchEvent(zh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(R_))}function Iw(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Uw(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Zs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Ut.TOUCH_ROTATE;break;case Zs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Ut.TOUCH_PAN;break;default:this.state=Ut.NONE}break;case 2:switch(this.touches.TWO){case Zs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ut.TOUCH_DOLLY_PAN;break;case Zs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ut.TOUCH_DOLLY_ROTATE;break;default:this.state=Ut.NONE}break;default:this.state=Ut.NONE}this.state!==Ut.NONE&&this.dispatchEvent(zh)}function kw(s){switch(this._trackPointer(s),this.state){case Ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ut.NONE}}function Fw(s){this.enabled!==!1&&s.preventDefault()}function Ow(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zw(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const is={aluminum:{label:"6061 铝合金",density:2.7,color:12109012,metalness:.72,roughness:.28},steel:{label:"304 不锈钢",density:7.93,color:10134706,metalness:.85,roughness:.22},anodized:{label:"阳极氧化蓝",density:2.7,color:3900150,metalness:.62,roughness:.3},abs:{label:"ABS 工程塑料",density:1.05,color:14870768,metalness:.08,roughness:.45},brass:{label:"H62 黄铜",density:8.43,color:13935432,metalness:.82,roughness:.25}},Bw=Ue.forwardRef(function({buildResult:e,isBuilding:t,materialKey:r,onMaterialChange:o,onQuickAction:l},u){const d=Ue.useRef(null),h=Ue.useRef(null),[p,m]=Ue.useState("shaded_edges"),[g,S]=Ue.useState(!1),[y,w]=Ue.useState("Z"),[T,M]=Ue.useState(100),[v,I]=Ue.useState(null),[L,C]=Ue.useState(!1);Ue.useEffect(()=>{const D=d.current;if(!D)return;const j=new nc;j.background=null;const Q=new oi(40,D.clientWidth/Math.max(1,D.clientHeight),.1,5e3);Q.up.set(0,0,1),Q.position.set(160,-160,125);const q=new lw({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});q.setPixelRatio(Math.min(window.devicePixelRatio,2)),q.setSize(D.clientWidth,D.clientHeight),q.localClippingEnabled=!0,q.toneMapping=Zg,q.toneMappingExposure=1.15,D.appendChild(q.domElement);const ee=new Aw(Q,q.domElement);ee.enableDamping=!0,ee.dampingFactor=.08,ee.screenSpacePanning=!0;const he=new uw(14412542,1976635,1);he.position.set(0,0,300),j.add(he);const H=new Cd(16777215,1.8);H.position.set(180,-140,240),j.add(H);const ue=new Cd(9684477,.9);ue.position.set(-200,160,120),j.add(ue);const te=new Cd(16317180,.7);te.position.set(0,220,-100),j.add(te);const B=new Ew(300,30,3359061,1976635);B.rotation.x=Math.PI/2,j.add(B);const re=new ww(45);j.add(re);const Re=new ta;j.add(Re);const ie=new Ki(new Z(0,0,-1),9999),fe=new Mw,Se=new dt;let se={x:0,y:0};const pe=Ze=>{se={x:Ze.clientX,y:Ze.clientY}},Me=Ze=>{if(Math.hypot(Ze.clientX-se.x,Ze.clientY-se.y)>5)return;const Gt=h.current;if(!Gt?.solidMesh||!Gt?.faceGroups?.length)return;const ct=q.domElement.getBoundingClientRect();Se.x=(Ze.clientX-ct.left)/ct.width*2-1,Se.y=-((Ze.clientY-ct.top)/ct.height)*2+1,fe.setFromCamera(Se,Q);const ht=fe.intersectObject(Gt.solidMesh,!1);if(ht.length>0){const Ke=ht[0].faceIndex*3,Et=Gt.faceGroups.find(He=>Ke>=He.start&&Ke<He.start+He.count);if(Et&&Gt.faceInfos?.[Et.faceId]){const He=Gt.faceInfos[Et.faceId];I(He),N(Gt,Et);return}}I(null),V(Gt)};q.domElement.addEventListener("pointerdown",pe),q.domElement.addEventListener("pointerup",Me);let Ce=0;const st=()=>{Ce=requestAnimationFrame(st),ee.update(),q.render(j,Q)};st();const tt=new ResizeObserver(()=>{if(!D)return;const Ze=D.clientWidth,Y=Math.max(1,D.clientHeight);Q.aspect=Ze/Y,Q.updateProjectionMatrix(),q.setSize(Ze,Y)});return tt.observe(D),h.current={scene:j,camera:Q,renderer:q,controls:ee,modelGroup:Re,clipPlane:ie,solidMesh:null,edgeLines:null,highlightMesh:null,faceGroups:[],faceInfos:[],bbox:null,hasFittedOnce:!1},()=>{cancelAnimationFrame(Ce),tt.disconnect(),q.domElement.removeEventListener("pointerdown",pe),q.domElement.removeEventListener("pointerup",Me),ee.dispose(),q.dispose(),q.domElement.parentNode===D&&D.removeChild(q.domElement)}},[]);function V(D){D.highlightMesh&&(D.modelGroup.remove(D.highlightMesh),D.highlightMesh.geometry.dispose(),D.highlightMesh.material.dispose(),D.highlightMesh=null)}function N(D,j){if(V(D),!D.solidMesh)return;const Q=D.solidMesh.geometry,q=Q.getIndex(),ee=Q.getAttribute("position"),he=Q.getAttribute("normal");if(!q)return;const H=[];for(let re=j.start;re<j.start+j.count;re++)H.push(q.getX(re));const ue=new Bn;ue.setAttribute("position",ee),ue.setAttribute("normal",he),ue.setIndex(H);const te=new Dh({color:3718648,transparent:!0,opacity:.45,side:ai,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),B=new ci(ue,te);D.modelGroup.add(B),D.highlightMesh=B}function k(D="iso"){const j=h.current;if(!j||!j.bbox)return;const{min:Q,max:q}=j.bbox,ee=new Z((Q[0]+q[0])/2,(Q[1]+q[1])/2,(Q[2]+q[2])/2),H=Math.max(q[0]-Q[0],q[1]-Q[1],q[2]-Q[2],20)*1.95,ue={iso:new Z(1,-1,.82),front:new Z(0,-1,.001),back:new Z(0,1,.001),right:new Z(1,0,.001),left:new Z(-1,0,.001),top:new Z(.001,-.001,1)},te=(ue[D]||ue.iso).clone().normalize();j.camera.position.copy(ee).addScaledVector(te,H),j.controls.target.copy(ee),j.controls.update()}Ue.useImperativeHandle(u,()=>({fitCamera:k,captureSnapshot:()=>{const D=h.current;return D?(D.renderer.render(D.scene,D.camera),D.renderer.domElement.toDataURL("image/png")):null},captureSixViews:()=>{const D=h.current;if(!D||!D.bbox)return[];const{renderer:j,scene:Q,camera:q,controls:ee,bbox:he}=D,H=q.position.clone(),ue=ee.target.clone(),{min:te,max:B}=he,re=new Z((te[0]+B[0])/2,(te[1]+B[1])/2,(te[2]+B[2])/2),ie=Math.max(B[0]-te[0],B[1]-te[1],B[2]-te[2],20)*2,fe=[{key:"FTL",label:"Front-Top-Left",dir:[-1,-1,.85]},{key:"BBR",label:"Back-Bottom-Right",dir:[1,1,-.75]},{key:"BTL",label:"Back-Top-Left",dir:[-1,1,.85]},{key:"FBR",label:"Front-Bottom-Right",dir:[1,-1,-.75]},{key:"TOP",label:"Top View",dir:[.001,-.001,1]},{key:"RIGHT",label:"Right View",dir:[1,0,.001]}],Se=Q.background;Q.background=new vt(988970);const se=fe.map(pe=>{const Me=new Z(...pe.dir).normalize();return q.position.copy(re).addScaledVector(Me,ie),q.lookAt(re),j.render(Q,q),{key:pe.key,label:pe.label,dataUrl:j.domElement.toDataURL("image/jpeg",.82)}});return Q.background=Se,q.position.copy(H),ee.target.copy(ue),ee.update(),j.render(Q,q),se}})),Ue.useEffect(()=>{const D=h.current;if(!D||!e?.mesh)return;V(D),D.solidMesh&&(D.modelGroup.remove(D.solidMesh),D.solidMesh.geometry.dispose(),D.solidMesh.material.dispose(),D.solidMesh=null),D.edgeLines&&(D.modelGroup.remove(D.edgeLines),D.edgeLines.geometry.dispose(),D.edgeLines.material.dispose(),D.edgeLines=null);const{mesh:j,edges:Q,faceInfos:q,metrics:ee}=e,he=new Bn;he.setAttribute("position",new Ht(j.vertices,3)),he.setAttribute("normal",new Ht(j.normals,3)),he.setIndex(new Ht(j.triangles,1));const H=is[r]||is.aluminum,ue=new A_({color:H.color,metalness:H.metalness,roughness:H.roughness,side:ai,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,clippingPlanes:g?[D.clipPlane]:[],wireframe:p==="wireframe",transparent:p==="xray",opacity:p==="xray"?.35:1}),te=new ci(he,ue);if(D.modelGroup.add(te),D.solidMesh=te,D.faceGroups=j.faceGroups||[],D.faceInfos=q||[],D.bbox=ee?.bbox||null,Q?.lines?.length){const B=new Bn;B.setAttribute("position",new Ht(Q.lines,3));const re=new pc({color:p==="xray"?3718648:988970,transparent:!0,opacity:p==="shaded"?0:.72,clippingPlanes:g?[D.clipPlane]:[]}),Re=new kh(B,re);D.modelGroup.add(Re),D.edgeLines=Re}I(null),!D.hasFittedOnce&&D.bbox&&(k("iso"),D.hasFittedOnce=!0)},[e]),Ue.useEffect(()=>{const D=h.current;if(!D)return;if(D.bbox&&g){const q=y==="X"?0:y==="Y"?1:2,ee=D.bbox.min[q],he=D.bbox.max[q],H=ee+(he-ee)*T/100,ue=y==="X"?new Z(-1,0,0):y==="Y"?new Z(0,-1,0):new Z(0,0,-1);D.clipPlane.set(ue,H)}const j=g?[D.clipPlane]:[],Q=is[r]||is.aluminum;if(D.solidMesh){const q=D.solidMesh.material;q.color.setHex(Q.color),q.metalness=Q.metalness,q.roughness=Q.roughness,q.wireframe=p==="wireframe",q.transparent=p==="xray",q.opacity=p==="xray"?.35:1,q.clippingPlanes=j,q.needsUpdate=!0}if(D.edgeLines){const q=D.edgeLines.material;q.color.setHex(p==="xray"?3718648:988970),q.opacity=p==="shaded"?0:.72,q.clippingPlanes=j,q.needsUpdate=!0}},[p,r,g,y,T]);const O=e?.metrics,E=is[r]||is.aluminum,A=O?(O.volumeCm3*E.density).toFixed(1):"--",z=()=>{v?.qlSuggestion&&(navigator.clipboard?.writeText(v.qlSuggestion),C(!0),setTimeout(()=>C(!1),1200))};return x.jsxs("div",{className:"viewport-container",children:[x.jsx("div",{ref:d,style:{width:"100%",height:"100%"}}),x.jsxs("div",{className:"viewport-toolbar",children:[x.jsxs("button",{className:`btn btn-xs ${p==="shaded_edges"?"btn-active":"btn-ghost"}`,onClick:()=>m("shaded_edges"),title:"着色 + B-Rep 边线",children:[x.jsx(Bg,{size:13})," 着色+边线"]}),x.jsx("button",{className:`btn btn-xs ${p==="shaded"?"btn-active":"btn-ghost"}`,onClick:()=>m("shaded"),title:"纯实体着色",children:"实体"}),x.jsxs("button",{className:`btn btn-xs ${p==="xray"?"btn-active":"btn-ghost"}`,onClick:()=>m("xray"),title:"半透明 X-Ray 透视",children:[x.jsx(Wg,{size:13})," 透视"]}),x.jsxs("button",{className:`btn btn-xs ${p==="wireframe"?"btn-active":"btn-ghost"}`,onClick:()=>m("wireframe"),title:"三角网格线框",children:[x.jsx(Yg,{size:13})," 线框"]}),x.jsxs("button",{className:`btn btn-xs ${g?"btn-active":"btn-ghost"}`,onClick:()=>S(D=>!D),title:"剖切面检查内部结构",children:[x.jsx(kv,{size:13})," 剖切"]}),x.jsx("select",{className:"select",style:{width:112,padding:"3px 6px",fontSize:11.5},value:r,onChange:D=>o(D.target.value),title:"工程材质与质量估算",children:Object.entries(is).map(([D,j])=>x.jsx("option",{value:D,children:j.label},D))})]}),g&&x.jsxs("div",{className:"section-cut-bar",children:[x.jsx("span",{style:{fontSize:11.5,color:"var(--text-2)",fontWeight:600},children:"剖切轴"}),["X","Y","Z"].map(D=>x.jsx("button",{className:`btn btn-xs ${y===D?"btn-active":""}`,onClick:()=>w(D),children:D},D)),x.jsx("input",{type:"range",min:5,max:100,value:T,onChange:D=>M(Number(D.target.value)),className:"param-slider",style:{width:130}}),x.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:11},children:[T,"%"]})]}),x.jsx("div",{className:"viewport-views",children:x.jsxs("div",{className:"view-btn-group",children:[[["iso","等轴"],["front","前视"],["top","俯视"],["right","右视"]].map(([D,j])=>x.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>k(D),children:j},D)),x.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>k("iso"),title:"适配视图",children:x.jsx(Lv,{size:12})})]})}),t&&x.jsx("div",{className:"building-overlay",children:x.jsxs("div",{className:"building-pill",children:[x.jsx(oc,{size:14,className:"spin",style:{color:"var(--accent)"}}),x.jsx("span",{children:"OpenCASCADE B-Rep 内核重算中..."})]})}),x.jsxs("div",{className:"viewport-hud-bottom",children:[O&&x.jsxs("div",{className:"hud-card",children:[x.jsxs("div",{className:"hud-metric",children:[x.jsx("span",{className:"hud-metric-label",children:"包围盒 (mm)"}),x.jsxs("span",{className:"hud-metric-val",children:[O.bbox.x," × ",O.bbox.y," × ",O.bbox.z]})]}),x.jsxs("div",{className:"hud-metric",children:[x.jsx("span",{className:"hud-metric-label",children:"体积 / 估算质量"}),x.jsxs("span",{className:"hud-metric-val",children:[O.volumeCm3," cm³ · ",A," g"]})]}),x.jsxs("div",{className:"hud-metric",children:[x.jsx("span",{className:"hud-metric-label",children:"B-Rep 拓扑"}),x.jsxs("span",{className:"hud-metric-val",children:[O.faceCount," 面 · ",O.edgeCount," 边"]})]}),x.jsxs("div",{className:"hud-metric",children:[x.jsx("span",{className:"hud-metric-label",children:"流形 / 耗时"}),x.jsxs("span",{className:`hud-metric-val ${O.watertight?"ok":""}`,children:[O.watertight?"WT=OK":"OPEN"," · ",O.buildMs," ms"]})]})]}),v&&x.jsxs("div",{className:"selection-pill",children:[x.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:3},children:[x.jsxs("div",{style:{fontSize:11.5,fontWeight:600,color:"#e0f2fe"},children:["选中 B-Rep 面 #",v.id," · ",v.geomType," (",v.area," mm²)"]}),x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[x.jsx("code",{style:{fontFamily:"var(--font-mono)",fontSize:11,color:"#7dd3fc"},children:v.qlSuggestion}),x.jsx("button",{className:"btn btn-xs",onClick:z,title:"复制 QL 选择器",children:L?x.jsx(Vg,{size:11}):x.jsx(jg,{size:11})})]})]}),l&&x.jsxs("div",{style:{display:"flex",gap:4},children:[x.jsx("button",{className:"btn btn-xs btn-primary",onClick:()=>l("shell",v.primaryTag),title:"以此面为开口向内抽壳",children:"抽壳"}),x.jsx("button",{className:"btn btn-xs",onClick:()=>l("fillet",v.primaryTag),title:"对此语义边倒圆角",children:"倒圆角"}),x.jsx("button",{className:"btn btn-xs",onClick:()=>l("chamfer",v.primaryTag),title:"对此语义边倒斜角",children:"倒斜角"})]})]})]})]})}),Rg={box:{label:"拉伸长方体 (Box)",props:{width:"60",depth:"40",height:"15",cornerRadius:"0",x:"0",y:"0",z:"0",operation:"union"}},cylinder:{label:"圆柱体 / 圆孔 (Cylinder)",props:{radius:"18",height:"20",x:"0",y:"0",z:"0",operation:"union"}},hole_pattern:{label:"阵列孔特征 (Hole Pattern)",props:{patternType:"radial",diameter:"8",count:"6",pcd:"70",cols:"2",rows:"2",spacingX:"40",spacingY:"26"}},shell:{label:"抽壳挖空 (Shell)",props:{face:"top",thickness:"2.5"}},fillet:{label:"语义倒圆角 (Fillet)",props:{selector:"top",radius:"2.0"}},chamfer:{label:"语义倒斜角 (Chamfer)",props:{selector:"top",distance:"1.5"}}};function Vw({mode:s,onModeChange:e,params:t,onParamsChange:r,features:o,onFeaturesChange:l,onOpenSketch:u}){const[d,h]=Ue.useState("params"),[p,m]=Ue.useState(null),[g,S]=Ue.useState(!1),[y,w]=Ue.useState({key:"dim_a",label:"新尺寸",value:20,min:1,max:200,step:1,unit:"mm"}),[T,M]=Ue.useState("box"),v=(E,A)=>{const z=Number(A);if(!Number.isFinite(z))return;const D=t.map((j,Q)=>Q===E?{...j,value:z}:j);r(D)},I=E=>{r(t.filter((A,z)=>z!==E))},L=()=>{const E=y.key.trim().replace(/[^a-zA-Z0-9_]/g,"_");!E||t.some(A=>A.key===E)||(r([...t,{...y,key:E,value:Number(y.value)||10,min:Number(y.min)||1,max:Number(y.max)||200,step:Number(y.step)||1}]),S(!1),w({key:`p_${t.length+1}`,label:"新参数",value:20,min:1,max:200,step:1,unit:"mm"}))},C=E=>{const A=Rg[E];if(!A)return;const z={id:`feat_${Date.now()}`,name:A.label.split(" ")[0],type:E,suppressed:!1,props:{...A.props}},D=[...o,z];l(D),m(z.id),s!=="timeline"&&e("timeline")},V=(E,A,z)=>{l(o.map(D=>D.id===E?{...D,props:{...D.props,[A]:z}}:D))},N=E=>{l(o.map(A=>A.id===E?{...A,suppressed:!A.suppressed}:A))},k=E=>{l(o.filter(A=>A.id!==E)),p===E&&m(null)},O=(E,A)=>{const z=E+A;if(z<0||z>=o.length)return;const D=[...o];[D[E],D[z]]=[D[z],D[E]],l(D)};return x.jsxs("div",{className:"left-pane",children:[x.jsxs("div",{className:"panel-tabs",children:[x.jsxs("button",{className:`panel-tab ${d==="params"?"active":""}`,onClick:()=>h("params"),children:[x.jsx(Bv,{size:13})," 参数变量 (",t.length,")"]}),x.jsxs("button",{className:`panel-tab ${d==="timeline"?"active":""}`,onClick:()=>h("timeline"),children:[x.jsx(Pv,{size:13})," 特征时间线 (",o.length,")"]})]}),d==="params"&&x.jsxs("div",{className:"panel-scroll",children:[x.jsxs("div",{className:"section-header",children:[x.jsx("span",{className:"section-title",children:"全局驱动参数 (Global Variables)"}),x.jsxs("button",{className:"btn btn-xs btn-primary",onClick:()=>S(E=>!E),children:[x.jsx(vm,{size:12})," 新增"]})]}),g&&x.jsxs("div",{className:"param-card",style:{borderColor:"var(--accent)"},children:[x.jsxs("div",{className:"feature-props",style:{marginTop:0,paddingTop:0,borderTop:"none"},children:[x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"变量名 (代码引用)"}),x.jsx("input",{className:"input",value:y.key,onChange:E=>w({...y,key:E.target.value})})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"中文名称"}),x.jsx("input",{className:"input",value:y.label,onChange:E=>w({...y,label:E.target.value})})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"初始值"}),x.jsx("input",{type:"number",className:"input",value:y.value,onChange:E=>w({...y,value:E.target.value})})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"范围上限"}),x.jsx("input",{type:"number",className:"input",value:y.max,onChange:E=>w({...y,max:E.target.value})})]})]}),x.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:6,marginTop:8},children:[x.jsx("button",{className:"btn btn-xs",onClick:()=>S(!1),children:"取消"}),x.jsx("button",{className:"btn btn-xs btn-primary",onClick:L,children:"添加参数"})]})]}),t.length===0&&x.jsx("div",{style:{color:"var(--text-2)",fontSize:12,padding:"16px 6px",textAlign:"center"},children:"暂无全局参数，点击「新增」添加可实时拖动的驱动尺寸。"}),t.map((E,A)=>x.jsxs("div",{className:"param-card",children:[x.jsxs("div",{className:"param-row-top",children:[x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0},children:[x.jsx("span",{className:"param-name",children:E.label||E.key}),x.jsx("span",{className:"param-key",children:E.key})]}),x.jsxs("div",{className:"param-input-wrap",children:[x.jsx("input",{type:"number",className:"param-num-input",value:E.value,step:E.step||1,onChange:z=>v(A,z.target.value)}),x.jsx("span",{className:"param-unit",children:E.unit==="cnt"?"个":E.unit||"mm"}),x.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>I(A),title:"删除参数",children:x.jsx(ql,{size:11})})]})]}),x.jsx("input",{type:"range",className:"param-slider",min:E.min??1,max:E.max??Math.max(200,E.value*2),step:E.step??1,value:E.value,onChange:z=>v(A,z.target.value)})]},E.key)),x.jsxs("div",{style:{marginTop:12,padding:10,borderRadius:"var(--radius-sm)",background:"rgba(56, 189, 248, 0.06)",border:"1px solid rgba(56, 189, 248, 0.2)",fontSize:11.5,color:"var(--text-2)",lineHeight:1.5},children:[x.jsx("strong",{style:{color:"var(--accent)"},children:"参数联动提示："}),"拖动滑块或输入数值后，OpenCASCADE B-Rep 实体会自动重算；导出 SolidWorks 方程式表（",x.jsx("code",{children:".txt"}),"）时将自动保留全部变量名与数值。"]})]}),d==="timeline"&&x.jsxs("div",{className:"panel-scroll",children:[x.jsxs("div",{className:"section-header",children:[x.jsx("span",{className:"section-title",children:"建模特征树 (FeatureManager)"}),x.jsxs("button",{className:"btn btn-xs btn-primary",onClick:u,children:[x.jsx(Sh,{size:12})," 2D 草图拉伸"]})]}),s!=="timeline"&&x.jsxs("div",{style:{padding:"8px 10px",marginBottom:10,borderRadius:"var(--radius-sm)",background:"var(--warn-dim)",border:"1px solid rgba(245, 158, 11, 0.35)",fontSize:11.5,display:"flex",alignItems:"center",justifyContent:"space-between",gap:6},children:[x.jsxs("span",{children:["当前处于 ",x.jsx("b",{children:s.toUpperCase()})," 代码驱动模式"]}),x.jsx("button",{className:"btn btn-xs btn-primary",onClick:()=>e("timeline"),children:"切回时间线驱动"})]}),x.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[x.jsx("select",{className:"select",value:T,onChange:E=>M(E.target.value),children:Object.entries(Rg).map(([E,A])=>x.jsx("option",{value:E,children:A.label},E))}),x.jsxs("button",{className:"btn btn-sm btn-primary",onClick:()=>C(T),children:[x.jsx(vm,{size:13})," 添加"]})]}),o.length===0?x.jsxs("div",{style:{color:"var(--text-2)",fontSize:12,padding:18,textAlign:"center",border:"1px dashed var(--border)",borderRadius:8},children:["当前案例直接由右侧 ",x.jsx("b",{children:"ECIP 脚本"})," 定义高级特征（如放样/旋转/扫掠）。",x.jsx("br",{}),"你也可以点击上方「添加」或「2D 草图拉伸」从时间线开始构建零件。"]}):x.jsx("div",{className:"timeline-list",children:o.map((E,A)=>{const z=p===E.id;return x.jsxs("div",{className:`feature-item ${z?"selected":""} ${E.suppressed?"suppressed":""}`,children:[x.jsxs("div",{className:"feature-top",children:[x.jsxs("div",{className:"feature-title-wrap",onClick:()=>m(z?null:E.id),children:[x.jsx("span",{className:"feature-idx",children:A+1}),x.jsx("span",{className:"feature-name",children:E.name}),x.jsx("span",{className:"feature-type-tag",children:E.type})]}),x.jsxs("div",{className:"feature-actions",children:[x.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>O(A,-1),title:"上移",children:x.jsx(bv,{size:12})}),x.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>O(A,1),title:"下移",children:x.jsx(Tv,{size:12})}),x.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>N(E.id),title:E.suppressed?"解除压缩":"压缩抑制",children:E.suppressed?x.jsx(Cv,{size:12}):x.jsx(Wg,{size:12})}),x.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:()=>k(E.id),title:"删除",children:x.jsx(ql,{size:12})})]})]}),z&&x.jsxs("div",{className:"feature-props",children:[(E.type==="box"||E.type==="cylinder"||E.type==="sketch_extrude")&&x.jsxs("div",{className:"prop-field full",children:[x.jsx("span",{className:"prop-label",children:"布尔运算"}),x.jsxs("select",{className:"select",value:E.props.operation||"union",onChange:D=>V(E.id,"operation",D.target.value),children:[x.jsx("option",{value:"union",children:"合并 / 凸台 (Union)"}),x.jsx("option",{value:"cut",children:"切除 / 挖孔 (Cut)"})]})]}),E.type==="box"&&x.jsxs(x.Fragment,{children:[x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"宽 X (表达式/mm)"}),x.jsx("input",{className:"input",value:E.props.width,onChange:D=>V(E.id,"width",D.target.value)})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"深 Y (表达式/mm)"}),x.jsx("input",{className:"input",value:E.props.depth,onChange:D=>V(E.id,"depth",D.target.value)})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"高 Z (表达式/mm)"}),x.jsx("input",{className:"input",value:E.props.height,onChange:D=>V(E.id,"height",D.target.value)})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"四角圆角 R"}),x.jsx("input",{className:"input",value:E.props.cornerRadius??"0",onChange:D=>V(E.id,"cornerRadius",D.target.value)})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"偏移 X / Y"}),x.jsxs("div",{style:{display:"flex",gap:4},children:[x.jsx("input",{className:"input",value:E.props.x??"0",onChange:D=>V(E.id,"x",D.target.value)}),x.jsx("input",{className:"input",value:E.props.y??"0",onChange:D=>V(E.id,"y",D.target.value)})]})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"偏移 Z"}),x.jsx("input",{className:"input",value:E.props.z??"0",onChange:D=>V(E.id,"z",D.target.value)})]})]}),E.type==="cylinder"&&x.jsxs(x.Fragment,{children:[x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"半径 R (可用参数)"}),x.jsx("input",{className:"input",value:E.props.radius,onChange:D=>V(E.id,"radius",D.target.value)})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"高度 H"}),x.jsx("input",{className:"input",value:E.props.height,onChange:D=>V(E.id,"height",D.target.value)})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"中心 X / Y"}),x.jsxs("div",{style:{display:"flex",gap:4},children:[x.jsx("input",{className:"input",value:E.props.x??"0",onChange:D=>V(E.id,"x",D.target.value)}),x.jsx("input",{className:"input",value:E.props.y??"0",onChange:D=>V(E.id,"y",D.target.value)})]})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"起始 Z"}),x.jsx("input",{className:"input",value:E.props.z??"0",onChange:D=>V(E.id,"z",D.target.value)})]})]}),E.type==="hole_pattern"&&x.jsxs(x.Fragment,{children:[x.jsxs("div",{className:"prop-field full",children:[x.jsx("span",{className:"prop-label",children:"阵列类型"}),x.jsxs("select",{className:"select",value:E.props.patternType||"radial",onChange:D=>V(E.id,"patternType",D.target.value),children:[x.jsx("option",{value:"radial",children:"圆周阵列 (Bolt Circle)"}),x.jsx("option",{value:"grid",children:"矩形网格阵列 (Grid)"})]})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"孔径 D"}),x.jsx("input",{className:"input",value:E.props.diameter,onChange:D=>V(E.id,"diameter",D.target.value)})]}),E.props.patternType==="grid"?x.jsxs(x.Fragment,{children:[x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"列数 / 行数"}),x.jsxs("div",{style:{display:"flex",gap:4},children:[x.jsx("input",{className:"input",value:E.props.cols??"2",onChange:D=>V(E.id,"cols",D.target.value)}),x.jsx("input",{className:"input",value:E.props.rows??"2",onChange:D=>V(E.id,"rows",D.target.value)})]})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"X 间距"}),x.jsx("input",{className:"input",value:E.props.spacingX??"40",onChange:D=>V(E.id,"spacingX",D.target.value)})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"Y 间距"}),x.jsx("input",{className:"input",value:E.props.spacingY??"24",onChange:D=>V(E.id,"spacingY",D.target.value)})]})]}):x.jsxs(x.Fragment,{children:[x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"孔数量 N"}),x.jsx("input",{className:"input",value:E.props.count??"6",onChange:D=>V(E.id,"count",D.target.value)})]}),x.jsxs("div",{className:"prop-field full",children:[x.jsx("span",{className:"prop-label",children:"分度圆直径 PCD"}),x.jsx("input",{className:"input",value:E.props.pcd??"80",onChange:D=>V(E.id,"pcd",D.target.value)})]})]})]}),E.type==="shell"&&x.jsxs(x.Fragment,{children:[x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"开口面语义标签"}),x.jsxs("select",{className:"select",value:E.props.face||"top",onChange:D=>V(E.id,"face",D.target.value),children:[x.jsx("option",{value:"top",children:"top (顶面)"}),x.jsx("option",{value:"bottom",children:"bottom (底面)"}),x.jsx("option",{value:"front",children:"front (前面)"}),x.jsx("option",{value:"back",children:"back (后面)"}),x.jsx("option",{value:"left",children:"left (左面)"}),x.jsx("option",{value:"right",children:"right (右面)"})]})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"壁厚 (mm)"}),x.jsx("input",{className:"input",value:E.props.thickness,onChange:D=>V(E.id,"thickness",D.target.value)})]})]}),(E.type==="fillet"||E.type==="chamfer")&&x.jsxs(x.Fragment,{children:[x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"QL 语义边选择器"}),x.jsxs("select",{className:"select",value:E.props.selector||"top",onChange:D=>V(E.id,"selector",D.target.value),children:[x.jsx("option",{value:"top",children:"top (顶面边)"}),x.jsx("option",{value:"bottom",children:"bottom (底面边)"}),x.jsx("option",{value:"vertical",children:"vertical (竖直边)"}),x.jsx("option",{value:"circle",children:"circle (圆弧/孔边)"}),x.jsx("option",{value:"all",children:"all (全部边)"})]})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:E.type==="fillet"?"圆角半径 R":"倒角距离 C"}),x.jsx("input",{className:"input",value:E.type==="fillet"?E.props.radius:E.props.distance,onChange:D=>V(E.id,E.type==="fillet"?"radius":"distance",D.target.value)})]})]}),E.type==="sketch_extrude"&&x.jsxs(x.Fragment,{children:[x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"草图平面"}),x.jsxs("select",{className:"select",value:E.props.plane||"XY",onChange:D=>V(E.id,"plane",D.target.value),children:[x.jsx("option",{value:"XY",children:"XY (顶平面)"}),x.jsx("option",{value:"XZ",children:"XZ (前平面)"}),x.jsx("option",{value:"YZ",children:"YZ (右平面)"})]})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"拉伸高度"}),x.jsx("input",{className:"input",value:E.props.height,onChange:D=>V(E.id,"height",D.target.value)})]})]})]})]},E.id)})})]})]})}function bn(s,e){if(typeof s=="number")return s;if(typeof s!="string")return 0;const t=s.trim();if(/^-?\d+(\.\d+)?$/.test(t))return parseFloat(t);try{const r=Object.keys(e||{}),o=r.map(d=>Number(e[d])),l=new Function(...r,`return (${t});`),u=Number(l(...o));return Number.isFinite(u)?u:0}catch{return 0}}function Pg(s=[]){const e=["' ParamCAD Studio - SolidWorks Global Variables & Equations","' Import via: SolidWorks -> Tools -> Equations -> Import..."];for(const t of s){const r=t.unit==="deg"?"deg":t.unit==="cnt"?"":"mm";e.push(`"${t.key}" = ${t.value}${r}`)}return e.join(`\r
`)+`\r
`}function xh({docName:s="ParamCAD_Part",params:e=[],features:t=[],mode:r="timeline",stepFilename:o="ParamCAD_Part.step"}){const l={};for(const p of e)l[p.key]=Number(p.value);const d=[`Attribute VB_Name = "${(s||"ParamCAD_Part").replace(/[^a-zA-Z0-9_]/g,"_")||"ParamCAD_Part"}_Builder"`,"' ==============================================================================","' ParamCAD Studio -> SolidWorks Native Parametric VBA Macro",`' Part Name : ${s}`,"' Units     : Millimeters (converted to meters for SolidWorks API calls)","' How to use: SolidWorks -> Tools -> Macro -> New/Edit -> Paste & Run (F5)","' ==============================================================================","Option Explicit","","Dim swApp As SldWorks.SldWorks","Dim swModel As SldWorks.ModelDoc2","Dim swPart As SldWorks.PartDoc","Dim swFeatMgr As SldWorks.FeatureManager","Dim swSketchMgr As SldWorks.SketchManager","Dim swEqMgr As SldWorks.EquationMgr","Dim boolstatus As Boolean","Dim longstatus As Long, longwarnings As Long","","Sub main()","    Set swApp = Application.SldWorks","    Dim tmplPath As String","    tmplPath = swApp.GetUserPreferenceStringValue(swUserPreferenceStringValue_e.swDefaultTemplatePart)","    Set swModel = swApp.NewDocument(tmplPath, 0, 0, 0)","    Set swPart = swModel","    Set swFeatMgr = swModel.FeatureManager","    Set swSketchMgr = swModel.SketchManager","    Set swEqMgr = swModel.GetEquationMgr","","    ' 1. Register Global Parametric Variables in SolidWorks Equation Manager"];e.forEach((p,m)=>{const g=p.unit==="deg"?"deg":p.unit==="cnt"?"":"mm";d.push(`    swEqMgr.Add2 ${m}, """${p.key}"" = ${p.value}${g}", True`)}),d.push("");const h=(t||[]).filter(p=>!p.suppressed);if(r==="timeline"&&h.length>0){d.push("    ' 2. Build Native SolidWorks Features from Parametric Timeline");let p=1;for(const m of h){const g=m.props||{},S=y=>(bn(y,l)/1e3).toFixed(6);if(m.type==="box"){const y=S(g.width??60),w=S(g.depth??40),T=S(g.height??15),M=S(g.x??0),v=S(g.y??0),I=S(g.z??0),L=(Number(y)/2).toFixed(6),C=(Number(w)/2).toFixed(6);d.push(`    ' Feature: ${m.name} (Box ${bn(g.width,l)}x${bn(g.depth,l)}x${bn(g.height,l)} mm)`),d.push('    boolstatus = swModel.Extension.SelectByID2("Top Plane", "PLANE", 0, 0, 0, False, 0, Nothing, 0)'),d.push("    swSketchMgr.InsertSketch True"),d.push(`    swSketchMgr.CreateCenterRectangle ${M}, ${v}, 0, ${(Number(M)+Number(L)).toFixed(6)}, ${(Number(v)+Number(C)).toFixed(6)}, 0`),d.push("    swSketchMgr.InsertSketch True"),d.push(`    swFeatMgr.FeatureExtrusion2 True, False, False, 0, 0, ${T}, 0.01, False, False, False, False, 0, 0, False, False, False, False, True, True, True, ${Number(I)!==0?3:0}, ${I}, False`),d.push(""),p++}else if(m.type==="cylinder"){const y=S(g.radius??20),w=S(g.height??20),T=S(g.x??0),M=S(g.y??0),v=S(g.z??0),I=g.operation==="cut";d.push(`    ' Feature: ${m.name} (Cylinder R=${bn(g.radius,l)} H=${bn(g.height,l)} mm, op=${g.operation||"union"})`),d.push('    boolstatus = swModel.Extension.SelectByID2("Top Plane", "PLANE", 0, 0, 0, False, 0, Nothing, 0)'),d.push("    swSketchMgr.InsertSketch True"),d.push(`    swSketchMgr.CreateCircleByRadius ${T}, ${M}, 0, ${y}`),d.push("    swSketchMgr.InsertSketch True"),I?d.push(`    swFeatMgr.FeatureCut4 True, False, False, 1, 0, ${w}, 0.01, False, False, False, False, 0, 0, False, False, False, False, False, True, True, True, True, False, 0, 0, False, False`):d.push(`    swFeatMgr.FeatureExtrusion2 True, False, False, 0, 0, ${w}, 0.01, False, False, False, False, 0, 0, False, False, False, False, True, True, True, ${Number(v)!==0?3:0}, ${v}, False`),d.push(""),p++}else if(m.type==="hole_pattern"){const y=bn(g.diameter??8,l),w=(y/2e3).toFixed(6),T=Math.max(1,Math.round(bn(g.count??6,l))),M=bn(g.pcd??80,l),v=g.patternType||"radial";if(d.push(`    ' Feature: ${m.name} (${v} Hole Pattern, D=${y}mm, N=${T})`),d.push('    boolstatus = swModel.Extension.SelectByID2("Top Plane", "PLANE", 0, 0, 0, False, 0, Nothing, 0)'),d.push("    swSketchMgr.InsertSketch True"),v==="radial")for(let I=0;I<T;I++){const L=2*Math.PI*I/T,C=(M/2*Math.cos(L)/1e3).toFixed(6),V=(M/2*Math.sin(L)/1e3).toFixed(6);d.push(`    swSketchMgr.CreateCircleByRadius ${C}, ${V}, 0, ${w}`)}else{const I=Math.max(1,Math.round(bn(g.cols??2,l))),L=Math.max(1,Math.round(bn(g.rows??2,l))),C=bn(g.spacingX??40,l),V=bn(g.spacingY??24,l);for(let N=0;N<I;N++)for(let k=0;k<L;k++){const O=((N-(I-1)/2)*C/1e3).toFixed(6),E=((k-(L-1)/2)*V/1e3).toFixed(6);d.push(`    swSketchMgr.CreateCircleByRadius ${O}, ${E}, 0, ${w}`)}}d.push("    swSketchMgr.InsertSketch True"),d.push("    swFeatMgr.FeatureCut4 True, False, False, 1, 0, 0.2, 0.2, False, False, False, False, 0, 0, False, False, False, False, False, True, True, True, True, False, 0, 0, False, False"),d.push(""),p++}else if(m.type==="fillet"||m.type==="chamfer"){const y=S(g.radius??g.distance??2);d.push(`    ' Feature: ${m.name} (${m.type}, selector="${g.selector||"top"}", val=${bn(g.radius??g.distance??2,l)} mm)`),d.push(`    ' Note: For complex semantic edge selections, apply ${m.type} (${y} m) in SolidWorks or import the exact B-Rep STEP file.`),d.push("")}else if(m.type==="shell"){const y=S(g.thickness??2.5);d.push(`    ' Feature: ${m.name} (Shell thickness=${bn(g.thickness??2.5,l)} mm, open="${g.face||"top"}")`),d.push(`    ' Select the open face in SolidWorks and run: swPart.InsertFeatureShell ${y}, False`),d.push("")}else d.push(`    ' Feature: ${m.name} (${m.type}) — see paired exact B-Rep STEP file "${o}"`),d.push("")}d.push(`    ' Total sketches generated: ${p-1}`)}else d.push("    ' 2. Import exact OpenCASCADE B-Rep STEP solid generated by ParamCAD Studio"),d.push(`    ' Place "${o}" next to this macro or update the path below:`),d.push("    Dim stepPath As String"),d.push(`    stepPath = "${o}"`),d.push("    Dim importData As SldWorks.ImportStepData"),d.push("    Set importData = swApp.GetImportFileData(stepPath)"),d.push("    If Not importData Is Nothing Then"),d.push("        importData.MapConfigurationData = True"),d.push("    End If"),d.push('    Set swModel = swApp.LoadFile4(stepPath, "r", importData, longstatus)'),d.push("    If Not swModel Is Nothing Then"),d.push("        ' Re-attach Global Variables to imported B-Rep document"),d.push("        Set swEqMgr = swModel.GetEquationMgr"),e.forEach((p,m)=>{const g=p.unit==="deg"?"deg":p.unit==="cnt"?"":"mm";d.push(`        swEqMgr.Add2 ${m}, """${p.key}"" = ${p.value}${g}", True`)}),d.push("    End If");return d.push("    swModel.EditRebuild3"),d.push("    swModel.ViewZoomtofit2"),d.push(`    MsgBox "ParamCAD Studio model '${s}' loaded into SolidWorks!", vbInformation, "ParamCAD Studio"`),d.push("End Sub"),d.push(""),d.join(`\r
`)}function $i(s,e,t="application/octet-stream"){const r=s instanceof Blob?s:new Blob([s],{type:t}),o=URL.createObjectURL(r),l=document.createElement("a");l.href=o,l.download=e,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(o),1500)}function Hw({mode:s,onModeChange:e,ecipCode:t,onEcipCodeChange:r,pipeCode:o,onPipeCodeChange:l,generatedECIP:u,params:d,features:h,docName:p,errorTriple:m,assertions:g,txHistory:S,onRollbackTx:y,onRunBuild:w}){const[T,M]=$l.useState("ecip");$l.useEffect(()=>{s==="pipe"?M("pipe"):s==="ecip"&&M("ecip")},[s]);const v=Ue.useMemo(()=>xh({docName:p,params:d,features:h,mode:s,stepFilename:`${p||"ParamCAD_Part"}.step`}),[p,d,h,s]),I=V=>{r(V),s!=="ecip"&&e("ecip")},L=V=>{l(V),s!=="pipe"&&e("pipe")},C=T==="ecip"?s==="timeline"&&u||t:T==="pipe"?o:v;return x.jsxs("div",{className:"code-pane",children:[x.jsxs("div",{className:"code-toolbar",children:[x.jsxs("div",{style:{display:"flex",gap:4},children:[x.jsxs("button",{className:`btn btn-xs ${T==="ecip"?"btn-active":""}`,onClick:()=>M("ecip"),title:"CADDesigner ECIP 显式上下文代码 + QL 语义查询",children:[x.jsx(Gg,{size:12})," ECIP 脚本"]}),x.jsxs("button",{className:`btn btn-xs ${T==="pipe"?"btn-active":""}`,onClick:()=>M("pipe"),title:"Sculta-Pipe 声明式管道语法",children:[x.jsx(Vv,{size:12})," Sculta-Pipe"]}),x.jsxs("button",{className:`btn btn-xs ${T==="sw_vba"?"btn-active":""}`,onClick:()=>M("sw_vba"),title:"实时同步生成的 SolidWorks VBA 宏源码",children:[x.jsx(Xg,{size:12})," SolidWorks VBA"]})]}),x.jsxs("div",{style:{display:"flex",gap:5,alignItems:"center"},children:[S.length>1&&x.jsxs("button",{className:"btn btn-xs",onClick:y,title:`事务回滚到上一个有效几何状态 (tx #${S.length-1})`,children:[x.jsx($g,{size:12})," 回滚 tx"]}),x.jsxs("button",{className:"btn btn-xs btn-primary",onClick:()=>{T==="pipe"&&s!=="pipe"?e("pipe"):T==="ecip"&&s==="pipe"&&e("ecip"),w()},children:[x.jsx(Dv,{size:12})," 重建 B-Rep"]})]})]}),T==="ecip"&&s==="timeline"&&x.jsx("div",{style:{padding:"5px 10px",background:"rgba(56, 189, 248, 0.08)",borderBottom:"1px solid var(--border)",fontSize:11,color:"var(--text-2)",display:"flex",justifyContent:"space-between",alignItems:"center"},children:x.jsx("span",{children:"当前由左侧「特征时间线」编译生成（直接编辑代码将自动切换为 ECIP 代码模式）"})}),T==="pipe"&&x.jsxs("div",{style:{padding:"5px 10px",background:"rgba(167, 139, 250, 0.08)",borderBottom:"1px solid var(--border)",fontSize:11,color:"#ddd6fe"},children:["Sculta-Pipe 语法：",x.jsx("code",{children:'box(w,d,h) | fillet("vertical", r) | shell("top", t) | hole_grid(d,2,2,sx,sy)'})]}),T==="sw_vba"&&x.jsxs("div",{style:{padding:"5px 10px",background:"rgba(239, 68, 68, 0.1)",borderBottom:"1px solid var(--border)",fontSize:11,color:"#fca5a5",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[x.jsx("span",{children:"只读预览：可直接复制到 SolidWorks → 工具 → 宏 → 新建宏中运行"}),x.jsxs("button",{className:"btn btn-xs",onClick:()=>navigator.clipboard?.writeText(v),children:[x.jsx(jg,{size:11})," 复制 VBA"]})]}),x.jsx("textarea",{className:"code-editor-area",spellCheck:!1,readOnly:T==="sw_vba",value:C,onChange:V=>{T==="ecip"?I(V.target.value):T==="pipe"&&L(V.target.value)},onKeyDown:V=>{(V.ctrlKey||V.metaKey)&&V.key==="Enter"&&(V.preventDefault(),w())}}),m&&x.jsxs("div",{className:"error-card",children:[x.jsxs("div",{className:"error-card-title",children:[x.jsx(Hv,{size:14})," ECIP 结构化诊断 (ErrCau / ErrLoc / CorrAct)"]}),x.jsxs("div",{className:"error-triple",children:[x.jsx("span",{className:"error-k",children:"ErrCau:"}),x.jsx("span",{className:"error-v",children:m.ErrCau}),x.jsx("span",{className:"error-k",children:"ErrLoc:"}),x.jsx("span",{className:"error-v",children:m.ErrLoc}),x.jsx("span",{className:"error-k",children:"CorrAct:"}),x.jsx("span",{className:"error-v",style:{color:"#fde68a"},children:m.CorrAct})]})]}),!m&&g&&g.length>0&&x.jsxs("div",{style:{padding:"7px 10px",borderTop:"1px solid var(--border)",background:"var(--success-dim)",display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",fontSize:11.5},children:[x.jsx(Hg,{size:14,style:{color:"var(--success)"}}),x.jsx("span",{style:{color:"#86efac",fontWeight:600},children:"几何断言通过:"}),g.map((V,N)=>x.jsxs("span",{className:"tag-chip",style:{color:"#bbf7d0",borderColor:"rgba(34,197,94,0.35)"},children:[V.check," → ",V.actual]},N))]})]})}const Gw=`# ECIP Parametric CAD API (OpenCASCADE B-Rep, Units: mm)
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
`;function bt(s,e,t){for(const r of e){const o=s.match(r);if(o&&o[1]){const l=parseFloat(o[1]);if(Number.isFinite(l)&&l>0)return l}}return t}function Rr(s,e={},t){const r=Kl.find(l=>l.id===s)||Kl[0],o=r.params.map(l=>{if(e[l.key]!==void 0){const u=Number(e[l.key]);return{...l,value:u,min:Math.min(l.min,Math.max(.5,Math.floor(u*.4))),max:Math.max(l.max,Math.ceil(u*1.8))}}return{...l}});return{docName:t||r.name.split(" ")[0],summary:`基于需求自动精化参数并合成 ${r.name} 的显式 ECIP 参数化程序`,mode:"ecip",params:o,ecipCode:r.ecipCode,pipeCode:r.pipeCode}}function jw(s){const e=String(s).trim(),t=e.toLowerCase();if(/法兰|flange|螺栓盘|圆盘/.test(t)){const h=bt(e,[/外径\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/d_out\s*[=:]?\s*(\d+(?:\.\d+)?)/i,/直径\s*(\d+(?:\.\d+)?)/],120),p=bt(e,[/内径\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/通孔\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/d_in\s*[=:]?\s*(\d+(?:\.\d+)?)/i],Math.round(h*.38)),m=Math.round(bt(e,[/(\d+)\s*孔/,/(\d+)\s*个.*孔/,/(\d+)\s*holes?/i],8)),g=bt(e,[/孔径\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/m(\d+)/i],11),S=bt(e,[/厚[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],16),y=Math.round((h+Math.max(p+20,h*.56))/2);return Rr("flange_8hole",{d_out:h,d_in:p,hole_n:m,hole_d:g,flange_t:S,pcd:y,hub_d:Math.round(p+(y-p)*.45)},`${m}孔法兰盘_OD${h}`)}if(/外壳|壳体|树莓派|盒|enclosure|case|housing|开发板/.test(t)){const h=bt(e,[/长[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/(\d+)\s*[x×*]\s*\d+/],92),p=bt(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d+\s*[x×*]\s*(\d+)/],64),m=bt(e,[/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d+\s*[x×*]\s*\d+\s*[x×*]\s*(\d+)/],26),g=bt(e,[/壁厚\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/厚[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],2.5);return Rr("devboard_enclosure",{board_w:h,board_d:p,box_h:m,wall_t:g,hole_sx:Math.max(20,Math.round(h-20)),hole_sy:Math.max(16,Math.round(p-18))},`参数化外壳_${h}x${p}x${m}`)}if(/支架|bracket|托架|角码|l型|l-/.test(t)){const h=bt(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/长\s*(\d+(?:\.\d+)?)/],80),p=bt(e,[/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],52),m=bt(e,[/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],58),g=bt(e,[/厚[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],7),S=bt(e,[/孔径\s*[=:：]?\s*(\d+(?:\.\d+)?)/],6.6);return Rr("l_bracket_rib",{w:h,d:p,h:m,t:g,hole_d:S,pitch:Math.round(h*.6)},`L型支架_${h}x${m}`)}if(/散热|翅片|heatsink|fin/.test(t)){const h=bt(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/长\s*(\d+(?:\.\d+)?)/],90),p=bt(e,[/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],70),m=Math.round(bt(e,[/(\d+)\s*[片个条].*翅/,/(\d+)\s*fins?/i],11)),g=bt(e,[/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/],24);return Rr("finned_heatsink",{width:h,depth:p,fin_n:m,fin_h:g},`散热器_${m}翅`)}if(/轴|shaft|回转|阶梯/.test(t)){const h=bt(e,[/d1\s*[=:]?\s*(\d+)/i,/轴径\s*(\d+)/],24),p=bt(e,[/d2\s*[=:]?\s*(\d+)/i,/最大.*径\s*(\d+)/],Math.round(h*1.5));return Rr("stepped_shaft",{d1:h,d2:p},`阶梯传动轴_D${p}`)}if(/螺钉|螺丝|螺栓|screw|bolt/.test(t)){const h=bt(e,[/m(\d+)/i,/直径\s*(\d+)/],12),p=bt(e,[/长[度]?\s*(\d+)/,/m\d+\s*[x×*]\s*(\d+)/i],45);return Rr("socket_cap_screw",{d_nom:h,shank_l:p,head_d:Math.round(h*1.5),head_h:h,hex_s:Math.max(4,Math.round(h*.8))},`内六角螺钉_M${h}x${p}`)}if(/放样|loft|天圆地方|风管|管道|转接/.test(t)){const h=bt(e,[/方.*?(\d+)/,/宽\s*(\d+)/],74),p=bt(e,[/圆.*?(\d+)/,/外径\s*(\d+)/],44),m=bt(e,[/高[度]?\s*(\d+)/],62);return Rr("loft_transition_duct",{sq_w:h,out_d:p,total_h:m},`天圆地方接头_${h}_${p}`)}if(/弹簧|spring|螺旋|helix/.test(t)){const h=bt(e,[/半径\s*(\d+(?:\.\d+)?)/,/中径\s*(\d+(?:\.\d+)?)/],18),p=bt(e,[/(\d+(?:\.\d+)?)\s*圈/,/(\d+(?:\.\d+)?)\s*turns?/i],4),m=bt(e,[/节距\s*(\d+(?:\.\d+)?)/],10);return Rr("helical_spring",{coil_r:h,turns:p,pitch:m},`螺旋弹簧_${p}圈`)}const r=bt(e,[/长[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/(\d+)\s*[x×*]\s*\d+/],84),o=bt(e,[/宽[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/深[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d+\s*[x×*]\s*(\d+)/],56),l=bt(e,[/厚[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/高[度]?\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/\d+\s*[x×*]\s*\d+\s*[x×*]\s*(\d+)/],10),u=bt(e,[/孔径\s*[=:：]?\s*(\d+(?:\.\d+)?)/,/直径\s*(\d+(?:\.\d+)?)/],6.5),d=bt(e,[/中心孔\s*[=:：]?\s*(\d+(?:\.\d+)?)/],Math.round(Math.min(r,o)*.36));return{docName:`定制机械安装板_${r}x${o}`,summary:`根据描述「${e.slice(0,48)}」自动构建带圆角、中心定位孔与四角安装孔的参数化安装板（如需自由生成任意复杂造型，可在右上角设置填入大模型 API Key）`,mode:"ecip",params:[{key:"w",label:"板长 (X)",value:r,min:30,max:240,step:2,unit:"mm"},{key:"d",label:"板宽 (Y)",value:o,min:24,max:200,step:2,unit:"mm"},{key:"t",label:"板厚 (Z)",value:l,min:3,max:40,step:1,unit:"mm"},{key:"corner_r",label:"四角圆角 R",value:6,min:1,max:20,step:.5,unit:"mm"},{key:"center_d",label:"中心定位孔径",value:d,min:6,max:80,step:1,unit:"mm"},{key:"hole_d",label:"安装孔径",value:u,min:3,max:16,step:.5,unit:"mm"},{key:"chamfer_d",label:"顶部倒角",value:1,min:.3,max:3,step:.1,unit:"mm"}],pipeCode:'rbox(w, d, t, corner_r) | hole(center_d, 0, 0) | hole_grid(hole_d, 2, 2, w - 18, d - 18) | chamfer("top", chamfer_d)',ecipCode:`// 定制参数化安装板 (ECIP 显式上下文代码)
const plate = make_rounded_box_rsolid(w, d, t, corner_r, { name: "mounting_plate" });

// 中心定位通孔
let model = hole_rsolid(plate, center_d, [[0, 0]]);

// 四角安装孔网格
const corner_pts = grid_points(2, 2, w - 18, d - 18);
model = hole_rsolid(model, hole_d, corner_pts);

// 顶面边缘倒斜角
model = chamfer_rsolid(model, ql.edges().where(ql.tag("top")), chamfer_d);

assert_bbox(model, { x: w, y: d, z: t });
return model;`}}const P_="paramcad_llm_settings_v1";function Ww(){try{const s=localStorage.getItem(P_);if(s)return JSON.parse(s)}catch{}return{baseUrl:"https://api.openai.com/v1",apiKey:"",model:"gpt-4o-mini",enableVision:!0,maxRetries:3}}function Xw(s){localStorage.setItem(P_,JSON.stringify(s))}async function Pd(s,e,{temperature:t=.35}={}){const r=`${s.baseUrl.replace(/\/+$/,"")}/chat/completions`,o=await fetch(r,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${s.apiKey}`},body:JSON.stringify({model:s.model,temperature:t,messages:e})});if(!o.ok){const u=await o.text().catch(()=>"");throw new Error(`LLM HTTP ${o.status}: ${u.slice(0,260)}`)}return(await o.json())?.choices?.[0]?.message?.content||""}function Nd(s){const e=s.match(/```(?:json)?\s*([\s\S]*?)```/i),t=e?e[1]:s,r=t.indexOf("{"),o=t.lastIndexOf("}");if(r===-1||o===-1)throw new Error("LLM 未返回有效的 JSON 结构");return JSON.parse(t.slice(r,o+1))}async function Yw({prompt:s,imageDataUrl:e,settings:t,onStageUpdate:r,executeInKernel:o,captureSixViews:l}){const u=Xv(s,2);if(!t?.apiKey?.trim()){r({stage:"T1",status:"running",detail:"未检测到云端 LLM API Key，启用内置离线参数化意图解析引擎 + 知识库检索..."});const L=jw(s);r({stage:"T1",status:"done",detail:`需求精化完成：提取 ${L.params.length} 个驱动参数，检索匹配案例 ${u.map(N=>N.name).join("、")||"通用安装板"}`,params:L.params,docName:L.docName}),r({stage:"T2",status:"done",detail:"已生成显式上下文 ECIP 代码（含 QL 语义选择器与几何断言）",code:L.ecipCode}),r({stage:"T3",status:"running",detail:"正在 OpenCASCADE B-Rep 内核中编译并验证流形拓扑..."});const C=await o({docName:L.docName,mode:"ecip",params:L.params,ecipCode:L.ecipCode,pipeCode:L.pipeCode});r({stage:"T3",status:"done",detail:`B-Rep 生成成功！包围盒 ${C.metrics.bbox.x}×${C.metrics.bbox.y}×${C.metrics.bbox.z} mm，体积 ${C.metrics.volumeCm3} cm³，${C.metrics.faceCount} 个解析面，水密流形 WT=OK`,metrics:C.metrics}),await new Promise(N=>setTimeout(N,120));const V=l?l():[];return r({stage:"T4",status:"done",detail:"已自动拍摄 CADDesigner 6 视角工程渲染图（FTL / BBR / BTL / FBR / TOP / RIGHT）。配置大模型 API Key 后还可开启多视角 VQA 自动视觉纠错！",sixViews:V,passed:!0}),{...L,buildRes:C,sixViews:V}}r({stage:"T1",status:"running",detail:`T1 需求精化中（模型: ${t.model}，检索到 ${u.length} 个相似知识库案例）...`});const d=e&&t.enableVision?[{type:"text",text:`User conceptual design request:
${s}

Analyze the text and sketch image, and output a structured parametric CAD specification JSON.`},{type:"image_url",image_url:{url:e}}]:`User conceptual design request:
${s}

Output a structured parametric CAD specification JSON.`,h=await Pd(t,[{role:"system",content:`You are CADDesigner T1 (Requirement Refinement Tool). Translate vague mechanical/industrial CAD requests into concrete millimeter parametric specifications.
Return ONLY valid JSON with this exact schema:
{
  "docName": "short_part_name",
  "summary": "concise Chinese design summary",
  "modelingSteps": ["step 1", "step 2", ...],
  "params": [
    { "key": "snake_case_id", "label": "中文标签", "value": 80, "min": 20, "max": 200, "step": 1, "unit": "mm" }
  ]
}`},{role:"user",content:d}]),p=Nd(h),m=(p.params||[]).map(L=>({key:String(L.key).replace(/[^a-zA-Z0-9_]/g,"_"),label:L.label||L.key,value:Number(L.value)||20,min:Number(L.min)||1,max:Number(L.max)||Math.max(100,Number(L.value)*2),step:Number(L.step)||1,unit:L.unit||"mm"}));r({stage:"T1",status:"done",detail:`需求精化完成：${p.summary}（共 ${m.length} 个驱动参数）`,params:m,docName:p.docName||"AI_Part"});const g=u.map(L=>`### Reference Case: ${L.name}
Parameters: ${JSON.stringify(L.params.map(C=>`${C.key}=${C.value}`))}
\`\`\`js
${L.ecipCode}
\`\`\``).join(`

`);let S=[{role:"system",content:`You are CADDesigner T2 (Knowledge-Constrained ECIP CAD Code Generator).
Write clean, executable JavaScript using ONLY the ECIP API below.
${Gw}

${g?`## Retrieved Knowledge Base Cases
${g}`:""}

Output ONLY a JSON object:
{
  "ecipCode": "// valid ECIP JS ending with: return model;"
}`},{role:"user",content:`Detailed Design Specification (D_final):
${JSON.stringify({docName:p.docName,summary:p.summary,modelingSteps:p.modelingSteps,params:m},null,2)}

Generate parametric ECIP code using the exact parameter variable names in \`params\`. End with \`return model;\`.`}];const y=Math.max(1,Number(t.maxRetries)||3);let w="",T=null;for(let L=1;L<=y;L++){r({stage:"T2",status:"running",detail:L===1?"T2 知识约束代码生成中（注入 ECIP API 文档 + 相似案例）...":`T2→T3 自动错误修复迭代 (第 ${L}/${y} 次尝试)...`});const C=await Pd(t,S,{temperature:.25});w=Nd(C).ecipCode||"",r({stage:"T3",status:"running",detail:`正在 OpenCASCADE WASM 内核中执行第 ${L} 版 ECIP 脚本...`,code:w});try{T=await o({docName:p.docName||"AI_Part",mode:"ecip",params:m,ecipCode:w,pipeCode:""}),r({stage:"T3",status:"done",detail:`第 ${L} 次编译通过！包围盒 ${T.metrics.bbox.x}×${T.metrics.bbox.y}×${T.metrics.bbox.z} mm，${T.metrics.faceCount} 解析面，WT=${T.metrics.watertight?"OK":"OPEN"}`,metrics:T.metrics,code:w});break}catch(N){const k=`Execution failed with structured ECIP error:
ErrCau: ${N.ErrCau||N.message}
ErrLoc: ${N.ErrLoc||"unknown"}
CorrAct: ${N.CorrAct||"fix geometry constraints"}`;if(L===y)throw new Error(`经过 ${y} 次自动修复仍执行失败：${N.ErrCau||N.message}`);S.push({role:"assistant",content:C}),S.push({role:"user",content:`${k}

Please fix the ECIP code and return ONLY the corrected JSON { "ecipCode": "..." }.`})}}await new Promise(L=>setTimeout(L,150));const M=l?l():[];let v="已生成 6 视角工程渲染图。",I=!0;if(t.enableVision&&M.length>0){r({stage:"T4",status:"running",detail:"T4 多视角视觉检查中（分析 6 视角几何结构与需求一致性）...",sixViews:M});try{const L=[{type:"text",text:`You are CADDesigner T4 (Visual Feedback Tool).
Design requirement: ${p.summary}
Computed B-Rep metrics: ${JSON.stringify(T.metrics)}
Inspect these 4 key rendered views and output JSON:
{ "pass": true/false, "critique": "concise Chinese visual evaluation and suggestions" }`},...[M[0],M[1],M[4],M[5]].filter(Boolean).map(N=>({type:"image_url",image_url:{url:N.dataUrl}}))],C=await Pd(t,[{role:"user",content:L}],{temperature:.2}),V=Nd(C);I=!!V.pass,v=V.critique||v}catch(L){v=`已渲染 6 视角预览（当前模型未启用视觉分析或返回异常：${L.message}）`}}return r({stage:"T4",status:"done",detail:v,sixViews:M,passed:I}),{docName:p.docName||"AI_Part",summary:p.summary,mode:"ecip",params:m,ecipCode:w,buildRes:T,sixViews:M}}const $w=["做一个 8 孔法兰盘，外径 130，内径 50，厚 18","做一个树莓派开发板外壳，长 95 宽 65 高 28 壁厚 2.5","做一个 L 型加强筋支架，宽 85 高 60 板厚 8","做一个 12 片翅片的铝合金散热器，宽 100 深 75","做一个 M10x40 内六角圆柱头螺钉","做一个天圆地方过渡管道，方形 80 转圆径 48 高 65","做一个 5 圈的螺旋压缩弹簧，半径 18 节距 11"];function qw({onExecuteFromAgent:s,onCaptureSixViews:e,onSaveToCaseKB:t}){const[r,o]=Ue.useState(()=>Ww()),[l,u]=Ue.useState(!1),[d,h]=Ue.useState(""),[p,m]=Ue.useState(null),[g,S]=Ue.useState(!1),[y,w]=Ue.useState([{id:"welcome",role:"agent",stage:"INFO",text:`你好！我是集成 CADDesigner（ReAct 四阶段闭环）+ ECIP 范式 + 知识库检索的智能建模助手。
你可以直接输入中文需求（支持附带手绘草图），我会为你自动精化参数、生成可编辑 ECIP 代码并在 OpenCASCADE 内核中重建精确 B-Rep 实体。无需 API Key 即可离线试用常见机械件！`}]),T=Ue.useRef(null),M=Ue.useRef(null),v=N=>{w(k=>[...k,{id:`m_${Date.now()}_${Math.random()}`,...N}]),setTimeout(()=>{M.current&&(M.current.scrollTop=M.current.scrollHeight)},30)},I=N=>{const k=N.target.files?.[0];if(!k)return;const O=new FileReader;O.onload=()=>m(O.result),O.readAsDataURL(k)},L=async N=>{const k=(N??d).trim();if(!k&&!p||g)return;h("");const O=p;m(null),S(!0),v({role:"user",text:k||"（根据草图生成参数化 CAD 模型）",image:O});try{await Yw({prompt:k||"请根据上传的草图设计参数化机械零件",imageDataUrl:O,settings:r,executeInKernel:s,captureSixViews:e,onStageUpdate:E=>{E.status==="done"&&v({role:"agent",stage:E.stage,text:E.detail,sixViews:E.sixViews,passed:E.passed})}})}catch(E){v({role:"agent",stage:"ERR",text:`建模流程中断：${E?.message||E}`})}finally{S(!1)}},C=()=>{Xw(r),u(!1)},V=()=>{const N=e?e():[];N.length&&v({role:"agent",stage:"T4",text:"已手动采集当前 B-Rep 模型的 6 视角工程渲染快照（FTL / BBR / BTL / FBR / TOP / RIGHT）。",sixViews:N,passed:!0})};return x.jsxs("div",{className:"agent-pane",children:[x.jsxs("div",{className:"code-toolbar",children:[x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[x.jsx(oc,{size:14,style:{color:"var(--purple)"}}),x.jsx("span",{style:{fontWeight:700,fontSize:12},children:"CADDesigner ReAct 智能体"}),x.jsx("span",{className:"tag-chip",style:{color:r.apiKey?"#86efac":"#fde68a",borderColor:r.apiKey?"rgba(34,197,94,0.35)":"rgba(245,158,11,0.35)"},children:r.apiKey?r.model:"离线合成模式"})]}),x.jsxs("div",{style:{display:"flex",gap:4},children:[x.jsxs("button",{className:"btn btn-xs",onClick:V,title:"采集当前模型 6 视角渲染图 (T4)",children:[x.jsx(wv,{size:12})," 6视图"]}),x.jsxs("button",{className:"btn btn-xs",onClick:()=>u(N=>!N),title:"配置 OpenAI / DeepSeek / Claude / Gemini API",children:[x.jsx(zv,{size:12})," API 设置"]})]})]}),l&&x.jsxs("div",{style:{padding:12,borderBottom:"1px solid var(--border)",background:"var(--bg-0)",display:"flex",flexDirection:"column",gap:8},children:[x.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[x.jsx("span",{style:{fontWeight:700,fontSize:12},children:"LLM / VLM 后端配置（OpenAI 兼容接口）"}),x.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>u(!1),children:x.jsx(sa,{size:13})})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"Base URL (支持 OpenAI / DeepSeek / 硅基流动 / 本地 Ollama)"}),x.jsx("input",{className:"input",value:r.baseUrl,onChange:N=>o({...r,baseUrl:N.target.value}),placeholder:"https://api.openai.com/v1"})]}),x.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:[x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"Model 名称"}),x.jsx("input",{className:"input",value:r.model,onChange:N=>o({...r,model:N.target.value}),placeholder:"gpt-4o / deepseek-chat / claude-sonnet"})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"API Key (仅存本地浏览器)"}),x.jsx("input",{type:"password",className:"input",value:r.apiKey,onChange:N=>o({...r,apiKey:N.target.value}),placeholder:"sk-... (留空则使用离线合成)"})]})]}),x.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[x.jsxs("label",{style:{display:"flex",alignItems:"center",gap:6,fontSize:11.5,color:"var(--text-1)"},children:[x.jsx("input",{type:"checkbox",checked:r.enableVision,onChange:N=>o({...r,enableVision:N.target.checked})}),"开启 T4 多视角视觉检查 & 草图识别 (需模型支持图像)"]}),x.jsx("button",{className:"btn btn-xs btn-primary",onClick:C,children:"保存配置"})]})]}),x.jsxs("div",{className:"agent-messages",ref:M,children:[y.map(N=>x.jsxs("div",{className:`msg-bubble ${N.role}`,children:[N.stage&&N.stage!=="INFO"&&x.jsx("div",{children:x.jsxs("span",{className:`stage-badge ${N.stage==="T1"?"stage-t1":N.stage==="T2"?"stage-t2":N.stage==="T3"?"stage-t3":"stage-t4"}`,children:[N.stage==="T1"&&"T1 · 需求精化",N.stage==="T2"&&"T2 · ECIP 知识约束代码生成",N.stage==="T3"&&"T3 · OpenCASCADE 执行验证",N.stage==="T4"&&"T4 · 6视角视觉反馈",N.stage==="ERR"&&"执行异常"]})}),x.jsx("div",{style:{whiteSpace:"pre-wrap"},children:N.text}),N.image&&x.jsx("img",{src:N.image,alt:"sketch",style:{maxWidth:180,marginTop:8,borderRadius:6,border:"1px solid var(--border)"}}),N.sixViews&&N.sixViews.length>0&&x.jsxs(x.Fragment,{children:[x.jsx("div",{className:"sixview-grid",children:N.sixViews.map(k=>x.jsxs("div",{className:"sixview-cell",children:[x.jsx("img",{src:k.dataUrl,alt:k.label}),x.jsx("span",{className:"sixview-label",children:k.key})]},k.key))}),x.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:8},children:x.jsxs("button",{className:"btn btn-xs btn-purple",onClick:t,children:[x.jsx(Ev,{size:12})," 满意 · 沉淀进案例知识库"]})})]})]},N.id)),g&&x.jsxs("div",{className:"msg-bubble agent",style:{display:"flex",alignItems:"center",gap:8},children:[x.jsx(rs,{size:14,className:"spin",style:{color:"var(--accent)"}}),x.jsx("span",{children:"ReAct Agent 推理与几何内核计算中..."})]})]}),x.jsxs("div",{className:"agent-composer",children:[x.jsx("div",{className:"quick-prompts",children:$w.slice(0,4).map((N,k)=>x.jsxs("button",{className:"quick-chip",onClick:()=>L(N),disabled:g,children:[N.slice(0,18),"..."]},k))}),p&&x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[x.jsx("img",{src:p,alt:"upload",style:{height:42,borderRadius:5,border:"1px solid var(--accent)"}}),x.jsx("span",{style:{fontSize:11.5,color:"var(--accent)"},children:"已附加参考草图"}),x.jsx("button",{className:"btn btn-xs btn-ghost",onClick:()=>m(null),children:x.jsx(sa,{size:12})})]}),x.jsxs("div",{style:{display:"flex",gap:6,alignItems:"flex-end"},children:[x.jsx("input",{type:"file",accept:"image/*",ref:T,style:{display:"none"},onChange:I}),x.jsx("button",{className:"btn btn-icon",onClick:()=>T.current?.click(),title:"上传手绘草图 / 零件参考图 (多模态输入)",children:x.jsx(Nv,{size:15})}),x.jsx("textarea",{className:"textarea",rows:2,placeholder:"描述你要设计的机械零件与尺寸，例如：做一个8孔法兰盘，外径120，内径50...",value:d,onChange:N=>h(N.target.value),onKeyDown:N=>{N.key==="Enter"&&!N.shiftKey&&(N.preventDefault(),L())}}),x.jsx("button",{className:"btn btn-primary",style:{height:46,padding:"0 14px"},disabled:g,onClick:()=>L(),children:x.jsx(Ov,{size:15})})]})]})]})}function Kw({open:s,onClose:e,onCommitSketch:t}){const[r,o]=Ue.useState([[-25,-18],[25,-18],[25,10],[8,10],[8,22],[-25,22]]),[l,u]=Ue.useState("XY"),[d,h]=Ue.useState(14),[p,m]=Ue.useState(0),[g,S]=Ue.useState("union"),[y,w]=Ue.useState("草图拉伸特征"),[T,M]=Ue.useState(2);if(!s)return null;const v=380,I=60,L=([O,E])=>[(O+I)/(I*2)*v,(I-E)/(I*2)*v],C=(O,E)=>{const A=O/v*(I*2)-I,z=I-E/v*(I*2),D=j=>Math.round(j/T)*T;return[D(A),D(z)]},V=O=>{const E=O.currentTarget.getBoundingClientRect(),A=O.clientX-E.left,z=O.clientY-E.top,D=C(A,z);o(j=>[...j,D])},N=O=>{if(O==="L")o([[-30,-20],[30,-20],[30,-4],[-12,-4],[-12,26],[-30,26]]);else if(O==="T")o([[-30,10],[30,10],[30,24],[-30,24]]),o([[-10,-24],[10,-24],[10,8],[32,8],[32,22],[-32,22],[-32,8],[-10,8]]);else if(O==="hex"){const A=[];for(let z=0;z<6;z++){const D=z*Math.PI/3;A.push([Math.round(28*Math.cos(D)),Math.round(28*Math.sin(D))])}o(A)}else O==="rib"&&(o([[0,0],[36,0],[0,32]]),u("YZ"))},k=r.map(O=>L(O).join(",")).join(" ");return x.jsx("div",{className:"modal-backdrop",onClick:e,children:x.jsxs("div",{className:"modal-box",style:{maxWidth:680},onClick:O=>O.stopPropagation(),children:[x.jsxs("div",{className:"modal-header",children:[x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:700},children:[x.jsx(Sh,{size:16,style:{color:"var(--accent)"}}),x.jsx("span",{children:"2D 参数化草图编辑器 (点击网格绘点 → 拉伸/切除)"})]}),x.jsx("button",{className:"btn btn-icon btn-ghost",onClick:e,children:x.jsx(sa,{size:16})})]}),x.jsxs("div",{className:"modal-body",style:{display:"flex",gap:16},children:[x.jsxs("div",{children:[x.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8,flexWrap:"wrap"},children:[x.jsx("button",{className:"btn btn-xs",onClick:()=>N("L"),children:"L 型轮廓"}),x.jsx("button",{className:"btn btn-xs",onClick:()=>N("T"),children:"T 型轮廓"}),x.jsx("button",{className:"btn btn-xs",onClick:()=>N("hex"),children:"正六边形"}),x.jsx("button",{className:"btn btn-xs",onClick:()=>N("rib"),children:"三角加强筋"}),x.jsx("button",{className:"btn btn-xs",onClick:()=>o(O=>O.slice(0,-1)),children:"撤销一点"}),x.jsxs("button",{className:"btn btn-xs",onClick:()=>o([]),children:[x.jsx(ql,{size:11})," 清空"]})]}),x.jsxs("svg",{width:v,height:v,onClick:V,style:{background:"#090d14",border:"1px solid var(--border-strong)",borderRadius:8,cursor:"crosshair",display:"block"},children:[Array.from({length:13},(O,E)=>{const A=E/12*v,z=E===6;return x.jsxs("g",{children:[x.jsx("line",{x1:A,y1:0,x2:A,y2:v,stroke:z?"#475569":"#1e293b",strokeWidth:z?1.5:1}),x.jsx("line",{x1:0,y1:A,x2:v,y2:A,stroke:z?"#475569":"#1e293b",strokeWidth:z?1.5:1})]},E)}),r.length>=2&&x.jsx("polygon",{points:k,fill:"rgba(56, 189, 248, 0.22)",stroke:"#38bdf8",strokeWidth:"2"}),r.map((O,E)=>{const[A,z]=L(O);return x.jsxs("g",{children:[x.jsx("circle",{cx:A,cy:z,r:4.5,fill:"#38bdf8",stroke:"#0f172a",strokeWidth:1.5}),x.jsxs("text",{x:A+6,y:z-6,fill:"#cbd5e1",fontSize:"10",fontFamily:"monospace",children:["P",E+1,"(",O[0],",",O[1],")"]})]},E)})]}),x.jsxs("div",{style:{fontSize:11,color:"var(--text-2)",marginTop:6},children:["坐标范围: -60 ~ +60 mm | 栅格吸附: ",T," mm | 共 ",r.length," 个顶点"]})]}),x.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:10},children:[x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"特征名称"}),x.jsx("input",{className:"input",value:y,onChange:O=>w(O.target.value)})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"基准草图平面"}),x.jsxs("select",{className:"select",value:l,onChange:O=>u(O.target.value),children:[x.jsx("option",{value:"XY",children:"XY 平面 (SolidWorks 上视基准面)"}),x.jsx("option",{value:"XZ",children:"XZ 平面 (SolidWorks 前视基准面)"}),x.jsx("option",{value:"YZ",children:"YZ 平面 (SolidWorks 右视基准面)"})]})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"布尔运算方式"}),x.jsxs("select",{className:"select",value:g,onChange:O=>S(O.target.value),children:[x.jsx("option",{value:"union",children:"凸台拉伸 / 合并 (Extrude Boss)"}),x.jsx("option",{value:"cut",children:"切除拉伸 (Extrude Cut)"})]})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"拉伸深度 (mm)"}),x.jsx("input",{type:"number",className:"input",value:d,onChange:O=>h(Number(O.target.value))})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"基准面偏移 (mm)"}),x.jsx("input",{type:"number",className:"input",value:p,onChange:O=>m(Number(O.target.value))})]}),x.jsxs("div",{className:"prop-field",children:[x.jsx("span",{className:"prop-label",children:"栅格吸附精度 (mm)"}),x.jsxs("select",{className:"select",value:T,onChange:O=>M(Number(O.target.value)),children:[x.jsx("option",{value:1,children:"1 mm"}),x.jsx("option",{value:2,children:"2 mm"}),x.jsx("option",{value:5,children:"5 mm"})]})]})]})]}),x.jsxs("div",{className:"modal-footer",children:[x.jsx("button",{className:"btn",onClick:e,children:"取消"}),x.jsxs("button",{className:"btn btn-primary",disabled:r.length<3,onClick:()=>{t({name:y,plane:l,height:String(d),offset:String(p),operation:g,points:r}),e()},children:[x.jsx(Vg,{size:14})," 加入时间线并拉伸"]})]})]})})}const Ng={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]};class sc{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new oT(e)}),this.register(function(e){return new aT(e)}),this.register(function(e){return new dT(e)}),this.register(function(e){return new hT(e)}),this.register(function(e){return new fT(e)}),this.register(function(e){return new pT(e)}),this.register(function(e){return new lT(e)}),this.register(function(e){return new cT(e)}),this.register(function(e){return new uT(e)}),this.register(function(e){return new mT(e)}),this.register(function(e){return new gT(e)}),this.register(function(e){return new _T(e)}),this.register(function(e){return new vT(e)}),this.register(function(e){return new xT(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,r,o){const l=new sT,u=[];for(let d=0,h=this.pluginCallbacks.length;d<h;d++)u.push(this.pluginCallbacks[d](l));l.setPlugins(u),l.setTextureUtils(this.textureUtils),l.writeAsync(e,t,o).catch(r)}parseAsync(e,t){const r=this;return new Promise(function(o,l){r.parse(e,o,l,t)})}}const xt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Ld="KHR_mesh_quantization",$n={};$n[ui]=xt.NEAREST;$n[Jg]=xt.NEAREST_MIPMAP_NEAREST;$n[Qo]=xt.NEAREST_MIPMAP_LINEAR;$n[Ei]=xt.LINEAR;$n[Vl]=xt.LINEAR_MIPMAP_NEAREST;$n[Nr]=xt.LINEAR_MIPMAP_LINEAR;$n[Pr]=xt.CLAMP_TO_EDGE;$n[Zl]=xt.REPEAT;$n[Ql]=xt.MIRRORED_REPEAT;const Lg={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Zw=new vt,Dg=12,Qw=1179937895,Jw=2,Ig=8,eT=1313821514,tT=5130562;function na(s,e){return s.length===e.length&&s.every(function(t,r){return t===e[r]})}function nT(s){return new TextEncoder().encode(s).buffer}function iT(s){return na(s.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function rT(s,e,t){const r={min:new Array(s.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(s.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let o=e;o<e+t;o++)for(let l=0;l<s.itemSize;l++){let u;s.itemSize>4?u=s.array[o*s.itemSize+l]:(l===0?u=s.getX(o):l===1?u=s.getY(o):l===2?u=s.getZ(o):l===3&&(u=s.getW(o)),s.normalized===!0&&(u=ec.normalize(u,s.array))),r.min[l]=Math.min(r.min[l],u),r.max[l]=Math.max(r.max[l],u)}return r}function N_(s){return Math.ceil(s/4)*4}function Dd(s,e=0){const t=N_(s.byteLength);if(t!==s.byteLength){const r=new Uint8Array(t);if(r.set(new Uint8Array(s)),e!==0)for(let o=s.byteLength;o<t;o++)r[o]=e;return r.buffer}return s}function Ug(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function kg(s,e){if(s.toBlob!==void 0)return new Promise(r=>s.toBlob(r,e));let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),s.convertToBlob({type:e,quality:t})}class sT{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+ac}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,r={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},r),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);const o=this,l=o.buffers,u=o.json;r=o.options;const d=o.extensionsUsed,h=o.extensionsRequired,p=new Blob(l,{type:"application/octet-stream"}),m=Object.keys(d),g=Object.keys(h);if(m.length>0&&(u.extensionsUsed=m),g.length>0&&(u.extensionsRequired=g),u.buffers&&u.buffers.length>0&&(u.buffers[0].byteLength=p.size),r.binary===!0){const S=new FileReader;S.readAsArrayBuffer(p),S.onloadend=function(){const y=Dd(S.result),w=new DataView(new ArrayBuffer(Ig));w.setUint32(0,y.byteLength,!0),w.setUint32(4,tT,!0);const T=Dd(nT(JSON.stringify(u)),32),M=new DataView(new ArrayBuffer(Ig));M.setUint32(0,T.byteLength,!0),M.setUint32(4,eT,!0);const v=new ArrayBuffer(Dg),I=new DataView(v);I.setUint32(0,Qw,!0),I.setUint32(4,Jw,!0);const L=Dg+M.byteLength+T.byteLength+w.byteLength+y.byteLength;I.setUint32(8,L,!0);const C=new Blob([v,M,T,w,y],{type:"application/octet-stream"}),V=new FileReader;V.readAsArrayBuffer(C),V.onloadend=function(){t(V.result)}}}else if(u.buffers&&u.buffers.length>0){const S=new FileReader;S.readAsDataURL(p),S.onloadend=function(){const y=S.result;u.buffers[0].uri=y,t(u)}}else t(u)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;const r=this.options,o=this.extensionsUsed;try{const l=JSON.parse(JSON.stringify(e.userData));if(r.includeCustomExtensions&&l.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(const u in l.gltfExtensions)t.extensions[u]=l.gltfExtensions[u],o[u]=!0;delete l.gltfExtensions}Object.keys(l).length>0&&(t.extras=l)}catch(l){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+l.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){const o=new Map;o.set(!0,this.uid++),o.set(!1,this.uid++),this.uids.set(e,o)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;const r=new Z;for(let o=0,l=e.count;o<l;o++)if(Math.abs(r.fromBufferAttribute(e,o).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){const t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);const r=e.clone(),o=new Z;for(let l=0,u=r.count;l<u;l++)o.fromBufferAttribute(r,l),o.x===0&&o.y===0&&o.z===0?o.setX(1):o.normalize(),r.setXYZ(l,o.x,o.y,o.z);return t.attributesNormalized.set(e,r),r}applyTextureTransform(e,t){let r=!1;const o={};(t.offset.x!==0||t.offset.y!==0)&&(o.offset=t.offset.toArray(),r=!0),t.rotation!==0&&(o.rotation=t.rotation,r=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(o.scale=t.repeat.toArray(),r=!0),r&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=o,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function r(y){return y.colorSpace===Yn?function(T){return T<.04045?T*.0773993808:Math.pow(T*.9478672986+.0521327014,2.4)}:function(T){return T}}e instanceof bd&&(e=await this.decompressTextureAsync(e)),t instanceof bd&&(t=await this.decompressTextureAsync(t));const o=e?e.image:null,l=t?t.image:null,u=Math.max(o?o.width:0,l?l.width:0),d=Math.max(o?o.height:0,l?l.height:0),h=Ug();h.width=u,h.height=d;const p=h.getContext("2d",{willReadFrequently:!0});p.fillStyle="#00ffff",p.fillRect(0,0,u,d);const m=p.getImageData(0,0,u,d);if(o){p.drawImage(o,0,0,u,d);const y=r(e),w=p.getImageData(0,0,u,d).data;for(let T=2;T<w.length;T+=4)m.data[T]=y(w[T]/256)*256}if(l){p.drawImage(l,0,0,u,d);const y=r(t),w=p.getImageData(0,0,u,d).data;for(let T=1;T<w.length;T+=4)m.data[T]=y(w[T]/256)*256}p.putImageData(m,0,0);const S=(e||t).clone();return S.source=new Nh(h),S.colorSpace=Zi,S.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),S}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){const t=this.json,r=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),r.push(e),0}processBufferView(e,t,r,o,l){const u=this.json;u.bufferViews||(u.bufferViews=[]);let d;switch(t){case xt.BYTE:case xt.UNSIGNED_BYTE:d=1;break;case xt.SHORT:case xt.UNSIGNED_SHORT:d=2;break;default:d=4}let h=e.itemSize*d;l===xt.ARRAY_BUFFER&&(h=Math.ceil(h/4)*4);const p=N_(o*h),m=new DataView(new ArrayBuffer(p));let g=0;for(let w=r;w<r+o;w++){for(let T=0;T<e.itemSize;T++){let M;e.itemSize>4?M=e.array[w*e.itemSize+T]:(T===0?M=e.getX(w):T===1?M=e.getY(w):T===2?M=e.getZ(w):T===3&&(M=e.getW(w)),e.normalized===!0&&(M=ec.normalize(M,e.array))),t===xt.FLOAT?m.setFloat32(g,M,!0):t===xt.INT?m.setInt32(g,M,!0):t===xt.UNSIGNED_INT?m.setUint32(g,M,!0):t===xt.SHORT?m.setInt16(g,M,!0):t===xt.UNSIGNED_SHORT?m.setUint16(g,M,!0):t===xt.BYTE?m.setInt8(g,M):t===xt.UNSIGNED_BYTE&&m.setUint8(g,M),g+=d}g%h!==0&&(g+=h-g%h)}const S={buffer:this.processBuffer(m.buffer),byteOffset:this.byteOffset,byteLength:p};return l!==void 0&&(S.target=l),l===xt.ARRAY_BUFFER&&(S.byteStride=h),this.byteOffset+=p,u.bufferViews.push(S),{id:u.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){const t=this,r=t.json;return r.bufferViews||(r.bufferViews=[]),new Promise(function(o){const l=new FileReader;l.readAsArrayBuffer(e),l.onloadend=function(){const u=Dd(l.result),d={buffer:t.processBuffer(u),byteOffset:t.byteOffset,byteLength:u.byteLength};t.byteOffset+=u.byteLength,o(r.bufferViews.push(d)-1)}})}processAccessor(e,t,r,o){const l=this.json,u={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"};let d;if(e.array.constructor===Float32Array)d=xt.FLOAT;else if(e.array.constructor===Int32Array)d=xt.INT;else if(e.array.constructor===Uint32Array)d=xt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)d=xt.SHORT;else if(e.array.constructor===Uint16Array)d=xt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)d=xt.BYTE;else if(e.array.constructor===Uint8Array)d=xt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(r===void 0&&(r=0),(o===void 0||o===1/0)&&(o=e.count),o===0)return null;const h=rT(e,r,o);let p;t!==void 0&&(p=e===t.index?xt.ELEMENT_ARRAY_BUFFER:xt.ARRAY_BUFFER);const m=this.processBufferView(e,d,r,o,p),g={bufferView:m.id,byteOffset:m.byteOffset,componentType:d,count:o,max:h.max,min:h.min,type:u[e.itemSize]};return e.normalized===!0&&(g.normalized=!0),l.accessors||(l.accessors=[]),l.accessors.push(g)-1}processImage(e,t,r,o="image/png"){if(e!==null){const l=this,u=l.cache,d=l.json,h=l.options,p=l.pending;u.images.has(e)||u.images.set(e,{});const m=u.images.get(e),g=o+":flipY/"+r.toString();if(m[g]!==void 0)return m[g];d.images||(d.images=[]);const S={mimeType:o},y=Ug();y.width=Math.min(e.width,h.maxTextureSize),y.height=Math.min(e.height,h.maxTextureSize);const w=y.getContext("2d",{willReadFrequently:!0});if(r===!0&&(w.translate(0,y.height),w.scale(1,-1)),e.data!==void 0){t!==li&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>h.maxTextureSize||e.height>h.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);const M=new Uint8ClampedArray(e.height*e.width*4);for(let v=0;v<M.length;v+=4)M[v+0]=e.data[v+0],M[v+1]=e.data[v+1],M[v+2]=e.data[v+2],M[v+3]=e.data[v+3];w.putImageData(new ImageData(M,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)w.drawImage(e,0,0,y.width,y.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");h.binary===!0?p.push(kg(y,o).then(M=>l.processBufferViewImage(M)).then(M=>{S.bufferView=M})):y.toDataURL!==void 0?S.uri=y.toDataURL(o):p.push(kg(y,o).then(M=>new FileReader().readAsDataURL(M)).then(M=>{S.uri=M}));const T=d.images.push(S)-1;return m[g]=T,T}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){const t=this.json;t.samplers||(t.samplers=[]);const r={magFilter:$n[e.magFilter],minFilter:$n[e.minFilter],wrapS:$n[e.wrapS],wrapT:$n[e.wrapT]};return t.samplers.push(r)-1}async processTextureAsync(e){const r=this.options,o=this.cache,l=this.json;if(o.textures.has(e))return o.textures.get(e);l.textures||(l.textures=[]),e instanceof bd&&(e=await this.decompressTextureAsync(e,r.maxTextureSize));let u=e.userData.mimeType;u==="image/webp"&&(u="image/png");const d={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,u)};e.name&&(d.name=e.name),await this._invokeAllAsync(async function(p){p.writeTexture&&await p.writeTexture(e,d)});const h=l.textures.push(d)-1;return o.textures.set(e,h),h}async processMaterialAsync(e){const t=this.cache,r=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;r.materials||(r.materials=[]);const o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");const l=e.color.toArray().concat([e.opacity]);if(na(l,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){const d=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),h={index:await this.processTextureAsync(d),texCoord:d.channel};this.applyTextureTransform(h,d),o.pbrMetallicRoughness.metallicRoughnessTexture=h}if(e.map){const d={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(d,e.map),o.pbrMetallicRoughness.baseColorTexture=d}if(e.emissive){const d=e.emissive;if(Math.max(d.r,d.g,d.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){const p={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(p,e.emissiveMap),o.emissiveTexture=p}}if(e.normalMap){const d={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(d.scale=e.normalScale.x),this.applyTextureTransform(d,e.normalMap),o.normalTexture=d}if(e.aoMap){const d={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(d.strength=e.aoMapIntensity),this.applyTextureTransform(d,e.aoMap),o.occlusionTexture=d}e.transparent?o.alphaMode="BLEND":e.alphaTest>0&&(o.alphaMode="MASK",o.alphaCutoff=e.alphaTest),e.side===ai&&(o.doubleSided=!0),e.name!==""&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(d){d.writeMaterialAsync&&await d.writeMaterialAsync(e,o)});const u=r.materials.push(o)-1;return t.materials.set(e,u),u}async processMeshAsync(e){const t=this.cache,r=this.json,o=[e.geometry.uuid];if(Array.isArray(e.material))for(let C=0,V=e.material.length;C<V;C++)o.push(e.material[C].uuid);else o.push(e.material.uuid);const l=o.join(":");if(t.meshes.has(l))return t.meshes.get(l);const u=e.geometry;let d;e.isLineSegments?d=xt.LINES:e.isLineLoop?d=xt.LINE_LOOP:e.isLine?d=xt.LINE_STRIP:e.isPoints?d=xt.POINTS:d=e.material.wireframe?xt.LINES:xt.TRIANGLES;const h={},p={},m=[],g=[],S={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},y=u.getAttribute("normal");y!==void 0&&!this.isNormalizedNormalAttribute(y)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),u.setAttribute("normal",this.createNormalizedNormalAttribute(y)));let w=null;for(let C in u.attributes){if(C.slice(0,5)==="morph")continue;const V=u.attributes[C];if(C=S[C]||C.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(C)||(C="_"+C),t.attributes.has(this.getUID(V))){p[C]=t.attributes.get(this.getUID(V));continue}w=null;const k=V.array;C==="JOINTS_0"&&!(k instanceof Uint16Array)&&!(k instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),w=new Ht(new Uint16Array(k),V.itemSize,V.normalized)):(k instanceof Uint32Array||k instanceof Int32Array)&&!C.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${C}" converted to type FLOAT.`),w=sc.Utils.toFloat32BufferAttribute(V));const O=this.processAccessor(w||V,u);O!==null&&(C.startsWith("_")||this.detectMeshQuantization(C,V),p[C]=O,t.attributes.set(this.getUID(V),O))}if(y!==void 0&&u.setAttribute("normal",y),Object.keys(p).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){const C=[],V=[],N={};if(e.morphTargetDictionary!==void 0)for(const k in e.morphTargetDictionary)N[e.morphTargetDictionary[k]]=k;for(let k=0;k<e.morphTargetInfluences.length;++k){const O={};let E=!1;for(const A in u.morphAttributes){if(A!=="position"&&A!=="normal"){E||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),E=!0);continue}const z=u.morphAttributes[A][k],D=A.toUpperCase(),j=u.attributes[A];if(t.attributes.has(this.getUID(z,!0))){O[D]=t.attributes.get(this.getUID(z,!0));continue}const Q=z.clone();if(!u.morphTargetsRelative)for(let q=0,ee=z.count;q<ee;q++)for(let he=0;he<z.itemSize;he++)he===0&&Q.setX(q,z.getX(q)-j.getX(q)),he===1&&Q.setY(q,z.getY(q)-j.getY(q)),he===2&&Q.setZ(q,z.getZ(q)-j.getZ(q)),he===3&&Q.setW(q,z.getW(q)-j.getW(q));O[D]=this.processAccessor(Q,u),t.attributes.set(this.getUID(j,!0),O[D])}g.push(O),C.push(e.morphTargetInfluences[k]),e.morphTargetDictionary!==void 0&&V.push(N[k])}h.weights=C,V.length>0&&(h.extras={},h.extras.targetNames=V)}const T=Array.isArray(e.material);if(T&&u.groups.length===0)return null;let M=!1;if(T&&u.index===null){const C=[];for(let V=0,N=u.attributes.position.count;V<N;V++)C[V]=V;u.setIndex(C),M=!0}const v=T?e.material:[e.material],I=T?u.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let C=0,V=I.length;C<V;C++){const N={mode:d,attributes:p};if(this.serializeUserData(u,N),g.length>0&&(N.targets=g),u.index!==null){let O=this.getUID(u.index);(I[C].start!==void 0||I[C].count!==void 0)&&(O+=":"+I[C].start+":"+I[C].count),t.attributes.has(O)?N.indices=t.attributes.get(O):(N.indices=this.processAccessor(u.index,u,I[C].start,I[C].count),t.attributes.set(O,N.indices)),N.indices===null&&delete N.indices}const k=await this.processMaterialAsync(v[I[C].materialIndex]);k!==null&&(N.material=k),m.push(N)}M===!0&&u.setIndex(null),h.primitives=m,r.meshes||(r.meshes=[]),await this._invokeAllAsync(function(C){C.writeMesh&&C.writeMesh(e,h)});const L=r.meshes.push(h)-1;return t.meshes.set(l,L),L}detectMeshQuantization(e,t){if(this.extensionsUsed[Ld])return;let r;switch(t.array.constructor){case Int8Array:r="byte";break;case Uint8Array:r="unsigned byte";break;case Int16Array:r="short";break;case Uint16Array:r="unsigned short";break;default:return}t.normalized&&(r+=" normalized");const o=e.split("_",1)[0];Ng[o]&&Ng[o].includes(r)&&(this.extensionsUsed[Ld]=!0,this.extensionsRequired[Ld]=!0)}processCamera(e){const t=this.json;t.cameras||(t.cameras=[]);const r=e.isOrthographicCamera,o={type:r?"orthographic":"perspective"};return r?o.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:o.perspective={aspectRatio:e.aspect,yfov:ec.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(o.name=e.type),t.cameras.push(o)-1}processAnimation(e,t){const r=this.json,o=this.nodeMap;r.animations||(r.animations=[]),e=sc.Utils.mergeMorphTargetTracks(e.clone(),t);const l=e.tracks,u=[],d=[];for(let h=0;h<l.length;++h){const p=l[h],m=Pt.parseTrackName(p.name);let g=Pt.findNode(t,m.nodeName);const S=Lg[m.propertyName];if(m.objectName==="bones"&&(g.isSkinnedMesh===!0?g=g.skeleton.getBoneByName(m.objectIndex):g=void 0),!g||!S){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',p.name);continue}const y=1;let w=p.values.length/p.times.length;S===Lg.morphTargetInfluences&&(w/=g.morphTargetInfluences.length);let T;p.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(T="CUBICSPLINE",w/=3):p.getInterpolation()===Mx?T="STEP":T="LINEAR",d.push({input:this.processAccessor(new Ht(p.times,y)),output:this.processAccessor(new Ht(p.values,w)),interpolation:T}),u.push({sampler:d.length-1,target:{node:o.get(g),path:S}})}return r.animations.push({name:e.name||"clip_"+r.animations.length,samplers:d,channels:u}),r.animations.length-1}processSkin(e){const t=this.json,r=this.nodeMap,o=t.nodes[r.get(e)],l=e.skeleton;if(l===void 0)return null;const u=e.skeleton.bones[0];if(u===void 0)return null;const d=[],h=new Float32Array(l.bones.length*16),p=new Ot;for(let g=0;g<l.bones.length;++g)d.push(r.get(l.bones[g])),p.copy(l.boneInverses[g]),p.multiply(e.bindMatrix).toArray(h,g*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Ht(h,16)),joints:d,skeleton:r.get(u)}),o.skin=t.skins.length-1}async processNodeAsync(e){const t=this.json,r=this.options,o=this.nodeMap;t.nodes||(t.nodes=[]);const l={};if(r.trs){const d=e.quaternion.toArray(),h=e.position.toArray(),p=e.scale.toArray();na(d,[0,0,0,1])||(l.rotation=d),na(h,[0,0,0])||(l.translation=h),na(p,[1,1,1])||(l.scale=p)}else e.matrixAutoUpdate&&e.updateMatrix(),iT(e.matrix)===!1&&(l.matrix=e.matrix.elements);if(e.name!==""&&(l.name=String(e.name)),this.serializeUserData(e,l),e.isMesh||e.isLine||e.isPoints){const d=await this.processMeshAsync(e);d!==null&&(l.mesh=d)}else e.isCamera&&(l.camera=this.processCamera(e));if(e.isSkinnedMesh&&this.skins.push(e),e.children.length>0){const d=[];for(let h=0,p=e.children.length;h<p;h++){const m=e.children[h];if(m.visible||r.onlyVisible===!1){const g=await this.processNodeAsync(m);g!==null&&d.push(g)}}d.length>0&&(l.children=d)}await this._invokeAllAsync(function(d){d.writeNode&&d.writeNode(e,l)});const u=t.nodes.push(l)-1;return o.set(e,u),u}async processSceneAsync(e){const t=this.json,r=this.options;t.scenes||(t.scenes=[],t.scene=0);const o={};e.name!==""&&(o.name=e.name),t.scenes.push(o);const l=[];for(let u=0,d=e.children.length;u<d;u++){const h=e.children[u];if(h.visible||r.onlyVisible===!1){const p=await this.processNodeAsync(h);p!==null&&l.push(p)}}l.length>0&&(o.nodes=l),this.serializeUserData(e,o)}async processObjectsAsync(e){const t=new nc;t.name="AuxScene";for(let r=0;r<e.length;r++)t.children.push(e[r]);await this.processSceneAsync(t)}async processInputAsync(e){const t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(o){o.beforeParse&&o.beforeParse(e)});const r=[];for(let o=0;o<e.length;o++)e[o]instanceof nc?await this.processSceneAsync(e[o]):r.push(e[o]);r.length>0&&await this.processObjectsAsync(r);for(let o=0;o<this.skins.length;++o)this.processSkin(this.skins[o]);for(let o=0;o<t.animations.length;++o)this.processAnimation(t.animations[o],e[0]);await this._invokeAllAsync(function(o){o.afterParse&&o.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,r=this.plugins.length;t<r;t++)await e(this.plugins[t])}}class oT{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}const r=this.writer,o=r.json,l=r.extensionsUsed,u={};e.name&&(u.name=e.name),u.color=e.color.toArray(),u.intensity=e.intensity,e.isDirectionalLight?u.type="directional":e.isPointLight?(u.type="point",e.distance>0&&(u.range=e.distance)):e.isSpotLight&&(u.type="spot",e.distance>0&&(u.range=e.distance),u.spot={},u.spot.innerConeAngle=(1-e.penumbra)*e.angle,u.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),l[this.name]||(o.extensions=o.extensions||{},o.extensions[this.name]={lights:[]},l[this.name]=!0);const d=o.extensions[this.name].lights;d.push(u),t.extensions=t.extensions||{},t.extensions[this.name]={light:d.length-1}}}class aT{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;const o=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},o[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}}class lT{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;const r=this.writer,o=r.extensionsUsed,l={};if(l.clearcoatFactor=e.clearcoat,e.clearcoatMap){const u={index:await r.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};r.applyTextureTransform(u,e.clearcoatMap),l.clearcoatTexture=u}if(l.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){const u={index:await r.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};r.applyTextureTransform(u,e.clearcoatRoughnessMap),l.clearcoatRoughnessTexture=u}if(e.clearcoatNormalMap){const u={index:await r.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(u.scale=e.clearcoatNormalScale.x),r.applyTextureTransform(u,e.clearcoatNormalMap),l.clearcoatNormalTexture=u}t.extensions=t.extensions||{},t.extensions[this.name]=l,o[this.name]=!0}}class cT{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;const o=this.writer.extensionsUsed,l={};l.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=l,o[this.name]=!0}}class uT{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;const r=this.writer,o=r.extensionsUsed,l={};if(l.iridescenceFactor=e.iridescence,e.iridescenceMap){const u={index:await r.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};r.applyTextureTransform(u,e.iridescenceMap),l.iridescenceTexture=u}if(l.iridescenceIor=e.iridescenceIOR,l.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){const u={index:await r.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};r.applyTextureTransform(u,e.iridescenceThicknessMap),l.iridescenceThicknessTexture=u}t.extensions=t.extensions||{},t.extensions[this.name]=l,o[this.name]=!0}}class dT{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const r=this.writer,o=r.extensionsUsed,l={};if(l.transmissionFactor=e.transmission,e.transmissionMap){const u={index:await r.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};r.applyTextureTransform(u,e.transmissionMap),l.transmissionTexture=u}t.extensions=t.extensions||{},t.extensions[this.name]=l,o[this.name]=!0}}class hT{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const r=this.writer,o=r.extensionsUsed,l={};if(l.thicknessFactor=e.thickness,e.thicknessMap){const u={index:await r.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};r.applyTextureTransform(u,e.thicknessMap),l.thicknessTexture=u}e.attenuationDistance!==1/0&&(l.attenuationDistance=e.attenuationDistance),l.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=l,o[this.name]=!0}}class fT{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;const o=this.writer.extensionsUsed,l={};l.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=l,o[this.name]=!0}}class pT{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Zw)&&!e.specularIntensityMap&&!e.specularColorMap)return;const r=this.writer,o=r.extensionsUsed,l={};if(e.specularIntensityMap){const u={index:await r.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};r.applyTextureTransform(u,e.specularIntensityMap),l.specularTexture=u}if(e.specularColorMap){const u={index:await r.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};r.applyTextureTransform(u,e.specularColorMap),l.specularColorTexture=u}l.specularFactor=e.specularIntensity,l.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=l,o[this.name]=!0}}class mT{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;const r=this.writer,o=r.extensionsUsed,l={};if(e.sheenRoughnessMap){const u={index:await r.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};r.applyTextureTransform(u,e.sheenRoughnessMap),l.sheenRoughnessTexture=u}if(e.sheenColorMap){const u={index:await r.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};r.applyTextureTransform(u,e.sheenColorMap),l.sheenColorTexture=u}l.sheenRoughnessFactor=e.sheenRoughness,l.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=l,o[this.name]=!0}}class gT{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;const r=this.writer,o=r.extensionsUsed,l={};if(e.anisotropyMap){const u={index:await r.processTextureAsync(e.anisotropyMap)};r.applyTextureTransform(u,e.anisotropyMap),l.anisotropyTexture=u}l.anisotropyStrength=e.anisotropy,l.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=l,o[this.name]=!0}}class _T{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;const o=this.writer.extensionsUsed,l={};l.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=l,o[this.name]=!0}}class vT{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;const r=this.writer,o=r.extensionsUsed,l={};if(e.bumpMap){const u={index:await r.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};r.applyTextureTransform(u,e.bumpMap),l.bumpTexture=u}l.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=l,o[this.name]=!0}}class xT{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;const r=this.writer,o=e,l=new Float32Array(o.count*3),u=new Float32Array(o.count*4),d=new Float32Array(o.count*3),h=new Ot,p=new Z,m=new Ur,g=new Z;for(let y=0;y<o.count;y++)o.getMatrixAt(y,h),h.decompose(p,m,g),p.toArray(l,y*3),m.toArray(u,y*4),g.toArray(d,y*3);const S={TRANSLATION:r.processAccessor(new Ht(l,3)),ROTATION:r.processAccessor(new Ht(u,4)),SCALE:r.processAccessor(new Ht(d,3))};o.instanceColor&&(S._COLOR_0=r.processAccessor(o.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:S},r.extensionsUsed[this.name]=!0,r.extensionsRequired[this.name]=!0}}sc.Utils={insertKeyframe:function(s,e){const r=s.getValueSize(),o=new s.TimeBufferType(s.times.length+1),l=new s.ValueBufferType(s.values.length+r),u=s.createInterpolant(new s.ValueBufferType(r));let d;if(s.times.length===0){o[0]=e;for(let h=0;h<r;h++)l[h]=0;d=0}else if(e<s.times[0]){if(Math.abs(s.times[0]-e)<.001)return 0;o[0]=e,o.set(s.times,1),l.set(u.evaluate(e),0),l.set(s.values,r),d=0}else if(e>s.times[s.times.length-1]){if(Math.abs(s.times[s.times.length-1]-e)<.001)return s.times.length-1;o[o.length-1]=e,o.set(s.times,0),l.set(s.values,0),l.set(u.evaluate(e),s.values.length),d=o.length-1}else for(let h=0;h<s.times.length;h++){if(Math.abs(s.times[h]-e)<.001)return h;if(s.times[h]<e&&s.times[h+1]>e){o.set(s.times.slice(0,h+1),0),o[h+1]=e,o.set(s.times.slice(h+1),h+2),l.set(s.values.slice(0,(h+1)*r),0),l.set(u.evaluate(e),(h+1)*r),l.set(s.values.slice((h+1)*r),(h+2)*r),d=h+1;break}}return s.times=o,s.values=l,d},mergeMorphTargetTracks:function(s,e){const t=[],r={},o=s.tracks;for(let l=0;l<o.length;++l){let u=o[l];const d=Pt.parseTrackName(u.name),h=Pt.findNode(e,d.nodeName);if(d.propertyName!=="morphTargetInfluences"||d.propertyIndex===void 0){t.push(u);continue}if(u.createInterpolant!==u.InterpolantFactoryMethodDiscrete&&u.createInterpolant!==u.InterpolantFactoryMethodLinear){if(u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),u=u.clone(),u.setInterpolation(Ex)}const p=h.morphTargetInfluences.length,m=h.morphTargetDictionary[d.propertyIndex];if(m===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+d.propertyIndex);let g;if(r[h.uuid]===void 0){g=u.clone();const y=new g.ValueBufferType(p*g.times.length);for(let w=0;w<g.times.length;w++)y[w*p+m]=g.values[w];g.name=(d.nodeName||"")+".morphTargetInfluences",g.values=y,r[h.uuid]=g,t.push(g);continue}const S=u.createInterpolant(new u.ValueBufferType(1));g=r[h.uuid];for(let y=0;y<g.times.length;y++)g.values[y*p+m]=S.evaluate(g.times[y]);for(let y=0;y<u.times.length;y++){const w=this.insertKeyframe(g,u.times[y]);g.values[w*p+m]=u.values[y]}}return s.tracks=t,s},toFloat32BufferAttribute:function(s){const e=new Ht(new Float32Array(s.count*s.itemSize),s.itemSize,!1);if(!s.normalized&&!s.isInterleavedBufferAttribute)return e.array.set(s.array),e;for(let t=0,r=s.count;t<r;t++)for(let o=0;o<s.itemSize;o++)e.setComponent(t,o,s.getComponent(t,o));return e}};function yT(s,e="ParamCAD_Part"){return new Promise((t,r)=>{const o=new Bn;o.setAttribute("position",new Ht(new Float32Array(s.vertices),3)),o.setAttribute("normal",new Ht(new Float32Array(s.normals),3)),o.setIndex(new Ht(new Uint32Array(s.triangles),1)),o.rotateX(-Math.PI/2),o.scale(.001,.001,.001);const l=new A_({color:9741240,metalness:.55,roughness:.32}),u=new ci(o,l);u.name=e;const d=new nc;d.add(u),new sc().parse(d,p=>{o.dispose(),l.dispose(),t(new Blob([p],{type:"model/gltf-binary"}))},p=>{o.dispose(),l.dispose(),r(p)},{binary:!0})})}function ST({open:s,onClose:e,docName:t,params:r,features:o,mode:l,buildResult:u}){const[d,h]=Ue.useState(null),[p,m]=Ue.useState(""),[g,S]=Ue.useState("");if(!s)return null;const y=(t||"ParamCAD_Part").replace(/[\\/:*?"<>|]+/g,"_"),w=async(N,k)=>{h(N),m("");try{await k()}catch(O){m(`导出失败：${O?.ErrCau||O?.message||O}`)}finally{h(null)}},T=()=>w("step",async()=>{const N=await Ks.exportSTEP(y);$i(N,`${y}.step`,"application/step"),m(`已导出 ${y}.step（真 B-Rep 实体，毫米单位，可直接拖入 SolidWorks 打开！）`)}),M=()=>w("vba",async()=>{const N=xh({docName:y,params:r,features:o,mode:l,stepFilename:`${y}.step`});$i(N,`${y}_SolidWorksMacro.bas`,"text/plain;charset=utf-8"),m(`已导出 SolidWorks 参数化宏 ${y}_SolidWorksMacro.bas（含全部全局变量与特征代码）`)}),v=()=>w("eq",async()=>{const N=Pg(r);$i(N,`${y}_Equations.txt`,"text/plain;charset=utf-8"),m(`已导出 SolidWorks 方程式表 ${y}_Equations.txt（工具 → 方程式 → 输入）`)}),I=()=>w("bundle",async()=>{const N=await Ks.exportSTEP(y);$i(N,`${y}.step`,"application/step");const k=xh({docName:y,params:r,features:o,mode:l,stepFilename:`${y}.step`});setTimeout(()=>$i(k,`${y}_SolidWorksMacro.bas`,"text/plain;charset=utf-8"),250);const O=Pg(r);setTimeout(()=>$i(O,`${y}_Equations.txt`,"text/plain;charset=utf-8"),500),m("已一键打包导出 SolidWorks 三件套：STEP 实体 + VBA 宏 + 方程式表！")}),L=()=>w("stl",async()=>{const N=await Ks.exportSTL(y,.04);$i(N,`${y}.stl`,"model/stl"),m(`已导出高精度水密二进制 STL：${y}.stl（可直接导入切片软件 3D 打印）`)}),C=()=>w("glb",async()=>{if(!u?.mesh)throw new Error("尚未生成 3D 网格");const N=await yT(u.mesh,y);$i(N,`${y}.glb`,"model/gltf-binary"),m(`已导出 ${y}.glb（可直接拖入您的 AERO STUDIO 3D 产品展台渲染展示！）`)}),V=()=>w("svg",async()=>{const N=await Ks.exportBlueprintSVG(y);S(N),$i(N,`${y}_Blueprint.svg`,"image/svg+xml;charset=utf-8"),m(`已生成并下载 4 视图 OpenCASCADE 精确工程图纸：${y}_Blueprint.svg`)});return x.jsx("div",{className:"modal-backdrop",onClick:e,children:x.jsxs("div",{className:"modal-box",style:{maxWidth:820},onClick:N=>N.stopPropagation(),children:[x.jsxs("div",{className:"modal-header",children:[x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9,fontWeight:700,fontSize:15},children:[x.jsx(Bl,{size:18,style:{color:"#ef4444"}}),x.jsx("span",{children:"SolidWorks 专业导出中心 & 工程交付"})]}),x.jsx("button",{className:"btn btn-icon btn-ghost",onClick:e,children:x.jsx(sa,{size:16})})]}),x.jsxs("div",{className:"modal-body",children:[x.jsxs("div",{style:{padding:"10px 14px",marginBottom:14,borderRadius:"var(--radius-md)",background:"rgba(239, 68, 68, 0.09)",border:"1px solid rgba(239, 68, 68, 0.35)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12},children:[x.jsxs("div",{style:{fontSize:12,lineHeight:1.55,color:"var(--text-1)"},children:[x.jsx("b",{style:{color:"#fca5a5"},children:"推荐 SolidWorks 导入方式："}),"① 直接将导出的 ",x.jsx("b",{children:".step"})," 拖入 SolidWorks 窗口（OpenCASCADE 真 B-Rep 精确解析曲面，支持配合、测量、CNC 加工与 FeatureWorks 特征识别）； ② 如需保留原生特征树与全局参数，请运行导出的 ",x.jsx("b",{children:".bas VBA 宏"})," 并导入 ",x.jsx("b",{children:"Equations.txt"}),"。"]}),x.jsxs("button",{className:"btn btn-sw",disabled:d!==null,onClick:I,style:{flexShrink:0},children:[d==="bundle"?x.jsx(rs,{size:14,className:"spin"}):x.jsx(Bl,{size:14}),"一键导出 SW 三件套"]})]}),p&&x.jsxs("div",{style:{padding:"8px 12px",marginBottom:12,borderRadius:6,background:"var(--success-dim)",border:"1px solid rgba(34, 197, 94, 0.4)",color:"#bbf7d0",fontSize:12,display:"flex",alignItems:"center",gap:8},children:[x.jsx(Hg,{size:15})," ",p]}),x.jsxs("div",{className:"export-grid",children:[x.jsxs("div",{className:"export-card featured",children:[x.jsxs("div",{className:"export-card-title",children:[x.jsx("span",{children:"SolidWorks STEP B-Rep 实体"}),x.jsx("span",{className:"export-badge sw",children:".STEP (AP214)"})]}),x.jsx("p",{className:"export-desc",children:"由 OpenCASCADE 内核直接导出的 ISO 10303-21 精确边界表示（非三角网格），圆柱面、圆角、通孔在 SolidWorks 中保持解析几何精度（单位：mm）。"}),x.jsxs("button",{className:"btn btn-sw",disabled:d!==null,onClick:T,children:[d==="step"?x.jsx(rs,{size:14,className:"spin"}):x.jsx(Bl,{size:14}),"下载 ",y,".step"]})]}),x.jsxs("div",{className:"export-card featured",children:[x.jsxs("div",{className:"export-card-title",children:[x.jsx("span",{children:"SolidWorks 参数化 VBA 宏"}),x.jsx("span",{className:"export-badge sw",children:".BAS / SWP"})]}),x.jsxs("p",{className:"export-desc",children:["自动生成 SolidWorks API (",x.jsx("code",{children:"SldWorks.ModelDoc2"}),") 宏脚本，自动注册全部全局参数至 EquationMgr 并重建特征树。"]}),x.jsxs("button",{className:"btn btn-primary",disabled:d!==null,onClick:M,children:[d==="vba"?x.jsx(rs,{size:14,className:"spin"}):x.jsx(Xg,{size:14}),"下载 SolidWorks VBA 宏"]})]}),x.jsxs("div",{className:"export-card",children:[x.jsxs("div",{className:"export-card-title",children:[x.jsx("span",{children:"SolidWorks 全局变量方程式表"}),x.jsx("span",{className:"export-badge",children:".TXT"})]}),x.jsxs("p",{className:"export-desc",children:["包含当前全部 ",r.length," 个参数变量，可在 SolidWorks 中通过「工具 → 方程式 → 输入」直接导入驱动尺寸。"]}),x.jsxs("button",{className:"btn",disabled:d!==null,onClick:v,children:[x.jsx(Rv,{size:14})," 下载 Equations.txt"]})]}),x.jsxs("div",{className:"export-card",children:[x.jsxs("div",{className:"export-card-title",children:[x.jsx("span",{children:"4 视图精确工程图纸 (HLR 消隐)"}),x.jsx("span",{className:"export-badge",children:".SVG"})]}),x.jsx("p",{className:"export-desc",children:"参考 Sculta 工程图能力，基于 OpenCASCADE 隐线消除算法自动生成前/右/俯/等轴四视图矢量工程图。"}),x.jsxs("button",{className:"btn",disabled:d!==null,onClick:V,children:[d==="svg"?x.jsx(rs,{size:14,className:"spin"}):x.jsx(Iv,{size:14}),"生成并下载 SVG 工程图"]})]}),x.jsxs("div",{className:"export-card",children:[x.jsxs("div",{className:"export-card-title",children:[x.jsx("span",{children:"3D 打印高精度水密网格"}),x.jsx("span",{className:"export-badge",children:".STL"})]}),x.jsx("p",{className:"export-desc",children:"0.04 mm 弦公差二进制水密 STL（毫米单位），可直接导入 Bambu Studio / Cura / PrusaSlicer 切片打印。"}),x.jsxs("button",{className:"btn",disabled:d!==null,onClick:L,children:[d==="stl"?x.jsx(rs,{size:14,className:"spin"}):x.jsx(Yg,{size:14}),"下载 ",y,".stl"]})]}),x.jsxs("div",{className:"export-card",children:[x.jsxs("div",{className:"export-card-title",children:[x.jsx("span",{children:"Web 渲染 & 展台展示模型"}),x.jsx("span",{className:"export-badge",children:".GLB"})]}),x.jsx("p",{className:"export-desc",children:"标准 glTF 2.0 二进制模型（Y-Up，米制缩放），可直接拖入您的 3D 产品展示程序（AERO STUDIO）进行影棚渲染与视频录制。"}),x.jsxs("button",{className:"btn",disabled:d!==null,onClick:C,children:[d==="glb"?x.jsx(rs,{size:14,className:"spin"}):x.jsx(Bg,{size:14}),"下载 ",y,".glb"]})]})]}),g&&x.jsxs("div",{style:{marginTop:14},children:[x.jsx("div",{className:"section-title",style:{marginBottom:6},children:"4 视图矢量工程图预览 (OpenCASCADE HLR)"}),x.jsx("div",{style:{border:"1px solid var(--border)",borderRadius:8,overflow:"hidden",background:"#090d14"},dangerouslySetInnerHTML:{__html:g}})]})]}),x.jsx("div",{className:"modal-footer",children:x.jsx("button",{className:"btn",onClick:e,children:"关闭"})})]})})}function MT({open:s,onClose:e,onSelectCase:t,currentDoc:r}){const[o,l]=Ue.useState(""),[u,d]=Ue.useState(()=>Zo()),[h,p]=Ue.useState(""),[m,g]=Ue.useState(""),[S,y]=Ue.useState(!1);if($l.useEffect(()=>{s&&(d(Zo()),p(r?.docName||"自定义参数化零件"))},[s]),!s)return null;const w=u.filter(v=>{if(!o.trim())return!0;const I=o.toLowerCase();return`${v.name} ${v.category} ${v.description} ${(v.tags||[]).join(" ")}`.toLowerCase().includes(I)}),T=()=>{h.trim()&&(jv({name:h.trim(),category:"用户自演化案例",description:m.trim()||"由用户保存并沉淀至知识库的参数化建模案例。",tags:["自定义","user",r.mode],mode:r.mode,params:r.params,features:r.features,ecipCode:r.ecipCode,pipeCode:r.pipeCode}),d(Zo()),y(!1),g(""))},M=(v,I)=>{v.stopPropagation(),Wv(I),d(Zo())};return x.jsx("div",{className:"modal-backdrop",onClick:e,children:x.jsxs("div",{className:"modal-box",style:{maxWidth:820},onClick:v=>v.stopPropagation(),children:[x.jsxs("div",{className:"modal-header",children:[x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontWeight:700,fontSize:15},children:[x.jsx(zg,{size:17,style:{color:"var(--accent)"}}),x.jsxs("span",{children:["结构化参数案例知识库 (CADDesigner Case KB · 共 ",u.length," 项)"]})]}),x.jsx("button",{className:"btn btn-icon btn-ghost",onClick:e,children:x.jsx(sa,{size:16})})]}),x.jsxs("div",{className:"modal-body",children:[x.jsxs("div",{style:{display:"flex",gap:8,marginBottom:12},children:[x.jsxs("div",{style:{position:"relative",flex:1},children:[x.jsx(Fv,{size:14,style:{position:"absolute",left:10,top:9,color:"var(--text-2)"}}),x.jsx("input",{className:"input",style:{paddingLeft:32},placeholder:"搜索工业案例（法兰、外壳、支架、阶梯轴、散热器、螺钉、放样、弹簧...）",value:o,onChange:v=>l(v.target.value)})]}),x.jsxs("button",{className:"btn btn-purple",onClick:()=>y(v=>!v),children:[x.jsx(Uv,{size:14})," 沉淀当前模型到知识库"]})]}),S&&x.jsxs("div",{style:{padding:12,marginBottom:14,borderRadius:8,background:"var(--purple-dim)",border:"1px solid rgba(167, 139, 250, 0.4)",display:"flex",flexDirection:"column",gap:8},children:[x.jsxs("div",{style:{fontWeight:600,color:"#ede9fe",fontSize:12.5},children:[x.jsx(oc,{size:13,style:{display:"inline",marginRight:5}}),"将当前验证通过的参数化零件存入自演化 Case 库（后续 AI Agent 将自动检索复用！）"]}),x.jsx("input",{className:"input",placeholder:"案例名称",value:h,onChange:v=>p(v.target.value)}),x.jsx("input",{className:"input",placeholder:"简要说明用途与关键参数",value:m,onChange:v=>g(v.target.value)}),x.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:6},children:[x.jsx("button",{className:"btn btn-xs",onClick:()=>y(!1),children:"取消"}),x.jsx("button",{className:"btn btn-xs btn-primary",onClick:T,children:"确认保存"})]})]}),x.jsx("div",{className:"case-grid",children:w.map(v=>x.jsxs("div",{className:"case-card",onClick:()=>{t(v),e()},children:[x.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6},children:[x.jsx("span",{style:{fontWeight:700,color:"var(--text-0)",fontSize:13},children:v.name}),x.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[x.jsx("span",{className:"export-badge",children:v.category}),v.isUserCase&&x.jsx("button",{className:"btn btn-xs btn-ghost",style:{padding:2},onClick:I=>M(I,v.id),title:"删除用户案例",children:x.jsx(ql,{size:12})})]})]}),x.jsx("p",{style:{fontSize:11.5,color:"var(--text-2)",lineHeight:1.5},children:v.description}),x.jsxs("div",{style:{display:"flex",gap:4,flexWrap:"wrap",marginTop:2},children:[x.jsxs("span",{className:"tag-chip",style:{color:"var(--accent)"},children:[v.params?.length||0," 参数"]}),x.jsx("span",{className:"tag-chip",children:v.mode.toUpperCase()}),(v.tags||[]).slice(0,4).map(I=>x.jsx("span",{className:"tag-chip",children:I},I))]})]},v.id))})]})]})})}const si=Kl[0];function ET(){const[s,e]=Ue.useState("loading"),[t,r]=Ue.useState(si.name.split(" ")[0]),[o,l]=Ue.useState(si.mode),[u,d]=Ue.useState(si.params),[h,p]=Ue.useState(si.features),[m,g]=Ue.useState(si.ecipCode),[S,y]=Ue.useState(si.pipeCode),[w,T]=Ue.useState(null),[M,v]=Ue.useState(null),[I,L]=Ue.useState([]),[C,V]=Ue.useState("aluminum"),[N,k]=Ue.useState("agent"),[O,E]=Ue.useState(!1),[A,z]=Ue.useState(!1),[D,j]=Ue.useState(!1),Q=Ue.useRef(null),q=Ue.useRef(0),ee=Ue.useRef(null),he=Ue.useRef(0),[H,ue]=Ue.useState(!1),te=Ue.useCallback(async(se={})=>{const pe=++q.current,Me={docName:se.docName??t,mode:se.mode??o,params:se.params??u,features:se.features??h,code:se.ecipCode??m,pipeCode:se.pipeCode??S};e("busy");try{const Ce=await Ks.build(Me);return pe!==q.current||(T(Ce),v(null),e("ready"),L(st=>[...st.slice(-14),{docName:Me.docName,mode:Me.mode,params:JSON.parse(JSON.stringify(Me.params)),features:JSON.parse(JSON.stringify(Me.features)),ecipCode:Me.code,pipeCode:Me.pipeCode}])),Ce}catch(Ce){throw pe!==q.current||(v(Ce?.ErrCau?Ce:{ErrCau:Ce?.message||String(Ce),ErrLoc:"OpenCASCADE Kernel",CorrAct:"检查参数范围、特征顺序或点击「回滚 tx」恢复上一个有效几何状态。"}),e("error")),Ce}},[t,o,u,h,m,S]);Ue.useEffect(()=>{let se=!0;return(async()=>{try{if(e("loading"),await Ks.init(),!se)return;e("ready"),await te({docName:si.name.split(" ")[0],mode:si.mode,params:si.params,features:si.features,ecipCode:si.ecipCode,pipeCode:si.pipeCode})}catch(pe){if(!se)return;e("error"),v({ErrCau:`OpenCASCADE WASM 内核初始化失败: ${pe?.ErrCau||pe?.message||pe}`,ErrLoc:"Worker Boot",CorrAct:"请确认浏览器支持 WebAssembly 并刷新页面重试。"})}})(),()=>{se=!1}},[]),Ue.useEffect(()=>{let se=!0,pe=null;const Me=async()=>{try{const st=await fetch("/paramcad-api/latest",{cache:"no-store"});if(!se||!st.ok)return;ue(!0);const tt=await st.json();if(tt?.version&&tt.version!==he.current&&tt.model){he.current=tt.version;const Ze=tt.model;r(Ze.docName||"DSH_Part"),l(Ze.mode||"ecip"),d(Ze.params||[]),p(Ze.features||[]),g(Ze.ecipCode||""),Ze.pipeCode&&y(Ze.pipeCode),te({docName:Ze.docName||"DSH_Part",mode:Ze.mode||"ecip",params:Ze.params||[],features:Ze.features||[],ecipCode:Ze.ecipCode||"",pipeCode:Ze.pipeCode||""}).then(()=>setTimeout(()=>Q.current?.fitCamera("iso"),60)).catch(()=>{})}pe=setTimeout(Me,2e3)}catch{}},Ce=setTimeout(Me,1200);return()=>{se=!1,clearTimeout(Ce),clearTimeout(pe)}},[]),Ue.useEffect(()=>{if(s!=="loading")return ee.current&&clearTimeout(ee.current),ee.current=setTimeout(()=>{te().catch(()=>{})},180),()=>{ee.current&&clearTimeout(ee.current)}},[u,h,o]);const B=se=>{const pe=se.name.split(" ")[0];r(pe),l(se.mode||"ecip"),d(JSON.parse(JSON.stringify(se.params||[]))),p(JSON.parse(JSON.stringify(se.features||[]))),g(se.ecipCode||""),y(se.pipeCode||""),te({docName:pe,mode:se.mode||"ecip",params:se.params||[],features:se.features||[],ecipCode:se.ecipCode||"",pipeCode:se.pipeCode||""}).then(()=>{setTimeout(()=>Q.current?.fitCamera("iso"),60)}).catch(()=>{})},re=()=>{if(I.length<2)return;const se=I[I.length-2];L(pe=>pe.slice(0,-1)),r(se.docName),l(se.mode),d(se.params),p(se.features),g(se.ecipCode),y(se.pipeCode),te(se).catch(()=>{})},Re=se=>{const pe={id:`sketch_${Date.now()}`,name:se.name||"2D 草图拉伸",type:"sketch_extrude",suppressed:!1,props:se},Me=[...h,pe];p(Me),l("timeline")},ie=(se,pe)=>{if(o==="timeline"){const Me=se==="shell"?{id:`f_${Date.now()}`,name:`抽壳 (${pe})`,type:"shell",suppressed:!1,props:{face:pe,thickness:"2.5"}}:se==="fillet"?{id:`f_${Date.now()}`,name:`倒圆角 (${pe})`,type:"fillet",suppressed:!1,props:{selector:pe==="cylindrical"?"circle":pe,radius:"2.0"}}:{id:`f_${Date.now()}`,name:`倒斜角 (${pe})`,type:"chamfer",suppressed:!1,props:{selector:pe==="cylindrical"?"circle":pe,distance:"1.5"}};p(Ce=>[...Ce,Me])}else if(o==="ecip"){const Me=pe==="cylindrical"?"circle":pe,Ce=se==="shell"?`model = shell_rsolid(model, "${pe}", 2.5);`:se==="fillet"?`model = fillet_rsolid(model, ql.edges().where(ql.tag("${Me}")), 1.5);`:`model = chamfer_rsolid(model, ql.edges().where(ql.tag("${Me}")), 1.2);`,st=m.includes("return ")?m.replace(/return\s+([a-zA-Z0-9_]+)\s*;/,(tt,Ze)=>`${Ce.replaceAll("model",Ze)}
return ${Ze};`):`${m}
${Ce}`;g(st),k("code"),te({ecipCode:st}).catch(()=>{})}else if(o==="pipe"){const Me=pe==="cylindrical"?"circle":pe,Ce=se==="shell"?`
  | shell("${pe}", 2.5)`:se==="fillet"?`
  | fillet("${Me}", 1.5)`:`
  | chamfer("${Me}", 1.2)`,st=S+Ce;y(st),k("code"),te({pipeCode:st}).catch(()=>{})}},fe=async({docName:se,mode:pe,params:Me,ecipCode:Ce,pipeCode:st})=>{const tt=await te({docName:se,mode:pe||"ecip",params:Me,features:[],ecipCode:Ce,pipeCode:st||""});return r(se),l(pe||"ecip"),d(Me),p([]),g(Ce),st&&y(st),setTimeout(()=>Q.current?.fitCamera("iso"),60),tt},Se=s==="loading"?"正在加载 OpenCASCADE WASM...":s==="busy"?"B-Rep 重算中...":s==="error"?"几何约束告警":"OpenCASCADE B-Rep 就绪";return x.jsxs("div",{className:"app-shell",children:[x.jsxs("header",{className:"topbar",children:[x.jsxs("div",{className:"topbar-left",children:[x.jsxs("div",{className:"brand",children:[x.jsx("div",{className:"brand-badge",children:x.jsx(Av,{size:17})}),x.jsx("span",{children:"ParamCAD Studio"}),x.jsx("span",{className:"brand-sub",children:"ECIP · B-Rep"})]}),x.jsx("input",{className:"doc-title-input",value:t,onChange:se=>r(se.target.value),title:"零件名称（将用于导出的 STEP / VBA 文件名）"}),x.jsxs("div",{className:"kernel-pill",children:[x.jsx("span",{className:`kernel-dot ${s}`}),x.jsx("span",{children:Se})]}),H&&x.jsxs("div",{className:"kernel-pill",style:{borderColor:"rgba(167,139,250,0.45)",color:"#ddd6fe"},children:[x.jsx("span",{className:"kernel-dot ready",style:{background:"#a78bfa"}}),x.jsx("span",{children:"DSH 插件同步已连接"})]})]}),x.jsxs("div",{className:"topbar-center",children:[x.jsxs("button",{className:"btn btn-sm",onClick:()=>j(!0),children:[x.jsx(zg,{size:14})," 案例知识库"]}),x.jsxs("button",{className:"btn btn-sm",onClick:()=>E(!0),children:[x.jsx(Sh,{size:14})," 2D 草图拉伸"]}),I.length>1&&x.jsxs("button",{className:"btn btn-sm",onClick:re,title:"回滚到上一个有效几何状态",children:[x.jsx($g,{size:13})," 撤销 (",I.length-1,")"]})]}),x.jsx("div",{className:"topbar-right",children:x.jsxs("button",{className:"btn btn-sw",disabled:!w,onClick:()=>z(!0),children:[x.jsx(Bl,{size:14})," 导出到 SolidWorks"]})})]}),x.jsxs("main",{className:"workspace",children:[x.jsx(Vw,{mode:o,onModeChange:l,params:u,onParamsChange:d,features:h,onFeaturesChange:p,onOpenSketch:()=>E(!0)}),x.jsx("section",{className:"center-pane",children:x.jsx(Bw,{ref:Q,buildResult:w,isBuilding:s==="busy"||s==="loading",materialKey:C,onMaterialChange:V,onQuickAction:ie})}),x.jsxs("aside",{className:"right-pane",children:[x.jsxs("div",{className:"panel-tabs",children:[x.jsxs("button",{className:`panel-tab ${N==="agent"?"active":""}`,onClick:()=>k("agent"),children:[x.jsx(oc,{size:13})," AI 智能体 (CADDesigner)"]}),x.jsxs("button",{className:`panel-tab ${N==="code"?"active":""}`,onClick:()=>k("code"),children:[x.jsx(Gg,{size:13})," ECIP / Pipe / VBA",M&&x.jsx("span",{style:{width:7,height:7,borderRadius:"50%",background:"var(--danger)",marginLeft:4}})]})]}),x.jsx("div",{style:{flex:1,minHeight:0,display:N==="agent"?"flex":"none",flexDirection:"column"},children:x.jsx(qw,{onExecuteFromAgent:fe,onCaptureSixViews:()=>Q.current?.captureSixViews()||[],onSaveToCaseKB:()=>j(!0)})}),x.jsx("div",{style:{flex:1,minHeight:0,display:N==="code"?"flex":"none",flexDirection:"column"},children:x.jsx(Hw,{mode:o,onModeChange:l,ecipCode:m,onEcipCodeChange:g,pipeCode:S,onPipeCodeChange:y,generatedECIP:w?.generatedECIP,params:u,features:h,docName:t,errorTriple:M,assertions:w?.assertions,txHistory:I,onRollbackTx:re,onRunBuild:()=>te().catch(()=>{})})})]})]}),x.jsx(Kw,{open:O,onClose:()=>E(!1),onCommitSketch:Re}),x.jsx(ST,{open:A,onClose:()=>z(!1),docName:t,params:u,features:h,mode:o,buildResult:w}),x.jsx(MT,{open:D,onClose:()=>j(!1),onSelectCase:B,currentDoc:{docName:t,mode:o,params:u,features:h,ecipCode:o==="timeline"&&w?.generatedECIP||m,pipeCode:S}})]})}xv.createRoot(document.getElementById("root")).render(x.jsx($l.StrictMode,{children:x.jsx(ET,{})}));
