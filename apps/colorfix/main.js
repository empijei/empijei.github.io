/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$2=globalThis,e$4=t$2.ShadowRoot&&(void 0===t$2.ShadyCSS||t$2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$4=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$4&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$4.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$4.set(s,t));}return t}toString(){return this.cssText}};const r$4=t=>new n$3("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$3(o,t,s$2)},S$1=(s,o)=>{if(e$4)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$2.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$4?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$4(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$3,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$3,getOwnPropertySymbols:o$3,getPrototypeOf:n$2}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$3(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$3(t),...o$3(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,i$1=t=>t,s$1=t$1.trustedTypes,e$2=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$2=`lit$${Math.random().toFixed(9).slice(2)}$`,n$1="?"+o$2,r$2=`<${n$1}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),w=x(2),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e$2?e$2.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r$2:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$2+x):s+o$2+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$2),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$2)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$2),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n$1)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$2,t+1));)d.push({type:7,index:l}),t+=o$2.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$1(t).nextSibling;i$1(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t$1.litHtmlPolyfillSupport;B?.(S,k),(t$1.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}}i._$litElement$=true,i["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i});const o$1=s.litElementPolyfillSupport;o$1?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=t=>(e,o)=>{ void 0!==o?o.addInitializer(()=>{customElements.define(t,e);}):customElements.define(t,e);};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const o={attribute:true,type:String,converter:u$1,reflect:false,hasChanged:f$1},r$1=(t=o,e,r)=>{const{kind:n,metadata:i}=r;let s=globalThis.litPropertyMetadata.get(i);if(void 0===s&&globalThis.litPropertyMetadata.set(i,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=true),s.set(r.name,t),"accessor"===n){const{name:o}=r;return {set(r){const n=e.get.call(this);e.set.call(this,r),this.requestUpdate(o,n,t,true,r);},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===n){const{name:o}=r;return function(r){const n=this[o];e.call(this,r),this.requestUpdate(o,n,t,true,r);}}throw Error("Unsupported decorator location: "+n)};function n(t){return (e,o)=>"object"==typeof o?r$1(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function r(r){return n({...r,state:true,attribute:false})}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e$1=(e,t,c)=>(c.configurable=true,c.enumerable=true,Reflect.decorate&&"object"!=typeof t&&Object.defineProperty(e,t,c),c);

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function e(e,r){return (n,s,i)=>{const o=t=>t.renderRoot?.querySelector(e)??null;return e$1(n,s,{get(){return o(this)}})}}

/** Parses any valid CSS color string into normalized sRGB [0..1] via a 1x1 canvas */
function cssColorToRgb(color) {
    // 1x1 pixel canvas is the minimum needed to let the browser parse any CSS color syntax
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext("2d");
    // Safe mid-tone gray fallback if canvas 2D context is unavailable (e.g. headless/SSR)
    if (!ctx)
        return { r: 0.5, g: 0.5, b: 0.5 };
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const [r255, g255, b255] = ctx.getImageData(0, 0, 1, 1).data;
    // Normalize 8-bit RGB channels [0..255] to [0..1]
    return { r: r255 / 255, g: g255 / 255, b: b255 / 255 };
}
/** Converts normalized sRGB [0..1] to HSL (h in [0..360), s & l in [0..100]) */
function rgbToHsl({ r, g, b }) {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    // Standard RGB-to-HSL conversion: lightness is the midpoint of min and max channels
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
        const d = max - min;
        // Saturation scales differently above and below 50% lightness (0.5)
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        // Determine which 60-degree sector of the color wheel the hue falls into
        // (offsets 0/6 for red, 2 for green, 4 for blue)
        switch (max) {
            case r:
                h = (g - b) / d + (g < b ? 6 : 0);
                break;
            case g:
                h = (b - r) / d + 2;
                break;
            case b:
                h = (r - g) / d + 4;
                break;
        }
        // Convert sector [0..6) into degrees [0..360)
        h *= 60;
    }
    // Convert saturation and lightness from [0..1] to CSS percentage [0..100]
    return { h, s: s * 100, l: l * 100 };
}
/** Formats an HSL object as a CSS hsl() color string */
function formatHsl({ h, s, l }) {
    return `hsl(${h.toFixed(1)}, ${s.toFixed(1)}%, ${l.toFixed(1)}%)`;
}
/** Converts any valid CSS color string to HSL via a 1x1 canvas */
function cssColorToHsl(color) {
    return rgbToHsl(cssColorToRgb(color));
}
/** Adds subtle Ishihara-style shade variation to a base HSL color */
function jitterColor(base, rng) {
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
    // ±6° hue jitter (range 12): enough organic variation without shifting into a different color family.
    // Adding 360 before `% 360` prevents negative angles when wrapping past 0°.
    const h = (base.h + (rng() - 0.5) * 12 + 360) % 360;
    // If saturation < 3%, treat the input as neutral gray/black/white so we don't inject random tint.
    // Otherwise jitter saturation by ±8% (range 16) within [0, 100].
    const s = base.s < 3 ? 0 : clamp(base.s + (rng() - 0.5) * 16, 0, 100);
    // ±10% lightness jitter (range 20): real Ishihara plates intentionally vary dot brightness
    // so viewers can't read the number by luminance contrast alone.
    // Clamped to [12%, 88%] so dots never clip to harsh pure black or disappear into a white background.
    const l = clamp(base.l + (rng() - 0.5) * 20, 12, 88);
    // 1 decimal place keeps the generated SVG string compact with no perceptible color banding
    return formatHsl({ h, s, l });
}

/**
 * Color space conversions and linear-algebra helpers.
 * All color math is performed in linear light (IEC 61966-2-1 sRGB).
 */
const IDENTITY_MAT3 = [
    1, 0, 0,
    0, 1, 0,
    0, 0, 1,
];
function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
}
function lerp(a, b, t) {
    return a + (b - a) * t;
}
function mulMat3Vec3(m, v) {
    return [
        m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
        m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
        m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
    ];
}
function mulMat3(a, b) {
    const out = new Array(9);
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            out[r * 3 + c] =
                a[r * 3 + 0] * b[0 * 3 + c] +
                    a[r * 3 + 1] * b[1 * 3 + c] +
                    a[r * 3 + 2] * b[2 * 3 + c];
        }
    }
    return out;
}
function invertMat3(m) {
    const [a, b, c, d, e, f, g, h, i] = m;
    const A = e * i - f * h;
    const B = -(d * i - f * g);
    const C = d * h - e * g;
    const D = -(b * i - c * h);
    const E = a * i - c * g;
    const F = -(a * h - b * g);
    const G = b * f - c * e;
    const H = -(a * f - c * d);
    const I = a * e - b * d;
    const det = a * A + b * B + c * C;
    if (Math.abs(det) < 1e-12) {
        throw new Error("Singular 3x3 matrix");
    }
    const invDet = 1 / det;
    return [
        A * invDet, D * invDet, G * invDet,
        B * invDet, E * invDet, H * invDet,
        C * invDet, F * invDet, I * invDet,
    ];
}
/** Normalizes each row of a 3x3 matrix to sum to 1.0 so neutral grays map identically */
function normalizeMat3Rows(m) {
    const out = new Array(9);
    for (let r = 0; r < 3; r++) {
        const sum = m[r * 3] + m[r * 3 + 1] + m[r * 3 + 2];
        const scale = Math.abs(sum) > 1e-12 ? 1 / sum : 1;
        out[r * 3] = m[r * 3] * scale;
        out[r * 3 + 1] = m[r * 3 + 1] * scale;
        out[r * 3 + 2] = m[r * 3 + 2] * scale;
    }
    return out;
}
/** IEC 61966-2-1 linear light -> sRGB */
function linearToSrgbChannel(c) {
    const v = clamp(c, 0, 1);
    return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
}
function linearToSrgb(rgb) {
    return [
        linearToSrgbChannel(rgb[0]),
        linearToSrgbChannel(rgb[1]),
        linearToSrgbChannel(rgb[2]),
    ];
}
function linearRgbToCss(rgb) {
    const [r, g, b] = linearToSrgb(rgb);
    const r8 = Math.round(clamp(r, 0, 1) * 255);
    const g8 = Math.round(clamp(g, 0, 1) * 255);
    const b8 = Math.round(clamp(b, 0, 1) * 255);
    return `rgb(${r8}, ${g8}, ${b8})`;
}
/** Linear sRGB -> CIE XYZ (D65) */
const LINEAR_RGB_TO_XYZ = [
    0.4124564, 0.3575761, 0.1804375,
    0.2126729, 0.7151522, 0.0721750,
    0.0193339, 0.1191920, 0.9503041,
];
/** CIE XYZ (D65) -> Linear sRGB */
invertMat3(LINEAR_RGB_TO_XYZ);
/**
 * Hunt-Pointer-Estevez XYZ -> LMS cone fundamentals, normalized so D65 white
 * (linear RGB [1, 1, 1]) maps strictly to LMS [1, 1, 1].
 */
const HPE_XYZ_TO_LMS = [
    0.38971, 0.68898, -0.07868,
    -0.22981, 1.18340, 0.04641,
    0.00000, 0.00000, 1.00000,
];
const LINEAR_RGB_TO_LMS = normalizeMat3Rows(mulMat3(HPE_XYZ_TO_LMS, LINEAR_RGB_TO_XYZ));
const LMS_TO_LINEAR_RGB = invertMat3(LINEAR_RGB_TO_LMS);
function lmsToLinearRgb(lms) {
    return mulMat3Vec3(LMS_TO_LINEAR_RGB, lms);
}
/** Rec. 709 / sRGB relative luminance Y in linear light */
function linearLuminance(rgb) {
    return 0.2126729 * rgb[0] + 0.7151522 * rgb[1] + 0.0721750 * rgb[2];
}
/** Returns true if linear RGB lies strictly within [margin, 1 - margin]^3 */
function isInLinearGamut(rgb, margin = 0) {
    return (rgb[0] >= margin && rgb[0] <= 1 - margin &&
        rgb[1] >= margin && rgb[1] <= 1 - margin &&
        rgb[2] >= margin && rgb[2] <= 1 - margin);
}
/**
 * Compresses out-of-gamut linear RGB smoothly toward its neutral luminance
 * rather than clipping individual channels (which preserves hue).
 */
function compressToLinearGamut(rgb) {
    if (isInLinearGamut(rgb))
        return [rgb[0], rgb[1], rgb[2]];
    const y = clamp(linearLuminance(rgb), 0, 1);
    let t = 1;
    for (let i = 0; i < 3; i++) {
        const diff = rgb[i] - y;
        if (diff < 0 && rgb[i] < 0) {
            t = Math.min(t, -y / diff);
        }
        else if (diff > 0 && rgb[i] > 1) {
            t = Math.min(t, (1 - y) / diff);
        }
    }
    t = clamp(t, 0, 1);
    return [
        clamp(y + (rgb[0] - y) * t, 0, 1),
        clamp(y + (rgb[1] - y) * t, 0, 1),
        clamp(y + (rgb[2] - y) * t, 0, 1),
    ];
}

/**
 * Cone-isolating Ishihara plate color generator with luminance camouflage.
 *
 * Instead of jittering hue in HSL (which leaks chromatic cues off the confusion line
 * and leaves luminance cues exposed to protan viewers), foreground and background dots
 * share a wide random luminance distribution while their chromaticity differs strictly
 * along a single cone-isolating axis (L, M, or S) in linear RGB / LMS space.
 */
/**
 * Neutral mid-gray linear luminance anchor and luminance-noise half-span.
 * In linear light, 0.22 ≈ sRGB 50% gray. Jittering linearly across [0.11, 0.36]
 * produces strong perceptual brightness variation (~sRGB 36%..63%) that masks
 * any residual display luminance error and the protan luminosity shift.
 */
const BASE_LINEAR_Y = 0.22;
const LUM_JITTER_MIN = 0.11;
const LUM_JITTER_MAX = 0.36;
/**
 * Precomputed maximum cone-contrast amplitude (ΔL/L, ΔM/M, or ΔS/S) that stays
 * inside the sRGB gamut across the luminance-jitter band, leaving headroom for
 * clean chromaticity preservation.
 */
function computeMaxConeDelta(axis, polarity) {
    const idx = axis === "protan" ? 0 : axis === "deutan" ? 1 : 2;
    let lo = 0;
    let hi = 2.0;
    for (let iter = 0; iter < 24; iter++) {
        const mid = (lo + hi) * 0.5;
        // Check both extremes of luminance jitter so dots rarely hit the gamut boundary.
        const testLum = [LUM_JITTER_MIN, BASE_LINEAR_Y, LUM_JITTER_MAX];
        let ok = true;
        for (const y of testLum) {
            // Shift foreground by +0.5*mid and background by -0.5*mid symmetrically
            // around neutral D65 so mean plate chromaticity remains neutral gray!
            for (const sign of [0.5 * polarity, -0.5 * polarity]) {
                const lms = [y, y, y];
                lms[idx] = y * (1 + sign * mid);
                const rgb = lmsToLinearRgb(lms);
                if (!isInLinearGamut(rgb, 0.005)) {
                    ok = false;
                    break;
                }
            }
            if (!ok)
                break;
        }
        if (ok)
            lo = mid;
        else
            hi = mid;
    }
    return lo;
}
const MAX_CONE_DELTA = {
    protan: {
        pos: computeMaxConeDelta("protan", 1),
        neg: computeMaxConeDelta("protan", -1),
    },
    deutan: {
        pos: computeMaxConeDelta("deutan", 1),
        neg: computeMaxConeDelta("deutan", -1),
    },
    tritan: {
        pos: computeMaxConeDelta("tritan", 1),
        neg: computeMaxConeDelta("tritan", -1),
    },
};
/** Returns the maximum fractional cone contrast (ΔC / C) achievable on sRGB for this axis */
function getMaxConeContrast(axis, polarity = 1) {
    return polarity === 1 ? MAX_CONE_DELTA[axis].pos : MAX_CONE_DELTA[axis].neg;
}
/**
 * Creates a dot-color sampler `(isNumber, rng) => cssColor` for an Ishihara plate.
 *
 * Notice how symmetric excitation works:
 * - Background dots have cone modulation `-0.5 * delta`
 * - Foreground dots have cone modulation `+0.5 * delta`
 * Keeping the modulation symmetric around D65 neutral gray doubles the usable
 * sRGB gamut compared to anchoring background at exact gray, while keeping the
 * overall plate white-balanced.
 */
function createPlateDotSampler(config) {
    const contrast = clamp(config.contrast, 0, 1);
    if (config.axis === "control") {
        // Control plate: unmistakable luminance contrast (warm bright vs cool dark)
        return (isNumber, rng) => {
            const jitter = (rng() - 0.5) * 0.06;
            const baseRgb = isNumber
                ? [0.68 + jitter, 0.34 + jitter * 0.5, 0.14 + jitter * 0.3]
                : [0.06 + jitter * 0.25, 0.11 + jitter * 0.25, 0.15 + jitter * 0.25];
            return linearRgbToCss(compressToLinearGamut(baseRgb));
        };
    }
    const axis = config.axis;
    const polarity = config.polarity ?? 1;
    const idx = axis === "protan" ? 0 : axis === "deutan" ? 1 : 2;
    const maxDelta = getMaxConeContrast(axis, polarity);
    // Use a mildly nonlinear perceptual curve (gamma ~1.6) so low contrast values
    // give fine resolution near threshold while contrast = 1.0 reaches full gamut.
    const delta = maxDelta * Math.pow(contrast, 1.5);
    return (isNumber, rng) => {
        // Independent random luminance per dot across [LUM_JITTER_MIN, LUM_JITTER_MAX]
        // masks brightness cues (including protan red-darkening).
        const y = LUM_JITTER_MIN + rng() * (LUM_JITTER_MAX - LUM_JITTER_MIN);
        const sign = (isNumber ? 0.5 : -0.5) * polarity;
        const lms = [y, y, y];
        lms[idx] = y * (1 + sign * delta);
        const rgb = compressToLinearGamut(lmsToLinearRgb(lms));
        return linearRgbToCss(rgb);
    };
}

