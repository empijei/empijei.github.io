function e(e,t,o,r){var i,a=arguments.length,s=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,o):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,o,r);else for(var n=e.length-1;n>=0;n--)(i=e[n])&&(s=(a<3?i(s):a>3?i(t,o,s):i(t,o))||s);return a>3&&s&&Object.defineProperty(t,o,s),s}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,o=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),i=new WeakMap;let a=class{constructor(e,t,o){if(this._$cssResult$=!0,o!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(o&&void 0===e){const o=void 0!==t&&1===t.length;o&&(e=i.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&i.set(t,e))}return e}toString(){return this.cssText}};const s=(e,...t)=>{const o=1===e.length?e[0]:t.reduce((t,o,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+e[r+1],e[0]);return new a(o,e,r)},n=o?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const o of e.cssRules)t+=o.cssText;return(e=>new a("string"==typeof e?e:e+"",void 0,r))(t)})(e):e,{is:c,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:p,getOwnPropertySymbols:h,getPrototypeOf:u}=Object,m=globalThis,f=m.trustedTypes,g=f?f.emptyScript:"",y=m.reactiveElementPolyfillSupport,b=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=null!==e;break;case Number:o=null===e?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch(e){o=null}}return o}},x=(e,t)=>!c(e,t),w={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:x};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const o=Symbol(),r=this.getPropertyDescriptor(e,o,t);void 0!==r&&l(this.prototype,e,r)}}static getPropertyDescriptor(e,t,o){const{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...p(e),...h(e)];for(const o of t)this.createProperty(o,e[o])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,o]of t)this.elementProperties.set(e,o)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const o=this._$Eu(e,t);void 0!==o&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const o=new Set(e.flat(1/0).reverse());for(const e of o)t.unshift(n(e))}else void 0!==e&&t.push(n(e));return t}static _$Eu(e,t){const o=t.attribute;return!1===o?void 0:"string"==typeof o?o:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const o of t.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,r)=>{if(o)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const o of r){const r=document.createElement("style"),i=t.litNonce;void 0!==i&&r.setAttribute("nonce",i),r.textContent=o.cssText,e.appendChild(r)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,o){this._$AK(e,o)}_$ET(e,t){const o=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,o);if(void 0!==r&&!0===o.reflect){const i=(void 0!==o.converter?.toAttribute?o.converter:v).toAttribute(t,o.type);this._$Em=e,null==i?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){const o=this.constructor,r=o._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=o.getPropertyOptions(r),i="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=r;const a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,o,r=!1,i){if(void 0!==e){const a=this.constructor;if(!1===r&&(i=this[e]),o??=a.getPropertyOptions(e),!((o.hasChanged??x)(i,t)||o.useDefault&&o.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,o))))return;this.C(e,t,o)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:o,reflect:r,wrapped:i},a){o&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||o||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,o]of e){const{wrapped:e}=o,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,o,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[b("elementProperties")]=new Map,$[b("finalized")]=new Map,y?.({ReactiveElement:$}),(m.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const k=globalThis,_=e=>e,S=k.trustedTypes,A=S?S.createPolicy("lit-html",{createHTML:e=>e}):void 0,C="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,M="?"+E,P=`<${M}>`,T=document,I=()=>T.createComment(""),N=e=>null===e||"object"!=typeof e&&"function"!=typeof e,D=Array.isArray,R="[ \t\n\f\r]",z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,H=/>/g,U=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),j=/'/g,q=/"/g,B=/^(?:script|style|textarea|title)$/i,F=(e=>(t,...o)=>({_$litType$:e,strings:t,values:o}))(1),L=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),Q=new WeakMap,J=T.createTreeWalker(T,129);function V(e,t){if(!D(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(t):t}const Y=(e,t)=>{const o=e.length-1,r=[];let i,a=2===t?"<svg>":3===t?"<math>":"",s=z;for(let t=0;t<o;t++){const o=e[t];let n,c,l=-1,d=0;for(;d<o.length&&(s.lastIndex=d,c=s.exec(o),null!==c);)d=s.lastIndex,s===z?"!--"===c[1]?s=O:void 0!==c[1]?s=H:void 0!==c[2]?(B.test(c[2])&&(i=RegExp("</"+c[2],"g")),s=U):void 0!==c[3]&&(s=U):s===U?">"===c[0]?(s=i??z,l=-1):void 0===c[1]?l=-2:(l=s.lastIndex-c[2].length,n=c[1],s=void 0===c[3]?U:'"'===c[3]?q:j):s===q||s===j?s=U:s===O||s===H?s=z:(s=U,i=void 0);const p=s===U&&e[t+1].startsWith("/>")?" ":"";a+=s===z?o+P:l>=0?(r.push(n),o.slice(0,l)+C+o.slice(l)+E+p):o+E+(-2===l?t:p)}return[V(e,a+(e[o]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]};class K{constructor({strings:e,_$litType$:t},o){let r;this.parts=[];let i=0,a=0;const s=e.length-1,n=this.parts,[c,l]=Y(e,t);if(this.el=K.createElement(c,o),J.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=J.nextNode())&&n.length<s;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(C)){const t=l[a++],o=r.getAttribute(e).split(E),s=/([.?@])?(.*)/.exec(t);n.push({type:1,index:i,name:s[2],strings:o,ctor:"."===s[1]?te:"?"===s[1]?oe:"@"===s[1]?re:ee}),r.removeAttribute(e)}else e.startsWith(E)&&(n.push({type:6,index:i}),r.removeAttribute(e));if(B.test(r.tagName)){const e=r.textContent.split(E),t=e.length-1;if(t>0){r.textContent=S?S.emptyScript:"";for(let o=0;o<t;o++)r.append(e[o],I()),J.nextNode(),n.push({type:2,index:++i});r.append(e[t],I())}}}else if(8===r.nodeType)if(r.data===M)n.push({type:2,index:i});else{let e=-1;for(;-1!==(e=r.data.indexOf(E,e+1));)n.push({type:7,index:i}),e+=E.length-1}i++}}static createElement(e,t){const o=T.createElement("template");return o.innerHTML=e,o}}function G(e,t,o=e,r){if(t===L)return t;let i=void 0!==r?o._$Co?.[r]:o._$Cl;const a=N(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),void 0===a?i=void 0:(i=new a(e),i._$AT(e,o,r)),void 0!==r?(o._$Co??=[])[r]=i:o._$Cl=i),void 0!==i&&(t=G(e,i._$AS(e,t.values),i,r)),t}class X{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:o}=this._$AD,r=(e?.creationScope??T).importNode(t,!0);J.currentNode=r;let i=J.nextNode(),a=0,s=0,n=o[0];for(;void 0!==n;){if(a===n.index){let t;2===n.type?t=new Z(i,i.nextSibling,this,e):1===n.type?t=new n.ctor(i,n.name,n.strings,this,e):6===n.type&&(t=new ie(i,this,e)),this._$AV.push(t),n=o[++s]}a!==n?.index&&(i=J.nextNode(),a++)}return J.currentNode=T,r}p(e){let t=0;for(const o of this._$AV)void 0!==o&&(void 0!==o.strings?(o._$AI(e,o,t),t+=o.strings.length-2):o._$AI(e[t])),t++}}class Z{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,o,r){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=o,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=G(this,e,t),N(e)?e===W||null==e||""===e?(this._$AH!==W&&this._$AR(),this._$AH=W):e!==this._$AH&&e!==L&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>D(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==W&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(T.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:o}=e,r="number"==typeof o?this._$AC(e):(void 0===o.el&&(o.el=K.createElement(V(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new X(r,this),o=e.u(this.options);e.p(t),this.T(o),this._$AH=e}}_$AC(e){let t=Q.get(e.strings);return void 0===t&&Q.set(e.strings,t=new K(e)),t}k(e){D(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let o,r=0;for(const i of e)r===t.length?t.push(o=new Z(this.O(I()),this.O(I()),this,this.options)):o=t[r],o._$AI(i),r++;r<t.length&&(this._$AR(o&&o._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=_(e).nextSibling;_(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ee{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,o,r,i){this.type=1,this._$AH=W,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,o.length>2||""!==o[0]||""!==o[1]?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=W}_$AI(e,t=this,o,r){const i=this.strings;let a=!1;if(void 0===i)e=G(this,e,t,0),a=!N(e)||e!==this._$AH&&e!==L,a&&(this._$AH=e);else{const r=e;let s,n;for(e=i[0],s=0;s<i.length-1;s++)n=G(this,r[o+s],t,s),n===L&&(n=this._$AH[s]),a||=!N(n)||n!==this._$AH[s],n===W?e=W:e!==W&&(e+=(n??"")+i[s+1]),this._$AH[s]=n}a&&!r&&this.j(e)}j(e){e===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===W?void 0:e}}class oe extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==W)}}class re extends ee{constructor(e,t,o,r,i){super(e,t,o,r,i),this.type=5}_$AI(e,t=this){if((e=G(this,e,t,0)??W)===L)return;const o=this._$AH,r=e===W&&o!==W||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,i=e!==W&&(o===W||r);r&&this.element.removeEventListener(this.name,this,o),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ie{constructor(e,t,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){G(this,e)}}const ae=k.litHtmlPolyfillSupport;ae?.(K,Z),(k.litHtmlVersions??=[]).push("3.3.3");const se=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ne extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,o)=>{const r=o?.renderBefore??t;let i=r._$litPart$;if(void 0===i){const e=o?.renderBefore??null;r._$litPart$=i=new Z(t.insertBefore(I(),e),e,void 0,o??{})}return i._$AI(e),i})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return L}}ne._$litElement$=!0,ne.finalized=!0,se.litElementHydrateSupport?.({LitElement:ne});const ce=se.litElementPolyfillSupport;ce?.({LitElement:ne}),(se.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const le=e=>(t,o)=>{void 0!==o?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},de={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:x},pe=(e=de,t,o)=>{const{kind:r,metadata:i}=o;let a=globalThis.litPropertyMetadata.get(i);if(void 0===a&&globalThis.litPropertyMetadata.set(i,a=new Map),"setter"===r&&((e=Object.create(e)).wrapped=!0),a.set(o.name,e),"accessor"===r){const{name:r}=o;return{set(o){const i=t.get.call(this);t.set.call(this,o),this.requestUpdate(r,i,e,!0,o)},init(t){return void 0!==t&&this.C(r,void 0,e,t),t}}}if("setter"===r){const{name:r}=o;return function(o){const i=this[r];t.call(this,o),this.requestUpdate(r,i,e,!0,o)}}throw Error("Unsupported decorator location: "+r)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function he(e){return(t,o)=>"object"==typeof o?pe(e,t,o):((e,t,o)=>{const r=t.hasOwnProperty(o);return t.constructor.createProperty(o,e),r?Object.getOwnPropertyDescriptor(t,o):void 0})(e,t,o)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ue(e){return he({...e,state:!0,attribute:!1})}const me=[{value:"very_cold",label:"Freezing",hint:"< 0°C"},{value:"cold",label:"Cold",hint:"0–15°C"},{value:"normal",label:"Room temperature",hint:"15–25°C"},{value:"hot",label:"Hot",hint:"> 25°C"}],fe=[{value:"M",label:"Male"},{value:"F",label:"Female"},{value:"M|F",label:"Both"}],ge=[{label:"Destination",options:["abroad"]},{label:"Accommodation",options:["camping","hotel","apartment"]},{label:"Purpose",options:["leisure","work"]},{label:"Activities",options:["sport","snow","tech","swim","hiking"]},{label:"Setting",options:["mountain","sea","city"]}];function ye(e,t,o,r,i){const a=function(e,t,o,r,i){const a=[];if(r<=0)return a;for(const s of ke)if(!(s.travel_tags&&s.travel_tags.length>0)||s.travel_tags.some(e=>i.has(e)))for(const n of s.items){if(!ve(n,e,t,i))continue;const{quantity:c,isReminder:l}=be(n,r);let d=c;d=xe(d,n,o),d=we(d,n,e,t),d=$e(d,n,i);const p=Math.round(d);p<=0||a.push({id:`${s.name}::${n.name}`,name:n.name,category:s.name,quantity:p,rawQuantity:d,isReminder:l})}return a}(e,t,o,r,i),s=new Map;for(const e of a){const t=s.get(e.category);t?t.push(e):s.set(e.category,[e])}return Array.from(s.entries()).map(([e,t])=>({name:e,items:t}))}function be(e,t){if(t<=0)return{quantity:0,isReminder:!1};if(!e.waypoints||0===e.waypoints.length)return{quantity:1,isReminder:!0};const o=e.waypoints[e.waypoints.length-1];if(o.day<t)return{quantity:o.count,isReminder:!1};let r={day:0,count:0},i={day:0,count:0};for(const o of e.waypoints){if(i=o,r.day<=t&&t<=i.day)break;r=i}const a=i.day-r.day;if(0===a)return{quantity:i.count,isReminder:!1};const s=t-r.day,n=i.count-r.count,c=s/a;return{quantity:r.count+c*n,isReminder:!1}}function ve(e,t,o,r){return!e.only_if||0===e.only_if.length||(!(!e.only_if.includes("rain")||!o)||(!!e.only_if.includes(t)||e.only_if.some(e=>r.has(e))))}function xe(e,t,o){const r=t.gender;if(!r)return e;let i=e;return"M"===o&&r.M&&(i+=i*r.M),"F"===o&&r.F&&(i+=i*r.F),i}function we(e,t,o,r){const i=t.weatherCoefficient;if(!i)return e;let a=e;return"hot"===o&&i.hot&&(a+=a*i.hot),"cold"===o&&i.cold&&(a+=a*i.cold),"very_cold"===o&&i.very_cold&&(a+=a*i.very_cold),r&&i.rain&&(a+=a*i.rain),a}function $e(e,t,o){const r=t.travel_types;if(0===o.size||!r)return e;let i=e;for(const e of o){const t=r[e];t&&(i+=i*t)}return i}const ke=[{name:"Wardrobe",items:[{name:"Underwear",waypoints:[{day:1,count:1},{day:15,count:15}]},{name:"Socks",waypoints:[{day:1,count:1},{day:15,count:15}],weatherCoefficient:{hot:-.4,very_cold:.2}},{name:"Pajamas",waypoints:[{day:1,count:0},{day:2,count:1},{day:12,count:2},{day:16,count:3}]},{name:"Bra",waypoints:[{day:1,count:1},{day:18,count:4}],weatherCoefficient:{hot:.1},travel_types:{sea:-.3,camping:.2},gender:{M:-1,F:0}},{name:"T-Shirts",waypoints:[{day:1,count:1},{day:15,count:6},{day:20,count:10}],weatherCoefficient:{hot:.2,rain:.1},travel_types:{sea:-.3,camping:.2,work:-.5}},{name:"Shirt or formal clothes",waypoints:[{day:1,count:0},{day:2,count:1},{day:15,count:4}],travel_types:{mountain:-.3,camping:-1,city:.2,work:1}},{name:"Sweater",waypoints:[{day:1,count:1},{day:20,count:3}],weatherCoefficient:{hot:-.3,cold:.2,very_cold:.3},travel_types:{city:.2}},{name:"Skirt or dress",waypoints:[{day:1,count:1},{day:20,count:3}],weatherCoefficient:{hot:.3,cold:-.5,very_cold:-1,rain:-.5},gender:{M:-1,F:0}},{name:"Shorts",waypoints:[{day:1,count:1},{day:18,count:3}],weatherCoefficient:{hot:.3,cold:-1,very_cold:-1,rain:-.2},travel_types:{work:-.6},gender:{M:0,F:-.6}},{name:"Pants",waypoints:[{day:1,count:1},{day:5,count:2},{day:15,count:4}],weatherCoefficient:{hot:-.5,very_cold:.1,rain:.2},travel_types:{sea:-.3},gender:{M:0,F:-.5}},{name:"Shoes or Sandals",waypoints:[{day:1,count:1},{day:20,count:3}],weatherCoefficient:{rain:.2},travel_types:{city:.3},gender:{M:0,F:.3}},{name:"Jacket or Coat",waypoints:[{day:1,count:1},{day:20,count:2}],travel_types:{mountain:.3,sea:-.3}}]},{name:"Utilities",items:[{name:"Tie",waypoints:[{day:1,count:1},{day:12,count:2}],travel_types:{work:1},gender:{M:0,F:-1}},{name:"Belt",waypoints:[{day:1,count:1},{day:20,count:3}]},{name:"Jewelry"},{name:"Sunglasses"},{name:"Hat"},{name:"Gloves",weatherCoefficient:{hot:-1},only_if:["cold","very_cold"]},{name:"Purse",gender:{M:-1,F:0}},{name:"Small backpack",gender:{M:0,F:-1}},{name:"Briefcase",only_if:["work"]}]},{name:"Must not forget",items:[{name:"Phone and Charger"},{name:"Travel documents and Documents"},{name:"Cash and credit cards"},{name:"Paper and Pen"},{name:"Emergency kit"},{name:"Bedsheets",waypoints:[{day:1,count:0},{day:2,count:1}],only_if:["apartment"]},{name:"Umbrella or Raincoat",only_if:["rain"]},{name:"Sunscreen",only_if:["mountain","sea"]},{name:"Mosquitoes repellent",only_if:["hot"]}]},{name:"Bathroom",items:[{name:"Bathrobe",waypoints:[{day:1,count:0},{day:2,count:1}],travel_types:{hotel:-1},only_if:["apartment","camping"]},{name:"Towel",waypoints:[{day:1,count:0},{day:2,count:1}],only_if:["apartment","camping"]},{name:"Slippers",waypoints:[{day:1,count:0},{day:2,count:1}]},{name:"Hair drier",waypoints:[{day:1,count:0},{day:2,count:1}],only_if:["apartment","camping"]},{name:"Soap",waypoints:[{day:1,count:0},{day:2,count:1}],only_if:["apartment","camping"]},{name:"Shampoo",waypoints:[{day:1,count:0},{day:2,count:1}]},{name:"Hair conditioner",waypoints:[{day:1,count:0},{day:2,count:1}]},{name:"Perfume",waypoints:[{day:1,count:0},{day:2,count:1}]},{name:"Deodorant",waypoints:[{day:1,count:0},{day:2,count:1}]},{name:"Glasses"},{name:"Contact lenses"},{name:"Toothbrush and Toothpaste",waypoints:[{day:1,count:0},{day:2,count:1}]},{name:"Floss",waypoints:[{day:1,count:0},{day:2,count:1}]},{name:"Contraceptives"},{name:"Tissues"},{name:"Medicines"},{name:"Nail clipper",waypoints:[{day:1,count:0},{day:4,count:1}]},{name:"Comb",waypoints:[{day:1,count:0},{day:1,count:1}]},{name:"Brush",gender:{M:-1,F:0}},{name:"Razor",waypoints:[{day:1,count:0},{day:1,count:1}]},{name:"Shaving foam",waypoints:[{day:1,count:0},{day:1,count:1}],gender:{M:0,F:-1}},{name:"Aftershave",waypoints:[{day:1,count:0},{day:1,count:1}],gender:{M:0,F:-1}},{name:"Mirror",gender:{M:-1,F:0}},{name:"Hair bands and Hairpins",gender:{M:-1,F:0}},{name:"Makeup",gender:{M:-1,F:0}},{name:"Shaving kit",waypoints:[{day:1,count:0},{day:4,count:1}],gender:{M:-1,F:0}},{name:"Tampons",gender:{M:-1,F:0}}]},{name:"Tech",items:[{name:"Laptop and charger"},{name:"Tablet and charger"},{name:"Ebook reader"},{name:"USB drive"},{name:"Headset"},{name:"Power Pack"}],travel_tags:["tech"]},{name:"Abroad",items:[{name:"Passport"},{name:"Medical insurance"},{name:"Medical certificates"},{name:"Vaccinations certificates"},{name:"Transparent envelopes"},{name:"Dictionary"},{name:"Mobile data plan"},{name:"Power socket adapter"},{name:"Foreign currency cash"}],travel_tags:["abroad"]},{name:"Swim",items:[{name:"Swimsuit",waypoints:[{day:1,count:1},{day:15,count:4}]},{name:"Beach clothes",waypoints:[{day:1,count:1}],gender:{M:-1,F:0}},{name:"Beach towel",waypoints:[{day:1,count:1},{day:15,count:2}]},{name:"Books and Magazines"},{name:"Playing cards"},{name:"Beach Slippers"},{name:"After sun lotion"},{name:"Beach bag"}],travel_tags:["swim"]},{name:"Hiking",items:[{name:"Thermic clothes",weatherCoefficient:{hot:-1}},{name:"Hiking socks"},{name:"K-WAY"},{name:"Walking sticks"},{name:"Hiking boots"},{name:"Flask"},{name:"Mountain Backpack"},{name:"Swiss-army knife"},{name:"Fanny pack"}],travel_tags:["hiking"]},{name:"Camping",items:[{name:"Sleeping bag"},{name:"Sheet bag"},{name:"Tent"},{name:"Torch"},{name:"Lantern"},{name:"Portable kitchen"},{name:"Lunch and food"},{name:"Thermal bag"},{name:"Hiking Flask"},{name:"Toilet paper"}],travel_tags:["camping"]},{name:"Sport",items:[{name:"Sport shoes"},{name:"Thermic clothes",weatherCoefficient:{hot:-1}},{name:"Sport suit"},{name:"Sport jacket"},{name:"Towel"},{name:"Sport Flask"}],travel_tags:["sport"]},{name:"Snow Sport",items:[{name:"Snow canes"},{name:"Skis"},{name:"Snowboard"},{name:"Ski Shoes"},{name:"Helmet"},{name:"Ski mask"},{name:"Ski suit"},{name:"Ski gloves"},{name:"Ski socks"},{name:"After-ski shoes"},{name:"Snow Shoes"},{name:"Hiking backpack"}],travel_tags:["snow"]}],_e={temperature:"normal",rain:!1,clothesStyle:"M|F",startDate:"",endDate:"",modifiers:[]},Se=new Set(["very_cold","cold","normal","hot"]),Ae=new Set(["M","F","M|F"]),Ce=new Set(ge.flatMap(e=>[...e.options])),Ee=/^\d{4}-\d{2}-\d{2}$/;function Me(e){if("string"!=typeof e||""===e.trim())return"";const t=e.trim();if(Ee.test(t))return t;const o=new Date(t);if(Number.isNaN(o.getTime()))return"";return`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`}function Pe(e){const t=e.startsWith("#")?e.slice(1):e;if(!t)return{..._e,modifiers:[]};try{const e=JSON.parse(atob(t));if(!Array.isArray(e)||e.length<5)return{..._e,modifiers:[]};const o=Se.has(e[0])?e[0]:_e.temperature,r=Boolean(e[1]),i=Ae.has(e[2])?e[2]:_e.clothesStyle,a=e[3],s=a?Me(a.start):"",n=a?Me(a.end):"",c=(Array.isArray(e[4])?e[4]:[]).filter(e=>"string"==typeof e&&Ce.has(e));return{temperature:o,rain:r,clothesStyle:i,startDate:s,endDate:n,modifiers:Array.from(new Set(c))}}catch{return{..._e,modifiers:[]}}}function Te(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}let Ie=class extends ne{constructor(){super(...arguments),this.options=[],this.groups=[],this.selected=[]}static{this.styles=s`
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    :host {
      display: block;
    }

    .groups {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .group-label {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-text-subtle, #64748b);
      margin-bottom: 6px;
    }

    .chip-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: var(--radius-pill, 999px);
      border: 1px solid var(--color-border-strong, #cbd5e1);
      background: var(--color-surface, #ffffff);
      color: var(--color-text-muted, #475569);
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.2;
      cursor: pointer;
      transition:
        background-color 140ms ease,
        border-color 140ms ease,
        color 140ms ease,
        transform 100ms ease;
      user-select: none;
    }

    .chip:hover {
      border-color: var(--color-primary, #0f766e);
      color: var(--color-text, #0f172a);
      background: var(--color-surface-subtle, #f8fafc);
    }

    .chip:active {
      transform: scale(0.97);
    }

    .chip:focus-visible {
      outline: 2px solid var(--color-primary, #0f766e);
      outline-offset: 2px;
    }

    .chip[aria-pressed='true'] {
      background: var(--color-primary-tint, #f0fdfa);
      border-color: var(--color-primary, #0f766e);
      color: var(--color-primary-text, #115e59);
    }

    .check-icon {
      width: 14px;
      height: 14px;
      flex-shrink: 0;
    }
  `}toggleOption(e){const t=new Set(this.selected);t.has(e)?t.delete(e):t.add(e),this.dispatchEvent(new CustomEvent("selection-change",{detail:{value:Array.from(t)},bubbles:!0,composed:!0}))}renderChip(e){const t=this.selected.includes(e);return F`
      <button
        type="button"
        class="chip"
        aria-pressed=${t?"true":"false"}
        @click=${()=>this.toggleOption(e)}
      >
        ${t?F`
              <svg
                class="check-icon"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.2 8.4 6.4 11.6 12.8 4.8"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            `:null}
        <span>${function(e){return e.charAt(0).toUpperCase()+e.slice(1)}(e)}</span>
      </button>
    `}render(){return this.groups.length>0?F`
        <div class="groups" role="group" aria-label="Trip modifiers">
          ${this.groups.map(e=>F`
              <div>
                <div class="group-label">${e.label}</div>
                <div class="chip-list">
                  ${e.options.map(e=>this.renderChip(e))}
                </div>
              </div>
            `)}
        </div>
      `:F`
      <div class="chip-list" role="group" aria-label="Trip modifiers">
        ${this.options.map(e=>this.renderChip(e))}
      </div>
    `}};e([he({attribute:!1})],Ie.prototype,"options",void 0),e([he({attribute:!1})],Ie.prototype,"groups",void 0),e([he({attribute:!1})],Ie.prototype,"selected",void 0),Ie=e([le("chips-select")],Ie);const Ne=[{label:"Weekend (2d)",days:2},{label:"5 days",days:5},{label:"1 week",days:7},{label:"2 weeks",days:14}];let De=class extends ne{constructor(){super(...arguments),this.config={..._e},this.days=-1}static{this.styles=s`
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    :host {
      display: block;
      min-width: 0;
    }

    .card {
      background: var(--color-surface, #ffffff);
      border: 1px solid var(--color-border, #e2e8f0);
      border-radius: var(--radius-lg, 16px);
      padding: 22px;
      box-shadow: var(--shadow-sm, 0 1px 2px rgba(15, 23, 42, 0.06));
      display: flex;
      flex-direction: column;
      gap: 22px;
    }

    .card-header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--color-border, #e2e8f0);
    }

    .card-title {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--color-text, #0f172a);
    }

    .duration-pill {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--color-primary-text, #115e59);
      background: var(--color-primary-soft, #ccfbf1);
      padding: 3px 10px;
      border-radius: var(--radius-pill, 999px);
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .field-label {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-text, #0f172a);
    }

    .field-sub {
      font-size: 0.8rem;
      color: var(--color-text-subtle, #64748b);
    }

    .date-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }

    .date-input-wrap {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }

    .date-input-wrap label {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--color-text-subtle, #64748b);
    }

    input[type='date'] {
      width: 100%;
      min-width: 0;
      max-width: 100%;
      padding: 8px 8px;
      border: 1px solid var(--color-border-strong, #cbd5e1);
      border-radius: var(--radius-sm, 8px);
      background: var(--color-input-bg, var(--color-surface, #ffffff));
      color: var(--color-text, #0f172a);
      font-family: inherit;
      font-size: 0.85rem;
      transition: border-color 140ms ease, box-shadow 140ms ease;
    }

    input[type='date']:focus {
      outline: none;
      border-color: var(--color-primary, #0f766e);
      box-shadow: 0 0 0 3px var(--color-focus-ring, rgba(15, 118, 110, 0.14));
    }

    .quick-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 2px;
    }

    .quick-btn {
      padding: 4px 10px;
      border-radius: var(--radius-pill, 999px);
      border: 1px dashed var(--color-border-strong, #cbd5e1);
      background: var(--color-surface-subtle, #f8fafc);
      color: var(--color-text-muted, #475569);
      font-family: inherit;
      font-size: 0.75rem;
      font-weight: 500;
      cursor: pointer;
      transition: border-color 140ms ease, color 140ms ease, background 140ms ease;
    }

    .quick-btn:hover {
      border-style: solid;
      border-color: var(--color-primary, #0f766e);
      color: var(--color-primary-text, #115e59);
      background: var(--color-primary-tint, #f0fdfa);
    }

    .validation-msg {
      font-size: 0.8rem;
      font-weight: 500;
      color: var(--color-danger, #dc2626);
      background: var(--color-danger-soft, #fef2f2);
      border-radius: var(--radius-sm, 8px);
      padding: 7px 10px;
    }

    .segmented {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 6px;
    }

    .segmented.three {
      grid-template-columns: repeat(3, 1fr);
    }

    .seg-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      padding: 9px 10px;
      border-radius: var(--radius-sm, 8px);
      border: 1px solid var(--color-border-strong, #cbd5e1);
      background: var(--color-surface, #ffffff);
      color: var(--color-text-muted, #475569);
      font-family: inherit;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition:
        background-color 140ms ease,
        border-color 140ms ease,
        color 140ms ease;
      text-align: center;
    }

    .seg-btn:hover {
      border-color: var(--color-primary, #0f766e);
      color: var(--color-text, #0f172a);
    }

    .seg-btn:focus-visible {
      outline: 2px solid var(--color-primary, #0f766e);
      outline-offset: 2px;
    }

    .seg-btn[aria-pressed='true'] {
      background: var(--color-primary, #0f766e);
      border-color: var(--color-primary, #0f766e);
      color: var(--color-primary-on, #ffffff);
    }

    .seg-hint {
      font-size: 0.7rem;
      font-weight: 400;
      opacity: 0.85;
    }

    .switch-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 11px 14px;
      border-radius: var(--radius-md, 12px);
      border: 1px solid var(--color-border, #e2e8f0);
      background: var(--color-surface-subtle, #f8fafc);
      cursor: pointer;
      user-select: none;
    }

    .switch-label-group {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-text, #0f172a);
    }

    .weather-icon {
      width: 20px;
      height: 20px;
      color: var(--color-primary, #0f766e);
      flex-shrink: 0;
    }

    .switch-btn {
      position: relative;
      width: 44px;
      height: 24px;
      padding: 0;
      border: none;
      border-radius: var(--radius-pill, 999px);
      background: var(--color-border-strong, #cbd5e1);
      cursor: pointer;
      transition: background-color 160ms ease;
      flex-shrink: 0;
    }

    .switch-btn:focus-visible {
      outline: 2px solid var(--color-primary, #0f766e);
      outline-offset: 2px;
    }

    .switch-btn[aria-checked='true'] {
      background: var(--color-primary, #0f766e);
    }

    .switch-thumb {
      position: absolute;
      top: 3px;
      left: 3px;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 1px 3px rgba(15, 23, 42, 0.25);
      transition: transform 160ms ease;
    }

    .switch-btn[aria-checked='true'] .switch-thumb {
      transform: translateX(20px);
    }

    @media (max-width: 520px) {
      .date-grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `}emitChange(e){const t={...this.config,...e};this.dispatchEvent(new CustomEvent("config-change",{detail:{config:t},bubbles:!0,composed:!0}))}onTemperatureSelect(e){this.emitChange({temperature:e})}onClothesStyleSelect(e){this.emitChange({clothesStyle:e})}onRainToggle(){this.emitChange({rain:!this.config.rain})}onStartDateChange(e){const t=e.target.value;this.emitChange({startDate:t})}onEndDateChange(e){const t=e.target.value;this.emitChange({endDate:t})}applyQuickDuration(e){const t=this.config.startDate||Te(new Date),o=function(e,t){const o=Ee.test(e)?(()=>{const[t,o,r]=e.split("-").map(Number);return new Date(t,o-1,r)})():new Date;return o.setDate(o.getDate()+t),Te(o)}(t,e);this.emitChange({startDate:t,endDate:o})}onModifiersChange(e){this.emitChange({modifiers:e.detail.value})}render(){const e=Boolean(this.config.startDate&&this.config.endDate),t=e&&this.days<=0;return F`
      <section class="card" aria-label="Trip configuration">
        <div class="card-header">
          <h2 class="card-title">Trip Details</h2>
          ${this.days>0?F`<span class="duration-pill">
                ${this.days} ${1===this.days?"day":"days"}
              </span>`:null}
        </div>

        <div class="field">
          <span class="field-label">Travel dates</span>
          <div class="date-grid">
            <div class="date-input-wrap">
              <label for="trip-start">Departure</label>
              <input
                id="trip-start"
                type="date"
                .value=${this.config.startDate}
                @change=${this.onStartDateChange}
              />
            </div>
            <div class="date-input-wrap">
              <label for="trip-end">Return</label>
              <input
                id="trip-end"
                type="date"
                .value=${this.config.endDate}
                .min=${this.config.startDate}
                @change=${this.onEndDateChange}
              />
            </div>
          </div>

          <div class="quick-row" aria-label="Quick trip length presets">
            ${Ne.map(e=>F`
                <button
                  type="button"
                  class="quick-btn"
                  @click=${()=>this.applyQuickDuration(e.days)}
                >
                  ${e.label}
                </button>
              `)}
          </div>

          ${t?F`<div class="validation-msg" role="alert">
                Return date must be after departure date.
              </div>`:e?null:F`<span class="field-sub">
                  Pick departure and return dates (or a quick duration) to build
                  your list.
                </span>`}
        </div>

        <div class="field">
          <span class="field-label">Expected temperature</span>
          <div
            class="segmented"
            role="group"
            aria-label="Expected temperature"
          >
            ${me.map(e=>F`
                <button
                  type="button"
                  class="seg-btn"
                  aria-pressed=${this.config.temperature===e.value?"true":"false"}
                  @click=${()=>this.onTemperatureSelect(e.value)}
                >
                  <span>${e.label}</span>
                  <span class="seg-hint">${e.hint}</span>
                </button>
              `)}
          </div>
        </div>

        <div class="field">
          <div class="switch-row" @click=${this.onRainToggle}>
            <span class="switch-label-group">
              ${this.config.rain?F`
                    <svg
                      class="weather-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2" />
                      <path d="M8 19v2M12 17v4M16 19v2" />
                    </svg>
                  `:F`
                    <svg
                      class="weather-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="4" />
                      <path
                        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
                      />
                    </svg>
                  `}
              <span>
                ${this.config.rain?"Rain expected":"No rain expected"}
              </span>
            </span>
            <button
              type="button"
              role="switch"
              class="switch-btn"
              aria-label="Rain expected"
              aria-checked=${this.config.rain?"true":"false"}
              @click=${e=>{e.stopPropagation(),this.onRainToggle()}}
            >
              <span class="switch-thumb"></span>
            </button>
          </div>
        </div>

        <div class="field">
          <span class="field-label">Clothes style</span>
          <div
            class="segmented three"
            role="group"
            aria-label="Clothes style"
          >
            ${fe.map(e=>F`
                <button
                  type="button"
                  class="seg-btn"
                  aria-pressed=${this.config.clothesStyle===e.value?"true":"false"}
                  @click=${()=>this.onClothesStyleSelect(e.value)}
                >
                  ${e.label}
                </button>
              `)}
          </div>
        </div>

        <div class="field">
          <span class="field-label">Activities &amp; travel style</span>
          <chips-select
            .groups=${ge}
            .selected=${this.config.modifiers}
            @selection-change=${this.onModifiersChange}
          ></chips-select>
        </div>
      </section>
    `}};e([he({attribute:!1})],De.prototype,"config",void 0),e([he({type:Number})],De.prototype,"days",void 0),De=e([le("trip-config-form")],De);let Re=class extends ne{constructor(){super(...arguments),this.categories=[],this.days=-1,this.packedIds=new Set,this.customItems=[],this.hidePacked=!1,this.collapsedCategories=new Set,this.newItemName="",this.newItemQty=1}static{this.styles=s`
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    :host {
      display: block;
      min-width: 0;
    }

    .card {
      background: var(--color-surface, #ffffff);
      border: 1px solid var(--color-border, #e2e8f0);
      border-radius: var(--radius-lg, 16px);
      padding: 22px;
      box-shadow: var(--shadow-sm, 0 1px 2px rgba(15, 23, 42, 0.06));
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 56px 24px;
      gap: 12px;
      color: var(--color-text-muted, #475569);
    }

    .empty-icon {
      width: 64px;
      height: 64px;
      color: var(--color-primary, #0f766e);
      opacity: 0.85;
    }

    .empty-state h2 {
      margin: 0;
      font-size: 1.2rem;
      color: var(--color-text, #0f172a);
    }

    .empty-state p {
      margin: 0;
      max-width: 360px;
      font-size: 0.925rem;
      line-height: 1.5;
    }

    .list-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 14px;
    }

    .list-title-group {
      display: flex;
      align-items: baseline;
      gap: 10px;
    }

    .list-title {
      margin: 0;
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--color-text, #0f172a);
    }

    .packed-summary {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--color-primary-text, #115e59);
    }

    .list-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .action-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 11px;
      border-radius: var(--radius-sm, 8px);
      border: 1px solid var(--color-border-strong, #cbd5e1);
      background: var(--color-surface, #ffffff);
      color: var(--color-text-muted, #475569);
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: border-color 140ms ease, color 140ms ease, background 140ms ease;
    }

    .action-btn:hover {
      border-color: var(--color-primary, #0f766e);
      color: var(--color-text, #0f172a);
      background: var(--color-surface-subtle, #f8fafc);
    }

    .action-btn[aria-pressed='true'] {
      background: var(--color-primary-tint, #f0fdfa);
      border-color: var(--color-primary, #0f766e);
      color: var(--color-primary-text, #115e59);
    }

    .progress-track {
      width: 100%;
      height: 8px;
      border-radius: var(--radius-pill, 999px);
      background: var(--color-border, #e2e8f0);
      overflow: hidden;
      margin-bottom: 16px;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(
        90deg,
        var(--color-primary, #0f766e),
        var(--color-success, #059669)
      );
      border-radius: var(--radius-pill, 999px);
      transition: width 220ms ease;
    }

    .note {
      font-size: 0.825rem;
      line-height: 1.45;
      color: var(--color-text-muted, #475569);
      background: var(--color-surface-subtle, #f8fafc);
      border: 1px solid var(--color-border, #e2e8f0);
      border-left: 3px solid var(--color-primary, #0f766e);
      border-radius: var(--radius-sm, 8px);
      padding: 10px 12px;
      margin: 0 0 18px 0;
    }

    .categories {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .category {
      border: 1px solid var(--color-border, #e2e8f0);
      border-radius: var(--radius-md, 12px);
      overflow: hidden;
    }

    .category-header {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 11px 14px;
      border: none;
      background: var(--color-surface-subtle, #f8fafc);
      color: var(--color-text, #0f172a);
      font-family: inherit;
      font-size: 0.9rem;
      font-weight: 700;
      cursor: pointer;
      text-align: left;
    }

    .category-header:hover {
      background: var(--color-surface-hover, #f1f5f9);
    }

    .category-header-left {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .chevron {
      width: 16px;
      height: 16px;
      color: var(--color-text-subtle, #64748b);
      transition: transform 160ms ease;
    }

    .chevron.collapsed {
      transform: rotate(-90deg);
    }

    .category-count {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--color-text-subtle, #64748b);
      background: var(--color-surface, #ffffff);
      border: 1px solid var(--color-border, #e2e8f0);
      padding: 2px 8px;
      border-radius: var(--radius-pill, 999px);
    }

    .category-count.complete {
      color: var(--color-success-text, #059669);
      border-color: var(--color-success-border, #a7f3d0);
      background: var(--color-success-soft, #ecfdf5);
    }

    .item-list {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .item-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 14px;
      border-top: 1px solid var(--color-border, #e2e8f0);
      transition: background-color 120ms ease;
    }

    .item-row:hover {
      background: var(--color-surface-subtle, #f8fafc);
    }

    .item-row.packed {
      background: var(--color-surface-packed, #fafbfc);
    }

    .item-label {
      display: flex;
      align-items: center;
      gap: 12px;
      flex: 1;
      min-width: 0;
      cursor: pointer;
      user-select: none;
    }

    .item-checkbox {
      width: 18px;
      height: 18px;
      accent-color: var(--color-primary, #0f766e);
      cursor: pointer;
      flex-shrink: 0;
      margin: 0;
    }

    .item-name {
      font-size: 0.925rem;
      color: var(--color-text, #0f172a);
      overflow-wrap: anywhere;
    }

    .item-row.packed .item-name {
      text-decoration: line-through;
      color: var(--color-text-subtle, #64748b);
    }

    .item-right {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .qty-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 30px;
      padding: 2px 8px;
      border-radius: var(--radius-pill, 999px);
      background: var(--color-primary-tint, #f0fdfa);
      border: 1px solid var(--color-primary-border, #99f6e4);
      color: var(--color-primary-text, #115e59);
      font-size: 0.8rem;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }

    .qty-badge.reminder {
      background: var(--color-surface-subtle, #f8fafc);
      border-color: var(--color-border, #e2e8f0);
      color: var(--color-text-subtle, #64748b);
      font-weight: 600;
    }

    .remove-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 26px;
      height: 26px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--color-text-subtle, #64748b);
      cursor: pointer;
    }

    .remove-btn:hover {
      background: var(--color-danger-soft, #fef2f2);
      color: var(--color-danger, #dc2626);
    }

    .custom-form {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 18px;
      padding-top: 16px;
      border-top: 1px solid var(--color-border, #e2e8f0);
    }

    .custom-name {
      flex: 1 1 180px;
      min-width: 0;
      padding: 9px 12px;
      border: 1px solid var(--color-border-strong, #cbd5e1);
      border-radius: var(--radius-sm, 8px);
      background: var(--color-input-bg, var(--color-surface, #ffffff));
      font-family: inherit;
      font-size: 0.875rem;
      color: var(--color-text, #0f172a);
    }

    .custom-name::placeholder {
      color: var(--color-text-subtle, #64748b);
    }

    .custom-qty {
      width: 68px;
      padding: 9px 8px;
      border: 1px solid var(--color-border-strong, #cbd5e1);
      border-radius: var(--radius-sm, 8px);
      background: var(--color-input-bg, var(--color-surface, #ffffff));
      font-family: inherit;
      font-size: 0.875rem;
      text-align: center;
      color: var(--color-text, #0f172a);
    }

    .custom-name:focus,
    .custom-qty:focus {
      outline: none;
      border-color: var(--color-primary, #0f766e);
      box-shadow: 0 0 0 3px var(--color-focus-ring, rgba(15, 118, 110, 0.14));
    }

    .add-btn {
      padding: 9px 14px;
      border: none;
      border-radius: var(--radius-sm, 8px);
      background: var(--color-primary, #0f766e);
      color: var(--color-primary-on, #ffffff);
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: background-color 140ms ease;
    }

    .add-btn:hover {
      background: var(--color-primary-hover, #115e59);
    }

    .all-packed-banner {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 14px;
      border-radius: var(--radius-md, 12px);
      background: var(--color-success-soft, #ecfdf5);
      border: 1px solid var(--color-success-border, #a7f3d0);
      color: var(--color-success-text, #065f46);
      font-size: 0.9rem;
      font-weight: 600;
      margin-bottom: 16px;
    }

    @media print {
      .card {
        border: none;
        box-shadow: none;
        padding: 0;
      }

      .list-actions,
      .custom-form,
      .remove-btn,
      .progress-track {
        display: none;
      }

      .category {
        break-inside: avoid;
      }
    }
  `}toggleItem(e){this.dispatchEvent(new CustomEvent("toggle-packed",{detail:{id:e},bubbles:!0,composed:!0}))}resetPacked(){this.dispatchEvent(new CustomEvent("reset-packed",{bubbles:!0,composed:!0}))}removeCustomItem(e){this.dispatchEvent(new CustomEvent("remove-custom-item",{detail:{id:e},bubbles:!0,composed:!0}))}handleAddCustom(e){e.preventDefault();const t=this.newItemName.trim();if(!t)return;const o=Math.max(1,Math.min(99,Math.round(this.newItemQty||1)));this.dispatchEvent(new CustomEvent("add-custom-item",{detail:{name:t,quantity:o},bubbles:!0,composed:!0})),this.newItemName="",this.newItemQty=1}toggleCategoryCollapse(e){const t=new Set(this.collapsedCategories);t.has(e)?t.delete(e):t.add(e),this.collapsedCategories=t}printList(){window.print()}getAllCategories(){const e=[...this.categories];return this.customItems.length>0&&e.push({name:"Custom items",items:this.customItems.map(e=>({id:e.id,name:e.name,category:"Custom items",quantity:e.quantity,rawQuantity:e.quantity,isReminder:!1}))}),e}render(){if(this.days<=0)return F`
        <section class="card empty-state" aria-label="Packing list">
          <svg
            class="empty-icon"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M23 19v-3.5A4.5 4.5 0 0 1 27.5 11h9A4.5 4.5 0 0 1 41 15.5V19"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
            />
            <rect
              x="12"
              y="19"
              width="40"
              height="33"
              rx="6"
              stroke="currentColor"
              stroke-width="3"
            />
            <path
              d="M23 19v33M41 19v33"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-dasharray="4 4"
            />
          </svg>
          <h2>Ready to pack?</h2>
          <p>
            Choose your travel dates, weather, and trip activities to generate a
            tailored packing list.
          </p>
        </section>
      `;const e=this.getAllCategories(),t=e.flatMap(e=>e.items),o=t.length,r=t.filter(e=>this.packedIds.has(e.id)).length,i=o>0?Math.round(r/o*100):0;return F`
      <section class="card" aria-label="Packing list">
        <div class="list-header">
          <div class="list-title-group">
            <h2 class="list-title">Your Packing List</h2>
            <span class="packed-summary">
              ${r} / ${o} packed
            </span>
          </div>

          <div class="list-actions">
            <button
              type="button"
              class="action-btn"
              aria-pressed=${this.hidePacked?"true":"false"}
              @click=${()=>{this.hidePacked=!this.hidePacked}}
            >
              ${this.hidePacked?"Show packed":"Hide packed"}
            </button>
            ${r>0?F`
                  <button
                    type="button"
                    class="action-btn"
                    @click=${this.resetPacked}
                  >
                    Uncheck all
                  </button>
                `:null}
            <button
              type="button"
              class="action-btn"
              @click=${this.printList}
            >
              Print
            </button>
          </div>
        </div>

        <div
          class="progress-track"
          role="progressbar"
          aria-label="Packing progress"
          aria-valuenow=${i}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div class="progress-fill" style="width: ${i}%"></div>
        </div>

        ${o>0&&r===o?F`
              <div class="all-packed-banner" role="status">
                <span>All ${o} items packed — have a great trip!</span>
              </div>
            `:null}

        <p class="note">
          Note: some items are listed as 1, but it's intended to just be a
          reminder to bring enough (e.g. contact lenses might be monthly or
          daily, and we don't know that).
        </p>

        <div class="categories">
          ${e.map(e=>{const t=e.items.filter(e=>this.packedIds.has(e.id)).length,o=this.hidePacked?e.items.filter(e=>!this.packedIds.has(e.id)):e.items;if(this.hidePacked&&0===o.length)return null;const r=this.collapsedCategories.has(e.name),i=t===e.items.length,a="Custom items"===e.name;return F`
              <div class="category">
                <button
                  type="button"
                  class="category-header"
                  aria-expanded=${r?"false":"true"}
                  @click=${()=>this.toggleCategoryCollapse(e.name)}
                >
                  <span class="category-header-left">
                    <svg
                      class="chevron ${r?"collapsed":""}"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 6l4 4 4-4"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                    <span>${e.name}</span>
                  </span>
                  <span class="category-count ${i?"complete":""}">
                    ${t}/${e.items.length}
                  </span>
                </button>

                ${r?null:F`
                      <ul class="item-list">
                        ${o.map(e=>{const t=this.packedIds.has(e.id);return F`
                            <li class="item-row ${t?"packed":""}">
                              <label class="item-label">
                                <input
                                  type="checkbox"
                                  class="item-checkbox"
                                  .checked=${t}
                                  @change=${()=>this.toggleItem(e.id)}
                                />
                                <span class="item-name">${e.name}</span>
                              </label>
                              <div class="item-right">
                                <span
                                  class="qty-badge ${e.isReminder?"reminder":""}"
                                  title=${e.isReminder?"Reminder to bring enough":`Suggested quantity: ${e.quantity}`}
                                >
                                  ${e.quantity}
                                </span>
                                ${a?F`
                                      <button
                                        type="button"
                                        class="remove-btn"
                                        aria-label="Remove ${e.name}"
                                        @click=${()=>this.removeCustomItem(e.id)}
                                      >
                                        ×
                                      </button>
                                    `:null}
                              </div>
                            </li>
                          `})}
                      </ul>
                    `}
              </div>
            `})}
        </div>

        <form class="custom-form" @submit=${this.handleAddCustom}>
          <input
            type="text"
            class="custom-name"
            placeholder="Add a custom item (e.g. Camera, Travel pillow)..."
            aria-label="Custom item name"
            .value=${this.newItemName}
            @input=${e=>{this.newItemName=e.target.value}}
          />
          <input
            type="number"
            class="custom-qty"
            min="1"
            max="99"
            aria-label="Custom item quantity"
            .value=${String(this.newItemQty)}
            @input=${e=>{this.newItemQty=Number(e.target.value)}}
          />
          <button type="submit" class="add-btn">Add item</button>
        </form>
      </section>
    `}};e([he({attribute:!1})],Re.prototype,"categories",void 0),e([he({type:Number})],Re.prototype,"days",void 0),e([he({attribute:!1})],Re.prototype,"packedIds",void 0),e([he({attribute:!1})],Re.prototype,"customItems",void 0),e([ue()],Re.prototype,"hidePacked",void 0),e([ue()],Re.prototype,"collapsedCategories",void 0),e([ue()],Re.prototype,"newItemName",void 0),e([ue()],Re.prototype,"newItemQty",void 0),Re=e([le("packing-list")],Re);let ze=class extends ne{constructor(){super(...arguments),this.message="",this.open=!1}static{this.styles=s`
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    :host {
      position: fixed;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      z-index: 1000;
      pointer-events: none;
    }

    .toast {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px 16px;
      border-radius: var(--radius-md, 12px);
      border: 1px solid var(--color-toast-border, transparent);
      background: var(--color-toast-bg, #0f172a);
      color: var(--color-toast-text, #ffffff);
      font-size: 0.875rem;
      font-weight: 500;
      box-shadow: var(--shadow-lg, 0 12px 32px rgba(15, 23, 42, 0.14));
      opacity: 0;
      transform: translateY(12px);
      transition: opacity 180ms ease, transform 180ms ease;
      pointer-events: none;
    }

    .toast.open {
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
    }

    .dismiss {
      border: none;
      background: transparent;
      color: var(--color-toast-action, #5eead4);
      font-family: inherit;
      font-size: 0.825rem;
      font-weight: 700;
      cursor: pointer;
      padding: 2px 4px;
    }

    .dismiss:hover {
      text-decoration: underline;
    }
  `}dismiss(){this.dispatchEvent(new CustomEvent("dismiss",{bubbles:!0,composed:!0}))}render(){return F`
      <div
        class="toast ${this.open?"open":""}"
        role="status"
        aria-live="polite"
      >
        <span>${this.message}</span>
        ${this.open?F`
              <button
                type="button"
                class="dismiss"
                @click=${this.dismiss}
              >
                Dismiss
              </button>
            `:null}
      </div>
    `}};e([he({type:String})],ze.prototype,"message",void 0),e([he({type:Boolean})],ze.prototype,"open",void 0),ze=e([le("toast-banner")],ze);const Oe="valigiami:packed",He="valigiami:custom-items";let Ue=class extends ne{constructor(){super(...arguments),this.config={..._e},this.packedIds=new Set,this.customItems=[],this.toastMessage="",this.toastOpen=!1,this.onHashChange=()=>{this.config=Pe(window.location.hash)}}static{this.styles=s`
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    header {
      position: sticky;
      top: 0;
      z-index: 20;
      background: var(--color-surface, #ffffff);
      border-bottom: 1px solid var(--color-border, #e2e8f0);
    }

    .toolbar {
      max-width: 1120px;
      margin: 0 auto;
      padding: 12px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--color-text, #0f172a);
    }

    .brand-icon {
      width: 32px;
      height: 32px;
      flex-shrink: 0;
    }

    .brand-text {
      display: flex;
      flex-direction: column;
    }

    .brand-name {
      font-size: 1.15rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      line-height: 1.1;
    }

    .brand-tagline {
      font-size: 0.72rem;
      color: var(--color-text-subtle, #64748b);
    }

    .toolbar-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .share-btn {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 14px;
      border: none;
      border-radius: var(--radius-pill, 999px);
      background: var(--color-primary, #0f766e);
      color: var(--color-primary-on, #ffffff);
      font-family: inherit;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 140ms ease, transform 100ms ease;
    }

    .share-btn:hover {
      background: var(--color-primary-hover, #115e59);
    }

    .share-btn:active {
      transform: scale(0.97);
    }

    .share-btn svg {
      width: 16px;
      height: 16px;
    }

    main {
      flex: 1;
      width: 100%;
      max-width: 1120px;
      margin: 0 auto;
      padding: 24px 20px 48px;
      display: grid;
      grid-template-columns: minmax(320px, 410px) minmax(0, 1fr);
      gap: 24px;
      align-items: start;
    }

    .config-col {
      position: sticky;
      top: 76px;
      min-width: 0;
    }

    .list-col {
      min-width: 0;
    }

    @media (max-width: 860px) {
      main {
        grid-template-columns: minmax(0, 1fr);
        padding: 16px 14px 40px;
        gap: 18px;
      }

      .config-col {
        position: static;
      }
    }

    @media print {
      header,
      .config-col {
        display: none;
      }

      main {
        display: block;
        max-width: none;
        padding: 0;
      }
    }
  `}connectedCallback(){super.connectedCallback(),this.config=Pe(window.location.hash),this.loadLocalState(),window.addEventListener("hashchange",this.onHashChange)}disconnectedCallback(){window.removeEventListener("hashchange",this.onHashChange),void 0!==this.toastTimer&&window.clearTimeout(this.toastTimer),super.disconnectedCallback()}loadLocalState(){try{const e=localStorage.getItem(Oe);if(e){const t=JSON.parse(e);Array.isArray(t)&&(this.packedIds=new Set(t.filter(e=>"string"==typeof e)))}const t=localStorage.getItem(He);if(t){const e=JSON.parse(t);Array.isArray(e)&&(this.customItems=e.filter(e=>"object"==typeof e&&null!==e&&"string"==typeof e.id&&"string"==typeof e.name&&"number"==typeof e.quantity))}}catch{}}persistPacked(){try{localStorage.setItem(Oe,JSON.stringify(Array.from(this.packedIds)))}catch{}}persistCustomItems(){try{localStorage.setItem(He,JSON.stringify(this.customItems))}catch{}}syncHash(e){const t=function(e){const t=[e.temperature,e.rain,e.clothesStyle,{start:e.startDate,end:e.endDate},e.modifiers];return btoa(JSON.stringify(t))}(e),o=`#${t}`;window.location.hash!==o&&window.history.replaceState(null,"",o)}handleConfigChange(e){this.config=e.detail.config,this.syncHash(this.config)}handleTogglePacked(e){const t=new Set(this.packedIds);t.has(e.detail.id)?t.delete(e.detail.id):t.add(e.detail.id),this.packedIds=t,this.persistPacked()}handleResetPacked(){this.packedIds=new Set,this.persistPacked()}handleAddCustomItem(e){const{name:t,quantity:o}=e.detail,r=`custom::${Date.now()}-${Math.random().toString(36).slice(2,7)}`;this.customItems=[...this.customItems,{id:r,name:t,quantity:o}],this.persistCustomItems()}handleRemoveCustomItem(e){const t=e.detail.id;if(this.customItems=this.customItems.filter(e=>e.id!==t),this.packedIds.has(t)){const e=new Set(this.packedIds);e.delete(t),this.packedIds=e,this.persistPacked()}this.persistCustomItems()}async handleShare(){this.syncHash(this.config);const e=window.location.href;let t=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(e),t=!0)}catch{t=!1}if(!t){const o=document.createElement("textarea");o.value=e,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select();try{t=document.execCommand("copy")}finally{document.body.removeChild(o)}}this.showToast(t?"Copied to clipboard!":"Share link ready in address bar")}showToast(e){this.toastMessage=e,this.toastOpen=!0,void 0!==this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastOpen=!1},2500)}render(){const e=function(e,t){if(!Ee.test(e)||!Ee.test(t))return-1;const[o,r,i]=e.split("-").map(Number),[a,s,n]=t.split("-").map(Number),c=Date.UTC(o,r-1,i),l=Date.UTC(a,s-1,n);return Number.isNaN(c)||Number.isNaN(l)?-1:Math.round((l-c)/864e5)}(this.config.startDate,this.config.endDate),t=e>0,o=t?ye(this.config.temperature,this.config.rain,this.config.clothesStyle,e,new Set(this.config.modifiers)):[];return F`
      <header>
        <div class="toolbar">
          <div class="brand">
            <svg
              class="brand-icon"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <rect width="64" height="64" rx="16" fill="#0f766e" />
              <path
                d="M24 19v-3a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3"
                stroke="#f0fdfa"
                stroke-width="3.5"
                stroke-linecap="round"
              />
              <rect
                x="14"
                y="19"
                width="36"
                height="31"
                rx="6"
                fill="#f0fdfa"
              />
              <path d="M24 19v31M40 19v31" stroke="#0f766e" stroke-width="3" />
              <circle cx="21" cy="53" r="2.5" fill="#99f6e4" />
              <circle cx="43" cy="53" r="2.5" fill="#99f6e4" />
            </svg>
            <div class="brand-text">
              <span class="brand-name">ValigiaMi</span>
              <span class="brand-tagline">Smart travel packing list</span>
            </div>
          </div>

          <div class="toolbar-actions">
            ${t?F`
                  <button
                    type="button"
                    class="share-btn"
                    title="Copy shareable link to this packing list"
                    @click=${this.handleShare}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
                    </svg>
                    <span>Share luggage</span>
                  </button>
                `:null}
          </div>
        </div>
      </header>

      <main>
        <div class="config-col">
          <trip-config-form
            .config=${this.config}
            .days=${e}
            @config-change=${this.handleConfigChange}
          ></trip-config-form>
        </div>

        <div class="list-col">
          <packing-list
            .categories=${o}
            .days=${e}
            .packedIds=${this.packedIds}
            .customItems=${this.customItems}
            @toggle-packed=${this.handleTogglePacked}
            @reset-packed=${this.handleResetPacked}
            @add-custom-item=${this.handleAddCustomItem}
            @remove-custom-item=${this.handleRemoveCustomItem}
          ></packing-list>
        </div>
      </main>

      <toast-banner
        .message=${this.toastMessage}
        .open=${this.toastOpen}
        @dismiss=${()=>{this.toastOpen=!1}}
      ></toast-banner>
    `}};e([ue()],Ue.prototype,"config",void 0),e([ue()],Ue.prototype,"packedIds",void 0),e([ue()],Ue.prototype,"customItems",void 0),e([ue()],Ue.prototype,"toastMessage",void 0),e([ue()],Ue.prototype,"toastOpen",void 0),Ue=e([le("valigiami-app")],Ue);
//# sourceMappingURL=main.js.map
