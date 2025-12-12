const Ld=function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerpolicy&&(r.referrerPolicy=s.referrerpolicy),s.crossorigin==="use-credentials"?r.credentials="include":s.crossorigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}};Ld();function Gt(){}const zf=n=>n;function Et(n,e){for(const t in e)n[t]=e[t];return n}function Bf(n){return n()}function Tl(){return Object.create(null)}function Lt(n){n.forEach(Bf)}function Hs(n){return typeof n=="function"}function mt(n,e){return n!=n?e==e:n!==e||n&&typeof n=="object"||typeof n=="function"}function Rd(n){return Object.keys(n).length===0}function nl(n,...e){if(n==null)return Gt;const t=n.subscribe(...e);return t.unsubscribe?()=>t.unsubscribe():t}function es(n){let e;return nl(n,t=>e=t)(),e}function Xe(n,e,t){n.$$.on_destroy.push(nl(e,t))}function jt(n,e,t,i){if(n){const s=Gf(n,e,t,i);return n[0](s)}}function Gf(n,e,t,i){return n[1]&&i?Et(t.ctx.slice(),n[1](i(e))):t.ctx}function Xt(n,e,t,i){if(n[2]&&i){const s=n[2](i(t));if(e.dirty===void 0)return s;if(typeof s=="object"){const r=[],o=Math.max(e.dirty.length,s.length);for(let a=0;a<o;a+=1)r[a]=e.dirty[a]|s[a];return r}return e.dirty|s}return e.dirty}function qt(n,e,t,i,s,r){if(s){const o=Gf(e,t,i,r);n.p(o,s)}}function Yt(n){if(n.ctx.length>32){const e=[],t=n.ctx.length/32;for(let i=0;i<t;i++)e[i]=-1;return e}return-1}function mn(n){const e={};for(const t in n)t[0]!=="$"&&(e[t]=n[t]);return e}function fo(n,e){const t={};e=new Set(e);for(const i in n)!e.has(i)&&i[0]!=="$"&&(t[i]=n[i]);return t}function Cl(n){return n==null?"":n}function Jt(n,e,t){return n.set(t),e}function Dd(n){return n&&Hs(n.destroy)?n.destroy:Gt}function Pl(n){const e=typeof n=="string"&&n.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);return e?[parseFloat(e[1]),e[2]||"px"]:[n,"px"]}const Hf=typeof window!="undefined";let Vf=Hf?()=>window.performance.now():()=>Date.now(),il=Hf?n=>requestAnimationFrame(n):Gt;const Cs=new Set;function Wf(n){Cs.forEach(e=>{e.c(n)||(Cs.delete(e),e.f())}),Cs.size!==0&&il(Wf)}function jf(n){let e;return Cs.size===0&&il(Wf),{promise:new Promise(t=>{Cs.add(e={c:n,f:t})}),abort(){Cs.delete(e)}}}function S(n,e){n.appendChild(e)}function Xf(n){if(!n)return document;const e=n.getRootNode?n.getRootNode():n.ownerDocument;return e&&e.host?e:n.ownerDocument}function Id(n){const e=N("style");return kd(Xf(n),e),e.sheet}function kd(n,e){return S(n.head||n,e),e.sheet}function ve(n,e,t){n.insertBefore(e,t||null)}function ge(n){n.parentNode&&n.parentNode.removeChild(n)}function si(n,e){for(let t=0;t<n.length;t+=1)n[t]&&n[t].d(e)}function N(n){return document.createElement(n)}function qf(n){return document.createElementNS("http://www.w3.org/2000/svg",n)}function ce(n){return document.createTextNode(n)}function j(){return ce(" ")}function ri(){return ce("")}function Se(n,e,t,i){return n.addEventListener(e,t,i),()=>n.removeEventListener(e,t,i)}function I(n,e,t){t==null?n.removeAttribute(e):n.getAttribute(e)!==t&&n.setAttribute(e,t)}function ho(n,e){for(const t in e)I(n,t,e[t])}function Ps(n,e,t){e in n?n[e]=typeof n[e]=="boolean"&&t===""?!0:t:I(n,e,t)}function Qi(n){return n===""?null:+n}function Ud(n){return Array.from(n.childNodes)}function me(n,e){e=""+e,n.data!==e&&(n.data=e)}function bn(n,e){n.value=e==null?"":e}function Le(n,e,t,i){t==null?n.style.removeProperty(e):n.style.setProperty(e,t,i?"important":"")}let Pr;function Nd(){if(Pr===void 0){Pr=!1;try{typeof window!="undefined"&&window.parent&&window.parent.document}catch{Pr=!0}}return Pr}function Od(n,e){getComputedStyle(n).position==="static"&&(n.style.position="relative");const i=N("iframe");i.setAttribute("style","display: block; position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; border: 0; opacity: 0; pointer-events: none; z-index: -1;"),i.setAttribute("aria-hidden","true"),i.tabIndex=-1;const s=Nd();let r;return s?(i.src="data:text/html,<script>onresize=function(){parent.postMessage(0,'*')}<\/script>",r=Se(window,"message",o=>{o.source===i.contentWindow&&e()})):(i.src="about:blank",i.onload=()=>{r=Se(i.contentWindow,"resize",e),e()}),S(n,i),()=>{(s||r&&i.contentWindow)&&r(),ge(i)}}function Li(n,e,t){n.classList[t?"add":"remove"](e)}function Yf(n,e,{bubbles:t=!1,cancelable:i=!1}={}){const s=document.createEvent("CustomEvent");return s.initCustomEvent(n,t,i,e),s}const po=new Map;let mo=0;function Fd(n){let e=5381,t=n.length;for(;t--;)e=(e<<5)-e^n.charCodeAt(t);return e>>>0}function zd(n,e){const t={stylesheet:Id(e),rules:{}};return po.set(n,t),t}function ka(n,e,t,i,s,r,o,a=0){const l=16.666/i;let c=`{
`;for(let m=0;m<=1;m+=l){const d=e+(t-e)*r(m);c+=m*100+`%{${o(d,1-d)}}
`}const f=c+`100% {${o(t,1-t)}}
}`,h=`__svelte_${Fd(f)}_${a}`,u=Xf(n),{stylesheet:p,rules:g}=po.get(u)||zd(u,n);g[h]||(g[h]=!0,p.insertRule(`@keyframes ${h} ${f}`,p.cssRules.length));const _=n.style.animation||"";return n.style.animation=`${_?`${_}, `:""}${h} ${i}ms linear ${s}ms 1 both`,mo+=1,h}function Ua(n,e){const t=(n.style.animation||"").split(", "),i=t.filter(e?r=>r.indexOf(e)<0:r=>r.indexOf("__svelte")===-1),s=t.length-i.length;s&&(n.style.animation=i.join(", "),mo-=s,mo||Bd())}function Bd(){il(()=>{mo||(po.forEach(n=>{const{ownerNode:e}=n.stylesheet;e&&ge(e)}),po.clear())})}let br;function mr(n){br=n}function Vs(){if(!br)throw new Error("Function called outside component initialization");return br}function So(n){Vs().$$.on_mount.push(n)}function Tt(n){Vs().$$.on_destroy.push(n)}function wo(){const n=Vs();return(e,t,{cancelable:i=!1}={})=>{const s=n.$$.callbacks[e];if(s){const r=Yf(e,t,{cancelable:i});return s.slice().forEach(o=>{o.call(n,r)}),!r.defaultPrevented}return!0}}function Hn(n,e){return Vs().$$.context.set(n,e),e}function ii(n){return Vs().$$.context.get(n)}function Us(n,e){const t=n.$$.callbacks[e.type];t&&t.slice().forEach(i=>i.call(this,e))}const ws=[],Xn=[];let Ls=[];const Na=[],Zf=Promise.resolve();let Oa=!1;function Kf(){Oa||(Oa=!0,Zf.then(Qf))}function Ji(){return Kf(),Zf}function Ln(n){Ls.push(n)}function xo(n){Na.push(n)}const Go=new Set;let ns=0;function Qf(){if(ns!==0)return;const n=br;do{try{for(;ns<ws.length;){const e=ws[ns];ns++,mr(e),Gd(e.$$)}}catch(e){throw ws.length=0,ns=0,e}for(mr(null),ws.length=0,ns=0;Xn.length;)Xn.pop()();for(let e=0;e<Ls.length;e+=1){const t=Ls[e];Go.has(t)||(Go.add(t),t())}Ls.length=0}while(ws.length);for(;Na.length;)Na.pop()();Oa=!1,Go.clear(),mr(n)}function Gd(n){if(n.fragment!==null){n.update(),Lt(n.before_update);const e=n.dirty;n.dirty=[-1],n.fragment&&n.fragment.p(n.ctx,e),n.after_update.forEach(Ln)}}function Hd(n){const e=[],t=[];Ls.forEach(i=>n.indexOf(i)===-1?e.push(i):t.push(i)),t.forEach(i=>i()),Ls=e}let nr;function Jf(){return nr||(nr=Promise.resolve(),nr.then(()=>{nr=null})),nr}function gr(n,e,t){n.dispatchEvent(Yf(`${e?"intro":"outro"}${t}`))}const oo=new Set;let _i;function dn(){_i={r:0,c:[],p:_i}}function pn(){_i.r||Lt(_i.c),_i=_i.p}function de(n,e){n&&n.i&&(oo.delete(n),n.i(e))}function ye(n,e,t,i){if(n&&n.o){if(oo.has(n))return;oo.add(n),_i.c.push(()=>{oo.delete(n),i&&(t&&n.d(1),i())}),n.o(e)}else i&&i()}const $f={duration:0};function Vd(n,e,t){const i={direction:"in"};let s=e(n,t,i),r=!1,o,a,l=0;function c(){o&&Ua(n,o)}function f(){const{delay:u=0,duration:p=300,easing:g=zf,tick:_=Gt,css:m}=s||$f;m&&(o=ka(n,0,1,p,u,g,m,l++)),_(0,1);const d=Vf()+u,v=d+p;a&&a.abort(),r=!0,Ln(()=>gr(n,!0,"start")),a=jf(y=>{if(r){if(y>=v)return _(1,0),gr(n,!0,"end"),c(),r=!1;if(y>=d){const M=g((y-d)/p);_(M,1-M)}}return r})}let h=!1;return{start(){h||(h=!0,Ua(n),Hs(s)?(s=s(i),Jf().then(f)):f())},invalidate(){h=!1},end(){r&&(c(),r=!1)}}}function In(n,e,t,i){const s={direction:"both"};let r=e(n,t,s),o=i?0:1,a=null,l=null,c=null;function f(){c&&Ua(n,c)}function h(p,g){const _=p.b-o;return g*=Math.abs(_),{a:o,b:p.b,d:_,duration:g,start:p.start,end:p.start+g,group:p.group}}function u(p){const{delay:g=0,duration:_=300,easing:m=zf,tick:d=Gt,css:v}=r||$f,y={start:Vf()+g,b:p};p||(y.group=_i,_i.r+=1),a||l?l=y:(v&&(f(),c=ka(n,o,p,_,g,m,v)),p&&d(0,1),a=h(y,_),Ln(()=>gr(n,p,"start")),jf(M=>{if(l&&M>l.start&&(a=h(l,_),l=null,gr(n,a.b,"start"),v&&(f(),c=ka(n,o,a.b,a.duration,0,m,r.css))),a){if(M>=a.end)d(o=a.b,1-o),gr(n,a.b,"end"),l||(a.b?f():--a.group.r||Lt(a.group.c)),a=null;else if(M>=a.start){const E=M-a.start;o=a.a+a.d*m(E/a.duration),d(o,1-o)}}return!!(a||l)}))}return{run(p){Hs(r)?Jf().then(()=>{r=r(s),u(p)}):u(p)},end(){f(),a=l=null}}}function Wd(n,e){ye(n,1,1,()=>{e.delete(n.key)})}function jd(n,e,t,i,s,r,o,a,l,c,f,h){let u=n.length,p=r.length,g=u;const _={};for(;g--;)_[n[g].key]=g;const m=[],d=new Map,v=new Map,y=[];for(g=p;g--;){const T=h(s,r,g),x=t(T);let w=o.get(x);w?i&&y.push(()=>w.p(T,e)):(w=c(x,T),w.c()),d.set(x,m[g]=w),x in _&&v.set(x,Math.abs(g-_[x]))}const M=new Set,E=new Set;function A(T){de(T,1),T.m(a,f),o.set(T.key,T),f=T.first,p--}for(;u&&p;){const T=m[p-1],x=n[u-1],w=T.key,b=x.key;T===x?(f=T.first,u--,p--):d.has(b)?!o.has(w)||M.has(w)?A(T):E.has(b)?u--:v.get(w)>v.get(b)?(E.add(w),A(T)):(M.add(b),u--):(l(x,o),u--)}for(;u--;){const T=n[u];d.has(T.key)||l(T,o)}for(;p;)A(m[p-1]);return Lt(y),m}function ki(n,e){const t={},i={},s={$$scope:1};let r=n.length;for(;r--;){const o=n[r],a=e[r];if(a){for(const l in o)l in a||(i[l]=1);for(const l in a)s[l]||(t[l]=a[l],s[l]=1);n[r]=a}else for(const l in o)s[l]=1}for(const o in i)o in t||(t[o]=void 0);return t}function Ws(n){return typeof n=="object"&&n!==null?n:{}}function Eo(n,e,t){const i=n.$$.props[e];i!==void 0&&(n.$$.bound[i]=t,t(n.$$.ctx[i]))}function $e(n){n&&n.c()}function Ke(n,e,t,i){const{fragment:s,after_update:r}=n.$$;s&&s.m(e,t),i||Ln(()=>{const o=n.$$.on_mount.map(Bf).filter(Hs);n.$$.on_destroy?n.$$.on_destroy.push(...o):Lt(o),n.$$.on_mount=[]}),r.forEach(Ln)}function Qe(n,e){const t=n.$$;t.fragment!==null&&(Hd(t.after_update),Lt(t.on_destroy),t.fragment&&t.fragment.d(e),t.on_destroy=t.fragment=null,t.ctx=[])}function Xd(n,e){n.$$.dirty[0]===-1&&(ws.push(n),Kf(),n.$$.dirty.fill(0)),n.$$.dirty[e/31|0]|=1<<e%31}function vt(n,e,t,i,s,r,o,a=[-1]){const l=br;mr(n);const c=n.$$={fragment:null,ctx:[],props:r,update:Gt,not_equal:s,bound:Tl(),on_mount:[],on_destroy:[],on_disconnect:[],before_update:[],after_update:[],context:new Map(e.context||(l?l.$$.context:[])),callbacks:Tl(),dirty:a,skip_bound:!1,root:e.target||l.$$.root};o&&o(c.root);let f=!1;if(c.ctx=t?t(n,e.props||{},(h,u,...p)=>{const g=p.length?p[0]:u;return c.ctx&&s(c.ctx[h],c.ctx[h]=g)&&(!c.skip_bound&&c.bound[h]&&c.bound[h](g),f&&Xd(n,h)),u}):[],c.update(),f=!0,Lt(c.before_update),c.fragment=i?i(c.ctx):!1,e.target){if(e.hydrate){const h=Ud(e.target);c.fragment&&c.fragment.l(h),h.forEach(ge)}else c.fragment&&c.fragment.c();e.intro&&de(n.$$.fragment),Ke(n,e.target,e.anchor,e.customElement),Qf()}mr(l)}class bt{$destroy(){Qe(this,1),this.$destroy=Gt}$on(e,t){if(!Hs(t))return Gt;const i=this.$$.callbacks[e]||(this.$$.callbacks[e]=[]);return i.push(t),()=>{const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}$set(e){this.$$set&&!Rd(e)&&(this.$$.skip_bound=!0,this.$$set(e),this.$$.skip_bound=!1)}}const{min:qd,max:Yd}=Math;var Zi=(n,e=0,t=1)=>qd(Yd(e,n),t),sl=n=>{n._clipped=!1,n._unclipped=n.slice(0);for(let e=0;e<=3;e++)e<3?((n[e]<0||n[e]>255)&&(n._clipped=!0),n[e]=Zi(n[e],0,255)):e===3&&(n[e]=Zi(n[e],0,1));return n};const eh={};for(let n of["Boolean","Number","String","Function","Array","Date","RegExp","Undefined","Null"])eh[`[object ${n}]`]=n.toLowerCase();function ut(n){return eh[Object.prototype.toString.call(n)]||"object"}var tt=(n,e=null)=>n.length>=3?Array.prototype.slice.call(n):ut(n[0])=="object"&&e?e.split("").filter(t=>n[0][t]!==void 0).map(t=>n[0][t]):n[0].slice(0),js=n=>{if(n.length<2)return null;const e=n.length-1;return ut(n[e])=="string"?n[e].toLowerCase():null};const{PI:Ao,min:th,max:nh}=Math,Un=n=>Math.round(n*100)/100,Fa=n=>Math.round(n*100)/100,gi=Ao*2,Ho=Ao/3,Zd=Ao/180,Kd=180/Ao;function ih(n){return[...n.slice(0,3).reverse(),...n.slice(3)]}var et={format:{},autodetect:[]};class we{constructor(...e){const t=this;if(ut(e[0])==="object"&&e[0].constructor&&e[0].constructor===this.constructor)return e[0];let i=js(e),s=!1;if(!i){s=!0,et.sorted||(et.autodetect=et.autodetect.sort((r,o)=>o.p-r.p),et.sorted=!0);for(let r of et.autodetect)if(i=r.test(...e),i)break}if(et.format[i]){const r=et.format[i].apply(null,s?e:e.slice(0,-1));t._rgb=sl(r)}else throw new Error("unknown format: "+e);t._rgb.length===3&&t._rgb.push(1)}toString(){return ut(this.hex)=="function"?this.hex():`[${this._rgb.join(",")}]`}}const Qd="3.1.2",ht=(...n)=>new we(...n);ht.version=Qd;const Ns={aliceblue:"#f0f8ff",antiquewhite:"#faebd7",aqua:"#00ffff",aquamarine:"#7fffd4",azure:"#f0ffff",beige:"#f5f5dc",bisque:"#ffe4c4",black:"#000000",blanchedalmond:"#ffebcd",blue:"#0000ff",blueviolet:"#8a2be2",brown:"#a52a2a",burlywood:"#deb887",cadetblue:"#5f9ea0",chartreuse:"#7fff00",chocolate:"#d2691e",coral:"#ff7f50",cornflowerblue:"#6495ed",cornsilk:"#fff8dc",crimson:"#dc143c",cyan:"#00ffff",darkblue:"#00008b",darkcyan:"#008b8b",darkgoldenrod:"#b8860b",darkgray:"#a9a9a9",darkgreen:"#006400",darkgrey:"#a9a9a9",darkkhaki:"#bdb76b",darkmagenta:"#8b008b",darkolivegreen:"#556b2f",darkorange:"#ff8c00",darkorchid:"#9932cc",darkred:"#8b0000",darksalmon:"#e9967a",darkseagreen:"#8fbc8f",darkslateblue:"#483d8b",darkslategray:"#2f4f4f",darkslategrey:"#2f4f4f",darkturquoise:"#00ced1",darkviolet:"#9400d3",deeppink:"#ff1493",deepskyblue:"#00bfff",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1e90ff",firebrick:"#b22222",floralwhite:"#fffaf0",forestgreen:"#228b22",fuchsia:"#ff00ff",gainsboro:"#dcdcdc",ghostwhite:"#f8f8ff",gold:"#ffd700",goldenrod:"#daa520",gray:"#808080",green:"#008000",greenyellow:"#adff2f",grey:"#808080",honeydew:"#f0fff0",hotpink:"#ff69b4",indianred:"#cd5c5c",indigo:"#4b0082",ivory:"#fffff0",khaki:"#f0e68c",laserlemon:"#ffff54",lavender:"#e6e6fa",lavenderblush:"#fff0f5",lawngreen:"#7cfc00",lemonchiffon:"#fffacd",lightblue:"#add8e6",lightcoral:"#f08080",lightcyan:"#e0ffff",lightgoldenrod:"#fafad2",lightgoldenrodyellow:"#fafad2",lightgray:"#d3d3d3",lightgreen:"#90ee90",lightgrey:"#d3d3d3",lightpink:"#ffb6c1",lightsalmon:"#ffa07a",lightseagreen:"#20b2aa",lightskyblue:"#87cefa",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#b0c4de",lightyellow:"#ffffe0",lime:"#00ff00",limegreen:"#32cd32",linen:"#faf0e6",magenta:"#ff00ff",maroon:"#800000",maroon2:"#7f0000",maroon3:"#b03060",mediumaquamarine:"#66cdaa",mediumblue:"#0000cd",mediumorchid:"#ba55d3",mediumpurple:"#9370db",mediumseagreen:"#3cb371",mediumslateblue:"#7b68ee",mediumspringgreen:"#00fa9a",mediumturquoise:"#48d1cc",mediumvioletred:"#c71585",midnightblue:"#191970",mintcream:"#f5fffa",mistyrose:"#ffe4e1",moccasin:"#ffe4b5",navajowhite:"#ffdead",navy:"#000080",oldlace:"#fdf5e6",olive:"#808000",olivedrab:"#6b8e23",orange:"#ffa500",orangered:"#ff4500",orchid:"#da70d6",palegoldenrod:"#eee8aa",palegreen:"#98fb98",paleturquoise:"#afeeee",palevioletred:"#db7093",papayawhip:"#ffefd5",peachpuff:"#ffdab9",peru:"#cd853f",pink:"#ffc0cb",plum:"#dda0dd",powderblue:"#b0e0e6",purple:"#800080",purple2:"#7f007f",purple3:"#a020f0",rebeccapurple:"#663399",red:"#ff0000",rosybrown:"#bc8f8f",royalblue:"#4169e1",saddlebrown:"#8b4513",salmon:"#fa8072",sandybrown:"#f4a460",seagreen:"#2e8b57",seashell:"#fff5ee",sienna:"#a0522d",silver:"#c0c0c0",skyblue:"#87ceeb",slateblue:"#6a5acd",slategray:"#708090",slategrey:"#708090",snow:"#fffafa",springgreen:"#00ff7f",steelblue:"#4682b4",tan:"#d2b48c",teal:"#008080",thistle:"#d8bfd8",tomato:"#ff6347",turquoise:"#40e0d0",violet:"#ee82ee",wheat:"#f5deb3",white:"#ffffff",whitesmoke:"#f5f5f5",yellow:"#ffff00",yellowgreen:"#9acd32"},Jd=/^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,$d=/^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/,sh=n=>{if(n.match(Jd)){(n.length===4||n.length===7)&&(n=n.substr(1)),n.length===3&&(n=n.split(""),n=n[0]+n[0]+n[1]+n[1]+n[2]+n[2]);const e=parseInt(n,16),t=e>>16,i=e>>8&255,s=e&255;return[t,i,s,1]}if(n.match($d)){(n.length===5||n.length===9)&&(n=n.substr(1)),n.length===4&&(n=n.split(""),n=n[0]+n[0]+n[1]+n[1]+n[2]+n[2]+n[3]+n[3]);const e=parseInt(n,16),t=e>>24&255,i=e>>16&255,s=e>>8&255,r=Math.round((e&255)/255*100)/100;return[t,i,s,r]}throw new Error(`unknown hex color: ${n}`)},{round:Lr}=Math,rh=(...n)=>{let[e,t,i,s]=tt(n,"rgba"),r=js(n)||"auto";s===void 0&&(s=1),r==="auto"&&(r=s<1?"rgba":"rgb"),e=Lr(e),t=Lr(t),i=Lr(i);const o=e<<16|t<<8|i;let a="000000"+o.toString(16);a=a.substr(a.length-6);let l="0"+Lr(s*255).toString(16);switch(l=l.substr(l.length-2),r.toLowerCase()){case"rgba":return`#${a}${l}`;case"argb":return`#${l}${a}`;default:return`#${a}`}};we.prototype.name=function(){const n=rh(this._rgb,"rgb");for(let e of Object.keys(Ns))if(Ns[e]===n)return e.toLowerCase();return n};et.format.named=n=>{if(n=n.toLowerCase(),Ns[n])return sh(Ns[n]);throw new Error("unknown color name: "+n)};et.autodetect.push({p:5,test:(n,...e)=>{if(!e.length&&ut(n)==="string"&&Ns[n.toLowerCase()])return"named"}});we.prototype.alpha=function(n,e=!1){return n!==void 0&&ut(n)==="number"?e?(this._rgb[3]=n,this):new we([this._rgb[0],this._rgb[1],this._rgb[2],n],"rgb"):this._rgb[3]};we.prototype.clipped=function(){return this._rgb._clipped||!1};const ei={Kn:18,labWhitePoint:"d65",Xn:.95047,Yn:1,Zn:1.08883,t0:.137931034,t1:.206896552,t2:.12841855,t3:.008856452,kE:216/24389,kKE:8,kK:24389/27,RefWhiteRGB:{X:.95047,Y:1,Z:1.08883},MtxRGB2XYZ:{m00:.4124564390896922,m01:.21267285140562253,m02:.0193338955823293,m10:.357576077643909,m11:.715152155287818,m12:.11919202588130297,m20:.18043748326639894,m21:.07217499330655958,m22:.9503040785363679},MtxXYZ2RGB:{m00:3.2404541621141045,m01:-.9692660305051868,m02:.055643430959114726,m10:-1.5371385127977166,m11:1.8760108454466942,m12:-.2040259135167538,m20:-.498531409556016,m21:.041556017530349834,m22:1.0572251882231791},As:.9414285350000001,Bs:1.040417467,Cs:1.089532651,MtxAdaptMa:{m00:.8951,m01:-.7502,m02:.0389,m10:.2664,m11:1.7135,m12:-.0685,m20:-.1614,m21:.0367,m22:1.0296},MtxAdaptMaI:{m00:.9869929054667123,m01:.43230526972339456,m02:-.008528664575177328,m10:-.14705425642099013,m11:.5183602715367776,m12:.04004282165408487,m20:.15996265166373125,m21:.0492912282128556,m22:.9684866957875502}},ep=new Map([["a",[1.0985,.35585]],["b",[1.0985,.35585]],["c",[.98074,1.18232]],["d50",[.96422,.82521]],["d55",[.95682,.92149]],["d65",[.95047,1.08883]],["e",[1,1,1]],["f2",[.99186,.67393]],["f7",[.95041,1.08747]],["f11",[1.00962,.6435]],["icc",[.96422,.82521]]]);function vi(n){const e=ep.get(String(n).toLowerCase());if(!e)throw new Error("unknown Lab illuminant "+n);ei.labWhitePoint=n,ei.Xn=e[0],ei.Zn=e[1]}function Mr(){return ei.labWhitePoint}const rl=(...n)=>{n=tt(n,"lab");const[e,t,i]=n,[s,r,o]=tp(e,t,i),[a,l,c]=oh(s,r,o);return[a,l,c,n.length>3?n[3]:1]},tp=(n,e,t)=>{const{kE:i,kK:s,kKE:r,Xn:o,Yn:a,Zn:l}=ei,c=(n+16)/116,f=.002*e+c,h=c-.005*t,u=f*f*f,p=h*h*h,g=u>i?u:(116*f-16)/s,_=n>r?Math.pow((n+16)/116,3):n/s,m=p>i?p:(116*h-16)/s,d=g*o,v=_*a,y=m*l;return[d,v,y]},Vo=n=>{const e=Math.sign(n);return n=Math.abs(n),(n<=.0031308?n*12.92:1.055*Math.pow(n,1/2.4)-.055)*e},oh=(n,e,t)=>{const{MtxAdaptMa:i,MtxAdaptMaI:s,MtxXYZ2RGB:r,RefWhiteRGB:o,Xn:a,Yn:l,Zn:c}=ei,f=a*i.m00+l*i.m10+c*i.m20,h=a*i.m01+l*i.m11+c*i.m21,u=a*i.m02+l*i.m12+c*i.m22,p=o.X*i.m00+o.Y*i.m10+o.Z*i.m20,g=o.X*i.m01+o.Y*i.m11+o.Z*i.m21,_=o.X*i.m02+o.Y*i.m12+o.Z*i.m22,m=(n*i.m00+e*i.m10+t*i.m20)*(p/f),d=(n*i.m01+e*i.m11+t*i.m21)*(g/h),v=(n*i.m02+e*i.m12+t*i.m22)*(_/u),y=m*s.m00+d*s.m10+v*s.m20,M=m*s.m01+d*s.m11+v*s.m21,E=m*s.m02+d*s.m12+v*s.m22,A=Vo(y*r.m00+M*r.m10+E*r.m20),T=Vo(y*r.m01+M*r.m11+E*r.m21),x=Vo(y*r.m02+M*r.m12+E*r.m22);return[A*255,T*255,x*255]},ol=(...n)=>{const[e,t,i,...s]=tt(n,"rgb"),[r,o,a]=ah(e,t,i),[l,c,f]=np(r,o,a);return[l,c,f,...s.length>0&&s[0]<1?[s[0]]:[]]};function np(n,e,t){const{Xn:i,Yn:s,Zn:r,kE:o,kK:a}=ei,l=n/i,c=e/s,f=t/r,h=l>o?Math.pow(l,1/3):(a*l+16)/116,u=c>o?Math.pow(c,1/3):(a*c+16)/116,p=f>o?Math.pow(f,1/3):(a*f+16)/116;return[116*u-16,500*(h-u),200*(u-p)]}function Wo(n){const e=Math.sign(n);return n=Math.abs(n),(n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4))*e}const ah=(n,e,t)=>{n=Wo(n/255),e=Wo(e/255),t=Wo(t/255);const{MtxRGB2XYZ:i,MtxAdaptMa:s,MtxAdaptMaI:r,Xn:o,Yn:a,Zn:l,As:c,Bs:f,Cs:h}=ei;let u=n*i.m00+e*i.m10+t*i.m20,p=n*i.m01+e*i.m11+t*i.m21,g=n*i.m02+e*i.m12+t*i.m22;const _=o*s.m00+a*s.m10+l*s.m20,m=o*s.m01+a*s.m11+l*s.m21,d=o*s.m02+a*s.m12+l*s.m22;let v=u*s.m00+p*s.m10+g*s.m20,y=u*s.m01+p*s.m11+g*s.m21,M=u*s.m02+p*s.m12+g*s.m22;return v*=_/c,y*=m/f,M*=d/h,u=v*r.m00+y*r.m10+M*r.m20,p=v*r.m01+y*r.m11+M*r.m21,g=v*r.m02+y*r.m12+M*r.m22,[u,p,g]};we.prototype.lab=function(){return ol(this._rgb)};const ip=(...n)=>new we(...n,"lab");Object.assign(ht,{lab:ip,getLabWhitePoint:Mr,setLabWhitePoint:vi});et.format.lab=rl;et.autodetect.push({p:2,test:(...n)=>{if(n=tt(n,"lab"),ut(n)==="array"&&n.length===3)return"lab"}});we.prototype.darken=function(n=1){const e=this,t=e.lab();return t[0]-=ei.Kn*n,new we(t,"lab").alpha(e.alpha(),!0)};we.prototype.brighten=function(n=1){return this.darken(-n)};we.prototype.darker=we.prototype.darken;we.prototype.brighter=we.prototype.brighten;we.prototype.get=function(n){const[e,t]=n.split("."),i=this[e]();if(t){const s=e.indexOf(t)-(e.substr(0,2)==="ok"?2:0);if(s>-1)return i[s];throw new Error(`unknown channel ${t} in mode ${e}`)}else return i};const{pow:sp}=Math,rp=1e-7,op=20;we.prototype.luminance=function(n,e="rgb"){if(n!==void 0&&ut(n)==="number"){if(n===0)return new we([0,0,0,this._rgb[3]],"rgb");if(n===1)return new we([255,255,255,this._rgb[3]],"rgb");let t=this.luminance(),i=op;const s=(o,a)=>{const l=o.interpolate(a,.5,e),c=l.luminance();return Math.abs(n-c)<rp||!i--?l:c>n?s(o,l):s(l,a)},r=(t>n?s(new we([0,0,0]),this):s(this,new we([255,255,255]))).rgb();return new we([...r,this._rgb[3]])}return ap(...this._rgb.slice(0,3))};const ap=(n,e,t)=>(n=jo(n),e=jo(e),t=jo(t),.2126*n+.7152*e+.0722*t),jo=n=>(n/=255,n<=.03928?n/12.92:sp((n+.055)/1.055,2.4));var sn={},Os=(n,e,t=.5,...i)=>{let s=i[0]||"lrgb";if(!sn[s]&&!i.length&&(s=Object.keys(sn)[0]),!sn[s])throw new Error(`interpolation mode ${s} is not defined`);return ut(n)!=="object"&&(n=new we(n)),ut(e)!=="object"&&(e=new we(e)),sn[s](n,e,t).alpha(n.alpha()+t*(e.alpha()-n.alpha()))};we.prototype.mix=we.prototype.interpolate=function(n,e=.5,...t){return Os(this,n,e,...t)};we.prototype.premultiply=function(n=!1){const e=this._rgb,t=e[3];return n?(this._rgb=[e[0]*t,e[1]*t,e[2]*t,t],this):new we([e[0]*t,e[1]*t,e[2]*t,t],"rgb")};const{sin:lp,cos:cp}=Math,lh=(...n)=>{let[e,t,i]=tt(n,"lch");return isNaN(i)&&(i=0),i=i*Zd,[e,cp(i)*t,lp(i)*t]},al=(...n)=>{n=tt(n,"lch");const[e,t,i]=n,[s,r,o]=lh(e,t,i),[a,l,c]=rl(s,r,o);return[a,l,c,n.length>3?n[3]:1]},up=(...n)=>{const e=ih(tt(n,"hcl"));return al(...e)},{sqrt:fp,atan2:hp,round:dp}=Math,ch=(...n)=>{const[e,t,i]=tt(n,"lab"),s=fp(t*t+i*i);let r=(hp(i,t)*Kd+360)%360;return dp(s*1e4)===0&&(r=Number.NaN),[e,s,r]},ll=(...n)=>{const[e,t,i,...s]=tt(n,"rgb"),[r,o,a]=ol(e,t,i),[l,c,f]=ch(r,o,a);return[l,c,f,...s.length>0&&s[0]<1?[s[0]]:[]]};we.prototype.lch=function(){return ll(this._rgb)};we.prototype.hcl=function(){return ih(ll(this._rgb))};const pp=(...n)=>new we(...n,"lch"),mp=(...n)=>new we(...n,"hcl");Object.assign(ht,{lch:pp,hcl:mp});et.format.lch=al;et.format.hcl=up;["lch","hcl"].forEach(n=>et.autodetect.push({p:2,test:(...e)=>{if(e=tt(e,n),ut(e)==="array"&&e.length===3)return n}}));we.prototype.saturate=function(n=1){const e=this,t=e.lch();return t[1]+=ei.Kn*n,t[1]<0&&(t[1]=0),new we(t,"lch").alpha(e.alpha(),!0)};we.prototype.desaturate=function(n=1){return this.saturate(-n)};we.prototype.set=function(n,e,t=!1){const[i,s]=n.split("."),r=this[i]();if(s){const o=i.indexOf(s)-(i.substr(0,2)==="ok"?2:0);if(o>-1){if(ut(e)=="string")switch(e.charAt(0)){case"+":r[o]+=+e;break;case"-":r[o]+=+e;break;case"*":r[o]*=+e.substr(1);break;case"/":r[o]/=+e.substr(1);break;default:r[o]=+e}else if(ut(e)==="number")r[o]=e;else throw new Error("unsupported value for Color.set");const a=new we(r,i);return t?(this._rgb=a._rgb,this):a}throw new Error(`unknown channel ${s} in mode ${i}`)}else return r};we.prototype.tint=function(n=.5,...e){return Os(this,"white",n,...e)};we.prototype.shade=function(n=.5,...e){return Os(this,"black",n,...e)};const gp=(n,e,t)=>{const i=n._rgb,s=e._rgb;return new we(i[0]+t*(s[0]-i[0]),i[1]+t*(s[1]-i[1]),i[2]+t*(s[2]-i[2]),"rgb")};sn.rgb=gp;const{sqrt:Xo,pow:is}=Math,_p=(n,e,t)=>{const[i,s,r]=n._rgb,[o,a,l]=e._rgb;return new we(Xo(is(i,2)*(1-t)+is(o,2)*t),Xo(is(s,2)*(1-t)+is(a,2)*t),Xo(is(r,2)*(1-t)+is(l,2)*t),"rgb")};sn.lrgb=_p;const vp=(n,e,t)=>{const i=n.lab(),s=e.lab();return new we(i[0]+t*(s[0]-i[0]),i[1]+t*(s[1]-i[1]),i[2]+t*(s[2]-i[2]),"lab")};sn.lab=vp;var Xs=(n,e,t,i)=>{let s,r;i==="hsl"?(s=n.hsl(),r=e.hsl()):i==="hsv"?(s=n.hsv(),r=e.hsv()):i==="hcg"?(s=n.hcg(),r=e.hcg()):i==="hsi"?(s=n.hsi(),r=e.hsi()):i==="lch"||i==="hcl"?(i="hcl",s=n.hcl(),r=e.hcl()):i==="oklch"&&(s=n.oklch().reverse(),r=e.oklch().reverse());let o,a,l,c,f,h;(i.substr(0,1)==="h"||i==="oklch")&&([o,l,f]=s,[a,c,h]=r);let u,p,g,_;return!isNaN(o)&&!isNaN(a)?(a>o&&a-o>180?_=a-(o+360):a<o&&o-a>180?_=a+360-o:_=a-o,p=o+t*_):isNaN(o)?isNaN(a)?p=Number.NaN:(p=a,(f==1||f==0)&&i!="hsv"&&(u=c)):(p=o,(h==1||h==0)&&i!="hsv"&&(u=l)),u===void 0&&(u=l+t*(c-l)),g=f+t*(h-f),i==="oklch"?new we([g,u,p],i):new we([p,u,g],i)};const uh=(n,e,t)=>Xs(n,e,t,"lch");sn.lch=uh;sn.hcl=uh;const bp=n=>{if(ut(n)=="number"&&n>=0&&n<=16777215){const e=n>>16,t=n>>8&255,i=n&255;return[e,t,i,1]}throw new Error("unknown num color: "+n)},Mp=(...n)=>{const[e,t,i]=tt(n,"rgb");return(e<<16)+(t<<8)+i};we.prototype.num=function(){return Mp(this._rgb)};const yp=(...n)=>new we(...n,"num");Object.assign(ht,{num:yp});et.format.num=bp;et.autodetect.push({p:5,test:(...n)=>{if(n.length===1&&ut(n[0])==="number"&&n[0]>=0&&n[0]<=16777215)return"num"}});const Sp=(n,e,t)=>{const i=n.num(),s=e.num();return new we(i+t*(s-i),"num")};sn.num=Sp;const{floor:wp}=Math,xp=(...n)=>{n=tt(n,"hcg");let[e,t,i]=n,s,r,o;i=i*255;const a=t*255;if(t===0)s=r=o=i;else{e===360&&(e=0),e>360&&(e-=360),e<0&&(e+=360),e/=60;const l=wp(e),c=e-l,f=i*(1-t),h=f+a*(1-c),u=f+a*c,p=f+a;switch(l){case 0:[s,r,o]=[p,u,f];break;case 1:[s,r,o]=[h,p,f];break;case 2:[s,r,o]=[f,p,u];break;case 3:[s,r,o]=[f,h,p];break;case 4:[s,r,o]=[u,f,p];break;case 5:[s,r,o]=[p,f,h];break}}return[s,r,o,n.length>3?n[3]:1]},Ep=(...n)=>{const[e,t,i]=tt(n,"rgb"),s=th(e,t,i),r=nh(e,t,i),o=r-s,a=o*100/255,l=s/(255-o)*100;let c;return o===0?c=Number.NaN:(e===r&&(c=(t-i)/o),t===r&&(c=2+(i-e)/o),i===r&&(c=4+(e-t)/o),c*=60,c<0&&(c+=360)),[c,a,l]};we.prototype.hcg=function(){return Ep(this._rgb)};const Ap=(...n)=>new we(...n,"hcg");ht.hcg=Ap;et.format.hcg=xp;et.autodetect.push({p:1,test:(...n)=>{if(n=tt(n,"hcg"),ut(n)==="array"&&n.length===3)return"hcg"}});const Tp=(n,e,t)=>Xs(n,e,t,"hcg");sn.hcg=Tp;const{cos:ss}=Math,Cp=(...n)=>{n=tt(n,"hsi");let[e,t,i]=n,s,r,o;return isNaN(e)&&(e=0),isNaN(t)&&(t=0),e>360&&(e-=360),e<0&&(e+=360),e/=360,e<1/3?(o=(1-t)/3,s=(1+t*ss(gi*e)/ss(Ho-gi*e))/3,r=1-(o+s)):e<2/3?(e-=1/3,s=(1-t)/3,r=(1+t*ss(gi*e)/ss(Ho-gi*e))/3,o=1-(s+r)):(e-=2/3,r=(1-t)/3,o=(1+t*ss(gi*e)/ss(Ho-gi*e))/3,s=1-(r+o)),s=Zi(i*s*3),r=Zi(i*r*3),o=Zi(i*o*3),[s*255,r*255,o*255,n.length>3?n[3]:1]},{min:Pp,sqrt:Lp,acos:Rp}=Math,Dp=(...n)=>{let[e,t,i]=tt(n,"rgb");e/=255,t/=255,i/=255;let s;const r=Pp(e,t,i),o=(e+t+i)/3,a=o>0?1-r/o:0;return a===0?s=NaN:(s=(e-t+(e-i))/2,s/=Lp((e-t)*(e-t)+(e-i)*(t-i)),s=Rp(s),i>t&&(s=gi-s),s/=gi),[s*360,a,o]};we.prototype.hsi=function(){return Dp(this._rgb)};const Ip=(...n)=>new we(...n,"hsi");ht.hsi=Ip;et.format.hsi=Cp;et.autodetect.push({p:2,test:(...n)=>{if(n=tt(n,"hsi"),ut(n)==="array"&&n.length===3)return"hsi"}});const kp=(n,e,t)=>Xs(n,e,t,"hsi");sn.hsi=kp;const za=(...n)=>{n=tt(n,"hsl");const[e,t,i]=n;let s,r,o;if(t===0)s=r=o=i*255;else{const a=[0,0,0],l=[0,0,0],c=i<.5?i*(1+t):i+t-i*t,f=2*i-c,h=e/360;a[0]=h+1/3,a[1]=h,a[2]=h-1/3;for(let u=0;u<3;u++)a[u]<0&&(a[u]+=1),a[u]>1&&(a[u]-=1),6*a[u]<1?l[u]=f+(c-f)*6*a[u]:2*a[u]<1?l[u]=c:3*a[u]<2?l[u]=f+(c-f)*(2/3-a[u])*6:l[u]=f;[s,r,o]=[l[0]*255,l[1]*255,l[2]*255]}return n.length>3?[s,r,o,n[3]]:[s,r,o,1]},fh=(...n)=>{n=tt(n,"rgba");let[e,t,i]=n;e/=255,t/=255,i/=255;const s=th(e,t,i),r=nh(e,t,i),o=(r+s)/2;let a,l;return r===s?(a=0,l=Number.NaN):a=o<.5?(r-s)/(r+s):(r-s)/(2-r-s),e==r?l=(t-i)/(r-s):t==r?l=2+(i-e)/(r-s):i==r&&(l=4+(e-t)/(r-s)),l*=60,l<0&&(l+=360),n.length>3&&n[3]!==void 0?[l,a,o,n[3]]:[l,a,o]};we.prototype.hsl=function(){return fh(this._rgb)};const Up=(...n)=>new we(...n,"hsl");ht.hsl=Up;et.format.hsl=za;et.autodetect.push({p:2,test:(...n)=>{if(n=tt(n,"hsl"),ut(n)==="array"&&n.length===3)return"hsl"}});const Np=(n,e,t)=>Xs(n,e,t,"hsl");sn.hsl=Np;const{floor:Op}=Math,Fp=(...n)=>{n=tt(n,"hsv");let[e,t,i]=n,s,r,o;if(i*=255,t===0)s=r=o=i;else{e===360&&(e=0),e>360&&(e-=360),e<0&&(e+=360),e/=60;const a=Op(e),l=e-a,c=i*(1-t),f=i*(1-t*l),h=i*(1-t*(1-l));switch(a){case 0:[s,r,o]=[i,h,c];break;case 1:[s,r,o]=[f,i,c];break;case 2:[s,r,o]=[c,i,h];break;case 3:[s,r,o]=[c,f,i];break;case 4:[s,r,o]=[h,c,i];break;case 5:[s,r,o]=[i,c,f];break}}return[s,r,o,n.length>3?n[3]:1]},{min:zp,max:Bp}=Math,Gp=(...n)=>{n=tt(n,"rgb");let[e,t,i]=n;const s=zp(e,t,i),r=Bp(e,t,i),o=r-s;let a,l,c;return c=r/255,r===0?(a=Number.NaN,l=0):(l=o/r,e===r&&(a=(t-i)/o),t===r&&(a=2+(i-e)/o),i===r&&(a=4+(e-t)/o),a*=60,a<0&&(a+=360)),[a,l,c]};we.prototype.hsv=function(){return Gp(this._rgb)};const Hp=(...n)=>new we(...n,"hsv");ht.hsv=Hp;et.format.hsv=Fp;et.autodetect.push({p:2,test:(...n)=>{if(n=tt(n,"hsv"),ut(n)==="array"&&n.length===3)return"hsv"}});const Vp=(n,e,t)=>Xs(n,e,t,"hsv");sn.hsv=Vp;function go(n,e){let t=n.length;Array.isArray(n[0])||(n=[n]),Array.isArray(e[0])||(e=e.map(o=>[o]));let i=e[0].length,s=e[0].map((o,a)=>e.map(l=>l[a])),r=n.map(o=>s.map(a=>Array.isArray(o)?o.reduce((l,c,f)=>l+c*(a[f]||0),0):a.reduce((l,c)=>l+c*o,0)));return t===1&&(r=r[0]),i===1?r.map(o=>o[0]):r}const cl=(...n)=>{n=tt(n,"lab");const[e,t,i,...s]=n,[r,o,a]=Wp([e,t,i]),[l,c,f]=oh(r,o,a);return[l,c,f,...s.length>0&&s[0]<1?[s[0]]:[]]};function Wp(n){var e=[[1.2268798758459243,-.5578149944602171,.2813910456659647],[-.0405757452148008,1.112286803280317,-.0717110580655164],[-.0763729366746601,-.4214933324022432,1.5869240198367816]],t=[[1,.3963377773761749,.2158037573099136],[1,-.1055613458156586,-.0638541728258133],[1,-.0894841775298119,-1.2914855480194092]],i=go(t,n);return go(e,i.map(s=>s**3))}const ul=(...n)=>{const[e,t,i,...s]=tt(n,"rgb"),r=ah(e,t,i);return[...jp(r),...s.length>0&&s[0]<1?[s[0]]:[]]};function jp(n){const e=[[.819022437996703,.3619062600528904,-.1288737815209879],[.0329836539323885,.9292868615863434,.0361446663506424],[.0481771893596242,.2642395317527308,.6335478284694309]],t=[[.210454268309314,.7936177747023054,-.0040720430116193],[1.9779985324311684,-2.42859224204858,.450593709617411],[.0259040424655478,.7827717124575296,-.8086757549230774]],i=go(e,n);return go(t,i.map(s=>Math.cbrt(s)))}we.prototype.oklab=function(){return ul(this._rgb)};const Xp=(...n)=>new we(...n,"oklab");Object.assign(ht,{oklab:Xp});et.format.oklab=cl;et.autodetect.push({p:2,test:(...n)=>{if(n=tt(n,"oklab"),ut(n)==="array"&&n.length===3)return"oklab"}});const qp=(n,e,t)=>{const i=n.oklab(),s=e.oklab();return new we(i[0]+t*(s[0]-i[0]),i[1]+t*(s[1]-i[1]),i[2]+t*(s[2]-i[2]),"oklab")};sn.oklab=qp;const Yp=(n,e,t)=>Xs(n,e,t,"oklch");sn.oklch=Yp;const{pow:qo,sqrt:Yo,PI:Zo,cos:Ll,sin:Rl,atan2:Zp}=Math;var Kp=(n,e="lrgb",t=null)=>{const i=n.length;t||(t=Array.from(new Array(i)).map(()=>1));const s=i/t.reduce(function(h,u){return h+u});if(t.forEach((h,u)=>{t[u]*=s}),n=n.map(h=>new we(h)),e==="lrgb")return Qp(n,t);const r=n.shift(),o=r.get(e),a=[];let l=0,c=0;for(let h=0;h<o.length;h++)if(o[h]=(o[h]||0)*t[0],a.push(isNaN(o[h])?0:t[0]),e.charAt(h)==="h"&&!isNaN(o[h])){const u=o[h]/180*Zo;l+=Ll(u)*t[0],c+=Rl(u)*t[0]}let f=r.alpha()*t[0];n.forEach((h,u)=>{const p=h.get(e);f+=h.alpha()*t[u+1];for(let g=0;g<o.length;g++)if(!isNaN(p[g]))if(a[g]+=t[u+1],e.charAt(g)==="h"){const _=p[g]/180*Zo;l+=Ll(_)*t[u+1],c+=Rl(_)*t[u+1]}else o[g]+=p[g]*t[u+1]});for(let h=0;h<o.length;h++)if(e.charAt(h)==="h"){let u=Zp(c/a[h],l/a[h])/Zo*180;for(;u<0;)u+=360;for(;u>=360;)u-=360;o[h]=u}else o[h]=o[h]/a[h];return f/=i,new we(o,e).alpha(f>.99999?1:f,!0)};const Qp=(n,e)=>{const t=n.length,i=[0,0,0,0];for(let s=0;s<n.length;s++){const r=n[s],o=e[s]/t,a=r._rgb;i[0]+=qo(a[0],2)*o,i[1]+=qo(a[1],2)*o,i[2]+=qo(a[2],2)*o,i[3]+=a[3]*o}return i[0]=Yo(i[0]),i[1]=Yo(i[1]),i[2]=Yo(i[2]),i[3]>.9999999&&(i[3]=1),new we(sl(i))},{pow:Jp}=Math;function _o(n){let e="rgb",t=ht("#ccc"),i=0,s=[0,1],r=[],o=[0,0],a=!1,l=[],c=!1,f=0,h=1,u=!1,p={},g=!0,_=1;const m=function(T){if(T=T||["#fff","#000"],T&&ut(T)==="string"&&ht.brewer&&ht.brewer[T.toLowerCase()]&&(T=ht.brewer[T.toLowerCase()]),ut(T)==="array"){T.length===1&&(T=[T[0],T[0]]),T=T.slice(0);for(let x=0;x<T.length;x++)T[x]=ht(T[x]);r.length=0;for(let x=0;x<T.length;x++)r.push(x/(T.length-1))}return E(),l=T},d=function(T){if(a!=null){const x=a.length-1;let w=0;for(;w<x&&T>=a[w];)w++;return w-1}return 0};let v=T=>T,y=T=>T;const M=function(T,x){let w,b;if(x==null&&(x=!1),isNaN(T)||T===null)return t;x?b=T:a&&a.length>2?b=d(T)/(a.length-2):h!==f?b=(T-f)/(h-f):b=1,b=y(b),x||(b=v(b)),_!==1&&(b=Jp(b,_)),b=o[0]+b*(1-o[0]-o[1]),b=Zi(b,0,1);const D=Math.floor(b*1e4);if(g&&p[D])w=p[D];else{if(ut(l)==="array")for(let U=0;U<r.length;U++){const P=r[U];if(b<=P){w=l[U];break}if(b>=P&&U===r.length-1){w=l[U];break}if(b>P&&b<r[U+1]){b=(b-P)/(r[U+1]-P),w=ht.interpolate(l[U],l[U+1],b,e);break}}else ut(l)==="function"&&(w=l(b));g&&(p[D]=w)}return w};var E=()=>p={};m(n);const A=function(T){const x=ht(M(T));return c&&x[c]?x[c]():x};return A.classes=function(T){if(T!=null){if(ut(T)==="array")a=T,s=[T[0],T[T.length-1]];else{const x=ht.analyze(s);T===0?a=[x.min,x.max]:a=ht.limits(x,"e",T)}return A}return a},A.domain=function(T){if(!arguments.length)return s;f=T[0],h=T[T.length-1],r=[];const x=l.length;if(T.length===x&&f!==h)for(let w of Array.from(T))r.push((w-f)/(h-f));else{for(let w=0;w<x;w++)r.push(w/(x-1));if(T.length>2){const w=T.map((D,U)=>U/(T.length-1)),b=T.map(D=>(D-f)/(h-f));b.every((D,U)=>w[U]===D)||(y=D=>{if(D<=0||D>=1)return D;let U=0;for(;D>=b[U+1];)U++;const P=(D-b[U])/(b[U+1]-b[U]);return w[U]+P*(w[U+1]-w[U])})}}return s=[f,h],A},A.mode=function(T){return arguments.length?(e=T,E(),A):e},A.range=function(T,x){return m(T),A},A.out=function(T){return c=T,A},A.spread=function(T){return arguments.length?(i=T,A):i},A.correctLightness=function(T){return T==null&&(T=!0),u=T,E(),u?v=function(x){const w=M(0,!0).lab()[0],b=M(1,!0).lab()[0],D=w>b;let U=M(x,!0).lab()[0];const P=w+(b-w)*x;let O=U-P,V=0,q=1,k=20;for(;Math.abs(O)>.01&&k-- >0;)(function(){return D&&(O*=-1),O<0?(V=x,x+=(q-x)*.5):(q=x,x+=(V-x)*.5),U=M(x,!0).lab()[0],O=U-P})();return x}:v=x=>x,A},A.padding=function(T){return T!=null?(ut(T)==="number"&&(T=[T,T]),o=T,A):o},A.colors=function(T,x){arguments.length<2&&(x="hex");let w=[];if(arguments.length===0)w=l.slice(0);else if(T===1)w=[A(.5)];else if(T>1){const b=s[0],D=s[1]-b;w=$p(0,T,!1).map(U=>A(b+U/(T-1)*D))}else{n=[];let b=[];if(a&&a.length>2)for(let D=1,U=a.length,P=1<=U;P?D<U:D>U;P?D++:D--)b.push((a[D-1]+a[D])*.5);else b=s;w=b.map(D=>A(D))}return ht[x]&&(w=w.map(b=>b[x]())),w},A.cache=function(T){return T!=null?(g=T,A):g},A.gamma=function(T){return T!=null?(_=T,A):_},A.nodata=function(T){return T!=null?(t=ht(T),A):t},A}function $p(n,e,t){let i=[],s=n<e,r=t?s?e+1:e-1:e;for(let o=n;s?o<r:o>r;s?o++:o--)i.push(o);return i}const em=function(n){let e=[1,1];for(let t=1;t<n;t++){let i=[1];for(let s=1;s<=e.length;s++)i[s]=(e[s]||0)+e[s-1];e=i}return e},tm=function(n){let e,t,i,s;if(n=n.map(r=>new we(r)),n.length===2)[t,i]=n.map(r=>r.lab()),e=function(r){const o=[0,1,2].map(a=>t[a]+r*(i[a]-t[a]));return new we(o,"lab")};else if(n.length===3)[t,i,s]=n.map(r=>r.lab()),e=function(r){const o=[0,1,2].map(a=>(1-r)*(1-r)*t[a]+2*(1-r)*r*i[a]+r*r*s[a]);return new we(o,"lab")};else if(n.length===4){let r;[t,i,s,r]=n.map(o=>o.lab()),e=function(o){const a=[0,1,2].map(l=>(1-o)*(1-o)*(1-o)*t[l]+3*(1-o)*(1-o)*o*i[l]+3*(1-o)*o*o*s[l]+o*o*o*r[l]);return new we(a,"lab")}}else if(n.length>=5){let r,o,a;r=n.map(l=>l.lab()),a=n.length-1,o=em(a),e=function(l){const c=1-l,f=[0,1,2].map(h=>r.reduce((u,p,g)=>u+o[g]*c**(a-g)*l**g*p[h],0));return new we(f,"lab")}}else throw new RangeError("No point in running bezier with only one color.");return e};var nm=n=>{const e=tm(n);return e.scale=()=>_o(e),e};const{round:hh}=Math;we.prototype.rgb=function(n=!0){return n===!1?this._rgb.slice(0,3):this._rgb.slice(0,3).map(hh)};we.prototype.rgba=function(n=!0){return this._rgb.slice(0,4).map((e,t)=>t<3?n===!1?e:hh(e):e)};const im=(...n)=>new we(...n,"rgb");Object.assign(ht,{rgb:im});et.format.rgb=(...n)=>{const e=tt(n,"rgba");return e[3]===void 0&&(e[3]=1),e};et.autodetect.push({p:3,test:(...n)=>{if(n=tt(n,"rgba"),ut(n)==="array"&&(n.length===3||n.length===4&&ut(n[3])=="number"&&n[3]>=0&&n[3]<=1))return"rgb"}});const qn=(n,e,t)=>{if(!qn[t])throw new Error("unknown blend mode "+t);return qn[t](n,e)},Ui=n=>(e,t)=>{const i=ht(t).rgb(),s=ht(e).rgb();return ht.rgb(n(i,s))},Ni=n=>(e,t)=>{const i=[];return i[0]=n(e[0],t[0]),i[1]=n(e[1],t[1]),i[2]=n(e[2],t[2]),i},sm=n=>n,rm=(n,e)=>n*e/255,om=(n,e)=>n>e?e:n,am=(n,e)=>n>e?n:e,lm=(n,e)=>255*(1-(1-n/255)*(1-e/255)),cm=(n,e)=>e<128?2*n*e/255:255*(1-2*(1-n/255)*(1-e/255)),um=(n,e)=>255*(1-(1-e/255)/(n/255)),fm=(n,e)=>n===255?255:(n=255*(e/255)/(1-n/255),n>255?255:n);qn.normal=Ui(Ni(sm));qn.multiply=Ui(Ni(rm));qn.screen=Ui(Ni(lm));qn.overlay=Ui(Ni(cm));qn.darken=Ui(Ni(om));qn.lighten=Ui(Ni(am));qn.dodge=Ui(Ni(fm));qn.burn=Ui(Ni(um));const{pow:hm,sin:dm,cos:pm}=Math;function mm(n=300,e=-1.5,t=1,i=1,s=[0,1]){let r=0,o;ut(s)==="array"?o=s[1]-s[0]:(o=0,s=[s,s]);const a=function(l){const c=gi*((n+120)/360+e*l),f=hm(s[0]+o*l,i),u=(r!==0?t[0]+l*r:t)*f*(1-f)/2,p=pm(c),g=dm(c),_=f+u*(-.14861*p+1.78277*g),m=f+u*(-.29227*p-.90649*g),d=f+u*(1.97294*p);return ht(sl([_*255,m*255,d*255,1]))};return a.start=function(l){return l==null?n:(n=l,a)},a.rotations=function(l){return l==null?e:(e=l,a)},a.gamma=function(l){return l==null?i:(i=l,a)},a.hue=function(l){return l==null?t:(t=l,ut(t)==="array"?(r=t[1]-t[0],r===0&&(t=t[1])):r=0,a)},a.lightness=function(l){return l==null?s:(ut(l)==="array"?(s=l,o=l[1]-l[0]):(s=[l,l],o=0),a)},a.scale=()=>ht.scale(a),a.hue(t),a}const gm="0123456789abcdef",{floor:_m,random:vm}=Math;var bm=()=>{let n="#";for(let e=0;e<6;e++)n+=gm.charAt(_m(vm()*16));return new we(n,"hex")};const{log:Dl,pow:Mm,floor:ym,abs:Sm}=Math;function dh(n,e=null){const t={min:Number.MAX_VALUE,max:Number.MAX_VALUE*-1,sum:0,values:[],count:0};return ut(n)==="object"&&(n=Object.values(n)),n.forEach(i=>{e&&ut(i)==="object"&&(i=i[e]),i!=null&&!isNaN(i)&&(t.values.push(i),t.sum+=i,i<t.min&&(t.min=i),i>t.max&&(t.max=i),t.count+=1)}),t.domain=[t.min,t.max],t.limits=(i,s)=>ph(t,i,s),t}function ph(n,e="equal",t=7){ut(n)=="array"&&(n=dh(n));const{min:i,max:s}=n,r=n.values.sort((a,l)=>a-l);if(t===1)return[i,s];const o=[];if(e.substr(0,1)==="c"&&(o.push(i),o.push(s)),e.substr(0,1)==="e"){o.push(i);for(let a=1;a<t;a++)o.push(i+a/t*(s-i));o.push(s)}else if(e.substr(0,1)==="l"){if(i<=0)throw new Error("Logarithmic scales are only possible for values > 0");const a=Math.LOG10E*Dl(i),l=Math.LOG10E*Dl(s);o.push(i);for(let c=1;c<t;c++)o.push(Mm(10,a+c/t*(l-a)));o.push(s)}else if(e.substr(0,1)==="q"){o.push(i);for(let a=1;a<t;a++){const l=(r.length-1)*a/t,c=ym(l);if(c===l)o.push(r[c]);else{const f=l-c;o.push(r[c]*(1-f)+r[c+1]*f)}}o.push(s)}else if(e.substr(0,1)==="k"){let a;const l=r.length,c=new Array(l),f=new Array(t);let h=!0,u=0,p=null;p=[],p.push(i);for(let m=1;m<t;m++)p.push(i+m/t*(s-i));for(p.push(s);h;){for(let d=0;d<t;d++)f[d]=0;for(let d=0;d<l;d++){const v=r[d];let y=Number.MAX_VALUE,M;for(let E=0;E<t;E++){const A=Sm(p[E]-v);A<y&&(y=A,M=E),f[M]++,c[d]=M}}const m=new Array(t);for(let d=0;d<t;d++)m[d]=null;for(let d=0;d<l;d++)a=c[d],m[a]===null?m[a]=r[d]:m[a]+=r[d];for(let d=0;d<t;d++)m[d]*=1/f[d];h=!1;for(let d=0;d<t;d++)if(m[d]!==p[d]){h=!0;break}p=m,u++,u>200&&(h=!1)}const g={};for(let m=0;m<t;m++)g[m]=[];for(let m=0;m<l;m++)a=c[m],g[a].push(r[m]);let _=[];for(let m=0;m<t;m++)_.push(g[m][0]),_.push(g[m][g[m].length-1]);_=_.sort((m,d)=>m-d),o.push(_[0]);for(let m=1;m<_.length;m+=2){const d=_[m];!isNaN(d)&&o.indexOf(d)===-1&&o.push(d)}}return o}var wm=(n,e)=>{n=new we(n),e=new we(e);const t=n.luminance(),i=e.luminance();return t>i?(t+.05)/(i+.05):(i+.05)/(t+.05)};/**
 * @license
 *
 * The APCA contrast prediction algorithm is based of the formulas published
 * in the APCA-1.0.98G specification by Myndex. The specification is available at:
 * https://raw.githubusercontent.com/Myndex/apca-w3/master/images/APCAw3_0.1.17_APCA0.0.98G.svg
 *
 * Note that the APCA implementation is still beta, so please update to
 * future versions of chroma.js when they become available.
 *
 * You can read more about the APCA Readability Criterion at
 * https://readtech.org/ARC/
 */const Il=.027,xm=5e-4,Em=.1,kl=1.14,Rr=.022,Ul=1.414;var Am=(n,e)=>{n=new we(n),e=new we(e),n.alpha()<1&&(n=Os(e,n,n.alpha(),"rgb"));const t=Nl(...n.rgb()),i=Nl(...e.rgb()),s=t>=Rr?t:t+Math.pow(Rr-t,Ul),r=i>=Rr?i:i+Math.pow(Rr-i,Ul),o=Math.pow(r,.56)-Math.pow(s,.57),a=Math.pow(r,.65)-Math.pow(s,.62),l=Math.abs(r-s)<xm?0:s<r?o*kl:a*kl;return(Math.abs(l)<Em?0:l>0?l-Il:l+Il)*100};function Nl(n,e,t){return .2126729*Math.pow(n/255,2.4)+.7151522*Math.pow(e/255,2.4)+.072175*Math.pow(t/255,2.4)}const{sqrt:ci,pow:Ot,min:Tm,max:Cm,atan2:Ol,abs:Fl,cos:Dr,sin:zl,exp:Pm,PI:Bl}=Math;function Lm(n,e,t=1,i=1,s=1){var r=function(z){return 360*z/(2*Bl)},o=function(z){return 2*Bl*z/360};n=new we(n),e=new we(e);const[a,l,c]=Array.from(n.lab()),[f,h,u]=Array.from(e.lab()),p=(a+f)/2,g=ci(Ot(l,2)+Ot(c,2)),_=ci(Ot(h,2)+Ot(u,2)),m=(g+_)/2,d=.5*(1-ci(Ot(m,7)/(Ot(m,7)+Ot(25,7)))),v=l*(1+d),y=h*(1+d),M=ci(Ot(v,2)+Ot(c,2)),E=ci(Ot(y,2)+Ot(u,2)),A=(M+E)/2,T=r(Ol(c,v)),x=r(Ol(u,y)),w=T>=0?T:T+360,b=x>=0?x:x+360,D=Fl(w-b)>180?(w+b+360)/2:(w+b)/2,U=1-.17*Dr(o(D-30))+.24*Dr(o(2*D))+.32*Dr(o(3*D+6))-.2*Dr(o(4*D-63));let P=b-w;P=Fl(P)<=180?P:b<=w?P+360:P-360,P=2*ci(M*E)*zl(o(P)/2);const O=f-a,V=E-M,q=1+.015*Ot(p-50,2)/ci(20+Ot(p-50,2)),k=1+.045*A,B=1+.015*A*U,Y=30*Pm(-Ot((D-275)/25,2)),fe=-(2*ci(Ot(A,7)/(Ot(A,7)+Ot(25,7))))*zl(2*o(Y)),Z=ci(Ot(O/(t*q),2)+Ot(V/(i*k),2)+Ot(P/(s*B),2)+fe*(V/(i*k))*(P/(s*B)));return Cm(0,Tm(100,Z))}function Rm(n,e,t="lab"){n=new we(n),e=new we(e);const i=n.get(t),s=e.get(t);let r=0;for(let o in i){const a=(i[o]||0)-(s[o]||0);r+=a*a}return Math.sqrt(r)}var Dm=(...n)=>{try{return new we(...n),!0}catch{return!1}},Im={cool(){return _o([ht.hsl(180,1,.9),ht.hsl(250,.7,.4)])},hot(){return _o(["#000","#f00","#ff0","#fff"]).mode("rgb")}};const Ba={OrRd:["#fff7ec","#fee8c8","#fdd49e","#fdbb84","#fc8d59","#ef6548","#d7301f","#b30000","#7f0000"],PuBu:["#fff7fb","#ece7f2","#d0d1e6","#a6bddb","#74a9cf","#3690c0","#0570b0","#045a8d","#023858"],BuPu:["#f7fcfd","#e0ecf4","#bfd3e6","#9ebcda","#8c96c6","#8c6bb1","#88419d","#810f7c","#4d004b"],Oranges:["#fff5eb","#fee6ce","#fdd0a2","#fdae6b","#fd8d3c","#f16913","#d94801","#a63603","#7f2704"],BuGn:["#f7fcfd","#e5f5f9","#ccece6","#99d8c9","#66c2a4","#41ae76","#238b45","#006d2c","#00441b"],YlOrBr:["#ffffe5","#fff7bc","#fee391","#fec44f","#fe9929","#ec7014","#cc4c02","#993404","#662506"],YlGn:["#ffffe5","#f7fcb9","#d9f0a3","#addd8e","#78c679","#41ab5d","#238443","#006837","#004529"],Reds:["#fff5f0","#fee0d2","#fcbba1","#fc9272","#fb6a4a","#ef3b2c","#cb181d","#a50f15","#67000d"],RdPu:["#fff7f3","#fde0dd","#fcc5c0","#fa9fb5","#f768a1","#dd3497","#ae017e","#7a0177","#49006a"],Greens:["#f7fcf5","#e5f5e0","#c7e9c0","#a1d99b","#74c476","#41ab5d","#238b45","#006d2c","#00441b"],YlGnBu:["#ffffd9","#edf8b1","#c7e9b4","#7fcdbb","#41b6c4","#1d91c0","#225ea8","#253494","#081d58"],Purples:["#fcfbfd","#efedf5","#dadaeb","#bcbddc","#9e9ac8","#807dba","#6a51a3","#54278f","#3f007d"],GnBu:["#f7fcf0","#e0f3db","#ccebc5","#a8ddb5","#7bccc4","#4eb3d3","#2b8cbe","#0868ac","#084081"],Greys:["#ffffff","#f0f0f0","#d9d9d9","#bdbdbd","#969696","#737373","#525252","#252525","#000000"],YlOrRd:["#ffffcc","#ffeda0","#fed976","#feb24c","#fd8d3c","#fc4e2a","#e31a1c","#bd0026","#800026"],PuRd:["#f7f4f9","#e7e1ef","#d4b9da","#c994c7","#df65b0","#e7298a","#ce1256","#980043","#67001f"],Blues:["#f7fbff","#deebf7","#c6dbef","#9ecae1","#6baed6","#4292c6","#2171b5","#08519c","#08306b"],PuBuGn:["#fff7fb","#ece2f0","#d0d1e6","#a6bddb","#67a9cf","#3690c0","#02818a","#016c59","#014636"],Viridis:["#440154","#482777","#3f4a8a","#31678e","#26838f","#1f9d8a","#6cce5a","#b6de2b","#fee825"],Spectral:["#9e0142","#d53e4f","#f46d43","#fdae61","#fee08b","#ffffbf","#e6f598","#abdda4","#66c2a5","#3288bd","#5e4fa2"],RdYlGn:["#a50026","#d73027","#f46d43","#fdae61","#fee08b","#ffffbf","#d9ef8b","#a6d96a","#66bd63","#1a9850","#006837"],RdBu:["#67001f","#b2182b","#d6604d","#f4a582","#fddbc7","#f7f7f7","#d1e5f0","#92c5de","#4393c3","#2166ac","#053061"],PiYG:["#8e0152","#c51b7d","#de77ae","#f1b6da","#fde0ef","#f7f7f7","#e6f5d0","#b8e186","#7fbc41","#4d9221","#276419"],PRGn:["#40004b","#762a83","#9970ab","#c2a5cf","#e7d4e8","#f7f7f7","#d9f0d3","#a6dba0","#5aae61","#1b7837","#00441b"],RdYlBu:["#a50026","#d73027","#f46d43","#fdae61","#fee090","#ffffbf","#e0f3f8","#abd9e9","#74add1","#4575b4","#313695"],BrBG:["#543005","#8c510a","#bf812d","#dfc27d","#f6e8c3","#f5f5f5","#c7eae5","#80cdc1","#35978f","#01665e","#003c30"],RdGy:["#67001f","#b2182b","#d6604d","#f4a582","#fddbc7","#ffffff","#e0e0e0","#bababa","#878787","#4d4d4d","#1a1a1a"],PuOr:["#7f3b08","#b35806","#e08214","#fdb863","#fee0b6","#f7f7f7","#d8daeb","#b2abd2","#8073ac","#542788","#2d004b"],Set2:["#66c2a5","#fc8d62","#8da0cb","#e78ac3","#a6d854","#ffd92f","#e5c494","#b3b3b3"],Accent:["#7fc97f","#beaed4","#fdc086","#ffff99","#386cb0","#f0027f","#bf5b17","#666666"],Set1:["#e41a1c","#377eb8","#4daf4a","#984ea3","#ff7f00","#ffff33","#a65628","#f781bf","#999999"],Set3:["#8dd3c7","#ffffb3","#bebada","#fb8072","#80b1d3","#fdb462","#b3de69","#fccde5","#d9d9d9","#bc80bd","#ccebc5","#ffed6f"],Dark2:["#1b9e77","#d95f02","#7570b3","#e7298a","#66a61e","#e6ab02","#a6761d","#666666"],Paired:["#a6cee3","#1f78b4","#b2df8a","#33a02c","#fb9a99","#e31a1c","#fdbf6f","#ff7f00","#cab2d6","#6a3d9a","#ffff99","#b15928"],Pastel2:["#b3e2cd","#fdcdac","#cbd5e8","#f4cae4","#e6f5c9","#fff2ae","#f1e2cc","#cccccc"],Pastel1:["#fbb4ae","#b3cde3","#ccebc5","#decbe4","#fed9a6","#ffffcc","#e5d8bd","#fddaec","#f2f2f2"]},mh=Object.keys(Ba),Gl=new Map(mh.map(n=>[n.toLowerCase(),n])),km=typeof Proxy=="function"?new Proxy(Ba,{get(n,e){const t=e.toLowerCase();if(Gl.has(t))return n[Gl.get(t)]},getOwnPropertyNames(){return Object.getOwnPropertyNames(mh)}}):Ba,Um=(...n)=>{n=tt(n,"cmyk");const[e,t,i,s]=n,r=n.length>4?n[4]:1;return s===1?[0,0,0,r]:[e>=1?0:255*(1-e)*(1-s),t>=1?0:255*(1-t)*(1-s),i>=1?0:255*(1-i)*(1-s),r]},{max:Hl}=Math,Nm=(...n)=>{let[e,t,i]=tt(n,"rgb");e=e/255,t=t/255,i=i/255;const s=1-Hl(e,Hl(t,i)),r=s<1?1/(1-s):0,o=(1-e-s)*r,a=(1-t-s)*r,l=(1-i-s)*r;return[o,a,l,s]};we.prototype.cmyk=function(){return Nm(this._rgb)};const Om=(...n)=>new we(...n,"cmyk");Object.assign(ht,{cmyk:Om});et.format.cmyk=Um;et.autodetect.push({p:2,test:(...n)=>{if(n=tt(n,"cmyk"),ut(n)==="array"&&n.length===4)return"cmyk"}});const Fm=(...n)=>{const e=tt(n,"hsla");let t=js(n)||"lsa";return e[0]=Un(e[0]||0)+"deg",e[1]=Un(e[1]*100)+"%",e[2]=Un(e[2]*100)+"%",t==="hsla"||e.length>3&&e[3]<1?(e[3]="/ "+(e.length>3?e[3]:1),t="hsla"):e.length=3,`${t.substr(0,3)}(${e.join(" ")})`},zm=(...n)=>{const e=tt(n,"lab");let t=js(n)||"lab";return e[0]=Un(e[0])+"%",e[1]=Un(e[1]),e[2]=Un(e[2]),t==="laba"||e.length>3&&e[3]<1?e[3]="/ "+(e.length>3?e[3]:1):e.length=3,`lab(${e.join(" ")})`},Bm=(...n)=>{const e=tt(n,"lch");let t=js(n)||"lab";return e[0]=Un(e[0])+"%",e[1]=Un(e[1]),e[2]=isNaN(e[2])?"none":Un(e[2])+"deg",t==="lcha"||e.length>3&&e[3]<1?e[3]="/ "+(e.length>3?e[3]:1):e.length=3,`lch(${e.join(" ")})`},Gm=(...n)=>{const e=tt(n,"lab");return e[0]=Un(e[0]*100)+"%",e[1]=Fa(e[1]),e[2]=Fa(e[2]),e.length>3&&e[3]<1?e[3]="/ "+(e.length>3?e[3]:1):e.length=3,`oklab(${e.join(" ")})`},gh=(...n)=>{const[e,t,i,...s]=tt(n,"rgb"),[r,o,a]=ul(e,t,i),[l,c,f]=ch(r,o,a);return[l,c,f,...s.length>0&&s[0]<1?[s[0]]:[]]},Hm=(...n)=>{const e=tt(n,"lch");return e[0]=Un(e[0]*100)+"%",e[1]=Fa(e[1]),e[2]=isNaN(e[2])?"none":Un(e[2])+"deg",e.length>3&&e[3]<1?e[3]="/ "+(e.length>3?e[3]:1):e.length=3,`oklch(${e.join(" ")})`},{round:Ko}=Math,Vm=(...n)=>{const e=tt(n,"rgba");let t=js(n)||"rgb";if(t.substr(0,3)==="hsl")return Fm(fh(e),t);if(t.substr(0,3)==="lab"){const i=Mr();vi("d50");const s=zm(ol(e),t);return vi(i),s}if(t.substr(0,3)==="lch"){const i=Mr();vi("d50");const s=Bm(ll(e),t);return vi(i),s}return t.substr(0,5)==="oklab"?Gm(ul(e)):t.substr(0,5)==="oklch"?Hm(gh(e)):(e[0]=Ko(e[0]),e[1]=Ko(e[1]),e[2]=Ko(e[2]),(t==="rgba"||e.length>3&&e[3]<1)&&(e[3]="/ "+(e.length>3?e[3]:1),t="rgba"),`${t.substr(0,3)}(${e.slice(0,t==="rgb"?3:4).join(" ")})`)},_h=(...n)=>{n=tt(n,"lch");const[e,t,i,...s]=n,[r,o,a]=lh(e,t,i),[l,c,f]=cl(r,o,a);return[l,c,f,...s.length>0&&s[0]<1?[s[0]]:[]]},bi=/((?:-?\d+)|(?:-?\d+(?:\.\d+)?)%|none)/.source,jn=/((?:-?(?:\d+(?:\.\d*)?|\.\d+)%?)|none)/.source,vo=/((?:-?(?:\d+(?:\.\d*)?|\.\d+)%)|none)/.source,Nn=/\s*/.source,qs=/\s+/.source,fl=/\s*,\s*/.source,To=/((?:-?(?:\d+(?:\.\d*)?|\.\d+)(?:deg)?)|none)/.source,Ys=/\s*(?:\/\s*((?:[01]|[01]?\.\d+)|\d+(?:\.\d+)?%))?/.source,vh=new RegExp("^rgba?\\("+Nn+[bi,bi,bi].join(qs)+Ys+"\\)$"),bh=new RegExp("^rgb\\("+Nn+[bi,bi,bi].join(fl)+Nn+"\\)$"),Mh=new RegExp("^rgba\\("+Nn+[bi,bi,bi,jn].join(fl)+Nn+"\\)$"),yh=new RegExp("^hsla?\\("+Nn+[To,vo,vo].join(qs)+Ys+"\\)$"),Sh=new RegExp("^hsl?\\("+Nn+[To,vo,vo].join(fl)+Nn+"\\)$"),wh=/^hsla\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/,xh=new RegExp("^lab\\("+Nn+[jn,jn,jn].join(qs)+Ys+"\\)$"),Eh=new RegExp("^lch\\("+Nn+[jn,jn,To].join(qs)+Ys+"\\)$"),Ah=new RegExp("^oklab\\("+Nn+[jn,jn,jn].join(qs)+Ys+"\\)$"),Th=new RegExp("^oklch\\("+Nn+[jn,jn,To].join(qs)+Ys+"\\)$"),{round:Ch}=Math,rs=n=>n.map((e,t)=>t<=2?Zi(Ch(e),0,255):e),Ft=(n,e=0,t=100,i=!1)=>(typeof n=="string"&&n.endsWith("%")&&(n=parseFloat(n.substring(0,n.length-1))/100,i?n=e+(n+1)*.5*(t-e):n=e+n*(t-e)),+n),an=(n,e)=>n==="none"?e:n,hl=n=>{if(n=n.toLowerCase().trim(),n==="transparent")return[0,0,0,0];let e;if(et.format.named)try{return et.format.named(n)}catch{}if((e=n.match(vh))||(e=n.match(bh))){let t=e.slice(1,4);for(let s=0;s<3;s++)t[s]=+Ft(an(t[s],0),0,255);t=rs(t);const i=e[4]!==void 0?+Ft(e[4],0,1):1;return t[3]=i,t}if(e=n.match(Mh)){const t=e.slice(1,5);for(let i=0;i<4;i++)t[i]=+Ft(t[i],0,255);return t}if((e=n.match(yh))||(e=n.match(Sh))){const t=e.slice(1,4);t[0]=+an(t[0].replace("deg",""),0),t[1]=+Ft(an(t[1],0),0,100)*.01,t[2]=+Ft(an(t[2],0),0,100)*.01;const i=rs(za(t)),s=e[4]!==void 0?+Ft(e[4],0,1):1;return i[3]=s,i}if(e=n.match(wh)){const t=e.slice(1,4);t[1]*=.01,t[2]*=.01;const i=za(t);for(let s=0;s<3;s++)i[s]=Ch(i[s]);return i[3]=+e[4],i}if(e=n.match(xh)){const t=e.slice(1,4);t[0]=Ft(an(t[0],0),0,100),t[1]=Ft(an(t[1],0),-125,125,!0),t[2]=Ft(an(t[2],0),-125,125,!0);const i=Mr();vi("d50");const s=rs(rl(t));vi(i);const r=e[4]!==void 0?+Ft(e[4],0,1):1;return s[3]=r,s}if(e=n.match(Eh)){const t=e.slice(1,4);t[0]=Ft(t[0],0,100),t[1]=Ft(an(t[1],0),0,150,!1),t[2]=+an(t[2].replace("deg",""),0);const i=Mr();vi("d50");const s=rs(al(t));vi(i);const r=e[4]!==void 0?+Ft(e[4],0,1):1;return s[3]=r,s}if(e=n.match(Ah)){const t=e.slice(1,4);t[0]=Ft(an(t[0],0),0,1),t[1]=Ft(an(t[1],0),-.4,.4,!0),t[2]=Ft(an(t[2],0),-.4,.4,!0);const i=rs(cl(t)),s=e[4]!==void 0?+Ft(e[4],0,1):1;return i[3]=s,i}if(e=n.match(Th)){const t=e.slice(1,4);t[0]=Ft(an(t[0],0),0,1),t[1]=Ft(an(t[1],0),0,.4,!1),t[2]=+an(t[2].replace("deg",""),0);const i=rs(_h(t)),s=e[4]!==void 0?+Ft(e[4],0,1):1;return i[3]=s,i}};hl.test=n=>vh.test(n)||yh.test(n)||xh.test(n)||Eh.test(n)||Ah.test(n)||Th.test(n)||bh.test(n)||Mh.test(n)||Sh.test(n)||wh.test(n)||n==="transparent";we.prototype.css=function(n){return Vm(this._rgb,n)};const Wm=(...n)=>new we(...n,"css");ht.css=Wm;et.format.css=hl;et.autodetect.push({p:5,test:(n,...e)=>{if(!e.length&&ut(n)==="string"&&hl.test(n))return"css"}});et.format.gl=(...n)=>{const e=tt(n,"rgba");return e[0]*=255,e[1]*=255,e[2]*=255,e};const jm=(...n)=>new we(...n,"gl");ht.gl=jm;we.prototype.gl=function(){const n=this._rgb;return[n[0]/255,n[1]/255,n[2]/255,n[3]]};we.prototype.hex=function(n){return rh(this._rgb,n)};const Xm=(...n)=>new we(...n,"hex");ht.hex=Xm;et.format.hex=sh;et.autodetect.push({p:4,test:(n,...e)=>{if(!e.length&&ut(n)==="string"&&[3,4,5,6,7,8,9].indexOf(n.length)>=0)return"hex"}});const{log:Ir}=Math,Ph=n=>{const e=n/100;let t,i,s;return e<66?(t=255,i=e<6?0:-155.25485562709179-.44596950469579133*(i=e-2)+104.49216199393888*Ir(i),s=e<20?0:-254.76935184120902+.8274096064007395*(s=e-10)+115.67994401066147*Ir(s)):(t=351.97690566805693+.114206453784165*(t=e-55)-40.25366309332127*Ir(t),i=325.4494125711974+.07943456536662342*(i=e-50)-28.0852963507957*Ir(i),s=255),[t,i,s,1]},{round:qm}=Math,Ym=(...n)=>{const e=tt(n,"rgb"),t=e[0],i=e[2];let s=1e3,r=4e4;const o=.4;let a;for(;r-s>o;){a=(r+s)*.5;const l=Ph(a);l[2]/l[0]>=i/t?r=a:s=a}return qm(a)};we.prototype.temp=we.prototype.kelvin=we.prototype.temperature=function(){return Ym(this._rgb)};const Qo=(...n)=>new we(...n,"temp");Object.assign(ht,{temp:Qo,kelvin:Qo,temperature:Qo});et.format.temp=et.format.kelvin=et.format.temperature=Ph;we.prototype.oklch=function(){return gh(this._rgb)};const Zm=(...n)=>new we(...n,"oklch");Object.assign(ht,{oklch:Zm});et.format.oklch=_h;et.autodetect.push({p:2,test:(...n)=>{if(n=tt(n,"oklch"),ut(n)==="array"&&n.length===3)return"oklch"}});Object.assign(ht,{analyze:dh,average:Kp,bezier:nm,blend:qn,brewer:km,Color:we,colors:Ns,contrast:wm,contrastAPCA:Am,cubehelix:mm,deltaE:Lm,distance:Rm,input:et,interpolate:Os,limits:ph,mix:Os,random:bm,scale:_o,scales:Im,valid:Dm});/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dl="151",Km=0,Vl=1,Qm=2,Lh=1,Rh=2,ur=3,Ri=0,yn=1,Jn=2,Pi=0,Rs=1,Wl=2,jl=3,Xl=4,Jm=5,xs=100,$m=101,e0=102,ql=103,Yl=104,t0=200,n0=201,i0=202,s0=203,Dh=204,Ih=205,r0=206,o0=207,a0=208,l0=209,c0=210,u0=0,f0=1,h0=2,Ga=3,d0=4,p0=5,m0=6,g0=7,kh=0,_0=1,v0=2,ti=0,b0=1,M0=2,y0=3,Uh=4,S0=5,Nh=300,Fs=301,zs=302,Ha=303,Va=304,Co=306,Wa=1e3,Vn=1001,ja=1002,un=1003,Zl=1004,Jo=1005,Dn=1006,w0=1007,yr=1008,$i=1009,x0=1010,E0=1011,Oh=1012,A0=1013,qi=1014,Yi=1015,Sr=1016,T0=1017,C0=1018,Ds=1020,P0=1021,Wn=1023,L0=1024,R0=1025,Ki=1026,Bs=1027,D0=1028,I0=1029,k0=1030,U0=1031,N0=1033,$o=33776,ea=33777,ta=33778,na=33779,Kl=35840,Ql=35841,Jl=35842,$l=35843,O0=36196,ec=37492,tc=37496,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,uc=37816,fc=37817,hc=37818,dc=37819,pc=37820,mc=37821,ia=36492,F0=36283,gc=36284,_c=36285,vc=36286,Di=3e3,xt=3001,z0=3200,B0=3201,Fh=0,G0=1,Kn="srgb",wr="srgb-linear",zh="display-p3",sa=7680,H0=519,bc=35044,Mc="300 es",Xa=1035;class Zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yc=1234567;const _r=Math.PI/180,xr=180/Math.PI;function Ks(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function hn(n,e,t){return Math.max(e,Math.min(t,n))}function pl(n,e){return(n%e+e)%e}function V0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function W0(n,e,t){return n!==e?(t-n)/(e-n):0}function vr(n,e,t){return(1-t)*n+t*e}function j0(n,e,t,i){return vr(n,e,1-Math.exp(-t*i))}function X0(n,e=1){return e-Math.abs(pl(n,e*2)-e)}function q0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Y0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Z0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function K0(n,e){return n+Math.random()*(e-n)}function Q0(n){return n*(.5-Math.random())}function J0(n){n!==void 0&&(yc=n);let e=yc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $0(n){return n*_r}function eg(n){return n*xr}function qa(n){return(n&n-1)===0&&n!==0}function tg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ng(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),f=o((e+i)/2),h=r((e-i)/2),u=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*f,l*h,l*u,a*c);break;case"YZY":n.set(l*u,a*f,l*h,a*c);break;case"ZXZ":n.set(l*h,l*u,a*f,a*c);break;case"XZX":n.set(a*f,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*f,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fr(n,e){switch(e.constructor){case Float32Array:return n;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _n(n,e){switch(e.constructor){case Float32Array:return n;case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Qt={DEG2RAD:_r,RAD2DEG:xr,generateUUID:Ks,clamp:hn,euclideanModulo:pl,mapLinear:V0,inverseLerp:W0,lerp:vr,damp:j0,pingpong:X0,smoothstep:q0,smootherstep:Y0,randInt:Z0,randFloat:K0,randFloatSpread:Q0,seededRandom:J0,degToRad:$0,radToDeg:eg,isPowerOfTwo:qa,ceilPowerOfTwo:tg,floorPowerOfTwo:Bh,setQuaternionFromProperEuler:ng,normalize:_n,denormalize:fr};class pt{constructor(e=0,t=0){pt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,i,s,r,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],p=i[5],g=i[8],_=s[0],m=s[3],d=s[6],v=s[1],y=s[4],M=s[7],E=s[2],A=s[5],T=s[8];return r[0]=o*_+a*v+l*E,r[3]=o*m+a*y+l*A,r[6]=o*d+a*M+l*T,r[1]=c*_+f*v+h*E,r[4]=c*m+f*y+h*A,r[7]=c*d+f*M+h*T,r[2]=u*_+p*v+g*E,r[5]=u*m+p*y+g*A,r[8]=u*d+p*M+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*r,p=c*r-o*l,g=t*h+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*c-f*i)*_,e[2]=(a*i-s*o)*_,e[3]=u*_,e[4]=(f*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ra.makeScale(e,t)),this}rotate(e){return this.premultiply(ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(ra.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ra=new dt;function Gh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Er(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const ig=new dt().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),sg=new dt().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]);function rg(n){return n.convertSRGBToLinear().applyMatrix3(sg)}function og(n){return n.applyMatrix3(ig).convertLinearToSRGB()}const ag={[wr]:n=>n,[Kn]:n=>n.convertSRGBToLinear(),[zh]:rg},lg={[wr]:n=>n,[Kn]:n=>n.convertLinearToSRGB(),[zh]:og},An={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(n){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!n},get workingColorSpace(){return wr},set workingColorSpace(n){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=ag[e],s=lg[t];if(i===void 0||s===void 0)throw new Error(`Unsupported color space conversion, "${e}" to "${t}".`);return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)}};let os;class Hh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{os===void 0&&(os=Er("canvas")),os.width=e.width,os.height=e.height;const i=os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){const t=Er("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Is(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Is(t[i]/255)*255):t[i]=Is(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class Vh{constructor(e=null){this.isSource=!0,this.uuid=Ks(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(aa(s[o].image)):r.push(aa(s[o]))}else r=aa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function aa(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Hh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cg=0;class Sn extends Zs{constructor(e=Sn.DEFAULT_IMAGE,t=Sn.DEFAULT_MAPPING,i=Vn,s=Vn,r=Dn,o=yr,a=Wn,l=$i,c=Sn.DEFAULT_ANISOTROPY,f=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ks(),this.name="",this.source=new Vh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Nh;Sn.DEFAULT_ANISOTROPY=1;class $t{constructor(e=0,t=0,i=0,s=1){$t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(p+1)/2,E=(d+1)/2,A=(f+u)/4,T=(h+_)/4,x=(g+m)/4;return y>M&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=T/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=x/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=T/r,s=x/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(u-f)/v,this.w=Math.acos((c+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ii extends Zs{constructor(e=1,t=1,i={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);const s={width:e,height:t,depth:1};this.texture=new Sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.internalFormat=i.internalFormat!==void 0?i.internalFormat:null,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Dn,this.depthBuffer=i.depthBuffer!==void 0?i.depthBuffer:!0,this.stencilBuffer=i.stencilBuffer!==void 0?i.stencilBuffer:!1,this.depthTexture=i.depthTexture!==void 0?i.depthTexture:null,this.samples=i.samples!==void 0?i.samples:0}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Vh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wh extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ug extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3];const u=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==u||c!==p||f!==g){let m=1-a;const d=l*u+c*p+f*g+h*_,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const E=Math.sqrt(y),A=Math.atan2(E,d*v);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}const M=a*v;if(l=l*m+u*M,c=c*m+p*M,f=f*m+g*M,h=h*m+_*M,m===1-a){const E=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=E,c*=E,f*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+f*h+l*p-c*u,e[t+1]=l*g+f*u+c*h-a*p,e[t+2]=c*g+f*p+a*u-l*h,e[t+3]=f*g-a*h-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),h=a(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*f*h+c*p*g,this._y=c*p*h-u*f*g,this._z=c*f*g+u*p*h,this._w=c*f*h-u*p*g;break;case"YXZ":this._x=u*f*h+c*p*g,this._y=c*p*h-u*f*g,this._z=c*f*g-u*p*h,this._w=c*f*h+u*p*g;break;case"ZXY":this._x=u*f*h-c*p*g,this._y=c*p*h+u*f*g,this._z=c*f*g+u*p*h,this._w=c*f*h-u*p*g;break;case"ZYX":this._x=u*f*h-c*p*g,this._y=c*p*h+u*f*g,this._z=c*f*g-u*p*h,this._w=c*f*h+u*p*g;break;case"YZX":this._x=u*f*h+c*p*g,this._y=c*p*h+u*f*g,this._z=c*f*g-u*p*h,this._w=c*f*h-u*p*g;break;case"XZY":this._x=u*f*h-c*p*g,this._y=c*p*h-u*f*g,this._z=c*f*g+u*p*h,this._w=c*f*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],u=i+a+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(f-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,i=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*s-a*i,f=l*i+a*t-r*s,h=l*s+r*i-o*t,u=-r*t-o*i-a*s;return this.x=c*l+u*-r+f*-a-h*-o,this.y=f*l+u*-o+h*-r-c*-a,this.z=h*l+u*-a+c*-o-f*-r,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const la=new G,Sc=new fn;class Tr{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){if(e.updateWorldMatrix(!1,!1),e.boundingBox!==void 0)e.boundingBox===null&&e.computeBoundingBox(),as.copy(e.boundingBox),as.applyMatrix4(e.matrixWorld),this.union(as);else{const s=e.geometry;if(s!==void 0)if(t&&s.attributes!==void 0&&s.attributes.position!==void 0){const r=s.attributes.position;for(let o=0,a=r.count;o<a;o++)fi.fromBufferAttribute(r,o).applyMatrix4(e.matrixWorld),this.expandByPoint(fi)}else s.boundingBox===null&&s.computeBoundingBox(),as.copy(s.boundingBox),as.applyMatrix4(e.matrixWorld),this.union(as)}const i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),kr.subVectors(this.max,ir),ls.subVectors(e.a,ir),cs.subVectors(e.b,ir),us.subVectors(e.c,ir),yi.subVectors(cs,ls),Si.subVectors(us,cs),Fi.subVectors(ls,us);let t=[0,-yi.z,yi.y,0,-Si.z,Si.y,0,-Fi.z,Fi.y,yi.z,0,-yi.x,Si.z,0,-Si.x,Fi.z,0,-Fi.x,-yi.y,yi.x,0,-Si.y,Si.x,0,-Fi.y,Fi.x,0];return!ca(t,ls,cs,us,kr)||(t=[1,0,0,0,1,0,0,0,1],!ca(t,ls,cs,us,kr))?!1:(Ur.crossVectors(yi,Si),t=[Ur.x,Ur.y,Ur.z],ca(t,ls,cs,us,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ui=[new G,new G,new G,new G,new G,new G,new G,new G],fi=new G,as=new Tr,ls=new G,cs=new G,us=new G,yi=new G,Si=new G,Fi=new G,ir=new G,kr=new G,Ur=new G,zi=new G;function ca(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zi.fromArray(n,r);const a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=e.dot(zi),c=t.dot(zi),f=i.dot(zi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const fg=new Tr,sr=new G,ua=new G;class Po{constructor(e=new G,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):fg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);const t=sr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(sr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(ua)),this.expandByPoint(sr.copy(e.center).sub(ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hi=new G,fa=new G,Nr=new G,wi=new G,ha=new G,Or=new G,da=new G;class ml{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){fa.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(fa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Nr),a=wi.dot(this.direction),l=-wi.dot(Nr),c=wi.lengthSq(),f=Math.abs(1-o*o);let h,u,p,g;if(f>0)if(h=o*l-a,u=o*a-l,g=r*f,h>=0)if(u>=-g)if(u<=g){const _=1/f;h*=_,u*=_,p=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fa).addScaledVector(Nr,u),p}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,i,s,r){ha.subVectors(t,e),Or.subVectors(i,e),da.crossVectors(ha,Or);let o=this.direction.dot(da),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wi.subVectors(this.origin,e);const l=a*this.direction.dot(Or.crossVectors(wi,Or));if(l<0)return null;const c=a*this.direction.dot(ha.cross(wi));if(c<0||l+c>o)return null;const f=-a*wi.dot(da);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,i,s,r,o,a,l,c,f,h,u,p,g,_,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/fs.setFromMatrixColumn(e,0).length(),r=1/fs.setFromMatrixColumn(e,1).length(),o=1/fs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=o*f,p=o*h,g=a*f,_=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*f,p=l*h,g=c*f,_=c*h;t[0]=u+_*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=p*a-g,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*f,p=l*h,g=c*f,_=c*h;t[0]=u-_*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*f,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*f,p=o*h,g=a*f,_=a*h;t[0]=l*f,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*f,t[4]=_-u*h,t[8]=g*h+p,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=p*h+g,t[10]=u-_*h}else if(e.order==="XZY"){const u=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=u*h+_,t[5]=o*f,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*f,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hg,e,dg)}lookAt(e,t,i){const s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),xi.crossVectors(i,Tn),xi.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),xi.crossVectors(i,Tn)),xi.normalize(),Fr.crossVectors(Tn,xi),s[0]=xi.x,s[4]=Fr.x,s[8]=Tn.x,s[1]=xi.y,s[5]=Fr.y,s[9]=Tn.y,s[2]=xi.z,s[6]=Fr.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],v=i[3],y=i[7],M=i[11],E=i[15],A=s[0],T=s[4],x=s[8],w=s[12],b=s[1],D=s[5],U=s[9],P=s[13],O=s[2],V=s[6],q=s[10],k=s[14],B=s[3],Y=s[7],W=s[11],fe=s[15];return r[0]=o*A+a*b+l*O+c*B,r[4]=o*T+a*D+l*V+c*Y,r[8]=o*x+a*U+l*q+c*W,r[12]=o*w+a*P+l*k+c*fe,r[1]=f*A+h*b+u*O+p*B,r[5]=f*T+h*D+u*V+p*Y,r[9]=f*x+h*U+u*q+p*W,r[13]=f*w+h*P+u*k+p*fe,r[2]=g*A+_*b+m*O+d*B,r[6]=g*T+_*D+m*V+d*Y,r[10]=g*x+_*U+m*q+d*W,r[14]=g*w+_*P+m*k+d*fe,r[3]=v*A+y*b+M*O+E*B,r[7]=v*T+y*D+M*V+E*Y,r[11]=v*x+y*U+M*q+E*W,r[15]=v*w+y*P+M*k+E*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+r*l*h-s*c*h-r*a*u+i*c*u+s*a*p-i*l*p)+_*(+t*l*p-t*c*u+r*o*u-s*o*p+s*c*f-r*l*f)+m*(+t*c*h-t*a*p-r*o*h+i*o*p+r*a*f-i*c*f)+d*(-s*a*f-t*l*h+t*a*u+s*o*h-i*o*u+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],v=h*m*c-_*u*c+_*l*p-a*m*p-h*l*d+a*u*d,y=g*u*c-f*m*c-g*l*p+o*m*p+f*l*d-o*u*d,M=f*_*c-g*h*c+g*a*p-o*_*p-f*a*d+o*h*d,E=g*h*l-f*_*l-g*a*u+o*_*u+f*a*m-o*h*m,A=t*v+i*y+s*M+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=v*T,e[1]=(_*u*r-h*m*r-_*s*p+i*m*p+h*s*d-i*u*d)*T,e[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*d+i*l*d)*T,e[3]=(h*l*r-a*u*r-h*s*c+i*u*c+a*s*p-i*l*p)*T,e[4]=y*T,e[5]=(f*m*r-g*u*r+g*s*p-t*m*p-f*s*d+t*u*d)*T,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*d-t*l*d)*T,e[7]=(o*u*r-f*l*r+f*s*c-t*u*c-o*s*p+t*l*p)*T,e[8]=M*T,e[9]=(g*h*r-f*_*r-g*i*p+t*_*p+f*i*d-t*h*d)*T,e[10]=(o*_*r-g*a*r+g*i*c-t*_*c-o*i*d+t*a*d)*T,e[11]=(f*a*r-o*h*r-f*i*c+t*h*c+o*i*p-t*a*p)*T,e[12]=E*T,e[13]=(f*_*s-g*h*s+g*i*u-t*_*u-f*i*m+t*h*m)*T,e[14]=(g*a*s-o*_*s-g*i*l+t*_*l+o*i*m-t*a*m)*T,e[15]=(o*h*s-f*a*s+f*i*l-t*h*l-o*i*u+t*a*u)*T,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,h=a+a,u=r*c,p=r*f,g=r*h,_=o*f,m=o*h,d=a*h,v=l*c,y=l*f,M=l*h,E=i.x,A=i.y,T=i.z;return s[0]=(1-(_+d))*E,s[1]=(p+M)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(u+d))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+y)*T,s[9]=(m-v)*T,s[10]=(1-(u+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=fs.set(s[0],s[1],s[2]).length();const o=fs.set(s[4],s[5],s[6]).length(),a=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],On.copy(this);const c=1/r,f=1/o,h=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=f,On.elements[5]*=f,On.elements[6]*=f,On.elements[8]*=h,On.elements[9]*=h,On.elements[10]*=h,t.setFromRotationMatrix(On),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o){const a=this.elements,l=2*r/(t-e),c=2*r/(i-s),f=(t+e)/(t-e),h=(i+s)/(i-s),u=-(o+r)/(o-r),p=-2*o*r/(o-r);return a[0]=l,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=c,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=p,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,i,s,r,o){const a=this.elements,l=1/(t-e),c=1/(i-s),f=1/(o-r),h=(t+e)*l,u=(i+s)*c,p=(o+r)*f;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-h,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-u,a[2]=0,a[6]=0,a[10]=-2*f,a[14]=-p,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const fs=new G,On=new Dt,hg=new G(0,0,0),dg=new G(1,1,1),xi=new G,Fr=new G,Tn=new G,wc=new Dt,xc=new fn;class Qs{constructor(e=0,t=0,i=0,s=Qs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xc.setFromEuler(this),this.setFromQuaternion(xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qs.DEFAULT_ORDER="XYZ";class gl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pg=0;const Ec=new G,hs=new fn,di=new Dt,zr=new G,rr=new G,mg=new G,gg=new fn,Ac=new G(1,0,0),Tc=new G(0,1,0),Cc=new G(0,0,1),_g={type:"added"},Pc={type:"removed"};class Bt extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new G,t=new Qs,i=new fn,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new dt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(Ac,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(Cc,e)}translateOnAxis(e,t){return Ec.copy(e).applyQuaternion(this.quaternion),this.position.add(Ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ac,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(Cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zr.copy(e):zr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(rr,zr,this.up):di.lookAt(zr,rr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(di),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(_g)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pc)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(Pc)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let i=[];this[e]===t&&i.push(this);for(let s=0,r=this.children.length;s<r;s++){const o=this.children[s].getObjectsByProperty(e,t);o.length>0&&(i=i.concat(o))}return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++){const r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Bt.DEFAULT_UP=new G(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new G,pi=new G,pa=new G,mi=new G,ds=new G,ps=new G,Lc=new G,ma=new G,ga=new G,_a=new G;let Br=!1;class Gn{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fn.subVectors(e,t),s.cross(Fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fn.subVectors(s,t),pi.subVectors(i,t),pa.subVectors(e,t);const o=Fn.dot(Fn),a=Fn.dot(pi),l=Fn.dot(pa),c=pi.dot(pi),f=pi.dot(pa),h=o*c-a*a;if(h===0)return r.set(-2,-1,-1);const u=1/h,p=(c*l-a*f)*u,g=(o*f-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,mi),mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getUV(e,t,i,s,r,o,a,l){return Br===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Br=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,mi),l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l}static isFrontFacing(e,t,i,s){return Fn.subVectors(i,t),pi.subVectors(e,t),Fn.cross(pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Fn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Br===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Br=!0),Gn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return Gn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;ds.subVectors(s,i),ps.subVectors(r,i),ma.subVectors(e,i);const l=ds.dot(ma),c=ps.dot(ma);if(l<=0&&c<=0)return t.copy(i);ga.subVectors(e,s);const f=ds.dot(ga),h=ps.dot(ga);if(f>=0&&h<=f)return t.copy(s);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(ds,o);_a.subVectors(e,r);const p=ds.dot(_a),g=ps.dot(_a);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(ps,a);const m=f*g-p*h;if(m<=0&&h-f>=0&&p-g>=0)return Lc.subVectors(r,s),a=(h-f)/(h-f+(p-g)),t.copy(s).addScaledVector(Lc,a);const d=1/(m+_+u);return o=_*d,a=u*d,t.copy(i).addScaledVector(ds,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let vg=0;class Js extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=Rs,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Dh,this.blendDst=Ih,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=this.transparent),i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.stencilWrite=this.stencilWrite,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(i.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(i.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(i.wireframe=this.wireframe),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=this.flatShading),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function va(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class yt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&i===void 0?this.set(e):this.setRGB(e,t,i)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,An.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=An.workingColorSpace){return this.r=e,this.g=t,this.b=i,An.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=An.workingColorSpace){if(e=pl(e,1),t=hn(t,0,1),i=hn(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=va(o,r,e+1/3),this.g=va(o,r,e),this.b=va(o,r,e-1/3)}return An.toWorkingColorSpace(this,s),this}setStyle(e,t=Kn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,An.toWorkingColorSpace(this,t),i(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,An.toWorkingColorSpace(this,t),i(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){const l=parseFloat(r[1])/360,c=parseFloat(r[2])/100,f=parseFloat(r[3])/100;return i(r[4]),this.setHSL(l,c,f,t)}break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){const i=jh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return An.fromWorkingColorSpace(tn.copy(this),e),hn(tn.r*255,0,255)<<16^hn(tn.g*255,0,255)<<8^hn(tn.b*255,0,255)<<0}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=An.workingColorSpace){An.fromWorkingColorSpace(tn.copy(this),t);const i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=An.workingColorSpace){return An.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Kn){An.fromWorkingColorSpace(tn.copy(this),e);const t=tn.r,i=tn.g,s=tn.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${t*255|0},${i*255|0},${s*255|0})`}offsetHSL(e,t,i){return this.getHSL(zn),zn.h+=e,zn.s+=t,zn.l+=i,this.setHSL(zn.h,zn.s,zn.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Gr);const i=vr(zn.h,Gr.h,t),s=vr(zn.s,Gr.s,t),r=vr(zn.l,Gr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new yt;yt.NAMES=jh;class Lo extends Js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zt=new G,Hr=new pt;class ni{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bc,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fr(t,this.array)),t}setX(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fr(t,this.array)),t}setY(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fr(t,this.array)),t}setW(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array),s=_n(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bc&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class Xh extends ni{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class qh extends ni{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ct extends ni{constructor(e,t,i){super(new Float32Array(e),t,i)}}let bg=0;const Rn=new Dt,ba=new Bt,ms=new G,Cn=new Tr,or=new Tr,Wt=new G;class gn extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?qh:Xh)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,i){return Rn.makeTranslation(e,t,i),this.applyMatrix4(Rn),this}scale(e,t,i){return Rn.makeScale(e,t,i),this.applyMatrix4(Rn),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){const t=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ct(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(Cn.min,or.min),Cn.expandByPoint(Wt),Wt.addVectors(Cn.max,or.max),Cn.expandByPoint(Wt)):(Cn.expandByPoint(or.min),Cn.expandByPoint(or.max))}Cn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Wt.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(e,c),Wt.add(ms)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ni(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],f=[];for(let b=0;b<a;b++)c[b]=new G,f[b]=new G;const h=new G,u=new G,p=new G,g=new pt,_=new pt,m=new pt,d=new G,v=new G;function y(b,D,U){h.fromArray(s,b*3),u.fromArray(s,D*3),p.fromArray(s,U*3),g.fromArray(o,b*2),_.fromArray(o,D*2),m.fromArray(o,U*2),u.sub(h),p.sub(h),_.sub(g),m.sub(g);const P=1/(_.x*m.y-m.x*_.y);!isFinite(P)||(d.copy(u).multiplyScalar(m.y).addScaledVector(p,-_.y).multiplyScalar(P),v.copy(p).multiplyScalar(_.x).addScaledVector(u,-m.x).multiplyScalar(P),c[b].add(d),c[D].add(d),c[U].add(d),f[b].add(v),f[D].add(v),f[U].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let b=0,D=M.length;b<D;++b){const U=M[b],P=U.start,O=U.count;for(let V=P,q=P+O;V<q;V+=3)y(i[V+0],i[V+1],i[V+2])}const E=new G,A=new G,T=new G,x=new G;function w(b){T.fromArray(r,b*3),x.copy(T);const D=c[b];E.copy(D),E.sub(T.multiplyScalar(T.dot(D))).normalize(),A.crossVectors(x,D);const P=A.dot(f[b])<0?-1:1;l[b*4]=E.x,l[b*4+1]=E.y,l[b*4+2]=E.z,l[b*4+3]=P}for(let b=0,D=M.length;b<D;++b){const U=M[b],P=U.start,O=U.count;for(let V=P,q=P+O;V<q;V+=3)w(i[V+0]),w(i[V+1]),w(i[V+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ni(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,f=new G,h=new G;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeGeometries() instead."),this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*f;for(let d=0;d<f;d++)u[g++]=c[p++]}return new ni(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){const u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],h=r[c];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rc=new Dt,Yn=new ml,Vr=new Po,Dc=new G,gs=new G,_s=new G,vs=new G,Ma=new G,Wr=new G,jr=new pt,Xr=new pt,qr=new pt,Ic=new G,kc=new G,Uc=new G,Yr=new G,Zr=new G;class Ne extends Bt{constructor(e=new gn,t=new Lo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Wr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],h=r[l];f!==0&&(Ma.fromBufferAttribute(h,e),o?Wr.addScaledVector(Ma,f):Wr.addScaledVector(Ma.sub(t),f))}t.add(Wr)}return this.isSkinnedMesh&&this.applyBoneTransform(e,t),t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;if(s===void 0||(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(r),Yn.copy(e.ray).recast(e.near),Vr.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Vr,Dc)===null||Yn.origin.distanceToSquared(Dc)>(e.far-e.near)**2))||(Rc.copy(r).invert(),Yn.copy(e.ray).applyMatrix4(Rc),i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1))return;let o;const a=i.index,l=i.attributes.position,c=i.attributes.uv,f=i.attributes.uv2,h=i.attributes.normal,u=i.groups,p=i.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,_=u.length;g<_;g++){const m=u[g],d=s[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,E=y;M<E;M+=3){const A=a.getX(M),T=a.getX(M+1),x=a.getX(M+2);o=Kr(this,d,e,Yn,c,f,h,A,T,x),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const v=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);o=Kr(this,s,e,Yn,c,f,h,v,y,M),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,_=u.length;g<_;g++){const m=u[g],d=s[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,E=y;M<E;M+=3){const A=M,T=M+1,x=M+2;o=Kr(this,d,e,Yn,c,f,h,A,T,x),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const v=m,y=m+1,M=m+2;o=Kr(this,s,e,Yn,c,f,h,v,y,M),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function Mg(n,e,t,i,s,r,o,a){let l;if(e.side===yn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ri,a),l===null)return null;Zr.copy(a),Zr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:n}}function Kr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,gs),n.getVertexPosition(l,_s),n.getVertexPosition(c,vs);const f=Mg(n,e,t,i,gs,_s,vs,Yr);if(f){s&&(jr.fromBufferAttribute(s,a),Xr.fromBufferAttribute(s,l),qr.fromBufferAttribute(s,c),f.uv=Gn.getInterpolation(Yr,gs,_s,vs,jr,Xr,qr,new pt)),r&&(jr.fromBufferAttribute(r,a),Xr.fromBufferAttribute(r,l),qr.fromBufferAttribute(r,c),f.uv2=Gn.getInterpolation(Yr,gs,_s,vs,jr,Xr,qr,new pt)),o&&(Ic.fromBufferAttribute(o,a),kc.fromBufferAttribute(o,l),Uc.fromBufferAttribute(o,c),f.normal=Gn.getInterpolation(Yr,gs,_s,vs,Ic,kc,Uc,new G),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new G,materialIndex:0};Gn.getNormal(gs,_s,vs,h.normal),f.face=h}return f}class kt extends gn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(f,3)),this.setAttribute("uv",new Ct(h,2));function g(_,m,d,v,y,M,E,A,T,x,w){const b=M/T,D=E/x,U=M/2,P=E/2,O=A/2,V=T+1,q=x+1;let k=0,B=0;const Y=new G;for(let W=0;W<q;W++){const fe=W*D-P;for(let Z=0;Z<V;Z++){const z=Z*b-U;Y[_]=z*v,Y[m]=fe*y,Y[d]=O,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[d]=A>0?1:-1,f.push(Y.x,Y.y,Y.z),h.push(Z/T),h.push(1-W/x),k+=1}}for(let W=0;W<x;W++)for(let fe=0;fe<T;fe++){const Z=u+fe+V*W,z=u+fe+V*(W+1),X=u+(fe+1)+V*(W+1),ie=u+(fe+1)+V*W;l.push(Z,z,ie),l.push(z,X,ie),B+=6}a.addGroup(p,B,w),p+=B,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Gs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ln(n){const e={};for(let t=0;t<n.length;t++){const i=Gs(n[t]);for(const s in i)e[s]=i[s]}return e}function yg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yh(n){return n.getRenderTarget()===null&&n.outputEncoding===xt?Kn:wr}const Zh={clone:Gs,merge:ln};var Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends Js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Kh extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Pn extends Kh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_r*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const bs=-90,Ms=1;class xg extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i;const s=new Pn(bs,Ms,e,t);s.layers=this.layers,s.up.set(0,1,0),s.lookAt(1,0,0),this.add(s);const r=new Pn(bs,Ms,e,t);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const o=new Pn(bs,Ms,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);const a=new Pn(bs,Ms,e,t);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(0,-1,0),this.add(a);const l=new Pn(bs,Ms,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const c=new Pn(bs,Ms,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const i=this.renderTarget,[s,r,o,a,l,c]=this.children,f=e.getRenderTarget(),h=e.toneMapping,u=e.xr.enabled;e.toneMapping=ti,e.xr.enabled=!1;const p=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0),e.render(t,s),e.setRenderTarget(i,1),e.render(t,r),e.setRenderTarget(i,2),e.render(t,o),e.setRenderTarget(i,3),e.render(t,a),e.setRenderTarget(i,4),e.render(t,l),i.texture.generateMipmaps=p,e.setRenderTarget(i,5),e.render(t,c),e.setRenderTarget(f),e.toneMapping=h,e.xr.enabled=u,i.texture.needsPMREMUpdate=!0}}class Qh extends Sn{constructor(e,t,i,s,r,o,a,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Eg extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kt(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Pi});r.uniforms.tEquirect.value=t;const o=new Ne(s,r),a=t.minFilter;return t.minFilter===yr&&(t.minFilter=Dn),new xg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const ya=new G,Ag=new G,Tg=new dt;class Hi{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ya.subVectors(i,t).cross(Ag.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ya),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Tg.getNormalMatrix(e),s=this.coplanarPoint(ya).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new Po,Qr=new G;class _l{constructor(e=new Hi,t=new Hi,i=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e){const t=this.planes,i=e.elements,s=i[0],r=i[1],o=i[2],a=i[3],l=i[4],c=i[5],f=i[6],h=i[7],u=i[8],p=i[9],g=i[10],_=i[11],m=i[12],d=i[13],v=i[14],y=i[15];return t[0].setComponents(a-s,h-l,_-u,y-m).normalize(),t[1].setComponents(a+s,h+l,_+u,y+m).normalize(),t[2].setComponents(a+r,h+c,_+p,y+d).normalize(),t[3].setComponents(a-r,h-c,_-p,y-d).normalize(),t[4].setComponents(a-o,h-f,_-g,y-v).normalize(),t[5].setComponents(a+o,h+f,_+g,y+v).normalize(),this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Qr.x=s.normal.x>0?e.max.x:e.min.x,Qr.y=s.normal.y>0?e.max.y:e.min.y,Qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jh(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Cg(n,e){const t=e.isWebGL2,i=new WeakMap;function s(c,f){const h=c.array,u=c.usage,p=n.createBuffer();n.bindBuffer(f,p),n.bufferData(f,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=5126;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=5123;else if(h instanceof Int16Array)g=5122;else if(h instanceof Uint32Array)g=5125;else if(h instanceof Int32Array)g=5124;else if(h instanceof Int8Array)g=5120;else if(h instanceof Uint8Array)g=5121;else if(h instanceof Uint8ClampedArray)g=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version}}function r(c,f,h){const u=f.array,p=f.updateRange;n.bindBuffer(h,c),p.count===-1?n.bufferSubData(h,0,u):(t?n.bufferSubData(h,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):n.bufferSubData(h,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),f.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const f=i.get(c);f&&(n.deleteBuffer(f.buffer),i.delete(c))}function l(c,f){if(c.isGLBufferAttribute){const u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);h===void 0?i.set(c,s(c,f)):h.version<c.version&&(r(h.buffer,c,f),h.version=c.version)}return{get:o,remove:a,update:l}}class Ro extends gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,h=e/a,u=t/l,p=[],g=[],_=[],m=[];for(let d=0;d<f;d++){const v=d*u-o;for(let y=0;y<c;y++){const M=y*h-r;g.push(M,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const y=v+c*d,M=v+c*(d+1),E=v+1+c*(d+1),A=v+1+c*d;p.push(y,M,A),p.push(M,E,A)}this.setIndex(p),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.width,e.height,e.widthSegments,e.heightSegments)}}var Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug="vec3 transformed = vec3( position );",Ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fg=`#ifdef USE_IRIDESCENCE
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
		float R21 = R12;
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
#endif`,zg=`#ifdef USE_BUMPMAP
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
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Yg=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Zg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,Kg=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t_="gl_FragColor = linearToOutputTexel( gl_FragColor );",n_=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i_=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,s_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h_=`#ifdef USE_GRADIENTMAP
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
}`,d_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,__=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,v_=`#if defined( USE_ENVMAP )
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,b_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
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
#endif`,x_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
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
	float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
	float D = D_GGX( alpha, dotNH );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,E_=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,C_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,R_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,D_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U_=`#if defined( USE_POINTS_UV )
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
#endif`,N_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,B_=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,G_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,H_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#ifdef USE_NORMALMAP_TANGENTSPACE
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal, vNormalMapUv );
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
vec3 geometryNormal = normal;`,V_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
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
#endif`,Y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,e1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,l1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,u1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,h1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,p1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v1=`#ifdef USE_TRANSMISSION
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
	vec4 transmission = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmission.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
#endif`,b1=`#ifdef USE_TRANSMISSION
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
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, vec2 fullSize, float lod ) {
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
		
		vec2 lodFudge = pow( 1.95, lod ) / fullSize;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec2 fullSize = vec2( textureSize( sampler, 0 ) );
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), fullSize, floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), fullSize, ceil( lod ) );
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
	vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,M1=`#ifdef USE_UV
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
#endif`,y1=`#ifdef USE_UV
	varying vec2 vUv;
#endif
#ifdef USE_UV2
	attribute vec2 uv2;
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
#endif`,S1=`#ifdef USE_UV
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
#endif`,w1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const x1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E1=`uniform sampler2D t2D;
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
	#include <encodings_fragment>
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,L1=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,R1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,D1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,I1=`#define DISTANCE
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
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,N1=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,O1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,F1=`#include <common>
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
	#include <morphcolor_vertex>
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
}`,z1=`uniform vec3 diffuse;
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
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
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
}`,G1=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,V1=`#define MATCAP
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
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,j1=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,X1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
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
}`,q1=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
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
	#include <morphcolor_vertex>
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
}`,Z1=`#define STANDARD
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
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K1=`#define TOON
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,Q1=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J1=`uniform float size;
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
}`,$1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ev=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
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
}`,tv=`uniform vec3 color;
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
	#include <encodings_fragment>
	#include <fog_fragment>
}`,nv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,iv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,lt={alphamap_fragment:Pg,alphamap_pars_fragment:Lg,alphatest_fragment:Rg,alphatest_pars_fragment:Dg,aomap_fragment:Ig,aomap_pars_fragment:kg,begin_vertex:Ug,beginnormal_vertex:Ng,bsdfs:Og,iridescence_fragment:Fg,bumpmap_pars_fragment:zg,clipping_planes_fragment:Bg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Hg,clipping_planes_vertex:Vg,color_fragment:Wg,color_pars_fragment:jg,color_pars_vertex:Xg,color_vertex:qg,common:Yg,cube_uv_reflection_fragment:Zg,defaultnormal_vertex:Kg,displacementmap_pars_vertex:Qg,displacementmap_vertex:Jg,emissivemap_fragment:$g,emissivemap_pars_fragment:e_,encodings_fragment:t_,encodings_pars_fragment:n_,envmap_fragment:i_,envmap_common_pars_fragment:s_,envmap_pars_fragment:r_,envmap_pars_vertex:o_,envmap_physical_pars_fragment:v_,envmap_vertex:a_,fog_vertex:l_,fog_pars_vertex:c_,fog_fragment:u_,fog_pars_fragment:f_,gradientmap_pars_fragment:h_,lightmap_fragment:d_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:g_,lights_pars_begin:__,lights_toon_fragment:b_,lights_toon_pars_fragment:M_,lights_phong_fragment:y_,lights_phong_pars_fragment:S_,lights_physical_fragment:w_,lights_physical_pars_fragment:x_,lights_fragment_begin:E_,lights_fragment_maps:A_,lights_fragment_end:T_,logdepthbuf_fragment:C_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:L_,logdepthbuf_vertex:R_,map_fragment:D_,map_pars_fragment:I_,map_particle_fragment:k_,map_particle_pars_fragment:U_,metalnessmap_fragment:N_,metalnessmap_pars_fragment:O_,morphcolor_vertex:F_,morphnormal_vertex:z_,morphtarget_pars_vertex:B_,morphtarget_vertex:G_,normal_fragment_begin:H_,normal_fragment_maps:V_,normal_pars_fragment:W_,normal_pars_vertex:j_,normal_vertex:X_,normalmap_pars_fragment:q_,clearcoat_normal_fragment_begin:Y_,clearcoat_normal_fragment_maps:Z_,clearcoat_pars_fragment:K_,iridescence_pars_fragment:Q_,output_fragment:J_,packing:$_,premultiplied_alpha_fragment:e1,project_vertex:t1,dithering_fragment:n1,dithering_pars_fragment:i1,roughnessmap_fragment:s1,roughnessmap_pars_fragment:r1,shadowmap_pars_fragment:o1,shadowmap_pars_vertex:a1,shadowmap_vertex:l1,shadowmask_pars_fragment:c1,skinbase_vertex:u1,skinning_pars_vertex:f1,skinning_vertex:h1,skinnormal_vertex:d1,specularmap_fragment:p1,specularmap_pars_fragment:m1,tonemapping_fragment:g1,tonemapping_pars_fragment:_1,transmission_fragment:v1,transmission_pars_fragment:b1,uv_pars_fragment:M1,uv_pars_vertex:y1,uv_vertex:S1,worldpos_vertex:w1,background_vert:x1,background_frag:E1,backgroundCube_vert:A1,backgroundCube_frag:T1,cube_vert:C1,cube_frag:P1,depth_vert:L1,depth_frag:R1,distanceRGBA_vert:D1,distanceRGBA_frag:I1,equirect_vert:k1,equirect_frag:U1,linedashed_vert:N1,linedashed_frag:O1,meshbasic_vert:F1,meshbasic_frag:z1,meshlambert_vert:B1,meshlambert_frag:G1,meshmatcap_vert:H1,meshmatcap_frag:V1,meshnormal_vert:W1,meshnormal_frag:j1,meshphong_vert:X1,meshphong_frag:q1,meshphysical_vert:Y1,meshphysical_frag:Z1,meshtoon_vert:K1,meshtoon_frag:Q1,points_vert:J1,points_frag:$1,shadow_vert:ev,shadow_frag:tv,sprite_vert:nv,sprite_frag:iv},De={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaTest:{value:0}}},Qn={basic:{uniforms:ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new yt(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:ln([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:ln([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new yt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:ln([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:ln([De.points,De.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:ln([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:ln([De.common,De.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:ln([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:ln([De.sprite,De.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:ln([De.common,De.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:ln([De.lights,De.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Qn.physical={uniforms:ln([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const Jr={r:0,b:0,g:0};function sv(n,e,t,i,s,r,o){const a=new yt(0);let l=r===!0?0:1,c,f,h=null,u=0,p=null;function g(m,d){let v=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?t:e).get(y));const M=n.xr,E=M.getSession&&M.getSession();E&&E.environmentBlendMode==="additive"&&(y=null),y===null?_(a,l):y&&y.isColor&&(_(y,1),v=!0),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Co)?(f===void 0&&(f=new Ne(new kt(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Gs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,f.material.toneMapped=y.encoding!==xt,(h!==y||u!==y.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,h=y,u=y.version,p=n.toneMapping),f.layers.enableAll(),m.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ne(new Ro(2,2),new Mi({name:"BackgroundMaterial",uniforms:Gs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=y.encoding!==xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,d){m.getRGB(Jr,Yh(n)),i.buffers.color.setClear(Jr.r,Jr.g,Jr.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),l=d,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:g}}function rv(n,e,t,i){const s=n.getParameter(34921),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=m(null);let c=l,f=!1;function h(O,V,q,k,B){let Y=!1;if(o){const W=_(k,q,V);c!==W&&(c=W,p(c.object)),Y=d(O,k,q,B),Y&&v(O,k,q,B)}else{const W=V.wireframe===!0;(c.geometry!==k.id||c.program!==q.id||c.wireframe!==W)&&(c.geometry=k.id,c.program=q.id,c.wireframe=W,Y=!0)}B!==null&&t.update(B,34963),(Y||f)&&(f=!1,x(O,V,q,k),B!==null&&n.bindBuffer(34963,t.get(B).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(O){return i.isWebGL2?n.bindVertexArray(O):r.bindVertexArrayOES(O)}function g(O){return i.isWebGL2?n.deleteVertexArray(O):r.deleteVertexArrayOES(O)}function _(O,V,q){const k=q.wireframe===!0;let B=a[O.id];B===void 0&&(B={},a[O.id]=B);let Y=B[V.id];Y===void 0&&(Y={},B[V.id]=Y);let W=Y[k];return W===void 0&&(W=m(u()),Y[k]=W),W}function m(O){const V=[],q=[],k=[];for(let B=0;B<s;B++)V[B]=0,q[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:q,attributeDivisors:k,object:O,attributes:{},index:null}}function d(O,V,q,k){const B=c.attributes,Y=V.attributes;let W=0;const fe=q.getAttributes();for(const Z in fe)if(fe[Z].location>=0){const X=B[Z];let ie=Y[Z];if(ie===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(ie=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(ie=O.instanceColor)),X===void 0||X.attribute!==ie||ie&&X.data!==ie.data)return!0;W++}return c.attributesNum!==W||c.index!==k}function v(O,V,q,k){const B={},Y=V.attributes;let W=0;const fe=q.getAttributes();for(const Z in fe)if(fe[Z].location>=0){let X=Y[Z];X===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(X=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(X=O.instanceColor));const ie={};ie.attribute=X,X&&X.data&&(ie.data=X.data),B[Z]=ie,W++}c.attributes=B,c.attributesNum=W,c.index=k}function y(){const O=c.newAttributes;for(let V=0,q=O.length;V<q;V++)O[V]=0}function M(O){E(O,0)}function E(O,V){const q=c.newAttributes,k=c.enabledAttributes,B=c.attributeDivisors;q[O]=1,k[O]===0&&(n.enableVertexAttribArray(O),k[O]=1),B[O]!==V&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,V),B[O]=V)}function A(){const O=c.newAttributes,V=c.enabledAttributes;for(let q=0,k=V.length;q<k;q++)V[q]!==O[q]&&(n.disableVertexAttribArray(q),V[q]=0)}function T(O,V,q,k,B,Y){i.isWebGL2===!0&&(q===5124||q===5125)?n.vertexAttribIPointer(O,V,q,B,Y):n.vertexAttribPointer(O,V,q,k,B,Y)}function x(O,V,q,k){if(i.isWebGL2===!1&&(O.isInstancedMesh||k.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();const B=k.attributes,Y=q.getAttributes(),W=V.defaultAttributeValues;for(const fe in Y){const Z=Y[fe];if(Z.location>=0){let z=B[fe];if(z===void 0&&(fe==="instanceMatrix"&&O.instanceMatrix&&(z=O.instanceMatrix),fe==="instanceColor"&&O.instanceColor&&(z=O.instanceColor)),z!==void 0){const X=z.normalized,ie=z.itemSize,te=t.get(z);if(te===void 0)continue;const F=te.buffer,pe=te.type,Te=te.bytesPerElement;if(z.isInterleavedBufferAttribute){const ae=z.data,oe=ae.stride,Re=z.offset;if(ae.isInstancedInterleavedBuffer){for(let he=0;he<Z.locationSize;he++)E(Z.location+he,ae.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let he=0;he<Z.locationSize;he++)M(Z.location+he);n.bindBuffer(34962,F);for(let he=0;he<Z.locationSize;he++)T(Z.location+he,ie/Z.locationSize,pe,X,oe*Te,(Re+ie/Z.locationSize*he)*Te)}else{if(z.isInstancedBufferAttribute){for(let ae=0;ae<Z.locationSize;ae++)E(Z.location+ae,z.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ae=0;ae<Z.locationSize;ae++)M(Z.location+ae);n.bindBuffer(34962,F);for(let ae=0;ae<Z.locationSize;ae++)T(Z.location+ae,ie/Z.locationSize,pe,X,ie*Te,ie/Z.locationSize*ae*Te)}}else if(W!==void 0){const X=W[fe];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(Z.location,X);break;case 3:n.vertexAttrib3fv(Z.location,X);break;case 4:n.vertexAttrib4fv(Z.location,X);break;default:n.vertexAttrib1fv(Z.location,X)}}}}A()}function w(){U();for(const O in a){const V=a[O];for(const q in V){const k=V[q];for(const B in k)g(k[B].object),delete k[B];delete V[q]}delete a[O]}}function b(O){if(a[O.id]===void 0)return;const V=a[O.id];for(const q in V){const k=V[q];for(const B in k)g(k[B].object),delete k[B];delete V[q]}delete a[O.id]}function D(O){for(const V in a){const q=a[V];if(q[O.id]===void 0)continue;const k=q[O.id];for(const B in k)g(k[B].object),delete k[B];delete q[O.id]}}function U(){P(),f=!0,c!==l&&(c=l,p(c.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:U,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:M,disableUnusedAttributes:A}}function ov(n,e,t,i){const s=i.isWebGL2;let r;function o(c){r=c}function a(c,f){n.drawArrays(r,c,f),t.update(f,r,1)}function l(c,f,h){if(h===0)return;let u,p;if(s)u=n,p="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[p](r,c,f,h),t.update(f,r,h)}this.setMode=o,this.render=a,this.renderInstances=l}function av(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(35633,36338).precision>0&&n.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(35633,36337).precision>0&&n.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,h=n.getParameter(34930),u=n.getParameter(35660),p=n.getParameter(3379),g=n.getParameter(34076),_=n.getParameter(34921),m=n.getParameter(36347),d=n.getParameter(36348),v=n.getParameter(36349),y=u>0,M=o||e.has("OES_texture_float"),E=y&&M,A=o?n.getParameter(36183):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:f,maxTextures:h,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:E,maxSamples:A}}function lv(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Hi,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||i!==0||s;return s=u,i=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{const v=r?0:i,y=v*4;let M=d.clippingState||null;l.value=M,M=f(g,u,y,p);for(let E=0;E!==y;++E)M[E]=t[E];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const d=p+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,M=p;y!==_;++y,M+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function cv(n){let e=new WeakMap;function t(o,a){return a===Ha?o.mapping=Fs:a===Va&&(o.mapping=zs),o}function i(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===Ha||a===Va)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Eg(l.height/2);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class $h extends Kh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Es=4,Nc=[.125,.215,.35,.446,.526,.582],ji=20,Sa=new $h,Oc=new yt;let wa=null;const Vi=(1+Math.sqrt(5))/2,ys=1/Vi,Fc=[new G(1,1,1),new G(-1,1,1),new G(1,1,-1),new G(-1,1,-1),new G(0,Vi,ys),new G(0,Vi,-ys),new G(ys,0,Vi),new G(-ys,0,Vi),new G(Vi,ys,0),new G(-Vi,ys,0)];class zc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){wa=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wa),e.scissorTest=!1,$r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wa=this._renderer.getRenderTarget();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Sr,format:Wn,encoding:Di,depthBuffer:!1},s=Bc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bc(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uv(r)),this._blurMaterial=fv(r,e,t)}return s}_compileMaterial(e){const t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,Sa)}_sceneToCubeUV(e,t,i,s){const a=new Pn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(Oc),f.toneMapping=ti,f.autoClear=!1;const p=new Lo({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new Ne(new kt,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Oc),_=!0);for(let d=0;d<6;d++){const v=d%3;v===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):v===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const y=this._cubeSize;$r(s,v*y,d>2?y:0,y,y),f.setRenderTarget(s),_&&f.render(g,a),f.render(e,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Fs||e.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;$r(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Sa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Fc[(s-1)%Fc.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new Ne(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ji-1),_=r/g,m=isFinite(r)?1+Math.floor(f*_):ji;m>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);const d=[];let v=0;for(let T=0;T<ji;++T){const x=T/_,w=Math.exp(-x*x/2);d.push(w),T===0?v+=w:T<m&&(v+=2*w)}for(let T=0;T<d.length;T++)d[T]=d[T]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;const M=this._sizeLods[s],E=3*M*(s>y-Es?s-y+Es:0),A=4*(this._cubeSize-M);$r(t,E,A,3*M,2*M),l.setRenderTarget(t),l.render(h,Sa)}}function uv(n){const e=[],t=[],i=[];let s=n;const r=n-Es+1+Nc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Es?l=Nc[o-n+Es-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,g=6,_=3,m=2,d=1,v=new Float32Array(_*g*p),y=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let A=0;A<p;A++){const T=A%3*2/3-1,x=A>2?0:-1,w=[T,x,0,T+2/3,x,0,T+2/3,x+1,0,T,x,0,T+2/3,x+1,0,T,x+1,0];v.set(w,_*g*A),y.set(u,m*g*A);const b=[A,A,A,A,A,A];M.set(b,d*g*A)}const E=new gn;E.setAttribute("position",new ni(v,_)),E.setAttribute("uv",new ni(y,m)),E.setAttribute("faceIndex",new ni(M,d)),e.push(E),s>Es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Bc(n,e,t){const i=new Ii(n,e,t);return i.texture.mapping=Co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $r(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function fv(n,e,t){const i=new Float32Array(ji),s=new G(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Gc(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Hc(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function hv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ha||l===Va,f=l===Fs||l===zs;if(c||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new zc(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{const h=a.image;if(c&&h&&h.height>0||f&&h&&s(h)){t===null&&(t=new zc(n));const u=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function dv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function pv(n,e,t,i){const s={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const g in u)e.update(u[g],34962);const p=h.morphAttributes;for(const g in p){const _=p[g];for(let m=0,d=_.length;m<d;m++)e.update(_[m],34962)}}function c(h){const u=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let y=0,M=v.length;y<M;y+=3){const E=v[y+0],A=v[y+1],T=v[y+2];u.push(E,A,A,T,T,E)}}else{const v=g.array;_=g.version;for(let y=0,M=v.length/3-1;y<M;y+=3){const E=y+0,A=y+1,T=y+2;u.push(E,A,A,T,T,E)}}const m=new(Gh(u)?qh:Xh)(u,1);m.version=_;const d=r.get(h);d&&e.remove(d),r.set(h,m)}function f(h){const u=r.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function mv(n,e,t,i){const s=i.isWebGL2;let r;function o(u){r=u}let a,l;function c(u){a=u.type,l=u.bytesPerElement}function f(u,p){n.drawElements(r,p,a,u*l),t.update(p,r,1)}function h(u,p,g){if(g===0)return;let _,m;if(s)_=n,m="drawElementsInstanced";else if(_=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",_===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[m](r,p,a,u*l,g),t.update(p,r,g)}this.setMode=o,this.setIndex=c,this.render=f,this.renderInstances=h}function gv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(r/3);break;case 1:t.lines+=a*(r/2);break;case 3:t.lines+=a*(r-1);break;case 2:t.lines+=a*r;break;case 0:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _v(n,e){return n[0]-e[0]}function vv(n,e){return Math.abs(e[1])-Math.abs(n[1])}function bv(n,e,t){const i={},s=new Float32Array(8),r=new WeakMap,o=new $t,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,f,h){const u=c.morphTargetInfluences;if(e.isWebGL2===!0){const g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=g!==void 0?g.length:0;let m=r.get(f);if(m===void 0||m.count!==_){let V=function(){P.dispose(),r.delete(f),f.removeEventListener("dispose",V)};var p=V;m!==void 0&&m.texture.dispose();const y=f.morphAttributes.position!==void 0,M=f.morphAttributes.normal!==void 0,E=f.morphAttributes.color!==void 0,A=f.morphAttributes.position||[],T=f.morphAttributes.normal||[],x=f.morphAttributes.color||[];let w=0;y===!0&&(w=1),M===!0&&(w=2),E===!0&&(w=3);let b=f.attributes.position.count*w,D=1;b>e.maxTextureSize&&(D=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const U=new Float32Array(b*D*4*_),P=new Wh(U,b,D,_);P.type=Yi,P.needsUpdate=!0;const O=w*4;for(let q=0;q<_;q++){const k=A[q],B=T[q],Y=x[q],W=b*D*4*q;for(let fe=0;fe<k.count;fe++){const Z=fe*O;y===!0&&(o.fromBufferAttribute(k,fe),U[W+Z+0]=o.x,U[W+Z+1]=o.y,U[W+Z+2]=o.z,U[W+Z+3]=0),M===!0&&(o.fromBufferAttribute(B,fe),U[W+Z+4]=o.x,U[W+Z+5]=o.y,U[W+Z+6]=o.z,U[W+Z+7]=0),E===!0&&(o.fromBufferAttribute(Y,fe),U[W+Z+8]=o.x,U[W+Z+9]=o.y,U[W+Z+10]=o.z,U[W+Z+11]=Y.itemSize===4?o.w:1)}}m={count:_,texture:P,size:new pt(b,D)},r.set(f,m),f.addEventListener("dispose",V)}let d=0;for(let y=0;y<u.length;y++)d+=u[y];const v=f.morphTargetsRelative?1:1-d;h.getUniforms().setValue(n,"morphTargetBaseInfluence",v),h.getUniforms().setValue(n,"morphTargetInfluences",u),h.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}else{const g=u===void 0?0:u.length;let _=i[f.id];if(_===void 0||_.length!==g){_=[];for(let M=0;M<g;M++)_[M]=[M,0];i[f.id]=_}for(let M=0;M<g;M++){const E=_[M];E[0]=M,E[1]=u[M]}_.sort(vv);for(let M=0;M<8;M++)M<g&&_[M][1]?(a[M][0]=_[M][0],a[M][1]=_[M][1]):(a[M][0]=Number.MAX_SAFE_INTEGER,a[M][1]=0);a.sort(_v);const m=f.morphAttributes.position,d=f.morphAttributes.normal;let v=0;for(let M=0;M<8;M++){const E=a[M],A=E[0],T=E[1];A!==Number.MAX_SAFE_INTEGER&&T?(m&&f.getAttribute("morphTarget"+M)!==m[A]&&f.setAttribute("morphTarget"+M,m[A]),d&&f.getAttribute("morphNormal"+M)!==d[A]&&f.setAttribute("morphNormal"+M,d[A]),s[M]=T,v+=T):(m&&f.hasAttribute("morphTarget"+M)===!0&&f.deleteAttribute("morphTarget"+M),d&&f.hasAttribute("morphNormal"+M)===!0&&f.deleteAttribute("morphNormal"+M),s[M]=0)}const y=f.morphTargetsRelative?1:1-v;h.getUniforms().setValue(n,"morphTargetBaseInfluence",y),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Mv(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,f=l.geometry,h=e.get(l,f);return s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const ed=new Sn,td=new Wh,nd=new ug,id=new Qh,Vc=[],Wc=[],jc=new Float32Array(16),Xc=new Float32Array(9),qc=new Float32Array(4);function $s(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Vc[s];if(r===void 0&&(r=new Float32Array(s),Vc[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Do(n,e){let t=Wc[e];t===void 0&&(t=new Int32Array(e),Wc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Sv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function Ev(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;qc.set(i),n.uniformMatrix2fv(this.addr,!1,qc),Vt(t,i)}}function Av(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Xc.set(i),n.uniformMatrix3fv(this.addr,!1,Xc),Vt(t,i)}}function Tv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;jc.set(i),n.uniformMatrix4fv(this.addr,!1,jc),Vt(t,i)}}function Cv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Pv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function Lv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function Rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function Dv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function Uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function Nv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2D(e||ed,s)}function Ov(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nd,s)}function Fv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||id,s)}function zv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||td,s)}function Bv(n){switch(n){case 5126:return yv;case 35664:return Sv;case 35665:return wv;case 35666:return xv;case 35674:return Ev;case 35675:return Av;case 35676:return Tv;case 5124:case 35670:return Cv;case 35667:case 35671:return Pv;case 35668:case 35672:return Lv;case 35669:case 35673:return Rv;case 5125:return Dv;case 36294:return Iv;case 36295:return kv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return zv}}function Gv(n,e){n.uniform1fv(this.addr,e)}function Hv(n,e){const t=$s(e,this.size,2);n.uniform2fv(this.addr,t)}function Vv(n,e){const t=$s(e,this.size,3);n.uniform3fv(this.addr,t)}function Wv(n,e){const t=$s(e,this.size,4);n.uniform4fv(this.addr,t)}function jv(n,e){const t=$s(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xv(n,e){const t=$s(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qv(n,e){const t=$s(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Yv(n,e){n.uniform1iv(this.addr,e)}function Zv(n,e){n.uniform2iv(this.addr,e)}function Kv(n,e){n.uniform3iv(this.addr,e)}function Qv(n,e){n.uniform4iv(this.addr,e)}function Jv(n,e){n.uniform1uiv(this.addr,e)}function $v(n,e){n.uniform2uiv(this.addr,e)}function eb(n,e){n.uniform3uiv(this.addr,e)}function tb(n,e){n.uniform4uiv(this.addr,e)}function nb(n,e,t){const i=this.cache,s=e.length,r=Do(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ed,r[o])}function ib(n,e,t){const i=this.cache,s=e.length,r=Do(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nd,r[o])}function sb(n,e,t){const i=this.cache,s=e.length,r=Do(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||id,r[o])}function rb(n,e,t){const i=this.cache,s=e.length,r=Do(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||td,r[o])}function ob(n){switch(n){case 5126:return Gv;case 35664:return Hv;case 35665:return Vv;case 35666:return Wv;case 35674:return jv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return Kv;case 35669:case 35673:return Qv;case 5125:return Jv;case 36294:return $v;case 36295:return eb;case 36296:return tb;case 35678:case 36198:case 36298:case 36306:case 35682:return nb;case 35679:case 36299:case 36307:return ib;case 35680:case 36300:case 36308:case 36293:return sb;case 36289:case 36303:case 36311:case 36292:return rb}}class ab{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.setValue=Bv(t.type)}}class lb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.size=t.size,this.setValue=ob(t.type)}}class cb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const xa=/(\w+)(\])?(\[|\.)?/g;function Yc(n,e){n.seq.push(e),n.map[e.id]=e}function ub(n,e,t){const i=n.name,s=i.length;for(xa.lastIndex=0;;){const r=xa.exec(i),o=xa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yc(t,c===void 0?new ab(a,n,e):new lb(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new cb(a),Yc(t,h)),t=h}}}class ao{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,35718);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ub(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Zc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}let fb=0;function hb(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function db(n){switch(n){case Di:return["Linear","( value )"];case xt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",n),["Linear","( value )"]}}function Kc(n,e,t){const i=n.getShaderParameter(e,35713),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+hb(n.getShaderSource(e),o)}else return s}function pb(n,e){const t=db(e);return"vec4 "+n+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function mb(n,e){let t;switch(e){case b0:t="Linear";break;case M0:t="Reinhard";break;case y0:t="OptimizedCineon";break;case Uh:t="ACESFilmic";break;case S0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function gb(n){return[n.extensionDerivatives||!!n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(hr).join(`
`)}function _b(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vb(n,e){const t={},i=n.getProgramParameter(e,35721);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===35674&&(a=2),r.type===35675&&(a=3),r.type===35676&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function hr(n){return n!==""}function Qc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ya(n){return n.replace(bb,Mb)}function Mb(n,e){const t=lt[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return Ya(t)}const yb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(n){return n.replace(yb,Sb)}function Sb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Rh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ur&&(e="SHADOWMAP_TYPE_VSM"),e}function xb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case zs:e="ENVMAP_TYPE_CUBE";break;case Co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Eb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case zs:e="ENVMAP_MODE_REFRACTION";break}return e}function Ab(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kh:e="ENVMAP_BLENDING_MULTIPLY";break;case _0:e="ENVMAP_BLENDING_MIX";break;case v0:e="ENVMAP_BLENDING_ADD";break}return e}function Tb(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Cb(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=wb(t),c=xb(t),f=Eb(t),h=Ab(t),u=Tb(t),p=t.isWebGL2?"":gb(t),g=_b(r),_=s.createProgram();let m,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=[g].filter(hr).join(`
`),m.length>0&&(m+=`
`),d=[p,g].filter(hr).join(`
`),d.length>0&&(d+=`
`)):(m=[eu(t),"#define SHADER_NAME "+t.shaderName,g,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs2?"#define USE_UV2":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),d=[p,eu(t),"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs2?"#define USE_UV2":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?lt.tonemapping_pars_fragment:"",t.toneMapping!==ti?mb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.encodings_pars_fragment,pb("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hr).join(`
`)),o=Ya(o),o=Qc(o,t),o=Jc(o,t),a=Ya(a),a=Qc(a,t),a=Jc(a,t),o=$c(o),a=$c(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=v+m+o,M=v+d+a,E=Zc(s,35633,y),A=Zc(s,35632,M);if(s.attachShader(_,E),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_),n.debug.checkShaderErrors){const w=s.getProgramInfoLog(_).trim(),b=s.getShaderInfoLog(E).trim(),D=s.getShaderInfoLog(A).trim();let U=!0,P=!0;if(s.getProgramParameter(_,35714)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,A);else{const O=Kc(s,E,"vertex"),V=Kc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,35715)+`

Program Info Log: `+w+`
`+O+`
`+V)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(b===""||D==="")&&(P=!1);P&&(this.diagnostics={runnable:U,programLog:w,vertexShader:{log:b,prefix:m},fragmentShader:{log:D,prefix:d}})}s.deleteShader(E),s.deleteShader(A);let T;this.getUniforms=function(){return T===void 0&&(T=new ao(s,_)),T};let x;return this.getAttributes=function(){return x===void 0&&(x=vb(s,_)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.name=t.shaderName,this.id=fb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=A,this}let Pb=0;class Lb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Rb(e),t.set(e,i)),i}}class Rb{constructor(e){this.id=Pb++,this.code=e,this.usedTimes=0}}function Db(n,e,t,i,s,r,o){const a=new gl,l=new Lb,c=[],f=s.isWebGL2,h=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return w===1?"uv2":"uv"}function m(w,b,D,U,P){const O=U.fog,V=P.geometry,q=w.isMeshStandardMaterial?U.environment:null,k=(w.isMeshStandardMaterial?t:e).get(w.envMap||q),B=!!k&&k.mapping===Co?k.image.height:null,Y=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const W=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,fe=W!==void 0?W.length:0;let Z=0;V.morphAttributes.position!==void 0&&(Z=1),V.morphAttributes.normal!==void 0&&(Z=2),V.morphAttributes.color!==void 0&&(Z=3);let z,X,ie,te;if(Y){const Ie=Qn[Y];z=Ie.vertexShader,X=Ie.fragmentShader}else z=w.vertexShader,X=w.fragmentShader,l.update(w),ie=l.getVertexShaderID(w),te=l.getFragmentShaderID(w);const F=n.getRenderTarget(),pe=P.isInstancedMesh===!0,Te=!!w.map,ae=!!w.matcap,oe=!!k,Re=!!w.aoMap,he=!!w.lightMap,Ce=!!w.bumpMap,_e=!!w.normalMap,be=!!w.displacementMap,Oe=!!w.emissiveMap,je=!!w.metalnessMap,ze=!!w.roughnessMap,qe=w.clearcoat>0,Ze=w.iridescence>0,L=w.sheen>0,C=w.transmission>0,Q=qe&&!!w.clearcoatMap,se=qe&&!!w.clearcoatNormalMap,re=qe&&!!w.clearcoatRoughnessMap,Ee=Ze&&!!w.iridescenceMap,Fe=Ze&&!!w.iridescenceThicknessMap,Ae=L&&!!w.sheenColorMap,ee=L&&!!w.sheenRoughnessMap,xe=!!w.specularMap,Pe=!!w.specularColorMap,He=!!w.specularIntensityMap,ke=C&&!!w.transmissionMap,Be=C&&!!w.thicknessMap,rt=!!w.gradientMap,st=!!w.alphaMap,Mt=w.alphaTest>0,H=!!w.extensions,ne=!!V.attributes.uv2;return{isWebGL2:f,shaderID:Y,shaderName:w.type,vertexShader:z,fragmentShader:X,defines:w.defines,customVertexShaderID:ie,customFragmentShaderID:te,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,instancing:pe,instancingColor:pe&&P.instanceColor!==null,supportsVertexTextures:u,outputEncoding:F===null?n.outputEncoding:F.isXRRenderTarget===!0?F.texture.encoding:Di,map:Te,matcap:ae,envMap:oe,envMapMode:oe&&k.mapping,envMapCubeUVHeight:B,aoMap:Re,lightMap:he,bumpMap:Ce,normalMap:_e,displacementMap:u&&be,emissiveMap:Oe,normalMapObjectSpace:_e&&w.normalMapType===G0,normalMapTangentSpace:_e&&w.normalMapType===Fh,decodeVideoTexture:Te&&w.map.isVideoTexture===!0&&w.map.encoding===xt,metalnessMap:je,roughnessMap:ze,clearcoat:qe,clearcoatMap:Q,clearcoatNormalMap:se,clearcoatRoughnessMap:re,iridescence:Ze,iridescenceMap:Ee,iridescenceThicknessMap:Fe,sheen:L,sheenColorMap:Ae,sheenRoughnessMap:ee,specularMap:xe,specularColorMap:Pe,specularIntensityMap:He,transmission:C,transmissionMap:ke,thicknessMap:Be,gradientMap:rt,opaque:w.transparent===!1&&w.blending===Rs,alphaMap:st,alphaTest:Mt,combine:w.combine,mapUv:Te&&_(w.map.channel),aoMapUv:Re&&_(w.aoMap.channel),lightMapUv:he&&_(w.lightMap.channel),bumpMapUv:Ce&&_(w.bumpMap.channel),normalMapUv:_e&&_(w.normalMap.channel),displacementMapUv:be&&_(w.displacementMap.channel),emissiveMapUv:Oe&&_(w.emissiveMap.channel),metalnessMapUv:je&&_(w.metalnessMap.channel),roughnessMapUv:ze&&_(w.roughnessMap.channel),clearcoatMapUv:Q&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:se&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:ee&&_(w.sheenRoughnessMap.channel),specularMapUv:xe&&_(w.specularMap.channel),specularColorMapUv:Pe&&_(w.specularColorMap.channel),specularIntensityMapUv:He&&_(w.specularIntensityMap.channel),transmissionMapUv:ke&&_(w.transmissionMap.channel),thicknessMapUv:Be&&_(w.thicknessMap.channel),alphaMapUv:st&&_(w.alphaMap.channel),vertexTangents:_e&&!!V.attributes.tangent,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUvs2:ne,pointsUvs:P.isPoints===!0&&!!V.attributes.uv&&(Te||st),fog:!!O,useFog:w.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:P.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Z,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:w.toneMapped?n.toneMapping:ti,useLegacyLights:n.useLegacyLights,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Jn,flipSided:w.side===yn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:H&&w.extensions.derivatives===!0,extensionFragDepth:H&&w.extensions.fragDepth===!0,extensionDrawBuffers:H&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:H&&w.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),customProgramCacheKey:w.customProgramCacheKey()}}function d(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)b.push(D),b.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(v(b,w),y(b,w),b.push(n.outputEncoding)),b.push(w.customProgramCacheKey),b.join()}function v(w,b){w.push(b.precision),w.push(b.outputEncoding),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUvs2&&a.enable(13),b.vertexTangents&&a.enable(14),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.decodeVideoTexture&&a.enable(17),b.opaque&&a.enable(18),b.pointsUvs&&a.enable(19),w.push(a.mask)}function M(w){const b=g[w.type];let D;if(b){const U=Qn[b];D=Zh.clone(U.uniforms)}else D=w.uniforms;return D}function E(w,b){let D;for(let U=0,P=c.length;U<P;U++){const O=c[U];if(O.cacheKey===b){D=O,++D.usedTimes;break}}return D===void 0&&(D=new Cb(n,b,w,r),c.push(D)),D}function A(w){if(--w.usedTimes===0){const b=c.indexOf(w);c[b]=c[c.length-1],c.pop(),w.destroy()}}function T(w){l.remove(w)}function x(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:E,releaseProgram:A,releaseShaderCache:T,programs:c,dispose:x}}function Ib(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function kb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function tu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,u,p,g,_,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=m),e++,d}function a(h,u,p,g,_,m){const d=o(h,u,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(h,u,p,g,_,m){const d=o(h,u,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,u){t.length>1&&t.sort(h||kb),i.length>1&&i.sort(u||tu),s.length>1&&s.sort(u||tu)}function f(){for(let h=e,u=n.length;h<u;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function Ub(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new nu,n.set(i,[o])):s>=r.length?(o=new nu,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Nb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new yt};break;case"SpotLight":t={position:new G,direction:new G,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function Ob(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Fb=0;function zb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Bb(n,e){const t=new Nb,i=Ob(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let f=0;f<9;f++)s.probe.push(new G);const r=new G,o=new Dt,a=new Dt;function l(f,h){let u=0,p=0,g=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let _=0,m=0,d=0,v=0,y=0,M=0,E=0,A=0,T=0,x=0;f.sort(zb);const w=h===!0?Math.PI:1;for(let D=0,U=f.length;D<U;D++){const P=f[D],O=P.color,V=P.intensity,q=P.distance,k=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=O.r*V*w,p+=O.g*V*w,g+=O.b*V*w;else if(P.isLightProbe)for(let B=0;B<9;B++)s.probe[B].addScaledVector(P.sh.coefficients[B],V);else if(P.isDirectionalLight){const B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity*w),P.castShadow){const Y=P.shadow,W=i.get(P);W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,s.directionalShadow[_]=W,s.directionalShadowMap[_]=k,s.directionalShadowMatrix[_]=P.shadow.matrix,M++}s.directional[_]=B,_++}else if(P.isSpotLight){const B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(O).multiplyScalar(V*w),B.distance=q,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,s.spot[d]=B;const Y=P.shadow;if(P.map&&(s.spotLightMap[T]=P.map,T++,Y.updateMatrices(P),P.castShadow&&x++),s.spotLightMatrix[d]=Y.matrix,P.castShadow){const W=i.get(P);W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,s.spotShadow[d]=W,s.spotShadowMap[d]=k,A++}d++}else if(P.isRectAreaLight){const B=t.get(P);B.color.copy(O).multiplyScalar(V),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),s.rectArea[v]=B,v++}else if(P.isPointLight){const B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity*w),B.distance=P.distance,B.decay=P.decay,P.castShadow){const Y=P.shadow,W=i.get(P);W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,s.pointShadow[m]=W,s.pointShadowMap[m]=k,s.pointShadowMatrix[m]=P.shadow.matrix,E++}s.point[m]=B,m++}else if(P.isHemisphereLight){const B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(V*w),B.groundColor.copy(P.groundColor).multiplyScalar(V*w),s.hemi[y]=B,y++}}v>0&&(e.isWebGL2||n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=p,s.ambient[2]=g;const b=s.hash;(b.directionalLength!==_||b.pointLength!==m||b.spotLength!==d||b.rectAreaLength!==v||b.hemiLength!==y||b.numDirectionalShadows!==M||b.numPointShadows!==E||b.numSpotShadows!==A||b.numSpotMaps!==T)&&(s.directional.length=_,s.spot.length=d,s.rectArea.length=v,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=A+T-x,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=x,b.directionalLength=_,b.pointLength=m,b.spotLength=d,b.rectAreaLength=v,b.hemiLength=y,b.numDirectionalShadows=M,b.numPointShadows=E,b.numSpotShadows=A,b.numSpotMaps=T,s.version=Fb++)}function c(f,h){let u=0,p=0,g=0,_=0,m=0;const d=h.matrixWorldInverse;for(let v=0,y=f.length;v<y;v++){const M=f[v];if(M.isDirectionalLight){const E=s.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),u++}else if(M.isSpotLight){const E=s.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),g++}else if(M.isRectAreaLight){const E=s.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),a.identity(),o.copy(M.matrixWorld),o.premultiply(d),a.extractRotation(o),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const E=s.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const E=s.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:s}}function iu(n,e){const t=new Bb(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(h){i.push(h)}function a(h){s.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Gb(n,e){let t=new WeakMap;function i(r,o=0){const a=t.get(r);let l;return a===void 0?(l=new iu(n,e),t.set(r,[l])):o>=a.length?(l=new iu(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}class Hb extends Js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vb extends Js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Wb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jb=`uniform sampler2D shadow_pass;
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
}`;function Xb(n,e,t){let i=new _l;const s=new pt,r=new pt,o=new $t,a=new Hb({depthPacking:B0}),l=new Vb,c={},f=t.maxTextureSize,h={[Ri]:yn,[yn]:Ri,[Jn]:Jn},u=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Wb,fragmentShader:jb}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new gn;g.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ne(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh,this.render=function(M,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const T=n.getRenderTarget(),x=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),b=n.state;b.setBlending(Pi),b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);for(let D=0,U=M.length;D<U;D++){const P=M[D],O=P.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const V=O.getFrameExtents();if(s.multiply(V),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/V.y),s.y=r.y*V.y,O.mapSize.y=r.y)),O.map===null){const k=this.type!==ur?{minFilter:un,magFilter:un}:{};O.map=new Ii(s.x,s.y,k),O.map.texture.name=P.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();const q=O.getViewportCount();for(let k=0;k<q;k++){const B=O.getViewport(k);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),b.viewport(o),O.updateMatrices(P,k),i=O.getFrustum(),y(E,A,O.camera,P,this.type)}O.isPointLightShadow!==!0&&this.type===ur&&d(O,A),O.needsUpdate=!1}m.needsUpdate=!1,n.setRenderTarget(T,x,w)};function d(M,E){const A=e.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ii(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,A,u,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,A,p,_,null)}function v(M,E,A,T){let x=null;const w=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(w!==void 0)x=w;else if(x=A.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const b=x.uuid,D=E.uuid;let U=c[b];U===void 0&&(U={},c[b]=U);let P=U[D];P===void 0&&(P=x.clone(),U[D]=P),x=P}if(x.visible=E.visible,x.wireframe=E.wireframe,T===ur?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:h[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const b=n.properties.get(x);b.light=A}return x}function y(M,E,A,T,x){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&x===ur)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);const D=e.update(M),U=M.material;if(Array.isArray(U)){const P=D.groups;for(let O=0,V=P.length;O<V;O++){const q=P[O],k=U[q.materialIndex];if(k&&k.visible){const B=v(M,k,T,x);n.renderBufferDirect(A,null,D,B,M,q)}}}else if(U.visible){const P=v(M,U,T,x);n.renderBufferDirect(A,null,D,P,M,null)}}const b=M.children;for(let D=0,U=b.length;D<U;D++)y(b[D],E,A,T,x)}}function qb(n,e,t){const i=t.isWebGL2;function s(){let H=!1;const ne=new $t;let Me=null;const Ie=new $t(0,0,0,0);return{setMask:function(Ue){Me!==Ue&&!H&&(n.colorMask(Ue,Ue,Ue,Ue),Me=Ue)},setLocked:function(Ue){H=Ue},setClear:function(Ue,Ge,We,It,wn){wn===!0&&(Ue*=It,Ge*=It,We*=It),ne.set(Ue,Ge,We,It),Ie.equals(ne)===!1&&(n.clearColor(Ue,Ge,We,It),Ie.copy(ne))},reset:function(){H=!1,Me=null,Ie.set(-1,0,0,0)}}}function r(){let H=!1,ne=null,Me=null,Ie=null;return{setTest:function(Ue){Ue?F(2929):pe(2929)},setMask:function(Ue){ne!==Ue&&!H&&(n.depthMask(Ue),ne=Ue)},setFunc:function(Ue){if(Me!==Ue){switch(Ue){case u0:n.depthFunc(512);break;case f0:n.depthFunc(519);break;case h0:n.depthFunc(513);break;case Ga:n.depthFunc(515);break;case d0:n.depthFunc(514);break;case p0:n.depthFunc(518);break;case m0:n.depthFunc(516);break;case g0:n.depthFunc(517);break;default:n.depthFunc(515)}Me=Ue}},setLocked:function(Ue){H=Ue},setClear:function(Ue){Ie!==Ue&&(n.clearDepth(Ue),Ie=Ue)},reset:function(){H=!1,ne=null,Me=null,Ie=null}}}function o(){let H=!1,ne=null,Me=null,Ie=null,Ue=null,Ge=null,We=null,It=null,wn=null;return{setTest:function(wt){H||(wt?F(2960):pe(2960))},setMask:function(wt){ne!==wt&&!H&&(n.stencilMask(wt),ne=wt)},setFunc:function(wt,Zt,rn){(Me!==wt||Ie!==Zt||Ue!==rn)&&(n.stencilFunc(wt,Zt,rn),Me=wt,Ie=Zt,Ue=rn)},setOp:function(wt,Zt,rn){(Ge!==wt||We!==Zt||It!==rn)&&(n.stencilOp(wt,Zt,rn),Ge=wt,We=Zt,It=rn)},setLocked:function(wt){H=wt},setClear:function(wt){wn!==wt&&(n.clearStencil(wt),wn=wt)},reset:function(){H=!1,ne=null,Me=null,Ie=null,Ue=null,Ge=null,We=null,It=null,wn=null}}}const a=new s,l=new r,c=new o,f=new WeakMap,h=new WeakMap;let u={},p={},g=new WeakMap,_=[],m=null,d=!1,v=null,y=null,M=null,E=null,A=null,T=null,x=null,w=!1,b=null,D=null,U=null,P=null,O=null;const V=n.getParameter(35661);let q=!1,k=0;const B=n.getParameter(7938);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),q=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),q=k>=2);let Y=null,W={};const fe=n.getParameter(3088),Z=n.getParameter(2978),z=new $t().fromArray(fe),X=new $t().fromArray(Z);function ie(H,ne,Me){const Ie=new Uint8Array(4),Ue=n.createTexture();n.bindTexture(H,Ue),n.texParameteri(H,10241,9728),n.texParameteri(H,10240,9728);for(let Ge=0;Ge<Me;Ge++)n.texImage2D(ne+Ge,0,6408,1,1,0,6408,5121,Ie);return Ue}const te={};te[3553]=ie(3553,3553,1),te[34067]=ie(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),F(2929),l.setFunc(Ga),be(!1),Oe(Vl),F(2884),Ce(Pi);function F(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function pe(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function Te(H,ne){return p[H]!==ne?(n.bindFramebuffer(H,ne),p[H]=ne,i&&(H===36009&&(p[36160]=ne),H===36160&&(p[36009]=ne)),!0):!1}function ae(H,ne){let Me=_,Ie=!1;if(H)if(Me=g.get(ne),Me===void 0&&(Me=[],g.set(ne,Me)),H.isWebGLMultipleRenderTargets){const Ue=H.texture;if(Me.length!==Ue.length||Me[0]!==36064){for(let Ge=0,We=Ue.length;Ge<We;Ge++)Me[Ge]=36064+Ge;Me.length=Ue.length,Ie=!0}}else Me[0]!==36064&&(Me[0]=36064,Ie=!0);else Me[0]!==1029&&(Me[0]=1029,Ie=!0);Ie&&(t.isWebGL2?n.drawBuffers(Me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Me))}function oe(H){return m!==H?(n.useProgram(H),m=H,!0):!1}const Re={[xs]:32774,[$m]:32778,[e0]:32779};if(i)Re[ql]=32775,Re[Yl]=32776;else{const H=e.get("EXT_blend_minmax");H!==null&&(Re[ql]=H.MIN_EXT,Re[Yl]=H.MAX_EXT)}const he={[t0]:0,[n0]:1,[i0]:768,[Dh]:770,[c0]:776,[a0]:774,[r0]:772,[s0]:769,[Ih]:771,[l0]:775,[o0]:773};function Ce(H,ne,Me,Ie,Ue,Ge,We,It){if(H===Pi){d===!0&&(pe(3042),d=!1);return}if(d===!1&&(F(3042),d=!0),H!==Jm){if(H!==v||It!==w){if((y!==xs||A!==xs)&&(n.blendEquation(32774),y=xs,A=xs),It)switch(H){case Rs:n.blendFuncSeparate(1,771,1,771);break;case Wl:n.blendFunc(1,1);break;case jl:n.blendFuncSeparate(0,769,0,1);break;case Xl:n.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Rs:n.blendFuncSeparate(770,771,1,771);break;case Wl:n.blendFunc(770,1);break;case jl:n.blendFuncSeparate(0,769,0,1);break;case Xl:n.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,E=null,T=null,x=null,v=H,w=It}return}Ue=Ue||ne,Ge=Ge||Me,We=We||Ie,(ne!==y||Ue!==A)&&(n.blendEquationSeparate(Re[ne],Re[Ue]),y=ne,A=Ue),(Me!==M||Ie!==E||Ge!==T||We!==x)&&(n.blendFuncSeparate(he[Me],he[Ie],he[Ge],he[We]),M=Me,E=Ie,T=Ge,x=We),v=H,w=!1}function _e(H,ne){H.side===Jn?pe(2884):F(2884);let Me=H.side===yn;ne&&(Me=!Me),be(Me),H.blending===Rs&&H.transparent===!1?Ce(Pi):Ce(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),a.setMask(H.colorWrite);const Ie=H.stencilWrite;c.setTest(Ie),Ie&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ze(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?F(32926):pe(32926)}function be(H){b!==H&&(H?n.frontFace(2304):n.frontFace(2305),b=H)}function Oe(H){H!==Km?(F(2884),H!==D&&(H===Vl?n.cullFace(1029):H===Qm?n.cullFace(1028):n.cullFace(1032))):pe(2884),D=H}function je(H){H!==U&&(q&&n.lineWidth(H),U=H)}function ze(H,ne,Me){H?(F(32823),(P!==ne||O!==Me)&&(n.polygonOffset(ne,Me),P=ne,O=Me)):pe(32823)}function qe(H){H?F(3089):pe(3089)}function Ze(H){H===void 0&&(H=33984+V-1),Y!==H&&(n.activeTexture(H),Y=H)}function L(H,ne,Me){Me===void 0&&(Y===null?Me=33984+V-1:Me=Y);let Ie=W[Me];Ie===void 0&&(Ie={type:void 0,texture:void 0},W[Me]=Ie),(Ie.type!==H||Ie.texture!==ne)&&(Y!==Me&&(n.activeTexture(Me),Y=Me),n.bindTexture(H,ne||te[H]),Ie.type=H,Ie.texture=ne)}function C(){const H=W[Y];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ae(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function He(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(H){z.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),z.copy(H))}function Be(H){X.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),X.copy(H))}function rt(H,ne){let Me=h.get(ne);Me===void 0&&(Me=new WeakMap,h.set(ne,Me));let Ie=Me.get(H);Ie===void 0&&(Ie=n.getUniformBlockIndex(ne,H.name),Me.set(H,Ie))}function st(H,ne){const Ie=h.get(ne).get(H);f.get(ne)!==Ie&&(n.uniformBlockBinding(ne,Ie,H.__bindingPointIndex),f.set(ne,Ie))}function Mt(){n.disable(3042),n.disable(2884),n.disable(2929),n.disable(32823),n.disable(3089),n.disable(2960),n.disable(32926),n.blendEquation(32774),n.blendFunc(1,0),n.blendFuncSeparate(1,0,1,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(513),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(519,0,4294967295),n.stencilOp(7680,7680,7680),n.clearStencil(0),n.cullFace(1029),n.frontFace(2305),n.polygonOffset(0,0),n.activeTexture(33984),n.bindFramebuffer(36160,null),i===!0&&(n.bindFramebuffer(36009,null),n.bindFramebuffer(36008,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Y=null,W={},p={},g=new WeakMap,_=[],m=null,d=!1,v=null,y=null,M=null,E=null,A=null,T=null,x=null,w=!1,b=null,D=null,U=null,P=null,O=null,z.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:F,disable:pe,bindFramebuffer:Te,drawBuffers:ae,useProgram:oe,setBlending:Ce,setMaterial:_e,setFlipSided:be,setCullFace:Oe,setLineWidth:je,setPolygonOffset:ze,setScissorTest:qe,activeTexture:Ze,bindTexture:L,unbindTexture:C,compressedTexImage2D:Q,compressedTexImage3D:se,texImage2D:Pe,texImage3D:He,updateUBOMapping:rt,uniformBlockBinding:st,texStorage2D:ee,texStorage3D:xe,texSubImage2D:re,texSubImage3D:Ee,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ae,scissor:ke,viewport:Be,reset:Mt}}function Yb(n,e,t,i,s,r,o){const a=s.isWebGL2,l=s.maxTextures,c=s.maxCubemapSize,f=s.maxTextureSize,h=s.maxSamples,u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap;let _;const m=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,C){return d?new OffscreenCanvas(L,C):Er("canvas")}function y(L,C,Q,se){let re=1;if((L.width>se||L.height>se)&&(re=se/Math.max(L.width,L.height)),re<1||C===!0)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap){const Ee=C?Bh:Math.floor,Fe=Ee(re*L.width),Ae=Ee(re*L.height);_===void 0&&(_=v(Fe,Ae));const ee=Q?v(Fe,Ae):_;return ee.width=Fe,ee.height=Ae,ee.getContext("2d").drawImage(L,0,0,Fe,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+Fe+"x"+Ae+")."),ee}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function M(L){return qa(L.width)&&qa(L.height)}function E(L){return a?!1:L.wrapS!==Vn||L.wrapT!==Vn||L.minFilter!==un&&L.minFilter!==Dn}function A(L,C){return L.generateMipmaps&&C&&L.minFilter!==un&&L.minFilter!==Dn}function T(L){n.generateMipmap(L)}function x(L,C,Q,se,re=!1){if(a===!1)return C;if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ee=C;return C===6403&&(Q===5126&&(Ee=33326),Q===5131&&(Ee=33325),Q===5121&&(Ee=33321)),C===33319&&(Q===5126&&(Ee=33328),Q===5131&&(Ee=33327),Q===5121&&(Ee=33323)),C===6408&&(Q===5126&&(Ee=34836),Q===5131&&(Ee=34842),Q===5121&&(Ee=se===xt&&re===!1?35907:32856),Q===32819&&(Ee=32854),Q===32820&&(Ee=32855)),(Ee===33325||Ee===33326||Ee===33327||Ee===33328||Ee===34842||Ee===34836)&&e.get("EXT_color_buffer_float"),Ee}function w(L,C,Q){return A(L,Q)===!0||L.isFramebufferTexture&&L.minFilter!==un&&L.minFilter!==Dn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function b(L){return L===un||L===Zl||L===Jo?9728:9729}function D(L){const C=L.target;C.removeEventListener("dispose",D),P(C),C.isVideoTexture&&g.delete(C)}function U(L){const C=L.target;C.removeEventListener("dispose",U),V(C)}function P(L){const C=i.get(L);if(C.__webglInit===void 0)return;const Q=L.source,se=m.get(Q);if(se){const re=se[C.__cacheKey];re.usedTimes--,re.usedTimes===0&&O(L),Object.keys(se).length===0&&m.delete(Q)}i.remove(L)}function O(L){const C=i.get(L);n.deleteTexture(C.__webglTexture);const Q=L.source,se=m.get(Q);delete se[C.__cacheKey],o.memory.textures--}function V(L){const C=L.texture,Q=i.get(L),se=i.get(C);if(se.__webglTexture!==void 0&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let re=0;re<6;re++)n.deleteFramebuffer(Q.__webglFramebuffer[re]),Q.__webglDepthbuffer&&n.deleteRenderbuffer(Q.__webglDepthbuffer[re]);else{if(n.deleteFramebuffer(Q.__webglFramebuffer),Q.__webglDepthbuffer&&n.deleteRenderbuffer(Q.__webglDepthbuffer),Q.__webglMultisampledFramebuffer&&n.deleteFramebuffer(Q.__webglMultisampledFramebuffer),Q.__webglColorRenderbuffer)for(let re=0;re<Q.__webglColorRenderbuffer.length;re++)Q.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(Q.__webglColorRenderbuffer[re]);Q.__webglDepthRenderbuffer&&n.deleteRenderbuffer(Q.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let re=0,Ee=C.length;re<Ee;re++){const Fe=i.get(C[re]);Fe.__webglTexture&&(n.deleteTexture(Fe.__webglTexture),o.memory.textures--),i.remove(C[re])}i.remove(C),i.remove(L)}let q=0;function k(){q=0}function B(){const L=q;return L>=l&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l),q+=1,L}function Y(L){const C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.encoding),C.join()}function W(L,C){const Q=i.get(L);if(L.isVideoTexture&&qe(L),L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){const se=L.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(Q,L,C);return}}t.bindTexture(3553,Q.__webglTexture,33984+C)}function fe(L,C){const Q=i.get(L);if(L.version>0&&Q.__version!==L.version){pe(Q,L,C);return}t.bindTexture(35866,Q.__webglTexture,33984+C)}function Z(L,C){const Q=i.get(L);if(L.version>0&&Q.__version!==L.version){pe(Q,L,C);return}t.bindTexture(32879,Q.__webglTexture,33984+C)}function z(L,C){const Q=i.get(L);if(L.version>0&&Q.__version!==L.version){Te(Q,L,C);return}t.bindTexture(34067,Q.__webglTexture,33984+C)}const X={[Wa]:10497,[Vn]:33071,[ja]:33648},ie={[un]:9728,[Zl]:9984,[Jo]:9986,[Dn]:9729,[w0]:9985,[yr]:9987};function te(L,C,Q){if(Q?(n.texParameteri(L,10242,X[C.wrapS]),n.texParameteri(L,10243,X[C.wrapT]),(L===32879||L===35866)&&n.texParameteri(L,32882,X[C.wrapR]),n.texParameteri(L,10240,ie[C.magFilter]),n.texParameteri(L,10241,ie[C.minFilter])):(n.texParameteri(L,10242,33071),n.texParameteri(L,10243,33071),(L===32879||L===35866)&&n.texParameteri(L,32882,33071),(C.wrapS!==Vn||C.wrapT!==Vn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(L,10240,b(C.magFilter)),n.texParameteri(L,10241,b(C.minFilter)),C.minFilter!==un&&C.minFilter!==Dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const se=e.get("EXT_texture_filter_anisotropic");if(C.magFilter===un||C.minFilter!==Jo&&C.minFilter!==yr||C.type===Yi&&e.has("OES_texture_float_linear")===!1||a===!1&&C.type===Sr&&e.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||i.get(C).__currentAnisotropy)&&(n.texParameterf(L,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy)}}function F(L,C){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",D));const se=C.source;let re=m.get(se);re===void 0&&(re={},m.set(se,re));const Ee=Y(C);if(Ee!==L.__cacheKey){re[Ee]===void 0&&(re[Ee]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),re[Ee].usedTimes++;const Fe=re[L.__cacheKey];Fe!==void 0&&(re[L.__cacheKey].usedTimes--,Fe.usedTimes===0&&O(C)),L.__cacheKey=Ee,L.__webglTexture=re[Ee].texture}return Q}function pe(L,C,Q){let se=3553;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(se=35866),C.isData3DTexture&&(se=32879);const re=F(L,C),Ee=C.source;t.bindTexture(se,L.__webglTexture,33984+Q);const Fe=i.get(Ee);if(Ee.version!==Fe.__version||re===!0){t.activeTexture(33984+Q),n.pixelStorei(37440,C.flipY),n.pixelStorei(37441,C.premultiplyAlpha),n.pixelStorei(3317,C.unpackAlignment),n.pixelStorei(37443,0);const Ae=E(C)&&M(C.image)===!1;let ee=y(C.image,Ae,!1,f);ee=Ze(C,ee);const xe=M(ee)||a,Pe=r.convert(C.format,C.encoding);let He=r.convert(C.type),ke=x(C.internalFormat,Pe,He,C.encoding,C.isVideoTexture);te(se,C,xe);let Be;const rt=C.mipmaps,st=a&&C.isVideoTexture!==!0,Mt=Fe.__version===void 0||re===!0,H=w(C,ee,xe);if(C.isDepthTexture)ke=6402,a?C.type===Yi?ke=36012:C.type===qi?ke=33190:C.type===Ds?ke=35056:ke=33189:C.type===Yi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===Ki&&ke===6402&&C.type!==Oh&&C.type!==qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=qi,He=r.convert(C.type)),C.format===Bs&&ke===6402&&(ke=34041,C.type!==Ds&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=Ds,He=r.convert(C.type))),Mt&&(st?t.texStorage2D(3553,1,ke,ee.width,ee.height):t.texImage2D(3553,0,ke,ee.width,ee.height,0,Pe,He,null));else if(C.isDataTexture)if(rt.length>0&&xe){st&&Mt&&t.texStorage2D(3553,H,ke,rt[0].width,rt[0].height);for(let ne=0,Me=rt.length;ne<Me;ne++)Be=rt[ne],st?t.texSubImage2D(3553,ne,0,0,Be.width,Be.height,Pe,He,Be.data):t.texImage2D(3553,ne,ke,Be.width,Be.height,0,Pe,He,Be.data);C.generateMipmaps=!1}else st?(Mt&&t.texStorage2D(3553,H,ke,ee.width,ee.height),t.texSubImage2D(3553,0,0,0,ee.width,ee.height,Pe,He,ee.data)):t.texImage2D(3553,0,ke,ee.width,ee.height,0,Pe,He,ee.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){st&&Mt&&t.texStorage3D(35866,H,ke,rt[0].width,rt[0].height,ee.depth);for(let ne=0,Me=rt.length;ne<Me;ne++)Be=rt[ne],C.format!==Wn?Pe!==null?st?t.compressedTexSubImage3D(35866,ne,0,0,0,Be.width,Be.height,ee.depth,Pe,Be.data,0,0):t.compressedTexImage3D(35866,ne,ke,Be.width,Be.height,ee.depth,0,Be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?t.texSubImage3D(35866,ne,0,0,0,Be.width,Be.height,ee.depth,Pe,He,Be.data):t.texImage3D(35866,ne,ke,Be.width,Be.height,ee.depth,0,Pe,He,Be.data)}else{st&&Mt&&t.texStorage2D(3553,H,ke,rt[0].width,rt[0].height);for(let ne=0,Me=rt.length;ne<Me;ne++)Be=rt[ne],C.format!==Wn?Pe!==null?st?t.compressedTexSubImage2D(3553,ne,0,0,Be.width,Be.height,Pe,Be.data):t.compressedTexImage2D(3553,ne,ke,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?t.texSubImage2D(3553,ne,0,0,Be.width,Be.height,Pe,He,Be.data):t.texImage2D(3553,ne,ke,Be.width,Be.height,0,Pe,He,Be.data)}else if(C.isDataArrayTexture)st?(Mt&&t.texStorage3D(35866,H,ke,ee.width,ee.height,ee.depth),t.texSubImage3D(35866,0,0,0,0,ee.width,ee.height,ee.depth,Pe,He,ee.data)):t.texImage3D(35866,0,ke,ee.width,ee.height,ee.depth,0,Pe,He,ee.data);else if(C.isData3DTexture)st?(Mt&&t.texStorage3D(32879,H,ke,ee.width,ee.height,ee.depth),t.texSubImage3D(32879,0,0,0,0,ee.width,ee.height,ee.depth,Pe,He,ee.data)):t.texImage3D(32879,0,ke,ee.width,ee.height,ee.depth,0,Pe,He,ee.data);else if(C.isFramebufferTexture){if(Mt)if(st)t.texStorage2D(3553,H,ke,ee.width,ee.height);else{let ne=ee.width,Me=ee.height;for(let Ie=0;Ie<H;Ie++)t.texImage2D(3553,Ie,ke,ne,Me,0,Pe,He,null),ne>>=1,Me>>=1}}else if(rt.length>0&&xe){st&&Mt&&t.texStorage2D(3553,H,ke,rt[0].width,rt[0].height);for(let ne=0,Me=rt.length;ne<Me;ne++)Be=rt[ne],st?t.texSubImage2D(3553,ne,0,0,Pe,He,Be):t.texImage2D(3553,ne,ke,Pe,He,Be);C.generateMipmaps=!1}else st?(Mt&&t.texStorage2D(3553,H,ke,ee.width,ee.height),t.texSubImage2D(3553,0,0,0,Pe,He,ee)):t.texImage2D(3553,0,ke,Pe,He,ee);A(C,xe)&&T(se),Fe.__version=Ee.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Te(L,C,Q){if(C.image.length!==6)return;const se=F(L,C),re=C.source;t.bindTexture(34067,L.__webglTexture,33984+Q);const Ee=i.get(re);if(re.version!==Ee.__version||se===!0){t.activeTexture(33984+Q),n.pixelStorei(37440,C.flipY),n.pixelStorei(37441,C.premultiplyAlpha),n.pixelStorei(3317,C.unpackAlignment),n.pixelStorei(37443,0);const Fe=C.isCompressedTexture||C.image[0].isCompressedTexture,Ae=C.image[0]&&C.image[0].isDataTexture,ee=[];for(let ne=0;ne<6;ne++)!Fe&&!Ae?ee[ne]=y(C.image[ne],!1,!0,c):ee[ne]=Ae?C.image[ne].image:C.image[ne],ee[ne]=Ze(C,ee[ne]);const xe=ee[0],Pe=M(xe)||a,He=r.convert(C.format,C.encoding),ke=r.convert(C.type),Be=x(C.internalFormat,He,ke,C.encoding),rt=a&&C.isVideoTexture!==!0,st=Ee.__version===void 0||se===!0;let Mt=w(C,xe,Pe);te(34067,C,Pe);let H;if(Fe){rt&&st&&t.texStorage2D(34067,Mt,Be,xe.width,xe.height);for(let ne=0;ne<6;ne++){H=ee[ne].mipmaps;for(let Me=0;Me<H.length;Me++){const Ie=H[Me];C.format!==Wn?He!==null?rt?t.compressedTexSubImage2D(34069+ne,Me,0,0,Ie.width,Ie.height,He,Ie.data):t.compressedTexImage2D(34069+ne,Me,Be,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?t.texSubImage2D(34069+ne,Me,0,0,Ie.width,Ie.height,He,ke,Ie.data):t.texImage2D(34069+ne,Me,Be,Ie.width,Ie.height,0,He,ke,Ie.data)}}}else{H=C.mipmaps,rt&&st&&(H.length>0&&Mt++,t.texStorage2D(34067,Mt,Be,ee[0].width,ee[0].height));for(let ne=0;ne<6;ne++)if(Ae){rt?t.texSubImage2D(34069+ne,0,0,0,ee[ne].width,ee[ne].height,He,ke,ee[ne].data):t.texImage2D(34069+ne,0,Be,ee[ne].width,ee[ne].height,0,He,ke,ee[ne].data);for(let Me=0;Me<H.length;Me++){const Ue=H[Me].image[ne].image;rt?t.texSubImage2D(34069+ne,Me+1,0,0,Ue.width,Ue.height,He,ke,Ue.data):t.texImage2D(34069+ne,Me+1,Be,Ue.width,Ue.height,0,He,ke,Ue.data)}}else{rt?t.texSubImage2D(34069+ne,0,0,0,He,ke,ee[ne]):t.texImage2D(34069+ne,0,Be,He,ke,ee[ne]);for(let Me=0;Me<H.length;Me++){const Ie=H[Me];rt?t.texSubImage2D(34069+ne,Me+1,0,0,He,ke,Ie.image[ne]):t.texImage2D(34069+ne,Me+1,Be,He,ke,Ie.image[ne])}}}A(C,Pe)&&T(34067),Ee.__version=re.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function ae(L,C,Q,se,re){const Ee=r.convert(Q.format,Q.encoding),Fe=r.convert(Q.type),Ae=x(Q.internalFormat,Ee,Fe,Q.encoding);i.get(C).__hasExternalTextures||(re===32879||re===35866?t.texImage3D(re,0,Ae,C.width,C.height,C.depth,0,Ee,Fe,null):t.texImage2D(re,0,Ae,C.width,C.height,0,Ee,Fe,null)),t.bindFramebuffer(36160,L),ze(C)?u.framebufferTexture2DMultisampleEXT(36160,se,re,i.get(Q).__webglTexture,0,je(C)):(re===3553||re>=34069&&re<=34074)&&n.framebufferTexture2D(36160,se,re,i.get(Q).__webglTexture,0),t.bindFramebuffer(36160,null)}function oe(L,C,Q){if(n.bindRenderbuffer(36161,L),C.depthBuffer&&!C.stencilBuffer){let se=33189;if(Q||ze(C)){const re=C.depthTexture;re&&re.isDepthTexture&&(re.type===Yi?se=36012:re.type===qi&&(se=33190));const Ee=je(C);ze(C)?u.renderbufferStorageMultisampleEXT(36161,Ee,se,C.width,C.height):n.renderbufferStorageMultisample(36161,Ee,se,C.width,C.height)}else n.renderbufferStorage(36161,se,C.width,C.height);n.framebufferRenderbuffer(36160,36096,36161,L)}else if(C.depthBuffer&&C.stencilBuffer){const se=je(C);Q&&ze(C)===!1?n.renderbufferStorageMultisample(36161,se,35056,C.width,C.height):ze(C)?u.renderbufferStorageMultisampleEXT(36161,se,35056,C.width,C.height):n.renderbufferStorage(36161,34041,C.width,C.height),n.framebufferRenderbuffer(36160,33306,36161,L)}else{const se=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let re=0;re<se.length;re++){const Ee=se[re],Fe=r.convert(Ee.format,Ee.encoding),Ae=r.convert(Ee.type),ee=x(Ee.internalFormat,Fe,Ae,Ee.encoding),xe=je(C);Q&&ze(C)===!1?n.renderbufferStorageMultisample(36161,xe,ee,C.width,C.height):ze(C)?u.renderbufferStorageMultisampleEXT(36161,xe,ee,C.width,C.height):n.renderbufferStorage(36161,ee,C.width,C.height)}}n.bindRenderbuffer(36161,null)}function Re(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),W(C.depthTexture,0);const se=i.get(C.depthTexture).__webglTexture,re=je(C);if(C.depthTexture.format===Ki)ze(C)?u.framebufferTexture2DMultisampleEXT(36160,36096,3553,se,0,re):n.framebufferTexture2D(36160,36096,3553,se,0);else if(C.depthTexture.format===Bs)ze(C)?u.framebufferTexture2DMultisampleEXT(36160,33306,3553,se,0,re):n.framebufferTexture2D(36160,33306,3553,se,0);else throw new Error("Unknown depthTexture format")}function he(L){const C=i.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Re(C.__webglFramebuffer,L)}else if(Q){C.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(36160,C.__webglFramebuffer[se]),C.__webglDepthbuffer[se]=n.createRenderbuffer(),oe(C.__webglDepthbuffer[se],L,!1)}else t.bindFramebuffer(36160,C.__webglFramebuffer),C.__webglDepthbuffer=n.createRenderbuffer(),oe(C.__webglDepthbuffer,L,!1);t.bindFramebuffer(36160,null)}function Ce(L,C,Q){const se=i.get(L);C!==void 0&&ae(se.__webglFramebuffer,L,L.texture,36064,3553),Q!==void 0&&he(L)}function _e(L){const C=L.texture,Q=i.get(L),se=i.get(C);L.addEventListener("dispose",U),L.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=C.version,o.memory.textures++);const re=L.isWebGLCubeRenderTarget===!0,Ee=L.isWebGLMultipleRenderTargets===!0,Fe=M(L)||a;if(re){Q.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)Q.__webglFramebuffer[Ae]=n.createFramebuffer()}else{if(Q.__webglFramebuffer=n.createFramebuffer(),Ee)if(s.drawBuffers){const Ae=L.texture;for(let ee=0,xe=Ae.length;ee<xe;ee++){const Pe=i.get(Ae[ee]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&ze(L)===!1){const Ae=Ee?C:[C];Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,Q.__webglMultisampledFramebuffer);for(let ee=0;ee<Ae.length;ee++){const xe=Ae[ee];Q.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(36161,Q.__webglColorRenderbuffer[ee]);const Pe=r.convert(xe.format,xe.encoding),He=r.convert(xe.type),ke=x(xe.internalFormat,Pe,He,xe.encoding,L.isXRRenderTarget===!0),Be=je(L);n.renderbufferStorageMultisample(36161,Be,ke,L.width,L.height),n.framebufferRenderbuffer(36160,36064+ee,36161,Q.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(36161,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(Q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(36160,null)}}if(re){t.bindTexture(34067,se.__webglTexture),te(34067,C,Fe);for(let Ae=0;Ae<6;Ae++)ae(Q.__webglFramebuffer[Ae],L,C,36064,34069+Ae);A(C,Fe)&&T(34067),t.unbindTexture()}else if(Ee){const Ae=L.texture;for(let ee=0,xe=Ae.length;ee<xe;ee++){const Pe=Ae[ee],He=i.get(Pe);t.bindTexture(3553,He.__webglTexture),te(3553,Pe,Fe),ae(Q.__webglFramebuffer,L,Pe,36064+ee,3553),A(Pe,Fe)&&T(3553)}t.unbindTexture()}else{let Ae=3553;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?Ae=L.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ae,se.__webglTexture),te(Ae,C,Fe),ae(Q.__webglFramebuffer,L,C,36064,Ae),A(C,Fe)&&T(Ae),t.unbindTexture()}L.depthBuffer&&he(L)}function be(L){const C=M(L)||a,Q=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let se=0,re=Q.length;se<re;se++){const Ee=Q[se];if(A(Ee,C)){const Fe=L.isWebGLCubeRenderTarget?34067:3553,Ae=i.get(Ee).__webglTexture;t.bindTexture(Fe,Ae),T(Fe),t.unbindTexture()}}}function Oe(L){if(a&&L.samples>0&&ze(L)===!1){const C=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],Q=L.width,se=L.height;let re=16384;const Ee=[],Fe=L.stencilBuffer?33306:36096,Ae=i.get(L),ee=L.isWebGLMultipleRenderTargets===!0;if(ee)for(let xe=0;xe<C.length;xe++)t.bindFramebuffer(36160,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(36160,36064+xe,36161,null),t.bindFramebuffer(36160,Ae.__webglFramebuffer),n.framebufferTexture2D(36009,36064+xe,3553,null,0);t.bindFramebuffer(36008,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,Ae.__webglFramebuffer);for(let xe=0;xe<C.length;xe++){Ee.push(36064+xe),L.depthBuffer&&Ee.push(Fe);const Pe=Ae.__ignoreDepthValues!==void 0?Ae.__ignoreDepthValues:!1;if(Pe===!1&&(L.depthBuffer&&(re|=256),L.stencilBuffer&&(re|=1024)),ee&&n.framebufferRenderbuffer(36008,36064,36161,Ae.__webglColorRenderbuffer[xe]),Pe===!0&&(n.invalidateFramebuffer(36008,[Fe]),n.invalidateFramebuffer(36009,[Fe])),ee){const He=i.get(C[xe]).__webglTexture;n.framebufferTexture2D(36009,36064,3553,He,0)}n.blitFramebuffer(0,0,Q,se,0,0,Q,se,re,9728),p&&n.invalidateFramebuffer(36008,Ee)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),ee)for(let xe=0;xe<C.length;xe++){t.bindFramebuffer(36160,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(36160,36064+xe,36161,Ae.__webglColorRenderbuffer[xe]);const Pe=i.get(C[xe]).__webglTexture;t.bindFramebuffer(36160,Ae.__webglFramebuffer),n.framebufferTexture2D(36009,36064+xe,3553,Pe,0)}t.bindFramebuffer(36009,Ae.__webglMultisampledFramebuffer)}}function je(L){return Math.min(h,L.samples)}function ze(L){const C=i.get(L);return a&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function qe(L){const C=o.render.frame;g.get(L)!==C&&(g.set(L,C),L.update())}function Ze(L,C){const Q=L.encoding,se=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===Xa||Q!==Di&&(Q===xt?a===!1?e.has("EXT_sRGB")===!0&&se===Wn?(L.format=Xa,L.minFilter=Dn,L.generateMipmaps=!1):C=Hh.sRGBToLinear(C):(se!==Wn||re!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",Q)),C}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=W,this.setTexture2DArray=fe,this.setTexture3D=Z,this.setTextureCube=z,this.rebindTextures=Ce,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ze}function Zb(n,e,t){const i=t.isWebGL2;function s(r,o=null){let a;if(r===$i)return 5121;if(r===T0)return 32819;if(r===C0)return 32820;if(r===x0)return 5120;if(r===E0)return 5122;if(r===Oh)return 5123;if(r===A0)return 5124;if(r===qi)return 5125;if(r===Yi)return 5126;if(r===Sr)return i?5131:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===P0)return 6406;if(r===Wn)return 6408;if(r===L0)return 6409;if(r===R0)return 6410;if(r===Ki)return 6402;if(r===Bs)return 34041;if(r===Xa)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===D0)return 6403;if(r===I0)return 36244;if(r===k0)return 33319;if(r===U0)return 33320;if(r===N0)return 36249;if(r===$o||r===ea||r===ta||r===na)if(o===xt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===$o)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===$o)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ea)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ta)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===na)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Kl||r===Ql||r===Jl||r===$l)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Kl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ql)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Jl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$l)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===O0)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ec||r===tc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===ec)return o===xt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===tc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===nc||r===ic||r===sc||r===rc||r===oc||r===ac||r===lc||r===cc||r===uc||r===fc||r===hc||r===dc||r===pc||r===mc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===nc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ic)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===sc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===rc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===oc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ac)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===lc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===cc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===uc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===fc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===hc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===dc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===pc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===mc)return o===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ia)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===ia)return o===xt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(r===F0||r===gc||r===_c||r===vc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===ia)return a.COMPRESSED_RED_RGTC1_EXT;if(r===gc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_c)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===vc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ds?i?34042:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class Kb extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class eo extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qb={type:"move"};class Ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new eo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new eo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new eo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.jointRadius=m.radius),d.visible=m!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new eo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Jb extends Sn{constructor(e,t,i,s,r,o,a,l,c,f){if(f=f!==void 0?f:Ki,f!==Ki&&f!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Ki&&(i=qi),i===void 0&&f===Bs&&(i=Ds),super(null,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1}}class $b extends Zs{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,p=null,g=null;const _=t.getContextAttributes();let m=null,d=null;const v=[],y=[],M=new Set,E=new Map,A=new Pn;A.layers.enable(1),A.viewport=new $t;const T=new Pn;T.layers.enable(2),T.viewport=new $t;const x=[A,T],w=new Kb;w.layers.enable(1),w.layers.enable(2);let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let X=v[z];return X===void 0&&(X=new Ea,v[z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(z){let X=v[z];return X===void 0&&(X=new Ea,v[z]=X),X.getGripSpace()},this.getHand=function(z){let X=v[z];return X===void 0&&(X=new Ea,v[z]=X),X.getHandSpace()};function U(z){const X=y.indexOf(z.inputSource);if(X===-1)return;const ie=v[X];ie!==void 0&&ie.dispatchEvent({type:z.type,data:z.inputSource})}function P(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",O);for(let z=0;z<v.length;z++){const X=y[z];X!==null&&(y[z]=null,v[z].disconnect(X))}b=null,D=null,e.setRenderTarget(m),p=null,u=null,h=null,s=null,d=null,Z.stop(),i.isPresenting=!1,i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",P),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await t.makeXRCompatible(),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const X={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:_.alpha,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:p}),d=new Ii(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:$i,encoding:e.outputEncoding,stencilBuffer:_.stencil})}else{let X=null,ie=null,te=null;_.depth&&(te=_.stencil?35056:33190,X=_.stencil?Bs:Ki,ie=_.stencil?Ds:qi);const F={colorFormat:32856,depthFormat:te,scaleFactor:r};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(F),s.updateRenderState({layers:[u]}),d=new Ii(u.textureWidth,u.textureHeight,{format:Wn,type:$i,depthTexture:new Jb(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:_.stencil,encoding:e.outputEncoding,samples:_.antialias?4:0});const pe=e.properties.get(d);pe.__ignoreDepthValues=u.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}};function O(z){for(let X=0;X<z.removed.length;X++){const ie=z.removed[X],te=y.indexOf(ie);te>=0&&(y[te]=null,v[te].disconnect(ie))}for(let X=0;X<z.added.length;X++){const ie=z.added[X];let te=y.indexOf(ie);if(te===-1){for(let pe=0;pe<v.length;pe++)if(pe>=y.length){y.push(ie),te=pe;break}else if(y[pe]===null){y[pe]=ie,te=pe;break}if(te===-1)break}const F=v[te];F&&F.connect(ie)}}const V=new G,q=new G;function k(z,X,ie){V.setFromMatrixPosition(X.matrixWorld),q.setFromMatrixPosition(ie.matrixWorld);const te=V.distanceTo(q),F=X.projectionMatrix.elements,pe=ie.projectionMatrix.elements,Te=F[14]/(F[10]-1),ae=F[14]/(F[10]+1),oe=(F[9]+1)/F[5],Re=(F[9]-1)/F[5],he=(F[8]-1)/F[0],Ce=(pe[8]+1)/pe[0],_e=Te*he,be=Te*Ce,Oe=te/(-he+Ce),je=Oe*-he;X.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(je),z.translateZ(Oe),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();const ze=Te+Oe,qe=ae+Oe,Ze=_e-je,L=be+(te-je),C=oe*ae/qe*ze,Q=Re*ae/qe*ze;z.projectionMatrix.makePerspective(Ze,L,C,Q,ze,qe),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function B(z,X){X===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(X.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;w.near=T.near=A.near=z.near,w.far=T.far=A.far=z.far,(b!==w.near||D!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),b=w.near,D=w.far);const X=z.parent,ie=w.cameras;B(w,X);for(let te=0;te<ie.length;te++)B(ie[te],X);ie.length===2?k(w,A,T):w.projectionMatrix.copy(A.projectionMatrix),Y(z,w,X)};function Y(z,X,ie){ie===null?z.matrix.copy(X.matrixWorld):(z.matrix.copy(ie.matrixWorld),z.matrix.invert(),z.matrix.multiply(X.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0);const te=z.children;for(let F=0,pe=te.length;F<pe;F++)te[F].updateMatrixWorld(!0);z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=xr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.getPlanes=function(){return M};let W=null;function fe(z,X){if(f=X.getViewerPose(c||o),g=X,f!==null){const ie=f.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let te=!1;ie.length!==w.cameras.length&&(w.cameras.length=0,te=!0);for(let F=0;F<ie.length;F++){const pe=ie[F];let Te=null;if(p!==null)Te=p.getViewport(pe);else{const oe=h.getViewSubImage(u,pe);Te=oe.viewport,F===0&&(e.setRenderTargetTextures(d,oe.colorTexture,u.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(d))}let ae=x[F];ae===void 0&&(ae=new Pn,ae.layers.enable(F),ae.viewport=new $t,x[F]=ae),ae.matrix.fromArray(pe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(pe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Te.x,Te.y,Te.width,Te.height),F===0&&(w.matrix.copy(ae.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),te===!0&&w.cameras.push(ae)}}for(let ie=0;ie<v.length;ie++){const te=y[ie],F=v[ie];te!==null&&F!==void 0&&F.update(te,X,c||o)}if(W&&W(z,X),X.detectedPlanes){i.dispatchEvent({type:"planesdetected",data:X.detectedPlanes});let ie=null;for(const te of M)X.detectedPlanes.has(te)||(ie===null&&(ie=[]),ie.push(te));if(ie!==null)for(const te of ie)M.delete(te),E.delete(te),i.dispatchEvent({type:"planeremoved",data:te});for(const te of X.detectedPlanes)if(!M.has(te))M.add(te),E.set(te,X.lastChangedTime),i.dispatchEvent({type:"planeadded",data:te});else{const F=E.get(te);te.lastChangedTime>F&&(E.set(te,te.lastChangedTime),i.dispatchEvent({type:"planechanged",data:te}))}}g=null}const Z=new Jh;Z.setAnimationLoop(fe),this.setAnimationLoop=function(z){W=z},this.dispose=function(){}}}function e2(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Yh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,y,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),f(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===yn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===yn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const v=e.get(d).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;const y=n.useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*y,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===yn&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function t2(n,e,t,i){let s={},r={},o=[];const a=t.isWebGL2?n.getParameter(35375):0;function l(v,y){const M=y.program;i.uniformBlockBinding(v,M)}function c(v,y){let M=s[v.id];M===void 0&&(g(v),M=f(v),s[v.id]=M,v.addEventListener("dispose",m));const E=y.program;i.updateUBOMapping(v,E);const A=e.render.frame;r[v.id]!==A&&(u(v),r[v.id]=A)}function f(v){const y=h();v.__bindingPointIndex=y;const M=n.createBuffer(),E=v.__size,A=v.usage;return n.bindBuffer(35345,M),n.bufferData(35345,E,A),n.bindBuffer(35345,null),n.bindBufferBase(35345,y,M),M}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const y=s[v.id],M=v.uniforms,E=v.__cache;n.bindBuffer(35345,y);for(let A=0,T=M.length;A<T;A++){const x=M[A];if(p(x,A,E)===!0){const w=x.__offset,b=Array.isArray(x.value)?x.value:[x.value];let D=0;for(let U=0;U<b.length;U++){const P=b[U],O=_(P);typeof P=="number"?(x.__data[0]=P,n.bufferSubData(35345,w+D,x.__data)):P.isMatrix3?(x.__data[0]=P.elements[0],x.__data[1]=P.elements[1],x.__data[2]=P.elements[2],x.__data[3]=P.elements[0],x.__data[4]=P.elements[3],x.__data[5]=P.elements[4],x.__data[6]=P.elements[5],x.__data[7]=P.elements[0],x.__data[8]=P.elements[6],x.__data[9]=P.elements[7],x.__data[10]=P.elements[8],x.__data[11]=P.elements[0]):(P.toArray(x.__data,D),D+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(35345,w,x.__data)}}n.bindBuffer(35345,null)}function p(v,y,M){const E=v.value;if(M[y]===void 0){if(typeof E=="number")M[y]=E;else{const A=Array.isArray(E)?E:[E],T=[];for(let x=0;x<A.length;x++)T.push(A[x].clone());M[y]=T}return!0}else if(typeof E=="number"){if(M[y]!==E)return M[y]=E,!0}else{const A=Array.isArray(M[y])?M[y]:[M[y]],T=Array.isArray(E)?E:[E];for(let x=0;x<A.length;x++){const w=A[x];if(w.equals(T[x])===!1)return w.copy(T[x]),!0}}return!1}function g(v){const y=v.uniforms;let M=0;const E=16;let A=0;for(let T=0,x=y.length;T<x;T++){const w=y[T],b={boundary:0,storage:0},D=Array.isArray(w.value)?w.value:[w.value];for(let U=0,P=D.length;U<P;U++){const O=D[U],V=_(O);b.boundary+=V.boundary,b.storage+=V.storage}if(w.__data=new Float32Array(b.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=M,T>0){A=M%E;const U=E-A;A!==0&&U-b.boundary<0&&(M+=E-A,w.__offset=M)}M+=b.storage}return A=M%E,A>0&&(M+=E-A),v.__size=M,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}function n2(){const n=Er("canvas");return n.style.display="block",n}class sd{constructor(e={}){const{canvas:t=n2(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;let p=null,g=null;const _=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=Di,this.useLegacyLights=!0,this.toneMapping=ti,this.toneMappingExposure=1;const d=this;let v=!1,y=0,M=0,E=null,A=-1,T=null;const x=new $t,w=new $t;let b=null,D=t.width,U=t.height,P=1,O=null,V=null;const q=new $t(0,0,D,U),k=new $t(0,0,D,U);let B=!1;const Y=new _l;let W=!1,fe=!1,Z=null;const z=new Dt,X=new G,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function te(){return E===null?P:1}let F=i;function pe(R,$){for(let le=0;le<R.length;le++){const K=R[le],ue=t.getContext(K,$);if(ue!==null)return ue}return null}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dl}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",st,!1),F===null){const $=["webgl2","webgl","experimental-webgl"];if(d.isWebGL1Renderer===!0&&$.shift(),F=pe($,R),F===null)throw pe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Te,ae,oe,Re,he,Ce,_e,be,Oe,je,ze,qe,Ze,L,C,Q,se,re,Ee,Fe,Ae,ee,xe,Pe;function He(){Te=new dv(F),ae=new av(F,Te,e),Te.init(ae),ee=new Zb(F,Te,ae),oe=new qb(F,Te,ae),Re=new gv,he=new Ib,Ce=new Yb(F,Te,oe,he,ae,ee,Re),_e=new cv(d),be=new hv(d),Oe=new Cg(F,ae),xe=new rv(F,Te,Oe,ae),je=new pv(F,Oe,Re,xe),ze=new Mv(F,je,Oe,Re),Ee=new bv(F,ae,Ce),Q=new lv(he),qe=new Db(d,_e,be,Te,ae,xe,Q),Ze=new e2(d,he),L=new Ub,C=new Gb(Te,ae),re=new sv(d,_e,be,oe,ze,u,l),se=new Xb(d,ze,ae),Pe=new t2(F,Re,ae,oe),Fe=new ov(F,Te,Re,ae),Ae=new mv(F,Te,Re,ae),Re.programs=qe.programs,d.capabilities=ae,d.extensions=Te,d.properties=he,d.renderLists=L,d.shadowMap=se,d.state=oe,d.info=Re}He();const ke=new $b(d,F);this.xr=ke,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=Te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(R){R!==void 0&&(P=R,this.setSize(D,U,!1))},this.getSize=function(R){return R.set(D,U)},this.setSize=function(R,$,le=!0){if(ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=R,U=$,t.width=Math.floor(R*P),t.height=Math.floor($*P),le===!0&&(t.style.width=R+"px",t.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(D*P,U*P).floor()},this.setDrawingBufferSize=function(R,$,le){D=R,U=$,P=le,t.width=Math.floor(R*le),t.height=Math.floor($*le),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(x)},this.getViewport=function(R){return R.copy(q)},this.setViewport=function(R,$,le,K){R.isVector4?q.set(R.x,R.y,R.z,R.w):q.set(R,$,le,K),oe.viewport(x.copy(q).multiplyScalar(P).floor())},this.getScissor=function(R){return R.copy(k)},this.setScissor=function(R,$,le,K){R.isVector4?k.set(R.x,R.y,R.z,R.w):k.set(R,$,le,K),oe.scissor(w.copy(k).multiplyScalar(P).floor())},this.getScissorTest=function(){return B},this.setScissorTest=function(R){oe.setScissorTest(B=R)},this.setOpaqueSort=function(R){O=R},this.setTransparentSort=function(R){V=R},this.getClearColor=function(R){return R.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(R=!0,$=!0,le=!0){let K=0;R&&(K|=16384),$&&(K|=256),le&&(K|=1024),F.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",st,!1),L.dispose(),C.dispose(),he.dispose(),_e.dispose(),be.dispose(),ze.dispose(),xe.dispose(),Pe.dispose(),qe.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",Ue),ke.removeEventListener("sessionend",Ge),Z&&(Z.dispose(),Z=null),We.stop()};function Be(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;const R=Re.autoReset,$=se.enabled,le=se.autoUpdate,K=se.needsUpdate,ue=se.type;He(),Re.autoReset=R,se.enabled=$,se.autoUpdate=le,se.needsUpdate=K,se.type=ue}function st(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Mt(R){const $=R.target;$.removeEventListener("dispose",Mt),H($)}function H(R){ne(R),he.remove(R)}function ne(R){const $=he.get(R).programs;$!==void 0&&($.forEach(function(le){qe.releaseProgram(le)}),R.isShaderMaterial&&qe.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,le,K,ue,Ve){$===null&&($=ie);const Ye=ue.isMesh&&ue.matrixWorld.determinant()<0,Je=No(R,$,le,K,ue);oe.setMaterial(K,Ye);let nt=le.index,ot=1;K.wireframe===!0&&(nt=je.getWireframeAttribute(le),ot=2);const at=le.drawRange,ct=le.attributes.position;let _t=at.start*ot,Kt=(at.start+at.count)*ot;Ve!==null&&(_t=Math.max(_t,Ve.start*ot),Kt=Math.min(Kt,(Ve.start+Ve.count)*ot)),nt!==null?(_t=Math.max(_t,0),Kt=Math.min(Kt,nt.count)):ct!=null&&(_t=Math.max(_t,0),Kt=Math.min(Kt,ct.count));const xn=Kt-_t;if(xn<0||xn===1/0)return;xe.setup(ue,K,Je,le,nt);let ai,Rt=Fe;if(nt!==null&&(ai=Oe.get(nt),Rt=Ae,Rt.setIndex(ai)),ue.isMesh)K.wireframe===!0?(oe.setLineWidth(K.wireframeLinewidth*te()),Rt.setMode(1)):Rt.setMode(4);else if(ue.isLine){let ft=K.linewidth;ft===void 0&&(ft=1),oe.setLineWidth(ft*te()),ue.isLineSegments?Rt.setMode(1):ue.isLineLoop?Rt.setMode(2):Rt.setMode(3)}else ue.isPoints?Rt.setMode(0):ue.isSprite&&Rt.setMode(4);if(ue.isInstancedMesh)Rt.renderInstances(_t,xn,ue.count);else if(le.isInstancedBufferGeometry){const ft=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,tr=Math.min(le.instanceCount,ft);Rt.renderInstances(_t,xn,tr)}else Rt.render(_t,xn)},this.compile=function(R,$){function le(K,ue,Ve){K.transparent===!0&&K.side===Jn&&K.forceSinglePass===!1?(K.side=yn,K.needsUpdate=!0,ts(K,ue,Ve),K.side=Ri,K.needsUpdate=!0,ts(K,ue,Ve),K.side=Jn):ts(K,ue,Ve)}g=C.get(R),g.init(),m.push(g),R.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights(d.useLegacyLights),R.traverse(function(K){const ue=K.material;if(ue)if(Array.isArray(ue))for(let Ve=0;Ve<ue.length;Ve++){const Ye=ue[Ve];le(Ye,R,K)}else le(ue,R,K)}),m.pop(),g=null};let Me=null;function Ie(R){Me&&Me(R)}function Ue(){We.stop()}function Ge(){We.start()}const We=new Jh;We.setAnimationLoop(Ie),typeof self!="undefined"&&We.setContext(self),this.setAnimationLoop=function(R){Me=R,ke.setAnimationLoop(R),R===null?We.stop():We.start()},ke.addEventListener("sessionstart",Ue),ke.addEventListener("sessionend",Ge),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(ke.cameraAutoUpdate===!0&&ke.updateCamera($),$=ke.getCamera()),R.isScene===!0&&R.onBeforeRender(d,R,$,E),g=C.get(R,m.length),g.init(),m.push(g),z.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Y.setFromProjectionMatrix(z),fe=this.localClippingEnabled,W=Q.init(this.clippingPlanes,fe),p=L.get(R,_.length),p.init(),_.push(p),It(R,$,0,d.sortObjects),p.finish(),d.sortObjects===!0&&p.sort(O,V),W===!0&&Q.beginShadows();const le=g.state.shadowsArray;if(se.render(le,R,$),W===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(p,R),g.setupLights(d.useLegacyLights),$.isArrayCamera){const K=$.cameras;for(let ue=0,Ve=K.length;ue<Ve;ue++){const Ye=K[ue];wn(p,R,Ye,Ye.viewport)}}else wn(p,R,$);E!==null&&(Ce.updateMultisampleRenderTarget(E),Ce.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(d,R,$),xe.resetDefaultState(),A=-1,T=null,m.pop(),m.length>0?g=m[m.length-1]:g=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function It(R,$,le,K){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)le=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Y.intersectsSprite(R)){K&&X.setFromMatrixPosition(R.matrixWorld).applyMatrix4(z);const Ye=ze.update(R),Je=R.material;Je.visible&&p.push(R,Ye,Je,le,X.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(R.isSkinnedMesh&&R.skeleton.frame!==Re.render.frame&&(R.skeleton.update(),R.skeleton.frame=Re.render.frame),!R.frustumCulled||Y.intersectsObject(R))){K&&X.setFromMatrixPosition(R.matrixWorld).applyMatrix4(z);const Ye=ze.update(R),Je=R.material;if(Array.isArray(Je)){const nt=Ye.groups;for(let ot=0,at=nt.length;ot<at;ot++){const ct=nt[ot],_t=Je[ct.materialIndex];_t&&_t.visible&&p.push(R,Ye,_t,le,X.z,ct)}}else Je.visible&&p.push(R,Ye,Je,le,X.z,null)}}const Ve=R.children;for(let Ye=0,Je=Ve.length;Ye<Je;Ye++)It(Ve[Ye],$,le,K)}function wn(R,$,le,K){const ue=R.opaque,Ve=R.transmissive,Ye=R.transparent;g.setupLightsView(le),W===!0&&Q.setGlobalState(d.clippingPlanes,le),Ve.length>0&&wt(ue,Ve,$,le),K&&oe.viewport(x.copy(K)),ue.length>0&&Zt(ue,$,le),Ve.length>0&&Zt(Ve,$,le),Ye.length>0&&Zt(Ye,$,le),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function wt(R,$,le,K){if(Z===null){const Je=ae.isWebGL2;Z=new Ii(1024,1024,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")?Sr:$i,minFilter:yr,samples:Je&&a===!0?4:0})}const ue=d.getRenderTarget();d.setRenderTarget(Z),d.clear();const Ve=d.toneMapping;d.toneMapping=ti,Zt(R,le,K),Ce.updateMultisampleRenderTarget(Z),Ce.updateRenderTargetMipmap(Z);let Ye=!1;for(let Je=0,nt=$.length;Je<nt;Je++){const ot=$[Je],at=ot.object,ct=ot.geometry,_t=ot.material,Kt=ot.group;if(_t.side===Jn&&at.layers.test(K.layers)){const xn=_t.side;_t.side=yn,_t.needsUpdate=!0,rn(at,le,K,ct,_t,Kt),_t.side=xn,_t.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ce.updateMultisampleRenderTarget(Z),Ce.updateRenderTargetMipmap(Z)),d.setRenderTarget(ue),d.toneMapping=Ve}function Zt(R,$,le){const K=$.isScene===!0?$.overrideMaterial:null;for(let ue=0,Ve=R.length;ue<Ve;ue++){const Ye=R[ue],Je=Ye.object,nt=Ye.geometry,ot=K===null?Ye.material:K,at=Ye.group;Je.layers.test(le.layers)&&rn(Je,$,le,nt,ot,at)}}function rn(R,$,le,K,ue,Ve){R.onBeforeRender(d,$,le,K,ue,Ve),R.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ue.onBeforeRender(d,$,le,K,R,Ve),ue.transparent===!0&&ue.side===Jn&&ue.forceSinglePass===!1?(ue.side=yn,ue.needsUpdate=!0,d.renderBufferDirect(le,$,K,ue,R,Ve),ue.side=Ri,ue.needsUpdate=!0,d.renderBufferDirect(le,$,K,ue,R,Ve),ue.side=Jn):d.renderBufferDirect(le,$,K,ue,R,Ve),R.onAfterRender(d,$,le,K,ue,Ve)}function ts(R,$,le){$.isScene!==!0&&($=ie);const K=he.get(R),ue=g.state.lights,Ve=g.state.shadowsArray,Ye=ue.state.version,Je=qe.getParameters(R,ue.state,Ve,$,le),nt=qe.getProgramCacheKey(Je);let ot=K.programs;K.environment=R.isMeshStandardMaterial?$.environment:null,K.fog=$.fog,K.envMap=(R.isMeshStandardMaterial?be:_e).get(R.envMap||K.environment),ot===void 0&&(R.addEventListener("dispose",Mt),ot=new Map,K.programs=ot);let at=ot.get(nt);if(at!==void 0){if(K.currentProgram===at&&K.lightsStateVersion===Ye)return Cr(R,Je),at}else Je.uniforms=qe.getUniforms(R),R.onBuild(le,Je,d),R.onBeforeCompile(Je,d),at=qe.acquireProgram(Je,nt),ot.set(nt,at),K.uniforms=Je.uniforms;const ct=K.uniforms;(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ct.clippingPlanes=Q.uniform),Cr(R,Je),K.needsLights=Fo(R),K.lightsStateVersion=Ye,K.needsLights&&(ct.ambientLightColor.value=ue.state.ambient,ct.lightProbe.value=ue.state.probe,ct.directionalLights.value=ue.state.directional,ct.directionalLightShadows.value=ue.state.directionalShadow,ct.spotLights.value=ue.state.spot,ct.spotLightShadows.value=ue.state.spotShadow,ct.rectAreaLights.value=ue.state.rectArea,ct.ltc_1.value=ue.state.rectAreaLTC1,ct.ltc_2.value=ue.state.rectAreaLTC2,ct.pointLights.value=ue.state.point,ct.pointLightShadows.value=ue.state.pointShadow,ct.hemisphereLights.value=ue.state.hemi,ct.directionalShadowMap.value=ue.state.directionalShadowMap,ct.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,ct.spotShadowMap.value=ue.state.spotShadowMap,ct.spotLightMatrix.value=ue.state.spotLightMatrix,ct.spotLightMap.value=ue.state.spotLightMap,ct.pointShadowMap.value=ue.state.pointShadowMap,ct.pointShadowMatrix.value=ue.state.pointShadowMatrix);const _t=at.getUniforms(),Kt=ao.seqWithValue(_t.seq,ct);return K.currentProgram=at,K.uniformsList=Kt,at}function Cr(R,$){const le=he.get(R);le.outputEncoding=$.outputEncoding,le.instancing=$.instancing,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}function No(R,$,le,K,ue){$.isScene!==!0&&($=ie),Ce.resetTextureUnits();const Ve=$.fog,Ye=K.isMeshStandardMaterial?$.environment:null,Je=E===null?d.outputEncoding:E.isXRRenderTarget===!0?E.texture.encoding:Di,nt=(K.isMeshStandardMaterial?be:_e).get(K.envMap||Ye),ot=K.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,at=!!K.normalMap&&!!le.attributes.tangent,ct=!!le.morphAttributes.position,_t=!!le.morphAttributes.normal,Kt=!!le.morphAttributes.color,xn=K.toneMapped?d.toneMapping:ti,ai=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Rt=ai!==void 0?ai.length:0,ft=he.get(K),tr=g.state.lights;if(W===!0&&(fe===!0||R!==T)){const En=R===T&&K.id===A;Q.setState(K,R,En)}let Ut=!1;K.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==tr.state.version||ft.outputEncoding!==Je||ue.isInstancedMesh&&ft.instancing===!1||!ue.isInstancedMesh&&ft.instancing===!0||ue.isSkinnedMesh&&ft.skinning===!1||!ue.isSkinnedMesh&&ft.skinning===!0||ft.envMap!==nt||K.fog===!0&&ft.fog!==Ve||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==Q.numPlanes||ft.numIntersection!==Q.numIntersection)||ft.vertexAlphas!==ot||ft.vertexTangents!==at||ft.morphTargets!==ct||ft.morphNormals!==_t||ft.morphColors!==Kt||ft.toneMapping!==xn||ae.isWebGL2===!0&&ft.morphTargetsCount!==Rt)&&(Ut=!0):(Ut=!0,ft.__version=K.version);let li=ft.currentProgram;Ut===!0&&(li=ts(K,$,ue));let J=!1,Nt=!1,Pt=!1;const on=li.getUniforms(),Oi=ft.uniforms;if(oe.useProgram(li.program)&&(J=!0,Nt=!0,Pt=!0),K.id!==A&&(A=K.id,Nt=!0),J||T!==R){if(on.setValue(F,"projectionMatrix",R.projectionMatrix),ae.logarithmicDepthBuffer&&on.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),T!==R&&(T=R,Nt=!0,Pt=!0),K.isShaderMaterial||K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshStandardMaterial||K.envMap){const En=on.map.cameraPosition;En!==void 0&&En.setValue(F,X.setFromMatrixPosition(R.matrixWorld))}(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&on.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial||K.isShadowMaterial||ue.isSkinnedMesh)&&on.setValue(F,"viewMatrix",R.matrixWorldInverse)}if(ue.isSkinnedMesh){on.setOptional(F,ue,"bindMatrix"),on.setOptional(F,ue,"bindMatrixInverse");const En=ue.skeleton;En&&(ae.floatVertexTextures?(En.boneTexture===null&&En.computeBoneTexture(),on.setValue(F,"boneTexture",En.boneTexture,Ce),on.setValue(F,"boneTextureSize",En.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const zo=le.morphAttributes;if((zo.position!==void 0||zo.normal!==void 0||zo.color!==void 0&&ae.isWebGL2===!0)&&Ee.update(ue,le,li),(Nt||ft.receiveShadow!==ue.receiveShadow)&&(ft.receiveShadow=ue.receiveShadow,on.setValue(F,"receiveShadow",ue.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Oi.envMap.value=nt,Oi.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),Nt&&(on.setValue(F,"toneMappingExposure",d.toneMappingExposure),ft.needsLights&&Oo(Oi,Pt),Ve&&K.fog===!0&&Ze.refreshFogUniforms(Oi,Ve),Ze.refreshMaterialUniforms(Oi,K,P,U,Z),ao.upload(F,ft.uniformsList,Oi,Ce)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ao.upload(F,ft.uniformsList,Oi,Ce),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&on.setValue(F,"center",ue.center),on.setValue(F,"modelViewMatrix",ue.modelViewMatrix),on.setValue(F,"normalMatrix",ue.normalMatrix),on.setValue(F,"modelMatrix",ue.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const En=K.uniformsGroups;for(let Bo=0,Pd=En.length;Bo<Pd;Bo++)if(ae.isWebGL2){const Al=En[Bo];Pe.update(Al,li),Pe.bind(Al,li)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return li}function Oo(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function Fo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,$,le){he.get(R.texture).__webglTexture=$,he.get(R.depthTexture).__webglTexture=le;const K=he.get(R);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=le===void 0,K.__autoAllocateDepthBuffer||Te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,$){const le=he.get(R);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,le=0){E=R,y=$,M=le;let K=!0,ue=null,Ve=!1,Ye=!1;if(R){const nt=he.get(R);nt.__useDefaultFramebuffer!==void 0?(oe.bindFramebuffer(36160,null),K=!1):nt.__webglFramebuffer===void 0?Ce.setupRenderTarget(R):nt.__hasExternalTextures&&Ce.rebindTextures(R,he.get(R.texture).__webglTexture,he.get(R.depthTexture).__webglTexture);const ot=R.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Ye=!0);const at=he.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(ue=at[$],Ve=!0):ae.isWebGL2&&R.samples>0&&Ce.useMultisampledRTT(R)===!1?ue=he.get(R).__webglMultisampledFramebuffer:ue=at,x.copy(R.viewport),w.copy(R.scissor),b=R.scissorTest}else x.copy(q).multiplyScalar(P).floor(),w.copy(k).multiplyScalar(P).floor(),b=B;if(oe.bindFramebuffer(36160,ue)&&ae.drawBuffers&&K&&oe.drawBuffers(R,ue),oe.viewport(x),oe.scissor(w),oe.setScissorTest(b),Ve){const nt=he.get(R.texture);F.framebufferTexture2D(36160,36064,34069+$,nt.__webglTexture,le)}else if(Ye){const nt=he.get(R.texture),ot=$||0;F.framebufferTextureLayer(36160,36064,nt.__webglTexture,le||0,ot)}A=-1},this.readRenderTargetPixels=function(R,$,le,K,ue,Ve,Ye){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=he.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ye!==void 0&&(Je=Je[Ye]),Je){oe.bindFramebuffer(36160,Je);try{const nt=R.texture,ot=nt.format,at=nt.type;if(ot!==Wn&&ee.convert(ot)!==F.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ct=at===Sr&&(Te.has("EXT_color_buffer_half_float")||ae.isWebGL2&&Te.has("EXT_color_buffer_float"));if(at!==$i&&ee.convert(at)!==F.getParameter(35738)&&!(at===Yi&&(ae.isWebGL2||Te.has("OES_texture_float")||Te.has("WEBGL_color_buffer_float")))&&!ct){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-K&&le>=0&&le<=R.height-ue&&F.readPixels($,le,K,ue,ee.convert(ot),ee.convert(at),Ve)}finally{const nt=E!==null?he.get(E).__webglFramebuffer:null;oe.bindFramebuffer(36160,nt)}}},this.copyFramebufferToTexture=function(R,$,le=0){const K=Math.pow(2,-le),ue=Math.floor($.image.width*K),Ve=Math.floor($.image.height*K);Ce.setTexture2D($,0),F.copyTexSubImage2D(3553,le,0,0,R.x,R.y,ue,Ve),oe.unbindTexture()},this.copyTextureToTexture=function(R,$,le,K=0){const ue=$.image.width,Ve=$.image.height,Ye=ee.convert(le.format),Je=ee.convert(le.type);Ce.setTexture2D(le,0),F.pixelStorei(37440,le.flipY),F.pixelStorei(37441,le.premultiplyAlpha),F.pixelStorei(3317,le.unpackAlignment),$.isDataTexture?F.texSubImage2D(3553,K,R.x,R.y,ue,Ve,Ye,Je,$.image.data):$.isCompressedTexture?F.compressedTexSubImage2D(3553,K,R.x,R.y,$.mipmaps[0].width,$.mipmaps[0].height,Ye,$.mipmaps[0].data):F.texSubImage2D(3553,K,R.x,R.y,Ye,Je,$.image),K===0&&le.generateMipmaps&&F.generateMipmap(3553),oe.unbindTexture()},this.copyTextureToTexture3D=function(R,$,le,K,ue=0){if(d.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ve=R.max.x-R.min.x+1,Ye=R.max.y-R.min.y+1,Je=R.max.z-R.min.z+1,nt=ee.convert(K.format),ot=ee.convert(K.type);let at;if(K.isData3DTexture)Ce.setTexture3D(K,0),at=32879;else if(K.isDataArrayTexture)Ce.setTexture2DArray(K,0),at=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(37440,K.flipY),F.pixelStorei(37441,K.premultiplyAlpha),F.pixelStorei(3317,K.unpackAlignment);const ct=F.getParameter(3314),_t=F.getParameter(32878),Kt=F.getParameter(3316),xn=F.getParameter(3315),ai=F.getParameter(32877),Rt=le.isCompressedTexture?le.mipmaps[0]:le.image;F.pixelStorei(3314,Rt.width),F.pixelStorei(32878,Rt.height),F.pixelStorei(3316,R.min.x),F.pixelStorei(3315,R.min.y),F.pixelStorei(32877,R.min.z),le.isDataTexture||le.isData3DTexture?F.texSubImage3D(at,ue,$.x,$.y,$.z,Ve,Ye,Je,nt,ot,Rt.data):le.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(at,ue,$.x,$.y,$.z,Ve,Ye,Je,nt,Rt.data)):F.texSubImage3D(at,ue,$.x,$.y,$.z,Ve,Ye,Je,nt,ot,Rt),F.pixelStorei(3314,ct),F.pixelStorei(32878,_t),F.pixelStorei(3316,Kt),F.pixelStorei(3315,xn),F.pixelStorei(32877,ai),ue===0&&K.generateMipmaps&&F.generateMipmap(at),oe.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?Ce.setTextureCube(R,0):R.isData3DTexture?Ce.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ce.setTexture2DArray(R,0):Ce.setTexture2D(R,0),oe.unbindTexture()},this.resetState=function(){y=0,M=0,E=null,oe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}}class i2 extends sd{}i2.prototype.isWebGL1Renderer=!0;class s2 extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}}class rd extends Js{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const su=new G,ru=new G,ou=new Dt,Aa=new ml,to=new Po;class Ei extends Bt{constructor(e=new gn,t=new rd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)su.fromBufferAttribute(t,s-1),ru.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=su.distanceTo(ru);e.setAttribute("lineDistance",new Ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(s),to.radius+=r,e.ray.intersectsSphere(to)===!1)return;ou.copy(s).invert(),Aa.copy(e.ray).applyMatrix4(ou);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new G,f=new G,h=new G,u=new G,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){const d=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let y=d,M=v-1;y<M;y+=p){const E=g.getX(y),A=g.getX(y+1);if(c.fromBufferAttribute(m,E),f.fromBufferAttribute(m,A),Aa.distanceSqToSegment(c,f,u,h)>l)continue;u.applyMatrix4(this.matrixWorld);const x=e.ray.origin.distanceTo(u);x<e.near||x>e.far||t.push({distance:x,point:h.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{const d=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let y=d,M=v-1;y<M;y+=p){if(c.fromBufferAttribute(m,y),f.fromBufferAttribute(m,y+1),Aa.distanceSqToSegment(c,f,u,h)>l)continue;u.applyMatrix4(this.matrixWorld);const A=e.ray.origin.distanceTo(u);A<e.near||A>e.far||t.push({distance:A,point:h.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}class nn extends gn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],u=[],p=[];let g=0;const _=[],m=i/2;let d=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(p,2));function v(){const M=new G,E=new G;let A=0;const T=(t-e)/i;for(let x=0;x<=r;x++){const w=[],b=x/r,D=b*(t-e)+e;for(let U=0;U<=s;U++){const P=U/s,O=P*l+a,V=Math.sin(O),q=Math.cos(O);E.x=D*V,E.y=-b*i+m,E.z=D*q,h.push(E.x,E.y,E.z),M.set(V,T,q).normalize(),u.push(M.x,M.y,M.z),p.push(P,1-b),w.push(g++)}_.push(w)}for(let x=0;x<s;x++)for(let w=0;w<r;w++){const b=_[w][x],D=_[w+1][x],U=_[w+1][x+1],P=_[w][x+1];f.push(b,D,P),f.push(D,U,P),A+=6}c.addGroup(d,A,0),d+=A}function y(M){const E=g,A=new pt,T=new G;let x=0;const w=M===!0?e:t,b=M===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*b,0),u.push(0,b,0),p.push(.5,.5),g++;const D=g;for(let U=0;U<=s;U++){const O=U/s*l+a,V=Math.cos(O),q=Math.sin(O);T.x=w*q,T.y=m*b,T.z=w*V,h.push(T.x,T.y,T.z),u.push(0,b,0),A.x=V*.5+.5,A.y=q*.5*b+.5,p.push(A.x,A.y),g++}for(let U=0;U<s;U++){const P=E+U,O=D+U;M===!0?f.push(O,O+1,P):f.push(O+1,O,P),x+=3}c.addGroup(d,x,M===!0?1:2),d+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bl extends gn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),c(i),f(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new G,M=new G,E=new G;for(let A=0;A<t.length;A+=3)p(t[A+0],y),p(t[A+1],M),p(t[A+2],E),l(y,M,E,v)}function l(v,y,M,E){const A=E+1,T=[];for(let x=0;x<=A;x++){T[x]=[];const w=v.clone().lerp(M,x/A),b=y.clone().lerp(M,x/A),D=A-x;for(let U=0;U<=D;U++)U===0&&x===A?T[x][U]=w:T[x][U]=w.clone().lerp(b,U/D)}for(let x=0;x<A;x++)for(let w=0;w<2*(A-x)-1;w++){const b=Math.floor(w/2);w%2===0?(u(T[x][b+1]),u(T[x+1][b]),u(T[x][b])):(u(T[x][b+1]),u(T[x+1][b+1]),u(T[x+1][b]))}}function c(v){const y=new G;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function f(){const v=new G;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const M=m(v)/2/Math.PI+.5,E=d(v)/Math.PI+.5;o.push(M,1-E)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],M=o[v+2],E=o[v+4],A=Math.max(y,M,E),T=Math.min(y,M,E);A>.9&&T<.1&&(y<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,y){const M=v*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){const v=new G,y=new G,M=new G,E=new G,A=new pt,T=new pt,x=new pt;for(let w=0,b=0;w<r.length;w+=9,b+=6){v.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),A.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),x.set(o[b+4],o[b+5]),E.copy(v).add(y).add(M).divideScalar(3);const D=m(E);_(A,b+0,v,D),_(T,b+2,y,D),_(x,b+4,M,D)}}function _(v,y,M,E){E<0&&v.x===1&&(o[y]=v.x-1),M.x===0&&M.z===0&&(o[y]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.vertices,e.indices,e.radius,e.details)}}class As extends bl{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new As(e.radius,e.detail)}}class Ml extends gn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new G,u=new G,p=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){const v=[],y=d/i;let M=0;d===0&&o===0?M=.5/t:d===i&&l===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){const A=E/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),m.push(A+M,1-y),v.push(c++)}f.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){const y=f[d][v+1],M=f[d][v],E=f[d+1][v],A=f[d+1][v+1];(d!==0||o>0)&&p.push(y,M,A),(d!==i-1||l<Math.PI)&&p.push(M,E,A)}this.setIndex(p),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(_,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ml(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xi extends gn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],f=new G,h=new G,u=new G;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,v=(s+1)*p+g;o.push(_,m,v),o.push(m,d,v)}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class r2 extends Js{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const au={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class o2{constructor(e,t,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){const h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null}}}const od=new o2;class ad{constructor(e){this.manager=e!==void 0?e:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}class a2 extends ad{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=au.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Er("img");function l(){f(),au.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){f(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class lu extends ad{constructor(e){super(e)}load(e,t,i,s){const r=new Sn,o=new a2(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class ld{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=cu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=cu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function cu(){return(typeof performance=="undefined"?Date:performance).now()}class cd{constructor(e,t,i=0,s=1/0){this.ray=new ml(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new gl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Za(e,this,i,t),i.sort(uu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Za(e[s],this,i,t);return i.sort(uu),i}}function uu(n,e){return n.distance-e.distance}function Za(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){const s=n.children;for(let r=0,o=s.length;r<o;r++)Za(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);const Ss=[];function ud(n,e){return{subscribe:it(n,e).subscribe}}function it(n,e=Gt){let t;const i=new Set;function s(a){if(mt(n,a)&&(n=a,t)){const l=!Ss.length;for(const c of i)c[1](),Ss.push(c,n);if(l){for(let c=0;c<Ss.length;c+=2)Ss[c][0](Ss[c+1]);Ss.length=0}}}function r(a){s(a(n))}function o(a,l=Gt){const c=[a,l];return i.add(c),i.size===1&&(t=e(s)||Gt),a(n),()=>{i.delete(c),i.size===0&&t&&(t(),t=null)}}return{set:s,update:r,subscribe:o}}function l2(n,e,t){const i=!Array.isArray(n),s=i?[n]:n,r=e.length<2;return ud(t,o=>{let a=!1;const l=[];let c=0,f=Gt;const h=()=>{if(c)return;f();const p=e(i?l[0]:l,o);r?o(p):f=Hs(p)?p:Gt},u=s.map((p,g)=>nl(p,_=>{l[g]=_,c&=~(1<<g),a&&h()},()=>{c|=1<<g}));return a=!0,h(),function(){Lt(u),f(),a=!1}})}const c2=it("sn_apartments"),yl=it(window.GetParentResourceName?"nui://sn_apartments/web/assets":"assets"),fd=it(!window.invokeNative),bo=it({decorate:"Decorate House",shopping:"SHOPPING",editor:"EDITOR",categories:"CATEGORIES",items:"ITEMS",color:"COLOR",axis:"AXIS",snap:"SNAP",info:"INFO",position:"POSITION",rotation:"ROTATION",copy:"copy",paste:"paste",duplicate:"Duplicate",free:"free",changeModel:"Change Model",transform:"Transform",rotate:"Rotate",screenshot:"Screenshot",filter:"FILTER",priceUp:"Highest Price",PriceDown:"Lowest Price",nameAZ:"Name A-Z",nameZA:"Name A-A",distance:"Distance",freecam:"(hold) Freecam",ground:"Ground",removeItem:"Remove Item",saveChanges:"Save Changes",moveUp:"Move UP",moveDown:"Move Down",cart:"CART:",contract_title:"PROPERTY PURCHASE AGREEMENT",contract_sub:"This agreement is entered into on",buyer_name:"Buyer Name:",location:"Location:",amount_of_payments:"Amount of Payments:",price:"Purchase Price:",payments_interest:"Payments (Interest Rate: %s%):",payments:"Payments:",payments_amount:"Payments Amount:",downpayment:"Downpayment (%s%):",payment_method:"Payment Method:",pay_full:"PAY IN FULL",pay_mortgage:"MORTGAGE",mortgage_plan:"Mortgage Plan:",acknowledgments:"Acknowledgments:",acknowledgments2:'The Buyer acknowledges that the property is sold "as-is" and accepts full responsibility for its condition.',rent_acknowledgment:"Failure to pay within %s days will result in the property being reclaimed by the bank.",sign:"By signing below, the Buyer agrees to the terms of this purchase.",welcome:"Welcome to your new home!",signiture:"Signiture",decline_contract:"Decline Contract",sign_contract:"Sign Contract"}),Ka=it({admin_panel:"ADMIN PANEL",wall_color:"WALL COLOR",decorate:"Decorate",add_access:"Add Access",reset:"Reset",cancel:"Cancel",confirm:"Confirm",edit:"Edit",remove:"Remove",player_id:"Player ID",edit_perms:"Edit perms for:",furnish_perm:"Furnish",doors_perm:"Doors",storage_perm:"Storage",garage_perm:"Garage",admin_perm:"Admin",styles:"Styles"}),Qa=it({lmb:"LMB",rmb:"RMB",scroll:"SCROLL",scrollShift:"SCROLL + Shift",backspace:"BACKSPACE",a:"A",d:"D",ws:"W/S",enter:"ENTER",r:"R",w:"W",g:"G",q:"Q",e:"E"}),Mo=it("USD"),u2=it({canMortgage:!0,interestRate:3,downPayment:20,gracePeriod:3,paymentIntervals:{Daily:[0,20],Weekly:[0,10],Monthly:[0,10]}}),f2=it(5),fu=it(!1),lo=it({}),co=it({}),Ja=it(["all","house","lights","sofas","beds","wardrobes","storage","electronics","kitchen","chairs","tables","foods","bathroom","shelves","decor","wallart","doors","walls","floors","plants","carpets","jewelry","office","misc"]),$a=it([{id:4,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps",options:[{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"},{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"}]},{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"},{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"},{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"},{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"},{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"},{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"},{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"},{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"},{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"},{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"},{id:1,model:"apa_mp_h_lit_lamptable_21",price:999,section:"lamps"}]),Ta=it([]),h2={transformSnap:it(.001),rotationSnap:it(1)},Bn={cameraPosition:it({x:0,y:0,z:1}),cameraLookAt:it({x:0,y:0,z:10}),entity:it(0),selectedType:it("catalog"),selectedID:it(0),selectedParent:it(-1)},d2=it({normal:["#FFFFFF","#909090","#393939","#000000","#E0DBB3","#F4F07C","#F4BA7C","#E89236","#E75765","#E84646","#902828","#FF9ADF","#F437B8","#AA2C82","#CE7BF7","#A844DA","#7A2FEB","#8FA5FE","#5171FD","#2139A5","#5AD2F8","#5EFDE7","#3AFD89","#2BB362"],wood:["#A98B6A","#7D6245","#998B66","#E0DBB3","#FFFFFF","#909090","#393939","#000000","#F4F07C","#F4BA7C","#E89236","#E75765","#E84646","#902828","#FF9ADF","#F437B8","#AA2C82","#CE7BF7","#A844DA","#7A2FEB","#8FA5FE","#5171FD","#2139A5","#5AD2F8","#5EFDE7","#3AFD89","#2BB362"]}),hd=es(fd),p2=es(c2),m2=[];async function gt(n,e={}){if(hd==!0){const s=await g2(n,e);return Promise.resolve(s)}const t={method:"post",headers:{"Content-Type":"application/json; charset=UTF-8"},body:JSON.stringify(e)};return await(await fetch(`https://${p2}/${n}`,t)).json()}function cn(n,e){const t=i=>{const{action:s,data:r}=i.data;s===n&&e(r)};So(()=>window.addEventListener("message",t)),Tt(()=>window.removeEventListener("message",t))}async function g2(n,e){if(!hd)return;const t=m2[n];return t===void 0?(console.log(`[DEBUG] ${n} event does not have a debugger.`),{}):await t(e)}const _2=`${es(yl)}/ui/missing_image.png`;function hu(n,e){return new Promise((t,i)=>{const s=`${es(yl)}/${n}/${e}.png`,r=new Image;r.onload=()=>t(s),r.onerror=()=>t(_2),r.src=s})}const v2={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );
			gl_FragColor.a *= opacity;


		}`};class Io{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const b2=new $h(-1,1,1,-1,0,1),Sl=new gn;Sl.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3));Sl.setAttribute("uv",new Ct([0,2,0,0,2,0],2));class M2{constructor(e){this._mesh=new Ne(Sl,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,b2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class y2 extends Io{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Mi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zh.clone(e.uniforms),this.material=new Mi({defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new M2(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class du extends Io{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class S2 extends Io{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class w2{constructor(e,t){if(this.renderer=e,t===void 0){const i=e.getSize(new pt);this._pixelRatio=e.getPixelRatio(),this._width=i.width,this._height=i.height,t=new Ii(this._width*this._pixelRatio,this._height*this._pixelRatio),t.texture.name="EffectComposer.rt1"}else this._pixelRatio=1,this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new y2(v2),this.clock=new ld}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}du!==void 0&&(o instanceof du?i=!0:o instanceof S2&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class dd extends Io{constructor(e,t,i,s,r){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r!==void 0?r:0,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new yt}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==void 0&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor&&(e.getClearColor(this._oldClearColor),r=e.getClearAlpha(),e.setClearColor(this.clearColor,this.clearAlpha)),this.clearDepth&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor&&e.setClearColor(this._oldClearColor,r),this.overrideMaterial!==void 0&&(this.scene.overrideMaterial=o),e.autoClear=s}}const x2=(n,e,t)=>{n.renderer=new sd({powerPreference:"high-performance",canvas:e,antialias:!0,alpha:!0,...t}),n.composer=new w2(n.renderer),n.composer.addPass(new dd(n.scene,es(n.camera)))},pu=(n,e,t)=>{!n.renderer||(e?n.renderer.outputEncoding=Di:n.renderer.outputEncoding=xt,t?n.renderer.toneMapping=ti:n.renderer.toneMapping=Uh)},mu=(n,e,t)=>{var i,s,r,o,a,l,c,f;!n.renderer||!n.composer||((s=(i=n.renderer).setSize)==null||s.call(i,e.width,e.height),(o=(r=n.renderer).setPixelRatio)==null||o.call(r,t),(l=(a=n.composer).setSize)==null||l.call(a,e.width,e.height),(f=(c=n.composer).setPixelRatio)==null||f.call(c,t))},gu=(n,e,t)=>{!n.renderer||(n.renderer.shadowMap.enabled=e,n.renderer.shadowMap.type=t)},$n=n=>n.userData,E2=(n,e)=>{n.pointer.update(t=>n.renderer?t.set(e.offsetX/n.renderer.domElement.clientWidth*2-1,-(e.offsetY/n.renderer.domElement.clientHeight)*2+1):t)},pd=(n,e,t,i)=>(n.raycaster.setFromCamera(e,t),n.raycaster.intersectObjects(i,!1)),A2=(n,e)=>n.object.uuid!==e.object.uuid||n.instanceId!==e.instanceId,T2=(n,e,t)=>{let i;const s=n.camera.subscribe(c=>i=c);Tt(s);let r;const o=n.pointer.subscribe(c=>r=c);Tt(o);let a;const l=c=>{var u,p;c.preventDefault();const f=c.type;n.pointerOverCanvas.set(!0),t.pointerInvalidated=!0,E2(n,c);const h=C2(e,r,i);if(f==="pointerdown"&&(a=h?{object:h.object,instanceId:h.instanceId}:null),f==="click"){if(!P2(h,a)){a=null;return}a=null}!h||(p=(u=$n(h.object)).eventDispatcher)==null||p.call(u,f,{...h,event:c})};return{onClick:l,onContextMenu:l,onPointerUp:l,onPointerDown:l,onPointerMove:l}};function C2(n,e,t){if(n.interactiveObjects.size===0||n.raycastableObjects.size===0)return null;const i=pd(n,e,t,Array.from(n.raycastableObjects));return i.length===0||!n.interactiveObjects.has(i[0].object)?null:i[0]}function P2(n,e){return!n||!e?!1:n.object.uuid===e.object.uuid&&n.instanceId===e.instanceId}const L2=(n,e)=>{let t;const i=n.pointerOverCanvas.subscribe(c=>t=c);Tt(i);let s;const r=n.camera.subscribe(c=>s=c);Tt(r);let o;const a=n.pointer.subscribe(c=>o=c);return Tt(a),{raycast:()=>{var h,u,p,g,_,m,d,v;if(e.interactiveObjects.size===0||e.raycastableObjects.size===0)return;const c=t?pd(e,o,s,Array.from(e.raycastableObjects)):[],f=c.length&&e.interactiveObjects.has(c[0].object)?c[0]:null;f?e.lastIntersection?e.lastIntersection&&A2(e.lastIntersection,f)&&((m=(_=$n(e.lastIntersection.object)).eventDispatcher)==null||m.call(_,"pointerleave",e.lastIntersection),(v=(d=$n(f.object)).eventDispatcher)==null||v.call(d,"pointerenter",f)):(g=(p=$n(f.object)).eventDispatcher)==null||g.call(p,"pointerenter",f):e.lastIntersection&&((u=(h=$n(e.lastIntersection.object)).eventDispatcher)==null||u.call(h,"pointerleave",e.lastIntersection)),e.lastIntersection=f}}},ko=typeof window!="undefined",R2=n=>{if(!ko)return;let e;const t=()=>{n(),e=requestAnimationFrame(t)};t(),Tt(()=>{!e||cancelAnimationFrame(e)})},D2=(n,e)=>{if(e.frameHandlers.size===0)return;if(e.debugFrameloop){let s=0;e.frameHandlers.forEach(r=>{r.debugFrameloopMessage?e.invalidations[r.debugFrameloopMessage]=r.debugFrameloopMessage in e.invalidations?e.invalidations[r.debugFrameloopMessage]+1:1:++s}),s>0&&(e.invalidations.onFrame=e.frameHandlers.size)}const t=Array.from(e.frameHandlers).reduce((s,r)=>r.order?!0:s,!1),i=n.clock.getDelta();t?Array.from(e.frameHandlers).sort((s,r)=>{var o,a;return((o=s.order)!=null?o:0)>((a=r.order)!=null?a:0)?1:-1}).forEach(s=>s.fn(n,i)):e.frameHandlers.forEach(s=>s.fn(n,i))},I2=n=>{!n.debugFrameloop||(n.frame+=1,console.log(`frame: ${n.frame}${Object.keys(n.invalidations).length>0?", requested by \u21B4":""}`),Object.keys(n.invalidations).length>0&&console.table(n.invalidations),n.invalidations={})},k2=(n,e,t,i)=>{let s=es(n.camera);const r=n.camera.subscribe(a=>s=a);Tt(r);const{raycast:o}=L2(n,e);R2(()=>{i.dispose();const a=t.frameloop==="always"||t.frameloop==="demand"&&(t.frameInvalidated||t.frameHandlers.size>0)||t.frameloop==="never"&&t.advance;(a||t.pointerInvalidated)&&(o(),t.pointerInvalidated=!1),a&&(!s||!n.composer||!n.renderer||(D2(n,t),n.composer.passes.length>1?n.composer.render():n.renderer.render(n.scene,s),I2(t),t.frameInvalidated=!1,t.advance=!1))})},U2=()=>{const n=new Pn(75,0,.1,1e3);return $n(n).threlteDefaultCamera=!0,n.position.z=5,n.lookAt(0,0,0),n},N2=n=>{const e=n.size.subscribe(t=>{$n(es(n.camera)).threlteDefaultCamera&&n.camera.update(i=>{const s=i;return s.aspect=t.width/t.height,s.updateProjectionMatrix(),n.invalidate("Default camera: aspect ratio changed"),s})});Tt(e)},O2=(n,e,t,i,s,r,o)=>{const a={audioListeners:new Map,addAudioListener:(d,v)=>{if(v=v!=null?v:"default",a.audioListeners.has(v)){console.warn(`An AudioListener with the id "${v}" has already been added, aborting.`);return}a.audioListeners.set(v,d)},removeAudioListener:d=>{if(d=d!=null?d:"default",!a.audioListeners.has(d)){console.warn(`No AudioListener with the id "${d}" found, aborting.`);return}a.audioListeners.delete(d)},getAudioListener:d=>{if(d=d!=null?d:"default",!a.audioListeners.has(d)){console.warn(`No AudioListener with the id "${d}" found, aborting.`);return}return a.audioListeners.get(d)}},l={debugFrameloop:r,frameloop:o,frame:0,frameInvalidated:!0,pointerInvalidated:!0,invalidations:{},frameHandlers:new Set,advance:!1},c={size:l2([i,s],([d,v])=>d||v),pointer:it(new pt),pointerOverCanvas:it(!1),clock:new ld,camera:it(U2()),scene:new s2,renderer:void 0,composer:void 0,invalidate:d=>{l.frameInvalidated=!0,l.debugFrameloop&&d&&(l.invalidations[d]=l.invalidations[d]?l.invalidations[d]+1:1)},advance:()=>{l.advance=!0}},f={flat:it(e),linear:it(n),dpr:it(t),setCamera:d=>{c.camera.set(d),c.composer&&(c.composer.passes.forEach(v=>{v instanceof dd&&(v.camera=d)}),c.invalidate("Canvas: setting camera"))},raycastableObjects:new Set,interactiveObjects:new Set,raycaster:new cd,lastIntersection:null,addRaycastableObject:d=>{f.raycastableObjects.add(d)},removeRaycastableObject:d=>{f.raycastableObjects.delete(d)},addInteractiveObject:d=>{f.interactiveObjects.add(d)},removeInteractiveObject:d=>{f.interactiveObjects.delete(d)},addPass:d=>{!c.composer||(c.composer.addPass(d),c.invalidate("Canvas: adding pass"))},removePass:d=>{!c.composer||(c.composer.removePass(d),c.invalidate("Canvas: removing pass"))}},h={dispose:async(d=!1)=>{await Ji(),!(!h.shouldDispose&&!d)&&(h.disposableObjects.forEach((v,y)=>{var M;(v===0||d)&&((M=y==null?void 0:y.dispose)==null||M.call(y),h.disposableObjects.delete(y))}),h.shouldDispose=!1)},collectDisposableObjects:(d,v)=>{const y=v!=null?v:[];return d&&((d==null?void 0:d.dispose)&&typeof d.dispose=="function"&&d.type!=="Scene"&&y.push(d),Object.entries(d).forEach(([M,E])=>{if(M==="parent"||M==="children"||typeof E!="object")return;const A=E;A!=null&&A.dispose&&h.collectDisposableObjects(A,y)})),y},addDisposableObjects:d=>{d.forEach(v=>{const y=h.disposableObjects.get(v);y?h.disposableObjects.set(v,y+1):h.disposableObjects.set(v,1)})},removeDisposableObjects:d=>{d.length!==0&&(d.forEach(v=>{const y=h.disposableObjects.get(v);y&&y>0&&h.disposableObjects.set(v,y-1)}),h.shouldDispose=!0)},disposableObjects:new Map,shouldDispose:!1};return Hn("threlte",c),Hn("threlte-root",f),Hn("threlte-render-context",l),Hn("threlte-audio-context",a),Hn("threlte-disposal-context",h),{ctx:c,rootCtx:f,renderCtx:l,audioCtx:a,disposalCtx:h,getCtx:()=>c,getRootCtx:()=>f,getRenderCtx:()=>l,getAudioCtx:()=>a,getDisposalCtx:()=>h}};function Uo(n,e){const t=it(n);let i=n;const s=t.subscribe(a=>i=a);return Tt(s),{...t,set:a=>{if((a==null?void 0:a.uuid)===(i==null?void 0:i.uuid))return;const l=i;t.set(a),e==null||e(a,l)},update:a=>{const l=a(i);if((l==null?void 0:l.uuid)===(i==null?void 0:i.uuid))return;const c=i;t.set(l),e==null||e(l,c)}}}const oi=()=>ii("threlte");function F2(n){let e;const t=n[8].default,i=jt(t,n,n[7],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,[r]){i&&i.p&&(!e||r&128)&&qt(i,t,s,s[7],e?Xt(t,s[7],r,null):Yt(s[7]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}const z2=()=>({onChildMount:ii("threlte-hierarchical-object-on-mount"),onChildDestroy:ii("threlte-hierarchical-object-on-destroy")}),md=()=>ii("threlte-hierarchical-parent-context");function B2(n,e,t){var d;let i,{$$slots:s={},$$scope:r}=e,{object:o=void 0}=e,{children:a=[]}=e,{onChildMount:l=void 0}=e;const c=v=>{a.push(v),t(1,a),l==null||l(v)};let{onChildDestroy:f=void 0}=e;const h=v=>{const y=a.findIndex(M=>M.uuid===v.uuid);y!==-1&&a.splice(y,1),t(1,a),f==null||f(v)},{invalidate:u}=oi(),p=md();Xe(n,p,v=>t(6,i=v));let{parent:g=i}=e;const _=z2();o&&((d=_.onChildMount)==null||d.call(_,o),u("HierarchicalObject: object added"));const m=Uo(o,(v,y)=>{var M,E;y&&((M=_.onChildDestroy)==null||M.call(_,y),u("HierarchicalObject: object added")),v&&((E=_.onChildMount)==null||E.call(_,v),u("HierarchicalObject: object removed"))});return Tt(()=>{var v;o&&((v=_.onChildDestroy)==null||v.call(_,o),u("HierarchicalObject: object removed"))}),Hn("threlte-hierarchical-object-on-mount",c),Hn("threlte-hierarchical-object-on-destroy",h),Hn("threlte-hierarchical-parent-context",m),n.$$set=v=>{"object"in v&&t(3,o=v.object),"children"in v&&t(1,a=v.children),"onChildMount"in v&&t(4,l=v.onChildMount),"onChildDestroy"in v&&t(5,f=v.onChildDestroy),"parent"in v&&t(2,g=v.parent),"$$scope"in v&&t(7,r=v.$$scope)},n.$$.update=()=>{n.$$.dirty&64&&t(2,g=i),n.$$.dirty&8&&m.set(o)},[p,a,g,o,l,f,i,r,s]}class G2 extends bt{constructor(e){super(),vt(this,e,B2,F2,mt,{object:3,children:1,onChildMount:4,onChildDestroy:5,parent:2})}}function H2(n){let e;const t=n[1].default,i=jt(t,n,n[4],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r&16)&&qt(i,t,s,s[4],e?Xt(t,s[4],r,null):Yt(s[4]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function V2(n){let e,t;return e=new G2({props:{object:n[0],onChildMount:n[2],onChildDestroy:n[3],$$slots:{default:[H2]},$$scope:{ctx:n}}}),{c(){$e(e.$$.fragment)},m(i,s){Ke(e,i,s),t=!0},p(i,[s]){const r={};s&1&&(r.object=i[0]),s&1&&(r.onChildMount=i[2]),s&1&&(r.onChildDestroy=i[3]),s&16&&(r.$$scope={dirty:s,ctx:i}),e.$set(r)},i(i){t||(de(e.$$.fragment,i),t=!0)},o(i){ye(e.$$.fragment,i),t=!1},d(i){Qe(e,i)}}}function W2(n,e,t){let{$$slots:i={},$$scope:s}=e,{object:r}=e;const o=l=>r.add(l),a=l=>r.remove(l);return n.$$set=l=>{"object"in l&&t(0,r=l.object),"$$scope"in l&&t(4,s=l.$$scope)},[r,i,o,a,s]}class wl extends bt{constructor(e){super(),vt(this,e,W2,V2,mt,{object:0})}}const j2=()=>{const n=it({width:0,height:0});let e={width:0,height:0};const t=n.subscribe(o=>e=o);Tt(t);let i;const s=()=>{const o=e;if(!i||!i.parentElement)return;const{clientWidth:a,clientHeight:l}=i.parentElement;(a!==o.width||l!==o.height)&&n.set({width:a,height:l})},r=o=>{i=o,s(),window.addEventListener("resize",s)};return ko?(Tt(()=>{window.removeEventListener("resize",s)}),{parentSizeAction:r,parentSize:n}):{parentSize:n,parentSizeAction:r}};function _u(n){let e,t;return e=new wl({props:{object:n[0].scene,$$slots:{default:[X2]},$$scope:{ctx:n}}}),{c(){$e(e.$$.fragment)},m(i,s){Ke(e,i,s),t=!0},p(i,s){const r={};s[1]&4&&(r.$$scope={dirty:s,ctx:i}),e.$set(r)},i(i){t||(de(e.$$.fragment,i),t=!0)},o(i){ye(e.$$.fragment,i),t=!1},d(i){Qe(e,i)}}}function X2(n){let e;const t=n[29].default,i=jt(t,n,n[33],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r[1]&4)&&qt(i,t,s,s[33],e?Xt(t,s[33],r,null):Yt(s[33]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function q2(n){let e,t,i,s,r=n[2]&&_u(n);return{c(){e=N("canvas"),r&&r.c(),I(e,"class","svelte-o3oskp")},m(o,a){ve(o,e,a),r&&r.m(e,null),n[30](e),t=!0,i||(s=[Dd(n[3].call(null,e)),Se(e,"click",n[9]),Se(e,"contextmenu",n[10]),Se(e,"pointerup",n[13]),Se(e,"pointerdown",n[11]),Se(e,"pointermove",n[12]),Se(e,"pointerenter",n[31]),Se(e,"pointerleave",n[32])],i=!0)},p(o,a){o[2]?r?(r.p(o,a),a[0]&4&&de(r,1)):(r=_u(o),r.c(),de(r,1),r.m(e,null)):r&&(dn(),ye(r,1,1,()=>{r=null}),pn())},i(o){t||(de(r),t=!0)},o(o){ye(r),t=!1},d(o){o&&ge(e),r&&r.d(),n[30](null),i=!1,Lt(s)}}}const vu=new Set;function Y2(n,e,t){let i,s,r,o,{$$slots:a={},$$scope:l}=e,{dpr:c=ko?window.devicePixelRatio:1}=e,{flat:f=!1}=e,{linear:h=!1}=e,{frameloop:u="demand"}=e,{debugFrameloop:p=!1}=e,{shadows:g=!0}=e,{shadowMapType:_=Rh}=e,{size:m=void 0}=e,{rendererParameters:d=void 0}=e,v,y=!1;const M=it(m),{parentSize:E,parentSizeAction:A}=j2(),T=O2(h,f,c,M,E,p,u),{getCtx:x,renderCtx:w,disposalCtx:b}=T,{ctx:D,rootCtx:U,audioCtx:P}=T;N2(D),vu.add(D.invalidate),Tt(()=>{vu.delete(D.invalidate)});const{size:O,scene:V}=D;Xe(n,O,F=>t(26,s=F));const{flat:q,linear:k,dpr:B}=U;Xe(n,q,F=>t(27,r=F)),Xe(n,k,F=>t(28,o=F)),Xe(n,B,F=>t(25,i=F)),Hn("threlte-parent",it(V)),So(()=>{!v||(x2(D,v,d),pu(D,o,r),mu(D,s,i),gu(D,g,_),t(2,y=!0))}),k2(D,U,w,b);const{onClick:Y,onContextMenu:W,onPointerDown:fe,onPointerMove:Z,onPointerUp:z}=T2(D,U,w);Tt(()=>{b.dispose(!0)});function X(F){Xn[F?"unshift":"push"](()=>{v=F,t(1,v)})}const ie=()=>x().pointerOverCanvas.set(!0),te=()=>x().pointerOverCanvas.set(!1);return n.$$set=F=>{"dpr"in F&&t(14,c=F.dpr),"flat"in F&&t(15,f=F.flat),"linear"in F&&t(16,h=F.linear),"frameloop"in F&&t(17,u=F.frameloop),"debugFrameloop"in F&&t(18,p=F.debugFrameloop),"shadows"in F&&t(19,g=F.shadows),"shadowMapType"in F&&t(20,_=F.shadowMapType),"size"in F&&t(21,m=F.size),"rendererParameters"in F&&t(22,d=F.rendererParameters),"$$scope"in F&&t(33,l=F.$$scope)},n.$$.update=()=>{n.$$.dirty[0]&2097152&&M.set(m),n.$$.dirty[0]&65536&&Jt(k,o=h,o),n.$$.dirty[0]&32768&&Jt(q,r=f,r),n.$$.dirty[0]&16384&&Jt(B,i=c,i),n.$$.dirty[0]&402653184&&pu(x(),o,r),n.$$.dirty[0]&100663296&&mu(x(),s,i),n.$$.dirty[0]&1572864&&gu(x(),g,_)},[D,v,y,A,x,O,q,k,B,Y,W,fe,Z,z,c,f,h,u,p,g,_,m,d,U,P,i,s,r,o,a,X,ie,te,l]}class Z2 extends bt{constructor(e){super(),vt(this,e,Y2,q2,mt,{dpr:14,flat:15,linear:16,frameloop:17,debugFrameloop:18,shadows:19,shadowMapType:20,size:21,rendererParameters:22,ctx:0,rootCtx:23,audioCtx:24},null,[-1,-1])}get ctx(){return this.$$.ctx[0]}get rootCtx(){return this.$$.ctx[23]}get audioCtx(){return this.$$.ctx[24]}}const gd=()=>ii("threlte-root"),K2=()=>ii("threlte-disposal-context");function Q2(n){let e;const t=n[9].default,i=jt(t,n,n[8],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,[r]){i&&i.p&&(!e||r&256)&&qt(i,t,s,s[8],e?Xt(t,s[8],r,null):Yt(s[8]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}const bu="threlte-disposable-object-context";function J2(n,e,t){var m;let i,s,{$$slots:r={},$$scope:o}=e;const{collectDisposableObjects:a,addDisposableObjects:l,removeDisposableObjects:c}=K2();let{object:f=void 0}=e,h=f,{dispose:u=void 0}=e;const p=ii(bu);Xe(n,p,d=>t(7,s=d));const g=it((m=u!=null?u:s)!=null?m:!0);Xe(n,g,d=>t(6,i=d)),Hn(bu,g);let _=i?a(f):[];return l(_),Tt(()=>{c(_)}),n.$$set=d=>{"object"in d&&t(2,f=d.object),"dispose"in d&&t(3,u=d.dispose),"$$scope"in d&&t(8,o=d.$$scope)},n.$$.update=()=>{var d;n.$$.dirty&136&&g.set((d=u!=null?u:s)!=null?d:!0),n.$$.dirty&116&&f!==h&&(c(_),t(5,_=i?a(f):[]),l(_),t(4,h=f))},[p,g,f,u,h,_,i,s,o,r]}class xl extends bt{constructor(e){super(),vt(this,e,J2,Q2,mt,{object:2,dispose:3})}}function $2(n,e,t){let i,s,{object:r}=e;const o=Uo(r);Xe(n,o,c=>t(4,s=c));const a=ii("threlte-layers");Xe(n,a,c=>t(3,i=c));const{invalidate:l}=oi();return n.$$set=c=>{"object"in c&&t(2,r=c.object)},n.$$.update=()=>{if(n.$$.dirty&4&&o.set(r),n.$$.dirty&24){if(i==="all")s.layers.enableAll();else if(i==="none")s.layers.disableAll();else if(Array.isArray(i))for(let c=0;c<32;c+=1){const f=c;i.includes(f)?s.layers.enable(c):s.layers.disable(c)}else i!==void 0&&s.layers.set(i);l("LayerableObject")}},[o,a,r,i,s]}class _d extends bt{constructor(e){super(),vt(this,e,$2,null,mt,{object:2})}}const vd=(n,e)=>{var a;if(!ko)return{start:()=>{},stop:()=>{},started:ud(!1)};const t=ii("threlte-render-context"),i={fn:n,order:e==null?void 0:e.order,debugFrameloopMessage:e==null?void 0:e.debugFrameloopMessage},s=it(!1),r=()=>{t.frameHandlers.delete(i),s.set(!1)},o=()=>{t.frameHandlers.add(i),s.set(!0)};return((a=e==null?void 0:e.autostart)==null||a)&&o(),Tt(()=>{r()}),{start:o,stop:r,started:{subscribe:s.subscribe}}},bd=()=>{const n=it(!1);return(async()=>{await Ji(),n.set(!0)})(),n};function eM(n,e,t){let i,s,{object:r}=e,{position:o=void 0}=e,{scale:a=void 0}=e,{rotation:l=void 0}=e,{lookAt:c=void 0}=e;const f=new G,h=wo(),{invalidate:u}=oi(),p=bd();Xe(n,p,y=>t(8,s=y));const g=async()=>{s||await Ji(),h("transform")},_=async()=>{u("TransformableObject: transformed"),await g()};$n(r).onTransform=_;const{start:m,stop:d}=vd(async()=>{c&&!l&&c instanceof Bt&&(c.getWorldPosition(f),r.lookAt(f),await g())},{autostart:!1,debugFrameloopMessage:"TransformableObject: tracking object"}),v=Uo(r);return Xe(n,v,y=>t(7,i=y)),n.$$set=y=>{"object"in y&&t(2,r=y.object),"position"in y&&t(3,o=y.position),"scale"in y&&t(4,a=y.scale),"rotation"in y&&t(5,l=y.rotation),"lookAt"in y&&t(6,c=y.lookAt)},n.$$.update=()=>{var y,M,E,A,T,x,w,b,D,U,P,O,V;n.$$.dirty&4&&v.set(r),n.$$.dirty&232&&(o&&(i.position.set((y=o.x)!=null?y:0,(M=o.y)!=null?M:0,(E=o.z)!=null?E:0),_()),c&&!l&&(c instanceof Bt?m():(d(),i.lookAt((A=c.x)!=null?A:0,(T=c.y)!=null?T:0,(x=c.z)!=null?x:0),_())),c||d()),n.$$.dirty&144&&a&&(typeof a=="number"?i.scale.set(a,a,a):i.scale.set((w=a.x)!=null?w:1,(b=a.y)!=null?b:1,(D=a.z)!=null?D:1),_()),n.$$.dirty&160&&l&&(i.rotation.set((U=l.x)!=null?U:0,(P=l.y)!=null?P:0,(O=l.z)!=null?O:0,(V=l.order)!=null?V:"XYZ"),_())},[p,v,r,o,a,l,c,i]}class tM extends bt{constructor(e){super(),vt(this,e,eM,null,mt,{object:2,position:3,scale:4,rotation:5,lookAt:6})}}function nM(n,e,t){let i,s,r,{object:o}=e,{viewportAware:a=!1}=e;const l=wo(),{camera:c,invalidate:f}=oi();Xe(n,c,A=>t(8,r=A));const h=new _l,u=new Dt,p=A=>A.type==="Mesh",g=new G,_=()=>r?(u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),h.setFromProjectionMatrix(u),p(o)?h.intersectsObject(o):(o.getWorldPosition(g),h.containsPoint(g))):!0,m=bd();Xe(n,m,A=>t(7,s=A));let{inViewport:d=_()}=e;const v=async A=>{A?(s||await Ji(),l("viewportenter",o)):(s||await Ji(),l("viewportleave",o))},{start:y,stop:M,started:E}=vd(()=>{const A=_();d===void 0?(t(3,d=_()),v(d)):A!==d&&(v(A),t(3,d=A))},{autostart:a,debugFrameloopMessage:"ViewportAwareObject: tracking viewport visibility"});return Xe(n,E,A=>t(6,i=A)),f("ViewportAwareObject"),n.$$set=A=>{"object"in A&&t(4,o=A.object),"viewportAware"in A&&t(5,a=A.viewportAware),"inViewport"in A&&t(3,d=A.inViewport)},n.$$.update=()=>{n.$$.dirty&96&&(a&&!i?y():!a&&i&&M())},[c,m,E,d,o,a,i]}class iM extends bt{constructor(e){super(),vt(this,e,nM,null,mt,{object:4,viewportAware:5,inViewport:3})}}function sM(n){let e;const t=n[14].default,i=jt(t,n,n[18],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r&262144)&&qt(i,t,s,s[18],e?Xt(t,s[18],r,null):Yt(s[18]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function rM(n){let e,t;return e=new wl({props:{object:n[1],$$slots:{default:[sM]},$$scope:{ctx:n}}}),{c(){$e(e.$$.fragment)},m(i,s){Ke(e,i,s),t=!0},p(i,s){const r={};s&2&&(r.object=i[1]),s&262144&&(r.$$scope={dirty:s,ctx:i}),e.$set(r)},i(i){t||(de(e.$$.fragment,i),t=!0)},o(i){ye(e.$$.fragment,i),t=!1},d(i){Qe(e,i)}}}function oM(n){let e,t,i,s,r,o,a,l,c;e=new _d({props:{object:n[1]}}),i=new tM({props:{object:n[1],position:n[2],rotation:n[4],scale:n[3],lookAt:n[5]}}),r=new xl({props:{object:n[1],dispose:n[7],$$slots:{default:[rM]},$$scope:{ctx:n}}});function f(u){n[15](u)}let h={object:n[1],viewportAware:n[6]};return n[0]!==void 0&&(h.inViewport=n[0]),a=new iM({props:h}),Xn.push(()=>Eo(a,"inViewport",f)),a.$on("viewportenter",n[16]),a.$on("viewportleave",n[17]),{c(){$e(e.$$.fragment),t=j(),$e(i.$$.fragment),s=j(),$e(r.$$.fragment),o=j(),$e(a.$$.fragment)},m(u,p){Ke(e,u,p),ve(u,t,p),Ke(i,u,p),ve(u,s,p),Ke(r,u,p),ve(u,o,p),Ke(a,u,p),c=!0},p(u,[p]){const g={};p&2&&(g.object=u[1]),e.$set(g);const _={};p&2&&(_.object=u[1]),p&4&&(_.position=u[2]),p&16&&(_.rotation=u[4]),p&8&&(_.scale=u[3]),p&32&&(_.lookAt=u[5]),i.$set(_);const m={};p&2&&(m.object=u[1]),p&128&&(m.dispose=u[7]),p&262146&&(m.$$scope={dirty:p,ctx:u}),r.$set(m);const d={};p&2&&(d.object=u[1]),p&64&&(d.viewportAware=u[6]),!l&&p&1&&(l=!0,d.inViewport=u[0],xo(()=>l=!1)),a.$set(d)},i(u){c||(de(e.$$.fragment,u),de(i.$$.fragment,u),de(r.$$.fragment,u),de(a.$$.fragment,u),c=!0)},o(u){ye(e.$$.fragment,u),ye(i.$$.fragment,u),ye(r.$$.fragment,u),ye(a.$$.fragment,u),c=!1},d(u){Qe(e,u),u&&ge(t),Qe(i,u),u&&ge(s),Qe(r,u),u&&ge(o),Qe(a,u)}}}function aM(n,e,t){let{$$slots:i={},$$scope:s}=e,{object:r}=e,{position:o=void 0}=e,{scale:a=void 0}=e,{rotation:l=void 0}=e,{lookAt:c=void 0}=e,{viewportAware:f=!1}=e,{inViewport:h=!1}=e,{castShadow:u=void 0}=e,{receiveShadow:p=void 0}=e,{frustumCulled:g=void 0}=e,{renderOrder:_=void 0}=e,{visible:m=void 0}=e,{dispose:d=void 0}=e,{userData:v=void 0}=e;const{invalidate:y}=oi(),M=()=>r;function E(x){h=x,t(0,h)}function A(x){Us.call(this,n,x)}function T(x){Us.call(this,n,x)}return n.$$set=x=>{"object"in x&&t(1,r=x.object),"position"in x&&t(2,o=x.position),"scale"in x&&t(3,a=x.scale),"rotation"in x&&t(4,l=x.rotation),"lookAt"in x&&t(5,c=x.lookAt),"viewportAware"in x&&t(6,f=x.viewportAware),"inViewport"in x&&t(0,h=x.inViewport),"castShadow"in x&&t(8,u=x.castShadow),"receiveShadow"in x&&t(9,p=x.receiveShadow),"frustumCulled"in x&&t(10,g=x.frustumCulled),"renderOrder"in x&&t(11,_=x.renderOrder),"visible"in x&&t(12,m=x.visible),"dispose"in x&&t(7,d=x.dispose),"userData"in x&&t(13,v=x.userData),"$$scope"in x&&t(18,s=x.$$scope)},n.$$.update=()=>{n.$$.dirty&16128&&(m!==void 0&&(M().visible=m),u!==void 0&&(M().castShadow=u),p!==void 0&&(M().receiveShadow=p),g!==void 0&&(M().frustumCulled=g),_!==void 0&&(M().renderOrder=_),v!==void 0&&(M().userData={...M().userData,...v}),y("Object3DInstance: props changed"))},[h,r,o,a,l,c,f,d,u,p,g,_,m,v,i,E,A,T,s]}class lM extends bt{constructor(e){super(),vt(this,e,aM,oM,mt,{object:1,position:2,scale:3,rotation:4,lookAt:5,viewportAware:6,inViewport:0,castShadow:8,receiveShadow:9,frustumCulled:10,renderOrder:11,visible:12,dispose:7,userData:13})}}function cM(n){let e;const t=n[17].default,i=jt(t,n,n[21],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r&2097152)&&qt(i,t,s,s[21],e?Xt(t,s[21],r,null):Yt(s[21]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function uM(n){let e,t,i;function s(o){n[18](o)}let r={object:n[1],lookAt:n[5],castShadow:n[7],receiveShadow:n[8],frustumCulled:n[9],renderOrder:n[10],position:n[2],scale:n[3],rotation:n[4],viewportAware:n[6],visible:n[11],userData:n[12],dispose:n[13],$$slots:{default:[cM]},$$scope:{ctx:n}};return n[0]!==void 0&&(r.inViewport=n[0]),e=new lM({props:r}),Xn.push(()=>Eo(e,"inViewport",s)),e.$on("viewportenter",n[19]),e.$on("viewportleave",n[20]),{c(){$e(e.$$.fragment)},m(o,a){Ke(e,o,a),i=!0},p(o,[a]){const l={};a&2&&(l.object=o[1]),a&32&&(l.lookAt=o[5]),a&128&&(l.castShadow=o[7]),a&256&&(l.receiveShadow=o[8]),a&512&&(l.frustumCulled=o[9]),a&1024&&(l.renderOrder=o[10]),a&4&&(l.position=o[2]),a&8&&(l.scale=o[3]),a&16&&(l.rotation=o[4]),a&64&&(l.viewportAware=o[6]),a&2048&&(l.visible=o[11]),a&4096&&(l.userData=o[12]),a&8192&&(l.dispose=o[13]),a&2097152&&(l.$$scope={dirty:a,ctx:o}),!t&&a&1&&(t=!0,l.inViewport=o[0],xo(()=>t=!1)),e.$set(l)},i(o){i||(de(e.$$.fragment,o),i=!0)},o(o){ye(e.$$.fragment,o),i=!1},d(o){Qe(e,o)}}}function fM(n,e,t){let i,{$$slots:s={},$$scope:r}=e,{camera:o}=e,{position:a=void 0}=e,{scale:l=void 0}=e,{rotation:c=void 0}=e,{lookAt:f=void 0}=e,{viewportAware:h=!1}=e,{inViewport:u=!1}=e,{castShadow:p=void 0}=e,{receiveShadow:g=void 0}=e,{frustumCulled:_=void 0}=e,{renderOrder:m=void 0}=e,{visible:d=void 0}=e,{userData:v=void 0}=e,{dispose:y=void 0}=e,{useCamera:M=!1}=e;const E=Uo(o);Xe(n,E,b=>t(16,i=b));const{setCamera:A}=gd();function T(b){u=b,t(0,u)}function x(b){Us.call(this,n,b)}function w(b){Us.call(this,n,b)}return n.$$set=b=>{"camera"in b&&t(1,o=b.camera),"position"in b&&t(2,a=b.position),"scale"in b&&t(3,l=b.scale),"rotation"in b&&t(4,c=b.rotation),"lookAt"in b&&t(5,f=b.lookAt),"viewportAware"in b&&t(6,h=b.viewportAware),"inViewport"in b&&t(0,u=b.inViewport),"castShadow"in b&&t(7,p=b.castShadow),"receiveShadow"in b&&t(8,g=b.receiveShadow),"frustumCulled"in b&&t(9,_=b.frustumCulled),"renderOrder"in b&&t(10,m=b.renderOrder),"visible"in b&&t(11,d=b.visible),"userData"in b&&t(12,v=b.userData),"dispose"in b&&t(13,y=b.dispose),"useCamera"in b&&t(15,M=b.useCamera),"$$scope"in b&&t(21,r=b.$$scope)},n.$$.update=()=>{n.$$.dirty&2&&E.set(o),n.$$.dirty&98304&&M&&A(i)},[u,o,a,l,c,f,h,p,g,_,m,d,v,y,E,M,i,s,T,x,w,r]}class hM extends bt{constructor(e){super(),vt(this,e,fM,uM,mt,{camera:1,position:2,scale:3,rotation:4,lookAt:5,viewportAware:6,inViewport:0,castShadow:7,receiveShadow:8,frustumCulled:9,renderOrder:10,visible:11,userData:12,dispose:13,useCamera:15})}}function dM(n){let e;const t=n[20].default,i=jt(t,n,n[24],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r&16777216)&&qt(i,t,s,s[24],e?Xt(t,s[24],r,null):Yt(s[24]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function pM(n){let e,t,i;function s(o){n[21](o)}let r={camera:n[0],position:n[2],scale:n[3],rotation:n[4],castShadow:n[6],receiveShadow:n[7],frustumCulled:n[8],renderOrder:n[9],visible:n[10],userData:n[11],dispose:n[12],viewportAware:n[13],lookAt:n[5],useCamera:n[14],$$slots:{default:[dM]},$$scope:{ctx:n}};return n[1]!==void 0&&(r.inViewport=n[1]),e=new hM({props:r}),Xn.push(()=>Eo(e,"inViewport",s)),e.$on("viewportenter",n[22]),e.$on("viewportleave",n[23]),{c(){$e(e.$$.fragment)},m(o,a){Ke(e,o,a),i=!0},p(o,[a]){const l={};a&1&&(l.camera=o[0]),a&4&&(l.position=o[2]),a&8&&(l.scale=o[3]),a&16&&(l.rotation=o[4]),a&64&&(l.castShadow=o[6]),a&128&&(l.receiveShadow=o[7]),a&256&&(l.frustumCulled=o[8]),a&512&&(l.renderOrder=o[9]),a&1024&&(l.visible=o[10]),a&2048&&(l.userData=o[11]),a&4096&&(l.dispose=o[12]),a&8192&&(l.viewportAware=o[13]),a&32&&(l.lookAt=o[5]),a&16384&&(l.useCamera=o[14]),a&16777216&&(l.$$scope={dirty:a,ctx:o}),!t&&a&2&&(t=!0,l.inViewport=o[1],xo(()=>t=!1)),e.$set(l)},i(o){i||(de(e.$$.fragment,o),i=!0)},o(o){ye(e.$$.fragment,o),i=!1},d(o){Qe(e,o)}}}function mM(n,e,t){let i,{$$slots:s={},$$scope:r}=e,{position:o=void 0}=e,{scale:a=void 0}=e,{rotation:l=void 0}=e,{lookAt:c=void 0}=e,{castShadow:f=void 0}=e,{receiveShadow:h=void 0}=e,{frustumCulled:u=void 0}=e,{renderOrder:p=void 0}=e,{visible:g=void 0}=e,{userData:_=void 0}=e,{dispose:m=void 0}=e,{viewportAware:d=!1}=e,{inViewport:v=!1}=e,{useCamera:y=!0}=e,{near:M=void 0}=e,{far:E=void 0}=e,{fov:A=void 0}=e;const{size:T,invalidate:x}=oi();Xe(n,T,P=>t(19,i=P));const w=new Pn(A,i.width/i.height,M,E);function b(P){v=P,t(1,v)}function D(P){Us.call(this,n,P)}function U(P){Us.call(this,n,P)}return n.$$set=P=>{"position"in P&&t(2,o=P.position),"scale"in P&&t(3,a=P.scale),"rotation"in P&&t(4,l=P.rotation),"lookAt"in P&&t(5,c=P.lookAt),"castShadow"in P&&t(6,f=P.castShadow),"receiveShadow"in P&&t(7,h=P.receiveShadow),"frustumCulled"in P&&t(8,u=P.frustumCulled),"renderOrder"in P&&t(9,p=P.renderOrder),"visible"in P&&t(10,g=P.visible),"userData"in P&&t(11,_=P.userData),"dispose"in P&&t(12,m=P.dispose),"viewportAware"in P&&t(13,d=P.viewportAware),"inViewport"in P&&t(1,v=P.inViewport),"useCamera"in P&&t(14,y=P.useCamera),"near"in P&&t(16,M=P.near),"far"in P&&t(17,E=P.far),"fov"in P&&t(18,A=P.fov),"$$scope"in P&&t(24,r=P.$$scope)},n.$$.update=()=>{n.$$.dirty&524289&&(t(0,w.aspect=i.width/i.height,w),w.updateProjectionMatrix(),x("PerspectiveCamera: aspect changed")),n.$$.dirty&458753&&(M!==void 0&&t(0,w.near=M,w),E!==void 0&&t(0,w.far=E,w),A!==void 0&&t(0,w.fov=A,w),w.updateProjectionMatrix(),x("PerspectiveCamera: props changed"))},[w,v,o,a,l,c,f,h,u,p,g,_,m,d,y,T,M,E,A,i,s,b,D,U,r]}class gM extends bt{constructor(e){super(),vt(this,e,mM,pM,mt,{position:2,scale:3,rotation:4,lookAt:5,castShadow:6,receiveShadow:7,frustumCulled:8,renderOrder:9,visible:10,userData:11,dispose:12,viewportAware:13,inViewport:1,useCamera:14,near:16,far:17,fov:18,camera:0})}get camera(){return this.$$.ctx[0]}}const Mu=[],_M=(n,e)=>{const t=Mu.find(s=>s instanceof n);if(t)return t;const i=e();return Mu.push(i),i},Gi=new cd,vn=new G,Ai=new G,At=new fn,yu={X:new G(1,0,0),Y:new G(0,1,0),Z:new G(0,0,1)},Ca={type:"change"},Su={type:"mouseDown"},wu={type:"mouseUp",mode:null},xu={type:"objectChange"};class vM extends Bt{constructor(e,t){super(),t===void 0&&(console.warn('THREE.TransformControls: The second parameter "domElement" is now mandatory.'),t=document),this.isTransformControls=!0,this.visible=!1,this.domElement=t,this.domElement.style.touchAction="none";const i=new xM;this._gizmo=i,this.add(i);const s=new EM;this._plane=s,this.add(s);const r=this;function o(v,y){let M=y;Object.defineProperty(r,v,{get:function(){return M!==void 0?M:y},set:function(E){M!==E&&(M=E,s[v]=E,i[v]=E,r.dispatchEvent({type:v+"-changed",value:E}),r.dispatchEvent(Ca))}}),r[v]=y,s[v]=y,i[v]=y}o("camera",e),o("object",void 0),o("enabled",!0),o("axis",null),o("mode","translate"),o("translationSnap",null),o("rotationSnap",null),o("scaleSnap",null),o("space","world"),o("size",1),o("dragging",!1),o("showX",!0),o("showY",!0),o("showZ",!0);const a=new G,l=new G,c=new fn,f=new fn,h=new G,u=new fn,p=new G,g=new G,_=new G,m=0,d=new G;o("worldPosition",a),o("worldPositionStart",l),o("worldQuaternion",c),o("worldQuaternionStart",f),o("cameraPosition",h),o("cameraQuaternion",u),o("pointStart",p),o("pointEnd",g),o("rotationAxis",_),o("rotationAngle",m),o("eye",d),this._offset=new G,this._startNorm=new G,this._endNorm=new G,this._cameraScale=new G,this._parentPosition=new G,this._parentQuaternion=new fn,this._parentQuaternionInv=new fn,this._parentScale=new G,this._worldScaleStart=new G,this._worldQuaternionInv=new fn,this._worldScale=new G,this._positionStart=new G,this._quaternionStart=new fn,this._scaleStart=new G,this._getPointer=bM.bind(this),this._onPointerDown=yM.bind(this),this._onPointerHover=MM.bind(this),this._onPointerMove=SM.bind(this),this._onPointerUp=wM.bind(this),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp)}updateMatrixWorld(){this.object!==void 0&&(this.object.updateMatrixWorld(),this.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):this.object.parent.matrixWorld.decompose(this._parentPosition,this._parentQuaternion,this._parentScale),this.object.matrixWorld.decompose(this.worldPosition,this.worldQuaternion,this._worldScale),this._parentQuaternionInv.copy(this._parentQuaternion).invert(),this._worldQuaternionInv.copy(this.worldQuaternion).invert()),this.camera.updateMatrixWorld(),this.camera.matrixWorld.decompose(this.cameraPosition,this.cameraQuaternion,this._cameraScale),this.camera.isOrthographicCamera?this.camera.getWorldDirection(this.eye).negate():this.eye.copy(this.cameraPosition).sub(this.worldPosition).normalize(),super.updateMatrixWorld(this)}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;Gi.setFromCamera(e,this.camera);const t=Pa(this._gizmo.picker[this.mode],Gi);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e.button!==0)&&this.axis!==null){Gi.setFromCamera(e,this.camera);const t=Pa(this._plane,Gi,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,Su.mode=this.mode,this.dispatchEvent(Su)}}pointerMove(e){const t=this.axis,i=this.mode,s=this.object;let r=this.space;if(i==="scale"?r="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(r="world"),s===void 0||t===null||this.dragging===!1||e.button!==-1)return;Gi.setFromCamera(e,this.camera);const o=Pa(this._plane,Gi,!0);if(!!o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),r==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),r==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),s.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(r==="local"&&(s.position.applyQuaternion(At.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(s.position.x=Math.round(s.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(s.position.y=Math.round(s.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(s.position.z=Math.round(s.position.z/this.translationSnap)*this.translationSnap),s.position.applyQuaternion(this._quaternionStart)),r==="world"&&(s.parent&&s.position.add(vn.setFromMatrixPosition(s.parent.matrixWorld)),t.search("X")!==-1&&(s.position.x=Math.round(s.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(s.position.y=Math.round(s.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(s.position.z=Math.round(s.position.z/this.translationSnap)*this.translationSnap),s.parent&&s.position.sub(vn.setFromMatrixPosition(s.parent.matrixWorld))));else if(i==="scale"){if(t.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),Ai.set(a,a,a)}else vn.copy(this.pointStart),Ai.copy(this.pointEnd),vn.applyQuaternion(this._worldQuaternionInv),Ai.applyQuaternion(this._worldQuaternionInv),Ai.divide(vn),t.search("X")===-1&&(Ai.x=1),t.search("Y")===-1&&(Ai.y=1),t.search("Z")===-1&&(Ai.z=1);s.scale.copy(this._scaleStart).multiply(Ai),this.scaleSnap&&(t.search("X")!==-1&&(s.scale.x=Math.round(s.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(s.scale.y=Math.round(s.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(s.scale.z=Math.round(s.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const a=20/this.worldPosition.distanceTo(vn.setFromMatrixPosition(this.camera.matrixWorld));t==="E"?(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1):t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(vn.copy(this.rotationAxis).cross(this.eye))*a):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(yu[t]),vn.copy(yu[t]),r==="local"&&vn.applyQuaternion(this.worldQuaternion),this.rotationAngle=this._offset.dot(vn.cross(this.eye).normalize())*a),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),r==="local"&&t!=="E"&&t!=="XYZE"?(s.quaternion.copy(this._quaternionStart),s.quaternion.multiply(At.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),s.quaternion.copy(At.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),s.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Ca),this.dispatchEvent(xu)}}pointerUp(e){e.button===0&&(this.dragging&&this.axis!==null&&(wu.mode=this.mode,this.dispatchEvent(wu)),this.dragging=!1,this.axis=null)}dispose(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}attach(e){return this.object=e,this.visible=!0,this}detach(){return this.object=void 0,this.visible=!1,this.axis=null,this}reset(){!this.enabled||this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Ca),this.dispatchEvent(xu),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Gi}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}}function bM(n){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:n.button};{const e=this.domElement.getBoundingClientRect();return{x:(n.clientX-e.left)/e.width*2-1,y:-(n.clientY-e.top)/e.height*2+1,button:n.button}}}function MM(n){if(!!this.enabled)switch(n.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(n));break}}function yM(n){!this.enabled||(document.pointerLockElement||this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(n)),this.pointerDown(this._getPointer(n)))}function SM(n){!this.enabled||this.pointerMove(this._getPointer(n))}function wM(n){!this.enabled||(this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(n)))}function Pa(n,e,t){const i=e.intersectObject(n,!0);for(let s=0;s<i.length;s++)if(i[s].object.visible||t)return i[s];return!1}const no=new Qs,St=new G(0,1,0),Eu=new G(0,0,0),Au=new Dt,io=new fn,uo=new fn,Zn=new G,Tu=new Dt,dr=new G(1,0,0),Wi=new G(0,1,0),pr=new G(0,0,1),so=new G,ar=new G,lr=new G;class xM extends Bt{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const e=new Lo({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new rd({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=e.clone();i.opacity=.15;const s=t.clone();s.opacity=.5;const r=e.clone();r.color.setHex(16711680);const o=e.clone();o.color.setHex(65280);const a=e.clone();a.color.setHex(255);const l=e.clone();l.color.setHex(16711680),l.opacity=.5;const c=e.clone();c.color.setHex(65280),c.opacity=.5;const f=e.clone();f.color.setHex(255),f.opacity=.5;const h=e.clone();h.opacity=.25;const u=e.clone();u.color.setHex(16776960),u.opacity=.25,e.clone().color.setHex(16776960);const g=e.clone();g.color.setHex(7895160);const _=new nn(0,.04,.1,12);_.translate(0,.05,0);const m=new kt(.08,.08,.08);m.translate(0,.04,0);const d=new gn;d.setAttribute("position",new Ct([0,0,0,1,0,0],3));const v=new nn(.0075,.0075,.5,3);v.translate(0,.25,0);function y(V,q){const k=new Xi(V,.0075,3,64,q*Math.PI*2);return k.rotateY(Math.PI/2),k.rotateX(Math.PI/2),k}function M(){const V=new gn;return V.setAttribute("position",new Ct([0,0,0,1,1,1],3)),V}const E={X:[[new Ne(_,r),[.5,0,0],[0,0,-Math.PI/2]],[new Ne(_,r),[-.5,0,0],[0,0,Math.PI/2]],[new Ne(v,r),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new Ne(_,o),[0,.5,0]],[new Ne(_,o),[0,-.5,0],[Math.PI,0,0]],[new Ne(v,o)]],Z:[[new Ne(_,a),[0,0,.5],[Math.PI/2,0,0]],[new Ne(_,a),[0,0,-.5],[-Math.PI/2,0,0]],[new Ne(v,a),null,[Math.PI/2,0,0]]],XYZ:[[new Ne(new As(.1,0),h.clone()),[0,0,0]]],XY:[[new Ne(new kt(.15,.15,.01),f.clone()),[.15,.15,0]]],YZ:[[new Ne(new kt(.15,.15,.01),l.clone()),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Ne(new kt(.15,.15,.01),c.clone()),[.15,0,.15],[-Math.PI/2,0,0]]]},A={X:[[new Ne(new nn(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new Ne(new nn(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new Ne(new nn(.2,0,.6,4),i),[0,.3,0]],[new Ne(new nn(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new Ne(new nn(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new Ne(new nn(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new Ne(new As(.2,0),i)]],XY:[[new Ne(new kt(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new Ne(new kt(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Ne(new kt(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},T={START:[[new Ne(new As(.01,2),s),null,null,null,"helper"]],END:[[new Ne(new As(.01,2),s),null,null,null,"helper"]],DELTA:[[new Ei(M(),s),null,null,null,"helper"]],X:[[new Ei(d,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Ei(d,s.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Ei(d,s.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},x={XYZE:[[new Ne(y(.5,1),g),null,[0,Math.PI/2,0]]],X:[[new Ne(y(.5,.5),r)]],Y:[[new Ne(y(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new Ne(y(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new Ne(y(.75,1),u),null,[0,Math.PI/2,0]]]},w={AXIS:[[new Ei(d,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]]},b={XYZE:[[new Ne(new Ml(.25,10,8),i)]],X:[[new Ne(new Xi(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new Ne(new Xi(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new Ne(new Xi(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new Ne(new Xi(.75,.1,2,24),i)]]},D={X:[[new Ne(m,r),[.5,0,0],[0,0,-Math.PI/2]],[new Ne(v,r),[0,0,0],[0,0,-Math.PI/2]],[new Ne(m,r),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new Ne(m,o),[0,.5,0]],[new Ne(v,o)],[new Ne(m,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new Ne(m,a),[0,0,.5],[Math.PI/2,0,0]],[new Ne(v,a),[0,0,0],[Math.PI/2,0,0]],[new Ne(m,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new Ne(new kt(.15,.15,.01),f),[.15,.15,0]]],YZ:[[new Ne(new kt(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Ne(new kt(.15,.15,.01),c),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new Ne(new kt(.1,.1,.1),h.clone())]]},U={X:[[new Ne(new nn(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new Ne(new nn(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new Ne(new nn(.2,0,.6,4),i),[0,.3,0]],[new Ne(new nn(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new Ne(new nn(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new Ne(new nn(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new Ne(new kt(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new Ne(new kt(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Ne(new kt(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new Ne(new kt(.2,.2,.2),i),[0,0,0]]]},P={X:[[new Ei(d,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Ei(d,s.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Ei(d,s.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function O(V){const q=new Bt;for(const k in V)for(let B=V[k].length;B--;){const Y=V[k][B][0].clone(),W=V[k][B][1],fe=V[k][B][2],Z=V[k][B][3],z=V[k][B][4];Y.name=k,Y.tag=z,W&&Y.position.set(W[0],W[1],W[2]),fe&&Y.rotation.set(fe[0],fe[1],fe[2]),Z&&Y.scale.set(Z[0],Z[1],Z[2]),Y.updateMatrix();const X=Y.geometry.clone();X.applyMatrix4(Y.matrix),Y.geometry=X,Y.renderOrder=1/0,Y.position.set(0,0,0),Y.rotation.set(0,0,0),Y.scale.set(1,1,1),q.add(Y)}return q}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=O(E)),this.add(this.gizmo.rotate=O(x)),this.add(this.gizmo.scale=O(D)),this.add(this.picker.translate=O(A)),this.add(this.picker.rotate=O(b)),this.add(this.picker.scale=O(U)),this.add(this.helper.translate=O(T)),this.add(this.helper.rotate=O(w)),this.add(this.helper.scale=O(P)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){const i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:uo;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let s=[];s=s.concat(this.picker[this.mode].children),s=s.concat(this.gizmo[this.mode].children),s=s.concat(this.helper[this.mode].children);for(let r=0;r<s.length;r++){const o=s[r];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(At.setFromEuler(no.set(0,0,0)),o.quaternion.copy(i).multiply(At),Math.abs(St.copy(dr).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(At.setFromEuler(no.set(0,0,Math.PI/2)),o.quaternion.copy(i).multiply(At),Math.abs(St.copy(Wi).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(At.setFromEuler(no.set(0,Math.PI/2,0)),o.quaternion.copy(i).multiply(At),Math.abs(St.copy(pr).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(At.setFromEuler(no.set(0,Math.PI/2,0)),St.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(Au.lookAt(Eu,St,Wi)),o.quaternion.multiply(At),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),vn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),vn.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(vn),o.visible=this.dragging):(o.quaternion.copy(i),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(St.copy(dr).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(St.copy(Wi).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(St.copy(pr).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(St.copy(pr).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(St.copy(dr).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(St.copy(Wi).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(io.copy(i),St.copy(this.eye).applyQuaternion(At.copy(i).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(Au.lookAt(this.eye,Eu,Wi)),o.name==="X"&&(At.setFromAxisAngle(dr,Math.atan2(-St.y,St.z)),At.multiplyQuaternions(io,At),o.quaternion.copy(At)),o.name==="Y"&&(At.setFromAxisAngle(Wi,Math.atan2(St.x,St.z)),At.multiplyQuaternions(io,At),o.quaternion.copy(At)),o.name==="Z"&&(At.setFromAxisAngle(pr,Math.atan2(St.y,St.x)),At.multiplyQuaternions(io,At),o.quaternion.copy(At))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis||this.axis.split("").some(function(l){return o.name===l}))&&(o.material.color.setHex(16776960),o.material.opacity=1)}super.updateMatrixWorld(e)}}class EM extends Ne{constructor(){super(new Ro(1e5,1e5,2,2),new Lo({visible:!1,wireframe:!0,side:Jn,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),so.copy(dr).applyQuaternion(t==="local"?this.worldQuaternion:uo),ar.copy(Wi).applyQuaternion(t==="local"?this.worldQuaternion:uo),lr.copy(pr).applyQuaternion(t==="local"?this.worldQuaternion:uo),St.copy(ar),this.mode){case"translate":case"scale":switch(this.axis){case"X":St.copy(this.eye).cross(so),Zn.copy(so).cross(St);break;case"Y":St.copy(this.eye).cross(ar),Zn.copy(ar).cross(St);break;case"Z":St.copy(this.eye).cross(lr),Zn.copy(lr).cross(St);break;case"XY":Zn.copy(lr);break;case"YZ":Zn.copy(so);break;case"XZ":St.copy(lr),Zn.copy(ar);break;case"XYZ":case"E":Zn.set(0,0,0);break}break;case"rotate":default:Zn.set(0,0,0)}Zn.length()===0?this.quaternion.copy(this.cameraQuaternion):(Tu.lookAt(vn.set(0,0,0),Zn,St),this.quaternion.setFromRotationMatrix(Tu)),super.updateMatrixWorld(e)}}function AM(n){let e,t,i,s;return e=new xl({props:{dispose:n[0],object:n[1]}}),i=new _d({props:{object:n[1]}}),{c(){$e(e.$$.fragment),t=j(),$e(i.$$.fragment)},m(r,o){Ke(e,r,o),ve(r,t,o),Ke(i,r,o),s=!0},p(r,[o]){const a={};o&1&&(a.dispose=r[0]),o&2&&(a.object=r[1]),e.$set(a);const l={};o&2&&(l.object=r[1]),i.$set(l)},i(r){s||(de(e.$$.fragment,r),de(i.$$.fragment,r),s=!0)},o(r){ye(e.$$.fragment,r),ye(i.$$.fragment,r),s=!1},d(r){Qe(e,r),r&&ge(t),Qe(i,r)}}}function TM(n,e,t){let i,s,{autoPauseOrbitControls:r=!0}=e,{mode:o=void 0}=e,{axis:a=null}=e,{dragging:l=!1}=e,{enabled:c=void 0}=e,{translationSnap:f=void 0}=e,{scaleSnap:h=void 0}=e,{rotationSnap:u=void 0}=e,{showX:p=void 0}=e,{showY:g=void 0}=e,{showZ:_=void 0}=e,{size:m=void 0}=e,{space:d=void 0}=e,{dispose:v=void 0}=e;const{camera:y,renderer:M,invalidate:E,scene:A}=oi();Xe(n,y,k=>t(20,s=k));const T=md();if(Xe(n,T,k=>t(19,i=k)),!i)throw new Error("TransformControls: parent not defined. Is this component a child of <Canvas>?");const x=wo(),w=()=>{if(!!s)return $n(s).orbitControls};let b;const D=()=>{if(b!==void 0){const k=w();k&&(k.enabled=b),b=void 0}};Tt(D);const U={change:k=>{var B,Y;i&&((Y=(B=$n(i)).onTransform)==null||Y.call(B)),E("TransformControls: change event"),x("change",k)},"camera-changed":k=>x("camera-changed",k),"object-changed":k=>x("object-changed",k),"enabled-changed":k=>x("enabled-changed",k),"axis-changed":k=>{t(4,a=k.value),x("axis-changed",k)},"mode-changed":k=>x("mode-changed",k),"translationSnap-changed":k=>x("translationSnap-changed",k),"rotationSnap-changed":k=>x("rotationSnap-changed",k),"scaleSnap-changed":k=>x("scaleSnap-changed",k),"space-changed":k=>x("space-changed",k),"size-changed":k=>x("size-changed",k),"dragging-changed":k=>{t(5,l=k.value);e:if(r){const B=w();if(!B)break e;const Y=!k.value;if(B.enabled===Y)break e;k.value&&(b=B.enabled),B.enabled=Y}x("dragging-changed",k)},"showX-changed":k=>x("showX-changed",k),"showY-changed":k=>x("showY-changed",k),"showZ-changed":k=>x("showZ-changed",k),"worldPosition-changed":k=>x("worldPosition-changed",k),"worldPositionStart-changed":k=>x("worldPositionStart-changed",k),"worldQuaternion-changed":k=>x("worldQuaternion-changed",k),"worldQuaternionStart-changed":k=>x("worldQuaternionStart-changed",k),"cameraPosition-changed":k=>x("cameraPosition-changed",k),"cameraQuaternion-changed":k=>x("cameraQuaternion-changed",k),"pointStart-changed":k=>x("pointStart-changed",k),"pointEnd-changed":k=>x("pointEnd-changed",k),"rotationAxis-changed":k=>x("rotationAxis-changed",k),"rotationAngle-changed":k=>x("rotationAngle-changed",k),"eye-changed":k=>x("eye-changed",k),mouseDown:()=>x("mouseDown"),mouseUp:()=>x("mouseUp"),objectChange:()=>x("objectChange")};if(!M)throw new Error("TransformControls: renderer is undefined, is this component a child of <Canvas>?");const P=new vM(s,M.domElement),O=()=>P.reset();P.attach(i);const V=()=>{Object.entries(U).forEach(([k,B])=>{P.addEventListener(k,B)})},q=()=>{Object.entries(U).forEach(([k,B])=>{P.removeEventListener(k,B)})};return V(),A.add(P),Tt(()=>{P.detach(),A.remove(P),q()}),n.$$set=k=>{"autoPauseOrbitControls"in k&&t(6,r=k.autoPauseOrbitControls),"mode"in k&&t(7,o=k.mode),"axis"in k&&t(4,a=k.axis),"dragging"in k&&t(5,l=k.dragging),"enabled"in k&&t(8,c=k.enabled),"translationSnap"in k&&t(9,f=k.translationSnap),"scaleSnap"in k&&t(10,h=k.scaleSnap),"rotationSnap"in k&&t(11,u=k.rotationSnap),"showX"in k&&t(12,p=k.showX),"showY"in k&&t(13,g=k.showY),"showZ"in k&&t(14,_=k.showZ),"size"in k&&t(15,m=k.size),"space"in k&&t(16,d=k.space),"dispose"in k&&t(0,v=k.dispose)},n.$$.update=()=>{n.$$.dirty&64&&(r||D()),n.$$.dirty&256&&c!==void 0&&t(1,P.enabled=c,P),n.$$.dirty&4096&&p!==void 0&&t(1,P.showX=p,P),n.$$.dirty&8192&&g!==void 0&&t(1,P.showY=g,P),n.$$.dirty&16384&&_!==void 0&&t(1,P.showZ=_,P),n.$$.dirty&130&&o!==void 0&&P.setMode(o),n.$$.dirty&514&&f!==void 0&&P.setTranslationSnap(f),n.$$.dirty&1026&&h!==void 0&&P.setScaleSnap(h),n.$$.dirty&2050&&u!==void 0&&P.setRotationSnap(u),n.$$.dirty&32770&&m!==void 0&&P.setSize(m),n.$$.dirty&65538&&d!==void 0&&P.setSpace(d)},[v,P,y,T,a,l,r,o,c,f,h,u,p,g,_,m,d,O]}class CM extends bt{constructor(e){super(),vt(this,e,TM,AM,mt,{autoPauseOrbitControls:6,mode:7,axis:4,dragging:5,enabled:8,translationSnap:9,scaleSnap:10,rotationSnap:11,showX:12,showY:13,showZ:14,size:15,space:16,dispose:0,reset:17})}get reset(){return this.$$.ctx[17]}}const Md=new Bt;Md.scale.set(0,0,0);Md.matrix;new Dt().fromArray(new Array(16).fill(0));new yt(16777215);const yd=(n,e)=>{if(e.includes(".")){const t=e.split("."),i=t.pop();for(let s=0;s<t.length;s+=1)n=n[t[s]];return{target:n,key:i}}else return{target:n,key:e}},La=Symbol("initialValueBeforeAttach"),PM=()=>{const{invalidate:n}=oi();let e=!1,t=La,i,s,r;const o=(l,c,f)=>{if(a(),!f){const h=l;((h==null?void 0:h.isMaterial)||!1)&&(f="material"),((h==null?void 0:h.isBufferGeometry)||(h==null?void 0:h.isGeometry)||!1)&&(f="geometry")}if(!!f){if(typeof f=="function")i=f(c,l);else{const{target:h,key:u}=yd(c,f);t=h[u],h[u]=l,s=h,r=u}e=!0,n()}},a=()=>{!e||(i?(i(),i=void 0):s&&r&&t!==La&&(s[r]=t,t=La,s=void 0,r=void 0),e=!1,n())};return Tt(()=>{a()}),{update:o}},LM=n=>n&&n.isCamera,Sd=n=>n&&n.isOrthographicCamera,wd=n=>n&&n.isPerspectiveCamera,RM=n=>wd(n)||Sd(n),DM=()=>{const{invalidate:n,size:e}=oi(),{setCamera:t}=gd();let i,s;Tt(()=>{s==null||s()});const r=l=>{!i||(Sd(i)?(i.left=l.width/-2,i.right=l.width/2,i.top=l.height/2,i.bottom=l.height/-2,i.updateProjectionMatrix(),i.updateMatrixWorld(),n()):wd(i)&&(i.aspect=l.width/l.height,i.updateProjectionMatrix(),i.updateMatrixWorld(),n()))};return{update:(l,c)=>{if(s==null||s(),c||!RM(l)){i=void 0;return}i=l,s=e.subscribe(r)},makeDefaultCamera:(l,c)=>{!LM(l)||!c||(t(l),n())}}},Cu=n=>!!(n!=null&&n.addEventListener),IM=()=>{const n=wo(),e=Vs(),t=u=>{u!=null&&u.type&&n(u.type,u)},i=(u,p)=>{Cu(u)&&p.forEach(g=>{u.removeEventListener(g,t)})},s=(u,p)=>{Cu(u)&&p.forEach(g=>{u.addEventListener(g,t)})};let r=[],o;const a=it([]),l=a.subscribe(u=>{i(o,r),s(o,u),r=u});Tt(l);const c=it(),f=c.subscribe(u=>{i(o,r),s(u,r),o=u});return Tt(f),Tt(()=>{i(o,r)}),So(()=>{a.set(Object.keys(e.$$.callbacks))}),{updateRef:u=>{c.set(u)}}},kM=["$$scope","$$slots","type","args","attach","instance"],UM=["fov","aspect","near","far","left","right","top","bottom","zoom"],NM=n=>typeof n=="string"||typeof n=="number"||typeof n=="boolean"||typeof n=="undefined"||n===null,OM=()=>{const{invalidate:n}=oi(),e=new Map,t=(s,r,o,a)=>{var f,h;if(NM(o)){const u=e.get(r);if(u&&u.instance===s&&u.value===o)return;e.set(r,{instance:s,value:o})}const{key:l,target:c}=yd(s,r);if(!Array.isArray(o)&&typeof o=="number"&&typeof((f=c[l])==null?void 0:f.setScalar)=="function")c[l].setScalar(o);else if(typeof((h=c[l])==null?void 0:h.set)=="function")Array.isArray(o)?c[l].set(...o):c[l].set(o);else{if(c[l]=o,a.manualCamera)return;UM.includes(l)&&(c.isPerspectiveCamera||c.isOrthographicCamera)&&c.updateProjectionMatrix()}};return{updateProps:(s,r,o)=>{for(const a in r)kM.includes(a)||t(s,a,r[a],o),n()}}},FM=n=>({ref:n&1}),Pu=n=>({ref:n[0]}),zM=n=>({ref:n&1}),Lu=n=>({ref:n[0]});function Ru(n){let e,t;return e=new xl({props:{object:n[0],dispose:n[1]}}),{c(){$e(e.$$.fragment)},m(i,s){Ke(e,i,s),t=!0},p(i,s){const r={};s&1&&(r.object=i[0]),s&2&&(r.dispose=i[1]),e.$set(r)},i(i){t||(de(e.$$.fragment,i),t=!0)},o(i){ye(e.$$.fragment,i),t=!1},d(i){Qe(e,i)}}}function BM(n){let e;const t=n[12].default,i=jt(t,n,n[13],Pu);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r&8193)&&qt(i,t,s,s[13],e?Xt(t,s[13],r,FM):Yt(s[13]),Pu)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function GM(n){let e,t;return e=new wl({props:{object:n[0],$$slots:{default:[HM]},$$scope:{ctx:n}}}),{c(){$e(e.$$.fragment)},m(i,s){Ke(e,i,s),t=!0},p(i,s){const r={};s&1&&(r.object=i[0]),s&8193&&(r.$$scope={dirty:s,ctx:i}),e.$set(r)},i(i){t||(de(e.$$.fragment,i),t=!0)},o(i){ye(e.$$.fragment,i),t=!1},d(i){Qe(e,i)}}}function HM(n){let e;const t=n[12].default,i=jt(t,n,n[13],Lu);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r&8193)&&qt(i,t,s,s[13],e?Xt(t,s[13],r,zM):Yt(s[13]),Lu)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function VM(n){let e=n[4](n[0]),t,i,s,r,o,a,l=e&&Ru(n);const c=[GM,BM],f=[];function h(u,p){return p&1&&(i=null),i==null&&(i=!!u[3](u[0])),i?0:1}return s=h(n,-1),r=f[s]=c[s](n),{c(){l&&l.c(),t=j(),r.c(),o=ri()},m(u,p){l&&l.m(u,p),ve(u,t,p),f[s].m(u,p),ve(u,o,p),a=!0},p(u,[p]){p&1&&(e=u[4](u[0])),e?l?(l.p(u,p),p&1&&de(l,1)):(l=Ru(u),l.c(),de(l,1),l.m(t.parentNode,t)):l&&(dn(),ye(l,1,1,()=>{l=null}),pn());let g=s;s=h(u,p),s===g?f[s].p(u,p):(dn(),ye(f[g],1,1,()=>{f[g]=null}),pn(),r=f[s],r?r.p(u,p):(r=f[s]=c[s](u),r.c()),de(r,1),r.m(o.parentNode,o))},i(u){a||(de(l),de(r),a=!0)},o(u){ye(l),ye(r),a=!1},d(u){l&&l.d(u),u&&ge(t),f[s].d(u),u&&ge(o)}}}function WM(n,e,t){const i=["type","args","attach","manual","makeDefault","dispose","ref"];let s=fo(e,i),r,{$$slots:o={},$$scope:a}=e,{type:l}=e,{args:c=void 0}=e,{attach:f=void 0}=e,{manual:h=void 0}=e,{makeDefault:u=void 0}=e,{dispose:p=void 0}=e;const g=ii("threlte-hierarchical-parent-context");Xe(n,g,b=>t(11,r=b));const _=b=>typeof b=="function"&&/^\s*class\s+/.test(b.toString()),m=b=>Array.isArray(b);let{ref:d=_(l)&&m(c)?new l(...c):_(l)?new l:l}=e,v=!1;const y=it(d);Hn("threlte-hierarchical-parent-context",y);const M=OM(),E=DM(),A=PM(),T=IM(),x=b=>!!b.isObject3D,w=b=>b.dispose!==void 0;return n.$$set=b=>{e=Et(Et({},e),mn(b)),t(21,s=fo(e,i)),"type"in b&&t(5,l=b.type),"args"in b&&t(6,c=b.args),"attach"in b&&t(7,f=b.attach),"manual"in b&&t(8,h=b.manual),"makeDefault"in b&&t(9,u=b.makeDefault),"dispose"in b&&t(1,p=b.dispose),"ref"in b&&t(0,d=b.ref),"$$scope"in b&&t(13,a=b.$$scope)},n.$$.update=()=>{n.$$.dirty&1120&&(v?t(0,d=_(l)&&m(c)?new l(...c):_(l)?new l:l):t(10,v=!0)),n.$$.dirty&1&&y.set(d),M.updateProps(d,s,{manualCamera:h}),n.$$.dirty&257&&E.update(d,h),n.$$.dirty&513&&E.makeDefaultCamera(d,u),n.$$.dirty&2177&&A.update(d,r,f),n.$$.dirty&1&&T.updateRef(d)},[d,p,g,x,w,l,c,f,h,u,v,r,o,a]}class jM extends bt{constructor(e){super(),vt(this,e,WM,VM,mt,{type:5,args:6,attach:7,manual:8,makeDefault:9,dispose:1,ref:0})}}function XM(n){return console.error("The component <T> can only be used in conjunction with the custom preprocessor."),[]}class Du extends bt{constructor(e){super(),vt(this,e,XM,null,mt,{})}}new Proxy(Du,{get(n,e){return n[e]||Du}});_M(lu,()=>new lu(od));function xd(n){const e=n-1;return e*e*e+1}function kn(n){return--n*n*n*n*n+1}function Ci(n,{delay:e=0,duration:t=400,easing:i=xd,x:s=0,y:r=0,opacity:o=0}={}){const a=getComputedStyle(n),l=+a.opacity,c=a.transform==="none"?"":a.transform,f=l*(1-o),[h,u]=Pl(s),[p,g]=Pl(r);return{delay:e,duration:t,easing:i,css:(_,m)=>`
			transform: ${c} translate(${(1-_)*h}${u}, ${(1-_)*p}${g});
			opacity: ${l-f*m}`}}function yo(n,{delay:e=0,duration:t=400,easing:i=xd,start:s=0,opacity:r=0}={}){const o=getComputedStyle(n),a=+o.opacity,l=o.transform==="none"?"":o.transform,c=1-s,f=a*(1-r);return{delay:e,duration:t,easing:i,css:(h,u)=>`
			transform: ${l} scale(${1-c*u});
			opacity: ${a-f*u}
		`}}function Iu(n,e,t){const i=n.slice();return i[23]=e[t],i}const qM=n=>({item:n&16}),ku=n=>({item:n[23].data});function YM(n){let e;return{c(){e=ce("Missing template")},m(t,i){ve(t,e,i)},d(t){t&&ge(e)}}}function Uu(n,e){let t,i,s;const r=e[15].default,o=jt(r,e,e[14],ku),a=o||YM();return{key:n,first:null,c(){t=N("svelte-virtual-list-row"),a&&a.c(),i=j(),Ps(t,"class","svelte-yxjftk"),this.first=t},m(l,c){ve(l,t,c),a&&a.m(t,null),S(t,i),s=!0},p(l,c){e=l,o&&o.p&&(!s||c&16400)&&qt(o,r,e,e[14],s?Xt(r,e[14],c,qM):Yt(e[14]),ku)},i(l){s||(de(a,l),s=!0)},o(l){ye(a,l),s=!1},d(l){l&&ge(t),a&&a.d(l)}}}function ZM(n){let e,t,i=[],s=new Map,r,o,a,l,c=n[4];const f=h=>h[23].index;for(let h=0;h<c.length;h+=1){let u=Iu(n,c,h),p=f(u);s.set(p,i[h]=Uu(p,u))}return{c(){e=N("svelte-virtual-list-viewport"),t=N("svelte-virtual-list-contents");for(let h=0;h<i.length;h+=1)i[h].c();Le(t,"padding-top",n[5]+"px"),Le(t,"padding-bottom",n[6]+"px"),Ps(t,"class","svelte-yxjftk"),Le(e,"height",n[0]),Ps(e,"class","svelte-yxjftk"),Ln(()=>n[18].call(e))},m(h,u){ve(h,e,u),S(e,t);for(let p=0;p<i.length;p+=1)i[p]&&i[p].m(t,null);n[16](t),n[17](e),r=Od(e,n[18].bind(e)),o=!0,a||(l=Se(e,"scroll",n[7]),a=!0)},p(h,[u]){u&16400&&(c=h[4],dn(),i=jd(i,u,f,1,h,c,s,t,Wd,Uu,null,Iu),pn()),(!o||u&32)&&Le(t,"padding-top",h[5]+"px"),(!o||u&64)&&Le(t,"padding-bottom",h[6]+"px"),(!o||u&1)&&Le(e,"height",h[0])},i(h){if(!o){for(let u=0;u<c.length;u+=1)de(i[u]);o=!0}},o(h){for(let u=0;u<i.length;u+=1)ye(i[u]);o=!1},d(h){h&&ge(e);for(let u=0;u<i.length;u+=1)i[u].d();n[16](null),n[17](null),r(),a=!1,l()}}}function KM(n,e,t){let{$$slots:i={},$$scope:s}=e,{items:r}=e,{height:o="100%"}=e,{itemHeight:a=void 0}=e,{start:l=0}=e,{end:c=0}=e,f=[],h,u,p,g=0,_,m,d=0,v=0,y;async function M(b,D,U){b.length<l&&await A(b.length-1,{behavior:"auto"});const{scrollTop:O}=u;await Ji();let V=d-O,q=l;for(;V<D&&q<b.length;){let B=h[q-l];B||(t(9,c=q+1),await Ji(),B=h[q-l]),V+=f[q]=U||B.offsetHeight,q+=1}t(9,c=q);const k=b.length-c;y=(d+V)/c,t(6,v=k*y),f.length=b.length}async function E(){const{scrollTop:b}=u;for(let O=0;O<h.length;O+=1)f[l+O]=a||h[O].offsetHeight;let D=0,U=0;for(;D<r.length;){const O=f[D]||y;if(U+O>b){t(8,l=D),t(5,d=U);break}U+=O,D+=1}for(;D<r.length&&(U+=f[D]||y,D+=1,!(U>b+g)););t(9,c=D);const P=r.length-c;for(y=U/c;D<r.length;)f[D++]=y;t(6,v=P*y)}async function A(b,D){const{scrollTop:U,scrollHeight:P}=u,q=(b-l)*(a||y);D={left:0,top:U+q,behavior:"auto",...D},u.scrollTo(D)}So(()=>{h=p.getElementsByTagName("svelte-virtual-list-row"),t(13,m=!0)});function T(b){Xn[b?"unshift":"push"](()=>{p=b,t(3,p)})}function x(b){Xn[b?"unshift":"push"](()=>{u=b,t(2,u)})}function w(){g=this.offsetHeight,t(1,g)}return n.$$set=b=>{"items"in b&&t(10,r=b.items),"height"in b&&t(0,o=b.height),"itemHeight"in b&&t(11,a=b.itemHeight),"start"in b&&t(8,l=b.start),"end"in b&&t(9,c=b.end),"$$scope"in b&&t(14,s=b.$$scope)},n.$$.update=()=>{n.$$.dirty&1792&&t(4,_=r.slice(l,c).map((b,D)=>({index:D+l,data:b}))),n.$$.dirty&11266&&m&&M(r,g,a)},[o,g,u,p,_,d,v,E,l,c,r,a,A,m,s,i,T,x,w]}class Ed extends bt{constructor(e){super(),vt(this,e,KM,ZM,mt,{items:10,height:0,itemHeight:11,start:8,end:9,scrollToIndex:12})}get scrollToIndex(){return this.$$.ctx[12]}}/**
 * @license lucide-svelte v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Nu=QM;function Ou(n,e,t){const i=n.slice();return i[11]=e[t][0],i[12]=e[t][1],i}function Ra(n){let e,t=[n[12]],i={};for(let s=0;s<t.length;s+=1)i=Et(i,t[s]);return{c(){e=qf(n[11]),ho(e,i)},m(s,r){ve(s,e,r)},p(s,r){ho(e,i=ki(t,[r&32&&s[12]]))},d(s){s&&ge(e)}}}function Fu(n){let e=n[11],t,i=n[11]&&Ra(n);return{c(){i&&i.c(),t=ri()},m(s,r){i&&i.m(s,r),ve(s,t,r)},p(s,r){s[11]?e?mt(e,s[11])?(i.d(1),i=Ra(s),e=s[11],i.c(),i.m(t.parentNode,t)):i.p(s,r):(i=Ra(s),e=s[11],i.c(),i.m(t.parentNode,t)):e&&(i.d(1),i=null,e=s[11])},d(s){s&&ge(t),i&&i.d(s)}}}function JM(n){let e,t,i,s,r,o=n[5],a=[];for(let u=0;u<o.length;u+=1)a[u]=Fu(Ou(n,o,u));const l=n[10].default,c=jt(l,n,n[9],null);let f=[Nu,n[7],{width:n[2]},{height:n[2]},{stroke:n[1]},{"stroke-width":i=n[4]?Number(n[3])*24/Number(n[2]):n[3]},{class:s=n[6]("lucide-icon","lucide",n[0]?`lucide-${n[0]}`:"",n[8].class)}],h={};for(let u=0;u<f.length;u+=1)h=Et(h,f[u]);return{c(){e=qf("svg");for(let u=0;u<a.length;u+=1)a[u].c();t=ri(),c&&c.c(),ho(e,h)},m(u,p){ve(u,e,p);for(let g=0;g<a.length;g+=1)a[g]&&a[g].m(e,null);S(e,t),c&&c.m(e,null),r=!0},p(u,[p]){if(p&32){o=u[5];let g;for(g=0;g<o.length;g+=1){const _=Ou(u,o,g);a[g]?a[g].p(_,p):(a[g]=Fu(_),a[g].c(),a[g].m(e,t))}for(;g<a.length;g+=1)a[g].d(1);a.length=o.length}c&&c.p&&(!r||p&512)&&qt(c,l,u,u[9],r?Xt(l,u[9],p,null):Yt(u[9]),null),ho(e,h=ki(f,[Nu,p&128&&u[7],(!r||p&4)&&{width:u[2]},(!r||p&4)&&{height:u[2]},(!r||p&2)&&{stroke:u[1]},(!r||p&28&&i!==(i=u[4]?Number(u[3])*24/Number(u[2]):u[3]))&&{"stroke-width":i},(!r||p&257&&s!==(s=u[6]("lucide-icon","lucide",u[0]?`lucide-${u[0]}`:"",u[8].class)))&&{class:s}]))},i(u){r||(de(c,u),r=!0)},o(u){ye(c,u),r=!1},d(u){u&&ge(e),si(a,u),c&&c.d(u)}}}function $M(n,e,t){const i=["name","color","size","strokeWidth","absoluteStrokeWidth","iconNode"];let s=fo(e,i),{$$slots:r={},$$scope:o}=e,{name:a=void 0}=e,{color:l="currentColor"}=e,{size:c=24}=e,{strokeWidth:f=2}=e,{absoluteStrokeWidth:h=!1}=e,{iconNode:u=[]}=e;const p=(...g)=>g.filter((_,m,d)=>Boolean(_)&&d.indexOf(_)===m).join(" ");return n.$$set=g=>{t(8,e=Et(Et({},e),mn(g))),t(7,s=fo(e,i)),"name"in g&&t(0,a=g.name),"color"in g&&t(1,l=g.color),"size"in g&&t(2,c=g.size),"strokeWidth"in g&&t(3,f=g.strokeWidth),"absoluteStrokeWidth"in g&&t(4,h=g.absoluteStrokeWidth),"iconNode"in g&&t(5,u=g.iconNode),"$$scope"in g&&t(9,o=g.$$scope)},e=mn(e),[a,l,c,f,h,u,p,s,e,o,r]}class ey extends bt{constructor(e){super(),vt(this,e,$M,JM,mt,{name:0,color:1,size:2,strokeWidth:3,absoluteStrokeWidth:4,iconNode:5})}}var er=ey;function ty(n){let e;const t=n[2].default,i=jt(t,n,n[3],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r&8)&&qt(i,t,s,s[3],e?Xt(t,s[3],r,null):Yt(s[3]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function ny(n){let e,t;const i=[{name:"earth"},n[1],{iconNode:n[0]}];let s={$$slots:{default:[ty]},$$scope:{ctx:n}};for(let r=0;r<i.length;r+=1)s=Et(s,i[r]);return e=new er({props:s}),{c(){$e(e.$$.fragment)},m(r,o){Ke(e,r,o),t=!0},p(r,[o]){const a=o&3?ki(i,[i[0],o&2&&Ws(r[1]),o&1&&{iconNode:r[0]}]):{};o&8&&(a.$$scope={dirty:o,ctx:r}),e.$set(a)},i(r){t||(de(e.$$.fragment,r),t=!0)},o(r){ye(e.$$.fragment,r),t=!1},d(r){Qe(e,r)}}}function iy(n,e,t){let{$$slots:i={},$$scope:s}=e;const r=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]];return n.$$set=o=>{t(1,e=Et(Et({},e),mn(o))),"$$scope"in o&&t(3,s=o.$$scope)},e=mn(e),[r,e,i,s]}class sy extends bt{constructor(e){super(),vt(this,e,iy,ny,mt,{})}}var ry=sy;function oy(n){let e;const t=n[2].default,i=jt(t,n,n[3],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r&8)&&qt(i,t,s,s[3],e?Xt(t,s[3],r,null):Yt(s[3]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function ay(n){let e,t;const i=[{name:"info"},n[1],{iconNode:n[0]}];let s={$$slots:{default:[oy]},$$scope:{ctx:n}};for(let r=0;r<i.length;r+=1)s=Et(s,i[r]);return e=new er({props:s}),{c(){$e(e.$$.fragment)},m(r,o){Ke(e,r,o),t=!0},p(r,[o]){const a=o&3?ki(i,[i[0],o&2&&Ws(r[1]),o&1&&{iconNode:r[0]}]):{};o&8&&(a.$$scope={dirty:o,ctx:r}),e.$set(a)},i(r){t||(de(e.$$.fragment,r),t=!0)},o(r){ye(e.$$.fragment,r),t=!1},d(r){Qe(e,r)}}}function ly(n,e,t){let{$$slots:i={},$$scope:s}=e;const r=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];return n.$$set=o=>{t(1,e=Et(Et({},e),mn(o))),"$$scope"in o&&t(3,s=o.$$scope)},e=mn(e),[r,e,i,s]}class cy extends bt{constructor(e){super(),vt(this,e,ly,ay,mt,{})}}var uy=cy;function fy(n){let e;const t=n[2].default,i=jt(t,n,n[3],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r&8)&&qt(i,t,s,s[3],e?Xt(t,s[3],r,null):Yt(s[3]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function hy(n){let e,t;const i=[{name:"magnet"},n[1],{iconNode:n[0]}];let s={$$slots:{default:[fy]},$$scope:{ctx:n}};for(let r=0;r<i.length;r+=1)s=Et(s,i[r]);return e=new er({props:s}),{c(){$e(e.$$.fragment)},m(r,o){Ke(e,r,o),t=!0},p(r,[o]){const a=o&3?ki(i,[i[0],o&2&&Ws(r[1]),o&1&&{iconNode:r[0]}]):{};o&8&&(a.$$scope={dirty:o,ctx:r}),e.$set(a)},i(r){t||(de(e.$$.fragment,r),t=!0)},o(r){ye(e.$$.fragment,r),t=!1},d(r){Qe(e,r)}}}function dy(n,e,t){let{$$slots:i={},$$scope:s}=e;const r=[["path",{d:"m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15"}],["path",{d:"m5 8 4 4"}],["path",{d:"m12 15 4 4"}]];return n.$$set=o=>{t(1,e=Et(Et({},e),mn(o))),"$$scope"in o&&t(3,s=o.$$scope)},e=mn(e),[r,e,i,s]}class py extends bt{constructor(e){super(),vt(this,e,dy,hy,mt,{})}}var my=py;function gy(n){let e;const t=n[2].default,i=jt(t,n,n[3],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r&8)&&qt(i,t,s,s[3],e?Xt(t,s[3],r,null):Yt(s[3]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function _y(n){let e,t;const i=[{name:"move-3d"},n[1],{iconNode:n[0]}];let s={$$slots:{default:[gy]},$$scope:{ctx:n}};for(let r=0;r<i.length;r+=1)s=Et(s,i[r]);return e=new er({props:s}),{c(){$e(e.$$.fragment)},m(r,o){Ke(e,r,o),t=!0},p(r,[o]){const a=o&3?ki(i,[i[0],o&2&&Ws(r[1]),o&1&&{iconNode:r[0]}]):{};o&8&&(a.$$scope={dirty:o,ctx:r}),e.$set(a)},i(r){t||(de(e.$$.fragment,r),t=!0)},o(r){ye(e.$$.fragment,r),t=!1},d(r){Qe(e,r)}}}function vy(n,e,t){let{$$slots:i={},$$scope:s}=e;const r=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];return n.$$set=o=>{t(1,e=Et(Et({},e),mn(o))),"$$scope"in o&&t(3,s=o.$$scope)},e=mn(e),[r,e,i,s]}class by extends bt{constructor(e){super(),vt(this,e,vy,_y,mt,{})}}var My=by;function yy(n){let e;const t=n[2].default,i=jt(t,n,n[3],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r&8)&&qt(i,t,s,s[3],e?Xt(t,s[3],r,null):Yt(s[3]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function Sy(n){let e,t;const i=[{name:"move"},n[1],{iconNode:n[0]}];let s={$$slots:{default:[yy]},$$scope:{ctx:n}};for(let r=0;r<i.length;r+=1)s=Et(s,i[r]);return e=new er({props:s}),{c(){$e(e.$$.fragment)},m(r,o){Ke(e,r,o),t=!0},p(r,[o]){const a=o&3?ki(i,[i[0],o&2&&Ws(r[1]),o&1&&{iconNode:r[0]}]):{};o&8&&(a.$$scope={dirty:o,ctx:r}),e.$set(a)},i(r){t||(de(e.$$.fragment,r),t=!0)},o(r){ye(e.$$.fragment,r),t=!1},d(r){Qe(e,r)}}}function wy(n,e,t){let{$$slots:i={},$$scope:s}=e;const r=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];return n.$$set=o=>{t(1,e=Et(Et({},e),mn(o))),"$$scope"in o&&t(3,s=o.$$scope)},e=mn(e),[r,e,i,s]}class xy extends bt{constructor(e){super(),vt(this,e,wy,Sy,mt,{})}}var Ey=xy;function Ay(n){let e;const t=n[2].default,i=jt(t,n,n[3],null);return{c(){i&&i.c()},m(s,r){i&&i.m(s,r),e=!0},p(s,r){i&&i.p&&(!e||r&8)&&qt(i,t,s,s[3],e?Xt(t,s[3],r,null):Yt(s[3]),null)},i(s){e||(de(i,s),e=!0)},o(s){ye(i,s),e=!1},d(s){i&&i.d(s)}}}function Ty(n){let e,t;const i=[{name:"rotate-3d"},n[1],{iconNode:n[0]}];let s={$$slots:{default:[Ay]},$$scope:{ctx:n}};for(let r=0;r<i.length;r+=1)s=Et(s,i[r]);return e=new er({props:s}),{c(){$e(e.$$.fragment)},m(r,o){Ke(e,r,o),t=!0},p(r,[o]){const a=o&3?ki(i,[i[0],o&2&&Ws(r[1]),o&1&&{iconNode:r[0]}]):{};o&8&&(a.$$scope={dirty:o,ctx:r}),e.$set(a)},i(r){t||(de(e.$$.fragment,r),t=!0)},o(r){ye(e.$$.fragment,r),t=!1},d(r){Qe(e,r)}}}function Cy(n,e,t){let{$$slots:i={},$$scope:s}=e;const r=[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]];return n.$$set=o=>{t(1,e=Et(Et({},e),mn(o))),"$$scope"in o&&t(3,s=o.$$scope)},e=mn(e),[r,e,i,s]}class Py extends bt{constructor(e){super(),vt(this,e,Cy,Ty,mt,{})}}var Ly=Py;function cr(n){return{x:n.x,y:n.z,z:-n.y}}function zu(n){return{x:n.x,y:-n.z,z:n.y}}function Bu(n,e,t){const i=n.slice();return i[1]=e[t],i}function Gu(n){let e,t,i=n[1].text+"",s,r,o,a=n[1].key+"",l,c;return{c(){e=N("div"),t=N("span"),s=ce(i),r=j(),o=N("div"),l=ce(a),c=j(),I(t,"class","txt svelte-lvgcq7"),I(o,"class","KeyButton svelte-lvgcq7"),I(e,"class","keyWrapper svelte-lvgcq7")},m(f,h){ve(f,e,h),S(e,t),S(t,s),S(e,r),S(e,o),S(o,l),S(e,c)},p(f,h){h&1&&i!==(i=f[1].text+"")&&me(s,i),h&1&&a!==(a=f[1].key+"")&&me(l,a)},d(f){f&&ge(e)}}}function Hu(n){let e,t=n[1].key&&Gu(n);return{c(){t&&t.c(),e=ri()},m(i,s){t&&t.m(i,s),ve(i,e,s)},p(i,s){i[1].key?t?t.p(i,s):(t=Gu(i),t.c(),t.m(e.parentNode,e)):t&&(t.d(1),t=null)},d(i){t&&t.d(i),i&&ge(e)}}}function Ry(n){let e,t,i,s=n[0],r=[];for(let o=0;o<s.length;o+=1)r[o]=Hu(Bu(n,s,o));return{c(){e=N("div");for(let o=0;o<r.length;o+=1)r[o].c();I(e,"class","wrapper svelte-lvgcq7")},m(o,a){ve(o,e,a);for(let l=0;l<r.length;l+=1)r[l]&&r[l].m(e,null);i=!0},p(o,[a]){if(n=o,a&1){s=n[0];let l;for(l=0;l<s.length;l+=1){const c=Bu(n,s,l);r[l]?r[l].p(c,a):(r[l]=Hu(c),r[l].c(),r[l].m(e,null))}for(;l<r.length;l+=1)r[l].d(1);r.length=s.length}},i(o){i||(Ln(()=>{!i||(t||(t=In(e,Ci,{duration:400,x:0,y:500,opacity:0,easing:kn},!0)),t.run(1))}),i=!0)},o(o){t||(t=In(e,Ci,{duration:400,x:0,y:500,opacity:0,easing:kn},!1)),t.run(0),i=!1},d(o){o&&ge(e),si(r,o),o&&t&&t.end()}}}function Dy(n,e,t){let{keys:i=[{key:"SPACE",text:"Freecam"},{key:"W",text:"Transform"},{key:"R",text:"Rotate"},{key:"L",text:"Local/World"}]}=e;return n.$$set=s=>{"keys"in s&&t(0,i=s.keys)},[i]}class Iy extends bt{constructor(e){super(),vt(this,e,Dy,Ry,mt,{keys:0})}}function Vu(n){let e,t;const i=n[9].default,s=jt(i,n,n[8],null);return{c(){e=N("div"),s&&s.c(),I(e,"class","tooltip svelte-139w4n2"),Le(e,"top",n[1]+"px"),Le(e,"left",n[2]+"px"),Le(e,"transform","translateX(-50%)")},m(r,o){ve(r,e,o),s&&s.m(e,null),t=!0},p(r,o){s&&s.p&&(!t||o&256)&&qt(s,i,r,r[8],t?Xt(i,r[8],o,null):Yt(r[8]),null),(!t||o&2)&&Le(e,"top",r[1]+"px"),(!t||o&4)&&Le(e,"left",r[2]+"px")},i(r){t||(de(s,r),t=!0)},o(r){ye(s,r),t=!1},d(r){r&&ge(e),s&&s.d(r)}}}function ky(n){let e,t,i,s,r=n[0]&&Vu(n);return{c(){e=N("div"),r&&r.c(),I(e,"class","placement svelte-139w4n2")},m(o,a){ve(o,e,a),r&&r.m(e,null),n[10](e),t=!0,i||(s=[Se(e,"mouseenter",n[4]),Se(e,"mouseleave",n[5])],i=!0)},p(o,[a]){o[0]?r?(r.p(o,a),a&1&&de(r,1)):(r=Vu(o),r.c(),de(r,1),r.m(e,null)):r&&(dn(),ye(r,1,1,()=>{r=null}),pn())},i(o){t||(de(r),t=!0)},o(o){ye(r),t=!1},d(o){o&&ge(e),r&&r.d(),n[10](null),i=!1,Lt(s)}}}function Uy(n,e,t){let{$$slots:i={},$$scope:s}=e,r=!1,o,a,l,c,{placement:f="top"}=e,{timeout:h=0}=e;function u(){o=setTimeout(()=>{if(c){const _=c.getBoundingClientRect();f=="top"?t(1,a=_.top+window.scrollY-_.height-10):t(1,a=_.top+window.scrollY+_.height+10);const m=c.parentElement.offsetWidth;t(2,l=_.left+m/2),t(0,r=!0)}},h)}function p(){clearTimeout(o),t(0,r=!1)}function g(_){Xn[_?"unshift":"push"](()=>{c=_,t(3,c)})}return n.$$set=_=>{"placement"in _&&t(6,f=_.placement),"timeout"in _&&t(7,h=_.timeout),"$$scope"in _&&t(8,s=_.$$scope)},[r,a,l,c,u,p,f,h,s,i,g]}class Ti extends bt{constructor(e){super(),vt(this,e,Uy,ky,mt,{placement:6,timeout:7})}}function Wu(n,e,t){const i=n.slice();return i[110]=e[t],i}function ju(n,e,t){const i=n.slice();return i[110]=e[t],i}function Xu(n,e,t){const i=n.slice();return i[110]=e[t],i}function qu(n,e,t){const i=n.slice();return i[118]=e[t],i}function Yu(n,e,t){const i=n.slice();return i[121]=e[t],i[123]=t,i}function Zu(n){let e,t,i,s,r,o,a,l,c,f,h=n[28].shopping+"",u,p,g,_,m=n[28].editor+"",d,v,y,M,E=n[28].categories+"",A,T,x,w,b,D=n[28].items+"",U,P,O,V,q,k,B,Y,W,fe,Z,z,X,ie=n[20]>0&&Ku(n);t=new Iy({props:{keys:[!n[18]&&!n[22]&&{key:n[29].rmb,text:n[28].freecam},!n[18]&&!n[22]&&n[9]&&{key:n[29].g,text:n[28].ground},!n[18]&&!n[22]&&n[9]&&{key:n[29].scroll,text:n[28].snapRotate},!n[18]&&!n[22]&&n[9]&&{key:n[29].backspace,text:n[28].removeItem},!n[18]&&!n[22]&&{key:n[29].enter,text:n[28].saveChanges},n[18]&&!n[22]&&{key:n[29].q,text:n[28].moveUp},n[18]&&!n[22]&&{key:n[29].e,text:n[28].moveDown},n[22]&&{key:n[29].c,text:n[28].copy},n[22]&&{key:n[29].v,text:n[28].paste},n[22]&&{key:n[29].d,text:n[28].duplicate}]}});let te=n[9]&&Qu(n),F=n[34],pe=[];for(let _e=0;_e<F.length;_e+=1)pe[_e]=nf(qu(n,F,_e));const Te=_e=>ye(pe[_e],1,1,()=>{pe[_e]=null}),ae=[qy,Xy],oe=[];function Re(_e,be){return _e[0]=="shopping"?0:_e[0]=="editor"?1:-1}~(k=Re(n))&&(B=oe[k]=ae[k](n));let he=n[12]&&ff(n),Ce=n[9]&&n[27]=="shopping"&&(n[25]&&n[25].options||n[24]&&n[24].options)&&df(n);return{c(){ie&&ie.c(),e=j(),$e(t.$$.fragment),i=j(),te&&te.c(),s=j(),r=N("div"),a=j(),l=N("div"),c=N("div"),f=N("button"),u=ce(h),g=j(),_=N("button"),d=ce(m),y=j(),M=N("div"),A=ce(E),T=j(),x=N("div");for(let _e=0;_e<pe.length;_e+=1)pe[_e].c();w=j(),b=N("div"),U=ce(D),P=j(),O=N("input"),V=j(),q=N("div"),B&&B.c(),Y=j(),he&&he.c(),W=j(),Ce&&Ce.c(),I(r,"class","background svelte-1ek4tmf"),I(f,"class",p="sectionButton "+(n[0]=="shopping"&&"selectedButton2")+" svelte-1ek4tmf"),I(_,"class",v="sectionButton "+(n[0]=="editor"&&"selectedButton2")+" svelte-1ek4tmf"),Le(_,"right","0vh"),I(c,"class","sectionWrapper svelte-1ek4tmf"),I(M,"class","desc svelte-1ek4tmf"),I(x,"class","categoryGrid svelte-1ek4tmf"),I(b,"class","desc svelte-1ek4tmf"),I(O,"class","searchBox svelte-1ek4tmf"),I(O,"placeholder","Search..."),I(q,"class","furnitureList svelte-1ek4tmf"),I(l,"class","wrapper svelte-1ek4tmf")},m(_e,be){ie&&ie.m(_e,be),ve(_e,e,be),Ke(t,_e,be),ve(_e,i,be),te&&te.m(_e,be),ve(_e,s,be),ve(_e,r,be),ve(_e,a,be),ve(_e,l,be),S(l,c),S(c,f),S(f,u),S(c,g),S(c,_),S(_,d),S(l,y),S(l,M),S(M,A),S(l,T),S(l,x);for(let Oe=0;Oe<pe.length;Oe+=1)pe[Oe]&&pe[Oe].m(x,null);S(l,w),S(l,b),S(b,U),S(l,P),S(l,O),bn(O,n[2]),S(l,V),S(l,q),~k&&oe[k].m(q,null),S(l,Y),he&&he.m(l,null),S(l,W),Ce&&Ce.m(l,null),Z=!0,z||(X=[Se(f,"click",n[93]),Se(_,"click",n[94]),Se(O,"input",n[96]),Se(O,"focus",n[97]),Se(O,"blur",n[98])],z=!0)},p(_e,be){n=_e,n[20]>0?ie?ie.p(n,be):(ie=Ku(n),ie.c(),ie.m(e.parentNode,e)):ie&&(ie.d(1),ie=null);const Oe={};if(be[0]&809763328&&(Oe.keys=[!n[18]&&!n[22]&&{key:n[29].rmb,text:n[28].freecam},!n[18]&&!n[22]&&n[9]&&{key:n[29].g,text:n[28].ground},!n[18]&&!n[22]&&n[9]&&{key:n[29].scroll,text:n[28].snapRotate},!n[18]&&!n[22]&&n[9]&&{key:n[29].backspace,text:n[28].removeItem},!n[18]&&!n[22]&&{key:n[29].enter,text:n[28].saveChanges},n[18]&&!n[22]&&{key:n[29].q,text:n[28].moveUp},n[18]&&!n[22]&&{key:n[29].e,text:n[28].moveDown},n[22]&&{key:n[29].c,text:n[28].copy},n[22]&&{key:n[29].v,text:n[28].paste},n[22]&&{key:n[29].d,text:n[28].duplicate}]),t.$set(Oe),n[9]?te?(te.p(n,be),be[0]&512&&de(te,1)):(te=Qu(n),te.c(),de(te,1),te.m(s.parentNode,s)):te&&(dn(),ye(te,1,1,()=>{te=null}),pn()),(!Z||be[0]&268435456)&&h!==(h=n[28].shopping+"")&&me(u,h),(!Z||be[0]&1&&p!==(p="sectionButton "+(n[0]=="shopping"&&"selectedButton2")+" svelte-1ek4tmf"))&&I(f,"class",p),(!Z||be[0]&268435456)&&m!==(m=n[28].editor+"")&&me(d,m),(!Z||be[0]&1&&v!==(v="sectionButton "+(n[0]=="editor"&&"selectedButton2")+" svelte-1ek4tmf"))&&I(_,"class",v),(!Z||be[0]&268435456)&&E!==(E=n[28].categories+"")&&me(A,E),be[0]&2|be[1]&24){F=n[34];let ze;for(ze=0;ze<F.length;ze+=1){const qe=qu(n,F,ze);pe[ze]?(pe[ze].p(qe,be),de(pe[ze],1)):(pe[ze]=nf(qe),pe[ze].c(),de(pe[ze],1),pe[ze].m(x,null))}for(dn(),ze=F.length;ze<pe.length;ze+=1)Te(ze);pn()}(!Z||be[0]&268435456)&&D!==(D=n[28].items+"")&&me(U,D),be[0]&4&&O.value!==n[2]&&bn(O,n[2]);let je=k;k=Re(n),k===je?~k&&oe[k].p(n,be):(B&&(dn(),ye(oe[je],1,1,()=>{oe[je]=null}),pn()),~k?(B=oe[k],B?B.p(n,be):(B=oe[k]=ae[k](n),B.c()),de(B,1),B.m(q,null)):B=null),n[12]?he?he.p(n,be):(he=ff(n),he.c(),he.m(l,W)):he&&(he.d(1),he=null),n[9]&&n[27]=="shopping"&&(n[25]&&n[25].options||n[24]&&n[24].options)?Ce?Ce.p(n,be):(Ce=df(n),Ce.c(),Ce.m(l,null)):Ce&&(Ce.d(1),Ce=null)},i(_e){if(!Z){de(t.$$.fragment,_e),de(te),Ln(()=>{!Z||(o||(o=In(r,Ci,{duration:400,x:-500,y:0,opacity:0,easing:kn},!0)),o.run(1))});for(let be=0;be<F.length;be+=1)de(pe[be]);de(B),Ln(()=>{!Z||(fe||(fe=In(l,Ci,{duration:400,x:-500,y:0,opacity:0,easing:kn},!0)),fe.run(1))}),Z=!0}},o(_e){ye(t.$$.fragment,_e),ye(te),o||(o=In(r,Ci,{duration:400,x:-500,y:0,opacity:0,easing:kn},!1)),o.run(0),pe=pe.filter(Boolean);for(let be=0;be<pe.length;be+=1)ye(pe[be]);ye(B),fe||(fe=In(l,Ci,{duration:400,x:-500,y:0,opacity:0,easing:kn},!1)),fe.run(0),Z=!1},d(_e){ie&&ie.d(_e),_e&&ge(e),Qe(t,_e),_e&&ge(i),te&&te.d(_e),_e&&ge(s),_e&&ge(r),_e&&o&&o.end(),_e&&ge(a),_e&&ge(l),si(pe,_e),~k&&oe[k].d(),he&&he.d(),Ce&&Ce.d(),_e&&fe&&fe.end(),z=!1,Lt(X)}}}function Ku(n){let e,t=n[28].cart+"",i,s,r=n[44](n[20])+"",o;return{c(){e=N("div"),i=ce(t),s=j(),o=ce(r),I(e,"class","cartCost svelte-1ek4tmf")},m(a,l){ve(a,e,l),S(e,i),S(e,s),S(e,o)},p(a,l){l[0]&268435456&&t!==(t=a[28].cart+"")&&me(i,t),l[0]&1048576&&r!==(r=a[44](a[20])+"")&&me(o,r)},d(a){a&&ge(e)}}}function Qu(n){let e,t,i,s,r,o,a,l,c,f,h=n[28].axis+"",u,p,g,_,m,d,v,y=n[29].e+"",M,E,A,T,x,w,b,D,U,P=n[29].r+"",O,V,q,k,B,Y,W,fe,Z=n[28].snap+"",z,X,ie,te,F,pe,Te,ae=n[28].info+"",oe,Re,he,Ce,_e,be,Oe,je;t=new Z2({props:{$$slots:{default:[Oy]},$$scope:{ctx:n}}});const ze=[zy,Fy],qe=[];function Ze(Q,se){return Q[16]=="local"?0:1}a=Ze(n),l=qe[a]=ze[a](n),_=new Ey({props:{size:"23",style:"margin:auto"}}),w=new Ly({props:{size:"23",style:"margin:auto"}}),Y=new my({props:{size:"23",style:"margin:auto"}}),F=new uy({props:{size:"23",style:"margin:auto"}});let L=n[11]&&Ju(n),C=n[10]&&$u(n);return{c(){e=N("div"),$e(t.$$.fragment),i=j(),s=N("div"),r=N("div"),o=N("button"),l.c(),c=j(),f=N("p"),u=ce(h),p=j(),g=N("button"),$e(_.$$.fragment),m=j(),d=N("p"),v=ce("( "),M=ce(y),E=ce(" )"),T=j(),x=N("button"),$e(w.$$.fragment),b=j(),D=N("p"),U=ce("( "),O=ce(P),V=ce(" )"),k=j(),B=N("button"),$e(Y.$$.fragment),W=j(),fe=N("p"),z=ce(Z),ie=j(),te=N("button"),$e(F.$$.fragment),pe=j(),Te=N("p"),oe=ce(ae),he=j(),L&&L.c(),Ce=j(),C&&C.c(),I(e,"class","modeler z-[0] absolute h-screen w-screen svelte-1ek4tmf"),Le(e,"position","absolute"),Le(e,"width","100%"),Le(e,"height","100%"),Le(e,"top","0vh"),Le(f,"margin-top","0.25vh"),I(f,"class","svelte-1ek4tmf"),I(o,"class","objButton svelte-1ek4tmf"),Le(d,"margin-top","0.25vh"),I(d,"class","svelte-1ek4tmf"),I(g,"class",A="objButton "+(n[15]=="translate"&&"objButtonSelected")+" svelte-1ek4tmf"),Le(D,"margin-top","0.25vh"),I(D,"class","svelte-1ek4tmf"),I(x,"class",q="objButton "+(n[15]=="rotate"&&"objButtonSelected")+" svelte-1ek4tmf"),Le(fe,"margin-top","0.25vh"),I(fe,"class","svelte-1ek4tmf"),I(B,"class",X="objButton "+(n[11]&&"objButtonSelected")+" svelte-1ek4tmf"),Le(Te,"margin-top","0.25vh"),I(Te,"class","svelte-1ek4tmf"),I(te,"class",Re="objButton "+(n[10]&&"objButtonSelected")+" svelte-1ek4tmf"),I(r,"class","objButtons svelte-1ek4tmf"),I(s,"class","rightWrapper svelte-1ek4tmf")},m(Q,se){ve(Q,e,se),Ke(t,e,null),ve(Q,i,se),ve(Q,s,se),S(s,r),S(r,o),qe[a].m(o,null),S(o,c),S(o,f),S(f,u),S(r,p),S(r,g),Ke(_,g,null),S(g,m),S(g,d),S(d,v),S(d,M),S(d,E),S(r,T),S(r,x),Ke(w,x,null),S(x,b),S(x,D),S(D,U),S(D,O),S(D,V),S(r,k),S(r,B),Ke(Y,B,null),S(B,W),S(B,fe),S(fe,z),S(r,ie),S(r,te),Ke(F,te,null),S(te,pe),S(te,Te),S(Te,oe),S(s,he),L&&L.m(s,null),S(s,Ce),C&&C.m(s,null),be=!0,Oe||(je=[Se(e,"wheel",n[56]),Se(o,"click",n[55]),Se(g,"click",n[63]),Se(x,"click",n[64]),Se(B,"click",n[65]),Se(te,"click",n[66])],Oe=!0)},p(Q,se){n=Q;const re={};se[0]&1073971256|se[1]&7|se[4]&1&&(re.$$scope={dirty:se,ctx:n}),t.$set(re);let Ee=a;a=Ze(n),a!==Ee&&(dn(),ye(qe[Ee],1,1,()=>{qe[Ee]=null}),pn(),l=qe[a],l||(l=qe[a]=ze[a](n),l.c()),de(l,1),l.m(o,c)),(!be||se[0]&268435456)&&h!==(h=n[28].axis+"")&&me(u,h),(!be||se[0]&536870912)&&y!==(y=n[29].e+"")&&me(M,y),(!be||se[0]&32768&&A!==(A="objButton "+(n[15]=="translate"&&"objButtonSelected")+" svelte-1ek4tmf"))&&I(g,"class",A),(!be||se[0]&536870912)&&P!==(P=n[29].r+"")&&me(O,P),(!be||se[0]&32768&&q!==(q="objButton "+(n[15]=="rotate"&&"objButtonSelected")+" svelte-1ek4tmf"))&&I(x,"class",q),(!be||se[0]&268435456)&&Z!==(Z=n[28].snap+"")&&me(z,Z),(!be||se[0]&2048&&X!==(X="objButton "+(n[11]&&"objButtonSelected")+" svelte-1ek4tmf"))&&I(B,"class",X),(!be||se[0]&268435456)&&ae!==(ae=n[28].info+"")&&me(oe,ae),(!be||se[0]&1024&&Re!==(Re="objButton "+(n[10]&&"objButtonSelected")+" svelte-1ek4tmf"))&&I(te,"class",Re),n[11]?L?L.p(n,se):(L=Ju(n),L.c(),L.m(s,Ce)):L&&(L.d(1),L=null),n[10]?C?(C.p(n,se),se[0]&1024&&de(C,1)):(C=$u(n),C.c(),de(C,1),C.m(s,null)):C&&(dn(),ye(C,1,1,()=>{C=null}),pn())},i(Q){be||(de(t.$$.fragment,Q),de(l),de(_.$$.fragment,Q),de(w.$$.fragment,Q),de(Y.$$.fragment,Q),de(F.$$.fragment,Q),de(C),Ln(()=>{!be||(_e||(_e=In(s,Ci,{duration:400,x:500,y:0,opacity:0,easing:kn},!0)),_e.run(1))}),be=!0)},o(Q){ye(t.$$.fragment,Q),ye(l),ye(_.$$.fragment,Q),ye(w.$$.fragment,Q),ye(Y.$$.fragment,Q),ye(F.$$.fragment,Q),ye(C),_e||(_e=In(s,Ci,{duration:400,x:500,y:0,opacity:0,easing:kn},!1)),_e.run(0),be=!1},d(Q){Q&&ge(e),Qe(t),Q&&ge(i),Q&&ge(s),qe[a].d(),Qe(_),Qe(w),Qe(Y),Qe(F),L&&L.d(),C&&C.d(),Q&&_e&&_e.end(),Oe=!1,Lt(je)}}}function Ny(n){let e,t;return e=new CM({props:{mode:n[15],translationSnap:n[32],rotationSnap:Qt.degToRad(n[33]),size:.5,space:n[16]}}),e.$on("objectChange",n[57]),e.$on("dragging-changed",n[61]),{c(){$e(e.$$.fragment)},m(i,s){Ke(e,i,s),t=!0},p(i,s){const r={};s[0]&32768&&(r.mode=i[15]),s[1]&2&&(r.translationSnap=i[32]),s[1]&4&&(r.rotationSnap=Qt.degToRad(i[33])),s[0]&65536&&(r.space=i[16]),e.$set(r)},i(i){t||(de(e.$$.fragment,i),t=!0)},o(i){ye(e.$$.fragment,i),t=!1},d(i){Qe(e,i)}}}function Oy(n){let e,t,i,s,r;e=new gM({props:{position:n[30],lookAt:n[31],fov:60}});function o(l){n[62](l)}let a={type:Ne,"position.x":n[4].x,"position.y":n[4].y,"position.z":n[4].z,quaternion:5,geometry:new kt(0,0,0),material:new r2,"rotation.x":n[5].x,"rotation.y":n[5].y,"rotation.z":n[5].z,$$slots:{default:[Ny]},$$scope:{ctx:n}};return n[3]!==void 0&&(a.ref=n[3]),i=new jM({props:a}),Xn.push(()=>Eo(i,"ref",o)),{c(){$e(e.$$.fragment),t=j(),$e(i.$$.fragment)},m(l,c){Ke(e,l,c),ve(l,t,c),Ke(i,l,c),r=!0},p(l,c){const f={};c[0]&1073741824&&(f.position=l[30]),c[1]&1&&(f.lookAt=l[31]),e.$set(f);const h={};c[0]&16&&(h["position.x"]=l[4].x),c[0]&16&&(h["position.y"]=l[4].y),c[0]&16&&(h["position.z"]=l[4].z),c[0]&32&&(h["rotation.x"]=l[5].x),c[0]&32&&(h["rotation.y"]=l[5].y),c[0]&32&&(h["rotation.z"]=l[5].z),c[0]&229376|c[1]&6|c[4]&1&&(h.$$scope={dirty:c,ctx:l}),!s&&c[0]&8&&(s=!0,h.ref=l[3],xo(()=>s=!1)),i.$set(h)},i(l){r||(de(e.$$.fragment,l),de(i.$$.fragment,l),r=!0)},o(l){ye(e.$$.fragment,l),ye(i.$$.fragment,l),r=!1},d(l){Qe(e,l),l&&ge(t),Qe(i,l)}}}function Fy(n){let e,t;return e=new ry({props:{size:"23",style:"margin:auto"}}),{c(){$e(e.$$.fragment)},m(i,s){Ke(e,i,s),t=!0},i(i){t||(de(e.$$.fragment,i),t=!0)},o(i){ye(e.$$.fragment,i),t=!1},d(i){Qe(e,i)}}}function zy(n){let e,t;return e=new My({props:{size:"23",style:"margin:auto"}}),{c(){$e(e.$$.fragment)},m(i,s){Ke(e,i,s),t=!0},i(i){t||(de(e.$$.fragment,i),t=!0)},o(i){ye(e.$$.fragment,i),t=!1},d(i){Qe(e,i)}}}function Ju(n){let e,t,i=n[28].position+"",s,r,o=n[28].snap+"",a,l,c,f,h,u,p,g,_=n[28].rotation+"",m,d,v=n[28].snap+"",y,M,E,A,T,x,w,b;return{c(){e=N("div"),t=N("div"),s=ce(i),r=j(),a=ce(o),l=j(),c=N("div"),f=N("input"),h=j(),u=N("input"),p=j(),g=N("div"),m=ce(_),d=j(),y=ce(v),M=j(),E=N("div"),A=N("input"),T=j(),x=N("input"),I(t,"class","desc svelte-1ek4tmf"),I(f,"type","range"),I(f,"class","rangeInput svelte-1ek4tmf"),I(f,"step","0.001"),I(f,"min","0.001"),I(f,"max","1"),I(u,"class","input svelte-1ek4tmf"),I(u,"min","0.01"),I(u,"max","1"),I(c,"class","inputsWrapper svelte-1ek4tmf"),I(g,"class","desc svelte-1ek4tmf"),I(A,"type","range"),I(A,"class","rangeInput svelte-1ek4tmf"),I(A,"min","1"),I(A,"max","90"),I(A,"step","1"),I(x,"class","input svelte-1ek4tmf"),I(x,"min","1"),I(x,"max","90"),I(E,"class","inputsWrapper svelte-1ek4tmf"),I(e,"class","objWrapper svelte-1ek4tmf")},m(D,U){ve(D,e,U),S(e,t),S(t,s),S(t,r),S(t,a),S(e,l),S(e,c),S(c,f),bn(f,n[32]),S(c,h),S(c,u),bn(u,n[32]),S(e,p),S(e,g),S(g,m),S(g,d),S(g,y),S(e,M),S(e,E),S(E,A),bn(A,n[33]),S(E,T),S(E,x),bn(x,n[33]),w||(b=[Se(f,"change",n[67]),Se(f,"input",n[67]),Se(u,"input",n[68]),Se(A,"change",n[69]),Se(A,"input",n[69]),Se(x,"input",n[70])],w=!0)},p(D,U){U[0]&268435456&&i!==(i=D[28].position+"")&&me(s,i),U[0]&268435456&&o!==(o=D[28].snap+"")&&me(a,o),U[1]&2&&bn(f,D[32]),U[1]&2&&u.value!==D[32]&&bn(u,D[32]),U[0]&268435456&&_!==(_=D[28].rotation+"")&&me(m,_),U[0]&268435456&&v!==(v=D[28].snap+"")&&me(y,v),U[1]&4&&bn(A,D[33]),U[1]&4&&x.value!==D[33]&&bn(x,D[33])},d(D){D&&ge(e),w=!1,Lt(b)}}}function $u(n){let e,t,i=n[28].position+"",s,r,o,a,l,c,f,h,u,p,g,_,m,d,v,y,M,E,A,T,x,w,b,D,U,P,O,V,q,k,B,Y,W,fe,Z,z,X,ie,te,F=n[28].rotation+"",pe,Te,ae,oe,Re,he,Ce,_e,be,Oe,je,ze,qe,Ze,L,C,Q,se,re,Ee,Fe,Ae,ee,xe,Pe,He,ke,Be,rt,st,Mt,H,ne,Me,Ie;f=new Ti({props:{$$slots:{default:[By]},$$scope:{ctx:n}}}),m=new Ti({props:{$$slots:{default:[Gy]},$$scope:{ctx:n}}}),E=new Ti({props:{$$slots:{default:[Hy]},$$scope:{ctx:n}}}),Ce=new Ti({props:{$$slots:{default:[Vy]},$$scope:{ctx:n}}}),ze=new Ti({props:{$$slots:{default:[Wy]},$$scope:{ctx:n}}});let Ue=n[21]&&ef(n);return{c(){e=N("div"),t=N("div"),s=ce(i),r=j(),o=N("div"),a=N("button"),l=N("i"),c=j(),$e(f.$$.fragment),h=j(),u=N("div"),p=N("button"),g=N("i"),_=j(),$e(m.$$.fragment),d=j(),v=N("button"),y=N("i"),M=j(),$e(E.$$.fragment),A=j(),T=N("div"),x=N("div"),w=N("div"),w.textContent="X",b=j(),D=N("input"),P=j(),O=N("div"),V=N("div"),V.textContent="Y",q=j(),k=N("input"),Y=j(),W=N("div"),fe=N("div"),fe.textContent="Z",Z=j(),z=N("input"),ie=j(),te=N("div"),pe=ce(F),Te=j(),ae=N("div"),oe=N("button"),Re=N("i"),he=j(),$e(Ce.$$.fragment),_e=j(),be=N("button"),Oe=N("i"),je=j(),$e(ze.$$.fragment),qe=j(),Ze=N("div"),L=N("div"),C=N("div"),C.textContent="X",Q=j(),se=N("input"),Ee=j(),Fe=N("div"),Ae=N("div"),Ae.textContent="Y",ee=j(),xe=N("input"),He=j(),ke=N("div"),Be=N("div"),Be.textContent="Z",rt=j(),st=N("input"),H=j(),Ue&&Ue.c(),I(t,"class","desc svelte-1ek4tmf"),I(l,"class","fa-solid fa-clone svelte-1ek4tmf"),I(a,"class","filterButton svelte-1ek4tmf"),I(o,"class","copyPaste svelte-1ek4tmf"),Le(o,"top","1vh"),Le(o,"right","2vh"),I(g,"class","fa-solid fa-copy svelte-1ek4tmf"),I(p,"class","filterButton svelte-1ek4tmf"),I(y,"class","fa-solid fa-paste svelte-1ek4tmf"),I(v,"class","filterButton svelte-1ek4tmf"),I(u,"class","copyPaste svelte-1ek4tmf"),I(w,"class","inputTitle svelte-1ek4tmf"),I(D,"class","input svelte-1ek4tmf"),D.value=U=n[14].x.toFixed(3),I(x,"class","svelte-1ek4tmf"),I(V,"class","inputTitle svelte-1ek4tmf"),I(k,"class","input svelte-1ek4tmf"),k.value=B=n[14].y.toFixed(3),I(O,"class","svelte-1ek4tmf"),I(fe,"class","inputTitle svelte-1ek4tmf"),I(z,"class","input svelte-1ek4tmf"),z.value=X=Qi(n[14].z.toFixed(3)),I(W,"class","svelte-1ek4tmf"),I(T,"class","inputsWrapper svelte-1ek4tmf"),I(te,"class","desc svelte-1ek4tmf"),I(Re,"class","fa-solid fa-copy svelte-1ek4tmf"),I(oe,"class","filterButton svelte-1ek4tmf"),I(Oe,"class","fa-solid fa-paste svelte-1ek4tmf"),I(be,"class","filterButton svelte-1ek4tmf"),I(ae,"class","copyPaste svelte-1ek4tmf"),Le(ae,"top","10.25vh"),I(C,"class","inputTitle svelte-1ek4tmf"),I(se,"class","input svelte-1ek4tmf"),se.value=re=n[13].x,I(L,"class","svelte-1ek4tmf"),I(Ae,"class","inputTitle svelte-1ek4tmf"),I(xe,"class","input svelte-1ek4tmf"),xe.value=Pe=n[13].y,I(Fe,"class","svelte-1ek4tmf"),I(Be,"class","inputTitle svelte-1ek4tmf"),I(st,"class","input svelte-1ek4tmf"),st.value=Mt=Math.round(n[13].z-n[23]),I(ke,"class","svelte-1ek4tmf"),I(Ze,"class","inputsWrapper svelte-1ek4tmf"),I(e,"class","objWrapper svelte-1ek4tmf")},m(Ge,We){ve(Ge,e,We),S(e,t),S(t,s),S(e,r),S(e,o),S(o,a),S(a,l),S(a,c),Ke(f,a,null),S(e,h),S(e,u),S(u,p),S(p,g),S(p,_),Ke(m,p,null),S(u,d),S(u,v),S(v,y),S(v,M),Ke(E,v,null),S(e,A),S(e,T),S(T,x),S(x,w),S(x,b),S(x,D),S(T,P),S(T,O),S(O,V),S(O,q),S(O,k),S(T,Y),S(T,W),S(W,fe),S(W,Z),S(W,z),S(e,ie),S(e,te),S(te,pe),S(e,Te),S(e,ae),S(ae,oe),S(oe,Re),S(oe,he),Ke(Ce,oe,null),S(ae,_e),S(ae,be),S(be,Oe),S(be,je),Ke(ze,be,null),S(e,qe),S(e,Ze),S(Ze,L),S(L,C),S(L,Q),S(L,se),S(Ze,Ee),S(Ze,Fe),S(Fe,Ae),S(Fe,ee),S(Fe,xe),S(Ze,He),S(Ze,ke),S(ke,Be),S(ke,rt),S(ke,st),S(e,H),Ue&&Ue.m(e,null),ne=!0,Me||(Ie=[Se(a,"click",n[71]),Se(p,"click",n[72]),Se(v,"click",n[46]),Se(D,"change",n[73]),Se(D,"focus",n[74]),Se(D,"blur",n[75]),Se(k,"change",n[76]),Se(k,"focus",n[77]),Se(k,"blur",n[78]),Se(z,"change",n[79]),Se(z,"focus",n[80]),Se(z,"blur",n[81]),Se(oe,"click",n[82]),Se(be,"click",n[47]),Se(se,"change",n[83]),Se(se,"focus",n[84]),Se(se,"blur",n[85]),Se(xe,"change",n[86]),Se(xe,"focus",n[87]),Se(xe,"blur",n[88]),Se(st,"change",n[89]),Se(st,"focus",n[90]),Se(st,"blur",n[91])],Me=!0)},p(Ge,We){(!ne||We[0]&268435456)&&i!==(i=Ge[28].position+"")&&me(s,i);const It={};We[0]&268435456|We[4]&1&&(It.$$scope={dirty:We,ctx:Ge}),f.$set(It);const wn={};We[0]&268435456|We[4]&1&&(wn.$$scope={dirty:We,ctx:Ge}),m.$set(wn);const wt={};We[0]&268435456|We[4]&1&&(wt.$$scope={dirty:We,ctx:Ge}),E.$set(wt),(!ne||We[0]&16384&&U!==(U=Ge[14].x.toFixed(3))&&D.value!==U)&&(D.value=U),(!ne||We[0]&16384&&B!==(B=Ge[14].y.toFixed(3))&&k.value!==B)&&(k.value=B),(!ne||We[0]&16384&&X!==(X=Qi(Ge[14].z.toFixed(3)))&&z.value!==X)&&(z.value=X),(!ne||We[0]&268435456)&&F!==(F=Ge[28].rotation+"")&&me(pe,F);const Zt={};We[0]&268435456|We[4]&1&&(Zt.$$scope={dirty:We,ctx:Ge}),Ce.$set(Zt);const rn={};We[0]&268435456|We[4]&1&&(rn.$$scope={dirty:We,ctx:Ge}),ze.$set(rn),(!ne||We[0]&8192&&re!==(re=Ge[13].x)&&se.value!==re)&&(se.value=re),(!ne||We[0]&8192&&Pe!==(Pe=Ge[13].y)&&xe.value!==Pe)&&(xe.value=Pe),(!ne||We[0]&8396800&&Mt!==(Mt=Math.round(Ge[13].z-Ge[23]))&&st.value!==Mt)&&(st.value=Mt),Ge[21]?Ue?Ue.p(Ge,We):(Ue=ef(Ge),Ue.c(),Ue.m(e,null)):Ue&&(Ue.d(1),Ue=null)},i(Ge){ne||(de(f.$$.fragment,Ge),de(m.$$.fragment,Ge),de(E.$$.fragment,Ge),de(Ce.$$.fragment,Ge),de(ze.$$.fragment,Ge),ne=!0)},o(Ge){ye(f.$$.fragment,Ge),ye(m.$$.fragment,Ge),ye(E.$$.fragment,Ge),ye(Ce.$$.fragment,Ge),ye(ze.$$.fragment,Ge),ne=!1},d(Ge){Ge&&ge(e),Qe(f),Qe(m),Qe(E),Qe(Ce),Qe(ze),Ue&&Ue.d(),Me=!1,Lt(Ie)}}}function By(n){let e=n[28].duplicate+"",t;return{c(){t=ce(e)},m(i,s){ve(i,t,s)},p(i,s){s[0]&268435456&&e!==(e=i[28].duplicate+"")&&me(t,e)},d(i){i&&ge(t)}}}function Gy(n){let e=n[28].copy+"",t;return{c(){t=ce(e)},m(i,s){ve(i,t,s)},p(i,s){s[0]&268435456&&e!==(e=i[28].copy+"")&&me(t,e)},d(i){i&&ge(t)}}}function Hy(n){let e=n[28].paste+"",t;return{c(){t=ce(e)},m(i,s){ve(i,t,s)},p(i,s){s[0]&268435456&&e!==(e=i[28].paste+"")&&me(t,e)},d(i){i&&ge(t)}}}function Vy(n){let e=n[28].copy+"",t;return{c(){t=ce(e)},m(i,s){ve(i,t,s)},p(i,s){s[0]&268435456&&e!==(e=i[28].copy+"")&&me(t,e)},d(i){i&&ge(t)}}}function Wy(n){let e=n[28].paste+"",t;return{c(){t=ce(e)},m(i,s){ve(i,t,s)},p(i,s){s[0]&268435456&&e!==(e=i[28].paste+"")&&me(t,e)},d(i){i&&ge(t)}}}function ef(n){let e,t=n[28].color+"",i,s,r,o=n[21],a=[];for(let l=0;l<o.length;l+=1)a[l]=tf(Yu(n,o,l));return{c(){e=N("div"),i=ce(t),s=j(),r=N("div");for(let l=0;l<a.length;l+=1)a[l].c();I(e,"class","desc svelte-1ek4tmf"),I(r,"class","colorGrid svelte-1ek4tmf")},m(l,c){ve(l,e,c),S(e,i),ve(l,s,c),ve(l,r,c);for(let f=0;f<a.length;f+=1)a[f]&&a[f].m(r,null)},p(l,c){if(c[0]&268435456&&t!==(t=l[28].color+"")&&me(i,t),c[0]&2621440){o=l[21];let f;for(f=0;f<o.length;f+=1){const h=Yu(l,o,f);a[f]?a[f].p(h,c):(a[f]=tf(h),a[f].c(),a[f].m(r,null))}for(;f<a.length;f+=1)a[f].d(1);a.length=o.length}},d(l){l&&ge(e),l&&ge(s),l&&ge(r),si(a,l)}}}function tf(n){let e,t,i,s;function r(){return n[92](n[123])}return{c(){e=N("button"),I(e,"class",t="colorBtn "+(n[123]+1==n[19]&&"colorSelected")+" svelte-1ek4tmf"),Le(e,"background-color",n[121])},m(o,a){ve(o,e,a),i||(s=Se(e,"click",r),i=!0)},p(o,a){n=o,a[0]&524288&&t!==(t="colorBtn "+(n[123]+1==n[19]&&"colorSelected")+" svelte-1ek4tmf")&&I(e,"class",t),a[0]&2097152&&Le(e,"background-color",n[121])},d(o){o&&ge(e),i=!1,s()}}}function jy(n){let e=n[118].toUpperCase()+"",t;return{c(){t=ce(e)},m(i,s){ve(i,t,s)},p(i,s){s[1]&8&&e!==(e=i[118].toUpperCase()+"")&&me(t,e)},d(i){i&&ge(t)}}}function nf(n){let e,t,i,s,r,o,a,l,c;s=new Ti({props:{placement:"bottom",$$slots:{default:[jy]},$$scope:{ctx:n}}});function f(){return n[95](n[118])}return{c(){e=N("button"),t=N("div"),i=j(),$e(s.$$.fragment),r=j(),I(t,"class","categoryIcon svelte-1ek4tmf"),Le(t,"background-image","url('"+n[35][n[118]]+"')"),I(e,"class",o="categoryButton "+(n[118]==n[1]&&"selectedButton")+" svelte-1ek4tmf")},m(h,u){ve(h,e,u),S(e,t),S(e,i),Ke(s,e,null),S(e,r),a=!0,l||(c=Se(e,"click",f),l=!0)},p(h,u){n=h,(!a||u[1]&24)&&Le(t,"background-image","url('"+n[35][n[118]]+"')");const p={};u[1]&8|u[4]&1&&(p.$$scope={dirty:u,ctx:n}),s.$set(p),(!a||u[0]&2|u[1]&8&&o!==(o="categoryButton "+(n[118]==n[1]&&"selectedButton")+" svelte-1ek4tmf"))&&I(e,"class",o)},i(h){a||(de(s.$$.fragment,h),a=!0)},o(h){ye(s.$$.fragment,h),a=!1},d(h){h&&ge(e),Qe(s),l=!1,c()}}}function Xy(n){let e,t;return e=new Ed({props:{items:n[26],$$slots:{default:[Zy,({item:i})=>({113:i}),({item:i})=>[0,0,0,i?1048576:0]]},$$scope:{ctx:n}}}),{c(){$e(e.$$.fragment)},m(i,s){Ke(e,i,s),t=!0},p(i,s){const r={};s[0]&67108864&&(r.items=i[26]),s[0]&134217856|s[1]&32|s[3]&1048576|s[4]&1&&(r.$$scope={dirty:s,ctx:i}),e.$set(r)},i(i){t||(de(e.$$.fragment,i),t=!0)},o(i){ye(e.$$.fragment,i),t=!1},d(i){Qe(e,i)}}}function qy(n){let e,t;return e=new Ed({props:{items:n[26],$$slots:{default:[Qy,({item:i})=>({113:i}),({item:i})=>[0,0,0,i?1048576:0]]},$$scope:{ctx:n}}}),{c(){$e(e.$$.fragment)},m(i,s){Ke(e,i,s),t=!0},p(i,s){const r={};s[0]&67108864&&(r.items=i[26]),s[0]&402653376|s[1]&32|s[3]&1048576|s[4]&1&&(r.$$scope={dirty:s,ctx:i}),e.$set(r)},i(i){t||(de(e.$$.fragment,i),t=!0)},o(i){ye(e.$$.fragment,i),t=!1},d(i){Qe(e,i)}}}function Yy(n){let e=n[110].model+"",t;return{c(){t=ce(e)},m(i,s){ve(i,t,s)},p(i,s){s[3]&1048576&&e!==(e=i[110].model+"")&&me(t,e)},d(i){i&&ge(t)}}}function sf(n){let e,t,i,s,r,o,a,l,c;s=new Ti({props:{timeout:500,placement:"bottom",$$slots:{default:[Yy]},$$scope:{ctx:n}}});function f(){return n[100](n[110])}return{c(){e=N("button"),t=N("div"),i=j(),$e(s.$$.fragment),r=j(),I(t,"class","propImage svelte-1ek4tmf"),Le(t,"background-image","url('"+n[36][n[110].model]+"')"),I(e,"class",o="propButton "+(n[27]=="editor"&&n[110].uid==n[7]&&"propSelected")+" svelte-1ek4tmf")},m(h,u){ve(h,e,u),S(e,t),S(e,i),Ke(s,e,null),S(e,r),a=!0,l||(c=Se(e,"click",f),l=!0)},p(h,u){n=h,(!a||u[1]&32|u[3]&1048576)&&Le(t,"background-image","url('"+n[36][n[110].model]+"')");const p={};u[3]&1048576|u[4]&1&&(p.$$scope={dirty:u,ctx:n}),s.$set(p),(!a||u[0]&134217856|u[3]&1048576&&o!==(o="propButton "+(n[27]=="editor"&&n[110].uid==n[7]&&"propSelected")+" svelte-1ek4tmf"))&&I(e,"class",o)},i(h){a||(de(s.$$.fragment,h),a=!0)},o(h){ye(s.$$.fragment,h),a=!1},d(h){h&&ge(e),Qe(s),l=!1,c()}}}function Zy(n){let e,t,i=n[113],s=[];for(let o=0;o<i.length;o+=1)s[o]=sf(ju(n,i,o));const r=o=>ye(s[o],1,1,()=>{s[o]=null});return{c(){e=N("div");for(let o=0;o<s.length;o+=1)s[o].c();I(e,"class","itemsRow svelte-1ek4tmf")},m(o,a){ve(o,e,a);for(let l=0;l<s.length;l+=1)s[l]&&s[l].m(e,null);t=!0},p(o,a){if(a[0]&134217856|a[1]&32|a[3]&1048576){i=o[113];let l;for(l=0;l<i.length;l+=1){const c=ju(o,i,l);s[l]?(s[l].p(c,a),de(s[l],1)):(s[l]=sf(c),s[l].c(),de(s[l],1),s[l].m(e,null))}for(dn(),l=i.length;l<s.length;l+=1)r(l);pn()}},i(o){if(!t){for(let a=0;a<i.length;a+=1)de(s[a]);t=!0}},o(o){s=s.filter(Boolean);for(let a=0;a<s.length;a+=1)ye(s[a]);t=!1},d(o){o&&ge(e),si(s,o)}}}function rf(n){let e;return{c(){e=N("i"),I(e,"class","fa-solid fa-shirt svelte-1ek4tmf")},m(t,i){ve(t,e,i)},d(t){t&&ge(e)}}}function of(n){let e;return{c(){e=N("i"),I(e,"class","fa-solid fa-box-open svelte-1ek4tmf")},m(t,i){ve(t,e,i)},d(t){t&&ge(e)}}}function af(n){let e;return{c(){e=N("i"),I(e,"class","fa-solid fa-swatchbook svelte-1ek4tmf")},m(t,i){ve(t,e,i)},d(t){t&&ge(e)}}}function lf(n){let e;return{c(){e=N("i"),I(e,"class","fa-solid fa-palette svelte-1ek4tmf")},m(t,i){ve(t,e,i)},d(t){t&&ge(e)}}}function cf(n){let e;return{c(){e=N("i"),I(e,"class","fa-solid fa-desktop svelte-1ek4tmf")},m(t,i){ve(t,e,i)},d(t){t&&ge(e)}}}function Ky(n){let e=n[110].model+"",t;return{c(){t=ce(e)},m(i,s){ve(i,t,s)},p(i,s){s[3]&1048576&&e!==(e=i[110].model+"")&&me(t,e)},d(i){i&&ge(t)}}}function uf(n){let e,t,i,s,r=(n[110].price?`$${n[110].price}`:n[28].free.toUpperCase())+"",o,a,l,c,f,h,u,p,g,_,m,d,v,y,M=n[110].section=="wardrobes"&&rf(),E=(n[110].section=="storage"||n[110].inventory)&&of(),A=n[110].options&&af(),T=n[110].colors&&lf(),x=n[110].model=="sn_panel"&&cf();g=new Ti({props:{timeout:500,placement:"bottom",$$slots:{default:[Ky]},$$scope:{ctx:n}}});function w(){return n[99](n[110])}return{c(){e=N("button"),t=N("div"),i=j(),s=N("div"),o=ce(r),a=j(),l=N("div"),M&&M.c(),c=j(),E&&E.c(),f=j(),A&&A.c(),h=j(),T&&T.c(),u=j(),x&&x.c(),p=j(),$e(g.$$.fragment),_=j(),I(t,"class","propImage svelte-1ek4tmf"),Le(t,"background-image","url('"+n[36][n[110].model]+"')"),I(s,"class","propPrice svelte-1ek4tmf"),I(l,"class","attributeIcons svelte-1ek4tmf"),I(e,"class",m="propButton "+(n[27]=="shopping"&&(n[110].id==n[7]||n[110].id==n[6])&&"propSelected")+" svelte-1ek4tmf")},m(b,D){ve(b,e,D),S(e,t),S(e,i),S(e,s),S(s,o),S(e,a),S(e,l),M&&M.m(l,null),S(l,c),E&&E.m(l,null),S(l,f),A&&A.m(l,null),S(l,h),T&&T.m(l,null),S(l,u),x&&x.m(l,null),S(e,p),Ke(g,e,null),S(e,_),d=!0,v||(y=Se(e,"click",w),v=!0)},p(b,D){n=b,(!d||D[1]&32|D[3]&1048576)&&Le(t,"background-image","url('"+n[36][n[110].model]+"')"),(!d||D[0]&268435456|D[3]&1048576)&&r!==(r=(n[110].price?`$${n[110].price}`:n[28].free.toUpperCase())+"")&&me(o,r),n[110].section=="wardrobes"?M||(M=rf(),M.c(),M.m(l,c)):M&&(M.d(1),M=null),n[110].section=="storage"||n[110].inventory?E||(E=of(),E.c(),E.m(l,f)):E&&(E.d(1),E=null),n[110].options?A||(A=af(),A.c(),A.m(l,h)):A&&(A.d(1),A=null),n[110].colors?T||(T=lf(),T.c(),T.m(l,u)):T&&(T.d(1),T=null),n[110].model=="sn_panel"?x||(x=cf(),x.c(),x.m(l,null)):x&&(x.d(1),x=null);const U={};D[3]&1048576|D[4]&1&&(U.$$scope={dirty:D,ctx:n}),g.$set(U),(!d||D[0]&134217920|D[3]&1048576&&m!==(m="propButton "+(n[27]=="shopping"&&(n[110].id==n[7]||n[110].id==n[6])&&"propSelected")+" svelte-1ek4tmf"))&&I(e,"class",m)},i(b){d||(de(g.$$.fragment,b),d=!0)},o(b){ye(g.$$.fragment,b),d=!1},d(b){b&&ge(e),M&&M.d(),E&&E.d(),A&&A.d(),T&&T.d(),x&&x.d(),Qe(g),v=!1,y()}}}function Qy(n){let e,t,i=n[113],s=[];for(let o=0;o<i.length;o+=1)s[o]=uf(Xu(n,i,o));const r=o=>ye(s[o],1,1,()=>{s[o]=null});return{c(){e=N("div");for(let o=0;o<s.length;o+=1)s[o].c();I(e,"class","itemsRow svelte-1ek4tmf")},m(o,a){ve(o,e,a);for(let l=0;l<s.length;l+=1)s[l]&&s[l].m(e,null);t=!0},p(o,a){if(a[0]&402653376|a[1]&32|a[3]&1048576){i=o[113];let l;for(l=0;l<i.length;l+=1){const c=Xu(o,i,l);s[l]?(s[l].p(c,a),de(s[l],1)):(s[l]=uf(c),s[l].c(),de(s[l],1),s[l].m(e,null))}for(dn(),l=i.length;l<s.length;l+=1)r(l);pn()}},i(o){if(!t){for(let a=0;a<i.length;a+=1)de(s[a]);t=!0}},o(o){s=s.filter(Boolean);for(let a=0;a<s.length;a+=1)ye(s[a]);t=!1},d(o){o&&ge(e),si(s,o)}}}function ff(n){let e,t,i=n[28].filter+"",s,r,o,a=n[28].PriceDown+"",l,c,f,h=n[28].priceUp+"",u,p,g,_=n[28].nameAZ+"",m,d,v,y=n[28].nameZA+"",M,E,A=n[0]=="editor"&&hf(n);return{c(){e=N("div"),t=N("div"),s=ce(i),r=j(),o=N("button"),l=ce(a),c=j(),f=N("button"),u=ce(h),p=j(),g=N("button"),m=ce(_),d=j(),v=N("button"),M=ce(y),E=j(),A&&A.c(),I(t,"class","desc svelte-1ek4tmf"),I(o,"class","filterOption svelte-1ek4tmf"),I(f,"class","filterOption svelte-1ek4tmf"),I(g,"class","filterOption svelte-1ek4tmf"),I(v,"class","filterOption svelte-1ek4tmf"),I(e,"class","filterWrapper svelte-1ek4tmf")},m(T,x){ve(T,e,x),S(e,t),S(t,s),S(e,r),S(e,o),S(o,l),S(e,c),S(e,f),S(f,u),S(e,p),S(e,g),S(g,m),S(e,d),S(e,v),S(v,M),S(e,E),A&&A.m(e,null)},p(T,x){x[0]&268435456&&i!==(i=T[28].filter+"")&&me(s,i),x[0]&268435456&&a!==(a=T[28].PriceDown+"")&&me(l,a),x[0]&268435456&&h!==(h=T[28].priceUp+"")&&me(u,h),x[0]&268435456&&_!==(_=T[28].nameAZ+"")&&me(m,_),x[0]&268435456&&y!==(y=T[28].nameZA+"")&&me(M,y),T[0]=="editor"?A?A.p(T,x):(A=hf(T),A.c(),A.m(e,null)):A&&(A.d(1),A=null)},d(T){T&&ge(e),A&&A.d()}}}function hf(n){let e,t=n[28].distance+"",i;return{c(){e=N("button"),i=ce(t),I(e,"class","filterOption svelte-1ek4tmf")},m(s,r){ve(s,e,r),S(e,i)},p(s,r){r[0]&268435456&&t!==(t=s[28].distance+"")&&me(i,t)},d(s){s&&ge(e)}}}function df(n){let e,t=n[24]&&n[24].options||n[25].options,i=[];for(let s=0;s<t.length;s+=1)i[s]=pf(Wu(n,t,s));return{c(){e=N("div");for(let s=0;s<i.length;s+=1)i[s].c();I(e,"class","paletteOptions svelte-1ek4tmf")},m(s,r){ve(s,e,r);for(let o=0;o<i.length;o+=1)i[o]&&i[o].m(e,null)},p(s,r){if(r[0]&452984960|r[1]&32){t=s[24]&&s[24].options||s[25].options;let o;for(o=0;o<t.length;o+=1){const a=Wu(s,t,o);i[o]?i[o].p(a,r):(i[o]=pf(a),i[o].c(),i[o].m(e,null))}for(;o<i.length;o+=1)i[o].d(1);i.length=t.length}},d(s){s&&ge(e),si(i,s)}}}function pf(n){let e,t,i,s,r=(n[110].price?`$${n[110].price}`:n[28].free)+"",o,a,l,c,f;function h(){return n[101](n[110])}return{c(){e=N("button"),t=N("div"),i=j(),s=N("div"),o=ce(r),a=j(),I(t,"class","propImage svelte-1ek4tmf"),Le(t,"background-image","url('"+n[36][n[110].model]+"')"),I(s,"class","propPrice svelte-1ek4tmf"),I(e,"class",l="propButton "+(n[27]=="shopping"&&n[110].id==n[7]&&"propSelected")+" svelte-1ek4tmf"),Le(e,"height","7.8vh")},m(u,p){ve(u,e,p),S(e,t),S(e,i),S(e,s),S(s,o),S(e,a),c||(f=Se(e,"click",h),c=!0)},p(u,p){n=u,p[0]&50331648|p[1]&32&&Le(t,"background-image","url('"+n[36][n[110].model]+"')"),p[0]&318767104&&r!==(r=(n[110].price?`$${n[110].price}`:n[28].free)+"")&&me(o,r),p[0]&184549504&&l!==(l="propButton "+(n[27]=="shopping"&&n[110].id==n[7]&&"propSelected")+" svelte-1ek4tmf")&&I(e,"class",l)},d(u){u&&ge(e),c=!1,f()}}}function Jy(n){let e,t,i,s,r=n[8]&&Zu(n);return{c(){r&&r.c(),e=ri()},m(o,a){r&&r.m(o,a),ve(o,e,a),t=!0,i||(s=[Se(window,"keydown",n[49]),Se(window,"keyup",n[50]),Se(window,"click",n[51])],i=!0)},p(o,a){o[8]?r?(r.p(o,a),a[0]&256&&de(r,1)):(r=Zu(o),r.c(),de(r,1),r.m(e.parentNode,e)):r&&(dn(),ye(r,1,1,()=>{r=null}),pn())},i(o){t||(de(r),t=!0)},o(o){ye(r),t=!1},d(o){r&&r.d(o),o&&ge(e),i=!1,Lt(s)}}}function $y(n,e,t){let i,s,r,o,a,l,c,f,h,u,p,g,_,m,d,v,y,M,E,A,T;Xe(n,Ta,J=>t(59,c=J)),Xe(n,$a,J=>t(60,f=J)),Xe(n,d2,J=>t(104,h=J)),Xe(n,fu,J=>t(105,u=J)),Xe(n,Mo,J=>t(106,g=J)),Xe(n,bo,J=>t(28,_=J)),Xe(n,Qa,J=>t(29,m=J)),Xe(n,Ja,J=>t(34,E=J)),Xe(n,lo,J=>t(35,A=J)),Xe(n,co,J=>t(36,T=J));let x=!1,w=!1,b="shopping",D="all",U="",P=!0,O=!1,V=!1,q;const{cameraPosition:k,cameraLookAt:B,selectedType:Y,selectedID:W,selectedParent:fe}=Bn;Xe(n,k,J=>t(30,d=J)),Xe(n,B,J=>t(31,v=J)),Xe(n,Y,J=>t(27,p=J)),Xe(n,W,J=>t(7,l=J)),Xe(n,fe,J=>t(6,a=J));const{transformSnap:Z,rotationSnap:z}=h2;Xe(n,Z,J=>t(32,y=J)),Xe(n,z,J=>t(33,M=J));let X,ie={x:0,y:0,z:0},te={x:0,y:0,z:0},F={x:0,y:0,z:0},pe={x:0,y:0,z:0},Te="translate",ae="local",oe=!1,Re=!1,he=0,Ce=0,_e=[];function be(J){return new Intl.NumberFormat("en-US",{style:"currency",currency:g,minimumFractionDigits:0,maximumFractionDigits:0}).format(J)}function Oe(J){q=J}function je(){if(!q)return;let J=zu(q);gt("updatePropCoords",{x:J.x,y:J.y,z:J.z,sendUpdate:!0})}function ze(){if(!q)return;let J=zu(q);gt("updatePropRotation",{x:Math.round(Qt.radToDeg(J.x)),y:Math.round(Qt.radToDeg(J.y)),z:Math.round(Qt.radToDeg(J.z)),sendUpdate:!0})}function qe(J){b!=J&&(t(0,b=J),t(1,D="all"),t(12,V=!1))}const Ze={13:()=>gt("confirmEdits"),9:()=>qe(b==="shopping"?"editor":"shopping"),8:()=>{w&&gt("deleteProp",{selectedType:p,selectedID:l})},69:()=>{Re||t(15,Te="translate")},82:()=>{Re||t(15,Te="rotate")},71:()=>gt("snapToGround")};let L=!1;function C(J){var Nt;if(!(!x||u)){if(!L&&J.ctrlKey&&(t(22,L=!0),re(!0)),J.ctrlKey)switch(J.key.toLowerCase()){case"c":J.preventDefault(),gt("CopySelectedFurniture");return;case"v":J.preventDefault(),gt("PasteSavedFurniture");return;case"d":J.preventDefault(),gt("duplicateProp");return}(Nt=Ze[J.keyCode])==null||Nt.call(Ze),J.preventDefault()}}function Q(J){L&&!J.ctrlKey&&(t(22,L=!1),re(!1))}function se(J){if(!!x&&J&&J.target&&J.target.localName&&(J.target.localName=="main"||J.target.localName=="canvas")){if(document.activeElement.blur(),t(12,V=!1),oe)return;gt("propSelect")}}function re(J){Jt(fu,u=document.activeElement!==document.body,u),gt("toggleFocus",!J)}function Ee(J,Nt){let Pt=pe;Pt[J]=Number(Nt),gt("updatePropCoords",{x:Pt.x,y:Pt.y,z:Pt.z,sendUpdate:!0})}function Fe(J,Nt){let Pt=F;Pt.x=Math.round(Qt.radToDeg(Pt.x)),Pt.y=Math.round(Qt.radToDeg(Pt.y)),Pt.z=Math.round(Qt.radToDeg(Pt.z)),Pt[J]=Number(Nt),gt("updatePropRotation",{x:Pt.x,y:Pt.y,z:Pt.z,sendUpdate:!0})}function Ae(){ae=="local"?t(16,ae="world"):t(16,ae="local")}let ee=0;function xe(J){ee+=J.deltaY,ee>120?(gt("updateHeading",45),ee=0):ee<-120&&(gt("updateHeading",-45),ee=0)}cn("updateFurniture",J=>{Jt(Ta,c=J,c),c.sort((Nt,Pt)=>Nt.distance-Pt.distance)}),cn("setFreeCam",J=>{t(18,Re=J)}),cn("setCart",J=>{t(20,Ce=J)}),cn("stopDecorating",()=>{t(8,x=!1),t(9,w=!1),t(17,oe=!1)});let Pe=0;cn("startDecorating",J=>{Jt(Ta,c=J.furniture,c),c.sort((Nt,Pt)=>Nt.distance-Pt.distance),t(8,x=!0),t(0,b="shopping"),Jt(W,l=0,l),t(9,w=!1),t(23,Pe=J.headingOffset),t(17,oe=!1)}),cn("setupModel",J=>{J.objectPosition&&t(4,ie=cr(J.objectPosition)),J.objectRotation&&t(5,te=new Qs(Qt.degToRad(J.objectRotation.x),Qt.degToRad(J.objectRotation.z),Qt.degToRad(-J.objectRotation.y),"YZX")),J.cameraPosition&&Bn.cameraPosition.set(cr(J.cameraPosition)),J.cameraLookAt&&Bn.cameraLookAt.set(cr(J.cameraLookAt)),J.entity&&Bn.entity.set(J.entity),J.selectedType&&(Bn.selectedType.set(J.selectedType),Bn.selectedID.set(J.selectedID),Bn.selectedParent.set(J.selectedParent||-1),J.selectedColors?t(21,_e=h[J.selectedColors]):t(21,_e=null)),t(19,he=J.selectedColor||0),t(9,w=!0)}),cn("unSelectModel",()=>{Bn.selectedParent.set(-1),t(9,w=!1),Bn.selectedID.set(0),t(17,oe=!1)}),cn("updateCamera",J=>{Bn.cameraPosition.set(cr(J.cameraPosition)),Bn.cameraLookAt.set(cr(J.cameraLookAt))});function He(J){t(14,pe={x:J.x,y:-J.z,z:J.y})}function ke(J){t(13,F={x:Math.round(Qt.radToDeg(J.x)),y:-Math.round(Qt.radToDeg(J.z)),z:Math.round(Qt.radToDeg(J.y))})}function Be(){t(4,ie.x=X.position.x,ie),t(4,ie.y=X.position.y,ie),t(4,ie.z=X.position.z,ie),t(5,te.x=X.rotation.x,te),t(5,te.y=X.rotation.y,te),t(5,te.z=X.rotation.z,te),gt("updatePropData",{coords:{x:ie.x,y:-ie.z,z:ie.y},rotation:{x:Qt.radToDeg(X.rotation.x),y:Qt.radToDeg(-X.rotation.z),z:Qt.radToDeg(X.rotation.y)}})}const rt=J=>{J.detail.value?t(17,oe=!0):setTimeout(()=>{t(17,oe=!1)},100)};function st(J){X=J,t(3,X)}const Mt=()=>t(15,Te="translate"),H=()=>t(15,Te="rotate"),ne=()=>t(11,O=!O),Me=()=>t(10,P=!P);function Ie(){y=Qi(this.value),Z.set(y)}function Ue(){y=this.value,Z.set(y)}function Ge(){M=Qi(this.value),z.set(M)}function We(){M=this.value,z.set(M)}const It=()=>gt("duplicateProp"),wn=()=>Oe(ie),wt=J=>Ee("x",J.target.value),Zt=()=>re(!0),rn=()=>re(!1),ts=J=>Ee("y",J.target.value),Cr=()=>re(!0),No=()=>re(!1),Oo=J=>Ee("z",J.target.value),Fo=()=>re(!0),R=()=>re(!1),$=()=>Oe({x:te.x,y:te.y,z:te.z}),le=J=>Fe("x",J.target.value),K=()=>re(!0),ue=()=>re(!1),Ve=J=>Fe("y",J.target.value),Ye=()=>re(!0),Je=()=>re(!1),nt=J=>Fe("z",J.target.value),ot=()=>re(!0),at=()=>re(!1),ct=J=>gt("updatePropColor",J+1),_t=()=>qe("shopping"),Kt=()=>qe("editor"),xn=J=>{t(1,D=J)};function ai(){U=this.value,t(2,U)}const Rt=()=>re(!0),ft=()=>re(!1),tr=J=>gt("placeCatalogItem",J.id),Ut=J=>gt("selectPlacedProp",J.uid),li=J=>gt("placeCatalogItem",J.id);return n.$$.update=()=>{n.$$.dirty[0]&32&&ke(te),n.$$.dirty[0]&16&&He(ie),n.$$.dirty[0]&40&&X&&X.rotation.set(te.x,te.y,te.z,"YZX"),n.$$.dirty[0]&7|n.$$.dirty[1]&805306368&&t(58,i=(b==="shopping"?f:c).filter(J=>!J.parent&&(D==="all"||J.section===D)&&(U===""||J.model.toLowerCase().includes(U.toLowerCase())))),n.$$.dirty[1]&134217728&&t(26,s=i.length?Array.from({length:Math.ceil(i.length/3)},(J,Nt)=>i.slice(Nt*3,Nt*3+3)):[]),n.$$.dirty[0]&128|n.$$.dirty[1]&134217728&&t(25,r=l===-1?null:i.find(J=>J.id===l)),n.$$.dirty[0]&64|n.$$.dirty[1]&134217728&&t(24,o=a===-1?null:i.find(J=>J.id===a))},[b,D,U,X,ie,te,a,l,x,w,P,O,V,F,pe,Te,ae,oe,Re,he,Ce,_e,L,Pe,o,r,s,p,_,m,d,v,y,M,E,A,T,k,B,Y,W,fe,Z,z,be,Oe,je,ze,qe,C,Q,se,re,Ee,Fe,Ae,xe,Be,i,c,f,rt,st,Mt,H,ne,Me,Ie,Ue,Ge,We,It,wn,wt,Zt,rn,ts,Cr,No,Oo,Fo,R,$,le,K,ue,Ve,Ye,Je,nt,ot,at,ct,_t,Kt,xn,ai,Rt,ft,tr,Ut,li]}class eS extends bt{constructor(e){super(),vt(this,e,$y,Jy,mt,{},null,[-1,-1,-1,-1,-1])}}function mf(n){let e,t,i,s,r,o,a,l,c,f,h,u,p,g,_;return{c(){e=N("div"),t=N("div"),i=ce(n[1]),s=j(),r=N("div"),o=ce(n[2]),a=j(),l=N("div"),c=N("button"),c.textContent="CANCEL",f=j(),h=N("button"),h.textContent="CONFIRM",I(t,"class","title svelte-by0ful"),I(r,"class","description svelte-by0ful"),I(c,"class","button svelte-by0ful"),I(h,"class","button svelte-by0ful"),I(l,"class","buttonWrapper svelte-by0ful"),I(e,"class","wrapper svelte-by0ful")},m(m,d){ve(m,e,d),S(e,t),S(t,i),S(e,s),S(e,r),S(r,o),S(e,a),S(e,l),S(l,c),S(l,f),S(l,h),p=!0,g||(_=[Se(c,"click",n[5]),Se(h,"click",n[6])],g=!0)},p(m,d){n=m,(!p||d&2)&&me(i,n[1]),(!p||d&4)&&me(o,n[2])},i(m){p||(Ln(()=>{!p||(u||(u=In(e,yo,{duration:300,opacity:0,start:0,easing:kn},!0)),u.run(1))}),p=!0)},o(m){u||(u=In(e,yo,{duration:300,opacity:0,start:0,easing:kn},!1)),u.run(0),p=!1},d(m){m&&ge(e),m&&u&&u.end(),g=!1,Lt(_)}}}function tS(n){let e,t,i,s,r=n[0]&&mf(n);return{c(){r&&r.c(),e=ri()},m(o,a){r&&r.m(o,a),ve(o,e,a),t=!0,i||(s=Se(window,"keydown",n[4]),i=!0)},p(o,[a]){o[0]?r?(r.p(o,a),a&1&&de(r,1)):(r=mf(o),r.c(),de(r,1),r.m(e.parentNode,e)):r&&(dn(),ye(r,1,1,()=>{r=null}),pn())},i(o){t||(de(r),t=!0)},o(o){ye(r),t=!1},d(o){r&&r.d(o),o&&ge(e),i=!1,s()}}}function nS(n,e,t){let i=!1,s="Example Title",r="Example description text";cn("showPopup",f=>{t(1,s=f.title),t(2,r=f.description),t(0,i=!0)});function o(f){gt("popupValue",f),t(0,i=!1)}function a(f){if(!f.repeat&&!!i)switch(f.keyCode){case 27:o(!1),f.preventDefault();break}}return[i,s,r,o,a,()=>o(!1),()=>o(!0)]}class iS extends bt{constructor(e){super(),vt(this,e,nS,tS,mt,{})}}const Ar=(n,e=0,t=1)=>n>t?t:n<e?e:n,Mn=(n,e=0,t=Math.pow(10,e))=>Math.round(t*n)/t,sS=({h:n,s:e,v:t,a:i})=>{const s=(200-e)*t/100;return{h:Mn(n),s:Mn(s>0&&s<200?e*t/100/(s<=100?s:200-s)*100:0),l:Mn(s/2),a:Mn(i,2)}},el=n=>{const{h:e,s:t,l:i}=sS(n);return`hsl(${e}, ${t}%, ${i}%)`},rS=({h:n,s:e,v:t,a:i})=>{n=n/360*6,e=e/100,t=t/100;const s=Math.floor(n),r=t*(1-e),o=t*(1-(n-s)*e),a=t*(1-(1-n+s)*e),l=s%6;return{r:Mn([t,o,r,r,a,t][l]*255),g:Mn([a,t,t,o,r,r][l]*255),b:Mn([r,r,a,t,t,o][l]*255),a:Mn(i,2)}},oS=({r:n,g:e,b:t,a:i})=>{const s=Math.max(n,e,t),r=s-Math.min(n,e,t),o=r?s===n?(e-t)/r:s===e?2+(t-n)/r:4+(n-e)/r:0;return{h:Mn(60*(o<0?o+6:o)),s:Mn(s?r/s*100:0),v:Mn(s/255*100),a:i}},aS=({r:n,g:e,b:t})=>({r:n,g:e,b:t}),Ad=(n,e)=>{if(n===e)return!0;for(const t in n)if(n[t]!==e[t])return!1;return!0},gf={},Td=n=>{let e=gf[n];return e||(e=document.createElement("template"),e.innerHTML=n,gf[n]=e),e},El=(n,e,t)=>{n.dispatchEvent(new CustomEvent(e,{bubbles:!0,detail:t}))};let ks=!1;const tl=n=>"touches"in n,lS=n=>ks&&!tl(n)?!1:(ks||(ks=tl(n)),!0),_f=(n,e)=>{const t=tl(e)?e.touches[0]:e,i=n.el.getBoundingClientRect();El(n.el,"move",n.getMove({x:Ar((t.pageX-(i.left+window.pageXOffset))/i.width),y:Ar((t.pageY-(i.top+window.pageYOffset))/i.height)}))},cS=(n,e)=>{const t=e.keyCode;t>40||n.xy&&t<37||t<33||(e.preventDefault(),El(n.el,"move",n.getMove({x:t===39?.01:t===37?-.01:t===34?.05:t===33?-.05:t===35?1:t===36?-1:0,y:t===40?.01:t===38?-.01:0},!0)))};class Cd{constructor(e,t,i,s){const r=Td(`<div role="slider" tabindex="0" part="${t}" ${i}><div part="${t}-pointer"></div></div>`);e.appendChild(r.content.cloneNode(!0));const o=e.querySelector(`[part=${t}]`);o.addEventListener("mousedown",this),o.addEventListener("touchstart",this),o.addEventListener("keydown",this),this.el=o,this.xy=s,this.nodes=[o.firstChild,o]}set dragging(e){const t=e?document.addEventListener:document.removeEventListener;t(ks?"touchmove":"mousemove",this),t(ks?"touchend":"mouseup",this)}handleEvent(e){switch(e.type){case"mousedown":case"touchstart":if(e.preventDefault(),!lS(e)||!ks&&e.button!=0)return;this.el.focus(),_f(this,e),this.dragging=!0;break;case"mousemove":case"touchmove":e.preventDefault(),_f(this,e);break;case"mouseup":case"touchend":this.dragging=!1;break;case"keydown":cS(this,e);break}}style(e){e.forEach((t,i)=>{for(const s in t)this.nodes[i].style.setProperty(s,t[s])})}}class uS extends Cd{constructor(e){super(e,"hue",'aria-label="Hue" aria-valuemin="0" aria-valuemax="360"',!1)}update({h:e}){this.h=e,this.style([{left:`${e/360*100}%`,color:el({h:e,s:100,v:100,a:1})}]),this.el.setAttribute("aria-valuenow",`${Mn(e)}`)}getMove(e,t){return{h:t?Ar(this.h+e.x*360,0,360):360*e.x}}}class fS extends Cd{constructor(e){super(e,"saturation",'aria-label="Color"',!0)}update(e){this.hsva=e,this.style([{top:`${100-e.v}%`,left:`${e.s}%`,color:el(e)},{"background-color":el({h:e.h,s:100,v:100,a:1})}]),this.el.setAttribute("aria-valuetext",`Saturation ${Mn(e.s)}%, Brightness ${Mn(e.v)}%`)}getMove(e,t){return{s:t?Ar(this.hsva.s+e.x*100,0,100):e.x*100,v:t?Ar(this.hsva.v-e.y*100,0,100):Math.round(100-e.y*100)}}}var hS=':host{display:flex;flex-direction:column;position:relative;width:200px;height:200px;user-select:none;-webkit-user-select:none;cursor:default}:host([hidden]){display:none!important}[role=slider]{position:relative;touch-action:none;user-select:none;-webkit-user-select:none;outline:0}[role=slider]:last-child{border-radius:0 0 8px 8px}[part$=pointer]{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;display:flex;place-content:center center;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}[part$=pointer]::after{content:"";width:100%;height:100%;border-radius:inherit;background-color:currentColor}[role=slider]:focus [part$=pointer]{transform:translate(-50%,-50%) scale(1.1)}',dS="[part=hue]{flex:0 0 24px;background:linear-gradient(to right,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red 100%)}[part=hue-pointer]{top:50%;z-index:2}",pS="[part=saturation]{flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,rgba(255,255,255,0));box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}[part=saturation-pointer]{z-index:3}";const ro=Symbol("same"),Da=Symbol("color"),vf=Symbol("hsva"),Ia=Symbol("update"),bf=Symbol("parts"),Mf=Symbol("css"),yf=Symbol("sliders");class mS extends HTMLElement{static get observedAttributes(){return["color"]}get[Mf](){return[hS,dS,pS]}get[yf](){return[fS,uS]}get color(){return this[Da]}set color(e){if(!this[ro](e)){const t=this.colorModel.toHsva(e);this[Ia](t),this[Da]=e}}constructor(){super();const e=Td(`<style>${this[Mf].join("")}</style>`),t=this.attachShadow({mode:"open"});t.appendChild(e.content.cloneNode(!0)),t.addEventListener("move",this),this[bf]=this[yf].map(i=>new i(t))}connectedCallback(){if(this.hasOwnProperty("color")){const e=this.color;delete this.color,this.color=e}else this.color||(this.color=this.colorModel.defaultColor)}attributeChangedCallback(e,t,i){const s=this.colorModel.fromAttr(i);this[ro](s)||(this.color=s)}handleEvent(e){const t=this[vf],i={...t,...e.detail};this[Ia](i);let s;!Ad(i,t)&&!this[ro](s=this.colorModel.fromHsva(i))&&(this[Da]=s,El(this,"color-changed",{value:s}))}[ro](e){return this.color&&this.colorModel.equal(e,this.color)}[Ia](e){this[vf]=e,this[bf].forEach(t=>t.update(e))}}const gS={defaultColor:{r:0,g:0,b:0},toHsva:({r:n,g:e,b:t})=>oS({r:n,g:e,b:t,a:1}),fromHsva:n=>aS(rS(n)),equal:Ad,fromAttr:n=>JSON.parse(n)};class _S extends mS{get colorModel(){return gS}}class vS extends _S{}customElements.define("rgb-color-picker",vS);function Sf(n,e,t){const i=n.slice();return i[36]=e[t][0],i[37]=e[t][1],i}function wf(n,e,t){const i=n.slice();return i[40]=e[t],i}function xf(n){let e,t,i,s,r,o,a,l=n[11].admin_panel+"",c,f,h,u,p,g=Object.keys(n[4]).length<n[12],_,m=Object.keys(n[4]).length+"",d,v,y,M,E,A,T,x,w,b=n[11].name+"",D,U,P,O=n[11].identifier+"",V,q,k,B=n[11].last_active+"",Y,W,fe,Z=n[8]!=""&&Ef(n),z=n[7]!=""&&Af(n),X=n[5]&&Tf(n);function ie(oe,Re){return oe[1]=="ipl"?MS:bS}let te=ie(n),F=te(n),pe=g&&Pf(n),Te=Object.entries(n[4]),ae=[];for(let oe=0;oe<Te.length;oe+=1)ae[oe]=Lf(Sf(n,Te,oe));return{c(){e=N("div"),Z&&Z.c(),t=j(),z&&z.c(),i=j(),X&&X.c(),s=j(),r=N("i"),o=j(),a=N("div"),c=ce(l),f=j(),F.c(),h=j(),u=N("div"),p=N("div"),pe&&pe.c(),_=j(),d=ce(m),v=ce("/"),y=ce(n[12]),M=j(),E=N("div"),A=N("table"),T=N("thead"),x=N("tr"),w=N("th"),D=ce(b),U=j(),P=N("th"),V=ce(O),q=j(),k=N("th"),Y=ce(B),W=j(),fe=N("tbody");for(let oe=0;oe<ae.length;oe+=1)ae[oe].c();I(r,"class","fa-solid fa-building mainIcon svelte-15i0nlf"),I(a,"class","title svelte-15i0nlf"),I(p,"class","khTitle svelte-15i0nlf"),Le(p,"right","0vh"),I(w,"class","svelte-15i0nlf"),I(P,"class","svelte-15i0nlf"),I(k,"class","svelte-15i0nlf"),I(A,"class","svelte-15i0nlf"),I(E,"class","permsList svelte-15i0nlf"),I(u,"class","rightWrapper svelte-15i0nlf"),I(e,"class","mainContainer svelte-15i0nlf")},m(oe,Re){ve(oe,e,Re),Z&&Z.m(e,null),S(e,t),z&&z.m(e,null),S(e,i),X&&X.m(e,null),S(e,s),S(e,r),S(e,o),S(e,a),S(a,c),S(e,f),F.m(e,null),S(e,h),S(e,u),S(u,p),pe&&pe.m(p,null),S(p,_),S(p,d),S(p,v),S(p,y),S(u,M),S(u,E),S(E,A),S(A,T),S(T,x),S(x,w),S(w,D),S(x,U),S(x,P),S(P,V),S(x,q),S(x,k),S(k,Y),S(A,W),S(A,fe);for(let he=0;he<ae.length;he+=1)ae[he]&&ae[he].m(fe,null)},p(oe,Re){if(oe[8]!=""?Z?Z.p(oe,Re):(Z=Ef(oe),Z.c(),Z.m(e,t)):Z&&(Z.d(1),Z=null),oe[7]!=""?z?z.p(oe,Re):(z=Af(oe),z.c(),z.m(e,i)):z&&(z.d(1),z=null),oe[5]?X?X.p(oe,Re):(X=Tf(oe),X.c(),X.m(e,s)):X&&(X.d(1),X=null),Re[0]&2048&&l!==(l=oe[11].admin_panel+"")&&me(c,l),te===(te=ie(oe))&&F?F.p(oe,Re):(F.d(1),F=te(oe),F&&(F.c(),F.m(e,h))),Re[0]&4112&&(g=Object.keys(oe[4]).length<oe[12]),g?pe?pe.p(oe,Re):(pe=Pf(oe),pe.c(),pe.m(p,_)):pe&&(pe.d(1),pe=null),Re[0]&16&&m!==(m=Object.keys(oe[4]).length+"")&&me(d,m),Re[0]&4096&&me(y,oe[12]),Re[0]&2048&&b!==(b=oe[11].name+"")&&me(D,b),Re[0]&2048&&O!==(O=oe[11].identifier+"")&&me(V,O),Re[0]&2048&&B!==(B=oe[11].last_active+"")&&me(Y,B),Re[0]&400){Te=Object.entries(oe[4]);let he;for(he=0;he<Te.length;he+=1){const Ce=Sf(oe,Te,he);ae[he]?ae[he].p(Ce,Re):(ae[he]=Lf(Ce),ae[he].c(),ae[he].m(fe,null))}for(;he<ae.length;he+=1)ae[he].d(1);ae.length=Te.length}},d(oe){oe&&ge(e),Z&&Z.d(),z&&z.d(),X&&X.d(),F.d(),pe&&pe.d(),si(ae,oe)}}}function Ef(n){let e,t,i,s=n[11].edit_perms+"",r,o,a,l=n[4][n[8]].name+"",c,f,h,u,p,g,_,m=n[11].furnish_perm+"",d,v,y,M,E,A,T,x=n[11].doors_perm+"",w,b,D,U,P,O,V,q=n[11].storage_perm+"",k,B,Y,W,fe,Z,z,X=n[11].admin_perm+"",ie,te,F,pe,Te=n[11].cancel+"",ae,oe,Re,he=n[11].confirm+"",Ce,_e,be;return{c(){e=N("div"),t=N("div"),i=N("div"),r=ce(s),o=j(),a=N("div"),c=ce(l),f=j(),h=N("label"),u=N("input"),p=j(),g=N("span"),_=j(),d=ce(m),v=j(),y=N("label"),M=N("input"),E=j(),A=N("span"),T=j(),w=ce(x),b=j(),D=N("label"),U=N("input"),P=j(),O=N("span"),V=j(),k=ce(q),B=j(),Y=N("label"),W=N("input"),fe=j(),Z=N("span"),z=j(),ie=ce(X),te=j(),F=N("div"),pe=N("button"),ae=ce(Te),oe=j(),Re=N("button"),Ce=ce(he),I(i,"class","subTitle svelte-15i0nlf"),I(a,"class","subTitle svelte-15i0nlf"),Le(a,"margin-bottom","1vh"),I(u,"type","checkbox"),I(u,"class","svelte-15i0nlf"),I(g,"class","checkmark svelte-15i0nlf"),I(h,"class","checkboxInput svelte-15i0nlf"),I(M,"type","checkbox"),I(M,"class","svelte-15i0nlf"),I(A,"class","checkmark svelte-15i0nlf"),I(y,"class","checkboxInput svelte-15i0nlf"),I(U,"type","checkbox"),I(U,"class","svelte-15i0nlf"),I(O,"class","checkmark svelte-15i0nlf"),I(D,"class","checkboxInput svelte-15i0nlf"),I(W,"type","checkbox"),I(W,"class","svelte-15i0nlf"),I(Z,"class","checkmark svelte-15i0nlf"),I(Y,"class","checkboxInput svelte-15i0nlf"),I(pe,"class","permButton svelte-15i0nlf"),Le(pe,"background-color","#502323"),Le(pe,"border","1px solid #dd3636"),I(Re,"class","permButton svelte-15i0nlf"),I(F,"class","permButtons svelte-15i0nlf"),Le(F,"position","relative"),Le(F,"left","50%"),Le(F,"transform","translateX(-50%)"),Le(F,"font-size","1.75vh"),I(t,"class","modal svelte-15i0nlf"),I(e,"class","blurDiv svelte-15i0nlf")},m(Oe,je){ve(Oe,e,je),S(e,t),S(t,i),S(i,r),S(t,o),S(t,a),S(a,c),S(t,f),S(t,h),S(h,u),u.checked=n[4][n[8]].furnish,S(h,p),S(h,g),S(h,_),S(h,d),S(t,v),S(t,y),S(y,M),M.checked=n[4][n[8]].doors,S(y,E),S(y,A),S(y,T),S(y,w),S(t,b),S(t,D),S(D,U),U.checked=n[4][n[8]].storage,S(D,P),S(D,O),S(D,V),S(D,k),S(t,B),S(t,Y),S(Y,W),W.checked=n[4][n[8]].admin,S(Y,fe),S(Y,Z),S(Y,z),S(Y,ie),S(t,te),S(t,F),S(F,pe),S(pe,ae),S(F,oe),S(F,Re),S(Re,Ce),_e||(be=[Se(u,"change",n[15]),Se(M,"change",n[16]),Se(U,"change",n[17]),Se(W,"change",n[18]),Se(pe,"click",n[19]),Se(Re,"click",n[20])],_e=!0)},p(Oe,je){je[0]&2048&&s!==(s=Oe[11].edit_perms+"")&&me(r,s),je[0]&272&&l!==(l=Oe[4][Oe[8]].name+"")&&me(c,l),je[0]&272&&(u.checked=Oe[4][Oe[8]].furnish),je[0]&2048&&m!==(m=Oe[11].furnish_perm+"")&&me(d,m),je[0]&272&&(M.checked=Oe[4][Oe[8]].doors),je[0]&2048&&x!==(x=Oe[11].doors_perm+"")&&me(w,x),je[0]&272&&(U.checked=Oe[4][Oe[8]].storage),je[0]&2048&&q!==(q=Oe[11].storage_perm+"")&&me(k,q),je[0]&272&&(W.checked=Oe[4][Oe[8]].admin),je[0]&2048&&X!==(X=Oe[11].admin_perm+"")&&me(ie,X),je[0]&2048&&Te!==(Te=Oe[11].cancel+"")&&me(ae,Te),je[0]&2048&&he!==(he=Oe[11].confirm+"")&&me(Ce,he)},d(Oe){Oe&&ge(e),_e=!1,Lt(be)}}}function Af(n){let e,t,i,s=n[11].edit_perms+"",r,o,a,l=n[4][n[7]].name+"",c,f,h,u,p=n[11].cancel+"",g,_,m,d=n[11].confirm+"",v,y,M;return{c(){e=N("div"),t=N("div"),i=N("div"),r=ce(s),o=j(),a=N("div"),c=ce(l),f=j(),h=N("div"),u=N("button"),g=ce(p),_=j(),m=N("button"),v=ce(d),I(i,"class","subTitle svelte-15i0nlf"),I(a,"class","subTitle svelte-15i0nlf"),Le(a,"margin-bottom","1vh"),I(u,"class","permButton svelte-15i0nlf"),Le(u,"background-color","#502323"),Le(u,"border","1px solid #dd3636"),I(m,"class","permButton svelte-15i0nlf"),I(h,"class","permButtons svelte-15i0nlf"),Le(h,"position","relative"),Le(h,"left","50%"),Le(h,"transform","translateX(-50%)"),Le(h,"font-size","1.75vh"),I(t,"class","modal svelte-15i0nlf"),I(e,"class","blurDiv svelte-15i0nlf")},m(E,A){ve(E,e,A),S(e,t),S(t,i),S(i,r),S(t,o),S(t,a),S(a,c),S(t,f),S(t,h),S(h,u),S(u,g),S(h,_),S(h,m),S(m,v),y||(M=[Se(u,"click",n[21]),Se(m,"click",n[22])],y=!0)},p(E,A){A[0]&2048&&s!==(s=E[11].edit_perms+"")&&me(r,s),A[0]&144&&l!==(l=E[4][E[7]].name+"")&&me(c,l),A[0]&2048&&p!==(p=E[11].cancel+"")&&me(g,p),A[0]&2048&&d!==(d=E[11].confirm+"")&&me(v,d)},d(E){E&&ge(e),y=!1,Lt(M)}}}function Tf(n){let e,t,i,s=n[11].player_id+"",r,o,a,l,c,f,h,u,p,g=n[11].furnish_perm+"",_,m,d,v,y,M,E,A=n[11].doors_perm+"",T,x,w,b,D,U,P,O=n[11].storage_perm+"",V,q,k,B,Y,W,fe,Z=n[11].admin_perm+"",z,X,ie,te,F=n[11].cancel+"",pe,Te,ae,oe=n[11].confirm+"",Re,he,Ce;return{c(){e=N("div"),t=N("div"),i=N("div"),r=ce(s),o=j(),a=N("input"),l=j(),c=N("label"),f=N("input"),h=j(),u=N("span"),p=j(),_=ce(g),m=j(),d=N("label"),v=N("input"),y=j(),M=N("span"),E=j(),T=ce(A),x=j(),w=N("label"),b=N("input"),D=j(),U=N("span"),P=j(),V=ce(O),q=j(),k=N("label"),B=N("input"),Y=j(),W=N("span"),fe=j(),z=ce(Z),X=j(),ie=N("div"),te=N("button"),pe=ce(F),Te=j(),ae=N("button"),Re=ce(oe),I(i,"class","subTitle svelte-15i0nlf"),I(a,"class","modalInput svelte-15i0nlf"),I(a,"type","number"),I(f,"type","checkbox"),I(f,"class","svelte-15i0nlf"),I(u,"class","checkmark svelte-15i0nlf"),I(c,"class","checkboxInput svelte-15i0nlf"),I(v,"type","checkbox"),I(v,"class","svelte-15i0nlf"),I(M,"class","checkmark svelte-15i0nlf"),I(d,"class","checkboxInput svelte-15i0nlf"),I(b,"type","checkbox"),I(b,"class","svelte-15i0nlf"),I(U,"class","checkmark svelte-15i0nlf"),I(w,"class","checkboxInput svelte-15i0nlf"),I(B,"type","checkbox"),I(B,"class","svelte-15i0nlf"),I(W,"class","checkmark svelte-15i0nlf"),I(k,"class","checkboxInput svelte-15i0nlf"),I(te,"class","permButton svelte-15i0nlf"),Le(te,"background-color","#502323"),Le(te,"border","1px solid #dd3636"),I(ae,"class","permButton svelte-15i0nlf"),I(ie,"class","permButtons svelte-15i0nlf"),Le(ie,"position","relative"),Le(ie,"left","50%"),Le(ie,"transform","translateX(-50%)"),Le(ie,"font-size","1.75vh"),I(t,"class","modal svelte-15i0nlf"),I(e,"class","blurDiv svelte-15i0nlf")},m(_e,be){ve(_e,e,be),S(e,t),S(t,i),S(i,r),S(t,o),S(t,a),bn(a,n[6].id),S(t,l),S(t,c),S(c,f),f.checked=n[6].furnish,S(c,h),S(c,u),S(c,p),S(c,_),S(t,m),S(t,d),S(d,v),v.checked=n[6].doors,S(d,y),S(d,M),S(d,E),S(d,T),S(t,x),S(t,w),S(w,b),b.checked=n[6].storage,S(w,D),S(w,U),S(w,P),S(w,V),S(t,q),S(t,k),S(k,B),B.checked=n[6].admin,S(k,Y),S(k,W),S(k,fe),S(k,z),S(t,X),S(t,ie),S(ie,te),S(te,pe),S(ie,Te),S(ie,ae),S(ae,Re),he||(Ce=[Se(a,"input",n[23]),Se(f,"change",n[24]),Se(v,"change",n[25]),Se(b,"change",n[26]),Se(B,"change",n[27]),Se(te,"click",n[28]),Se(ae,"click",n[29])],he=!0)},p(_e,be){be[0]&2048&&s!==(s=_e[11].player_id+"")&&me(r,s),be[0]&64&&Qi(a.value)!==_e[6].id&&bn(a,_e[6].id),be[0]&64&&(f.checked=_e[6].furnish),be[0]&2048&&g!==(g=_e[11].furnish_perm+"")&&me(_,g),be[0]&64&&(v.checked=_e[6].doors),be[0]&2048&&A!==(A=_e[11].doors_perm+"")&&me(T,A),be[0]&64&&(b.checked=_e[6].storage),be[0]&2048&&O!==(O=_e[11].storage_perm+"")&&me(V,O),be[0]&64&&(B.checked=_e[6].admin),be[0]&2048&&Z!==(Z=_e[11].admin_perm+"")&&me(z,Z),be[0]&2048&&F!==(F=_e[11].cancel+"")&&me(pe,F),be[0]&2048&&oe!==(oe=_e[11].confirm+"")&&me(Re,oe)},d(_e){_e&&ge(e),he=!1,Lt(Ce)}}}function bS(n){let e,t,i=n[11].wall_color+"",s,r,o,a,l,c,f=n[11].reset+"",h,u,p,g=n[11].confirm+"",_,m,d;return{c(){e=N("div"),t=N("div"),s=ce(i),r=j(),o=N("rgb-color-picker"),a=j(),l=N("div"),c=N("button"),h=ce(f),u=j(),p=N("button"),_=ce(g),I(t,"class","subTitle svelte-15i0nlf"),Ps(o,"class","wallColor svelte-15i0nlf"),Ps(o,"color",n[10]),I(c,"class","permButton svelte-15i0nlf"),Le(c,"background-color","#502323"),Le(c,"border","1px solid #dd3636"),I(p,"class","permButton svelte-15i0nlf"),I(l,"class","permButtons svelte-15i0nlf"),Le(l,"position","relative"),Le(l,"left","50%"),Le(l,"transform","translateX(-50%)"),Le(l,"margin-top","1vh"),I(e,"class","leftWrapper svelte-15i0nlf")},m(v,y){ve(v,e,y),S(e,t),S(t,s),S(e,r),S(e,o),S(e,a),S(e,l),S(l,c),S(c,h),S(l,u),S(l,p),S(p,_),m||(d=[Se(o,"color-changed",n[31]),Se(c,"click",n[32]),Se(p,"click",n[33])],m=!0)},p(v,y){y[0]&2048&&i!==(i=v[11].wall_color+"")&&me(s,i),y[0]&1024&&Ps(o,"color",v[10]),y[0]&2048&&f!==(f=v[11].reset+"")&&me(h,f),y[0]&2048&&g!==(g=v[11].confirm+"")&&me(_,g)},d(v){v&&ge(e),m=!1,Lt(d)}}}function MS(n){let e,t,i=n[11].styles+"",s,r,o,a=n[3],l=[];for(let c=0;c<a.length;c+=1)l[c]=Cf(wf(n,a,c));return{c(){e=N("div"),t=N("div"),s=ce(i),r=j(),o=N("div");for(let c=0;c<l.length;c+=1)l[c].c();I(t,"class","subTitle svelte-15i0nlf"),I(o,"class","iplThemeList svelte-15i0nlf"),I(e,"class","leftWrapper svelte-15i0nlf"),Le(e,"top","9vh")},m(c,f){ve(c,e,f),S(e,t),S(t,s),S(e,r),S(e,o);for(let h=0;h<l.length;h+=1)l[h]&&l[h].m(o,null)},p(c,f){if(f[0]&2048&&i!==(i=c[11].styles+"")&&me(s,i),f[0]&12){a=c[3];let h;for(h=0;h<a.length;h+=1){const u=wf(c,a,h);l[h]?l[h].p(u,f):(l[h]=Cf(u),l[h].c(),l[h].m(o,null))}for(;h<l.length;h+=1)l[h].d(1);l.length=a.length}},d(c){c&&ge(e),si(l,c)}}}function Cf(n){let e,t=n[40]+"",i,s,r,o,a;function l(){return n[30](n[40])}return{c(){e=N("button"),i=ce(t),e.disabled=s=n[2]==n[40],I(e,"class",r=Cl(n[2]==n[40]?"selectedIpl":"iplThemeButton")+" svelte-15i0nlf")},m(c,f){ve(c,e,f),S(e,i),o||(a=Se(e,"click",l),o=!0)},p(c,f){n=c,f[0]&8&&t!==(t=n[40]+"")&&me(i,t),f[0]&12&&s!==(s=n[2]==n[40])&&(e.disabled=s),f[0]&12&&r!==(r=Cl(n[2]==n[40]?"selectedIpl":"iplThemeButton")+" svelte-15i0nlf")&&I(e,"class",r)},d(c){c&&ge(e),o=!1,a()}}}function Pf(n){let e,t,i,s,r;return{c(){e=N("button"),t=N("i"),I(t,"class","fa-solid fa-square-plus svelte-15i0nlf"),Le(t,"color","#81ec8f"),I(e,"class","plrButton svelte-15i0nlf"),Le(e,"font-size","2.4vh"),e.disabled=i=Object.keys(n[4]).length>=n[12]},m(o,a){ve(o,e,a),S(e,t),s||(r=Se(e,"click",n[13]),s=!0)},p(o,a){a[0]&4112&&i!==(i=Object.keys(o[4]).length>=o[12])&&(e.disabled=i)},d(o){o&&ge(e),s=!1,r()}}}function Lf(n){let e,t,i=n[37].name+"",s,r,o,a=n[36]+"",l,c,f,h=Rf(n[37].last_seen)+"",u,p,g,_,m,d,v,y,M;function E(){return n[34](n[36])}function A(){return n[35](n[36])}return{c(){e=N("tr"),t=N("td"),s=ce(i),r=j(),o=N("td"),l=ce(a),c=j(),f=N("td"),u=ce(h),p=j(),g=N("td"),_=N("button"),_.innerHTML='<i class="fa-solid fa-pen-to-square svelte-15i0nlf" style="color: #81ec8f;"></i>',m=j(),d=N("button"),d.innerHTML='<i class="fa-solid fa-trash-can svelte-15i0nlf" style="color: #dd3636;"></i>',v=j(),I(t,"class","svelte-15i0nlf"),I(o,"class","svelte-15i0nlf"),I(f,"class","svelte-15i0nlf"),I(_,"class","plrButton svelte-15i0nlf"),Le(_,"margin-right","1vh"),I(d,"class","plrButton svelte-15i0nlf"),I(g,"class","svelte-15i0nlf")},m(T,x){ve(T,e,x),S(e,t),S(t,s),S(e,r),S(e,o),S(o,l),S(e,c),S(e,f),S(f,u),S(e,p),S(e,g),S(g,_),S(g,m),S(g,d),S(e,v),y||(M=[Se(_,"click",E),Se(d,"click",A)],y=!0)},p(T,x){n=T,x[0]&16&&i!==(i=n[37].name+"")&&me(s,i),x[0]&16&&a!==(a=n[36]+"")&&me(l,a),x[0]&16&&h!==(h=Rf(n[37].last_seen)+"")&&me(u,h)},d(T){T&&ge(e),y=!1,Lt(M)}}}function yS(n){let e,t,i,s=n[0]&&xf(n);return{c(){s&&s.c(),e=ri()},m(r,o){s&&s.m(r,o),ve(r,e,o),t||(i=Se(window,"keydown",n[14]),t=!0)},p(r,o){r[0]?s?s.p(r,o):(s=xf(r),s.c(),s.m(e.parentNode,e)):s&&(s.d(1),s=null)},i:Gt,o:Gt,d(r){s&&s.d(r),r&&ge(e),t=!1,i()}}}const SS="rgb(224, 224, 224)";function wS(n){const e=n.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);if(!e)return null;const[,t,i,s]=e;return{r:parseInt(t),g:parseInt(i),b:parseInt(s)}}function Rf(n){if(!n)return"Never";const e=new Date(n);if((new Date-e)/(1e3*60*60)<24)return"Today";const r=e.getUTCMonth()+1,o=e.getUTCDate(),a=e.getUTCFullYear();return`${r}/${o}/${a}`}function xS(n,e,t){let i,s;Xe(n,Ka,z=>t(11,i=z)),Xe(n,f2,z=>t(12,s=z));let r=!1,o="ipl",a="Conservative",l=["Rich","Contrast","Vintage","Conservative","Warm","Cool","Polished","Ice","Classical"],c={firstID:{name:"Skeleton Networks",identifier:"das"},secndID:{name:"Barlos Higgins",identifier:"das"},thirdID:{name:"Skully Something",identifier:"das"},first2ID:{name:"Kevin Networks",identifier:"das"}},f=!1,h={id:0,furnish:!1,doors:!1,storage:!1,admin:!1},u="",p="",g,_={};cn("openPanel",z=>{t(1,o=z.propertyType),t(4,c=z.keyholders),z.propertyStyle&&(t(2,a=z.propertyStyle),t(3,l=z.propertyStyles)),t(7,u=""),t(8,p=""),z.wallColor?t(9,g=z.wallColor):t(9,g=SS),t(10,_=wS(g)),t(5,f=!1),t(0,r=!0)}),cn("updatePanel",z=>{z.keyholders&&t(4,c=z.keyholders),z.propertyStyle&&(t(2,a=z.propertyStyle),t(3,l=z.propertyStyles))});function m(){t(6,h={id:0,furnish:!1,doors:!1,storage:!1,admin:!1}),t(5,f=!0)}function d(z){if(z=z||event,!(!r||f)){switch(z.keyCode){case 27:t(0,r=!1),gt("returnNUI");break}z.preventDefault()}}function v(){c[p].furnish=this.checked,t(4,c)}function y(){c[p].doors=this.checked,t(4,c)}function M(){c[p].storage=this.checked,t(4,c)}function E(){c[p].admin=this.checked,t(4,c)}const A=()=>t(8,p=""),T=()=>{gt("editKeyholder",c[p]),t(8,p="")},x=()=>t(7,u=""),w=()=>{gt("removeKeyholder",{identifier:u}),t(7,u="")};function b(){h.id=Qi(this.value),t(6,h)}function D(){h.furnish=this.checked,t(6,h)}function U(){h.doors=this.checked,t(6,h)}function P(){h.storage=this.checked,t(6,h)}function O(){h.admin=this.checked,t(6,h)}return[r,o,a,l,c,f,h,u,p,g,_,i,s,m,d,v,y,M,E,A,T,x,w,b,D,U,P,O,()=>t(5,f=!1),()=>{gt("addKeyholder",h),t(5,f=!1)},z=>gt("updatePropertyStyle",{style:z}),z=>{const{r:X,g:ie,b:te}=z.detail.value;t(9,g=`rgb(${X}, ${ie}, ${te})`)},()=>gt("updateWallColor"),()=>gt("updateWallColor",{newColor:g}),z=>t(8,p=z),z=>t(7,u=z)]}class ES extends bt{constructor(e){super(),vt(this,e,xS,yS,mt,{},null,[-1,-1])}}function AS(n){let e;return{c(){e=N("div"),I(e,"class","mainDiv svelte-a0rpam")},m(t,i){ve(t,e,i),n[1](e)},p:Gt,i:Gt,o:Gt,d(t){t&&ge(e),n[1](null)}}}function TS(n){return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:0,maximumFractionDigits:0}).format(n)}function CS(n,e,t){let i;cn("showMoneyPopup",r=>{const o=document.createElement("div");o.classList.add("particleDiv");let a="+";r<0&&(a="",o.style.color="rgb(255, 65, 65)",o.style.textShadow="0 0 1vh rgba(255, 65, 65, 0.445)"),o.textContent=a+TS(r),i==null||i.appendChild(o),o.addEventListener("animationend",()=>{o.remove()})});function s(r){Xn[r?"unshift":"push"](()=>{i=r,t(0,i)})}return[i,s]}class PS extends bt{constructor(e){super(),vt(this,e,CS,AS,mt,{})}}function LS(n,e,t){let i;return Xe(n,yl,s=>t(0,i=s)),cn("playSound",s=>{const r=new Audio(`${i}/sounds/${s.fileName}`);r.volume=Math.max(0,Math.min(s.volume,1)),r.play()}),[]}class RS extends bt{constructor(e){super(),vt(this,e,LS,null,mt,{})}}function Df(n,e,t){const i=n.slice();return i[25]=e[t][0],i[26]=e[t][1],i}function If(n){let e,t,i,s,r,o,a,l=n[10].contract_title+"",c,f,h,u,p=n[10].contract_sub+"",g,_,m,d,v,y,M=n[10].buyer_name+"",E,A,T,x,w,b,D=n[10].location+"",U,P,O,V=n[6].label+"",q,k,B,Y,W,fe=n[10].sign+"",Z,z,X,ie=n[10].welcome+"",te,F,pe,Te=n[10].signiture+"",ae,oe,Re,he,Ce=n[10].decline_contract+"",_e,be,Oe,je=n[10].sign_contract+"",ze,qe,Ze,L,C;function Q(xe,Pe){if(xe[6].purchase_type=="purchase")return kS;if(xe[6].purchase_type=="tokens")return IS;if(xe[6].purchase_type=="rent")return DS}let se=Q(n),re=se&&se(n);function Ee(xe,Pe){if(xe[6].purchase_type=="purchase"&&xe[8]=="full"||xe[6].purchase_type=="tokens")return NS;if(xe[6].purchase_type=="purchase"&&xe[8]=="mortgage"||xe[6].purchase_type=="rent")return US}let Fe=Ee(n),Ae=Fe&&Fe(n),ee=n[4]&&Ff(n);return{c(){e=N("div"),t=N("div"),i=j(),s=N("div"),r=j(),o=N("div"),a=N("div"),c=ce(l),f=j(),h=N("div"),u=N("p"),g=ce(p),_=j(),m=ce(n[11]),d=ce(":"),v=j(),y=N("p"),E=ce(M),A=j(),T=N("span"),x=ce(n[5]),w=j(),b=N("p"),U=ce(D),P=j(),O=N("span"),q=ce(V),k=j(),re&&re.c(),B=j(),Ae&&Ae.c(),Y=j(),W=N("p"),Z=ce(fe),z=j(),X=N("p"),te=ce(ie),F=j(),pe=N("p"),ae=ce(Te),oe=j(),ee&&ee.c(),Re=j(),he=N("button"),_e=ce(Ce),be=j(),Oe=N("button"),ze=ce(je),I(t,"class","paper svelte-223dos"),Le(t,"transform","translate(-50%,-50%) rotate(3deg)"),I(s,"class","paper svelte-223dos"),Le(s,"transform","translate(-50%,-50%) rotate(1.5deg)"),I(a,"class","title svelte-223dos"),Le(u,"text-align","center"),I(u,"class","svelte-223dos"),I(T,"class","answer svelte-223dos"),I(y,"class","svelte-223dos"),I(O,"class","answer svelte-223dos"),I(b,"class","svelte-223dos"),I(W,"class","svelte-223dos"),Le(X,"text-align","center"),I(X,"class","svelte-223dos"),Le(pe,"text-align","center"),I(pe,"class","svelte-223dos"),I(h,"class","text svelte-223dos"),I(he,"class","button svelte-223dos"),Le(he,"left","5vh"),Le(he,"background-color","rgb(247, 72, 72)"),I(Oe,"class","button svelte-223dos"),Le(Oe,"right","5vh"),I(o,"class","paper svelte-223dos"),I(e,"class","main svelte-223dos")},m(xe,Pe){ve(xe,e,Pe),S(e,t),S(e,i),S(e,s),S(e,r),S(e,o),S(o,a),S(a,c),S(o,f),S(o,h),S(h,u),S(u,g),S(u,_),S(u,m),S(u,d),S(h,v),S(h,y),S(y,E),S(y,A),S(y,T),S(T,x),S(h,w),S(h,b),S(b,U),S(b,P),S(b,O),S(O,q),S(h,k),re&&re.m(h,null),S(h,B),Ae&&Ae.m(h,null),S(h,Y),S(h,W),S(W,Z),S(h,z),S(h,X),S(X,te),S(h,F),S(h,pe),S(pe,ae),S(h,oe),ee&&ee.m(h,null),S(o,Re),S(o,he),S(he,_e),S(o,be),S(o,Oe),S(Oe,ze),Ze=!0,L||(C=[Se(he,"click",n[14]),Se(Oe,"click",n[15])],L=!0)},p(xe,Pe){n=xe,(!Ze||Pe&1024)&&l!==(l=n[10].contract_title+"")&&me(c,l),(!Ze||Pe&1024)&&p!==(p=n[10].contract_sub+"")&&me(g,p),(!Ze||Pe&1024)&&M!==(M=n[10].buyer_name+"")&&me(E,M),(!Ze||Pe&32)&&me(x,n[5]),(!Ze||Pe&1024)&&D!==(D=n[10].location+"")&&me(U,D),(!Ze||Pe&64)&&V!==(V=n[6].label+"")&&me(q,V),se===(se=Q(n))&&re?re.p(n,Pe):(re&&re.d(1),re=se&&se(n),re&&(re.c(),re.m(h,B))),Fe===(Fe=Ee(n))&&Ae?Ae.p(n,Pe):(Ae&&Ae.d(1),Ae=Fe&&Fe(n),Ae&&(Ae.c(),Ae.m(h,Y))),(!Ze||Pe&1024)&&fe!==(fe=n[10].sign+"")&&me(Z,fe),(!Ze||Pe&1024)&&ie!==(ie=n[10].welcome+"")&&me(te,ie),(!Ze||Pe&1024)&&Te!==(Te=n[10].signiture+"")&&me(ae,Te),n[4]?ee?(ee.p(n,Pe),Pe&16&&de(ee,1)):(ee=Ff(n),ee.c(),de(ee,1),ee.m(h,null)):ee&&(ee.d(1),ee=null),(!Ze||Pe&1024)&&Ce!==(Ce=n[10].decline_contract+"")&&me(_e,Ce),(!Ze||Pe&1024)&&je!==(je=n[10].sign_contract+"")&&me(ze,je)},i(xe){Ze||(de(ee),Ln(()=>{!Ze||(qe||(qe=In(e,yo,{duration:200,easing:kn},!0)),qe.run(1))}),Ze=!0)},o(xe){qe||(qe=In(e,yo,{duration:200,easing:kn},!1)),qe.run(0),Ze=!1},d(xe){xe&&ge(e),re&&re.d(),Ae&&Ae.d(),ee&&ee.d(),xe&&qe&&qe.end(),L=!1,Lt(C)}}}function DS(n){let e,t=n[10].payments+"",i,s,r,o=n[6].purchase_plan.rent_period+"",a,l,c,f=n[10].payments_amount+"",h,u,p,g=n[13](n[6].price)+"",_;return{c(){e=N("p"),i=ce(t),s=j(),r=N("span"),a=ce(o),l=j(),c=N("p"),h=ce(f),u=j(),p=N("span"),_=ce(g),I(r,"class","answer svelte-223dos"),I(e,"class","svelte-223dos"),I(p,"class","answer svelte-223dos"),I(c,"class","svelte-223dos")},m(m,d){ve(m,e,d),S(e,i),S(e,s),S(e,r),S(r,a),ve(m,l,d),ve(m,c,d),S(c,h),S(c,u),S(c,p),S(p,_)},p(m,d){d&1024&&t!==(t=m[10].payments+"")&&me(i,t),d&64&&o!==(o=m[6].purchase_plan.rent_period+"")&&me(a,o),d&1024&&f!==(f=m[10].payments_amount+"")&&me(h,f),d&64&&g!==(g=m[13](m[6].price)+"")&&me(_,g)},d(m){m&&ge(e),m&&ge(l),m&&ge(c)}}}function IS(n){let e,t=n[10].payment_method+"",i,s,r,o=n[10].pay_full+"",a,l,c,f=n[10].price+"",h,u,p,g,_,m=n[6].price+"",d,v,y;return{c(){e=N("p"),i=ce(t),s=j(),r=N("button"),a=ce(o),l=j(),c=N("p"),h=ce(f),u=j(),p=N("span"),g=N("i"),_=j(),d=ce(m),I(r,"class","svelte-223dos"),Li(r,"answer",n[8]=="full"),I(e,"class","svelte-223dos"),I(g,"class","fa-solid fa-coin-front"),Le(g,"color","#68c074"),I(p,"class","answer svelte-223dos"),I(c,"class","svelte-223dos")},m(M,E){ve(M,e,E),S(e,i),S(e,s),S(e,r),S(r,a),ve(M,l,E),ve(M,c,E),S(c,h),S(c,u),S(c,p),S(p,g),S(p,_),S(p,d),v||(y=Se(r,"click",n[22]),v=!0)},p(M,E){E&1024&&t!==(t=M[10].payment_method+"")&&me(i,t),E&1024&&o!==(o=M[10].pay_full+"")&&me(a,o),E&256&&Li(r,"answer",M[8]=="full"),E&1024&&f!==(f=M[10].price+"")&&me(h,f),E&64&&m!==(m=M[6].price+"")&&me(d,m)},d(M){M&&ge(e),M&&ge(l),M&&ge(c),v=!1,y()}}}function kS(n){let e,t=n[10].payment_method+"",i,s,r,o=n[10].pay_full+"",a,l,c,f,h,u,p,g=n[2].canMortgage&&kf(n),_=n[8]=="full"&&Uf(n),m=n[8]=="mortgage"&&Nf(n);return{c(){e=N("p"),i=ce(t),s=j(),r=N("button"),a=ce(o),l=j(),g&&g.c(),c=j(),_&&_.c(),f=j(),m&&m.c(),h=ri(),I(r,"class","svelte-223dos"),Li(r,"answer",n[8]=="full"),I(e,"class","svelte-223dos")},m(d,v){ve(d,e,v),S(e,i),S(e,s),S(e,r),S(r,a),S(e,l),g&&g.m(e,null),ve(d,c,v),_&&_.m(d,v),ve(d,f,v),m&&m.m(d,v),ve(d,h,v),u||(p=Se(r,"click",n[18]),u=!0)},p(d,v){v&1024&&t!==(t=d[10].payment_method+"")&&me(i,t),v&1024&&o!==(o=d[10].pay_full+"")&&me(a,o),v&256&&Li(r,"answer",d[8]=="full"),d[2].canMortgage?g?g.p(d,v):(g=kf(d),g.c(),g.m(e,null)):g&&(g.d(1),g=null),d[8]=="full"?_?_.p(d,v):(_=Uf(d),_.c(),_.m(f.parentNode,f)):_&&(_.d(1),_=null),d[8]=="mortgage"?m?m.p(d,v):(m=Nf(d),m.c(),m.m(h.parentNode,h)):m&&(m.d(1),m=null)},d(d){d&&ge(e),g&&g.d(),d&&ge(c),_&&_.d(d),d&&ge(f),m&&m.d(d),d&&ge(h),u=!1,p()}}}function kf(n){let e,t,i=n[10].pay_mortgage+"",s,r,o;return{c(){e=ce("/ "),t=N("button"),s=ce(i),I(t,"class","svelte-223dos"),Li(t,"answer",n[8]=="mortgage")},m(a,l){ve(a,e,l),ve(a,t,l),S(t,s),r||(o=Se(t,"click",n[19]),r=!0)},p(a,l){l&1024&&i!==(i=a[10].pay_mortgage+"")&&me(s,i),l&256&&Li(t,"answer",a[8]=="mortgage")},d(a){a&&ge(e),a&&ge(t),r=!1,o()}}}function Uf(n){let e,t=n[10].price+"",i,s,r,o=n[13](n[6].price)+"",a;return{c(){e=N("p"),i=ce(t),s=j(),r=N("span"),a=ce(o),I(r,"class","answer svelte-223dos"),I(e,"class","svelte-223dos")},m(l,c){ve(l,e,c),S(e,i),S(e,s),S(e,r),S(r,a)},p(l,c){c&1024&&t!==(t=l[10].price+"")&&me(i,t),c&64&&o!==(o=l[13](l[6].price)+"")&&me(a,o)},d(l){l&&ge(e)}}}function Nf(n){let e,t=n[10].mortgage_plan+"",i,s,r,o,a=n[10].amount_of_payments+"",l,c,f,h,u,p,g,_,m,d,v=Ts(n[10].payments_interest,n[2].interestRate)+"",y,M,E,A=n[13]((n[6].price-n[7])*Math.pow(1+n[2].interestRate/100,n[1])/n[1])+"",T,x,w,b=Ts(n[10].downpayment,n[2].downPayment)+"",D,U,P,O=n[13](n[7])+"",V,q,k,B=Object.entries(n[2].paymentIntervals),Y=[];for(let W=0;W<B.length;W+=1)Y[W]=Of(Df(n,B,W));return{c(){e=N("p"),i=ce(t),s=j();for(let W=0;W<Y.length;W+=1)Y[W].c();r=j(),o=N("p"),l=ce(a),c=j(),f=N("span"),h=N("input"),p=j(),g=N("span"),_=ce(n[1]),m=j(),d=N("p"),y=ce(v),M=j(),E=N("span"),T=ce(A),x=j(),w=N("p"),D=ce(b),U=j(),P=N("span"),V=ce(O),I(e,"class","svelte-223dos"),I(h,"type","range"),I(h,"min",1),I(h,"max",u=n[2].paymentIntervals[n[0]][1]),Le(h,"background",n[9]),I(h,"class","mortgageRange svelte-223dos"),I(g,"class","answer svelte-223dos"),I(o,"class","svelte-223dos"),I(E,"class","answer svelte-223dos"),I(d,"class","svelte-223dos"),I(P,"class","answer svelte-223dos"),I(w,"class","svelte-223dos")},m(W,fe){ve(W,e,fe),S(e,i),S(e,s);for(let Z=0;Z<Y.length;Z+=1)Y[Z]&&Y[Z].m(e,null);ve(W,r,fe),ve(W,o,fe),S(o,l),S(o,c),S(o,f),S(f,h),bn(h,n[1]),S(f,p),S(f,g),S(g,_),ve(W,m,fe),ve(W,d,fe),S(d,y),S(d,M),S(d,E),S(E,T),ve(W,x,fe),ve(W,w,fe),S(w,D),S(w,U),S(w,P),S(P,V),q||(k=[Se(h,"change",n[21]),Se(h,"input",n[21])],q=!0)},p(W,fe){if(fe&1024&&t!==(t=W[10].mortgage_plan+"")&&me(i,t),fe&7){B=Object.entries(W[2].paymentIntervals);let Z;for(Z=0;Z<B.length;Z+=1){const z=Df(W,B,Z);Y[Z]?Y[Z].p(z,fe):(Y[Z]=Of(z),Y[Z].c(),Y[Z].m(e,null))}for(;Z<Y.length;Z+=1)Y[Z].d(1);Y.length=B.length}fe&1024&&a!==(a=W[10].amount_of_payments+"")&&me(l,a),fe&5&&u!==(u=W[2].paymentIntervals[W[0]][1])&&I(h,"max",u),fe&512&&Le(h,"background",W[9]),fe&2&&bn(h,W[1]),fe&2&&me(_,W[1]),fe&1028&&v!==(v=Ts(W[10].payments_interest,W[2].interestRate)+"")&&me(y,v),fe&198&&A!==(A=W[13]((W[6].price-W[7])*Math.pow(1+W[2].interestRate/100,W[1])/W[1])+"")&&me(T,A),fe&1028&&b!==(b=Ts(W[10].downpayment,W[2].downPayment)+"")&&me(D,b),fe&128&&O!==(O=W[13](W[7])+"")&&me(V,O)},d(W){W&&ge(e),si(Y,W),W&&ge(r),W&&ge(o),W&&ge(m),W&&ge(d),W&&ge(x),W&&ge(w),q=!1,Lt(k)}}}function Of(n){let e,t=n[25]+"",i,s,r,o;function a(){return n[20](n[25])}return{c(){e=N("button"),i=ce(t),s=ce(` 
								/`),I(e,"class","svelte-223dos"),Li(e,"answer",n[0]==n[25])},m(l,c){ve(l,e,c),S(e,i),ve(l,s,c),r||(o=Se(e,"click",a),r=!0)},p(l,c){n=l,c&4&&t!==(t=n[25]+"")&&me(i,t),c&5&&Li(e,"answer",n[0]==n[25])},d(l){l&&ge(e),l&&ge(s),r=!1,o()}}}function US(n){let e,t=Ts(n[10].rent_acknowledgment,n[2].gracePeriod)+"",i;return{c(){e=N("p"),i=ce(t),Le(e,"color","red"),I(e,"class","svelte-223dos")},m(s,r){ve(s,e,r),S(e,i)},p(s,r){r&1028&&t!==(t=Ts(s[10].rent_acknowledgment,s[2].gracePeriod)+"")&&me(i,t)},d(s){s&&ge(e)}}}function NS(n){let e,t=n[10].acknowledgments+"",i,s,r,o=n[10].acknowledgments2+"",a;return{c(){e=N("p"),i=ce(t),s=j(),r=N("p"),a=ce(o),I(e,"class","svelte-223dos"),I(r,"class","svelte-223dos")},m(l,c){ve(l,e,c),S(e,i),ve(l,s,c),ve(l,r,c),S(r,a)},p(l,c){c&1024&&t!==(t=l[10].acknowledgments+"")&&me(i,t),c&1024&&o!==(o=l[10].acknowledgments2+"")&&me(a,o)},d(l){l&&ge(e),l&&ge(s),l&&ge(r)}}}function Ff(n){let e,t,i;return{c(){e=N("p"),t=ce(n[5]),I(e,"class","signiture svelte-223dos")},m(s,r){ve(s,e,r),S(e,t)},p(s,r){r&32&&me(t,s[5])},i(s){i||Ln(()=>{i=Vd(e,n[12],{}),i.start()})},o:Gt,d(s){s&&ge(e)}}}function OS(n){let e,t,i=n[3]&&If(n);return{c(){i&&i.c(),e=ri()},m(s,r){i&&i.m(s,r),ve(s,e,r),t=!0},p(s,[r]){s[3]?i?(i.p(s,r),r&8&&de(i,1)):(i=If(s),i.c(),de(i,1),i.m(e.parentNode,e)):i&&(dn(),ye(i,1,1,()=>{i=null}),pn())},i(s){t||(de(i),t=!0)},o(s){ye(i),t=!1},d(s){i&&i.d(s),s&&ge(e)}}}function Ts(n,...e){let t=0;return n.replace(/%[sd]/g,()=>String(e[t++]))}function FS(n,e,t){let i,s,r,o,a,l;Xe(n,u2,U=>t(2,o=U)),Xe(n,Mo,U=>t(23,a=U)),Xe(n,bo,U=>t(10,l=U));let c=!1,f=!1;const h=new Date,u=`${h.getMonth()+1}/${h.getDate()}/${h.getFullYear()}`,p=(U,{speed:P=1.5}={})=>{var q;const O=(q=U.textContent)!=null?q:"";return{duration:O.length/(P*.01),tick:k=>{const B=Math.trunc(O.length*k);U.textContent=O.slice(0,B)}}};let g="Skeleton Networks",_={label:"Grove St 1",purchase_type:"purchase",purchase_plan:{rent_period:"Daily"},price:13e3},m=o.downPayment/100*_.price,d="full",v=Object.keys(o.paymentIntervals)[0];function y(U){return new Intl.NumberFormat("en-US",{style:"currency",currency:a,minimumFractionDigits:0,maximumFractionDigits:0}).format(U)}cn("showSaleContract",U=>{t(5,g=U.buyer),t(6,_=U.property),t(7,m=o.downPayment/100*_.price),t(8,d="full"),t(0,v=Object.keys(o.paymentIntervals)[0]),t(4,f=!1),t(3,c=!0)});function M(){gt("popupValue",!1),t(3,c=!1)}function E(){f||(t(4,f=!0),setTimeout(()=>{gt("popupValue",{payment:d,mortgagePlan:v,mortgageLength:A}),t(3,c=!1)},3e3))}let A=1;const T=()=>t(8,d="full"),x=()=>t(8,d="mortgage"),w=U=>{t(0,v=U),t(1,A=1)};function b(){A=Qi(this.value),t(1,A)}const D=()=>t(8,d="full");return n.$$.update=()=>{n.$$.dirty&5&&v&&o.paymentIntervals&&o.paymentIntervals[v]&&o.paymentIntervals[v][1]&&t(17,i=o.paymentIntervals[v][1]),n.$$.dirty&131074&&t(16,s=(A-1)/(i-1)*100),n.$$.dirty&65536&&t(9,r=`
		linear-gradient(to right, #71cf7d ${s}%, #ddd ${s}%)
	`)},t(17,i=0),[v,A,o,c,f,g,_,m,d,r,l,u,p,y,M,E,s,i,T,x,w,b,D]}class zS extends bt{constructor(e){super(),vt(this,e,FS,OS,mt,{})}}function BS(n){let e,t,i,s,r,o,a,l,c,f,h,u,p,g,_;t=new eS({}),s=new iS({}),o=new ES({}),l=new PS({}),f=new RS({}),u=new zS({});let m=!1;return{c(){e=N("main"),$e(t.$$.fragment),i=j(),$e(s.$$.fragment),r=j(),$e(o.$$.fragment),a=j(),$e(l.$$.fragment),c=j(),$e(f.$$.fragment),h=j(),$e(u.$$.fragment),p=j(),g=ri(),I(e,"id","main"),I(e,"class","svelte-a4h32x")},m(d,v){ve(d,e,v),Ke(t,e,null),S(e,i),Ke(s,e,null),S(e,r),Ke(o,e,null),S(e,a),Ke(l,e,null),S(e,c),Ke(f,e,null),S(e,h),Ke(u,e,null),ve(d,p,v),ve(d,g,v),_=!0},p(d,[v]){},i(d){_||(de(t.$$.fragment,d),de(s.$$.fragment,d),de(o.$$.fragment,d),de(l.$$.fragment,d),de(f.$$.fragment,d),de(u.$$.fragment,d),de(m),_=!0)},o(d){ye(t.$$.fragment,d),ye(s.$$.fragment,d),ye(o.$$.fragment,d),ye(l.$$.fragment,d),ye(f.$$.fragment,d),ye(u.$$.fragment,d),ye(m),_=!1},d(d){d&&ge(e),Qe(t),Qe(s),Qe(o),Qe(l),Qe(f),Qe(u),d&&ge(p),d&&ge(g)}}}function GS(n,e,t){let i,s,r,o,a,l,c,f,h;Xe(n,co,m=>t(1,i=m)),Xe(n,$a,m=>t(2,s=m)),Xe(n,lo,m=>t(3,r=m)),Xe(n,Ja,m=>t(4,o=m)),Xe(n,fd,m=>t(0,a=m)),Xe(n,Mo,m=>t(5,l=m)),Xe(n,Qa,m=>t(6,c=m)),Xe(n,Ka,m=>t(7,f=m)),Xe(n,bo,m=>t(8,h=m)),cn("initFurniture",m=>{Jt(Ja,o=m.sections,o),Jt($a,s=m.furniture,s),o.forEach(async function(d){const v=await hu("categories",d);Jt(lo,r[d]=v,r)}),s.forEach(async function(d){Jt(co,i[d.model]=`nui://sn_lib/images/props/${d.model}.webp`,i)}),Jt(bo,h=m.uiLocale,h),Jt(Ka,f=m.panelLocale,f),Jt(Qa,c=m.keysLocale,c),Jt(Mo,l=m.currencyID,l),g(m.primaryColor)}),a&&(o.forEach(async function(m){const d=await hu("categories",m);Jt(lo,r[m]=d,r)}),s.forEach(async function(m){Jt(co,i[m.model]=`nui://sn_lib/images/props/${m.model}.webp`,i)}));const u=document.documentElement,p=window.getComputedStyle(u);function g(m){u.style.setProperty("--primary",m);const d=ht(m);u.style.setProperty("--primary-alpha25",d.alpha(.25).css()),u.style.setProperty("--primary-alpha50",d.alpha(.5).css()),u.style.setProperty("--primary-alpha8",d.alpha(.8).css()),u.style.setProperty("--primary-dark",d.shade(.2).css()),u.style.setProperty("--primary-dark2",d.shade(.2).alpha(.85).css()),u.style.setProperty("--primary-dark2-alpha",d.shade(.8).alpha(.85).css())}const _=p.getPropertyValue("--primary").trim();return g(_),[a]}class HS extends bt{constructor(e){super(),vt(this,e,GS,BS,mt,{})}}new HS({target:document.getElementById("app")});gt("uiLoaded");