var __decorate$5 = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
/** Simple deterministic PRNG (Mulberry32) */
function createRng(seed) {
    let a = seed >>> 0;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
/** Rasterizes the number onto an offscreen canvas and returns a pixel hit-test function */
function createNumberMask(text, size) {
    const dim = Math.max(1, Math.round(size));
    const canvas = document.createElement("canvas");
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx)
        return () => false;
    let fontSize = dim * (text.length === 1 ? 0.64 : 0.5);
    const setFont = (px) => {
        ctx.font = `900 ${px}px "Arial Black", "Helvetica Neue", Arial, sans-serif`;
    };
    setFont(fontSize);
    const maxWidth = dim * 0.66;
    const measured = ctx.measureText(text);
    if (measured.width > maxWidth) {
        fontSize *= maxWidth / measured.width;
        setFont(fontSize);
    }
    const metrics = ctx.measureText(text);
    const ascent = metrics.actualBoundingBoxAscent ?? fontSize * 0.36;
    const descent = metrics.actualBoundingBoxDescent ?? fontSize * 0.36;
    const yOffset = (ascent - descent) / 2;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#000";
    ctx.fillText(text, dim / 2, dim / 2 + yOffset);
    const { data, width, height } = ctx.getImageData(0, 0, dim, dim);
    return (x, y) => {
        const px = Math.round(x);
        const py = Math.round(y);
        if (px < 0 || py < 0 || px >= width || py >= height)
            return false;
        return data[(py * width + px) * 4 + 3] > 128;
    };
}
/** Generates packed circles for an Ishihara plate */
function generateIshiharaCircles({ value, axis, contrast = 1, polarity = 1, foregroundColor = "#e05a47", backgroundColor = "#6fa86f", size = 400, seed, }) {
    const plateDim = Math.max(1, Math.round(size));
    const text = String(value);
    const resolvedSeed = seed ??
        Array.from(text).reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 1337);
    const rng = createRng(resolvedSeed);
    const sampleColor = axis
        ? createPlateDotSampler({ axis, contrast, polarity })
        : (() => {
            const fgHsl = cssColorToHsl(foregroundColor);
            const bgHsl = cssColorToHsl(backgroundColor);
            return (isNumber, r) => jitterColor(isNumber ? fgHsl : bgHsl, r);
        })();
    const isInsideNumber = createNumberMask(text, plateDim);
    const center = plateDim / 2;
    const plateRadius = plateDim * 0.485;
    const padding = Math.max(1.2, plateDim * 0.004);
    const maxRadius = plateDim * 0.036;
    const minRadius = plateDim * 0.008;
    const cellSize = maxRadius * 2 + padding;
    const gridCols = Math.ceil(plateDim / cellSize);
    const grid = Array.from({ length: gridCols * gridCols }, () => []);
    const circles = [];
    const getCellIndex = (x, y) => {
        const col = Math.min(gridCols - 1, Math.max(0, Math.floor(x / cellSize)));
        const row = Math.min(gridCols - 1, Math.max(0, Math.floor(y / cellSize)));
        return row * gridCols + col;
    };
    const overlapsExisting = (x, y, r) => {
        const col = Math.floor(x / cellSize);
        const row = Math.floor(y / cellSize);
        for (let dy = -1; dy <= 1; dy++) {
            const ny = row + dy;
            if (ny < 0 || ny >= gridCols)
                continue;
            for (let dx = -1; dx <= 1; dx++) {
                const nx = col + dx;
                if (nx < 0 || nx >= gridCols)
                    continue;
                for (const other of grid[ny * gridCols + nx]) {
                    const distSq = (x - other.x) ** 2 + (y - other.y) ** 2;
                    const minDist = r + other.r + padding;
                    if (distSq < minDist * minDist)
                        return true;
                }
            }
        }
        return false;
    };
    const straddlesBoundary = (x, y, r, centerHit) => {
        const sampleR = r * 0.85;
        for (let i = 0; i < 6; i++) {
            const angle = (i * Math.PI) / 3;
            const sx = x + Math.cos(angle) * sampleR;
            const sy = y + Math.sin(angle) * sampleR;
            if (isInsideNumber(sx, sy) !== centerHit)
                return true;
        }
        return false;
    };
    const passes = [
        { minR: plateDim * 0.022, maxR: maxRadius, attempts: 2400 },
        { minR: plateDim * 0.013, maxR: plateDim * 0.022, attempts: 4800 },
        { minR: minRadius, maxR: plateDim * 0.013, attempts: 9000 },
    ];
    for (const pass of passes) {
        for (let i = 0; i < pass.attempts; i++) {
            const r = pass.minR + rng() * (pass.maxR - pass.minR);
            const angle = rng() * Math.PI * 2;
            const dist = Math.sqrt(rng()) * (plateRadius - r);
            const x = center + Math.cos(angle) * dist;
            const y = center + Math.sin(angle) * dist;
            if (overlapsExisting(x, y, r))
                continue;
            const isNumber = isInsideNumber(x, y);
            if (r > minRadius * 1.4 && straddlesBoundary(x, y, r, isNumber)) {
                continue;
            }
            const circle = {
                x,
                y,
                r,
                isNumber,
                fill: sampleColor(isNumber, rng),
            };
            circles.push(circle);
            grid[getCellIndex(x, y)].push(circle);
        }
    }
    return circles;
}
/**
 * Renders an Ishihara plate onto an offscreen canvas so it can be uploaded
 * directly as a WebGL2 texture in the live shader preview.
 */
function renderIshiharaToCanvas(options, canvasWidth = 640, canvasHeight = 440, bgColor = "#1f1f1f") {
    const plateSize = Math.round(Math.min(canvasWidth, canvasHeight) * 0.92);
    const circles = generateIshiharaCircles({ ...options, size: plateSize });
    const canvas = document.createElement("canvas");
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx)
        return canvas;
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    const offsetX = (canvasWidth - plateSize) / 2;
    const offsetY = (canvasHeight - plateSize) / 2;
    for (const c of circles) {
        ctx.beginPath();
        ctx.arc(offsetX + c.x, offsetY + c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = c.fill;
        ctx.fill();
    }
    return canvas;
}
let IshiharaPlate = class IshiharaPlate extends i {
    constructor() {
        super(...arguments);
        /** The number to render inside the plate */
        this.number = 42;
        /** Contrast level in [0, 1] when `axis` is specified */
        this.contrast = 1;
        /** Sign (+1 or -1) along the cone axis */
        this.polarity = 1;
        /** Fallback color for the number dots when `axis` is omitted */
        this.foregroundColor = "#e05a47";
        /** Fallback color for the background dots when `axis` is omitted */
        this.backgroundColor = "#6fa86f";
        /** ViewBox and default rendered size in pixels */
        this.size = 400;
        this.circles = [];
    }
    static { this.styles = i$3 `
    :host {
      display: inline-block;
      line-height: 0;
    }

    svg {
      display: block;
      max-width: 100%;
      height: auto;
    }
  `; }
    willUpdate(changedProps) {
        if (changedProps.has("number") ||
            changedProps.has("axis") ||
            changedProps.has("contrast") ||
            changedProps.has("polarity") ||
            changedProps.has("foregroundColor") ||
            changedProps.has("backgroundColor") ||
            changedProps.has("size") ||
            changedProps.has("seed")) {
            this.circles = generateIshiharaCircles({
                value: this.number,
                axis: this.axis,
                contrast: this.contrast,
                polarity: this.polarity,
                foregroundColor: this.foregroundColor,
                backgroundColor: this.backgroundColor,
                size: this.size,
                seed: this.seed,
            });
        }
    }
    render() {
        return b `
      <svg
        viewBox="0 0 ${this.size} ${this.size}"
        width="${this.size}"
        height="${this.size}"
        role="img"
        aria-label="Ishihara color vision test plate"
      >
        ${this.circles.map((c) => w `
            <circle
              cx="${c.x.toFixed(2)}"
              cy="${c.y.toFixed(2)}"
              r="${c.r.toFixed(2)}"
              fill="${c.fill}"
            />
          `)}
      </svg>
    `;
    }
};
__decorate$5([
    n({ type: Number })
], IshiharaPlate.prototype, "number", void 0);
__decorate$5([
    n({ type: String })
], IshiharaPlate.prototype, "axis", void 0);
__decorate$5([
    n({ type: Number })
], IshiharaPlate.prototype, "contrast", void 0);
__decorate$5([
    n({ type: Number })
], IshiharaPlate.prototype, "polarity", void 0);
__decorate$5([
    n({ type: String, attribute: "foreground-color" })
], IshiharaPlate.prototype, "foregroundColor", void 0);
__decorate$5([
    n({ type: String, attribute: "background-color" })
], IshiharaPlate.prototype, "backgroundColor", void 0);
__decorate$5([
    n({ type: Number })
], IshiharaPlate.prototype, "size", void 0);
__decorate$5([
    n({ type: Number })
], IshiharaPlate.prototype, "seed", void 0);
IshiharaPlate = __decorate$5([
    t("ishihara-plate")
], IshiharaPlate);

/**
 * Adaptive psychophysical test engine for measuring L (Protan), M (Deutan),
 * and S (Tritan) chromatic contrast thresholds on the user's display.
 *
 * Protocol:
 * 1. Control plate (high luminance contrast) confirms UI/input comprehension.
 * 2. Screening probe per axis at `SCREEN_CONTRAST` (0.42), followed by a low
 *    confirmation probe (`NORMAL_CONFIRM_CONTRAST = 0.28`) if passed.
 *    Axes that pass both exit early as normal (~2 plates).
 * 3. Any missed axis runs a converging binary-search staircase (5 steps)
 *    between its highest failed contrast and lowest passed contrast to estimate
 *    its Just Noticeable Difference (JND) threshold cleanly.
 */
const AXES = ["protan", "deutan", "tritan"];
/** Two-digit numbers with distinct shapes (avoids 11, 00, 01, etc.) */
const PLATE_NUMBERS = [
    12, 15, 16, 23, 26, 29, 35, 38, 42, 45, 48, 52, 57, 63, 68, 73, 74, 79, 83,
    86, 92, 95, 96,
];
const SCREEN_CONTRAST = 0.42;
const NORMAL_CONFIRM_CONTRAST = 0.28;
const MAX_STAIRCASE_TRIALS = 5;
function createSeededRng(seed) {
    let a = seed >>> 0;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
/** Maps a JND contrast threshold [0.22..1.05] to normalized severity [0..1] */
function thresholdToSeverity(threshold) {
    const baseline = 0.28;
    const maxSpan = 1.04 - baseline;
    if (threshold <= baseline)
        return 0;
    return clamp((threshold - baseline) / maxSpan, 0, 1);
}
function severityToBand(severity) {
    if (severity < 0.14)
        return "normal";
    if (severity < 0.42)
        return "mild";
    if (severity < 0.72)
        return "moderate";
    return "severe";
}
class AdaptiveTestEngine {
    constructor(seed = Date.now()) {
        this.controlDone = false;
        this.controlPassed = true;
        this.roundRobinIdx = 0;
        this.results = [];
        this.currentPlate = null;
        this.lastNumber = -1;
        this.plateCounter = 0;
        this.rng = createSeededRng(seed);
        this.axisStates = {
            protan: this.initAxis("protan"),
            deutan: this.initAxis("deutan"),
            tritan: this.initAxis("tritan"),
        };
        this.currentPlate = this.buildNextPlate();
    }
    initAxis(axis) {
        return {
            axis,
            stage: "screen",
            low: 0.16,
            high: 1.08,
            passedMax: false,
            staircaseSteps: 0,
            trials: 0,
            nextPolarity: this.rng() < 0.5 ? 1 : -1,
        };
    }
    pickNumber() {
        let candidate = PLATE_NUMBERS[Math.floor(this.rng() * PLATE_NUMBERS.length)];
        if (candidate === this.lastNumber) {
            candidate =
                PLATE_NUMBERS[(PLATE_NUMBERS.indexOf(candidate) + 5) % PLATE_NUMBERS.length];
        }
        this.lastNumber = candidate;
        return candidate;
    }
    nextSeed() {
        return Math.floor(this.rng() * 0x7fffffff) + 1;
    }
    getCurrentPlate() {
        return this.currentPlate;
    }
    getResults() {
        return this.results;
    }
    isComplete() {
        return this.currentPlate === null;
    }
    /** Estimated progress in [0, 1] for the progress bar */
    getProgress() {
        const completed = this.results.length;
        let remaining = this.controlDone ? 0 : 1;
        for (const axis of AXES) {
            const st = this.axisStates[axis];
            if (st.stage === "screen")
                remaining += 2;
            else if (st.stage === "confirm")
                remaining += 1;
            else if (st.stage === "staircase") {
                remaining += Math.max(1, MAX_STAIRCASE_TRIALS - st.staircaseSteps);
            }
        }
        const estimatedTotal = Math.max(1, completed + remaining);
        return {
            completed,
            estimatedTotal,
            fraction: clamp(completed / estimatedTotal, 0, 1),
        };
    }
    /** Submits the user's answer for the current plate and advances the test */
    submitAnswer(answer, reactionMs = 0) {
        const plate = this.currentPlate;
        if (!plate)
            return null;
        const correct = answer !== null && answer === plate.number;
        const result = { spec: plate, answer, correct, reactionMs };
        this.results.push(result);
        if (plate.axis === "control") {
            this.controlDone = true;
            this.controlPassed = correct;
        }
        else {
            this.updateAxisState(plate.axis, plate.contrast, correct);
        }
        this.currentPlate = this.buildNextPlate();
        return result;
    }
    updateAxisState(axis, contrast, correct) {
        const st = this.axisStates[axis];
        st.trials += 1;
        st.nextPolarity = st.nextPolarity === 1 ? -1 : 1;
        if (st.stage === "screen") {
            if (correct) {
                st.high = Math.min(st.high, contrast);
                st.passedMax = true;
                st.stage = "confirm";
            }
            else {
                st.low = Math.max(st.low, contrast);
                st.stage = "staircase";
            }
            return;
        }
        if (st.stage === "confirm") {
            if (correct) {
                // Passed both 0.42 and 0.28 -> cleanly normal on this axis
                st.high = Math.min(st.high, contrast);
                st.low = 0.16;
                st.stage = "done";
            }
            else {
                // Passed 0.42 but missed 0.28 -> narrow mild threshold in [0.28, 0.42]
                st.low = Math.max(st.low, contrast);
                st.stage = "staircase";
                // Only need 2 refinement steps for a narrow [0.28, 0.42] bracket
                st.staircaseSteps = MAX_STAIRCASE_TRIALS - 2;
            }
            return;
        }
        if (st.stage === "staircase") {
            st.staircaseSteps += 1;
            if (correct) {
                st.high = Math.min(st.high, contrast);
                st.passedMax = true;
            }
            else {
                st.low = Math.max(st.low, contrast);
            }
            const bracket = st.high - st.low;
            // Stop early if bracket is tight or if user failed full gamut contrast
            if (st.staircaseSteps >= MAX_STAIRCASE_TRIALS ||
                bracket <= 0.05 ||
                (!correct && contrast >= 0.99)) {
                st.stage = "done";
            }
        }
    }
    buildNextPlate() {
        if (!this.controlDone) {
            this.plateCounter += 1;
            return {
                id: `plate-${this.plateCounter}`,
                index: this.plateCounter,
                axis: "control",
                contrast: 1,
                polarity: 1,
                number: this.pickNumber(),
                seed: this.nextSeed(),
                phase: "control",
            };
        }
        // Round-robin across unfinished axes so plates interleave naturally
        for (let offset = 0; offset < AXES.length; offset++) {
            const idx = (this.roundRobinIdx + offset) % AXES.length;
            const axis = AXES[idx];
            const st = this.axisStates[axis];
            if (st.stage === "done")
                continue;
            this.roundRobinIdx = (idx + 1) % AXES.length;
            this.plateCounter += 1;
            let contrast;
            if (st.stage === "screen") {
                contrast = SCREEN_CONTRAST;
            }
            else if (st.stage === "confirm") {
                contrast = NORMAL_CONFIRM_CONTRAST;
            }
            else {
                // First staircase step after missing 0.42 jumps to 0.72 (or 1.0 if 0.72 is missed)
                if (!st.passedMax && st.low >= 0.7) {
                    contrast = 1.0;
                }
                else {
                    contrast = clamp((st.low + Math.min(1.0, st.high)) * 0.5, 0.16, 1.0);
                }
            }
            return {
                id: `plate-${this.plateCounter}`,
                index: this.plateCounter,
                axis,
                contrast: Math.round(contrast * 1000) / 1000,
                polarity: st.nextPolarity,
                number: this.pickNumber(),
                seed: this.nextSeed(),
                phase: st.stage,
            };
        }
        return null;
    }
    /** Builds the final calibrated VisionProfile once testing is complete (or partial) */
    buildProfile() {
        const axes = {};
        for (const axis of AXES) {
            const st = this.axisStates[axis];
            const threshold = !st.passedMax && st.low >= 0.98
                ? 1.06
                : clamp((st.low + st.high) * 0.5, 0.16, 1.06);
            const severity = thresholdToSeverity(threshold);
            axes[axis] = {
                axis,
                threshold: Math.round(threshold * 1000) / 1000,
                severity: Math.round(severity * 1000) / 1000,
                trials: st.trials,
                band: severityToBand(severity),
            };
        }
        const rawP = axes.protan.severity;
        const rawD = axes.deutan.severity;
        const rawT = axes.tritan.severity;
        // Account for physiological L/M cross-talk:
        // Both protanomaly and deuteranomaly partially raise the sibling red-green axis,
        // with the true deficient cone showing the higher threshold.
        let effP = rawP;
        let effD = rawD;
        const effT = rawT;
        if (rawP >= 0.14 && rawD >= 0.14) {
            if (rawP > rawD * 1.12) {
                effD = Math.max(0, rawD - rawP * 0.65);
            }
            else if (rawD > rawP * 1.12) {
                effP = Math.max(0, rawP - rawD * 0.65);
            }
            else {
                // Near-tie on R-G axes: keep dominant slightly higher and damp secondary
                if (rawP >= rawD) {
                    effD = rawD * 0.35;
                }
                else {
                    effP = rawP * 0.35;
                }
            }
        }
        const severities = {
            protan: Math.round(clamp(effP, 0, 1) * 1000) / 1000,
            deutan: Math.round(clamp(effD, 0, 1) * 1000) / 1000,
            tritan: Math.round(clamp(effT, 0, 1) * 1000) / 1000,
        };
        const classification = classifySeverities(severities);
        // Collect failed chromatic plates (preferring the most diagnostic highest-contrast misses)
        const failedPlates = this.results
            .filter((r) => !r.correct && r.spec.axis !== "control")
            .map((r) => r.spec)
            .sort((a, b) => b.contrast - a.contrast)
            .slice(0, 6);
        return {
            version: 1,
            createdAt: new Date().toISOString(),
            classification,
            severities,
            axes,
            failedPlates,
            totalTrials: this.results.length,
            controlPassed: this.controlPassed,
        };
    }
}
function classifySeverities(s) {
    const entries = [
        ["protan", s.protan],
        ["deutan", s.deutan],
        ["tritan", s.tritan],
    ];
    entries.sort((a, b) => b[1] - a[1]);
    const [topAxis, topVal] = entries[0];
    const secondVal = entries[1][1];
    if (topVal < 0.14)
        return "normal";
    if (secondVal >= 0.35 && secondVal >= topVal * 0.65)
        return "mixed";
    if (topAxis === "protan")
        return "protanomaly";
    if (topAxis === "deutan")
        return "deuteranomaly";
    return "tritanomaly";
}
function createPresetProfile(preset) {
    const map = {
        protanomaly: { protan: 0.58, deutan: 0, tritan: 0 },
        deuteranomaly: { protan: 0, deutan: 0.62, tritan: 0 },
        tritanomaly: { protan: 0, deutan: 0, tritan: 0.6 },
        "severe-deutan": { protan: 0, deutan: 0.92, tritan: 0 },
    };
    const severities = map[preset];
    const mkAxis = (axis, sev) => ({
        axis,
        severity: sev,
        threshold: Math.round((0.28 + sev * 0.76) * 1000) / 1000,
        trials: 0,
        band: severityToBand(sev),
    });
    const dominantAxis = severities.protan >= severities.deutan &&
        severities.protan >= severities.tritan
        ? "protan"
        : severities.deutan >= severities.tritan
            ? "deutan"
            : "tritan";
    return {
        version: 1,
        createdAt: new Date().toISOString(),
        classification: classifySeverities(severities),
        severities,
        axes: {
            protan: mkAxis("protan", severities.protan),
            deutan: mkAxis("deutan", severities.deutan),
            tritan: mkAxis("tritan", severities.tritan),
        },
        failedPlates: [
            {
                id: "preset-1",
                index: 1,
                axis: dominantAxis,
                contrast: 0.55,
                polarity: 1,
                number: 74,
                seed: 7401,
                phase: "staircase",
            },
            {
                id: "preset-2",
                index: 2,
                axis: dominantAxis,
                contrast: 0.78,
                polarity: -1,
                number: 29,
                seed: 2902,
                phase: "staircase",
            },
        ],
        totalTrials: 0,
        controlPassed: true,
    };
}
/** Validates and parses a JSON string into a VisionProfile */
function parseVisionProfileJson(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== "object") {
        throw new Error("Invalid profile JSON: expected an object.");
    }
    const obj = parsed;
    const sev = obj.severities;
    if (!sev ||
        typeof sev.protan !== "number" ||
        typeof sev.deutan !== "number" ||
        typeof sev.tritan !== "number") {
        throw new Error("Invalid profile JSON: missing numeric severities.");
    }
    const severities = {
        protan: clamp(sev.protan, 0, 1),
        deutan: clamp(sev.deutan, 0, 1),
        tritan: clamp(sev.tritan, 0, 1),
    };
    const mkFallbackAxis = (axis, s) => ({
        axis,
        severity: s,
        threshold: Math.round((0.28 + s * 0.76) * 1000) / 1000,
        trials: 0,
        band: severityToBand(s),
    });
    const rawAxes = obj.axes;
    return {
        version: 1,
        createdAt: typeof obj.createdAt === "string"
            ? obj.createdAt
            : new Date().toISOString(),
        classification: classifySeverities(severities),
        severities,
        axes: {
            protan: rawAxes?.protan ?? mkFallbackAxis("protan", severities.protan),
            deutan: rawAxes?.deutan ?? mkFallbackAxis("deutan", severities.deutan),
            tritan: rawAxes?.tritan ?? mkFallbackAxis("tritan", severities.tritan),
        },
        failedPlates: Array.isArray(obj.failedPlates)
            ? obj.failedPlates
            : [],
        totalTrials: typeof obj.totalTrials === "number" ? obj.totalTrials : 0,
        controlPassed: typeof obj.controlPassed === "boolean" ? obj.controlPassed : true,
    };
}

var __decorate$4 = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
let TestRunner = class TestRunner extends i {
    constructor() {
        super(...arguments);
        this.started = false;
        this.currentPlate = null;
        this.inputText = "";
        this.errorMessage = "";
        this.engine = null;
        this.plateShownAt = 0;
        this.boundKeyHandler = (e) => this.handleKeyDown(e);
    }
    static { this.styles = i$3 `
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    :host {
      display: block;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.75rem;
    }

    h2 {
      margin: 0 0 0.5rem;
      font-size: 1.4rem;
      font-weight: 650;
      letter-spacing: -0.01em;
    }

    .lead {
      margin: 0 0 1.25rem;
      color: var(--text-muted);
      max-width: 64ch;
    }

    .checklist {
      margin: 0 0 1.5rem;
      padding: 1rem 1.25rem;
      background: var(--surface-elevated);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      list-style: none;
      display: grid;
      gap: 0.55rem;
      font-size: 0.94rem;
    }

    .checklist li {
      display: flex;
      gap: 0.6rem;
      align-items: baseline;
    }

    .checklist li::before {
      content: "•";
      color: var(--text-muted);
      font-weight: 700;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: center;
    }

    button,
    .file-btn {
      font: inherit;
      cursor: pointer;
      border-radius: var(--radius-sm);
      padding: 0.65rem 1.15rem;
      border: 1px solid var(--border-strong);
      background: var(--surface-elevated);
      color: var(--text);
      font-weight: 500;
      transition: background 0.12s ease, border-color 0.12s ease;
    }

    button:hover:not(:disabled),
    .file-btn:hover {
      background: var(--border);
    }

    button:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--focus-ring);
      outline-offset: 2px;
    }

    button.primary {
      background: var(--accent);
      color: var(--accent-text);
      border-color: var(--accent);
      font-weight: 600;
    }

    button.primary:hover:not(:disabled) {
      opacity: 0.9;
      background: var(--accent);
    }

    button:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .file-btn {
      display: inline-flex;
      align-items: center;
      position: relative;
      overflow: hidden;
    }

    .file-btn input {
      position: absolute;
      inset: 0;
      opacity: 0;
      cursor: pointer;
    }

    .presets {
      margin-top: 1.5rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--border);
    }

    .presets-label {
      font-size: 0.85rem;
      color: var(--text-muted);
      margin: 0 0 0.65rem;
    }

    .preset-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .preset-row button {
      font-size: 0.84rem;
      padding: 0.42rem 0.78rem;
    }

    .error {
      margin-top: 0.85rem;
      padding: 0.65rem 0.9rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-strong);
      background: var(--surface-elevated);
      font-size: 0.9rem;
    }

    /* Active test layout */
    .progress-bar-wrap {
      margin-bottom: 1.25rem;
    }

    .progress-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.86rem;
      color: var(--text-muted);
      margin-bottom: 0.45rem;
    }

    .progress-track {
      height: 6px;
      border-radius: 999px;
      background: var(--surface-elevated);
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: var(--accent);
      transition: width 0.2s ease;
    }

    .test-grid {
      display: grid;
      grid-template-columns: minmax(260px, 380px) minmax(240px, 1fr);
      gap: 2rem;
      align-items: center;
    }

    @media (max-width: 720px) {
      .test-grid {
        grid-template-columns: 1fr;
        justify-items: center;
      }
    }

    .plate-frame {
      background: #1f1f1f;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      max-width: 380px;
    }

    .controls-col {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      width: 100%;
      max-width: 320px;
    }

    .prompt {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 600;
    }

    .sub-hint {
      margin: -0.55rem 0 0;
      font-size: 0.84rem;
      color: var(--text-muted);
    }

    .answer-input {
      width: 100%;
      font: inherit;
      font-size: 1.45rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-align: center;
      padding: 0.55rem 0.75rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-strong);
      background: var(--surface-elevated);
      color: var(--text);
    }

    .keypad {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.45rem;
    }

    .keypad button {
      padding: 0.7rem 0.5rem;
      font-size: 1.05rem;
      font-weight: 600;
    }

    .cant-see-btn {
      width: 100%;
      padding: 0.72rem 1rem;
    }

    .kbd-hint {
      font-size: 0.78rem;
      color: var(--text-muted);
      text-align: center;
      margin: 0;
    }
  `; }
    connectedCallback() {
        super.connectedCallback();
        window.addEventListener("keydown", this.boundKeyHandler);
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        window.removeEventListener("keydown", this.boundKeyHandler);
    }
    startNewTest() {
        this.engine = new AdaptiveTestEngine(Date.now());
        this.currentPlate = this.engine.getCurrentPlate();
        this.inputText = "";
        this.errorMessage = "";
        this.started = true;
        this.plateShownAt = performance.now();
    }
    handleKeyDown(e) {
        if (!this.started || !this.currentPlate)
            return;
        // Let native input handle typing when focused directly inside it
        const active = this.shadowRoot?.activeElement;
        const isInputFocused = active instanceof HTMLInputElement;
        if (e.key >= "0" && e.key <= "9") {
            if (!isInputFocused) {
                e.preventDefault();
                this.appendDigit(e.key);
            }
        }
        else if (e.key === "Backspace") {
            if (!isInputFocused) {
                e.preventDefault();
                this.backspace();
            }
        }
        else if (e.key === "Enter") {
            if (this.inputText.trim().length > 0) {
                e.preventDefault();
                this.submitNumeric();
            }
        }
        else if (e.key === "?" || (e.key === " " && !isInputFocused)) {
            e.preventDefault();
            this.submitCantSee();
        }
    }
    appendDigit(d) {
        if (this.inputText.length >= 2)
            return;
        this.inputText += d;
    }
    backspace() {
        this.inputText = this.inputText.slice(0, -1);
    }
    onInputChange(e) {
        const val = e.target.value.replace(/\D/g, "").slice(0, 2);
        this.inputText = val;
    }
    submitNumeric() {
        const parsed = Number.parseInt(this.inputText, 10);
        if (Number.isNaN(parsed))
            return;
        this.recordAnswer(parsed);
    }
    submitCantSee() {
        this.recordAnswer(null);
    }
    recordAnswer(answer) {
        if (!this.engine)
            return;
        const reactionMs = Math.round(performance.now() - this.plateShownAt);
        this.engine.submitAnswer(answer, reactionMs);
        this.inputText = "";
        if (this.engine.isComplete()) {
            const profile = this.engine.buildProfile();
            this.currentPlate = null;
            this.started = false;
            this.emitProfile(profile);
        }
        else {
            this.currentPlate = this.engine.getCurrentPlate();
            this.plateShownAt = performance.now();
        }
    }
    emitProfile(profile) {
        this.dispatchEvent(new CustomEvent("test-complete", {
            detail: { profile },
            bubbles: true,
            composed: true,
        }));
    }
    loadPreset(preset) {
        this.errorMessage = "";
        this.emitProfile(createPresetProfile(preset));
    }
    async onImportJson(e) {
        const input = e.target;
        const file = input.files?.[0];
        input.value = "";
        if (!file)
            return;
        try {
            const text = await file.text();
            const profile = parseVisionProfileJson(text);
            this.errorMessage = "";
            this.emitProfile(profile);
        }
        catch (err) {
            this.errorMessage =
                err instanceof Error ? err.message : "Could not parse profile JSON.";
        }
    }
    render() {
        if (!this.started || !this.currentPlate || !this.engine) {
            return this.renderIntro();
        }
        return this.renderActivePlate(this.currentPlate, this.engine);
    }
    renderIntro() {
        return b `
      <section class="card">
        <h2>Screen-Calibrated Color Vision Test</h2>
        <p class="lead">
          You will view a short adaptive sequence of Ishihara-style dot plates
          (typically 7–16 plates, ~1 minute). Each plate isolates a single cone
          axis (Protan L, Deutan M, or Tritan S) with randomized dot luminance
          to pinpoint your discrimination thresholds on <strong>this display</strong>.
        </p>

        <ul class="checklist">
          <li>
            <span>
              Keep your screen at the brightness and color mode (e.g. Night
              Shift / color profile) you normally use.
            </span>
          </li>
          <li>
            <span>
              Type the 2-digit number you see, or click
              <strong>Can't see a number</strong> — do not guess if nothing
              stands out.
            </span>
          </li>
          <li>
            <span>
              Not a medical diagnostic tool; designed purely to calibrate an
              accessibility GLSL shader for your screen.
            </span>
          </li>
        </ul>

        <div class="actions">
          <button
            type="button"
            class="primary"
            @click=${() => this.startNewTest()}
          >
            Start Calibration Test
          </button>

          <label class="file-btn">
            Load Saved Profile (.json)
            <input
              type="file"
              accept=".json,application/json"
              @change=${this.onImportJson}
            />
          </label>
        </div>

        ${this.errorMessage
            ? b `<div class="error" role="alert">${this.errorMessage}</div>`
            : A}

        <div class="presets">
          <p class="presets-label">
            Or skip straight to Live Preview &amp; Export with a sample profile:
          </p>
          <div class="preset-row">
            <button type="button" @click=${() => this.loadPreset("protanomaly")}>
              Demo: Protanomaly (58%)
            </button>
            <button type="button" @click=${() => this.loadPreset("deuteranomaly")}>
              Demo: Deuteranomaly (62%)
            </button>
            <button type="button" @click=${() => this.loadPreset("tritanomaly")}>
              Demo: Tritanomaly (60%)
            </button>
            <button type="button" @click=${() => this.loadPreset("severe-deutan")}>
              Demo: Severe Deutan (92%)
            </button>
          </div>
        </div>
      </section>
    `;
    }
    renderActivePlate(plate, engine) {
        const progress = engine.getProgress();
        const phaseLabel = plate.phase === "control"
            ? "Control plate (baseline check)"
            : "Adaptive cone calibration";
        return b `
      <section class="card">
        <div class="progress-bar-wrap">
          <div class="progress-meta">
            <span>Plate ${plate.index} of ~${progress.estimatedTotal}</span>
            <span>${phaseLabel}</span>
          </div>
          <div class="progress-track" role="progressbar" aria-valuenow=${Math.round(progress.fraction * 100)} aria-valuemin="0" aria-valuemax="100">
            <div
              class="progress-fill"
              style="width: ${Math.max(4, Math.round(progress.fraction * 100))}%"
            ></div>
          </div>
        </div>

        <div class="test-grid">
          <div class="plate-frame">
            <ishihara-plate
              .number=${plate.number}
              .axis=${plate.axis}
              .contrast=${plate.contrast}
              .polarity=${plate.polarity}
              .seed=${plate.seed}
              .size=${340}
            ></ishihara-plate>
          </div>

          <div class="controls-col">
            <p class="prompt">What number do you see?</p>
            <p class="sub-hint">
              Enter the 2-digit number, or press "Can't see a number" if no
              shape stands out.
            </p>

            <input
              class="answer-input"
              type="text"
              inputmode="numeric"
              maxlength="2"
              placeholder="--"
              aria-label="Number seen in plate"
              .value=${this.inputText}
              @input=${this.onInputChange}
            />

            <div class="keypad" aria-label="Numeric keypad">
              ${["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => b `
                  <button type="button" @click=${() => this.appendDigit(d)}>
                    ${d}
                  </button>
                `)}
              <button type="button" @click=${() => this.backspace()}>⌫</button>
              <button type="button" @click=${() => this.appendDigit("0")}>0</button>
              <button
                type="button"
                class="primary"
                ?disabled=${this.inputText.length === 0}
                @click=${() => this.submitNumeric()}
              >
                Submit
              </button>
            </div>

            <button
              type="button"
              class="cant-see-btn"
              @click=${() => this.submitCantSee()}
            >
              Can't see a number
            </button>

            <p class="kbd-hint">
              Keyboard: <code>0–9</code> to enter · <code>Enter</code> to submit ·
              <code>Space</code> / <code>?</code> for Can't see
            </p>
          </div>
        </div>
      </section>
    `;
    }
};
__decorate$4([
    r()
], TestRunner.prototype, "started", void 0);
__decorate$4([
    r()
], TestRunner.prototype, "currentPlate", void 0);
__decorate$4([
    r()
], TestRunner.prototype, "inputText", void 0);
__decorate$4([
    r()
], TestRunner.prototype, "errorMessage", void 0);
TestRunner = __decorate$4([
    t("test-runner")
], TestRunner);

var __decorate$3 = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
const CLASSIFICATION_COPY = {
    normal: {
        title: "Normal Trichromatic Vision",
        summary: "You discriminated all three cone axes down to low chromatic contrast on this screen. You can still experiment with the live shader preview or test a preset.",
    },
    protanomaly: {
        title: "Protanomaly (L-Cone / Red-Weak)",
        summary: "Your L-cone (red–cyan) discrimination threshold is elevated on this display. The shader will separate reddish-browns from olive-greens, lift red contrast slightly, and blend in blue-channel cues if severity is high.",
    },
    deuteranomaly: {
        title: "Deuteranomaly (M-Cone / Green-Weak)",
        summary: "Your M-cone (green–magenta) discrimination threshold is elevated on this display. The shader will expand muddy red-brown vs. olive-green separation in OKLab and blend in cross-axis blue cues as needed.",
    },
    tritanomaly: {
        title: "Tritanomaly (S-Cone / Blue–Yellow-Weak)",
        summary: "Your S-cone (blue–yellow) discrimination threshold is elevated on this display. The shader will amplify blue–yellow separation and project lost contrast into red–green channels.",
    },
    mixed: {
        title: "Multi-Axis Color Vision Deficiency",
        summary: "Elevated thresholds were measured on more than one cone axis. The shader combines a composed Machado simulation matrix with balanced multi-axis separation.",
    },
};
const AXIS_LABELS = {
    protan: { name: "Protan", cone: "L-cone (long / red)" },
    deutan: { name: "Deutan", cone: "M-cone (medium / green)" },
    tritan: { name: "Tritan", cone: "S-cone (short / blue)" },
};
let ProfileSummary = class ProfileSummary extends i {
    static { this.styles = i$3 `
    :host {
      display: block;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.75rem;
    }

    .header-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 1.25rem;
    }

    .badge {
      display: inline-block;
      font-size: 0.78rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding: 0.25rem 0.6rem;
      border-radius: 999px;
      background: var(--surface-elevated);
      border: 1px solid var(--border-strong);
      color: var(--text-muted);
      margin-bottom: 0.5rem;
    }

    h2 {
      margin: 0 0 0.45rem;
      font-size: 1.45rem;
    }

    .summary {
      margin: 0;
      color: var(--text-muted);
      max-width: 68ch;
    }

    .warning {
      margin: 0 0 1.25rem;
      padding: 0.8rem 1rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-strong);
      background: var(--surface-elevated);
      font-size: 0.9rem;
    }

    .axis-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      margin: 1.5rem 0;
    }

    @media (max-width: 720px) {
      .axis-grid {
        grid-template-columns: 1fr;
      }
    }

    .axis-card {
      background: var(--surface-elevated);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      padding: 1rem 1.1rem;
    }

    .axis-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 0.15rem;
    }

    .axis-name {
      font-weight: 650;
      font-size: 1.02rem;
    }

    .axis-band {
      font-size: 0.78rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
    }

    .axis-cone {
      font-size: 0.82rem;
      color: var(--text-muted);
      margin: 0 0 0.75rem;
    }

    .bar-track {
      height: 8px;
      border-radius: 999px;
      background: var(--bg);
      border: 1px solid var(--border);
      overflow: hidden;
      margin-bottom: 0.65rem;
    }

    .bar-fill {
      height: 100%;
      background: var(--accent);
    }

    .metrics {
      display: flex;
      justify-content: space-between;
      font-size: 0.82rem;
      color: var(--text-muted);
    }

    .metrics strong {
      color: var(--text);
    }

    .meta-note {
      font-size: 0.86rem;
      color: var(--text-muted);
      margin: 0 0 1.5rem;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    button {
      font: inherit;
      cursor: pointer;
      border-radius: var(--radius-sm);
      padding: 0.65rem 1.15rem;
      border: 1px solid var(--border-strong);
      background: var(--surface-elevated);
      color: var(--text);
      font-weight: 500;
    }

    button:hover {
      background: var(--border);
    }

    button.primary {
      background: var(--accent);
      color: var(--accent-text);
      border-color: var(--accent);
      font-weight: 600;
    }

    button.primary:hover {
      opacity: 0.9;
      background: var(--accent);
    }
  `; }
    dispatchNav(step) {
        this.dispatchEvent(new CustomEvent("navigate", {
            detail: { step },
            bubbles: true,
            composed: true,
        }));
    }
    renderAxisCard(axis, est, calibratedSev) {
        const info = AXIS_LABELS[axis];
        const pct = Math.round(calibratedSev * 100);
        const threshPct = Math.min(100, Math.round(est.threshold * 100));
        return b `
      <div class="axis-card">
        <div class="axis-top">
          <span class="axis-name">${info.name}</span>
          <span class="axis-band">${est.band}</span>
        </div>
        <p class="axis-cone">${info.cone}</p>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${pct}%"></div>
        </div>
        <div class="metrics">
          <span>Shader weight: <strong>${pct}%</strong></span>
          <span>JND: <strong>${est.threshold > 1 ? ">100%" : `${threshPct}%`}</strong></span>
        </div>
      </div>
    `;
    }
    render() {
        const p = this.profile;
        if (!p)
            return A;
        const copy = CLASSIFICATION_COPY[p.classification];
        return b `
      <section class="card">
        <div class="header-row">
          <div>
            <span class="badge">Measured Screen Profile</span>
            <h2>${copy.title}</h2>
            <p class="summary">${copy.summary}</p>
          </div>
        </div>

        ${!p.controlPassed
            ? b `
              <div class="warning">
                Note: The initial high-contrast control plate was missed. If
                that was a typo you can continue, otherwise consider retaking
                the test after checking display contrast.
              </div>
            `
            : A}

        <div class="axis-grid">
          ${this.renderAxisCard("protan", p.axes.protan, p.severities.protan)}
          ${this.renderAxisCard("deutan", p.axes.deutan, p.severities.deutan)}
          ${this.renderAxisCard("tritan", p.axes.tritan, p.severities.tritan)}
        </div>

        <p class="meta-note">
          ${p.totalTrials > 0
            ? `Completed in ${p.totalTrials} adaptive plates.`
            : "Loaded from preset / imported calibration profile."}
          ${p.failedPlates.length > 0
            ? ` Saved ${p.failedPlates.length} missed plate${p.failedPlates.length === 1 ? "" : "s"} so you can verify readability live in the next step.`
            : ""}
        </p>

        <div class="actions">
          <button
            type="button"
            class="primary"
            @click=${() => this.dispatchNav("preview")}
          >
            Preview &amp; Tune Shader →
          </button>
          <button type="button" @click=${() => this.dispatchNav("export")}>
            Jump to GLSL Export
          </button>
          <button type="button" @click=${() => this.dispatchNav("test")}>
            Retake Test
          </button>
        </div>
      </section>
    `;
    }
};
__decorate$3([
    n({ attribute: false })
], ProfileSummary.prototype, "profile", void 0);
ProfileSummary = __decorate$3([
    t("profile-summary")
], ProfileSummary);

/**
 * Machado, Oliveira & Fernandes (2009) physiologically-based model for
 * anomalous trichromacy and dichromacy in linear sRGB.
 *
 * Each table gives 3x3 row-major simulation matrices for severity 0.0..1.0
 * in steps of 0.1, normalized so D65 neutral grays map identically to themselves.
 */
const PROTAN_RAW = [
    IDENTITY_MAT3,
    [0.856167, 0.182038, -0.038205, 0.029342, 0.951155, 0.019503, -288e-5, -95e-5, 1.003830],
    [0.734766, 0.334872, -0.069637, 0.051840, 0.919198, 0.028963, -4928e-6, -4209e-6, 1.009137],
    [0.630323, 0.465641, -0.095964, 0.069181, 0.890046, 0.040773, -6308e-6, -7724e-6, 1.014032],
    [0.539009, 0.579343, -0.118352, 0.082546, 0.861218, 0.056236, -7149e-6, -0.011056, 1.018205],
    [0.458064, 0.679578, -0.137642, 0.092785, 0.846313, 0.060902, -7494e-6, -0.016807, 1.024301],
    [0.385450, 0.769005, -0.154455, 0.100526, 0.829802, 0.069673, -7442e-6, -0.02219, 1.029632],
    [0.319627, 0.849633, -0.169261, 0.106241, 0.815969, 0.077790, -7025e-6, -0.028051, 1.035076],
    [0.259411, 0.923008, -0.18242, 0.110296, 0.804340, 0.085364, -6276e-6, -0.034346, 1.040622],
    [0.203876, 0.990338, -0.194214, 0.112975, 0.794542, 0.092483, -5222e-6, -0.041043, 1.046265],
    [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -3882e-6, -0.048116, 1.051998],
];
const PROTAN_MATRICES = PROTAN_RAW.map(normalizeMat3Rows);
const DEUTAN_RAW = [
    IDENTITY_MAT3,
    [0.866435, 0.177704, -0.044139, 0.049567, 0.939063, 0.011370, -3453e-6, 0.007233, 0.996220],
    [0.760729, 0.319078, -0.079807, 0.090568, 0.889315, 0.020117, -6027e-6, 0.013325, 0.992702],
    [0.675425, 0.433850, -0.109275, 0.125303, 0.847755, 0.026942, -795e-5, 0.018572, 0.989378],
    [0.605511, 0.528560, -0.134071, 0.155318, 0.812366, 0.032316, -9376e-6, 0.023176, 0.986200],
    [0.547494, 0.607765, -0.155259, 0.181692, 0.781742, 0.036566, -0.01041, 0.027275, 0.983136],
    [0.498864, 0.674741, -0.173604, 0.205199, 0.754872, 0.039929, -0.011131, 0.030969, 0.980162],
    [0.457771, 0.731899, -0.18967, 0.226409, 0.731012, 0.042579, -0.011595, 0.034333, 0.977261],
    [0.422823, 0.781057, -0.203881, 0.245752, 0.709602, 0.044646, -0.011843, 0.037423, 0.974421],
    [0.392952, 0.823610, -0.216562, 0.263559, 0.690210, 0.046232, -0.01191, 0.040281, 0.971630],
    [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.042940, 0.968881],
];
const DEUTAN_MATRICES = DEUTAN_RAW.map(normalizeMat3Rows);
const TRITAN_RAW = [
    IDENTITY_MAT3,
    [0.926670, 0.092514, -0.019184, 0.021191, 0.964503, 0.014306, 0.008437, 0.054813, 0.936750],
    [0.895720, 0.133330, -0.02905, 0.029997, 0.945400, 0.024603, 0.009650, 0.104569, 0.885781],
    [0.905871, 0.127791, -0.033662, 0.026856, 0.941251, 0.031893, 0.006379, 0.151110, 0.842511],
    [0.948035, 0.089490, -0.037526, 0.014364, 0.946792, 0.038844, 0.000836, 0.195018, 0.804145],
    [1.017277, 0.027029, -0.044306, -6113e-6, 0.958479, 0.047634, -6379e-6, 0.248708, 0.757671],
    [1.104996, -0.046633, -0.058363, -0.032137, 0.971635, 0.060503, -0.013362, 0.317922, 0.695440],
    [1.193214, -0.109812, -0.083402, -0.058496, 0.979410, 0.079086, -0.017947, 0.403492, 0.614455],
    [1.257728, -0.139648, -0.118081, -0.078003, 0.975409, 0.102594, -0.017816, 0.501270, 0.516546],
    [1.278864, -0.125333, -0.153531, -0.084748, 0.957674, 0.127074, -927e-5, 0.601151, 0.408119],
    [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.303900],
];
const TRITAN_MATRICES = TRITAN_RAW.map(normalizeMat3Rows);
const TABLES = {
    protan: PROTAN_MATRICES,
    deutan: DEUTAN_MATRICES,
    tritan: TRITAN_MATRICES,
};
/** Returns the interpolated Machado (2009) linear-RGB simulation matrix for one axis */
function getMachadoMatrix(axis, severity) {
    const s = clamp(severity, 0, 1);
    const table = TABLES[axis];
    const scaled = s * 10;
    const lo = Math.floor(scaled);
    const hi = Math.min(10, lo + 1);
    const t = scaled - lo;
    if (t === 0 || lo === hi)
        return table[lo];
    const m0 = table[lo];
    const m1 = table[hi];
    const blended = m0.map((v, idx) => lerp(v, m1[idx], t));
    return normalizeMat3Rows(blended);
}
/**
 * Returns a combined Machado linear-RGB simulation matrix for a 3-axis profile.
 * Neutral grays remain strictly invariant under the composed transform.
 */
function getCombinedMachadoMatrix(severities) {
    let m = IDENTITY_MAT3;
    if (severities.protan > 0.001) {
        m = mulMat3(getMachadoMatrix("protan", severities.protan), m);
    }
    if (severities.deutan > 0.001) {
        m = mulMat3(getMachadoMatrix("deutan", severities.deutan), m);
    }
    if (severities.tritan > 0.001) {
        m = mulMat3(getMachadoMatrix("tritan", severities.tritan), m);
    }
    return normalizeMat3Rows(m);
}

/**
 * Parameterized hybrid GLSL color-correction shader generator.
 *
 * Combines two complementary linear-light stages:
 *   Stage A — OKLab selective hue & chroma separation targeting muddy low/mid-chroma
 *             confusion zones (ideal for mild–moderate anomalous trichromacy).
 *   Stage B — Machado (2009) error-redistribution Daltonization projecting lost cone
 *             contrast into intact opponent/luminance channels (scales smoothly for
 *             moderate–severe CVD and dichromacy).
 *
 * Invariants:
 *   - Neutral grays (R == G == B) map identically to themselves in both stages.
 *   - Smooth C1 nonlinear weights prevent banding or posterization.
 *   - Out-of-gamut colors compress smoothly toward pixel luminance (no hard hue clip).
 */
const SHADER_TARGETS = [
    {
        id: "generic",
        label: "Generic GLSL",
        filename: "colorfix.glsl",
        summary: "Standalone vec3 colorfix(vec3 srgb) helper function.",
        usageHint: "Paste into any GLSL fragment shader and call colorfix(color.rgb) on sRGB pixels.",
    },
    {
        id: "webgl2",
        label: "WebGL2",
        filename: "colorfix.webgl2.frag.glsl",
        summary: "#version 300 es fragment shader sampling u_texture at v_uv.",
        usageHint: "Bind your input image to uniform sampler2D u_texture with fullscreen quad UV in v_uv.",
    },
    {
        id: "hyprland",
        label: "Hyprland",
        filename: "colorfix-hyprland.glsl",
        summary: "GLSL ES 3.00 screen_shader for Hyprland Wayland compositor.",
        usageHint: "Save to ~/.config/hypr/shaders/colorfix.glsl and set decoration:screen_shader in hyprland.conf.",
    },
    {
        id: "mpv",
        label: "mpv",
        filename: "colorfix-mpv.glsl",
        summary: "mpv user shader (//!HOOK MAIN) for real-time video playback.",
        usageHint: "Run mpv --glsl-shader=colorfix-mpv.glsl video.mp4 or add glsl-shaders-append to mpv.conf.",
    },
    {
        id: "picom",
        label: "Picom",
        filename: "colorfix-picom.glsl",
        summary: "OpenGL #version 330 window-shader-fg for Picom X11 compositor.",
        usageHint: "Pass --window-shader-fg=/path/to/colorfix-picom.glsl or configure window-shader-fg in picom.conf.",
    },
];
/** Computes recommended default tuning from measured severities */
function getRecommendedTuning(severities) {
    const maxSev = Math.max(severities.protan, severities.deutan, severities.tritan);
    // Mild anomalies lean on Stage A hue/chroma separation; severe anomalies blend in Stage B Daltonization
    const daltonizeMix = clamp((maxSev - 0.2) / 0.8, 0.15, 0.9);
    const strength = maxSev < 0.1 ? 0.5 : 1.0;
    return {
        strength: Math.round(strength * 100) / 100,
        daltonizeMix: Math.round(daltonizeMix * 100) / 100,
        gamutSoftness: 0.65,
    };
}
function fmt(n) {
    const clean = Math.abs(n) < 1e-7 ? 0 : n;
    return clean.toFixed(6);
}
/** Converts row-major JS Mat3 to GLSL column-major mat3(...) constructor literal */
function mat3ToGlsl(m) {
    return [
        "mat3(",
        `        ${fmt(m[0])}, ${fmt(m[3])}, ${fmt(m[6])},`,
        `        ${fmt(m[1])}, ${fmt(m[4])}, ${fmt(m[7])},`,
        `        ${fmt(m[2])}, ${fmt(m[5])}, ${fmt(m[8])}`,
        "    )",
    ].join("\n");
}
/** Converts row-major JS Mat3 to Float32Array in column-major order for gl.uniformMatrix3fv */
function mat3ToColumnMajorFloat32(m) {
    return new Float32Array([
        m[0], m[3], m[6],
        m[1], m[4], m[7],
        m[2], m[5], m[8],
    ]);
}
/** Shared GLSL color-space & correction functions used by both baked exports and live preview */
const GLSL_COLOR_HELPERS = `
vec3 cf_srgbToLinear(vec3 c) {
    c = clamp(c, 0.0, 1.0);
    vec3 lo = c / 12.92;
    vec3 hi = pow((c + 0.055) / 1.055, vec3(2.4));
    return mix(hi, lo, step(c, vec3(0.04045)));
}

vec3 cf_linearToSrgb(vec3 c) {
    c = clamp(c, 0.0, 1.0);
    vec3 lo = 12.92 * c;
    vec3 hi = 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055;
    return mix(hi, lo, step(c, vec3(0.0031308)));
}

float cf_cbrt(float x) {
    return sign(x) * pow(max(abs(x), 1e-8), 1.0 / 3.0);
}

vec3 cf_linearToOklab(vec3 c) {
    float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
    float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
    float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;

    float l_ = cf_cbrt(l);
    float m_ = cf_cbrt(m);
    float s_ = cf_cbrt(s);

    return vec3(
        0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_,
        1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_,
        0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_
    );
}

vec3 cf_oklabToLinear(vec3 lab) {
    float l_ = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
    float m_ = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
    float s_ = lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z;

    float l = l_ * l_ * l_;
    float m = m_ * m_ * m_;
    float s = s_ * s_ * s_;

    return vec3(
        +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    );
}

// Smoothly compresses out-of-gamut linear RGB toward its luminance to preserve hue
vec3 cf_compressGamut(vec3 c, float softness) {
    float y = clamp(dot(c, vec3(0.2126729, 0.7151522, 0.0721750)), 0.0, 1.0);
    vec3 d = c - vec3(y);

    float t = 1.0;
    if (c.r < 0.0) t = min(t, -y / min(d.r, -1e-6));
    if (c.g < 0.0) t = min(t, -y / min(d.g, -1e-6));
    if (c.b < 0.0) t = min(t, -y / min(d.b, -1e-6));
    if (c.r > 1.0) t = min(t, (1.0 - y) / max(d.r, 1e-6));
    if (c.g > 1.0) t = min(t, (1.0 - y) / max(d.g, 1e-6));
    if (c.b > 1.0) t = min(t, (1.0 - y) / max(d.b, 1e-6));

    // Optional soft knee near gamut boundary to keep transitions C1 smooth
    float knee = mix(1.0, t / (t + 0.08 * (1.0 - t) + 1e-5), softness);
    return clamp(vec3(y) + d * clamp(min(t, knee), 0.0, 1.0), 0.0, 1.0);
}

vec3 cf_applyCorrection(
    vec3 srgb,
    vec3 sev,
    float strength,
    float daltonizeMix,
    float gamutSoftness,
    mat3 cvdMat
) {
    vec3 lin = cf_srgbToLinear(srgb);
    float rgSev = max(sev.x, sev.y);
    float trSev = sev.z;
    float maxSev = max(rgSev, trSev);

    if (maxSev * strength <= 1e-4) {
        return clamp(srgb, 0.0, 1.0);
    }

    // ------------------------------------------------------------------
    // Stage A: OKLab selective hue & chroma separation in muddy zones
    // ------------------------------------------------------------------
    vec3 lab = cf_linearToOklab(lin);
    float chroma = length(lab.yz);

    // Strict neutral anchor: grays (chroma == 0) receive zero shift
    float neutralMask = smoothstep(0.006, 0.038, chroma);
    // Peak boost in low-to-mid chroma ("muddy") zone; soft roll-off for vivid primaries
    float muddyWeight = 1.0 / (1.0 + (chroma / 0.135) * (chroma / 0.135));
    float stageAWeight = strength * (1.0 - 0.55 * daltonizeMix);

    if (rgSev > 0.001) {
        float rgGain = rgSev * stageAWeight;
        float absA = abs(lab.y);
        float aMask = smoothstep(0.003, 0.032, absA);
        // Warm yellow-brown / olive half-plane (b > 0) where red-brown & olive-green collide
        float warmZone = smoothstep(-0.01, 0.075, lab.z) * muddyWeight * neutralMask;

        // Expand red-green opponent separation
        lab.y *= 1.0 + rgGain * (0.42 + 0.95 * muddyWeight) * neutralMask;
        // Push ambiguous warm red-brown vs olive-green further apart cleanly
        lab.y += sign(lab.y) * rgGain * 0.034 * warmZone * aMask;
        // Slightly reduce muddy yellow component so red-brown reads redder and olive reads greener
        lab.z -= rgGain * 0.036 * warmZone * aMask;

        // Protan-specific subtle luminance lift on reddish tones to counter L-cone darkening
        float protanShare = sev.x / max(sev.x + sev.y, 1e-4);
        lab.x += protanShare * rgGain * 0.055 * max(lab.y, 0.0) * neutralMask;
    }

    if (trSev > 0.001) {
        float trGain = trSev * stageAWeight;
        float absB = abs(lab.z);
        float bMask = smoothstep(0.003, 0.032, absB);
        lab.z *= 1.0 + trGain * (0.42 + 0.90 * muddyWeight) * neutralMask;
        // Gently separate blue-teal vs yellow-pink along red-green opponent axis
        lab.y += sign(lab.z) * trGain * 0.028 * muddyWeight * neutralMask * bMask;
    }

    vec3 stageALin = cf_oklabToLinear(lab);

    // ------------------------------------------------------------------
    // Stage B: Machado (2009) error-redistribution Daltonization
    // ------------------------------------------------------------------
    vec3 sim = cvdMat * lin;
    vec3 err = lin - sim; // Strictly 0 for neutral grays

    vec3 daltonShift = vec3(0.0);
    if (rgSev > 0.001) {
        // Project lost red-green signal into blue (S-cone) and subtle luminance separation
        float rgErr = err.r - err.g;
        float protanBias = sev.x / max(sev.x + sev.y, 1e-4);
        daltonShift += rgSev * vec3(
            0.22 * err.r + 0.14 * protanBias * rgErr,
            0.48 * err.r - 0.12 * err.g,
            0.85 * rgErr + 0.25 * err.r
        );
    }
    if (trSev > 0.001) {
        // Project lost blue-yellow signal into red-green separation
        daltonShift += trSev * vec3(
            0.78 * err.b,
            -0.52 * err.b,
            0.12 * err.b
        );
    }

    float stageBWeight = strength * daltonizeMix;
    vec3 combined = stageALin + daltonShift * stageBWeight;
    vec3 gamutSafe = cf_compressGamut(combined, gamutSoftness);

    return cf_linearToSrgb(gamutSafe);
}
`.trim();
/** Generates the standalone calibrated `colorfix(vec3 srgb)` core with baked constants */
function generateBakedCore(config) {
    const { severities, tuning } = config;
    const cvdMat = getCombinedMachadoMatrix(severities);
    const label = config.classificationLabel ?? "custom";
    return [
        `// colorfix-ng personalized color-vision correction shader`,
        `// Profile: ${label} | protan=${fmt(severities.protan)}, deutan=${fmt(severities.deutan)}, tritan=${fmt(severities.tritan)}`,
        `// Tuning:  strength=${fmt(tuning.strength)}, daltonizeMix=${fmt(tuning.daltonizeMix)}, gamutSoftness=${fmt(tuning.gamutSoftness)}`,
        ``,
        GLSL_COLOR_HELPERS,
        ``,
        `vec3 colorfix(vec3 srgb) {`,
        `    const vec3 CF_SEVERITY = vec3(${fmt(severities.protan)}, ${fmt(severities.deutan)}, ${fmt(severities.tritan)});`,
        `    const float CF_STRENGTH = ${fmt(tuning.strength)};`,
        `    const float CF_DALTONIZE_MIX = ${fmt(tuning.daltonizeMix)};`,
        `    const float CF_GAMUT_SOFTNESS = ${fmt(tuning.gamutSoftness)};`,
        `    const mat3 CF_CVD_MAT = ${mat3ToGlsl(cvdMat)};`,
        ``,
        `    return cf_applyCorrection(`,
        `        srgb,`,
        `        CF_SEVERITY,`,
        `        CF_STRENGTH,`,
        `        CF_DALTONIZE_MIX,`,
        `        CF_GAMUT_SOFTNESS,`,
        `        CF_CVD_MAT`,
        `    );`,
        `}`,
    ].join("\n");
}
/** Generates the complete GLSL shader code formatted for the chosen export target */
function generateGlslShader(config) {
    const core = generateBakedCore(config);
    switch (config.target) {
        case "generic":
            return core + "\n";
        case "webgl2":
            return [
                `#version 300 es`,
                `precision highp float;`,
                ``,
                `in vec2 v_uv;`,
                `uniform sampler2D u_texture;`,
                `out vec4 fragColor;`,
                ``,
                core,
                ``,
                `void main() {`,
                `    vec4 texColor = texture(u_texture, v_uv);`,
                `    fragColor = vec4(colorfix(texColor.rgb), texColor.a);`,
                `}`,
                ``,
            ].join("\n");
        case "hyprland":
            return [
                `#version 300 es`,
                `precision highp float;`,
                ``,
                `in vec2 v_texcoord;`,
                `uniform sampler2D tex;`,
                `out vec4 fragColor;`,
                ``,
                core,
                ``,
                `void main() {`,
                `    vec4 pixColor = texture(tex, v_texcoord);`,
                `    fragColor = vec4(colorfix(pixColor.rgb), pixColor.a);`,
                `}`,
                ``,
            ].join("\n");
        case "mpv":
            return [
                `//!HOOK MAIN`,
                `//!BIND HOOKED`,
                `//!DESC colorfix-ng color-vision correction (${config.classificationLabel ?? "custom"})`,
                ``,
                core,
                ``,
                `vec4 hook() {`,
                `    vec4 c = HOOKED_tex(HOOKED_pos);`,
                `    return vec4(colorfix(c.rgb), c.a);`,
                `}`,
                ``,
            ].join("\n");
        case "picom":
            return [
                `#version 330`,
                ``,
                `in vec2 texcoord;`,
                `uniform sampler2D tex;`,
                `uniform float opacity;`,
                ``,
                `vec4 default_post_processing(vec4 c);`,
                ``,
                core,
                ``,
                `vec4 window_shader() {`,
                `    vec4 c = texelFetch(tex, ivec2(texcoord), 0);`,
                `    vec3 fixedRgb = colorfix(c.rgb);`,
                `    return default_post_processing(vec4(fixedRgb, c.a) * opacity);`,
                `}`,
                ``,
            ].join("\n");
    }
}
/**
 * Generates the interactive WebGL2 fragment shader used by the in-app Live Preview.
 * Uses the exact same `cf_applyCorrection` GLSL implementation as exported shaders,
 * parameterized via uniforms for zero-latency slider tuning & split-screen comparison.
 */
function generateLivePreviewFragmentShader() {
    return [
        `#version 300 es`,
        `precision highp float;`,
        ``,
        `in vec2 v_uv;`,
        `uniform sampler2D u_texture;`,
        `uniform vec3 u_severity;`,
        `uniform float u_strength;`,
        `uniform float u_daltonizeMix;`,
        `uniform float u_gamutSoftness;`,
        `uniform mat3 u_cvdMat;`,
        `uniform float u_split;`,
        `uniform int u_bypass;`,
        `uniform int u_simulateCvd;`,
        `out vec4 fragColor;`,
        ``,
        GLSL_COLOR_HELPERS,
        ``,
        `void main() {`,
        `    vec4 texel = texture(u_texture, v_uv);`,
        `    vec3 rgb = texel.rgb;`,
        ``,
        `    if (u_bypass == 0 && v_uv.x >= u_split) {`,
        `        rgb = cf_applyCorrection(`,
        `            rgb,`,
        `            u_severity,`,
        `            u_strength,`,
        `            u_daltonizeMix,`,
        `            u_gamutSoftness,`,
        `            u_cvdMat`,
        `        );`,
        `    }`,
        ``,
        `    // Optional CVD simulation mode (lets trichromats verify the corrected contrast)`,
        `    if (u_simulateCvd == 1) {`,
        `        vec3 simLin = clamp(u_cvdMat * cf_srgbToLinear(rgb), 0.0, 1.0);`,
        `        rgb = cf_linearToSrgb(simLin);`,
        `    }`,
        ``,
        `    // Subtle 1px divider line when split-screen is active`,
        `    if (u_bypass == 0 && u_split > 0.002 && u_split < 0.998) {`,
        `        float dx = abs(v_uv.x - u_split);`,
        `        if (dx < 0.0022) {`,
        `            rgb = mix(rgb, vec3(0.95), 0.85);`,
        `        }`,
        `    }`,
        ``,
        `    fragColor = vec4(rgb, texel.a);`,
        `}`,
        ``,
    ].join("\n");
}

/**
 * Lightweight WebGL2 renderer for live previewing the generated GLSL shader
 * with instant uniform updates, split-screen Before/After comparison, and
 * procedural test images (confusion swatches & natural color chart).
 */
const VERTEX_SHADER_SOURCE = `#version 300 es
precision highp float;

const vec2 POS[3] = vec2[3](
    vec2(-1.0, -1.0),
    vec2( 3.0, -1.0),
    vec2(-1.0,  3.0)
);

out vec2 v_uv;

void main() {
    vec2 p = POS[gl_VertexID];
    gl_Position = vec4(p, 0.0, 1.0);
    // Flip Y so canvas/image top maps to UV y=0
    vec2 uv = 0.5 * (p + 1.0);
    v_uv = vec2(uv.x, 1.0 - uv.y);
}
`;
class WebGlPreviewRenderer {
    constructor(canvas) {
        this.hasSource = false;
        const gl = canvas.getContext("webgl2", {
            antialias: false,
            alpha: false,
            preserveDrawingBuffer: false,
        });
        if (!gl) {
            throw new Error("WebGL2 is not available in this browser.");
        }
        this.gl = gl;
        const vert = this.compileShader(gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
        const frag = this.compileShader(gl.FRAGMENT_SHADER, generateLivePreviewFragmentShader());
        const program = gl.createProgram();
        if (!program)
            throw new Error("Failed to create WebGL2 program.");
        gl.attachShader(program, vert);
        gl.attachShader(program, frag);
        gl.linkProgram(program);
        gl.deleteShader(vert);
        gl.deleteShader(frag);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            const log = gl.getProgramInfoLog(program) ?? "Unknown link error";
            gl.deleteProgram(program);
            throw new Error(`WebGL2 program link error: ${log}`);
        }
        this.program = program;
        const vao = gl.createVertexArray();
        if (!vao)
            throw new Error("Failed to create VAO.");
        this.vao = vao;
        const texture = gl.createTexture();
        if (!texture)
            throw new Error("Failed to create texture.");
        this.texture = texture;
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        this.uniforms = {
            u_texture: gl.getUniformLocation(program, "u_texture"),
            u_severity: gl.getUniformLocation(program, "u_severity"),
            u_strength: gl.getUniformLocation(program, "u_strength"),
            u_daltonizeMix: gl.getUniformLocation(program, "u_daltonizeMix"),
            u_gamutSoftness: gl.getUniformLocation(program, "u_gamutSoftness"),
            u_cvdMat: gl.getUniformLocation(program, "u_cvdMat"),
            u_split: gl.getUniformLocation(program, "u_split"),
            u_bypass: gl.getUniformLocation(program, "u_bypass"),
            u_simulateCvd: gl.getUniformLocation(program, "u_simulateCvd"),
        };
    }
    compileShader(type, source) {
        const { gl } = this;
        const shader = gl.createShader(type);
        if (!shader)
            throw new Error("Failed to create shader.");
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            const log = gl.getShaderInfoLog(shader) ?? "Unknown compile error";
            gl.deleteShader(shader);
            throw new Error(`GLSL compile error: ${log}`);
        }
        return shader;
    }
    /** Uploads a canvas, image, or bitmap as the preview source texture */
    setSource(source, width, height) {
        const { gl } = this;
        const canvas = gl.canvas;
        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
        }
        gl.viewport(0, 0, width, height);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
        this.hasSource = true;
    }
    render(state) {
        if (!this.hasSource)
            return;
        const { gl } = this;
        gl.useProgram(this.program);
        gl.bindVertexArray(this.vao);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.texture);
        const cvdMat = getCombinedMachadoMatrix(state.severities);
        gl.uniform1i(this.uniforms.u_texture, 0);
        gl.uniform3f(this.uniforms.u_severity, state.severities.protan, state.severities.deutan, state.severities.tritan);
        gl.uniform1f(this.uniforms.u_strength, state.tuning.strength);
        gl.uniform1f(this.uniforms.u_daltonizeMix, state.tuning.daltonizeMix);
        gl.uniform1f(this.uniforms.u_gamutSoftness, state.tuning.gamutSoftness);
        gl.uniformMatrix3fv(this.uniforms.u_cvdMat, false, mat3ToColumnMajorFloat32(cvdMat));
        gl.uniform1f(this.uniforms.u_split, state.split);
        gl.uniform1i(this.uniforms.u_bypass, state.bypass ? 1 : 0);
        gl.uniform1i(this.uniforms.u_simulateCvd, state.simulateCvd ? 1 : 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    dispose() {
        const { gl } = this;
        gl.deleteTexture(this.texture);
        gl.deleteVertexArray(this.vao);
        gl.deleteProgram(this.program);
    }
}
/**
 * Generates a curated confusion-swatch test board on an offscreen canvas:
 * - Muddy reddish-brown vs. olive-green pairs (the classic anomalous R-G trap)
 * - Status indicator badges & chart series
 * - Tritan blue-green / violet-yellow pairs
 * - Strict neutral grayscale ramp (to verify zero tinting on grays)
 */
function createConfusionSwatchCanvas(width = 760, height = 480) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx)
        return canvas;
    ctx.fillStyle = "#1c1c1c";
    ctx.fillRect(0, 0, width, height);
    const pairs = [
        {
            title: "Muddy Red-Brown vs. Olive-Green",
            left: "#8c4a32",
            right: "#696e36",
            leftLabel: "Red-Brown",
            rightLabel: "Olive-Green",
        },
        {
            title: "Muted Crimson vs. Forest Moss",
            left: "#a34742",
            right: "#557d4d",
            leftLabel: "Crimson",
            rightLabel: "Moss",
        },
        {
            title: "Protan Rose vs. Slate Teal",
            left: "#b56c78",
            right: "#4e8a84",
            leftLabel: "Rose",
            rightLabel: "Teal",
        },
        {
            title: "Deutan Plum vs. Sage Green",
            left: "#9e5e87",
            right: "#4e926f",
            leftLabel: "Plum",
            rightLabel: "Sage",
        },
        {
            title: "Tritan Indigo vs. Olive-Gold",
            left: "#5e6da8",
            right: "#91944c",
            leftLabel: "Indigo",
            rightLabel: "Olive-Gold",
        },
        {
            title: "UI Status: Error / Warn / OK",
            left: "#b84b3e",
            right: "#4d8a52",
            leftLabel: "Error",
            rightLabel: "Healthy",
        },
    ];
    const pad = 24;
    const cols = 3;
    const gap = 16;
    const cardW = (width - pad * 2 - gap * (cols - 1)) / cols;
    const cardH = 132;
    ctx.font = "600 12px system-ui, sans-serif";
    pairs.forEach((p, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = pad + col * (cardW + gap);
        const y = pad + row * (cardH + gap);
        ctx.fillStyle = "#262626";
        ctx.fillRect(x, y, cardW, cardH);
        ctx.fillStyle = "#d4d4d4";
        ctx.fillText(p.title, x + 10, y + 20);
        const swY = y + 32;
        const swH = 68;
        const swW = (cardW - 20) / 2;
        // Interlocking check pattern in center makes subtle boundary separation immediately visible
        ctx.fillStyle = p.left;
        ctx.fillRect(x + 10, swY, swW, swH);
        ctx.fillStyle = p.right;
        ctx.fillRect(x + 10 + swW, swY, swW, swH);
        // Small embedded square of opposite color inside each swatch
        ctx.fillStyle = p.right;
        ctx.fillRect(x + 10 + swW * 0.34, swY + swH * 0.28, swW * 0.32, swH * 0.44);
        ctx.fillStyle = p.left;
        ctx.fillRect(x + 10 + swW + swW * 0.34, swY + swH * 0.28, swW * 0.32, swH * 0.44);
        ctx.fillStyle = "#a8a8a8";
        ctx.font = "500 11px system-ui, sans-serif";
        ctx.fillText(p.leftLabel, x + 10, swY + swH + 18);
        ctx.fillText(p.rightLabel, x + 10 + swW + 4, swY + swH + 18);
        ctx.font = "600 12px system-ui, sans-serif";
    });
    // Bottom strip: Hue gradient + Neutral grayscale invariance ramp
    const stripY = pad + 2 * (cardH + gap) + 8;
    const grad = ctx.createLinearGradient(pad, 0, width - pad, 0);
    grad.addColorStop(0.0, "#b84339");
    grad.addColorStop(0.18, "#b06e35");
    grad.addColorStop(0.36, "#8c8c38");
    grad.addColorStop(0.54, "#4b8a57");
    grad.addColorStop(0.72, "#3f7e9e");
    grad.addColorStop(0.88, "#7c5ba3");
    grad.addColorStop(1.0, "#b84339");
    ctx.fillStyle = grad;
    ctx.fillRect(pad, stripY, width - pad * 2, 46);
    ctx.fillStyle = "#f0f0f0";
    ctx.font = "600 11px system-ui, sans-serif";
    ctx.fillText("Mid-Chroma Hue Continuity Strip (check for smooth gradients)", pad + 10, stripY + 18);
    // Neutral grayscale ramp
    const grayY = stripY + 60;
    const steps = 12;
    const stepW = (width - pad * 2) / steps;
    for (let i = 0; i < steps; i++) {
        const v = Math.round((i / (steps - 1)) * 240);
        ctx.fillStyle = `rgb(${v}, ${v}, ${v})`;
        ctx.fillRect(pad + i * stepW, grayY, stepW + 0.5, 44);
    }
    ctx.fillStyle = "#a3a3a3";
    ctx.fillText("Neutral Grayscale Ramp — must remain strictly untinted across the split line", pad, grayY + 62);
    return canvas;
}
/**
 * Generates a realistic synthetic chart + autumn/foliage scene canvas
 * (zero external image fetches needed; tests real-world UI + organic colors).
 */
function createSampleSceneCanvas(width = 760, height = 480) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx)
        return canvas;
    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, height * 0.56);
    sky.addColorStop(0, "#4c72a3");
    sky.addColorStop(1, "#a6bdd4");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height * 0.56);
    // Rolling hills with overlapping olive, moss, and russet foliage tones
    ctx.fillStyle = "#5c6d45";
    ctx.beginPath();
    ctx.moveTo(0, height * 0.52);
    ctx.quadraticCurveTo(width * 0.3, height * 0.36, width * 0.62, height * 0.5);
    ctx.quadraticCurveTo(width * 0.85, height * 0.58, width, height * 0.44);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#4d5e3b";
    ctx.beginPath();
    ctx.moveTo(0, height * 0.62);
    ctx.quadraticCurveTo(width * 0.4, height * 0.48, width, height * 0.64);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();
    // Autumn trees: berries/red-brown leaves vs olive-green canopies
    const trees = [
        { x: 95, y: 245, r: 58, canopy: "#6c733a", accent: "#9c4832" },
        { x: 205, y: 260, r: 50, canopy: "#934e37", accent: "#c45e3e" },
        { x: 315, y: 255, r: 62, canopy: "#587544", accent: "#8c4a35" },
    ];
    for (const t of trees) {
        ctx.fillStyle = "#5a4636";
        ctx.fillRect(t.x - 8, t.y, 16, 86);
        ctx.fillStyle = t.canopy;
        ctx.beginPath();
        ctx.arc(t.x, t.y - 12, t.r, 0, Math.PI * 2);
        ctx.fill();
        // Fruit / leaf clusters inside canopy (classic red-on-green camouflage test)
        ctx.fillStyle = t.accent;
        for (let i = 0; i < 9; i++) {
            const a = (i / 9) * Math.PI * 2;
            const d = t.r * 0.48;
            ctx.beginPath();
            ctx.arc(t.x + Math.cos(a) * d, t.y - 12 + Math.sin(a) * d, 8.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    // Right half: simulated dashboard card with color-coded telemetry & bar chart
    const cardX = 418;
    const cardY = 34;
    const cardW = 314;
    const cardH = 412;
    ctx.fillStyle = "#1f1f1f";
    ctx.fillRect(cardX, cardY, cardW, cardH);
    ctx.strokeStyle = "#3a3a3a";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cardX, cardY, cardW, cardH);
    ctx.fillStyle = "#e5e5e5";
    ctx.font = "600 15px system-ui, sans-serif";
    ctx.fillText("Telemetry & Status Demo", cardX + 18, cardY + 32);
    // Status pills
    const pills = [
        { label: "CRITICAL", bg: "#9e3d35" },
        { label: "DEGRADED", bg: "#9c7c32" },
        { label: "NOMINAL", bg: "#4a7d48" },
    ];
    pills.forEach((pill, i) => {
        const px = cardX + 18 + i * 94;
        const py = cardY + 50;
        ctx.fillStyle = pill.bg;
        ctx.fillRect(px, py, 86, 28);
        ctx.fillStyle = "#f5f5f5";
        ctx.font = "700 10px system-ui, sans-serif";
        ctx.fillText(pill.label, px + 14, py + 18);
    });
    // Grouped bars (muddy red vs olive vs teal vs violet)
    const series = [
        { name: "Errors", color: "#a8493c", vals: [62, 85, 44, 72] },
        { name: "Success", color: "#5c8549", vals: [78, 52, 92, 64] },
        { name: "Latency", color: "#8c7a3b", vals: [48, 66, 58, 82] },
        { name: "Queued", color: "#527a9e", vals: [36, 48, 70, 54] },
    ];
    const chartTop = cardY + 116;
    const chartH = 190;
    ctx.strokeStyle = "#333333";
    for (let g = 0; g <= 4; g++) {
        const gy = chartTop + (chartH / 4) * g;
        ctx.beginPath();
        ctx.moveTo(cardX + 18, gy);
        ctx.lineTo(cardX + cardW - 18, gy);
        ctx.stroke();
    }
    for (let grp = 0; grp < 4; grp++) {
        const gx = cardX + 26 + grp * 68;
        series.forEach((s, si) => {
            const h = (s.vals[grp] / 100) * chartH;
            ctx.fillStyle = s.color;
            ctx.fillRect(gx + si * 14, chartTop + chartH - h, 11, h);
        });
    }
    // Legend
    series.forEach((s, i) => {
        const lx = cardX + 18 + (i % 2) * 142;
        const ly = cardY + 336 + Math.floor(i / 2) * 28;
        ctx.fillStyle = s.color;
        ctx.fillRect(lx, ly, 14, 14);
        ctx.fillStyle = "#d4d4d4";
        ctx.font = "500 12px system-ui, sans-serif";
        ctx.fillText(s.name, lx + 22, ly + 11);
    });
    return canvas;
}

var __decorate$2 = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
let ShaderPreview = class ShaderPreview extends i {
    constructor() {
        super(...arguments);
        this.tuning = { strength: 1, daltonizeMix: 0.4, gamutSoftness: 0.65 };
        this.sourceKind = "swatches";
        this.selectedPlateIdx = 0;
        this.revealNumber = false;
        this.split = 0.5;
        this.bypass = false;
        this.simulateCvd = false;
        this.webglError = "";
        this.uploadedImage = null;
        this.renderer = null;
        this.initializedSourceKind = false;
        this.dragging = false;
        this.swatchesCanvas = null;
        this.sceneCanvas = null;
    }
    static { this.styles = i$3 `
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    :host {
      display: block;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.5rem;
    }

    .top-bar {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    h2 {
      margin: 0;
      font-size: 1.35rem;
    }

    .tab-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    button,
    .upload-pill {
      font: inherit;
      font-size: 0.88rem;
      cursor: pointer;
      border-radius: var(--radius-sm);
      padding: 0.48rem 0.85rem;
      border: 1px solid var(--border-strong);
      background: var(--surface-elevated);
      color: var(--text);
      font-weight: 500;
    }

    button:hover,
    .upload-pill:hover {
      background: var(--border);
    }

    button.active,
    button.primary {
      background: var(--accent);
      color: var(--accent-text);
      border-color: var(--accent);
      font-weight: 600;
    }

    button.primary:hover,
    button.active:hover {
      opacity: 0.9;
      background: var(--accent);
    }

    .upload-pill {
      position: relative;
      display: inline-flex;
      align-items: center;
      overflow: hidden;
    }

    .upload-pill input {
      position: absolute;
      inset: 0;
      opacity: 0;
      cursor: pointer;
    }

    .layout {
      display: grid;
      grid-template-columns: minmax(0, 1.55fr) minmax(250px, 0.9fr);
      gap: 1.5rem;
      align-items: start;
    }

    @media (max-width: 840px) {
      .layout {
        grid-template-columns: 1fr;
      }
    }

    .viewport-wrap {
      position: relative;
      background: #141414;
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      overflow: hidden;
      user-select: none;
      touch-action: none;
      cursor: ew-resize;
    }

    canvas {
      display: block;
      width: 100%;
      height: auto;
    }

    .viewport-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.4rem 0.65rem;
      background: var(--surface-elevated);
      border-bottom: 1px solid var(--border);
    }

    .pill-label {
      font-size: 0.72rem;
      font-weight: 650;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
    }

    .viewport-toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
      justify-content: space-between;
      margin-top: 0.75rem;
    }

    .sub-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-top: 0.65rem;
      align-items: center;
    }

    .sub-pills button {
      font-size: 0.8rem;
      padding: 0.34rem 0.65rem;
    }

    .plate-meta {
      font-size: 0.82rem;
      color: var(--text-muted);
      margin-left: auto;
    }

    .controls-panel {
      background: var(--surface-elevated);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      padding: 1.1rem;
      display: flex;
      flex-direction: column;
      gap: 1.05rem;
    }

    .slider-group {
      display: flex;
      flex-direction: column;
      gap: 0.32rem;
    }

    .slider-head {
      display: flex;
      justify-content: space-between;
      font-size: 0.88rem;
      font-weight: 600;
    }

    .slider-desc {
      font-size: 0.78rem;
      color: var(--text-muted);
      margin: 0;
    }

    input[type="range"] {
      width: 100%;
      accent-color: var(--accent);
      cursor: pointer;
    }

    .checkbox-row {
      display: flex;
      gap: 0.55rem;
      align-items: flex-start;
      font-size: 0.84rem;
      color: var(--text-muted);
      cursor: pointer;
    }

    .checkbox-row input {
      margin-top: 0.2rem;
      accent-color: var(--accent);
    }

    .panel-footer {
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
      padding-top: 0.5rem;
      border-top: 1px solid var(--border);
    }

    .error-box {
      padding: 1.25rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-strong);
      background: var(--surface-elevated);
      color: var(--text);
    }
  `; }
    willUpdate(changed) {
        if (!this.initializedSourceKind && this.profile) {
            this.initializedSourceKind = true;
            if (this.profile.failedPlates.length > 0) {
                this.sourceKind = "plate";
            }
        }
        if (changed.has("profile")) {
            this.selectedPlateIdx = 0;
            this.revealNumber = false;
        }
    }
    firstUpdated() {
        this.initRenderer();
        this.uploadCurrentSource();
        this.drawFrame();
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this.renderer?.dispose();
        this.renderer = null;
    }
    updated(changed) {
        if (changed.has("profile") ||
            changed.has("sourceKind") ||
            changed.has("selectedPlateIdx") ||
            changed.has("uploadedImage")) {
            this.uploadCurrentSource();
        }
        this.drawFrame();
    }
    initRenderer() {
        if (!this.canvasEl || this.renderer)
            return;
        try {
            this.renderer = new WebGlPreviewRenderer(this.canvasEl);
        }
        catch (err) {
            this.webglError =
                err instanceof Error ? err.message : "Failed to initialize WebGL2.";
        }
    }
    getPreviewPlates() {
        if (this.profile && this.profile.failedPlates.length > 0) {
            return this.profile.failedPlates;
        }
        // Fallback sample plates when user passed all plates (normal vision)
        return [
            {
                id: "demo-deutan",
                index: 1,
                axis: "deutan",
                contrast: 0.52,
                polarity: 1,
                number: 74,
                seed: 7411,
                phase: "staircase",
            },
            {
                id: "demo-protan",
                index: 2,
                axis: "protan",
                contrast: 0.52,
                polarity: 1,
                number: 29,
                seed: 2911,
                phase: "staircase",
            },
        ];
    }
    uploadCurrentSource() {
        if (!this.renderer)
            return;
        if (this.sourceKind === "plate") {
            const plates = this.getPreviewPlates();
            const plate = plates[Math.min(this.selectedPlateIdx, plates.length - 1)];
            const canvas = renderIshiharaToCanvas({
                value: plate.number,
                axis: plate.axis,
                contrast: plate.contrast,
                polarity: plate.polarity,
                seed: plate.seed,
            }, 760, 480);
            this.renderer.setSource(canvas, canvas.width, canvas.height);
        }
        else if (this.sourceKind === "swatches") {
            if (!this.swatchesCanvas) {
                this.swatchesCanvas = createConfusionSwatchCanvas(760, 480);
            }
            this.renderer.setSource(this.swatchesCanvas, this.swatchesCanvas.width, this.swatchesCanvas.height);
        }
        else if (this.sourceKind === "scene") {
            if (!this.sceneCanvas) {
                this.sceneCanvas = createSampleSceneCanvas(760, 480);
            }
            this.renderer.setSource(this.sceneCanvas, this.sceneCanvas.width, this.sceneCanvas.height);
        }
        else if (this.sourceKind === "upload" && this.uploadedImage) {
            const img = this.uploadedImage;
            const maxW = 960;
            const scale = Math.min(1, maxW / Math.max(1, img.naturalWidth));
            const w = Math.max(1, Math.round(img.naturalWidth * scale));
            const h = Math.max(1, Math.round(img.naturalHeight * scale));
            this.renderer.setSource(img, w, h);
        }
    }
    drawFrame() {
        if (!this.renderer || !this.profile)
            return;
        this.renderer.render({
            severities: this.profile.severities,
            tuning: this.tuning,
            split: this.split,
            bypass: this.bypass,
            simulateCvd: this.simulateCvd,
        });
    }
    updateSplitFromPointer(e) {
        const target = e.currentTarget;
        const rect = target.getBoundingClientRect();
        const frac = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        this.split = frac;
    }
    onPointerDown(e) {
        this.dragging = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        this.updateSplitFromPointer(e);
    }
    onPointerMove(e) {
        if (!this.dragging)
            return;
        this.updateSplitFromPointer(e);
    }
    onPointerUp() {
        this.dragging = false;
    }
    emitTuning(next) {
        this.dispatchEvent(new CustomEvent("tuning-change", {
            detail: { tuning: next },
            bubbles: true,
            composed: true,
        }));
    }
    onSlider(key, value) {
        this.emitTuning({ ...this.tuning, [key]: value });
    }
    resetTuning() {
        if (!this.profile)
            return;
        this.emitTuning(getRecommendedTuning(this.profile.severities));
    }
    onUploadImage(e) {
        const input = e.target;
        const file = input.files?.[0];
        input.value = "";
        if (!file)
            return;
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            this.uploadedImage = img;
            this.sourceKind = "upload";
            URL.revokeObjectURL(url);
        };
        img.src = url;
    }
    goToExport() {
        this.dispatchEvent(new CustomEvent("navigate", {
            detail: { step: "export" },
            bubbles: true,
            composed: true,
        }));
    }
    render() {
        if (!this.profile)
            return A;
        const plates = this.getPreviewPlates();
        const activePlate = plates[Math.min(this.selectedPlateIdx, plates.length - 1)];
        return b `
      <section class="card">
        <div class="top-bar">
          <h2>Live WebGL2 Shader Preview &amp; Fine-Tuning</h2>
          <div class="tab-row">
            <button
              type="button"
              class=${this.sourceKind === "plate" ? "active" : ""}
              @click=${() => {
            this.sourceKind = "plate";
            this.revealNumber = false;
        }}
            >
              ${this.profile.failedPlates.length > 0
            ? "Missed Plates"
            : "Test Plates"}
            </button>
            <button
              type="button"
              class=${this.sourceKind === "swatches" ? "active" : ""}
              @click=${() => (this.sourceKind = "swatches")}
            >
              Confusion Swatches
            </button>
            <button
              type="button"
              class=${this.sourceKind === "scene" ? "active" : ""}
              @click=${() => (this.sourceKind = "scene")}
            >
              Scene &amp; UI
            </button>
            <label class="upload-pill">
              Upload Image
              <input
                type="file"
                accept="image/*"
                @change=${this.onUploadImage}
              />
            </label>
          </div>
        </div>

        <div class="layout">
          <div>
            ${this.webglError
            ? b `<div class="error-box">${this.webglError}</div>`
            : b `
                  <div
                    class="viewport-wrap"
                    @pointerdown=${this.onPointerDown}
                    @pointermove=${this.onPointerMove}
                    @pointerup=${this.onPointerUp}
                    @pointercancel=${this.onPointerUp}
                  >
                    <div class="viewport-header">
                      <span class="pill-label">
                        ${this.bypass || this.split >= 0.98
                ? "Original (Bypassed)"
                : this.split <= 0.02
                    ? "Corrected (100%)"
                    : "← Original"}
                      </span>
                      ${!this.bypass && this.split > 0.02 && this.split < 0.98
                ? b `<span class="pill-label">Corrected →</span>`
                : A}
                    </div>
                    <canvas width="760" height="480"></canvas>
                  </div>
                `}

            <div class="viewport-toolbar">
              <div class="tab-row">
                <button
                  type="button"
                  @click=${() => {
            this.bypass = false;
            this.split = 0.5;
        }}
                >
                  Split 50/50
                </button>
                <button
                  type="button"
                  @click=${() => {
            this.bypass = false;
            this.split = 0;
        }}
                >
                  Full Corrected
                </button>
                <button
                  type="button"
                  @pointerdown=${() => (this.bypass = true)}
                  @pointerup=${() => (this.bypass = false)}
                  @pointerleave=${() => (this.bypass = false)}
                >
                  Hold for Original
                </button>
              </div>
              <span style="font-size: 0.8rem; color: var(--text-muted)">
                Drag across image to slide split
              </span>
            </div>

            ${this.sourceKind === "plate"
            ? b `
                  <div class="sub-pills">
                    ${plates.map((pl, i) => b `
                        <button
                          type="button"
                          class=${i === this.selectedPlateIdx ? "active" : ""}
                          @click=${() => {
                this.selectedPlateIdx = i;
                this.revealNumber = false;
            }}
                        >
                          ${pl.axis} (${Math.round(pl.contrast * 100)}%)
                        </button>
                      `)}
                    <button
                      type="button"
                      @click=${() => (this.revealNumber = !this.revealNumber)}
                    >
                      ${this.revealNumber
                ? `Number: ${activePlate.number}`
                : "Reveal number"}
                    </button>
                  </div>
                `
            : A}
          </div>

          <aside class="controls-panel">
            <div class="slider-group">
              <div class="slider-head">
                <label for="s-strength">Correction Strength</label>
                <span>${Math.round(this.tuning.strength * 100)}%</span>
              </div>
              <input
                id="s-strength"
                type="range"
                min="0"
                max="1.5"
                step="0.02"
                .value=${String(this.tuning.strength)}
                @input=${(e) => this.onSlider("strength", Number(e.target.value))}
              />
              <p class="slider-desc">
                Overall amplitude of the calibrated color shift.
              </p>
            </div>

            <div class="slider-group">
              <div class="slider-head">
                <label for="s-dalton">Daltonization Mix</label>
                <span>${Math.round(this.tuning.daltonizeMix * 100)}%</span>
              </div>
              <input
                id="s-dalton"
                type="range"
                min="0"
                max="1"
                step="0.02"
                .value=${String(this.tuning.daltonizeMix)}
                @input=${(e) => this.onSlider("daltonizeMix", Number(e.target.value))}
              />
              <p class="slider-desc">
                0% = Pure OKLab hue/chroma separation (most natural). 100% =
                Strong Machado cross-axis Daltonization (best for severe CVD).
              </p>
            </div>

            <div class="slider-group">
              <div class="slider-head">
                <label for="s-gamut">Gamut Softness</label>
                <span>${Math.round(this.tuning.gamutSoftness * 100)}%</span>
              </div>
              <input
                id="s-gamut"
                type="range"
                min="0"
                max="1"
                step="0.05"
                .value=${String(this.tuning.gamutSoftness)}
                @input=${(e) => this.onSlider("gamutSoftness", Number(e.target.value))}
              />
              <p class="slider-desc">
                Smoothly compresses bright saturated colors back into sRGB
                without clipping.
              </p>
            </div>

            <label class="checkbox-row">
              <input
                type="checkbox"
                .checked=${this.simulateCvd}
                @change=${(e) => (this.simulateCvd = e.target.checked)}
              />
              <span>
                Simulate measured CVD view on top (helps normal-vision testers
                verify that hidden digits emerge on the right side)
              </span>
            </label>

            <div class="panel-footer">
              <button type="button" @click=${() => this.resetTuning()}>
                Reset to Calibrated Defaults
              </button>
              <button
                type="button"
                class="primary"
                @click=${() => this.goToExport()}
              >
                Continue to GLSL Export →
              </button>
            </div>
          </aside>
        </div>
      </section>
    `;
    }
};
__decorate$2([
    n({ attribute: false })
], ShaderPreview.prototype, "profile", void 0);
__decorate$2([
    n({ attribute: false })
], ShaderPreview.prototype, "tuning", void 0);
__decorate$2([
    e("canvas")
], ShaderPreview.prototype, "canvasEl", void 0);
__decorate$2([
    r()
], ShaderPreview.prototype, "sourceKind", void 0);
__decorate$2([
    r()
], ShaderPreview.prototype, "selectedPlateIdx", void 0);
__decorate$2([
    r()
], ShaderPreview.prototype, "revealNumber", void 0);
__decorate$2([
    r()
], ShaderPreview.prototype, "split", void 0);
__decorate$2([
    r()
], ShaderPreview.prototype, "bypass", void 0);
__decorate$2([
    r()
], ShaderPreview.prototype, "simulateCvd", void 0);
__decorate$2([
    r()
], ShaderPreview.prototype, "webglError", void 0);
__decorate$2([
    r()
], ShaderPreview.prototype, "uploadedImage", void 0);
ShaderPreview = __decorate$2([
    t("shader-preview")
], ShaderPreview);

var __decorate$1 = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
let ShaderExport = class ShaderExport extends i {
    constructor() {
        super(...arguments);
        this.tuning = { strength: 1, daltonizeMix: 0.4, gamutSoftness: 0.65 };
        this.target = "generic";
        this.copied = false;
        this.importStatus = "";
    }
    static { this.styles = i$3 `
    :host {
      display: block;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.5rem;
    }

    h2 {
      margin: 0 0 0.35rem;
      font-size: 1.35rem;
    }

    .lead {
      margin: 0 0 1.25rem;
      color: var(--text-muted);
      font-size: 0.94rem;
    }

    .target-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    button,
    .file-btn {
      font: inherit;
      font-size: 0.88rem;
      cursor: pointer;
      border-radius: var(--radius-sm);
      padding: 0.5rem 0.9rem;
      border: 1px solid var(--border-strong);
      background: var(--surface-elevated);
      color: var(--text);
      font-weight: 500;
    }

    button:hover,
    .file-btn:hover {
      background: var(--border);
    }

    button.active,
    button.primary {
      background: var(--accent);
      color: var(--accent-text);
      border-color: var(--accent);
      font-weight: 600;
    }

    button.active:hover,
    button.primary:hover {
      opacity: 0.9;
      background: var(--accent);
    }

    .file-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      overflow: hidden;
    }

    .file-btn input {
      position: absolute;
      inset: 0;
      opacity: 0;
      cursor: pointer;
    }

    .hint-box {
      padding: 0.85rem 1rem;
      border-radius: var(--radius-sm);
      background: var(--surface-elevated);
      border: 1px solid var(--border);
      margin-bottom: 1rem;
      font-size: 0.88rem;
    }

    .hint-box strong {
      display: block;
      margin-bottom: 0.2rem;
    }

    .hint-box span {
      color: var(--text-muted);
    }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.65rem;
    }

    .filename {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
        monospace;
      font-size: 0.84rem;
      color: var(--text-muted);
    }

    .btn-group {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    pre {
      margin: 0;
      padding: 1rem 1.15rem;
      border-radius: var(--radius-sm);
      background: var(--bg);
      border: 1px solid var(--border);
      overflow: auto;
      max-height: 440px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
        monospace;
      font-size: 0.8rem;
      line-height: 1.5;
      tab-size: 4;
    }

    .profile-section {
      margin-top: 1.5rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--border);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
    }

    .profile-section p {
      margin: 0;
      font-size: 0.88rem;
      color: var(--text-muted);
    }

    .status-msg {
      margin-top: 0.75rem;
      font-size: 0.86rem;
      color: var(--text-muted);
    }
  `; }
    selectTarget(target) {
        this.copied = false;
        this.dispatchEvent(new CustomEvent("target-change", {
            detail: { target },
            bubbles: true,
            composed: true,
        }));
    }
    getCurrentShader() {
        if (!this.profile)
            return "";
        return generateGlslShader({
            severities: this.profile.severities,
            tuning: this.tuning,
            target: this.target,
            classificationLabel: this.profile.classification,
        });
    }
    getTargetMeta() {
        return (SHADER_TARGETS.find((t) => t.id === this.target) ?? SHADER_TARGETS[0]);
    }
    async copyShader() {
        const code = this.getCurrentShader();
        try {
            await navigator.clipboard.writeText(code);
            this.copied = true;
            setTimeout(() => {
                this.copied = false;
            }, 2000);
        }
        catch {
            this.importStatus = "Clipboard access unavailable; use Download .glsl instead.";
        }
    }
    downloadText(filename, content, mime = "text/plain") {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    }
    downloadShader() {
        const meta = this.getTargetMeta();
        this.downloadText(meta.filename, this.getCurrentShader(), "text/plain");
    }
    downloadProfileJson() {
        if (!this.profile)
            return;
        const payload = JSON.stringify({ ...this.profile, tuning: this.tuning }, null, 2);
        this.downloadText(`colorfix-profile-${this.profile.classification}.json`, payload, "application/json");
    }
    async importProfileJson(e) {
        const input = e.target;
        const file = input.files?.[0];
        input.value = "";
        if (!file)
            return;
        try {
            const text = await file.text();
            const profile = parseVisionProfileJson(text);
            this.importStatus = `Loaded ${profile.classification} profile.`;
            this.dispatchEvent(new CustomEvent("profile-import", {
                detail: { profile },
                bubbles: true,
                composed: true,
            }));
        }
        catch (err) {
            this.importStatus =
                err instanceof Error ? err.message : "Failed to parse profile JSON.";
        }
    }
    render() {
        if (!this.profile)
            return A;
        const meta = this.getTargetMeta();
        const code = this.getCurrentShader();
        return b `
      <section class="card">
        <h2>Export Personalized GLSL Shader</h2>
        <p class="lead">
          Your calibrated constants and Machado simulation matrix are baked
          directly into a self-contained linear-light shader. Choose a target
          runtime below.
        </p>

        <div class="target-row" role="tablist" aria-label="Shader export targets">
          ${SHADER_TARGETS.map((t) => b `
              <button
                type="button"
                role="tab"
                aria-selected=${t.id === this.target ? "true" : "false"}
                class=${t.id === this.target ? "active" : ""}
                @click=${() => this.selectTarget(t.id)}
              >
                ${t.label}
              </button>
            `)}
        </div>

        <div class="hint-box">
          <strong>${meta.summary}</strong>
          <span>${meta.usageHint}</span>
        </div>

        <div class="toolbar">
          <span class="filename">${meta.filename}</span>
          <div class="btn-group">
            <button type="button" @click=${() => this.copyShader()}>
              ${this.copied ? "Copied!" : "Copy GLSL"}
            </button>
            <button
              type="button"
              class="primary"
              @click=${() => this.downloadShader()}
            >
              Download .glsl
            </button>
          </div>
        </div>

        <pre><code>${code}</code></pre>

        <div class="profile-section">
          <p>
            Save your calibration profile to re-tune or export for another
            target later without retaking the test.
          </p>
          <div class="btn-group">
            <button type="button" @click=${() => this.downloadProfileJson()}>
              Export Profile JSON
            </button>
            <label class="file-btn">
              Import Profile JSON
              <input
                type="file"
                accept=".json,application/json"
                @change=${this.importProfileJson}
              />
            </label>
          </div>
        </div>

        ${this.importStatus
            ? b `<div class="status-msg">${this.importStatus}</div>`
            : A}
      </section>
    `;
    }
};
__decorate$1([
    n({ attribute: false })
], ShaderExport.prototype, "profile", void 0);
__decorate$1([
    n({ attribute: false })
], ShaderExport.prototype, "tuning", void 0);
__decorate$1([
    n({ type: String })
], ShaderExport.prototype, "target", void 0);
__decorate$1([
    r()
], ShaderExport.prototype, "copied", void 0);
__decorate$1([
    r()
], ShaderExport.prototype, "importStatus", void 0);
ShaderExport = __decorate$1([
    t("shader-export")
], ShaderExport);

var __decorate = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
const STORAGE_KEY = "colorfix-ng:state:v1";
const STEPS = [
    { id: "test", label: "1. Calibrate" },
    { id: "profile", label: "2. Profile" },
    { id: "preview", label: "3. Preview & Tune" },
    { id: "export", label: "4. Export GLSL" },
];
let AppRoot = class AppRoot extends i {
    constructor() {
        super(...arguments);
        this.step = "test";
        this.profile = null;
        this.tuning = {
            strength: 1,
            daltonizeMix: 0.4,
            gamutSoftness: 0.65,
        };
        this.target = "generic";
    }
    static { this.styles = i$3 `
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    :host {
      display: block;
      max-width: 1080px;
      margin: 0 auto;
      padding: 1.75rem 1.25rem 3rem;
    }

    header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .brand h1 {
      margin: 0 0 0.15rem;
      font-size: 1.65rem;
      letter-spacing: -0.02em;
    }

    .brand p {
      margin: 0;
      font-size: 0.92rem;
      color: var(--text-muted);
    }

    .stepper {
      --chev: 12px;
      display: flex;
      flex-wrap: nowrap;
      align-items: stretch;
      overflow-x: auto;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--border);
    }

    .step-btn {
      position: relative;
      flex: 0 0 auto;
      font: inherit;
      font-size: 0.88rem;
      line-height: 1.2;
      white-space: nowrap;
      border: 0;
      padding: 0.58rem calc(1.15rem + var(--chev)) 0.58rem
        calc(0.95rem + var(--chev));
      margin-left: -9px;
      background: var(--surface-elevated);
      color: var(--text-muted);
      cursor: pointer;
      font-weight: 500;
      clip-path: polygon(
        0 0,
        calc(100% - var(--chev)) 0,
        100% 50%,
        calc(100% - var(--chev)) 100%,
        0 100%,
        var(--chev) 50%
      );
      transition: background 0.12s ease, color 0.12s ease, opacity 0.12s ease;
    }

    .step-btn:first-child {
      margin-left: 0;
      padding-left: 1.05rem;
      border-radius: 6px 0 0 6px;
      clip-path: polygon(
        0 0,
        calc(100% - var(--chev)) 0,
        100% 50%,
        calc(100% - var(--chev)) 100%,
        0 100%
      );
    }

    .step-btn.completed {
      color: var(--text);
    }

    .step-btn:hover:not(:disabled):not(.active) {
      background: var(--border);
      color: var(--text);
    }

    .step-btn.active,
    .step-btn.active:hover {
      background: var(--accent);
      color: var(--accent-text);
      font-weight: 650;
    }

    .step-btn.active:hover {
      opacity: 0.92;
    }

    .step-btn:focus-visible {
      outline: none;
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .step-btn:disabled {
      opacity: 0.42;
      cursor: not-allowed;
    }

    .reset-btn {
      font: inherit;
      font-size: 0.82rem;
      padding: 0.4rem 0.75rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border);
      background: transparent;
      color: var(--text-muted);
      cursor: pointer;
    }

    .reset-btn:hover {
      color: var(--text);
      border-color: var(--border-strong);
    }
  `; }
    connectedCallback() {
        super.connectedCallback();
        this.restoreState();
    }
    restoreState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw)
                return;
            const parsed = JSON.parse(raw);
            if (!parsed.profile)
                return;
            const validProfile = parseVisionProfileJson(JSON.stringify(parsed.profile));
            this.profile = validProfile;
            this.tuning =
                parsed.tuning ?? getRecommendedTuning(validProfile.severities);
            this.target = parsed.target ?? "generic";
        }
        catch {
            // Ignore corrupt persisted state
        }
    }
    persistState() {
        if (!this.profile)
            return;
        try {
            const payload = {
                profile: this.profile,
                tuning: this.tuning,
                target: this.target,
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        }
        catch {
            // Ignore storage quota errors
        }
    }
    handleProfileReady(profile) {
        this.profile = profile;
        this.tuning = getRecommendedTuning(profile.severities);
        this.step = "profile";
        this.persistState();
    }
    handleTestComplete(e) {
        this.handleProfileReady(e.detail.profile);
    }
    handleNavigate(e) {
        const next = e.detail.step;
        if (next !== "test" && !this.profile)
            return;
        this.step = next;
    }
    handleTuningChange(e) {
        this.tuning = e.detail.tuning;
        this.persistState();
    }
    handleTargetChange(e) {
        this.target = e.detail.target;
        this.persistState();
    }
    clearSaved() {
        localStorage.removeItem(STORAGE_KEY);
        this.profile = null;
        this.step = "test";
    }
    render() {
        return b `
      <header>
        <div class="brand">
          <h1>colorfix-ng</h1>
          <p>
            Screen-calibrated color-vision testing &amp; GLSL accessibility
            shader generator
          </p>
        </div>
        ${this.profile
            ? b `
              <button
                type="button"
                class="reset-btn"
                @click=${() => this.clearSaved()}
              >
                Clear Saved Profile
              </button>
            `
            : ""}
      </header>

      <nav class="stepper" aria-label="Calibration steps">
        ${(() => {
            const activeIdx = STEPS.findIndex((item) => item.id === this.step);
            return STEPS.map((s, idx) => {
                const disabled = s.id !== "test" && !this.profile;
                const isActive = this.step === s.id;
                const isCompleted = !isActive && idx < activeIdx && !disabled;
                return b `
              <button
                type="button"
                class="step-btn ${isActive ? "active" : ""} ${isCompleted
                    ? "completed"
                    : ""}"
                aria-current=${isActive ? "step" : "false"}
                ?disabled=${disabled}
                @click=${() => (this.step = s.id)}
              >
                ${s.label}
              </button>
            `;
            });
        })()}
      </nav>

      <main
        @test-complete=${this.handleTestComplete}
        @profile-import=${this.handleTestComplete}
        @navigate=${this.handleNavigate}
        @tuning-change=${this.handleTuningChange}
        @target-change=${this.handleTargetChange}
      >
        ${this.renderCurrentStep()}
      </main>
    `;
    }
    renderCurrentStep() {
        if (this.step === "profile" && this.profile) {
            return b `
        <profile-summary .profile=${this.profile}></profile-summary>
      `;
        }
        if (this.step === "preview" && this.profile) {
            return b `
        <shader-preview
          .profile=${this.profile}
          .tuning=${this.tuning}
        ></shader-preview>
      `;
        }
        if (this.step === "export" && this.profile) {
            return b `
        <shader-export
          .profile=${this.profile}
          .tuning=${this.tuning}
          .target=${this.target}
        ></shader-export>
      `;
        }
        return b `<test-runner></test-runner>`;
    }
};
__decorate([
    r()
], AppRoot.prototype, "step", void 0);
__decorate([
    r()
], AppRoot.prototype, "profile", void 0);
__decorate([
    r()
], AppRoot.prototype, "tuning", void 0);
__decorate([
    r()
], AppRoot.prototype, "target", void 0);
AppRoot = __decorate([
    t("app-root")
], AppRoot);
//# sourceMappingURL=main.js.map
