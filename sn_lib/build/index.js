const fh=function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerpolicy&&(s.referrerPolicy=r.referrerpolicy),r.crossorigin==="use-credentials"?s.credentials="include":r.crossorigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}};fh();function Ot(){}const Eu=i=>i;function sa(i,e){for(const t in e)i[t]=e[t];return i}function Tu(i){return i()}function qa(){return Object.create(null)}function En(i){i.forEach(Tu)}function rs(i){return typeof i=="function"}function xt(i,e){return i!=i?e==e:i!==e||i&&typeof i=="object"||typeof i=="function"}let ls;function mi(i,e){return ls||(ls=document.createElement("a")),ls.href=e,i===ls.href}function hh(i){return Object.keys(i).length===0}function ya(i,...e){if(i==null)return Ot;const t=i.subscribe(...e);return t.unsubscribe?()=>t.unsubscribe():t}function ss(i){let e;return ya(i,t=>e=t)(),e}function ct(i,e,t){i.$$.on_destroy.push(ya(e,t))}function ni(i,e,t,n){if(i){const r=Au(i,e,t,n);return i[0](r)}}function Au(i,e,t,n){return i[1]&&n?sa(t.ctx.slice(),i[1](n(e))):t.ctx}function ii(i,e,t,n){if(i[2]&&n){const r=i[2](n(t));if(e.dirty===void 0)return r;if(typeof r=="object"){const s=[],o=Math.max(e.dirty.length,r.length);for(let a=0;a<o;a+=1)s[a]=e.dirty[a]|r[a];return s}return e.dirty|r}return e.dirty}function ri(i,e,t,n,r,s){if(r){const o=Au(e,t,n,s);i.p(o,r)}}function si(i){if(i.ctx.length>32){const e=[],t=i.ctx.length/32;for(let n=0;n<t;n++)e[n]=-1;return e}return-1}function dh(i){const e={};for(const t in i)t[0]!=="$"&&(e[t]=i[t]);return e}function Ya(i,e){const t={};e=new Set(e);for(const n in i)!e.has(n)&&n[0]!=="$"&&(t[n]=i[n]);return t}function Xr(i,e,t){return i.set(t),e}function ph(i){return i&&rs(i.destroy)?i.destroy:Ot}function Za(i){const e=typeof i=="string"&&i.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);return e?[parseFloat(e[1]),e[2]||"px"]:[i,"px"]}const Cu=typeof window!="undefined";let mh=Cu?()=>window.performance.now():()=>Date.now(),Sa=Cu?i=>requestAnimationFrame(i):Ot;const fr=new Set;function Pu(i){fr.forEach(e=>{e.c(i)||(fr.delete(e),e.f())}),fr.size!==0&&Sa(Pu)}function gh(i){let e;return fr.size===0&&Sa(Pu),{promise:new Promise(t=>{fr.add(e={c:i,f:t})}),abort(){fr.delete(e)}}}function K(i,e){i.appendChild(e)}function Lu(i){if(!i)return document;const e=i.getRootNode?i.getRootNode():i.ownerDocument;return e&&e.host?e:i.ownerDocument}function _h(i){const e=le("style");return vh(Lu(i),e),e.sheet}function vh(i,e){return K(i.head||i,e),e.sheet}function Ue(i,e,t){i.insertBefore(e,t||null)}function Re(i){i.parentNode&&i.parentNode.removeChild(i)}function Gs(i,e){for(let t=0;t<i.length;t+=1)i[t]&&i[t].d(e)}function le(i){return document.createElement(i)}function Nt(i){return document.createTextNode(i)}function xe(){return Nt(" ")}function bi(){return Nt("")}function tt(i,e,t,n){return i.addEventListener(e,t,n),()=>i.removeEventListener(e,t,n)}function re(i,e,t){t==null?i.removeAttribute(e):i.getAttribute(e)!==t&&i.setAttribute(e,t)}function bh(i){return Array.from(i.childNodes)}function cn(i,e){e=""+e,i.data!==e&&(i.data=e)}function Qa(i,e){i.value=e==null?"":e}function Oe(i,e,t,n){t==null?i.style.removeProperty(e):i.style.setProperty(e,t,n?"important":"")}function Ka(i,e,t){i.classList[t?"add":"remove"](e)}function Ru(i,e,{bubbles:t=!1,cancelable:n=!1}={}){const r=document.createEvent("CustomEvent");return r.initCustomEvent(i,t,n,e),r}const Vs=new Map;let Hs=0;function xh(i){let e=5381,t=i.length;for(;t--;)e=(e<<5)-e^i.charCodeAt(t);return e>>>0}function Mh(i,e){const t={stylesheet:_h(e),rules:{}};return Vs.set(i,t),t}function Ja(i,e,t,n,r,s,o,a=0){const l=16.666/n;let c=`{
`;for(let m=0;m<=1;m+=l){const f=e+(t-e)*s(m);c+=m*100+`%{${o(f,1-f)}}
`}const u=c+`100% {${o(t,1-t)}}
}`,h=`__svelte_${xh(u)}_${a}`,d=Lu(i),{stylesheet:p,rules:g}=Vs.get(d)||Mh(d,i);g[h]||(g[h]=!0,p.insertRule(`@keyframes ${h} ${u}`,p.cssRules.length));const _=i.style.animation||"";return i.style.animation=`${_?`${_}, `:""}${h} ${n}ms linear ${r}ms 1 both`,Hs+=1,h}function yh(i,e){const t=(i.style.animation||"").split(", "),n=t.filter(e?s=>s.indexOf(e)<0:s=>s.indexOf("__svelte")===-1),r=t.length-n.length;r&&(i.style.animation=n.join(", "),Hs-=r,Hs||Sh())}function Sh(){Sa(()=>{Hs||(Vs.forEach(i=>{const{ownerNode:e}=i.stylesheet;e&&Re(e)}),Vs.clear())})}let Qr;function qr(i){Qr=i}function Sr(){if(!Qr)throw new Error("Function called outside component initialization");return Qr}function wr(i){Sr().$$.on_mount.push(i)}function st(i){Sr().$$.on_destroy.push(i)}function Zs(){const i=Sr();return(e,t,{cancelable:n=!1}={})=>{const r=i.$$.callbacks[e];if(r){const s=Ru(e,t,{cancelable:n});return r.slice().forEach(o=>{o.call(i,s)}),!s.defaultPrevented}return!0}}function xn(i,e){return Sr().$$.context.set(i,e),e}function On(i){return Sr().$$.context.get(i)}function gr(i,e){const t=i.$$.callbacks[e.type];t&&t.slice().forEach(n=>n.call(this,e))}const ar=[],$n=[];let hr=[];const oa=[],Du=Promise.resolve();let aa=!1;function Iu(){aa||(aa=!0,Du.then(Uu))}function Kr(){return Iu(),Du}function ei(i){hr.push(i)}function Qs(i){oa.push(i)}const ho=new Set;let Bi=0;function Uu(){if(Bi!==0)return;const i=Qr;do{try{for(;Bi<ar.length;){const e=ar[Bi];Bi++,qr(e),wh(e.$$)}}catch(e){throw ar.length=0,Bi=0,e}for(qr(null),ar.length=0,Bi=0;$n.length;)$n.pop()();for(let e=0;e<hr.length;e+=1){const t=hr[e];ho.has(t)||(ho.add(t),t())}hr.length=0}while(ar.length);for(;oa.length;)oa.pop()();aa=!1,ho.clear(),qr(i)}function wh(i){if(i.fragment!==null){i.update(),En(i.before_update);const e=i.dirty;i.dirty=[-1],i.fragment&&i.fragment.p(i.ctx,e),i.after_update.forEach(ei)}}function Eh(i){const e=[],t=[];hr.forEach(n=>i.indexOf(n)===-1?e.push(n):t.push(n)),t.forEach(n=>n()),hr=e}let Ur;function Th(){return Ur||(Ur=Promise.resolve(),Ur.then(()=>{Ur=null})),Ur}function po(i,e,t){i.dispatchEvent(Ru(`${e?"intro":"outro"}${t}`))}const ks=new Set;let Qn;function zn(){Qn={r:0,c:[],p:Qn}}function kn(){Qn.r||En(Qn.c),Qn=Qn.p}function ge(i,e){i&&i.i&&(ks.delete(i),i.i(e))}function we(i,e,t,n){if(i&&i.o){if(ks.has(i))return;ks.add(i),Qn.c.push(()=>{ks.delete(i),n&&(t&&i.d(1),n())}),i.o(e)}else n&&n()}const Ah={duration:0};function Fn(i,e,t,n){const r={direction:"both"};let s=e(i,t,r),o=n?0:1,a=null,l=null,c=null;function u(){c&&yh(i,c)}function h(p,g){const _=p.b-o;return g*=Math.abs(_),{a:o,b:p.b,d:_,duration:g,start:p.start,end:p.start+g,group:p.group}}function d(p){const{delay:g=0,duration:_=300,easing:m=Eu,tick:f=Ot,css:b}=s||Ah,M={start:mh()+g,b:p};p||(M.group=Qn,Qn.r+=1),a||l?l=M:(b&&(u(),c=Ja(i,o,p,_,g,m,b)),p&&f(0,1),a=h(M,_),ei(()=>po(i,p,"start")),gh(v=>{if(l&&v>l.start&&(a=h(l,_),l=null,po(i,a.b,"start"),b&&(u(),c=Ja(i,o,a.b,a.duration,0,m,s.css))),a){if(v>=a.end)f(o=a.b,1-o),po(i,a.b,"end"),l||(a.b?u():--a.group.r||En(a.group.c)),a=null;else if(v>=a.start){const w=v-a.start;o=a.a+a.d*m(w/a.duration),f(o,1-o)}}return!!(a||l)}))}return{run(p){rs(s)?Th().then(()=>{s=s(r),d(p)}):d(p)},end(){u(),a=l=null}}}function Ks(i,e,t){const n=i.$$.props[e];n!==void 0&&(i.$$.bound[n]=t,t(i.$$.ctx[n]))}function ht(i){i&&i.c()}function at(i,e,t,n){const{fragment:r,after_update:s}=i.$$;r&&r.m(e,t),n||ei(()=>{const o=i.$$.on_mount.map(Tu).filter(rs);i.$$.on_destroy?i.$$.on_destroy.push(...o):En(o),i.$$.on_mount=[]}),s.forEach(ei)}function lt(i,e){const t=i.$$;t.fragment!==null&&(Eh(t.after_update),En(t.on_destroy),t.fragment&&t.fragment.d(e),t.on_destroy=t.fragment=null,t.ctx=[])}function Ch(i,e){i.$$.dirty[0]===-1&&(ar.push(i),Iu(),i.$$.dirty.fill(0)),i.$$.dirty[e/31|0]|=1<<e%31}function Tt(i,e,t,n,r,s,o,a=[-1]){const l=Qr;qr(i);const c=i.$$={fragment:null,ctx:[],props:s,update:Ot,not_equal:r,bound:qa(),on_mount:[],on_destroy:[],on_disconnect:[],before_update:[],after_update:[],context:new Map(e.context||(l?l.$$.context:[])),callbacks:qa(),dirty:a,skip_bound:!1,root:e.target||l.$$.root};o&&o(c.root);let u=!1;if(c.ctx=t?t(i,e.props||{},(h,d,...p)=>{const g=p.length?p[0]:d;return c.ctx&&r(c.ctx[h],c.ctx[h]=g)&&(!c.skip_bound&&c.bound[h]&&c.bound[h](g),u&&Ch(i,h)),d}):[],c.update(),u=!0,En(c.before_update),c.fragment=n?n(c.ctx):!1,e.target){if(e.hydrate){const h=bh(e.target);c.fragment&&c.fragment.l(h),h.forEach(Re)}else c.fragment&&c.fragment.c();e.intro&&ge(i.$$.fragment),at(i,e.target,e.anchor,e.customElement),Uu()}qr(l)}class At{$destroy(){lt(this,1),this.$destroy=Ot}$on(e,t){if(!rs(t))return Ot;const n=this.$$.callbacks[e]||(this.$$.callbacks[e]=[]);return n.push(t),()=>{const r=n.indexOf(t);r!==-1&&n.splice(r,1)}}$set(e){this.$$set&&!hh(e)&&(this.$$.skip_bound=!0,this.$$set(e),this.$$.skip_bound=!1)}}const{min:Ph,max:Lh}=Math;var Oi=(i,e=0,t=1)=>Ph(Lh(e,i),t),wa=i=>{i._clipped=!1,i._unclipped=i.slice(0);for(let e=0;e<=3;e++)e<3?((i[e]<0||i[e]>255)&&(i._clipped=!0),i[e]=Oi(i[e],0,255)):e===3&&(i[e]=Oi(i[e],0,1));return i};const Nu={};for(let i of["Boolean","Number","String","Function","Array","Date","RegExp","Undefined","Null"])Nu[`[object ${i}]`]=i.toLowerCase();function Fe(i){return Nu[Object.prototype.toString.call(i)]||"object"}var Ne=(i,e=null)=>i.length>=3?Array.prototype.slice.call(i):Fe(i[0])=="object"&&e?e.split("").filter(t=>i[0][t]!==void 0).map(t=>i[0][t]):i[0].slice(0),Er=i=>{if(i.length<2)return null;const e=i.length-1;return Fe(i[e])=="string"?i[e].toLowerCase():null};const{PI:Js,min:Ou,max:zu}=Math,dn=i=>Math.round(i*100)/100,la=i=>Math.round(i*100)/100,Zn=Js*2,mo=Js/3,Rh=Js/180,Dh=180/Js;function ku(i){return[...i.slice(0,3).reverse(),...i.slice(3)]}var De={format:{},autodetect:[]};class ee{constructor(...e){const t=this;if(Fe(e[0])==="object"&&e[0].constructor&&e[0].constructor===this.constructor)return e[0];let n=Er(e),r=!1;if(!n){r=!0,De.sorted||(De.autodetect=De.autodetect.sort((s,o)=>o.p-s.p),De.sorted=!0);for(let s of De.autodetect)if(n=s.test(...e),n)break}if(De.format[n]){const s=De.format[n].apply(null,r?e:e.slice(0,-1));t._rgb=wa(s)}else throw new Error("unknown format: "+e);t._rgb.length===3&&t._rgb.push(1)}toString(){return Fe(this.hex)=="function"?this.hex():`[${this._rgb.join(",")}]`}}const Ih="3.1.2",We=(...i)=>new ee(...i);We.version=Ih;const _r={aliceblue:"#f0f8ff",antiquewhite:"#faebd7",aqua:"#00ffff",aquamarine:"#7fffd4",azure:"#f0ffff",beige:"#f5f5dc",bisque:"#ffe4c4",black:"#000000",blanchedalmond:"#ffebcd",blue:"#0000ff",blueviolet:"#8a2be2",brown:"#a52a2a",burlywood:"#deb887",cadetblue:"#5f9ea0",chartreuse:"#7fff00",chocolate:"#d2691e",coral:"#ff7f50",cornflowerblue:"#6495ed",cornsilk:"#fff8dc",crimson:"#dc143c",cyan:"#00ffff",darkblue:"#00008b",darkcyan:"#008b8b",darkgoldenrod:"#b8860b",darkgray:"#a9a9a9",darkgreen:"#006400",darkgrey:"#a9a9a9",darkkhaki:"#bdb76b",darkmagenta:"#8b008b",darkolivegreen:"#556b2f",darkorange:"#ff8c00",darkorchid:"#9932cc",darkred:"#8b0000",darksalmon:"#e9967a",darkseagreen:"#8fbc8f",darkslateblue:"#483d8b",darkslategray:"#2f4f4f",darkslategrey:"#2f4f4f",darkturquoise:"#00ced1",darkviolet:"#9400d3",deeppink:"#ff1493",deepskyblue:"#00bfff",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1e90ff",firebrick:"#b22222",floralwhite:"#fffaf0",forestgreen:"#228b22",fuchsia:"#ff00ff",gainsboro:"#dcdcdc",ghostwhite:"#f8f8ff",gold:"#ffd700",goldenrod:"#daa520",gray:"#808080",green:"#008000",greenyellow:"#adff2f",grey:"#808080",honeydew:"#f0fff0",hotpink:"#ff69b4",indianred:"#cd5c5c",indigo:"#4b0082",ivory:"#fffff0",khaki:"#f0e68c",laserlemon:"#ffff54",lavender:"#e6e6fa",lavenderblush:"#fff0f5",lawngreen:"#7cfc00",lemonchiffon:"#fffacd",lightblue:"#add8e6",lightcoral:"#f08080",lightcyan:"#e0ffff",lightgoldenrod:"#fafad2",lightgoldenrodyellow:"#fafad2",lightgray:"#d3d3d3",lightgreen:"#90ee90",lightgrey:"#d3d3d3",lightpink:"#ffb6c1",lightsalmon:"#ffa07a",lightseagreen:"#20b2aa",lightskyblue:"#87cefa",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#b0c4de",lightyellow:"#ffffe0",lime:"#00ff00",limegreen:"#32cd32",linen:"#faf0e6",magenta:"#ff00ff",maroon:"#800000",maroon2:"#7f0000",maroon3:"#b03060",mediumaquamarine:"#66cdaa",mediumblue:"#0000cd",mediumorchid:"#ba55d3",mediumpurple:"#9370db",mediumseagreen:"#3cb371",mediumslateblue:"#7b68ee",mediumspringgreen:"#00fa9a",mediumturquoise:"#48d1cc",mediumvioletred:"#c71585",midnightblue:"#191970",mintcream:"#f5fffa",mistyrose:"#ffe4e1",moccasin:"#ffe4b5",navajowhite:"#ffdead",navy:"#000080",oldlace:"#fdf5e6",olive:"#808000",olivedrab:"#6b8e23",orange:"#ffa500",orangered:"#ff4500",orchid:"#da70d6",palegoldenrod:"#eee8aa",palegreen:"#98fb98",paleturquoise:"#afeeee",palevioletred:"#db7093",papayawhip:"#ffefd5",peachpuff:"#ffdab9",peru:"#cd853f",pink:"#ffc0cb",plum:"#dda0dd",powderblue:"#b0e0e6",purple:"#800080",purple2:"#7f007f",purple3:"#a020f0",rebeccapurple:"#663399",red:"#ff0000",rosybrown:"#bc8f8f",royalblue:"#4169e1",saddlebrown:"#8b4513",salmon:"#fa8072",sandybrown:"#f4a460",seagreen:"#2e8b57",seashell:"#fff5ee",sienna:"#a0522d",silver:"#c0c0c0",skyblue:"#87ceeb",slateblue:"#6a5acd",slategray:"#708090",slategrey:"#708090",snow:"#fffafa",springgreen:"#00ff7f",steelblue:"#4682b4",tan:"#d2b48c",teal:"#008080",thistle:"#d8bfd8",tomato:"#ff6347",turquoise:"#40e0d0",violet:"#ee82ee",wheat:"#f5deb3",white:"#ffffff",whitesmoke:"#f5f5f5",yellow:"#ffff00",yellowgreen:"#9acd32"},Uh=/^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,Nh=/^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/,Fu=i=>{if(i.match(Uh)){(i.length===4||i.length===7)&&(i=i.substr(1)),i.length===3&&(i=i.split(""),i=i[0]+i[0]+i[1]+i[1]+i[2]+i[2]);const e=parseInt(i,16),t=e>>16,n=e>>8&255,r=e&255;return[t,n,r,1]}if(i.match(Nh)){(i.length===5||i.length===9)&&(i=i.substr(1)),i.length===4&&(i=i.split(""),i=i[0]+i[0]+i[1]+i[1]+i[2]+i[2]+i[3]+i[3]);const e=parseInt(i,16),t=e>>24&255,n=e>>16&255,r=e>>8&255,s=Math.round((e&255)/255*100)/100;return[t,n,r,s]}throw new Error(`unknown hex color: ${i}`)},{round:cs}=Math,Bu=(...i)=>{let[e,t,n,r]=Ne(i,"rgba"),s=Er(i)||"auto";r===void 0&&(r=1),s==="auto"&&(s=r<1?"rgba":"rgb"),e=cs(e),t=cs(t),n=cs(n);const o=e<<16|t<<8|n;let a="000000"+o.toString(16);a=a.substr(a.length-6);let l="0"+cs(r*255).toString(16);switch(l=l.substr(l.length-2),s.toLowerCase()){case"rgba":return`#${a}${l}`;case"argb":return`#${l}${a}`;default:return`#${a}`}};ee.prototype.name=function(){const i=Bu(this._rgb,"rgb");for(let e of Object.keys(_r))if(_r[e]===i)return e.toLowerCase();return i};De.format.named=i=>{if(i=i.toLowerCase(),_r[i])return Fu(_r[i]);throw new Error("unknown color name: "+i)};De.autodetect.push({p:5,test:(i,...e)=>{if(!e.length&&Fe(i)==="string"&&_r[i.toLowerCase()])return"named"}});ee.prototype.alpha=function(i,e=!1){return i!==void 0&&Fe(i)==="number"?e?(this._rgb[3]=i,this):new ee([this._rgb[0],this._rgb[1],this._rgb[2],i],"rgb"):this._rgb[3]};ee.prototype.clipped=function(){return this._rgb._clipped||!1};const In={Kn:18,labWhitePoint:"d65",Xn:.95047,Yn:1,Zn:1.08883,t0:.137931034,t1:.206896552,t2:.12841855,t3:.008856452,kE:216/24389,kKE:8,kK:24389/27,RefWhiteRGB:{X:.95047,Y:1,Z:1.08883},MtxRGB2XYZ:{m00:.4124564390896922,m01:.21267285140562253,m02:.0193338955823293,m10:.357576077643909,m11:.715152155287818,m12:.11919202588130297,m20:.18043748326639894,m21:.07217499330655958,m22:.9503040785363679},MtxXYZ2RGB:{m00:3.2404541621141045,m01:-.9692660305051868,m02:.055643430959114726,m10:-1.5371385127977166,m11:1.8760108454466942,m12:-.2040259135167538,m20:-.498531409556016,m21:.041556017530349834,m22:1.0572251882231791},As:.9414285350000001,Bs:1.040417467,Cs:1.089532651,MtxAdaptMa:{m00:.8951,m01:-.7502,m02:.0389,m10:.2664,m11:1.7135,m12:-.0685,m20:-.1614,m21:.0367,m22:1.0296},MtxAdaptMaI:{m00:.9869929054667123,m01:.43230526972339456,m02:-.008528664575177328,m10:-.14705425642099013,m11:.5183602715367776,m12:.04004282165408487,m20:.15996265166373125,m21:.0492912282128556,m22:.9684866957875502}},Oh=new Map([["a",[1.0985,.35585]],["b",[1.0985,.35585]],["c",[.98074,1.18232]],["d50",[.96422,.82521]],["d55",[.95682,.92149]],["d65",[.95047,1.08883]],["e",[1,1,1]],["f2",[.99186,.67393]],["f7",[.95041,1.08747]],["f11",[1.00962,.6435]],["icc",[.96422,.82521]]]);function Kn(i){const e=Oh.get(String(i).toLowerCase());if(!e)throw new Error("unknown Lab illuminant "+i);In.labWhitePoint=i,In.Xn=e[0],In.Zn=e[1]}function Jr(){return In.labWhitePoint}const Ea=(...i)=>{i=Ne(i,"lab");const[e,t,n]=i,[r,s,o]=zh(e,t,n),[a,l,c]=Gu(r,s,o);return[a,l,c,i.length>3?i[3]:1]},zh=(i,e,t)=>{const{kE:n,kK:r,kKE:s,Xn:o,Yn:a,Zn:l}=In,c=(i+16)/116,u=.002*e+c,h=c-.005*t,d=u*u*u,p=h*h*h,g=d>n?d:(116*u-16)/r,_=i>s?Math.pow((i+16)/116,3):i/r,m=p>n?p:(116*h-16)/r,f=g*o,b=_*a,M=m*l;return[f,b,M]},go=i=>{const e=Math.sign(i);return i=Math.abs(i),(i<=.0031308?i*12.92:1.055*Math.pow(i,1/2.4)-.055)*e},Gu=(i,e,t)=>{const{MtxAdaptMa:n,MtxAdaptMaI:r,MtxXYZ2RGB:s,RefWhiteRGB:o,Xn:a,Yn:l,Zn:c}=In,u=a*n.m00+l*n.m10+c*n.m20,h=a*n.m01+l*n.m11+c*n.m21,d=a*n.m02+l*n.m12+c*n.m22,p=o.X*n.m00+o.Y*n.m10+o.Z*n.m20,g=o.X*n.m01+o.Y*n.m11+o.Z*n.m21,_=o.X*n.m02+o.Y*n.m12+o.Z*n.m22,m=(i*n.m00+e*n.m10+t*n.m20)*(p/u),f=(i*n.m01+e*n.m11+t*n.m21)*(g/h),b=(i*n.m02+e*n.m12+t*n.m22)*(_/d),M=m*r.m00+f*r.m10+b*r.m20,v=m*r.m01+f*r.m11+b*r.m21,w=m*r.m02+f*r.m12+b*r.m22,T=go(M*s.m00+v*s.m10+w*s.m20),E=go(M*s.m01+v*s.m11+w*s.m21),S=go(M*s.m02+v*s.m12+w*s.m22);return[T*255,E*255,S*255]},Ta=(...i)=>{const[e,t,n,...r]=Ne(i,"rgb"),[s,o,a]=Vu(e,t,n),[l,c,u]=kh(s,o,a);return[l,c,u,...r.length>0&&r[0]<1?[r[0]]:[]]};function kh(i,e,t){const{Xn:n,Yn:r,Zn:s,kE:o,kK:a}=In,l=i/n,c=e/r,u=t/s,h=l>o?Math.pow(l,1/3):(a*l+16)/116,d=c>o?Math.pow(c,1/3):(a*c+16)/116,p=u>o?Math.pow(u,1/3):(a*u+16)/116;return[116*d-16,500*(h-d),200*(d-p)]}function _o(i){const e=Math.sign(i);return i=Math.abs(i),(i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4))*e}const Vu=(i,e,t)=>{i=_o(i/255),e=_o(e/255),t=_o(t/255);const{MtxRGB2XYZ:n,MtxAdaptMa:r,MtxAdaptMaI:s,Xn:o,Yn:a,Zn:l,As:c,Bs:u,Cs:h}=In;let d=i*n.m00+e*n.m10+t*n.m20,p=i*n.m01+e*n.m11+t*n.m21,g=i*n.m02+e*n.m12+t*n.m22;const _=o*r.m00+a*r.m10+l*r.m20,m=o*r.m01+a*r.m11+l*r.m21,f=o*r.m02+a*r.m12+l*r.m22;let b=d*r.m00+p*r.m10+g*r.m20,M=d*r.m01+p*r.m11+g*r.m21,v=d*r.m02+p*r.m12+g*r.m22;return b*=_/c,M*=m/u,v*=f/h,d=b*s.m00+M*s.m10+v*s.m20,p=b*s.m01+M*s.m11+v*s.m21,g=b*s.m02+M*s.m12+v*s.m22,[d,p,g]};ee.prototype.lab=function(){return Ta(this._rgb)};const Fh=(...i)=>new ee(...i,"lab");Object.assign(We,{lab:Fh,getLabWhitePoint:Jr,setLabWhitePoint:Kn});De.format.lab=Ea;De.autodetect.push({p:2,test:(...i)=>{if(i=Ne(i,"lab"),Fe(i)==="array"&&i.length===3)return"lab"}});ee.prototype.darken=function(i=1){const e=this,t=e.lab();return t[0]-=In.Kn*i,new ee(t,"lab").alpha(e.alpha(),!0)};ee.prototype.brighten=function(i=1){return this.darken(-i)};ee.prototype.darker=ee.prototype.darken;ee.prototype.brighter=ee.prototype.brighten;ee.prototype.get=function(i){const[e,t]=i.split("."),n=this[e]();if(t){const r=e.indexOf(t)-(e.substr(0,2)==="ok"?2:0);if(r>-1)return n[r];throw new Error(`unknown channel ${t} in mode ${e}`)}else return n};const{pow:Bh}=Math,Gh=1e-7,Vh=20;ee.prototype.luminance=function(i,e="rgb"){if(i!==void 0&&Fe(i)==="number"){if(i===0)return new ee([0,0,0,this._rgb[3]],"rgb");if(i===1)return new ee([255,255,255,this._rgb[3]],"rgb");let t=this.luminance(),n=Vh;const r=(o,a)=>{const l=o.interpolate(a,.5,e),c=l.luminance();return Math.abs(i-c)<Gh||!n--?l:c>i?r(o,l):r(l,a)},s=(t>i?r(new ee([0,0,0]),this):r(this,new ee([255,255,255]))).rgb();return new ee([...s,this._rgb[3]])}return Hh(...this._rgb.slice(0,3))};const Hh=(i,e,t)=>(i=vo(i),e=vo(e),t=vo(t),.2126*i+.7152*e+.0722*t),vo=i=>(i/=255,i<=.03928?i/12.92:Bh((i+.055)/1.055,2.4));var Ht={},vr=(i,e,t=.5,...n)=>{let r=n[0]||"lrgb";if(!Ht[r]&&!n.length&&(r=Object.keys(Ht)[0]),!Ht[r])throw new Error(`interpolation mode ${r} is not defined`);return Fe(i)!=="object"&&(i=new ee(i)),Fe(e)!=="object"&&(e=new ee(e)),Ht[r](i,e,t).alpha(i.alpha()+t*(e.alpha()-i.alpha()))};ee.prototype.mix=ee.prototype.interpolate=function(i,e=.5,...t){return vr(this,i,e,...t)};ee.prototype.premultiply=function(i=!1){const e=this._rgb,t=e[3];return i?(this._rgb=[e[0]*t,e[1]*t,e[2]*t,t],this):new ee([e[0]*t,e[1]*t,e[2]*t,t],"rgb")};const{sin:Wh,cos:jh}=Math,Hu=(...i)=>{let[e,t,n]=Ne(i,"lch");return isNaN(n)&&(n=0),n=n*Rh,[e,jh(n)*t,Wh(n)*t]},Aa=(...i)=>{i=Ne(i,"lch");const[e,t,n]=i,[r,s,o]=Hu(e,t,n),[a,l,c]=Ea(r,s,o);return[a,l,c,i.length>3?i[3]:1]},Xh=(...i)=>{const e=ku(Ne(i,"hcl"));return Aa(...e)},{sqrt:qh,atan2:Yh,round:Zh}=Math,Wu=(...i)=>{const[e,t,n]=Ne(i,"lab"),r=qh(t*t+n*n);let s=(Yh(n,t)*Dh+360)%360;return Zh(r*1e4)===0&&(s=Number.NaN),[e,r,s]},Ca=(...i)=>{const[e,t,n,...r]=Ne(i,"rgb"),[s,o,a]=Ta(e,t,n),[l,c,u]=Wu(s,o,a);return[l,c,u,...r.length>0&&r[0]<1?[r[0]]:[]]};ee.prototype.lch=function(){return Ca(this._rgb)};ee.prototype.hcl=function(){return ku(Ca(this._rgb))};const Qh=(...i)=>new ee(...i,"lch"),Kh=(...i)=>new ee(...i,"hcl");Object.assign(We,{lch:Qh,hcl:Kh});De.format.lch=Aa;De.format.hcl=Xh;["lch","hcl"].forEach(i=>De.autodetect.push({p:2,test:(...e)=>{if(e=Ne(e,i),Fe(e)==="array"&&e.length===3)return i}}));ee.prototype.saturate=function(i=1){const e=this,t=e.lch();return t[1]+=In.Kn*i,t[1]<0&&(t[1]=0),new ee(t,"lch").alpha(e.alpha(),!0)};ee.prototype.desaturate=function(i=1){return this.saturate(-i)};ee.prototype.set=function(i,e,t=!1){const[n,r]=i.split("."),s=this[n]();if(r){const o=n.indexOf(r)-(n.substr(0,2)==="ok"?2:0);if(o>-1){if(Fe(e)=="string")switch(e.charAt(0)){case"+":s[o]+=+e;break;case"-":s[o]+=+e;break;case"*":s[o]*=+e.substr(1);break;case"/":s[o]/=+e.substr(1);break;default:s[o]=+e}else if(Fe(e)==="number")s[o]=e;else throw new Error("unsupported value for Color.set");const a=new ee(s,n);return t?(this._rgb=a._rgb,this):a}throw new Error(`unknown channel ${r} in mode ${n}`)}else return s};ee.prototype.tint=function(i=.5,...e){return vr(this,"white",i,...e)};ee.prototype.shade=function(i=.5,...e){return vr(this,"black",i,...e)};const Jh=(i,e,t)=>{const n=i._rgb,r=e._rgb;return new ee(n[0]+t*(r[0]-n[0]),n[1]+t*(r[1]-n[1]),n[2]+t*(r[2]-n[2]),"rgb")};Ht.rgb=Jh;const{sqrt:bo,pow:Gi}=Math,$h=(i,e,t)=>{const[n,r,s]=i._rgb,[o,a,l]=e._rgb;return new ee(bo(Gi(n,2)*(1-t)+Gi(o,2)*t),bo(Gi(r,2)*(1-t)+Gi(a,2)*t),bo(Gi(s,2)*(1-t)+Gi(l,2)*t),"rgb")};Ht.lrgb=$h;const ed=(i,e,t)=>{const n=i.lab(),r=e.lab();return new ee(n[0]+t*(r[0]-n[0]),n[1]+t*(r[1]-n[1]),n[2]+t*(r[2]-n[2]),"lab")};Ht.lab=ed;var Tr=(i,e,t,n)=>{let r,s;n==="hsl"?(r=i.hsl(),s=e.hsl()):n==="hsv"?(r=i.hsv(),s=e.hsv()):n==="hcg"?(r=i.hcg(),s=e.hcg()):n==="hsi"?(r=i.hsi(),s=e.hsi()):n==="lch"||n==="hcl"?(n="hcl",r=i.hcl(),s=e.hcl()):n==="oklch"&&(r=i.oklch().reverse(),s=e.oklch().reverse());let o,a,l,c,u,h;(n.substr(0,1)==="h"||n==="oklch")&&([o,l,u]=r,[a,c,h]=s);let d,p,g,_;return!isNaN(o)&&!isNaN(a)?(a>o&&a-o>180?_=a-(o+360):a<o&&o-a>180?_=a+360-o:_=a-o,p=o+t*_):isNaN(o)?isNaN(a)?p=Number.NaN:(p=a,(u==1||u==0)&&n!="hsv"&&(d=c)):(p=o,(h==1||h==0)&&n!="hsv"&&(d=l)),d===void 0&&(d=l+t*(c-l)),g=u+t*(h-u),n==="oklch"?new ee([g,d,p],n):new ee([p,d,g],n)};const ju=(i,e,t)=>Tr(i,e,t,"lch");Ht.lch=ju;Ht.hcl=ju;const td=i=>{if(Fe(i)=="number"&&i>=0&&i<=16777215){const e=i>>16,t=i>>8&255,n=i&255;return[e,t,n,1]}throw new Error("unknown num color: "+i)},nd=(...i)=>{const[e,t,n]=Ne(i,"rgb");return(e<<16)+(t<<8)+n};ee.prototype.num=function(){return nd(this._rgb)};const id=(...i)=>new ee(...i,"num");Object.assign(We,{num:id});De.format.num=td;De.autodetect.push({p:5,test:(...i)=>{if(i.length===1&&Fe(i[0])==="number"&&i[0]>=0&&i[0]<=16777215)return"num"}});const rd=(i,e,t)=>{const n=i.num(),r=e.num();return new ee(n+t*(r-n),"num")};Ht.num=rd;const{floor:sd}=Math,od=(...i)=>{i=Ne(i,"hcg");let[e,t,n]=i,r,s,o;n=n*255;const a=t*255;if(t===0)r=s=o=n;else{e===360&&(e=0),e>360&&(e-=360),e<0&&(e+=360),e/=60;const l=sd(e),c=e-l,u=n*(1-t),h=u+a*(1-c),d=u+a*c,p=u+a;switch(l){case 0:[r,s,o]=[p,d,u];break;case 1:[r,s,o]=[h,p,u];break;case 2:[r,s,o]=[u,p,d];break;case 3:[r,s,o]=[u,h,p];break;case 4:[r,s,o]=[d,u,p];break;case 5:[r,s,o]=[p,u,h];break}}return[r,s,o,i.length>3?i[3]:1]},ad=(...i)=>{const[e,t,n]=Ne(i,"rgb"),r=Ou(e,t,n),s=zu(e,t,n),o=s-r,a=o*100/255,l=r/(255-o)*100;let c;return o===0?c=Number.NaN:(e===s&&(c=(t-n)/o),t===s&&(c=2+(n-e)/o),n===s&&(c=4+(e-t)/o),c*=60,c<0&&(c+=360)),[c,a,l]};ee.prototype.hcg=function(){return ad(this._rgb)};const ld=(...i)=>new ee(...i,"hcg");We.hcg=ld;De.format.hcg=od;De.autodetect.push({p:1,test:(...i)=>{if(i=Ne(i,"hcg"),Fe(i)==="array"&&i.length===3)return"hcg"}});const cd=(i,e,t)=>Tr(i,e,t,"hcg");Ht.hcg=cd;const{cos:Vi}=Math,ud=(...i)=>{i=Ne(i,"hsi");let[e,t,n]=i,r,s,o;return isNaN(e)&&(e=0),isNaN(t)&&(t=0),e>360&&(e-=360),e<0&&(e+=360),e/=360,e<1/3?(o=(1-t)/3,r=(1+t*Vi(Zn*e)/Vi(mo-Zn*e))/3,s=1-(o+r)):e<2/3?(e-=1/3,r=(1-t)/3,s=(1+t*Vi(Zn*e)/Vi(mo-Zn*e))/3,o=1-(r+s)):(e-=2/3,s=(1-t)/3,o=(1+t*Vi(Zn*e)/Vi(mo-Zn*e))/3,r=1-(s+o)),r=Oi(n*r*3),s=Oi(n*s*3),o=Oi(n*o*3),[r*255,s*255,o*255,i.length>3?i[3]:1]},{min:fd,sqrt:hd,acos:dd}=Math,pd=(...i)=>{let[e,t,n]=Ne(i,"rgb");e/=255,t/=255,n/=255;let r;const s=fd(e,t,n),o=(e+t+n)/3,a=o>0?1-s/o:0;return a===0?r=NaN:(r=(e-t+(e-n))/2,r/=hd((e-t)*(e-t)+(e-n)*(t-n)),r=dd(r),n>t&&(r=Zn-r),r/=Zn),[r*360,a,o]};ee.prototype.hsi=function(){return pd(this._rgb)};const md=(...i)=>new ee(...i,"hsi");We.hsi=md;De.format.hsi=ud;De.autodetect.push({p:2,test:(...i)=>{if(i=Ne(i,"hsi"),Fe(i)==="array"&&i.length===3)return"hsi"}});const gd=(i,e,t)=>Tr(i,e,t,"hsi");Ht.hsi=gd;const ca=(...i)=>{i=Ne(i,"hsl");const[e,t,n]=i;let r,s,o;if(t===0)r=s=o=n*255;else{const a=[0,0,0],l=[0,0,0],c=n<.5?n*(1+t):n+t-n*t,u=2*n-c,h=e/360;a[0]=h+1/3,a[1]=h,a[2]=h-1/3;for(let d=0;d<3;d++)a[d]<0&&(a[d]+=1),a[d]>1&&(a[d]-=1),6*a[d]<1?l[d]=u+(c-u)*6*a[d]:2*a[d]<1?l[d]=c:3*a[d]<2?l[d]=u+(c-u)*(2/3-a[d])*6:l[d]=u;[r,s,o]=[l[0]*255,l[1]*255,l[2]*255]}return i.length>3?[r,s,o,i[3]]:[r,s,o,1]},Xu=(...i)=>{i=Ne(i,"rgba");let[e,t,n]=i;e/=255,t/=255,n/=255;const r=Ou(e,t,n),s=zu(e,t,n),o=(s+r)/2;let a,l;return s===r?(a=0,l=Number.NaN):a=o<.5?(s-r)/(s+r):(s-r)/(2-s-r),e==s?l=(t-n)/(s-r):t==s?l=2+(n-e)/(s-r):n==s&&(l=4+(e-t)/(s-r)),l*=60,l<0&&(l+=360),i.length>3&&i[3]!==void 0?[l,a,o,i[3]]:[l,a,o]};ee.prototype.hsl=function(){return Xu(this._rgb)};const _d=(...i)=>new ee(...i,"hsl");We.hsl=_d;De.format.hsl=ca;De.autodetect.push({p:2,test:(...i)=>{if(i=Ne(i,"hsl"),Fe(i)==="array"&&i.length===3)return"hsl"}});const vd=(i,e,t)=>Tr(i,e,t,"hsl");Ht.hsl=vd;const{floor:bd}=Math,xd=(...i)=>{i=Ne(i,"hsv");let[e,t,n]=i,r,s,o;if(n*=255,t===0)r=s=o=n;else{e===360&&(e=0),e>360&&(e-=360),e<0&&(e+=360),e/=60;const a=bd(e),l=e-a,c=n*(1-t),u=n*(1-t*l),h=n*(1-t*(1-l));switch(a){case 0:[r,s,o]=[n,h,c];break;case 1:[r,s,o]=[u,n,c];break;case 2:[r,s,o]=[c,n,h];break;case 3:[r,s,o]=[c,u,n];break;case 4:[r,s,o]=[h,c,n];break;case 5:[r,s,o]=[n,c,u];break}}return[r,s,o,i.length>3?i[3]:1]},{min:Md,max:yd}=Math,Sd=(...i)=>{i=Ne(i,"rgb");let[e,t,n]=i;const r=Md(e,t,n),s=yd(e,t,n),o=s-r;let a,l,c;return c=s/255,s===0?(a=Number.NaN,l=0):(l=o/s,e===s&&(a=(t-n)/o),t===s&&(a=2+(n-e)/o),n===s&&(a=4+(e-t)/o),a*=60,a<0&&(a+=360)),[a,l,c]};ee.prototype.hsv=function(){return Sd(this._rgb)};const wd=(...i)=>new ee(...i,"hsv");We.hsv=wd;De.format.hsv=xd;De.autodetect.push({p:2,test:(...i)=>{if(i=Ne(i,"hsv"),Fe(i)==="array"&&i.length===3)return"hsv"}});const Ed=(i,e,t)=>Tr(i,e,t,"hsv");Ht.hsv=Ed;function Ws(i,e){let t=i.length;Array.isArray(i[0])||(i=[i]),Array.isArray(e[0])||(e=e.map(o=>[o]));let n=e[0].length,r=e[0].map((o,a)=>e.map(l=>l[a])),s=i.map(o=>r.map(a=>Array.isArray(o)?o.reduce((l,c,u)=>l+c*(a[u]||0),0):a.reduce((l,c)=>l+c*o,0)));return t===1&&(s=s[0]),n===1?s.map(o=>o[0]):s}const Pa=(...i)=>{i=Ne(i,"lab");const[e,t,n,...r]=i,[s,o,a]=Td([e,t,n]),[l,c,u]=Gu(s,o,a);return[l,c,u,...r.length>0&&r[0]<1?[r[0]]:[]]};function Td(i){var e=[[1.2268798758459243,-.5578149944602171,.2813910456659647],[-.0405757452148008,1.112286803280317,-.0717110580655164],[-.0763729366746601,-.4214933324022432,1.5869240198367816]],t=[[1,.3963377773761749,.2158037573099136],[1,-.1055613458156586,-.0638541728258133],[1,-.0894841775298119,-1.2914855480194092]],n=Ws(t,i);return Ws(e,n.map(r=>r**3))}const La=(...i)=>{const[e,t,n,...r]=Ne(i,"rgb"),s=Vu(e,t,n);return[...Ad(s),...r.length>0&&r[0]<1?[r[0]]:[]]};function Ad(i){const e=[[.819022437996703,.3619062600528904,-.1288737815209879],[.0329836539323885,.9292868615863434,.0361446663506424],[.0481771893596242,.2642395317527308,.6335478284694309]],t=[[.210454268309314,.7936177747023054,-.0040720430116193],[1.9779985324311684,-2.42859224204858,.450593709617411],[.0259040424655478,.7827717124575296,-.8086757549230774]],n=Ws(e,i);return Ws(t,n.map(r=>Math.cbrt(r)))}ee.prototype.oklab=function(){return La(this._rgb)};const Cd=(...i)=>new ee(...i,"oklab");Object.assign(We,{oklab:Cd});De.format.oklab=Pa;De.autodetect.push({p:2,test:(...i)=>{if(i=Ne(i,"oklab"),Fe(i)==="array"&&i.length===3)return"oklab"}});const Pd=(i,e,t)=>{const n=i.oklab(),r=e.oklab();return new ee(n[0]+t*(r[0]-n[0]),n[1]+t*(r[1]-n[1]),n[2]+t*(r[2]-n[2]),"oklab")};Ht.oklab=Pd;const Ld=(i,e,t)=>Tr(i,e,t,"oklch");Ht.oklch=Ld;const{pow:xo,sqrt:Mo,PI:yo,cos:$a,sin:el,atan2:Rd}=Math;var Dd=(i,e="lrgb",t=null)=>{const n=i.length;t||(t=Array.from(new Array(n)).map(()=>1));const r=n/t.reduce(function(h,d){return h+d});if(t.forEach((h,d)=>{t[d]*=r}),i=i.map(h=>new ee(h)),e==="lrgb")return Id(i,t);const s=i.shift(),o=s.get(e),a=[];let l=0,c=0;for(let h=0;h<o.length;h++)if(o[h]=(o[h]||0)*t[0],a.push(isNaN(o[h])?0:t[0]),e.charAt(h)==="h"&&!isNaN(o[h])){const d=o[h]/180*yo;l+=$a(d)*t[0],c+=el(d)*t[0]}let u=s.alpha()*t[0];i.forEach((h,d)=>{const p=h.get(e);u+=h.alpha()*t[d+1];for(let g=0;g<o.length;g++)if(!isNaN(p[g]))if(a[g]+=t[d+1],e.charAt(g)==="h"){const _=p[g]/180*yo;l+=$a(_)*t[d+1],c+=el(_)*t[d+1]}else o[g]+=p[g]*t[d+1]});for(let h=0;h<o.length;h++)if(e.charAt(h)==="h"){let d=Rd(c/a[h],l/a[h])/yo*180;for(;d<0;)d+=360;for(;d>=360;)d-=360;o[h]=d}else o[h]=o[h]/a[h];return u/=n,new ee(o,e).alpha(u>.99999?1:u,!0)};const Id=(i,e)=>{const t=i.length,n=[0,0,0,0];for(let r=0;r<i.length;r++){const s=i[r],o=e[r]/t,a=s._rgb;n[0]+=xo(a[0],2)*o,n[1]+=xo(a[1],2)*o,n[2]+=xo(a[2],2)*o,n[3]+=a[3]*o}return n[0]=Mo(n[0]),n[1]=Mo(n[1]),n[2]=Mo(n[2]),n[3]>.9999999&&(n[3]=1),new ee(wa(n))},{pow:Ud}=Math;function js(i){let e="rgb",t=We("#ccc"),n=0,r=[0,1],s=[],o=[0,0],a=!1,l=[],c=!1,u=0,h=1,d=!1,p={},g=!0,_=1;const m=function(E){if(E=E||["#fff","#000"],E&&Fe(E)==="string"&&We.brewer&&We.brewer[E.toLowerCase()]&&(E=We.brewer[E.toLowerCase()]),Fe(E)==="array"){E.length===1&&(E=[E[0],E[0]]),E=E.slice(0);for(let S=0;S<E.length;S++)E[S]=We(E[S]);s.length=0;for(let S=0;S<E.length;S++)s.push(S/(E.length-1))}return w(),l=E},f=function(E){if(a!=null){const S=a.length-1;let y=0;for(;y<S&&E>=a[y];)y++;return y-1}return 0};let b=E=>E,M=E=>E;const v=function(E,S){let y,x;if(S==null&&(S=!1),isNaN(E)||E===null)return t;S?x=E:a&&a.length>2?x=f(E)/(a.length-2):h!==u?x=(E-u)/(h-u):x=1,x=M(x),S||(x=b(x)),_!==1&&(x=Ud(x,_)),x=o[0]+x*(1-o[0]-o[1]),x=Oi(x,0,1);const O=Math.floor(x*1e4);if(g&&p[O])y=p[O];else{if(Fe(l)==="array")for(let I=0;I<s.length;I++){const P=s[I];if(x<=P){y=l[I];break}if(x>=P&&I===s.length-1){y=l[I];break}if(x>P&&x<s[I+1]){x=(x-P)/(s[I+1]-P),y=We.interpolate(l[I],l[I+1],x,e);break}}else Fe(l)==="function"&&(y=l(x));g&&(p[O]=y)}return y};var w=()=>p={};m(i);const T=function(E){const S=We(v(E));return c&&S[c]?S[c]():S};return T.classes=function(E){if(E!=null){if(Fe(E)==="array")a=E,r=[E[0],E[E.length-1]];else{const S=We.analyze(r);E===0?a=[S.min,S.max]:a=We.limits(S,"e",E)}return T}return a},T.domain=function(E){if(!arguments.length)return r;u=E[0],h=E[E.length-1],s=[];const S=l.length;if(E.length===S&&u!==h)for(let y of Array.from(E))s.push((y-u)/(h-u));else{for(let y=0;y<S;y++)s.push(y/(S-1));if(E.length>2){const y=E.map((O,I)=>I/(E.length-1)),x=E.map(O=>(O-u)/(h-u));x.every((O,I)=>y[I]===O)||(M=O=>{if(O<=0||O>=1)return O;let I=0;for(;O>=x[I+1];)I++;const P=(O-x[I])/(x[I+1]-x[I]);return y[I]+P*(y[I+1]-y[I])})}}return r=[u,h],T},T.mode=function(E){return arguments.length?(e=E,w(),T):e},T.range=function(E,S){return m(E),T},T.out=function(E){return c=E,T},T.spread=function(E){return arguments.length?(n=E,T):n},T.correctLightness=function(E){return E==null&&(E=!0),d=E,w(),d?b=function(S){const y=v(0,!0).lab()[0],x=v(1,!0).lab()[0],O=y>x;let I=v(S,!0).lab()[0];const P=y+(x-y)*S;let N=I-P,F=0,Q=1,L=20;for(;Math.abs(N)>.01&&L-- >0;)(function(){return O&&(N*=-1),N<0?(F=S,S+=(Q-S)*.5):(Q=S,S+=(F-S)*.5),I=v(S,!0).lab()[0],N=I-P})();return S}:b=S=>S,T},T.padding=function(E){return E!=null?(Fe(E)==="number"&&(E=[E,E]),o=E,T):o},T.colors=function(E,S){arguments.length<2&&(S="hex");let y=[];if(arguments.length===0)y=l.slice(0);else if(E===1)y=[T(.5)];else if(E>1){const x=r[0],O=r[1]-x;y=Nd(0,E,!1).map(I=>T(x+I/(E-1)*O))}else{i=[];let x=[];if(a&&a.length>2)for(let O=1,I=a.length,P=1<=I;P?O<I:O>I;P?O++:O--)x.push((a[O-1]+a[O])*.5);else x=r;y=x.map(O=>T(O))}return We[S]&&(y=y.map(x=>x[S]())),y},T.cache=function(E){return E!=null?(g=E,T):g},T.gamma=function(E){return E!=null?(_=E,T):_},T.nodata=function(E){return E!=null?(t=We(E),T):t},T}function Nd(i,e,t){let n=[],r=i<e,s=t?r?e+1:e-1:e;for(let o=i;r?o<s:o>s;r?o++:o--)n.push(o);return n}const Od=function(i){let e=[1,1];for(let t=1;t<i;t++){let n=[1];for(let r=1;r<=e.length;r++)n[r]=(e[r]||0)+e[r-1];e=n}return e},zd=function(i){let e,t,n,r;if(i=i.map(s=>new ee(s)),i.length===2)[t,n]=i.map(s=>s.lab()),e=function(s){const o=[0,1,2].map(a=>t[a]+s*(n[a]-t[a]));return new ee(o,"lab")};else if(i.length===3)[t,n,r]=i.map(s=>s.lab()),e=function(s){const o=[0,1,2].map(a=>(1-s)*(1-s)*t[a]+2*(1-s)*s*n[a]+s*s*r[a]);return new ee(o,"lab")};else if(i.length===4){let s;[t,n,r,s]=i.map(o=>o.lab()),e=function(o){const a=[0,1,2].map(l=>(1-o)*(1-o)*(1-o)*t[l]+3*(1-o)*(1-o)*o*n[l]+3*(1-o)*o*o*r[l]+o*o*o*s[l]);return new ee(a,"lab")}}else if(i.length>=5){let s,o,a;s=i.map(l=>l.lab()),a=i.length-1,o=Od(a),e=function(l){const c=1-l,u=[0,1,2].map(h=>s.reduce((d,p,g)=>d+o[g]*c**(a-g)*l**g*p[h],0));return new ee(u,"lab")}}else throw new RangeError("No point in running bezier with only one color.");return e};var kd=i=>{const e=zd(i);return e.scale=()=>js(e),e};const{round:qu}=Math;ee.prototype.rgb=function(i=!0){return i===!1?this._rgb.slice(0,3):this._rgb.slice(0,3).map(qu)};ee.prototype.rgba=function(i=!0){return this._rgb.slice(0,4).map((e,t)=>t<3?i===!1?e:qu(e):e)};const Fd=(...i)=>new ee(...i,"rgb");Object.assign(We,{rgb:Fd});De.format.rgb=(...i)=>{const e=Ne(i,"rgba");return e[3]===void 0&&(e[3]=1),e};De.autodetect.push({p:3,test:(...i)=>{if(i=Ne(i,"rgba"),Fe(i)==="array"&&(i.length===3||i.length===4&&Fe(i[3])=="number"&&i[3]>=0&&i[3]<=1))return"rgb"}});const wn=(i,e,t)=>{if(!wn[t])throw new Error("unknown blend mode "+t);return wn[t](i,e)},xi=i=>(e,t)=>{const n=We(t).rgb(),r=We(e).rgb();return We.rgb(i(n,r))},Mi=i=>(e,t)=>{const n=[];return n[0]=i(e[0],t[0]),n[1]=i(e[1],t[1]),n[2]=i(e[2],t[2]),n},Bd=i=>i,Gd=(i,e)=>i*e/255,Vd=(i,e)=>i>e?e:i,Hd=(i,e)=>i>e?i:e,Wd=(i,e)=>255*(1-(1-i/255)*(1-e/255)),jd=(i,e)=>e<128?2*i*e/255:255*(1-2*(1-i/255)*(1-e/255)),Xd=(i,e)=>255*(1-(1-e/255)/(i/255)),qd=(i,e)=>i===255?255:(i=255*(e/255)/(1-i/255),i>255?255:i);wn.normal=xi(Mi(Bd));wn.multiply=xi(Mi(Gd));wn.screen=xi(Mi(Wd));wn.overlay=xi(Mi(jd));wn.darken=xi(Mi(Vd));wn.lighten=xi(Mi(Hd));wn.dodge=xi(Mi(qd));wn.burn=xi(Mi(Xd));const{pow:Yd,sin:Zd,cos:Qd}=Math;function Kd(i=300,e=-1.5,t=1,n=1,r=[0,1]){let s=0,o;Fe(r)==="array"?o=r[1]-r[0]:(o=0,r=[r,r]);const a=function(l){const c=Zn*((i+120)/360+e*l),u=Yd(r[0]+o*l,n),d=(s!==0?t[0]+l*s:t)*u*(1-u)/2,p=Qd(c),g=Zd(c),_=u+d*(-.14861*p+1.78277*g),m=u+d*(-.29227*p-.90649*g),f=u+d*(1.97294*p);return We(wa([_*255,m*255,f*255,1]))};return a.start=function(l){return l==null?i:(i=l,a)},a.rotations=function(l){return l==null?e:(e=l,a)},a.gamma=function(l){return l==null?n:(n=l,a)},a.hue=function(l){return l==null?t:(t=l,Fe(t)==="array"?(s=t[1]-t[0],s===0&&(t=t[1])):s=0,a)},a.lightness=function(l){return l==null?r:(Fe(l)==="array"?(r=l,o=l[1]-l[0]):(r=[l,l],o=0),a)},a.scale=()=>We.scale(a),a.hue(t),a}const Jd="0123456789abcdef",{floor:$d,random:ep}=Math;var tp=()=>{let i="#";for(let e=0;e<6;e++)i+=Jd.charAt($d(ep()*16));return new ee(i,"hex")};const{log:tl,pow:np,floor:ip,abs:rp}=Math;function Yu(i,e=null){const t={min:Number.MAX_VALUE,max:Number.MAX_VALUE*-1,sum:0,values:[],count:0};return Fe(i)==="object"&&(i=Object.values(i)),i.forEach(n=>{e&&Fe(n)==="object"&&(n=n[e]),n!=null&&!isNaN(n)&&(t.values.push(n),t.sum+=n,n<t.min&&(t.min=n),n>t.max&&(t.max=n),t.count+=1)}),t.domain=[t.min,t.max],t.limits=(n,r)=>Zu(t,n,r),t}function Zu(i,e="equal",t=7){Fe(i)=="array"&&(i=Yu(i));const{min:n,max:r}=i,s=i.values.sort((a,l)=>a-l);if(t===1)return[n,r];const o=[];if(e.substr(0,1)==="c"&&(o.push(n),o.push(r)),e.substr(0,1)==="e"){o.push(n);for(let a=1;a<t;a++)o.push(n+a/t*(r-n));o.push(r)}else if(e.substr(0,1)==="l"){if(n<=0)throw new Error("Logarithmic scales are only possible for values > 0");const a=Math.LOG10E*tl(n),l=Math.LOG10E*tl(r);o.push(n);for(let c=1;c<t;c++)o.push(np(10,a+c/t*(l-a)));o.push(r)}else if(e.substr(0,1)==="q"){o.push(n);for(let a=1;a<t;a++){const l=(s.length-1)*a/t,c=ip(l);if(c===l)o.push(s[c]);else{const u=l-c;o.push(s[c]*(1-u)+s[c+1]*u)}}o.push(r)}else if(e.substr(0,1)==="k"){let a;const l=s.length,c=new Array(l),u=new Array(t);let h=!0,d=0,p=null;p=[],p.push(n);for(let m=1;m<t;m++)p.push(n+m/t*(r-n));for(p.push(r);h;){for(let f=0;f<t;f++)u[f]=0;for(let f=0;f<l;f++){const b=s[f];let M=Number.MAX_VALUE,v;for(let w=0;w<t;w++){const T=rp(p[w]-b);T<M&&(M=T,v=w),u[v]++,c[f]=v}}const m=new Array(t);for(let f=0;f<t;f++)m[f]=null;for(let f=0;f<l;f++)a=c[f],m[a]===null?m[a]=s[f]:m[a]+=s[f];for(let f=0;f<t;f++)m[f]*=1/u[f];h=!1;for(let f=0;f<t;f++)if(m[f]!==p[f]){h=!0;break}p=m,d++,d>200&&(h=!1)}const g={};for(let m=0;m<t;m++)g[m]=[];for(let m=0;m<l;m++)a=c[m],g[a].push(s[m]);let _=[];for(let m=0;m<t;m++)_.push(g[m][0]),_.push(g[m][g[m].length-1]);_=_.sort((m,f)=>m-f),o.push(_[0]);for(let m=1;m<_.length;m+=2){const f=_[m];!isNaN(f)&&o.indexOf(f)===-1&&o.push(f)}}return o}var sp=(i,e)=>{i=new ee(i),e=new ee(e);const t=i.luminance(),n=e.luminance();return t>n?(t+.05)/(n+.05):(n+.05)/(t+.05)};/**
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
 */const nl=.027,op=5e-4,ap=.1,il=1.14,us=.022,rl=1.414;var lp=(i,e)=>{i=new ee(i),e=new ee(e),i.alpha()<1&&(i=vr(e,i,i.alpha(),"rgb"));const t=sl(...i.rgb()),n=sl(...e.rgb()),r=t>=us?t:t+Math.pow(us-t,rl),s=n>=us?n:n+Math.pow(us-n,rl),o=Math.pow(s,.56)-Math.pow(r,.57),a=Math.pow(s,.65)-Math.pow(r,.62),l=Math.abs(s-r)<op?0:r<s?o*il:a*il;return(Math.abs(l)<ap?0:l>0?l-nl:l+nl)*100};function sl(i,e,t){return .2126729*Math.pow(i/255,2.4)+.7151522*Math.pow(e/255,2.4)+.072175*Math.pow(t/255,2.4)}const{sqrt:Vn,pow:yt,min:cp,max:up,atan2:ol,abs:al,cos:fs,sin:ll,exp:fp,PI:cl}=Math;function hp(i,e,t=1,n=1,r=1){var s=function(V){return 360*V/(2*cl)},o=function(V){return 2*cl*V/360};i=new ee(i),e=new ee(e);const[a,l,c]=Array.from(i.lab()),[u,h,d]=Array.from(e.lab()),p=(a+u)/2,g=Vn(yt(l,2)+yt(c,2)),_=Vn(yt(h,2)+yt(d,2)),m=(g+_)/2,f=.5*(1-Vn(yt(m,7)/(yt(m,7)+yt(25,7)))),b=l*(1+f),M=h*(1+f),v=Vn(yt(b,2)+yt(c,2)),w=Vn(yt(M,2)+yt(d,2)),T=(v+w)/2,E=s(ol(c,b)),S=s(ol(d,M)),y=E>=0?E:E+360,x=S>=0?S:S+360,O=al(y-x)>180?(y+x+360)/2:(y+x)/2,I=1-.17*fs(o(O-30))+.24*fs(o(2*O))+.32*fs(o(3*O+6))-.2*fs(o(4*O-63));let P=x-y;P=al(P)<=180?P:x<=y?P+360:P-360,P=2*Vn(v*w)*ll(o(P)/2);const N=u-a,F=w-v,Q=1+.015*yt(p-50,2)/Vn(20+yt(p-50,2)),L=1+.045*T,G=1+.015*T*I,W=30*fp(-yt((O-275)/25,2)),de=-(2*Vn(yt(T,7)/(yt(T,7)+yt(25,7))))*ll(2*o(W)),ne=Vn(yt(N/(t*Q),2)+yt(F/(n*L),2)+yt(P/(r*G),2)+de*(F/(n*L))*(P/(r*G)));return up(0,cp(100,ne))}function dp(i,e,t="lab"){i=new ee(i),e=new ee(e);const n=i.get(t),r=e.get(t);let s=0;for(let o in n){const a=(n[o]||0)-(r[o]||0);s+=a*a}return Math.sqrt(s)}var pp=(...i)=>{try{return new ee(...i),!0}catch{return!1}},mp={cool(){return js([We.hsl(180,1,.9),We.hsl(250,.7,.4)])},hot(){return js(["#000","#f00","#ff0","#fff"]).mode("rgb")}};const ua={OrRd:["#fff7ec","#fee8c8","#fdd49e","#fdbb84","#fc8d59","#ef6548","#d7301f","#b30000","#7f0000"],PuBu:["#fff7fb","#ece7f2","#d0d1e6","#a6bddb","#74a9cf","#3690c0","#0570b0","#045a8d","#023858"],BuPu:["#f7fcfd","#e0ecf4","#bfd3e6","#9ebcda","#8c96c6","#8c6bb1","#88419d","#810f7c","#4d004b"],Oranges:["#fff5eb","#fee6ce","#fdd0a2","#fdae6b","#fd8d3c","#f16913","#d94801","#a63603","#7f2704"],BuGn:["#f7fcfd","#e5f5f9","#ccece6","#99d8c9","#66c2a4","#41ae76","#238b45","#006d2c","#00441b"],YlOrBr:["#ffffe5","#fff7bc","#fee391","#fec44f","#fe9929","#ec7014","#cc4c02","#993404","#662506"],YlGn:["#ffffe5","#f7fcb9","#d9f0a3","#addd8e","#78c679","#41ab5d","#238443","#006837","#004529"],Reds:["#fff5f0","#fee0d2","#fcbba1","#fc9272","#fb6a4a","#ef3b2c","#cb181d","#a50f15","#67000d"],RdPu:["#fff7f3","#fde0dd","#fcc5c0","#fa9fb5","#f768a1","#dd3497","#ae017e","#7a0177","#49006a"],Greens:["#f7fcf5","#e5f5e0","#c7e9c0","#a1d99b","#74c476","#41ab5d","#238b45","#006d2c","#00441b"],YlGnBu:["#ffffd9","#edf8b1","#c7e9b4","#7fcdbb","#41b6c4","#1d91c0","#225ea8","#253494","#081d58"],Purples:["#fcfbfd","#efedf5","#dadaeb","#bcbddc","#9e9ac8","#807dba","#6a51a3","#54278f","#3f007d"],GnBu:["#f7fcf0","#e0f3db","#ccebc5","#a8ddb5","#7bccc4","#4eb3d3","#2b8cbe","#0868ac","#084081"],Greys:["#ffffff","#f0f0f0","#d9d9d9","#bdbdbd","#969696","#737373","#525252","#252525","#000000"],YlOrRd:["#ffffcc","#ffeda0","#fed976","#feb24c","#fd8d3c","#fc4e2a","#e31a1c","#bd0026","#800026"],PuRd:["#f7f4f9","#e7e1ef","#d4b9da","#c994c7","#df65b0","#e7298a","#ce1256","#980043","#67001f"],Blues:["#f7fbff","#deebf7","#c6dbef","#9ecae1","#6baed6","#4292c6","#2171b5","#08519c","#08306b"],PuBuGn:["#fff7fb","#ece2f0","#d0d1e6","#a6bddb","#67a9cf","#3690c0","#02818a","#016c59","#014636"],Viridis:["#440154","#482777","#3f4a8a","#31678e","#26838f","#1f9d8a","#6cce5a","#b6de2b","#fee825"],Spectral:["#9e0142","#d53e4f","#f46d43","#fdae61","#fee08b","#ffffbf","#e6f598","#abdda4","#66c2a5","#3288bd","#5e4fa2"],RdYlGn:["#a50026","#d73027","#f46d43","#fdae61","#fee08b","#ffffbf","#d9ef8b","#a6d96a","#66bd63","#1a9850","#006837"],RdBu:["#67001f","#b2182b","#d6604d","#f4a582","#fddbc7","#f7f7f7","#d1e5f0","#92c5de","#4393c3","#2166ac","#053061"],PiYG:["#8e0152","#c51b7d","#de77ae","#f1b6da","#fde0ef","#f7f7f7","#e6f5d0","#b8e186","#7fbc41","#4d9221","#276419"],PRGn:["#40004b","#762a83","#9970ab","#c2a5cf","#e7d4e8","#f7f7f7","#d9f0d3","#a6dba0","#5aae61","#1b7837","#00441b"],RdYlBu:["#a50026","#d73027","#f46d43","#fdae61","#fee090","#ffffbf","#e0f3f8","#abd9e9","#74add1","#4575b4","#313695"],BrBG:["#543005","#8c510a","#bf812d","#dfc27d","#f6e8c3","#f5f5f5","#c7eae5","#80cdc1","#35978f","#01665e","#003c30"],RdGy:["#67001f","#b2182b","#d6604d","#f4a582","#fddbc7","#ffffff","#e0e0e0","#bababa","#878787","#4d4d4d","#1a1a1a"],PuOr:["#7f3b08","#b35806","#e08214","#fdb863","#fee0b6","#f7f7f7","#d8daeb","#b2abd2","#8073ac","#542788","#2d004b"],Set2:["#66c2a5","#fc8d62","#8da0cb","#e78ac3","#a6d854","#ffd92f","#e5c494","#b3b3b3"],Accent:["#7fc97f","#beaed4","#fdc086","#ffff99","#386cb0","#f0027f","#bf5b17","#666666"],Set1:["#e41a1c","#377eb8","#4daf4a","#984ea3","#ff7f00","#ffff33","#a65628","#f781bf","#999999"],Set3:["#8dd3c7","#ffffb3","#bebada","#fb8072","#80b1d3","#fdb462","#b3de69","#fccde5","#d9d9d9","#bc80bd","#ccebc5","#ffed6f"],Dark2:["#1b9e77","#d95f02","#7570b3","#e7298a","#66a61e","#e6ab02","#a6761d","#666666"],Paired:["#a6cee3","#1f78b4","#b2df8a","#33a02c","#fb9a99","#e31a1c","#fdbf6f","#ff7f00","#cab2d6","#6a3d9a","#ffff99","#b15928"],Pastel2:["#b3e2cd","#fdcdac","#cbd5e8","#f4cae4","#e6f5c9","#fff2ae","#f1e2cc","#cccccc"],Pastel1:["#fbb4ae","#b3cde3","#ccebc5","#decbe4","#fed9a6","#ffffcc","#e5d8bd","#fddaec","#f2f2f2"]},Qu=Object.keys(ua),ul=new Map(Qu.map(i=>[i.toLowerCase(),i])),gp=typeof Proxy=="function"?new Proxy(ua,{get(i,e){const t=e.toLowerCase();if(ul.has(t))return i[ul.get(t)]},getOwnPropertyNames(){return Object.getOwnPropertyNames(Qu)}}):ua,_p=(...i)=>{i=Ne(i,"cmyk");const[e,t,n,r]=i,s=i.length>4?i[4]:1;return r===1?[0,0,0,s]:[e>=1?0:255*(1-e)*(1-r),t>=1?0:255*(1-t)*(1-r),n>=1?0:255*(1-n)*(1-r),s]},{max:fl}=Math,vp=(...i)=>{let[e,t,n]=Ne(i,"rgb");e=e/255,t=t/255,n=n/255;const r=1-fl(e,fl(t,n)),s=r<1?1/(1-r):0,o=(1-e-r)*s,a=(1-t-r)*s,l=(1-n-r)*s;return[o,a,l,r]};ee.prototype.cmyk=function(){return vp(this._rgb)};const bp=(...i)=>new ee(...i,"cmyk");Object.assign(We,{cmyk:bp});De.format.cmyk=_p;De.autodetect.push({p:2,test:(...i)=>{if(i=Ne(i,"cmyk"),Fe(i)==="array"&&i.length===4)return"cmyk"}});const xp=(...i)=>{const e=Ne(i,"hsla");let t=Er(i)||"lsa";return e[0]=dn(e[0]||0)+"deg",e[1]=dn(e[1]*100)+"%",e[2]=dn(e[2]*100)+"%",t==="hsla"||e.length>3&&e[3]<1?(e[3]="/ "+(e.length>3?e[3]:1),t="hsla"):e.length=3,`${t.substr(0,3)}(${e.join(" ")})`},Mp=(...i)=>{const e=Ne(i,"lab");let t=Er(i)||"lab";return e[0]=dn(e[0])+"%",e[1]=dn(e[1]),e[2]=dn(e[2]),t==="laba"||e.length>3&&e[3]<1?e[3]="/ "+(e.length>3?e[3]:1):e.length=3,`lab(${e.join(" ")})`},yp=(...i)=>{const e=Ne(i,"lch");let t=Er(i)||"lab";return e[0]=dn(e[0])+"%",e[1]=dn(e[1]),e[2]=isNaN(e[2])?"none":dn(e[2])+"deg",t==="lcha"||e.length>3&&e[3]<1?e[3]="/ "+(e.length>3?e[3]:1):e.length=3,`lch(${e.join(" ")})`},Sp=(...i)=>{const e=Ne(i,"lab");return e[0]=dn(e[0]*100)+"%",e[1]=la(e[1]),e[2]=la(e[2]),e.length>3&&e[3]<1?e[3]="/ "+(e.length>3?e[3]:1):e.length=3,`oklab(${e.join(" ")})`},Ku=(...i)=>{const[e,t,n,...r]=Ne(i,"rgb"),[s,o,a]=La(e,t,n),[l,c,u]=Wu(s,o,a);return[l,c,u,...r.length>0&&r[0]<1?[r[0]]:[]]},wp=(...i)=>{const e=Ne(i,"lch");return e[0]=dn(e[0]*100)+"%",e[1]=la(e[1]),e[2]=isNaN(e[2])?"none":dn(e[2])+"deg",e.length>3&&e[3]<1?e[3]="/ "+(e.length>3?e[3]:1):e.length=3,`oklch(${e.join(" ")})`},{round:So}=Math,Ep=(...i)=>{const e=Ne(i,"rgba");let t=Er(i)||"rgb";if(t.substr(0,3)==="hsl")return xp(Xu(e),t);if(t.substr(0,3)==="lab"){const n=Jr();Kn("d50");const r=Mp(Ta(e),t);return Kn(n),r}if(t.substr(0,3)==="lch"){const n=Jr();Kn("d50");const r=yp(Ca(e),t);return Kn(n),r}return t.substr(0,5)==="oklab"?Sp(La(e)):t.substr(0,5)==="oklch"?wp(Ku(e)):(e[0]=So(e[0]),e[1]=So(e[1]),e[2]=So(e[2]),(t==="rgba"||e.length>3&&e[3]<1)&&(e[3]="/ "+(e.length>3?e[3]:1),t="rgba"),`${t.substr(0,3)}(${e.slice(0,t==="rgb"?3:4).join(" ")})`)},Ju=(...i)=>{i=Ne(i,"lch");const[e,t,n,...r]=i,[s,o,a]=Hu(e,t,n),[l,c,u]=Pa(s,o,a);return[l,c,u,...r.length>0&&r[0]<1?[r[0]]:[]]},Jn=/((?:-?\d+)|(?:-?\d+(?:\.\d+)?)%|none)/.source,Sn=/((?:-?(?:\d+(?:\.\d*)?|\.\d+)%?)|none)/.source,Xs=/((?:-?(?:\d+(?:\.\d*)?|\.\d+)%)|none)/.source,pn=/\s*/.source,Ar=/\s+/.source,Ra=/\s*,\s*/.source,$s=/((?:-?(?:\d+(?:\.\d*)?|\.\d+)(?:deg)?)|none)/.source,Cr=/\s*(?:\/\s*((?:[01]|[01]?\.\d+)|\d+(?:\.\d+)?%))?/.source,$u=new RegExp("^rgba?\\("+pn+[Jn,Jn,Jn].join(Ar)+Cr+"\\)$"),ef=new RegExp("^rgb\\("+pn+[Jn,Jn,Jn].join(Ra)+pn+"\\)$"),tf=new RegExp("^rgba\\("+pn+[Jn,Jn,Jn,Sn].join(Ra)+pn+"\\)$"),nf=new RegExp("^hsla?\\("+pn+[$s,Xs,Xs].join(Ar)+Cr+"\\)$"),rf=new RegExp("^hsl?\\("+pn+[$s,Xs,Xs].join(Ra)+pn+"\\)$"),sf=/^hsla\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/,of=new RegExp("^lab\\("+pn+[Sn,Sn,Sn].join(Ar)+Cr+"\\)$"),af=new RegExp("^lch\\("+pn+[Sn,Sn,$s].join(Ar)+Cr+"\\)$"),lf=new RegExp("^oklab\\("+pn+[Sn,Sn,Sn].join(Ar)+Cr+"\\)$"),cf=new RegExp("^oklch\\("+pn+[Sn,Sn,$s].join(Ar)+Cr+"\\)$"),{round:uf}=Math,Hi=i=>i.map((e,t)=>t<=2?Oi(uf(e),0,255):e),St=(i,e=0,t=100,n=!1)=>(typeof i=="string"&&i.endsWith("%")&&(i=parseFloat(i.substring(0,i.length-1))/100,n?i=e+(i+1)*.5*(t-e):i=e+i*(t-e)),+i),Xt=(i,e)=>i==="none"?e:i,Da=i=>{if(i=i.toLowerCase().trim(),i==="transparent")return[0,0,0,0];let e;if(De.format.named)try{return De.format.named(i)}catch{}if((e=i.match($u))||(e=i.match(ef))){let t=e.slice(1,4);for(let r=0;r<3;r++)t[r]=+St(Xt(t[r],0),0,255);t=Hi(t);const n=e[4]!==void 0?+St(e[4],0,1):1;return t[3]=n,t}if(e=i.match(tf)){const t=e.slice(1,5);for(let n=0;n<4;n++)t[n]=+St(t[n],0,255);return t}if((e=i.match(nf))||(e=i.match(rf))){const t=e.slice(1,4);t[0]=+Xt(t[0].replace("deg",""),0),t[1]=+St(Xt(t[1],0),0,100)*.01,t[2]=+St(Xt(t[2],0),0,100)*.01;const n=Hi(ca(t)),r=e[4]!==void 0?+St(e[4],0,1):1;return n[3]=r,n}if(e=i.match(sf)){const t=e.slice(1,4);t[1]*=.01,t[2]*=.01;const n=ca(t);for(let r=0;r<3;r++)n[r]=uf(n[r]);return n[3]=+e[4],n}if(e=i.match(of)){const t=e.slice(1,4);t[0]=St(Xt(t[0],0),0,100),t[1]=St(Xt(t[1],0),-125,125,!0),t[2]=St(Xt(t[2],0),-125,125,!0);const n=Jr();Kn("d50");const r=Hi(Ea(t));Kn(n);const s=e[4]!==void 0?+St(e[4],0,1):1;return r[3]=s,r}if(e=i.match(af)){const t=e.slice(1,4);t[0]=St(t[0],0,100),t[1]=St(Xt(t[1],0),0,150,!1),t[2]=+Xt(t[2].replace("deg",""),0);const n=Jr();Kn("d50");const r=Hi(Aa(t));Kn(n);const s=e[4]!==void 0?+St(e[4],0,1):1;return r[3]=s,r}if(e=i.match(lf)){const t=e.slice(1,4);t[0]=St(Xt(t[0],0),0,1),t[1]=St(Xt(t[1],0),-.4,.4,!0),t[2]=St(Xt(t[2],0),-.4,.4,!0);const n=Hi(Pa(t)),r=e[4]!==void 0?+St(e[4],0,1):1;return n[3]=r,n}if(e=i.match(cf)){const t=e.slice(1,4);t[0]=St(Xt(t[0],0),0,1),t[1]=St(Xt(t[1],0),0,.4,!1),t[2]=+Xt(t[2].replace("deg",""),0);const n=Hi(Ju(t)),r=e[4]!==void 0?+St(e[4],0,1):1;return n[3]=r,n}};Da.test=i=>$u.test(i)||nf.test(i)||of.test(i)||af.test(i)||lf.test(i)||cf.test(i)||ef.test(i)||tf.test(i)||rf.test(i)||sf.test(i)||i==="transparent";ee.prototype.css=function(i){return Ep(this._rgb,i)};const Tp=(...i)=>new ee(...i,"css");We.css=Tp;De.format.css=Da;De.autodetect.push({p:5,test:(i,...e)=>{if(!e.length&&Fe(i)==="string"&&Da.test(i))return"css"}});De.format.gl=(...i)=>{const e=Ne(i,"rgba");return e[0]*=255,e[1]*=255,e[2]*=255,e};const Ap=(...i)=>new ee(...i,"gl");We.gl=Ap;ee.prototype.gl=function(){const i=this._rgb;return[i[0]/255,i[1]/255,i[2]/255,i[3]]};ee.prototype.hex=function(i){return Bu(this._rgb,i)};const Cp=(...i)=>new ee(...i,"hex");We.hex=Cp;De.format.hex=Fu;De.autodetect.push({p:4,test:(i,...e)=>{if(!e.length&&Fe(i)==="string"&&[3,4,5,6,7,8,9].indexOf(i.length)>=0)return"hex"}});const{log:hs}=Math,ff=i=>{const e=i/100;let t,n,r;return e<66?(t=255,n=e<6?0:-155.25485562709179-.44596950469579133*(n=e-2)+104.49216199393888*hs(n),r=e<20?0:-254.76935184120902+.8274096064007395*(r=e-10)+115.67994401066147*hs(r)):(t=351.97690566805693+.114206453784165*(t=e-55)-40.25366309332127*hs(t),n=325.4494125711974+.07943456536662342*(n=e-50)-28.0852963507957*hs(n),r=255),[t,n,r,1]},{round:Pp}=Math,Lp=(...i)=>{const e=Ne(i,"rgb"),t=e[0],n=e[2];let r=1e3,s=4e4;const o=.4;let a;for(;s-r>o;){a=(s+r)*.5;const l=ff(a);l[2]/l[0]>=n/t?s=a:r=a}return Pp(a)};ee.prototype.temp=ee.prototype.kelvin=ee.prototype.temperature=function(){return Lp(this._rgb)};const wo=(...i)=>new ee(...i,"temp");Object.assign(We,{temp:wo,kelvin:wo,temperature:wo});De.format.temp=De.format.kelvin=De.format.temperature=ff;ee.prototype.oklch=function(){return Ku(this._rgb)};const Rp=(...i)=>new ee(...i,"oklch");Object.assign(We,{oklch:Rp});De.format.oklch=Ju;De.autodetect.push({p:2,test:(...i)=>{if(i=Ne(i,"oklch"),Fe(i)==="array"&&i.length===3)return"oklch"}});Object.assign(We,{analyze:Yu,average:Dd,bezier:kd,blend:wn,brewer:gp,Color:ee,colors:_r,contrast:sp,contrastAPCA:lp,cubehelix:Kd,deltaE:hp,distance:dp,input:De,interpolate:vr,limits:Zu,mix:vr,random:tp,scale:js,scales:mp,valid:pp});const Wi=[];function hf(i,e){return{subscribe:bt(i,e).subscribe}}function bt(i,e=Ot){let t;const n=new Set;function r(a){if(xt(i,a)&&(i=a,t)){const l=!Wi.length;for(const c of n)c[1](),Wi.push(c,i);if(l){for(let c=0;c<Wi.length;c+=2)Wi[c][0](Wi[c+1]);Wi.length=0}}}function s(a){r(a(i))}function o(a,l=Ot){const c=[a,l];return n.add(c),n.size===1&&(t=e(r)||Ot),a(i),()=>{n.delete(c),n.size===0&&t&&(t(),t=null)}}return{set:r,update:s,subscribe:o}}function Dp(i,e,t){const n=!Array.isArray(i),r=n?[i]:i,s=e.length<2;return hf(t,o=>{let a=!1;const l=[];let c=0,u=Ot;const h=()=>{if(c)return;u();const p=e(n?l[0]:l,o);s?o(p):u=rs(p)?p:Ot},d=r.map((p,g)=>ya(p,_=>{l[g]=_,c&=~(1<<g),a&&h()},()=>{c|=1<<g}));return a=!0,h(),function(){En(d),u(),a=!1}})}const Ip=bt("sn_lib"),df=bt(!window.invokeNative),fa=bt({serverId:0,playerName:"Skeleton Networks"}),ha=bt({welcome:"Welcome",upcomingEvents:"Upcoming Events",gpsLocation:"GPS LOCATION"}),pf=ss(df),Up=ss(Ip),Np=[];async function pt(i,e={}){if(pf==!0){const r=await Op(i,e);return Promise.resolve(r)}const t={method:"post",headers:{"Content-Type":"application/json; charset=UTF-8"},body:JSON.stringify(e)};return await(await fetch(`https://${Up}/${i}`,t)).json()}function rt(i,e){const t=n=>{const{action:r,data:s}=n.data;r===i&&e(s)};wr(()=>window.addEventListener("message",t)),st(()=>window.removeEventListener("message",t))}async function Op(i,e){if(!pf)return;const t=Np[i];return t===void 0?(console.log(`[DEBUG] ${i} event does not have a debugger.`),{}):await t(e)}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ia="151",zp=0,hl=1,kp=2,mf=1,gf=2,Gr=3,gi=0,tn=1,Rn=2,pi=0,dr=1,dl=2,pl=3,ml=4,Fp=5,lr=100,Bp=101,Gp=102,gl=103,_l=104,Vp=200,Hp=201,Wp=202,jp=203,_f=204,vf=205,Xp=206,qp=207,Yp=208,Zp=209,Qp=210,Kp=0,Jp=1,$p=2,da=3,em=4,tm=5,nm=6,im=7,bf=0,rm=1,sm=2,Un=0,om=1,am=2,lm=3,xf=4,cm=5,Mf=300,br=301,xr=302,pa=303,ma=304,eo=306,ga=1e3,Mn=1001,_a=1002,Yt=1003,vl=1004,Eo=1005,hn=1006,um=1007,$r=1008,ki=1009,fm=1010,hm=1011,yf=1012,dm=1013,Ui=1014,Ni=1015,es=1016,pm=1017,mm=1018,pr=1020,gm=1021,yn=1023,_m=1024,vm=1025,zi=1026,Mr=1027,bm=1028,xm=1029,Mm=1030,ym=1031,Sm=1033,To=33776,Ao=33777,Co=33778,Po=33779,bl=35840,xl=35841,Ml=35842,yl=35843,wm=36196,Sl=37492,wl=37496,El=37808,Tl=37809,Al=37810,Cl=37811,Pl=37812,Ll=37813,Rl=37814,Dl=37815,Il=37816,Ul=37817,Nl=37818,Ol=37819,zl=37820,kl=37821,Lo=36492,Em=36283,Fl=36284,Bl=36285,Gl=36286,_i=3e3,nt=3001,Tm=3200,Am=3201,Sf=0,Cm=1,Pn="srgb",ts="srgb-linear",wf="display-p3",Ro=7680,Pm=519,Vl=35044,Hl="300 es",va=1035;class Pr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wl=1234567;const Yr=Math.PI/180,ns=180/Math.PI;function Lr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function Qt(i,e,t){return Math.max(e,Math.min(t,i))}function Ua(i,e){return(i%e+e)%e}function Lm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Rm(i,e,t){return i!==e?(t-i)/(e-i):0}function Zr(i,e,t){return(1-t)*i+t*e}function Dm(i,e,t,n){return Zr(i,e,1-Math.exp(-t*n))}function Im(i,e=1){return e-Math.abs(Ua(i,e*2)-e)}function Um(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Om(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zm(i,e){return i+Math.random()*(e-i)}function km(i){return i*(.5-Math.random())}function Fm(i){i!==void 0&&(Wl=i);let e=Wl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bm(i){return i*Yr}function Gm(i){return i*ns}function ba(i){return(i&i-1)===0&&i!==0}function Vm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hm(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Vr(i,e){switch(e.constructor){case Float32Array:return i;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,e){switch(e.constructor){case Float32Array:return i;case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const di={DEG2RAD:Yr,RAD2DEG:ns,generateUUID:Lr,clamp:Qt,euclideanModulo:Ua,mapLinear:Lm,inverseLerp:Rm,lerp:Zr,damp:Dm,pingpong:Im,smoothstep:Um,smootherstep:Nm,randInt:Om,randFloat:zm,randFloatSpread:km,seededRandom:Fm,degToRad:Bm,radToDeg:Gm,isPowerOfTwo:ba,ceilPowerOfTwo:Vm,floorPowerOfTwo:Ef,setQuaternionFromProperEuler:Hm,normalize:$t,denormalize:Vr};class Ye{constructor(e=0,t=0){Ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,n,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],_=r[0],m=r[3],f=r[6],b=r[1],M=r[4],v=r[7],w=r[2],T=r[5],E=r[8];return s[0]=o*_+a*b+l*w,s[3]=o*m+a*M+l*T,s[6]=o*f+a*v+l*E,s[1]=c*_+u*b+h*w,s[4]=c*m+u*M+h*T,s[7]=c*f+u*v+h*E,s[2]=d*_+p*b+g*w,s[5]=d*m+p*M+g*T,s[8]=d*f+p*v+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,p=c*s-o*l,g=t*h+n*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*c-u*n)*_,e[2]=(a*n-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Do.makeScale(e,t)),this}rotate(e){return this.premultiply(Do.makeRotation(-e)),this}translate(e,t){return this.premultiply(Do.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Do=new je;function Tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Io(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Wm=new je().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),jm=new je().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]);function Xm(i){return i.convertSRGBToLinear().applyMatrix3(jm)}function qm(i){return i.applyMatrix3(Wm).convertLinearToSRGB()}const Ym={[ts]:i=>i,[Pn]:i=>i.convertSRGBToLinear(),[wf]:Xm},Zm={[ts]:i=>i,[Pn]:i=>i.convertLinearToSRGB(),[wf]:qm},sn={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(i){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!i},get workingColorSpace(){return ts},set workingColorSpace(i){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Ym[e],r=Zm[t];if(n===void 0||r===void 0)throw new Error(`Unsupported color space conversion, "${e}" to "${t}".`);return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)}};let ji;class Af{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ji===void 0&&(ji=is("canvas")),ji.width=e.width,ji.height=e.height;const n=ji.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ji}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){const t=is("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=mr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mr(t[n]/255)*255):t[n]=mr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class Cf{constructor(e=null){this.isSource=!0,this.uuid=Lr(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Uo(r[o].image)):s.push(Uo(r[o]))}else s=Uo(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Uo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Af.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qm=0;class nn extends Pr{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,n=Mn,r=Mn,s=hn,o=$r,a=yn,l=ki,c=nn.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Lr(),this.name="",this.source=new Cf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ga:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ga:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Mf;nn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,n=0,r=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,v=(p+1)/2,w=(f+1)/2,T=(u+d)/4,E=(h+_)/4,S=(g+m)/4;return M>v&&M>w?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=T/n,s=E/n):v>w?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=T/r,s=S/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=E/s,r=S/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-_)/b,this.z=(d-u)/b,this.w=Math.acos((c+p+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vi extends Pr{constructor(e=1,t=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const r={width:e,height:t,depth:1};this.texture=new nn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:hn,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Cf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pf extends nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Km extends nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3];const d=s[o+0],p=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==d||c!==p||u!==g){let m=1-a;const f=l*d+c*p+u*g+h*_,b=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const w=Math.sqrt(M),T=Math.atan2(w,f*b);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}const v=a*b;if(l=l*m+d*v,c=c*m+p*v,u=u*m+g*v,h=h*m+_*v,m===1-a){const w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-a*p,e[t+2]=c*g+u*p+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),d=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(s),n*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*r-a*n,u=l*n+a*t-s*r,h=l*r+s*n-o*t,d=-s*t-o*n-a*r;return this.x=c*l+d*-s+u*-a-h*-o,this.y=u*l+d*-o+h*-s-c*-a,this.z=h*l+d*-a+c*-o-u*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return No.copy(this).projectOnVector(e),this.sub(No)}reflect(e){return this.sub(No.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const No=new D,jl=new Zt;class os{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){if(e.updateWorldMatrix(!1,!1),e.boundingBox!==void 0)e.boundingBox===null&&e.computeBoundingBox(),Xi.copy(e.boundingBox),Xi.applyMatrix4(e.matrixWorld),this.union(Xi);else{const r=e.geometry;if(r!==void 0)if(t&&r.attributes!==void 0&&r.attributes.position!==void 0){const s=r.attributes.position;for(let o=0,a=s.count;o<a;o++)Wn.fromBufferAttribute(s,o).applyMatrix4(e.matrixWorld),this.expandByPoint(Wn)}else r.boundingBox===null&&r.computeBoundingBox(),Xi.copy(r.boundingBox),Xi.applyMatrix4(e.matrixWorld),this.union(Xi)}const n=e.children;for(let r=0,s=n.length;r<s;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),ds.subVectors(this.max,Nr),qi.subVectors(e.a,Nr),Yi.subVectors(e.b,Nr),Zi.subVectors(e.c,Nr),ai.subVectors(Yi,qi),li.subVectors(Zi,Yi),Ei.subVectors(qi,Zi);let t=[0,-ai.z,ai.y,0,-li.z,li.y,0,-Ei.z,Ei.y,ai.z,0,-ai.x,li.z,0,-li.x,Ei.z,0,-Ei.x,-ai.y,ai.x,0,-li.y,li.x,0,-Ei.y,Ei.x,0];return!Oo(t,qi,Yi,Zi,ds)||(t=[1,0,0,0,1,0,0,0,1],!Oo(t,qi,Yi,Zi,ds))?!1:(ps.crossVectors(ai,li),t=[ps.x,ps.y,ps.z],Oo(t,qi,Yi,Zi,ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Hn=[new D,new D,new D,new D,new D,new D,new D,new D],Wn=new D,Xi=new os,qi=new D,Yi=new D,Zi=new D,ai=new D,li=new D,Ei=new D,Nr=new D,ds=new D,ps=new D,Ti=new D;function Oo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ti.fromArray(i,s);const a=r.x*Math.abs(Ti.x)+r.y*Math.abs(Ti.y)+r.z*Math.abs(Ti.z),l=e.dot(Ti),c=t.dot(Ti),u=n.dot(Ti);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Jm=new os,Or=new D,zo=new D;class to{constructor(e=new D,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Jm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);const t=Or.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Or,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(zo)),this.expandByPoint(Or.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const jn=new D,ko=new D,ms=new D,ci=new D,Fo=new D,gs=new D,Bo=new D;class Na{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ko.copy(e).add(t).multiplyScalar(.5),ms.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(ko);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ms),a=ci.dot(this.direction),l=-ci.dot(ms),c=ci.lengthSq(),u=Math.abs(1-o*o);let h,d,p,g;if(u>0)if(h=o*l-a,d=o*a-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ko).addScaledVector(ms,d),p}intersectSphere(e,t){jn.subVectors(e.center,this.origin);const n=jn.dot(this.direction),r=jn.dot(jn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,r,s){Fo.subVectors(t,e),gs.subVectors(n,e),Bo.crossVectors(Fo,gs);let o=this.direction.dot(Bo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,e);const l=a*this.direction.dot(gs.crossVectors(ci,gs));if(l<0)return null;const c=a*this.direction.dot(Fo.cross(ci));if(c<0||l+c>o)return null;const u=-a*ci.dot(Bo);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,n,r,s,o,a,l,c,u,h,d,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Qi.setFromMatrixColumn(e,0).length(),s=1/Qi.setFromMatrixColumn(e,1).length(),o=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($m,e,e0)}lookAt(e,t,n){const r=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),ui.crossVectors(n,on),ui.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ui.crossVectors(n,on)),ui.normalize(),_s.crossVectors(on,ui),r[0]=ui.x,r[4]=_s.x,r[8]=on.x,r[1]=ui.y,r[5]=_s.y,r[9]=on.y,r[2]=ui.z,r[6]=_s.z,r[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],b=n[3],M=n[7],v=n[11],w=n[15],T=r[0],E=r[4],S=r[8],y=r[12],x=r[1],O=r[5],I=r[9],P=r[13],N=r[2],F=r[6],Q=r[10],L=r[14],G=r[3],W=r[7],X=r[11],de=r[15];return s[0]=o*T+a*x+l*N+c*G,s[4]=o*E+a*O+l*F+c*W,s[8]=o*S+a*I+l*Q+c*X,s[12]=o*y+a*P+l*L+c*de,s[1]=u*T+h*x+d*N+p*G,s[5]=u*E+h*O+d*F+p*W,s[9]=u*S+h*I+d*Q+p*X,s[13]=u*y+h*P+d*L+p*de,s[2]=g*T+_*x+m*N+f*G,s[6]=g*E+_*O+m*F+f*W,s[10]=g*S+_*I+m*Q+f*X,s[14]=g*y+_*P+m*L+f*de,s[3]=b*T+M*x+v*N+w*G,s[7]=b*E+M*O+v*F+w*W,s[11]=b*S+M*I+v*Q+w*X,s[15]=b*y+M*P+v*L+w*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+s*l*h-r*c*h-s*a*d+n*c*d+r*a*p-n*l*p)+_*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+m*(+t*c*h-t*a*p-s*o*h+n*o*p+s*a*u-n*c*u)+f*(-r*a*u-t*l*h+t*a*d+r*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],b=h*m*c-_*d*c+_*l*p-a*m*p-h*l*f+a*d*f,M=g*d*c-u*m*c-g*l*p+o*m*p+u*l*f-o*d*f,v=u*_*c-g*h*c+g*a*p-o*_*p-u*a*f+o*h*f,w=g*h*l-u*_*l-g*a*d+o*_*d+u*a*m-o*h*m,T=t*b+n*M+r*v+s*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return e[0]=b*E,e[1]=(_*d*s-h*m*s-_*r*p+n*m*p+h*r*f-n*d*f)*E,e[2]=(a*m*s-_*l*s+_*r*c-n*m*c-a*r*f+n*l*f)*E,e[3]=(h*l*s-a*d*s-h*r*c+n*d*c+a*r*p-n*l*p)*E,e[4]=M*E,e[5]=(u*m*s-g*d*s+g*r*p-t*m*p-u*r*f+t*d*f)*E,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*f-t*l*f)*E,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*p+t*l*p)*E,e[8]=v*E,e[9]=(g*h*s-u*_*s-g*n*p+t*_*p+u*n*f-t*h*f)*E,e[10]=(o*_*s-g*a*s+g*n*c-t*_*c-o*n*f+t*a*f)*E,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*p-t*a*p)*E,e[12]=w*E,e[13]=(u*_*r-g*h*r+g*n*d-t*_*d-u*n*m+t*h*m)*E,e[14]=(g*a*r-o*_*r-g*n*l+t*_*l+o*n*m-t*a*m)*E,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*d+t*a*d)*E,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,p=s*u,g=s*h,_=o*u,m=o*h,f=a*h,b=l*c,M=l*u,v=l*h,w=n.x,T=n.y,E=n.z;return r[0]=(1-(_+f))*w,r[1]=(p+v)*w,r[2]=(g-M)*w,r[3]=0,r[4]=(p-v)*T,r[5]=(1-(d+f))*T,r[6]=(m+b)*T,r[7]=0,r[8]=(g+M)*E,r[9]=(m-b)*E,r[10]=(1-(d+_))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Qi.set(r[0],r[1],r[2]).length();const o=Qi.set(r[4],r[5],r[6]).length(),a=Qi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],gn.copy(this);const c=1/s,u=1/o,h=1/a;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=h,gn.elements[9]*=h,gn.elements[10]*=h,t.setFromRotationMatrix(gn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o){const a=this.elements,l=2*s/(t-e),c=2*s/(n-r),u=(t+e)/(t-e),h=(n+r)/(n-r),d=-(o+s)/(o-s),p=-2*o*s/(o-s);return a[0]=l,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=c,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=p,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,r,s,o){const a=this.elements,l=1/(t-e),c=1/(n-r),u=1/(o-s),h=(t+e)*l,d=(n+r)*c,p=(o+s)*u;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-h,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=-2*u,a[14]=-p,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Qi=new D,gn=new mt,$m=new D(0,0,0),e0=new D(1,1,1),ui=new D,_s=new D,on=new D,Xl=new mt,ql=new Zt;class Fi{constructor(e=0,t=0,n=0,r=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ql.setFromEuler(this),this.setFromQuaternion(ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class Oa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let t0=0;const Yl=new D,Ki=new Zt,Xn=new mt,vs=new D,zr=new D,n0=new D,i0=new Zt,Zl=new D(1,0,0),Ql=new D(0,1,0),Kl=new D(0,0,1),r0={type:"added"},Jl={type:"removed"};class Et extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new D,t=new Fi,n=new Zt,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new je}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(Zl,e)}rotateY(e){return this.rotateOnAxis(Ql,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return Yl.copy(e).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zl,e)}translateY(e){return this.translateOnAxis(Ql,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vs.copy(e):vs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(zr,vs,this.up):Xn.lookAt(vs,zr,this.up),this.quaternion.setFromRotationMatrix(Xn),r&&(Xn.extractRotation(r.matrixWorld),Ki.setFromRotationMatrix(Xn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(r0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jl)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(Jl)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let r=0,s=this.children.length;r<s;r++){const o=this.children[r].getObjectsByProperty(e,t);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,n0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,i0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++){const s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Et.DEFAULT_UP=new D(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new D,qn=new D,Go=new D,Yn=new D,Ji=new D,$i=new D,$l=new D,Vo=new D,Ho=new D,Wo=new D;let bs=!1;class bn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_n.subVectors(e,t),r.cross(_n);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){_n.subVectors(r,t),qn.subVectors(n,t),Go.subVectors(e,t);const o=_n.dot(_n),a=_n.dot(qn),l=_n.dot(Go),c=qn.dot(qn),u=qn.dot(Go),h=o*c-a*a;if(h===0)return s.set(-2,-1,-1);const d=1/h,p=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Yn),Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getUV(e,t,n,r,s,o,a,l){return bs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),bs=!0),this.getInterpolation(e,t,n,r,s,o,a,l)}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Yn),l.setScalar(0),l.addScaledVector(s,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l}static isFrontFacing(e,t,n,r){return _n.subVectors(n,t),qn.subVectors(e,t),_n.cross(qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),_n.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return bs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),bs=!0),bn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}getInterpolation(e,t,n,r,s){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Ji.subVectors(r,n),$i.subVectors(s,n),Vo.subVectors(e,n);const l=Ji.dot(Vo),c=$i.dot(Vo);if(l<=0&&c<=0)return t.copy(n);Ho.subVectors(e,r);const u=Ji.dot(Ho),h=$i.dot(Ho);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ji,o);Wo.subVectors(e,s);const p=Ji.dot(Wo),g=$i.dot(Wo);if(g>=0&&p<=g)return t.copy(s);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector($i,a);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return $l.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector($l,a);const f=1/(m+_+d);return o=_*f,a=d*f,t.copy(n).addScaledVector(Ji,o).addScaledVector($i,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let s0=0;class Rr extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=dr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=_f,this.blendDst=vf,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},xs={h:0,s:0,l:0};function jo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,sn.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=sn.workingColorSpace){if(e=Ua(e,1),t=Qt(t,0,1),n=Qt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=jo(o,s,e+1/3),this.g=jo(o,s,e),this.b=jo(o,s,e-1/3)}return sn.toWorkingColorSpace(this,r),this}setStyle(e,t=Pn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(s[1],10))/255,this.g=Math.min(255,parseInt(s[2],10))/255,this.b=Math.min(255,parseInt(s[3],10))/255,sn.toWorkingColorSpace(this,t),n(s[4]),this;if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(s[1],10))/100,this.g=Math.min(100,parseInt(s[2],10))/100,this.b=Math.min(100,parseInt(s[3],10))/100,sn.toWorkingColorSpace(this,t),n(s[4]),this;break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){const l=parseFloat(s[1])/360,c=parseFloat(s[2])/100,u=parseFloat(s[3])/100;return n(s[4]),this.setHSL(l,c,u,t)}break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){const n=Lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=Io(e.r),this.g=Io(e.g),this.b=Io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return sn.fromWorkingColorSpace(Gt.copy(this),e),Qt(Gt.r*255,0,255)<<16^Qt(Gt.g*255,0,255)<<8^Qt(Gt.b*255,0,255)<<0}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.fromWorkingColorSpace(Gt.copy(this),t);const n=Gt.r,r=Gt.g,s=Gt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=sn.workingColorSpace){return sn.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Pn){sn.fromWorkingColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,r=Gt.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${t*255|0},${n*255|0},${r*255|0})`}offsetHSL(e,t,n){return this.getHSL(vn),vn.h+=e,vn.s+=t,vn.l+=n,this.setHSL(vn.h,vn.s,vn.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vn),e.getHSL(xs);const n=Zr(vn.h,xs.h,t),r=Zr(vn.s,xs.s,t),s=Zr(vn.l,xs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new Ke;Ke.NAMES=Lf;class no extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wt=new D,Ms=new Ye;class Nn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vl,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ms.fromBufferAttribute(this,t),Ms.applyMatrix3(e),this.setXY(t,Ms.x,Ms.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vr(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vr(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vr(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),r=$t(r,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vl&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class Rf extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Df extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ut extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let o0=0;const fn=new mt,Xo=new Et,er=new D,an=new os,kr=new os,Ut=new D;class Kt extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tf(e)?Df:Rf)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return Xo.lookAt(e),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){const t=[];for(let n=0,r=e.length;n<r;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ut(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new to);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(an.min,kr.min),an.expandByPoint(Ut),Ut.addVectors(an.max,kr.max),an.expandByPoint(Ut)):(an.expandByPoint(kr.min),an.expandByPoint(kr.max))}an.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ut.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(e,c),Ut.add(er)),r=Math.max(r,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let x=0;x<a;x++)c[x]=new D,u[x]=new D;const h=new D,d=new D,p=new D,g=new Ye,_=new Ye,m=new Ye,f=new D,b=new D;function M(x,O,I){h.fromArray(r,x*3),d.fromArray(r,O*3),p.fromArray(r,I*3),g.fromArray(o,x*2),_.fromArray(o,O*2),m.fromArray(o,I*2),d.sub(h),p.sub(h),_.sub(g),m.sub(g);const P=1/(_.x*m.y-m.x*_.y);!isFinite(P)||(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-_.y).multiplyScalar(P),b.copy(p).multiplyScalar(_.x).addScaledVector(d,-m.x).multiplyScalar(P),c[x].add(f),c[O].add(f),c[I].add(f),u[x].add(b),u[O].add(b),u[I].add(b))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let x=0,O=v.length;x<O;++x){const I=v[x],P=I.start,N=I.count;for(let F=P,Q=P+N;F<Q;F+=3)M(n[F+0],n[F+1],n[F+2])}const w=new D,T=new D,E=new D,S=new D;function y(x){E.fromArray(s,x*3),S.copy(E);const O=c[x];w.copy(O),w.sub(E.multiplyScalar(E.dot(O))).normalize(),T.crossVectors(S,O);const P=T.dot(u[x])<0?-1:1;l[x*4]=w.x,l[x*4+1]=w.y,l[x*4+2]=w.z,l[x*4+3]=P}for(let x=0,O=v.length;x<O;++x){const I=v[x],P=I.start,N=I.count;for(let F=P,Q=P+N;F<Q;F+=3)y(n[F+0]),y(n[F+1]),y(n[F+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeGeometries() instead."),this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new Nn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kt,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ec=new mt,An=new Na,ys=new to,tc=new D,tr=new D,nr=new D,ir=new D,qo=new D,Ss=new D,ws=new Ye,Es=new Ye,Ts=new Ye,nc=new D,ic=new D,rc=new D,As=new D,Cs=new D;class ue extends Et{constructor(e=new Kt,t=new no){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ss.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(qo.fromBufferAttribute(h,e),o?Ss.addScaledVector(qo,u):Ss.addScaledVector(qo.sub(t),u))}t.add(Ss)}return this.isSkinnedMesh&&this.applyBoneTransform(e,t),t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;if(r===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(s),An.copy(e.ray).recast(e.near),ys.containsPoint(An.origin)===!1&&(An.intersectSphere(ys,tc)===null||An.origin.distanceToSquared(tc)>(e.far-e.near)**2))||(ec.copy(s).invert(),An.copy(e.ray).applyMatrix4(ec),n.boundingBox!==null&&An.intersectsBox(n.boundingBox)===!1))return;let o;const a=n.index,l=n.attributes.position,c=n.attributes.uv,u=n.attributes.uv2,h=n.attributes.normal,d=n.groups,p=n.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=r[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,w=M;v<w;v+=3){const T=a.getX(v),E=a.getX(v+1),S=a.getX(v+2);o=Ps(this,f,e,An,c,u,h,T,E,S),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const b=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);o=Ps(this,r,e,An,c,u,h,b,M,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=r[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,w=M;v<w;v+=3){const T=v,E=v+1,S=v+2;o=Ps(this,f,e,An,c,u,h,T,E,S),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const b=m,M=m+1,v=m+2;o=Ps(this,r,e,An,c,u,h,b,M,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function a0(i,e,t,n,r,s,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===gi,a),l===null)return null;Cs.copy(a),Cs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Cs);return c<t.near||c>t.far?null:{distance:c,point:Cs.clone(),object:i}}function Ps(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,tr),i.getVertexPosition(l,nr),i.getVertexPosition(c,ir);const u=a0(i,e,t,n,tr,nr,ir,As);if(u){r&&(ws.fromBufferAttribute(r,a),Es.fromBufferAttribute(r,l),Ts.fromBufferAttribute(r,c),u.uv=bn.getInterpolation(As,tr,nr,ir,ws,Es,Ts,new Ye)),s&&(ws.fromBufferAttribute(s,a),Es.fromBufferAttribute(s,l),Ts.fromBufferAttribute(s,c),u.uv2=bn.getInterpolation(As,tr,nr,ir,ws,Es,Ts,new Ye)),o&&(nc.fromBufferAttribute(o,a),ic.fromBufferAttribute(o,l),rc.fromBufferAttribute(o,c),u.normal=bn.getInterpolation(As,tr,nr,ir,nc,ic,rc,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new D,materialIndex:0};bn.getNormal(tr,nr,ir,h.normal),u.face=h}return u}class vt extends Kt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function g(_,m,f,b,M,v,w,T,E,S,y){const x=v/E,O=w/S,I=v/2,P=w/2,N=T/2,F=E+1,Q=S+1;let L=0,G=0;const W=new D;for(let X=0;X<Q;X++){const de=X*O-P;for(let ne=0;ne<F;ne++){const V=ne*x-I;W[_]=V*b,W[m]=de*M,W[f]=N,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[f]=T>0?1:-1,u.push(W.x,W.y,W.z),h.push(ne/E),h.push(1-X/S),L+=1}}for(let X=0;X<S;X++)for(let de=0;de<E;de++){const ne=d+de+F*X,V=d+de+F*(X+1),J=d+(de+1)+F*(X+1),ae=d+(de+1)+F*X;l.push(ne,V,ae),l.push(V,J,ae),G+=6}a.addGroup(p,G,y),p+=G,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=yr(i[t]);for(const r in n)e[r]=n[r]}return e}function l0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function If(i){return i.getRenderTarget()===null&&i.outputEncoding===nt?Pn:ts}const Uf={clone:yr,merge:qt};var c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=l0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Nf extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class ln extends Nf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const rr=-90,sr=1;class f0 extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n;const r=new ln(rr,sr,e,t);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(1,0,0),this.add(r);const s=new ln(rr,sr,e,t);s.layers=this.layers,s.up.set(0,1,0),s.lookAt(-1,0,0),this.add(s);const o=new ln(rr,sr,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);const a=new ln(rr,sr,e,t);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(0,-1,0),this.add(a);const l=new ln(rr,sr,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const c=new ln(rr,sr,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[r,s,o,a,l,c]=this.children,u=e.getRenderTarget(),h=e.toneMapping,d=e.xr.enabled;e.toneMapping=Un,e.xr.enabled=!1;const p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,r),e.setRenderTarget(n,1),e.render(t,s),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=p,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(u),e.toneMapping=h,e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}}class Of extends nn{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:br,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class h0 extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Of(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vt(5,5,5),s=new ti({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:pi});s.uniforms.tEquirect.value=t;const o=new ue(r,s),a=t.minFilter;return t.minFilter===$r&&(t.minFilter=hn),new f0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const Yo=new D,d0=new D,p0=new je;class Pi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Yo.subVectors(n,t).cross(d0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Yo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||p0.getNormalMatrix(e),r=this.coplanarPoint(Yo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new to,Ls=new D;class za{constructor(e=new Pi,t=new Pi,n=new Pi,r=new Pi,s=new Pi,o=new Pi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){const t=this.planes,n=e.elements,r=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],h=n[7],d=n[8],p=n[9],g=n[10],_=n[11],m=n[12],f=n[13],b=n[14],M=n[15];return t[0].setComponents(a-r,h-l,_-d,M-m).normalize(),t[1].setComponents(a+r,h+l,_+d,M+m).normalize(),t[2].setComponents(a+s,h+c,_+p,M+f).normalize(),t[3].setComponents(a-s,h-c,_-p,M-f).normalize(),t[4].setComponents(a-o,h-u,_-g,M-b).normalize(),t[5].setComponents(a+o,h+u,_+g,M+b).normalize(),this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Ls.x=r.normal.x>0?e.max.x:e.min.x,Ls.y=r.normal.y>0?e.max.y:e.min.y,Ls.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ls)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function m0(i,e){const t=e.isWebGL2,n=new WeakMap;function r(c,u){const h=c.array,d=c.usage,p=i.createBuffer();i.bindBuffer(u,p),i.bufferData(u,h,d),c.onUploadCallback();let g;if(h instanceof Float32Array)g=5126;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=5123;else if(h instanceof Int16Array)g=5122;else if(h instanceof Uint32Array)g=5125;else if(h instanceof Int32Array)g=5124;else if(h instanceof Int8Array)g=5120;else if(h instanceof Uint8Array)g=5121;else if(h instanceof Uint8ClampedArray)g=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version}}function s(c,u,h){const d=u.array,p=u.updateRange;i.bindBuffer(h,c),p.count===-1?i.bufferSubData(h,0,d):(t?i.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):i.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h===void 0?n.set(c,r(c,u)):h.version<c.version&&(s(h.buffer,c,u),h.version=c.version)}return{get:o,remove:a,update:l}}class io extends Kt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const b=f*d-o;for(let M=0;M<c;M++){const v=M*h-s;g.push(v,-b,0),_.push(0,0,1),m.push(M/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<a;b++){const M=b+c*f,v=b+c*(f+1),w=b+1+c*(f+1),T=b+1+c*f;p.push(M,v,T),p.push(v,w,T)}this.setIndex(p),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.width,e.height,e.widthSegments,e.heightSegments)}}var g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0="vec3 transformed = vec3( position );",S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,T0=`#ifdef USE_BUMPMAP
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,N0=`#define PI 3.141592653589793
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",H0=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rg=`uniform bool receiveShadow;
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
#endif`,sg=`#if defined( USE_ENVMAP )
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,fg=`struct PhysicalMaterial {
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
}`,hg=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,mg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,vg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tg=`#ifdef USE_MORPHNORMALS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qg=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,t_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#ifdef USE_UV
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
#endif`,l_=`#ifdef USE_UV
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
#endif`,c_=`#ifdef USE_UV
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
#endif`,u_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const f_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,__=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
}`,b_=`#define DISTANCE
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
}`,x_=`#define DISTANCE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,S_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,T_=`uniform vec3 diffuse;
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
}`,A_=`#define LAMBERT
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
}`,C_=`#define LAMBERT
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
}`,P_=`#define MATCAP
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
}`,L_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,D_=`#define NORMAL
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
}`,I_=`#define PHONG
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
}`,U_=`#define PHONG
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
}`,N_=`#define STANDARD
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
}`,O_=`#define STANDARD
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
}`,z_=`#define TOON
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
}`,k_=`#define TOON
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
}`,F_=`uniform float size;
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
}`,B_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,H_=`uniform float rotation;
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
}`,W_=`uniform vec3 diffuse;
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
}`,ke={alphamap_fragment:g0,alphamap_pars_fragment:_0,alphatest_fragment:v0,alphatest_pars_fragment:b0,aomap_fragment:x0,aomap_pars_fragment:M0,begin_vertex:y0,beginnormal_vertex:S0,bsdfs:w0,iridescence_fragment:E0,bumpmap_pars_fragment:T0,clipping_planes_fragment:A0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:L0,color_fragment:R0,color_pars_fragment:D0,color_pars_vertex:I0,color_vertex:U0,common:N0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:z0,displacementmap_pars_vertex:k0,displacementmap_vertex:F0,emissivemap_fragment:B0,emissivemap_pars_fragment:G0,encodings_fragment:V0,encodings_pars_fragment:H0,envmap_fragment:W0,envmap_common_pars_fragment:j0,envmap_pars_fragment:X0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:sg,envmap_vertex:Y0,fog_vertex:Z0,fog_pars_vertex:Q0,fog_fragment:K0,fog_pars_fragment:J0,gradientmap_pars_fragment:$0,lightmap_fragment:eg,lightmap_pars_fragment:tg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:rg,lights_toon_fragment:og,lights_toon_pars_fragment:ag,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:ug,lights_physical_pars_fragment:fg,lights_fragment_begin:hg,lights_fragment_maps:dg,lights_fragment_end:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:vg,map_fragment:bg,map_pars_fragment:xg,map_particle_fragment:Mg,map_particle_pars_fragment:yg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:wg,morphcolor_vertex:Eg,morphnormal_vertex:Tg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Cg,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Rg,normal_pars_vertex:Dg,normal_vertex:Ig,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:zg,iridescence_pars_fragment:kg,output_fragment:Fg,packing:Bg,premultiplied_alpha_fragment:Gg,project_vertex:Vg,dithering_fragment:Hg,dithering_pars_fragment:Wg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Yg,shadowmap_vertex:Zg,shadowmask_pars_fragment:Qg,skinbase_vertex:Kg,skinning_pars_vertex:Jg,skinning_vertex:$g,skinnormal_vertex:e_,specularmap_fragment:t_,specularmap_pars_fragment:n_,tonemapping_fragment:i_,tonemapping_pars_fragment:r_,transmission_fragment:s_,transmission_pars_fragment:o_,uv_pars_fragment:a_,uv_pars_vertex:l_,uv_vertex:c_,worldpos_vertex:u_,background_vert:f_,background_frag:h_,backgroundCube_vert:d_,backgroundCube_frag:p_,cube_vert:m_,cube_frag:g_,depth_vert:__,depth_frag:v_,distanceRGBA_vert:b_,distanceRGBA_frag:x_,equirect_vert:M_,equirect_frag:y_,linedashed_vert:S_,linedashed_frag:w_,meshbasic_vert:E_,meshbasic_frag:T_,meshlambert_vert:A_,meshlambert_frag:C_,meshmatcap_vert:P_,meshmatcap_frag:L_,meshnormal_vert:R_,meshnormal_frag:D_,meshphong_vert:I_,meshphong_frag:U_,meshphysical_vert:N_,meshphysical_frag:O_,meshtoon_vert:z_,meshtoon_frag:k_,points_vert:F_,points_frag:B_,shadow_vert:G_,shadow_frag:V_,sprite_vert:H_,sprite_frag:W_},se={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaTest:{value:0}}},Ln={basic:{uniforms:qt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:qt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:qt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:qt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:qt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:qt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:qt([se.points,se.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:qt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:qt([se.common,se.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:qt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:qt([se.sprite,se.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:qt([se.common,se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:qt([se.lights,se.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Ln.physical={uniforms:qt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Rs={r:0,b:0,g:0};function j_(i,e,t,n,r,s,o){const a=new Ke(0);let l=s===!0?0:1,c,u,h=null,d=0,p=null;function g(m,f){let b=!1,M=f.isScene===!0?f.background:null;M&&M.isTexture&&(M=(f.backgroundBlurriness>0?t:e).get(M));const v=i.xr,w=v.getSession&&v.getSession();w&&w.environmentBlendMode==="additive"&&(M=null),M===null?_(a,l):M&&M.isColor&&(_(M,1),b=!0),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===eo)?(u===void 0&&(u=new ue(new vt(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:yr(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,u.material.toneMapped=M.encoding!==nt,(h!==M||d!==M.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,p=i.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ue(new io(2,2),new ti({name:"BackgroundMaterial",uniforms:yr(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=M.encoding!==nt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,f){m.getRGB(Rs,If(i)),n.buffers.color.setClear(Rs.r,Rs.g,Rs.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(m,f=1){a.set(m),l=f,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:g}}function X_(i,e,t,n){const r=i.getParameter(34921),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=m(null);let c=l,u=!1;function h(N,F,Q,L,G){let W=!1;if(o){const X=_(L,Q,F);c!==X&&(c=X,p(c.object)),W=f(N,L,Q,G),W&&b(N,L,Q,G)}else{const X=F.wireframe===!0;(c.geometry!==L.id||c.program!==Q.id||c.wireframe!==X)&&(c.geometry=L.id,c.program=Q.id,c.wireframe=X,W=!0)}G!==null&&t.update(G,34963),(W||u)&&(u=!1,S(N,F,Q,L),G!==null&&i.bindBuffer(34963,t.get(G).buffer))}function d(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function p(N){return n.isWebGL2?i.bindVertexArray(N):s.bindVertexArrayOES(N)}function g(N){return n.isWebGL2?i.deleteVertexArray(N):s.deleteVertexArrayOES(N)}function _(N,F,Q){const L=Q.wireframe===!0;let G=a[N.id];G===void 0&&(G={},a[N.id]=G);let W=G[F.id];W===void 0&&(W={},G[F.id]=W);let X=W[L];return X===void 0&&(X=m(d()),W[L]=X),X}function m(N){const F=[],Q=[],L=[];for(let G=0;G<r;G++)F[G]=0,Q[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Q,attributeDivisors:L,object:N,attributes:{},index:null}}function f(N,F,Q,L){const G=c.attributes,W=F.attributes;let X=0;const de=Q.getAttributes();for(const ne in de)if(de[ne].location>=0){const J=G[ne];let ae=W[ne];if(ae===void 0&&(ne==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),ne==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor)),J===void 0||J.attribute!==ae||ae&&J.data!==ae.data)return!0;X++}return c.attributesNum!==X||c.index!==L}function b(N,F,Q,L){const G={},W=F.attributes;let X=0;const de=Q.getAttributes();for(const ne in de)if(de[ne].location>=0){let J=W[ne];J===void 0&&(ne==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),ne==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));const ae={};ae.attribute=J,J&&J.data&&(ae.data=J.data),G[ne]=ae,X++}c.attributes=G,c.attributesNum=X,c.index=L}function M(){const N=c.newAttributes;for(let F=0,Q=N.length;F<Q;F++)N[F]=0}function v(N){w(N,0)}function w(N,F){const Q=c.newAttributes,L=c.enabledAttributes,G=c.attributeDivisors;Q[N]=1,L[N]===0&&(i.enableVertexAttribArray(N),L[N]=1),G[N]!==F&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,F),G[N]=F)}function T(){const N=c.newAttributes,F=c.enabledAttributes;for(let Q=0,L=F.length;Q<L;Q++)F[Q]!==N[Q]&&(i.disableVertexAttribArray(Q),F[Q]=0)}function E(N,F,Q,L,G,W){n.isWebGL2===!0&&(Q===5124||Q===5125)?i.vertexAttribIPointer(N,F,Q,G,W):i.vertexAttribPointer(N,F,Q,L,G,W)}function S(N,F,Q,L){if(n.isWebGL2===!1&&(N.isInstancedMesh||L.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;M();const G=L.attributes,W=Q.getAttributes(),X=F.defaultAttributeValues;for(const de in W){const ne=W[de];if(ne.location>=0){let V=G[de];if(V===void 0&&(de==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),de==="instanceColor"&&N.instanceColor&&(V=N.instanceColor)),V!==void 0){const J=V.normalized,ae=V.itemSize,fe=t.get(V);if(fe===void 0)continue;const z=fe.buffer,Ie=fe.type,Pe=fe.bytesPerElement;if(V.isInterleavedBufferAttribute){const oe=V.data,Te=oe.stride,Ze=V.offset;if(oe.isInstancedInterleavedBuffer){for(let Me=0;Me<ne.locationSize;Me++)w(ne.location+Me,oe.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Me=0;Me<ne.locationSize;Me++)v(ne.location+Me);i.bindBuffer(34962,z);for(let Me=0;Me<ne.locationSize;Me++)E(ne.location+Me,ae/ne.locationSize,Ie,J,Te*Pe,(Ze+ae/ne.locationSize*Me)*Pe)}else{if(V.isInstancedBufferAttribute){for(let oe=0;oe<ne.locationSize;oe++)w(ne.location+oe,V.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let oe=0;oe<ne.locationSize;oe++)v(ne.location+oe);i.bindBuffer(34962,z);for(let oe=0;oe<ne.locationSize;oe++)E(ne.location+oe,ae/ne.locationSize,Ie,J,ae*Pe,ae/ne.locationSize*oe*Pe)}}else if(X!==void 0){const J=X[de];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(ne.location,J);break;case 3:i.vertexAttrib3fv(ne.location,J);break;case 4:i.vertexAttrib4fv(ne.location,J);break;default:i.vertexAttrib1fv(ne.location,J)}}}}T()}function y(){I();for(const N in a){const F=a[N];for(const Q in F){const L=F[Q];for(const G in L)g(L[G].object),delete L[G];delete F[Q]}delete a[N]}}function x(N){if(a[N.id]===void 0)return;const F=a[N.id];for(const Q in F){const L=F[Q];for(const G in L)g(L[G].object),delete L[G];delete F[Q]}delete a[N.id]}function O(N){for(const F in a){const Q=a[F];if(Q[N.id]===void 0)continue;const L=Q[N.id];for(const G in L)g(L[G].object),delete L[G];delete Q[N.id]}}function I(){P(),u=!0,c!==l&&(c=l,p(c.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:I,resetDefaultState:P,dispose:y,releaseStatesOfGeometry:x,releaseStatesOfProgram:O,initAttributes:M,enableAttribute:v,disableUnusedAttributes:T}}function q_(i,e,t,n){const r=n.isWebGL2;let s;function o(c){s=c}function a(c,u){i.drawArrays(s,c,u),t.update(u,s,1)}function l(c,u,h){if(h===0)return;let d,p;if(r)d=i,p="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[p](s,c,u,h),t.update(u,s,h)}this.setMode=o,this.render=a,this.renderInstances=l}function Y_(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(E){if(E==="highp"){if(i.getShaderPrecisionFormat(35633,36338).precision>0&&i.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(35633,36337).precision>0&&i.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=i.getParameter(34930),d=i.getParameter(35660),p=i.getParameter(3379),g=i.getParameter(34076),_=i.getParameter(34921),m=i.getParameter(36347),f=i.getParameter(36348),b=i.getParameter(36349),M=d>0,v=o||e.has("OES_texture_float"),w=M&&v,T=o?i.getParameter(36183):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:b,vertexTextures:M,floatFragmentTextures:v,floatVertexTextures:w,maxSamples:T}}function Z_(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Pi,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||n!==0||r;return r=d,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const b=s?0:n,M=b*4;let v=f.clippingState||null;l.value=v,v=u(g,d,M,p);for(let w=0;w!==M;++w)v[w]=t[w];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,v=p;M!==_;++M,v+=4)o.copy(h[M]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Q_(i){let e=new WeakMap;function t(o,a){return a===pa?o.mapping=br:a===ma&&(o.mapping=xr),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===pa||a===ma)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new h0(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class kf extends Nf{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const cr=4,sc=[.125,.215,.35,.446,.526,.582],Di=20,Zo=new kf,oc=new Ke;let Qo=null;const Li=(1+Math.sqrt(5))/2,or=1/Li,ac=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,Li,or),new D(0,Li,-or),new D(or,0,Li),new D(-or,0,Li),new D(Li,or,0),new D(-Li,or,0)];class lc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Qo=this._renderer.getRenderTarget(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qo),e.scissorTest=!1,Ds(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===br||e.mapping===xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qo=this._renderer.getRenderTarget();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:es,format:yn,encoding:_i,depthBuffer:!1},r=cc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cc(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K_(s)),this._blurMaterial=J_(s,e,t)}return r}_compileMaterial(e){const t=new ue(this._lodPlanes[0],e);this._renderer.compile(t,Zo)}_sceneToCubeUV(e,t,n,r){const a=new ln(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(oc),u.toneMapping=Un,u.autoClear=!1;const p=new no({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new ue(new vt,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(oc),_=!0);for(let f=0;f<6;f++){const b=f%3;b===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):b===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const M=this._cubeSize;Ds(r,b*M,f>2?M:0,M,M),u.setRenderTarget(r),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===br||e.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Ds(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Zo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ac[(r-1)%ac.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ue(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Di-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):Di;m>Di&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Di}`);const f=[];let b=0;for(let E=0;E<Di;++E){const S=E/_,y=Math.exp(-S*S/2);f.push(y),E===0?b+=y:E<m&&(b+=2*y)}for(let E=0;E<f.length;E++)f[E]=f[E]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const v=this._sizeLods[r],w=3*v*(r>M-cr?r-M+cr:0),T=4*(this._cubeSize-v);Ds(t,w,T,3*v,2*v),l.setRenderTarget(t),l.render(h,Zo)}}function K_(i){const e=[],t=[],n=[];let r=i;const s=i-cr+1+sc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>i-cr?l=sc[o-i+cr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,f=1,b=new Float32Array(_*g*p),M=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let T=0;T<p;T++){const E=T%3*2/3-1,S=T>2?0:-1,y=[E,S,0,E+2/3,S,0,E+2/3,S+1,0,E,S,0,E+2/3,S+1,0,E,S+1,0];b.set(y,_*g*T),M.set(d,m*g*T);const x=[T,T,T,T,T,T];v.set(x,f*g*T)}const w=new Kt;w.setAttribute("position",new Nn(b,_)),w.setAttribute("uv",new Nn(M,m)),w.setAttribute("faceIndex",new Nn(v,f)),e.push(w),r>cr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cc(i,e,t){const n=new vi(i,e,t);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ds(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function J_(i,e,t){const n=new Float32Array(Di),r=new D(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ka(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function uc(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ka(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function fc(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function ka(){return`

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
	`}function $_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===pa||l===ma,u=l===br||l===xr;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new lc(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{const h=a.image;if(c&&h&&h.height>0||u&&h&&r(h)){t===null&&(t=new lc(i));const d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ev(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function tv(i,e,t,n){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)e.update(d[g],34962);const p=h.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],34962)}}function c(h){const d=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const b=p.array;_=p.version;for(let M=0,v=b.length;M<v;M+=3){const w=b[M+0],T=b[M+1],E=b[M+2];d.push(w,T,T,E,E,w)}}else{const b=g.array;_=g.version;for(let M=0,v=b.length/3-1;M<v;M+=3){const w=M+0,T=M+1,E=M+2;d.push(w,T,T,E,E,w)}}const m=new(Tf(d)?Df:Rf)(d,1);m.version=_;const f=s.get(h);f&&e.remove(f),s.set(h,m)}function u(h){const d=s.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function nv(i,e,t,n){const r=n.isWebGL2;let s;function o(d){s=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function u(d,p){i.drawElements(s,p,a,d*l),t.update(p,s,1)}function h(d,p,g){if(g===0)return;let _,m;if(r)_=i,m="drawElementsInstanced";else if(_=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",_===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[m](s,p,a,d*l,g),t.update(p,s,g)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h}function iv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(s/3);break;case 1:t.lines+=a*(s/2);break;case 3:t.lines+=a*(s-1);break;case 2:t.lines+=a*s;break;case 0:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function rv(i,e){return i[0]-e[0]}function sv(i,e){return Math.abs(e[1])-Math.abs(i[1])}function ov(i,e,t){const n={},r=new Float32Array(8),s=new WeakMap,o=new kt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){const d=c.morphTargetInfluences;if(e.isWebGL2===!0){const g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=g!==void 0?g.length:0;let m=s.get(u);if(m===void 0||m.count!==_){let F=function(){P.dispose(),s.delete(u),u.removeEventListener("dispose",F)};var p=F;m!==void 0&&m.texture.dispose();const M=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,w=u.morphAttributes.color!==void 0,T=u.morphAttributes.position||[],E=u.morphAttributes.normal||[],S=u.morphAttributes.color||[];let y=0;M===!0&&(y=1),v===!0&&(y=2),w===!0&&(y=3);let x=u.attributes.position.count*y,O=1;x>e.maxTextureSize&&(O=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const I=new Float32Array(x*O*4*_),P=new Pf(I,x,O,_);P.type=Ni,P.needsUpdate=!0;const N=y*4;for(let Q=0;Q<_;Q++){const L=T[Q],G=E[Q],W=S[Q],X=x*O*4*Q;for(let de=0;de<L.count;de++){const ne=de*N;M===!0&&(o.fromBufferAttribute(L,de),I[X+ne+0]=o.x,I[X+ne+1]=o.y,I[X+ne+2]=o.z,I[X+ne+3]=0),v===!0&&(o.fromBufferAttribute(G,de),I[X+ne+4]=o.x,I[X+ne+5]=o.y,I[X+ne+6]=o.z,I[X+ne+7]=0),w===!0&&(o.fromBufferAttribute(W,de),I[X+ne+8]=o.x,I[X+ne+9]=o.y,I[X+ne+10]=o.z,I[X+ne+11]=W.itemSize===4?o.w:1)}}m={count:_,texture:P,size:new Ye(x,O)},s.set(u,m),u.addEventListener("dispose",F)}let f=0;for(let M=0;M<d.length;M++)f+=d[M];const b=u.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",b),h.getUniforms().setValue(i,"morphTargetInfluences",d),h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}else{const g=d===void 0?0:d.length;let _=n[u.id];if(_===void 0||_.length!==g){_=[];for(let v=0;v<g;v++)_[v]=[v,0];n[u.id]=_}for(let v=0;v<g;v++){const w=_[v];w[0]=v,w[1]=d[v]}_.sort(sv);for(let v=0;v<8;v++)v<g&&_[v][1]?(a[v][0]=_[v][0],a[v][1]=_[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(rv);const m=u.morphAttributes.position,f=u.morphAttributes.normal;let b=0;for(let v=0;v<8;v++){const w=a[v],T=w[0],E=w[1];T!==Number.MAX_SAFE_INTEGER&&E?(m&&u.getAttribute("morphTarget"+v)!==m[T]&&u.setAttribute("morphTarget"+v,m[T]),f&&u.getAttribute("morphNormal"+v)!==f[T]&&u.setAttribute("morphNormal"+v,f[T]),r[v]=E,b+=E):(m&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),f&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),r[v]=0)}const M=u.morphTargetsRelative?1:1-b;h.getUniforms().setValue(i,"morphTargetBaseInfluence",M),h.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:l}}function av(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);return r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Ff=new nn,Bf=new Pf,Gf=new Km,Vf=new Of,hc=[],dc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function Dr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=hc[r];if(s===void 0&&(s=new Float32Array(r),hc[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ro(i,e){let t=dc[e];t===void 0&&(t=new Int32Array(e),dc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function uv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function fv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function hv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;gc.set(n),i.uniformMatrix2fv(this.addr,!1,gc),Lt(t,n)}}function dv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;mc.set(n),i.uniformMatrix3fv(this.addr,!1,mc),Lt(t,n)}}function pv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;pc.set(n),i.uniformMatrix4fv(this.addr,!1,pc),Lt(t,n)}}function mv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function _v(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function vv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function bv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function Mv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function yv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function Sv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2D(e||Ff,r)}function wv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Gf,r)}function Ev(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Vf,r)}function Tv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Bf,r)}function Av(i){switch(i){case 5126:return lv;case 35664:return cv;case 35665:return uv;case 35666:return fv;case 35674:return hv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return _v;case 35669:case 35673:return vv;case 5125:return bv;case 36294:return xv;case 36295:return Mv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Tv}}function Cv(i,e){i.uniform1fv(this.addr,e)}function Pv(i,e){const t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function Lv(i,e){const t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function Rv(i,e){const t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function Dv(i,e){const t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Iv(i,e){const t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Uv(i,e){const t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Nv(i,e){i.uniform1iv(this.addr,e)}function Ov(i,e){i.uniform2iv(this.addr,e)}function zv(i,e){i.uniform3iv(this.addr,e)}function kv(i,e){i.uniform4iv(this.addr,e)}function Fv(i,e){i.uniform1uiv(this.addr,e)}function Bv(i,e){i.uniform2uiv(this.addr,e)}function Gv(i,e){i.uniform3uiv(this.addr,e)}function Vv(i,e){i.uniform4uiv(this.addr,e)}function Hv(i,e,t){const n=this.cache,r=e.length,s=ro(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Ff,s[o])}function Wv(i,e,t){const n=this.cache,r=e.length,s=ro(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Gf,s[o])}function jv(i,e,t){const n=this.cache,r=e.length,s=ro(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Vf,s[o])}function Xv(i,e,t){const n=this.cache,r=e.length,s=ro(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Bf,s[o])}function qv(i){switch(i){case 5126:return Cv;case 35664:return Pv;case 35665:return Lv;case 35666:return Rv;case 35674:return Dv;case 35675:return Iv;case 35676:return Uv;case 5124:case 35670:return Nv;case 35667:case 35671:return Ov;case 35668:case 35672:return zv;case 35669:case 35673:return kv;case 5125:return Fv;case 36294:return Bv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Xv}}class Yv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=Av(t.type)}}class Zv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=qv(t.type)}}class Qv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Ko=/(\w+)(\])?(\[|\.)?/g;function _c(i,e){i.seq.push(e),i.map[e.id]=e}function Kv(i,e,t){const n=i.name,r=n.length;for(Ko.lastIndex=0;;){const s=Ko.exec(n),o=Ko.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){_c(t,c===void 0?new Yv(a,i,e):new Zv(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Qv(a),_c(t,h)),t=h}}}class Fs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,35718);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Kv(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function vc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}let Jv=0;function $v(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function e1(i){switch(i){case _i:return["Linear","( value )"];case nt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",i),["Linear","( value )"]}}function bc(i,e,t){const n=i.getShaderParameter(e,35713),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+$v(i.getShaderSource(e),o)}else return r}function t1(i,e){const t=e1(e);return"vec4 "+i+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function n1(i,e){let t;switch(e){case om:t="Linear";break;case am:t="Reinhard";break;case lm:t="OptimizedCineon";break;case xf:t="ACESFilmic";break;case cm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function i1(i){return[i.extensionDerivatives||!!i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Hr).join(`
`)}function r1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s1(i,e){const t={},n=i.getProgramParameter(e,35721);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===35674&&(a=2),s.type===35675&&(a=3),s.type===35676&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Hr(i){return i!==""}function xc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function xa(i){return i.replace(o1,a1)}function a1(i,e){const t=ke[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return xa(t)}const l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yc(i){return i.replace(l1,c1)}function c1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sc(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function u1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===gf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gr&&(e="SHADOWMAP_TYPE_VSM"),e}function f1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case br:case xr:e="ENVMAP_TYPE_CUBE";break;case eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xr:e="ENVMAP_MODE_REFRACTION";break}return e}function d1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bf:e="ENVMAP_BLENDING_MULTIPLY";break;case rm:e="ENVMAP_BLENDING_MIX";break;case sm:e="ENVMAP_BLENDING_ADD";break}return e}function p1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function m1(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=u1(t),c=f1(t),u=h1(t),h=d1(t),d=p1(t),p=t.isWebGL2?"":i1(t),g=r1(s),_=r.createProgram();let m,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=[g].filter(Hr).join(`
`),m.length>0&&(m+=`
`),f=[p,g].filter(Hr).join(`
`),f.length>0&&(f+=`
`)):(m=[Sc(t),"#define SHADER_NAME "+t.shaderName,g,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs2?"#define USE_UV2":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),f=[p,Sc(t),"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs2?"#define USE_UV2":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?ke.tonemapping_pars_fragment:"",t.toneMapping!==Un?n1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.encodings_pars_fragment,t1("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),o=xa(o),o=xc(o,t),o=Mc(o,t),a=xa(a),a=xc(a,t),a=Mc(a,t),o=yc(o),a=yc(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=b+m+o,v=b+f+a,w=vc(r,35633,M),T=vc(r,35632,v);if(r.attachShader(_,w),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_),i.debug.checkShaderErrors){const y=r.getProgramInfoLog(_).trim(),x=r.getShaderInfoLog(w).trim(),O=r.getShaderInfoLog(T).trim();let I=!0,P=!0;if(r.getProgramParameter(_,35714)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,w,T);else{const N=bc(r,w,"vertex"),F=bc(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,35715)+`

Program Info Log: `+y+`
`+N+`
`+F)}else y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",y):(x===""||O==="")&&(P=!1);P&&(this.diagnostics={runnable:I,programLog:y,vertexShader:{log:x,prefix:m},fragmentShader:{log:O,prefix:f}})}r.deleteShader(w),r.deleteShader(T);let E;this.getUniforms=function(){return E===void 0&&(E=new Fs(r,_)),E};let S;return this.getAttributes=function(){return S===void 0&&(S=s1(r,_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=T,this}let g1=0;class _1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new v1(e),t.set(e,n)),n}}class v1{constructor(e){this.id=g1++,this.code=e,this.usedTimes=0}}function b1(i,e,t,n,r,s,o){const a=new Oa,l=new _1,c=[],u=r.isWebGL2,h=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return y===1?"uv2":"uv"}function m(y,x,O,I,P){const N=I.fog,F=P.geometry,Q=y.isMeshStandardMaterial?I.environment:null,L=(y.isMeshStandardMaterial?t:e).get(y.envMap||Q),G=!!L&&L.mapping===eo?L.image.height:null,W=g[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const X=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,de=X!==void 0?X.length:0;let ne=0;F.morphAttributes.position!==void 0&&(ne=1),F.morphAttributes.normal!==void 0&&(ne=2),F.morphAttributes.color!==void 0&&(ne=3);let V,J,ae,fe;if(W){const he=Ln[W];V=he.vertexShader,J=he.fragmentShader}else V=y.vertexShader,J=y.fragmentShader,l.update(y),ae=l.getVertexShaderID(y),fe=l.getFragmentShaderID(y);const z=i.getRenderTarget(),Ie=P.isInstancedMesh===!0,Pe=!!y.map,oe=!!y.matcap,Te=!!L,Ze=!!y.aoMap,Me=!!y.lightMap,Ve=!!y.bumpMap,Rt=!!y.normalMap,zt=!!y.displacementMap,Dt=!!y.emissiveMap,Ct=!!y.metalnessMap,Qe=!!y.roughnessMap,dt=y.clearcoat>0,Jt=y.iridescence>0,R=y.sheen>0,A=y.transmission>0,H=dt&&!!y.clearcoatMap,te=dt&&!!y.clearcoatNormalMap,ie=dt&&!!y.clearcoatRoughnessMap,ce=Jt&&!!y.iridescenceMap,Ae=Jt&&!!y.iridescenceThicknessMap,me=R&&!!y.sheenColorMap,Y=R&&!!y.sheenRoughnessMap,_e=!!y.specularMap,ye=!!y.specularColorMap,Ee=!!y.specularIntensityMap,pe=A&&!!y.transmissionMap,ve=A&&!!y.thicknessMap,Xe=!!y.gradientMap,Je=!!y.alphaMap,gt=y.alphaTest>0,U=!!y.extensions,q=!!F.attributes.uv2;return{isWebGL2:u,shaderID:W,shaderName:y.type,vertexShader:V,fragmentShader:J,defines:y.defines,customVertexShaderID:ae,customFragmentShaderID:fe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,instancing:Ie,instancingColor:Ie&&P.instanceColor!==null,supportsVertexTextures:d,outputEncoding:z===null?i.outputEncoding:z.isXRRenderTarget===!0?z.texture.encoding:_i,map:Pe,matcap:oe,envMap:Te,envMapMode:Te&&L.mapping,envMapCubeUVHeight:G,aoMap:Ze,lightMap:Me,bumpMap:Ve,normalMap:Rt,displacementMap:d&&zt,emissiveMap:Dt,normalMapObjectSpace:Rt&&y.normalMapType===Cm,normalMapTangentSpace:Rt&&y.normalMapType===Sf,decodeVideoTexture:Pe&&y.map.isVideoTexture===!0&&y.map.encoding===nt,metalnessMap:Ct,roughnessMap:Qe,clearcoat:dt,clearcoatMap:H,clearcoatNormalMap:te,clearcoatRoughnessMap:ie,iridescence:Jt,iridescenceMap:ce,iridescenceThicknessMap:Ae,sheen:R,sheenColorMap:me,sheenRoughnessMap:Y,specularMap:_e,specularColorMap:ye,specularIntensityMap:Ee,transmission:A,transmissionMap:pe,thicknessMap:ve,gradientMap:Xe,opaque:y.transparent===!1&&y.blending===dr,alphaMap:Je,alphaTest:gt,combine:y.combine,mapUv:Pe&&_(y.map.channel),aoMapUv:Ze&&_(y.aoMap.channel),lightMapUv:Me&&_(y.lightMap.channel),bumpMapUv:Ve&&_(y.bumpMap.channel),normalMapUv:Rt&&_(y.normalMap.channel),displacementMapUv:zt&&_(y.displacementMap.channel),emissiveMapUv:Dt&&_(y.emissiveMap.channel),metalnessMapUv:Ct&&_(y.metalnessMap.channel),roughnessMapUv:Qe&&_(y.roughnessMap.channel),clearcoatMapUv:H&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:te&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:me&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&_(y.sheenRoughnessMap.channel),specularMapUv:_e&&_(y.specularMap.channel),specularColorMapUv:ye&&_(y.specularColorMap.channel),specularIntensityMapUv:Ee&&_(y.specularIntensityMap.channel),transmissionMapUv:pe&&_(y.transmissionMap.channel),thicknessMapUv:ve&&_(y.thicknessMap.channel),alphaMapUv:Je&&_(y.alphaMap.channel),vertexTangents:Rt&&!!F.attributes.tangent,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUvs2:q,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Pe||Je),fog:!!N,useFog:y.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:P.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ne,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:y.toneMapped?i.toneMapping:Un,useLegacyLights:i.useLegacyLights,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Rn,flipSided:y.side===tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:U&&y.extensions.derivatives===!0,extensionFragDepth:U&&y.extensions.fragDepth===!0,extensionDrawBuffers:U&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:U&&y.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),customProgramCacheKey:y.customProgramCacheKey()}}function f(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const O in y.defines)x.push(O),x.push(y.defines[O]);return y.isRawShaderMaterial===!1&&(b(x,y),M(x,y),x.push(i.outputEncoding)),x.push(y.customProgramCacheKey),x.join()}function b(y,x){y.push(x.precision),y.push(x.outputEncoding),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function M(y,x){a.disableAll(),x.isWebGL2&&a.enable(0),x.supportsVertexTextures&&a.enable(1),x.instancing&&a.enable(2),x.instancingColor&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUvs2&&a.enable(13),x.vertexTangents&&a.enable(14),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.skinning&&a.enable(4),x.morphTargets&&a.enable(5),x.morphNormals&&a.enable(6),x.morphColors&&a.enable(7),x.premultipliedAlpha&&a.enable(8),x.shadowMapEnabled&&a.enable(9),x.useLegacyLights&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.decodeVideoTexture&&a.enable(17),x.opaque&&a.enable(18),x.pointsUvs&&a.enable(19),y.push(a.mask)}function v(y){const x=g[y.type];let O;if(x){const I=Ln[x];O=Uf.clone(I.uniforms)}else O=y.uniforms;return O}function w(y,x){let O;for(let I=0,P=c.length;I<P;I++){const N=c[I];if(N.cacheKey===x){O=N,++O.usedTimes;break}}return O===void 0&&(O=new m1(i,x,y,s),c.push(O)),O}function T(y){if(--y.usedTimes===0){const x=c.indexOf(y);c[x]=c[c.length-1],c.pop(),y.destroy()}}function E(y){l.remove(y)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:w,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:S}}function x1(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function M1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ec(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,d,p,g,_,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function a(h,d,p,g,_,m){const f=o(h,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(h,d,p,g,_,m){const f=o(h,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||M1),n.length>1&&n.sort(d||wc),r.length>1&&r.sort(d||wc)}function u(){for(let h=e,d=i.length;h<d;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function y1(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Ec,i.set(n,[o])):r>=s.length?(o=new Ec,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function S1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ke};break;case"SpotLight":t={position:new D,direction:new D,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function w1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let E1=0;function T1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function A1(i,e){const t=new S1,n=w1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let u=0;u<9;u++)r.probe.push(new D);const s=new D,o=new mt,a=new mt;function l(u,h){let d=0,p=0,g=0;for(let O=0;O<9;O++)r.probe[O].set(0,0,0);let _=0,m=0,f=0,b=0,M=0,v=0,w=0,T=0,E=0,S=0;u.sort(T1);const y=h===!0?Math.PI:1;for(let O=0,I=u.length;O<I;O++){const P=u[O],N=P.color,F=P.intensity,Q=P.distance,L=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=N.r*F*y,p+=N.g*F*y,g+=N.b*F*y;else if(P.isLightProbe)for(let G=0;G<9;G++)r.probe[G].addScaledVector(P.sh.coefficients[G],F);else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity*y),P.castShadow){const W=P.shadow,X=n.get(P);X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,r.directionalShadow[_]=X,r.directionalShadowMap[_]=L,r.directionalShadowMatrix[_]=P.shadow.matrix,v++}r.directional[_]=G,_++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(N).multiplyScalar(F*y),G.distance=Q,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,r.spot[f]=G;const W=P.shadow;if(P.map&&(r.spotLightMap[E]=P.map,E++,W.updateMatrices(P),P.castShadow&&S++),r.spotLightMatrix[f]=W.matrix,P.castShadow){const X=n.get(P);X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,r.spotShadow[f]=X,r.spotShadowMap[f]=L,T++}f++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(N).multiplyScalar(F),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),r.rectArea[b]=G,b++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity*y),G.distance=P.distance,G.decay=P.decay,P.castShadow){const W=P.shadow,X=n.get(P);X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,X.shadowCameraNear=W.camera.near,X.shadowCameraFar=W.camera.far,r.pointShadow[m]=X,r.pointShadowMap[m]=L,r.pointShadowMatrix[m]=P.shadow.matrix,w++}r.point[m]=G,m++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(F*y),G.groundColor.copy(P.groundColor).multiplyScalar(F*y),r.hemi[M]=G,M++}}b>0&&(e.isWebGL2||i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=se.LTC_FLOAT_1,r.rectAreaLTC2=se.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=se.LTC_HALF_1,r.rectAreaLTC2=se.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=g;const x=r.hash;(x.directionalLength!==_||x.pointLength!==m||x.spotLength!==f||x.rectAreaLength!==b||x.hemiLength!==M||x.numDirectionalShadows!==v||x.numPointShadows!==w||x.numSpotShadows!==T||x.numSpotMaps!==E)&&(r.directional.length=_,r.spot.length=f,r.rectArea.length=b,r.point.length=m,r.hemi.length=M,r.directionalShadow.length=v,r.directionalShadowMap.length=v,r.pointShadow.length=w,r.pointShadowMap.length=w,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=v,r.pointShadowMatrix.length=w,r.spotLightMatrix.length=T+E-S,r.spotLightMap.length=E,r.numSpotLightShadowsWithMaps=S,x.directionalLength=_,x.pointLength=m,x.spotLength=f,x.rectAreaLength=b,x.hemiLength=M,x.numDirectionalShadows=v,x.numPointShadows=w,x.numSpotShadows=T,x.numSpotMaps=E,r.version=E1++)}function c(u,h){let d=0,p=0,g=0,_=0,m=0;const f=h.matrixWorldInverse;for(let b=0,M=u.length;b<M;b++){const v=u[b];if(v.isDirectionalLight){const w=r.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(v.isSpotLight){const w=r.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),g++}else if(v.isRectAreaLight){const w=r.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(f),a.identity(),o.copy(v.matrixWorld),o.premultiply(f),a.extractRotation(o),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const w=r.point[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(f),p++}else if(v.isHemisphereLight){const w=r.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(f),m++}}}return{setup:l,setupView:c,state:r}}function Tc(i,e){const t=new A1(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(h){n.push(h)}function a(h){r.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function C1(i,e){let t=new WeakMap;function n(s,o=0){const a=t.get(s);let l;return a===void 0?(l=new Tc(i,e),t.set(s,[l])):o>=a.length?(l=new Tc(i,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:n,dispose:r}}class P1 extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class L1 extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const R1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`;function I1(i,e,t){let n=new za;const r=new Ye,s=new Ye,o=new kt,a=new P1({depthPacking:Am}),l=new L1,c={},u=t.maxTextureSize,h={[gi]:tn,[tn]:gi,[Rn]:Rn},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:R1,fragmentShader:D1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Kt;g.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ue(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mf,this.render=function(v,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;const E=i.getRenderTarget(),S=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),x=i.state;x.setBlending(pi),x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);for(let O=0,I=v.length;O<I;O++){const P=v[O],N=P.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const F=N.getFrameExtents();if(r.multiply(F),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/F.x),r.x=s.x*F.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/F.y),r.y=s.y*F.y,N.mapSize.y=s.y)),N.map===null){const L=this.type!==Gr?{minFilter:Yt,magFilter:Yt}:{};N.map=new vi(r.x,r.y,L),N.map.texture.name=P.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const Q=N.getViewportCount();for(let L=0;L<Q;L++){const G=N.getViewport(L);o.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),x.viewport(o),N.updateMatrices(P,L),n=N.getFrustum(),M(w,T,N.camera,P,this.type)}N.isPointLightShadow!==!0&&this.type===Gr&&f(N,T),N.needsUpdate=!1}m.needsUpdate=!1,i.setRenderTarget(E,S,y)};function f(v,w){const T=e.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new vi(r.x,r.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(w,null,T,d,_,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value=v.mapSize,p.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(w,null,T,p,_,null)}function b(v,w,T,E){let S=null;const y=T.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(y!==void 0)S=y;else if(S=T.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const x=S.uuid,O=w.uuid;let I=c[x];I===void 0&&(I={},c[x]=I);let P=I[O];P===void 0&&(P=S.clone(),I[O]=P),S=P}if(S.visible=w.visible,S.wireframe=w.wireframe,E===Gr?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:h[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const x=i.properties.get(S);x.light=T}return S}function M(v,w,T,E,S){if(v.visible===!1)return;if(v.layers.test(w.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&S===Gr)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,v.matrixWorld);const O=e.update(v),I=v.material;if(Array.isArray(I)){const P=O.groups;for(let N=0,F=P.length;N<F;N++){const Q=P[N],L=I[Q.materialIndex];if(L&&L.visible){const G=b(v,L,E,S);i.renderBufferDirect(T,null,O,G,v,Q)}}}else if(I.visible){const P=b(v,I,E,S);i.renderBufferDirect(T,null,O,P,v,null)}}const x=v.children;for(let O=0,I=x.length;O<I;O++)M(x[O],w,T,E,S)}}function U1(i,e,t){const n=t.isWebGL2;function r(){let U=!1;const q=new kt;let $=null;const he=new kt(0,0,0,0);return{setMask:function(be){$!==be&&!U&&(i.colorMask(be,be,be,be),$=be)},setLocked:function(be){U=be},setClear:function(be,it,ft,Ft,oi){oi===!0&&(be*=Ft,it*=Ft,ft*=Ft),q.set(be,it,ft,Ft),he.equals(q)===!1&&(i.clearColor(be,it,ft,Ft),he.copy(q))},reset:function(){U=!1,$=null,he.set(-1,0,0,0)}}}function s(){let U=!1,q=null,$=null,he=null;return{setTest:function(be){be?z(2929):Ie(2929)},setMask:function(be){q!==be&&!U&&(i.depthMask(be),q=be)},setFunc:function(be){if($!==be){switch(be){case Kp:i.depthFunc(512);break;case Jp:i.depthFunc(519);break;case $p:i.depthFunc(513);break;case da:i.depthFunc(515);break;case em:i.depthFunc(514);break;case tm:i.depthFunc(518);break;case nm:i.depthFunc(516);break;case im:i.depthFunc(517);break;default:i.depthFunc(515)}$=be}},setLocked:function(be){U=be},setClear:function(be){he!==be&&(i.clearDepth(be),he=be)},reset:function(){U=!1,q=null,$=null,he=null}}}function o(){let U=!1,q=null,$=null,he=null,be=null,it=null,ft=null,Ft=null,oi=null;return{setTest:function(_t){U||(_t?z(2960):Ie(2960))},setMask:function(_t){q!==_t&&!U&&(i.stencilMask(_t),q=_t)},setFunc:function(_t,un,Tn){($!==_t||he!==un||be!==Tn)&&(i.stencilFunc(_t,un,Tn),$=_t,he=un,be=Tn)},setOp:function(_t,un,Tn){(it!==_t||ft!==un||Ft!==Tn)&&(i.stencilOp(_t,un,Tn),it=_t,ft=un,Ft=Tn)},setLocked:function(_t){U=_t},setClear:function(_t){oi!==_t&&(i.clearStencil(_t),oi=_t)},reset:function(){U=!1,q=null,$=null,he=null,be=null,it=null,ft=null,Ft=null,oi=null}}}const a=new r,l=new s,c=new o,u=new WeakMap,h=new WeakMap;let d={},p={},g=new WeakMap,_=[],m=null,f=!1,b=null,M=null,v=null,w=null,T=null,E=null,S=null,y=!1,x=null,O=null,I=null,P=null,N=null;const F=i.getParameter(35661);let Q=!1,L=0;const G=i.getParameter(7938);G.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(G)[1]),Q=L>=1):G.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Q=L>=2);let W=null,X={};const de=i.getParameter(3088),ne=i.getParameter(2978),V=new kt().fromArray(de),J=new kt().fromArray(ne);function ae(U,q,$){const he=new Uint8Array(4),be=i.createTexture();i.bindTexture(U,be),i.texParameteri(U,10241,9728),i.texParameteri(U,10240,9728);for(let it=0;it<$;it++)i.texImage2D(q+it,0,6408,1,1,0,6408,5121,he);return be}const fe={};fe[3553]=ae(3553,3553,1),fe[34067]=ae(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),z(2929),l.setFunc(da),zt(!1),Dt(hl),z(2884),Ve(pi);function z(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function Ie(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function Pe(U,q){return p[U]!==q?(i.bindFramebuffer(U,q),p[U]=q,n&&(U===36009&&(p[36160]=q),U===36160&&(p[36009]=q)),!0):!1}function oe(U,q){let $=_,he=!1;if(U)if($=g.get(q),$===void 0&&($=[],g.set(q,$)),U.isWebGLMultipleRenderTargets){const be=U.texture;if($.length!==be.length||$[0]!==36064){for(let it=0,ft=be.length;it<ft;it++)$[it]=36064+it;$.length=be.length,he=!0}}else $[0]!==36064&&($[0]=36064,he=!0);else $[0]!==1029&&($[0]=1029,he=!0);he&&(t.isWebGL2?i.drawBuffers($):e.get("WEBGL_draw_buffers").drawBuffersWEBGL($))}function Te(U){return m!==U?(i.useProgram(U),m=U,!0):!1}const Ze={[lr]:32774,[Bp]:32778,[Gp]:32779};if(n)Ze[gl]=32775,Ze[_l]=32776;else{const U=e.get("EXT_blend_minmax");U!==null&&(Ze[gl]=U.MIN_EXT,Ze[_l]=U.MAX_EXT)}const Me={[Vp]:0,[Hp]:1,[Wp]:768,[_f]:770,[Qp]:776,[Yp]:774,[Xp]:772,[jp]:769,[vf]:771,[Zp]:775,[qp]:773};function Ve(U,q,$,he,be,it,ft,Ft){if(U===pi){f===!0&&(Ie(3042),f=!1);return}if(f===!1&&(z(3042),f=!0),U!==Fp){if(U!==b||Ft!==y){if((M!==lr||T!==lr)&&(i.blendEquation(32774),M=lr,T=lr),Ft)switch(U){case dr:i.blendFuncSeparate(1,771,1,771);break;case dl:i.blendFunc(1,1);break;case pl:i.blendFuncSeparate(0,769,0,1);break;case ml:i.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case dr:i.blendFuncSeparate(770,771,1,771);break;case dl:i.blendFunc(770,1);break;case pl:i.blendFuncSeparate(0,769,0,1);break;case ml:i.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,w=null,E=null,S=null,b=U,y=Ft}return}be=be||q,it=it||$,ft=ft||he,(q!==M||be!==T)&&(i.blendEquationSeparate(Ze[q],Ze[be]),M=q,T=be),($!==v||he!==w||it!==E||ft!==S)&&(i.blendFuncSeparate(Me[$],Me[he],Me[it],Me[ft]),v=$,w=he,E=it,S=ft),b=U,y=!1}function Rt(U,q){U.side===Rn?Ie(2884):z(2884);let $=U.side===tn;q&&($=!$),zt($),U.blending===dr&&U.transparent===!1?Ve(pi):Ve(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);const he=U.stencilWrite;c.setTest(he),he&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Qe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?z(32926):Ie(32926)}function zt(U){x!==U&&(U?i.frontFace(2304):i.frontFace(2305),x=U)}function Dt(U){U!==zp?(z(2884),U!==O&&(U===hl?i.cullFace(1029):U===kp?i.cullFace(1028):i.cullFace(1032))):Ie(2884),O=U}function Ct(U){U!==I&&(Q&&i.lineWidth(U),I=U)}function Qe(U,q,$){U?(z(32823),(P!==q||N!==$)&&(i.polygonOffset(q,$),P=q,N=$)):Ie(32823)}function dt(U){U?z(3089):Ie(3089)}function Jt(U){U===void 0&&(U=33984+F-1),W!==U&&(i.activeTexture(U),W=U)}function R(U,q,$){$===void 0&&(W===null?$=33984+F-1:$=W);let he=X[$];he===void 0&&(he={type:void 0,texture:void 0},X[$]=he),(he.type!==U||he.texture!==q)&&(W!==$&&(i.activeTexture($),W=$),i.bindTexture(U,q||fe[U]),he.type=U,he.texture=q)}function A(){const U=X[W];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function H(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(U){V.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),V.copy(U))}function ve(U){J.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function Xe(U,q){let $=h.get(q);$===void 0&&($=new WeakMap,h.set(q,$));let he=$.get(U);he===void 0&&(he=i.getUniformBlockIndex(q,U.name),$.set(U,he))}function Je(U,q){const he=h.get(q).get(U);u.get(q)!==he&&(i.uniformBlockBinding(q,he,U.__bindingPointIndex),u.set(q,he))}function gt(){i.disable(3042),i.disable(2884),i.disable(2929),i.disable(32823),i.disable(3089),i.disable(2960),i.disable(32926),i.blendEquation(32774),i.blendFunc(1,0),i.blendFuncSeparate(1,0,1,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(513),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(519,0,4294967295),i.stencilOp(7680,7680,7680),i.clearStencil(0),i.cullFace(1029),i.frontFace(2305),i.polygonOffset(0,0),i.activeTexture(33984),i.bindFramebuffer(36160,null),n===!0&&(i.bindFramebuffer(36009,null),i.bindFramebuffer(36008,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},W=null,X={},p={},g=new WeakMap,_=[],m=null,f=!1,b=null,M=null,v=null,w=null,T=null,E=null,S=null,y=!1,x=null,O=null,I=null,P=null,N=null,V.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:z,disable:Ie,bindFramebuffer:Pe,drawBuffers:oe,useProgram:Te,setBlending:Ve,setMaterial:Rt,setFlipSided:zt,setCullFace:Dt,setLineWidth:Ct,setPolygonOffset:Qe,setScissorTest:dt,activeTexture:Jt,bindTexture:R,unbindTexture:A,compressedTexImage2D:H,compressedTexImage3D:te,texImage2D:ye,texImage3D:Ee,updateUBOMapping:Xe,uniformBlockBinding:Je,texStorage2D:Y,texStorage3D:_e,texSubImage2D:ie,texSubImage3D:ce,compressedTexSubImage2D:Ae,compressedTexSubImage3D:me,scissor:pe,viewport:ve,reset:gt}}function N1(i,e,t,n,r,s,o){const a=r.isWebGL2,l=r.maxTextures,c=r.maxCubemapSize,u=r.maxTextureSize,h=r.maxSamples,d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap;let _;const m=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(R,A){return f?new OffscreenCanvas(R,A):is("canvas")}function M(R,A,H,te){let ie=1;if((R.width>te||R.height>te)&&(ie=te/Math.max(R.width,R.height)),ie<1||A===!0)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap){const ce=A?Ef:Math.floor,Ae=ce(ie*R.width),me=ce(ie*R.height);_===void 0&&(_=b(Ae,me));const Y=H?b(Ae,me):_;return Y.width=Ae,Y.height=me,Y.getContext("2d").drawImage(R,0,0,Ae,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Ae+"x"+me+")."),Y}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function v(R){return ba(R.width)&&ba(R.height)}function w(R){return a?!1:R.wrapS!==Mn||R.wrapT!==Mn||R.minFilter!==Yt&&R.minFilter!==hn}function T(R,A){return R.generateMipmaps&&A&&R.minFilter!==Yt&&R.minFilter!==hn}function E(R){i.generateMipmap(R)}function S(R,A,H,te,ie=!1){if(a===!1)return A;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ce=A;return A===6403&&(H===5126&&(ce=33326),H===5131&&(ce=33325),H===5121&&(ce=33321)),A===33319&&(H===5126&&(ce=33328),H===5131&&(ce=33327),H===5121&&(ce=33323)),A===6408&&(H===5126&&(ce=34836),H===5131&&(ce=34842),H===5121&&(ce=te===nt&&ie===!1?35907:32856),H===32819&&(ce=32854),H===32820&&(ce=32855)),(ce===33325||ce===33326||ce===33327||ce===33328||ce===34842||ce===34836)&&e.get("EXT_color_buffer_float"),ce}function y(R,A,H){return T(R,H)===!0||R.isFramebufferTexture&&R.minFilter!==Yt&&R.minFilter!==hn?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function x(R){return R===Yt||R===vl||R===Eo?9728:9729}function O(R){const A=R.target;A.removeEventListener("dispose",O),P(A),A.isVideoTexture&&g.delete(A)}function I(R){const A=R.target;A.removeEventListener("dispose",I),F(A)}function P(R){const A=n.get(R);if(A.__webglInit===void 0)return;const H=R.source,te=m.get(H);if(te){const ie=te[A.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&N(R),Object.keys(te).length===0&&m.delete(H)}n.remove(R)}function N(R){const A=n.get(R);i.deleteTexture(A.__webglTexture);const H=R.source,te=m.get(H);delete te[A.__cacheKey],o.memory.textures--}function F(R){const A=R.texture,H=n.get(R),te=n.get(A);if(te.__webglTexture!==void 0&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++)i.deleteFramebuffer(H.__webglFramebuffer[ie]),H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer[ie]);else{if(i.deleteFramebuffer(H.__webglFramebuffer),H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&i.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let ie=0;ie<H.__webglColorRenderbuffer.length;ie++)H.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(H.__webglColorRenderbuffer[ie]);H.__webglDepthRenderbuffer&&i.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let ie=0,ce=A.length;ie<ce;ie++){const Ae=n.get(A[ie]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),o.memory.textures--),n.remove(A[ie])}n.remove(A),n.remove(R)}let Q=0;function L(){Q=0}function G(){const R=Q;return R>=l&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+l),Q+=1,R}function W(R){const A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.encoding),A.join()}function X(R,A){const H=n.get(R);if(R.isVideoTexture&&dt(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const te=R.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(H,R,A);return}}t.bindTexture(3553,H.__webglTexture,33984+A)}function de(R,A){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Ie(H,R,A);return}t.bindTexture(35866,H.__webglTexture,33984+A)}function ne(R,A){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Ie(H,R,A);return}t.bindTexture(32879,H.__webglTexture,33984+A)}function V(R,A){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Pe(H,R,A);return}t.bindTexture(34067,H.__webglTexture,33984+A)}const J={[ga]:10497,[Mn]:33071,[_a]:33648},ae={[Yt]:9728,[vl]:9984,[Eo]:9986,[hn]:9729,[um]:9985,[$r]:9987};function fe(R,A,H){if(H?(i.texParameteri(R,10242,J[A.wrapS]),i.texParameteri(R,10243,J[A.wrapT]),(R===32879||R===35866)&&i.texParameteri(R,32882,J[A.wrapR]),i.texParameteri(R,10240,ae[A.magFilter]),i.texParameteri(R,10241,ae[A.minFilter])):(i.texParameteri(R,10242,33071),i.texParameteri(R,10243,33071),(R===32879||R===35866)&&i.texParameteri(R,32882,33071),(A.wrapS!==Mn||A.wrapT!==Mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,10240,x(A.magFilter)),i.texParameteri(R,10241,x(A.minFilter)),A.minFilter!==Yt&&A.minFilter!==hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const te=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===Yt||A.minFilter!==Eo&&A.minFilter!==$r||A.type===Ni&&e.has("OES_texture_float_linear")===!1||a===!1&&A.type===es&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(i.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function z(R,A){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",O));const te=A.source;let ie=m.get(te);ie===void 0&&(ie={},m.set(te,ie));const ce=W(A);if(ce!==R.__cacheKey){ie[ce]===void 0&&(ie[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ie[ce].usedTimes++;const Ae=ie[R.__cacheKey];Ae!==void 0&&(ie[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&N(A)),R.__cacheKey=ce,R.__webglTexture=ie[ce].texture}return H}function Ie(R,A,H){let te=3553;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(te=35866),A.isData3DTexture&&(te=32879);const ie=z(R,A),ce=A.source;t.bindTexture(te,R.__webglTexture,33984+H);const Ae=n.get(ce);if(ce.version!==Ae.__version||ie===!0){t.activeTexture(33984+H),i.pixelStorei(37440,A.flipY),i.pixelStorei(37441,A.premultiplyAlpha),i.pixelStorei(3317,A.unpackAlignment),i.pixelStorei(37443,0);const me=w(A)&&v(A.image)===!1;let Y=M(A.image,me,!1,u);Y=Jt(A,Y);const _e=v(Y)||a,ye=s.convert(A.format,A.encoding);let Ee=s.convert(A.type),pe=S(A.internalFormat,ye,Ee,A.encoding,A.isVideoTexture);fe(te,A,_e);let ve;const Xe=A.mipmaps,Je=a&&A.isVideoTexture!==!0,gt=Ae.__version===void 0||ie===!0,U=y(A,Y,_e);if(A.isDepthTexture)pe=6402,a?A.type===Ni?pe=36012:A.type===Ui?pe=33190:A.type===pr?pe=35056:pe=33189:A.type===Ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===zi&&pe===6402&&A.type!==yf&&A.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Ui,Ee=s.convert(A.type)),A.format===Mr&&pe===6402&&(pe=34041,A.type!==pr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=pr,Ee=s.convert(A.type))),gt&&(Je?t.texStorage2D(3553,1,pe,Y.width,Y.height):t.texImage2D(3553,0,pe,Y.width,Y.height,0,ye,Ee,null));else if(A.isDataTexture)if(Xe.length>0&&_e){Je&&gt&&t.texStorage2D(3553,U,pe,Xe[0].width,Xe[0].height);for(let q=0,$=Xe.length;q<$;q++)ve=Xe[q],Je?t.texSubImage2D(3553,q,0,0,ve.width,ve.height,ye,Ee,ve.data):t.texImage2D(3553,q,pe,ve.width,ve.height,0,ye,Ee,ve.data);A.generateMipmaps=!1}else Je?(gt&&t.texStorage2D(3553,U,pe,Y.width,Y.height),t.texSubImage2D(3553,0,0,0,Y.width,Y.height,ye,Ee,Y.data)):t.texImage2D(3553,0,pe,Y.width,Y.height,0,ye,Ee,Y.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Je&&gt&&t.texStorage3D(35866,U,pe,Xe[0].width,Xe[0].height,Y.depth);for(let q=0,$=Xe.length;q<$;q++)ve=Xe[q],A.format!==yn?ye!==null?Je?t.compressedTexSubImage3D(35866,q,0,0,0,ve.width,ve.height,Y.depth,ye,ve.data,0,0):t.compressedTexImage3D(35866,q,pe,ve.width,ve.height,Y.depth,0,ve.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?t.texSubImage3D(35866,q,0,0,0,ve.width,ve.height,Y.depth,ye,Ee,ve.data):t.texImage3D(35866,q,pe,ve.width,ve.height,Y.depth,0,ye,Ee,ve.data)}else{Je&&gt&&t.texStorage2D(3553,U,pe,Xe[0].width,Xe[0].height);for(let q=0,$=Xe.length;q<$;q++)ve=Xe[q],A.format!==yn?ye!==null?Je?t.compressedTexSubImage2D(3553,q,0,0,ve.width,ve.height,ye,ve.data):t.compressedTexImage2D(3553,q,pe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?t.texSubImage2D(3553,q,0,0,ve.width,ve.height,ye,Ee,ve.data):t.texImage2D(3553,q,pe,ve.width,ve.height,0,ye,Ee,ve.data)}else if(A.isDataArrayTexture)Je?(gt&&t.texStorage3D(35866,U,pe,Y.width,Y.height,Y.depth),t.texSubImage3D(35866,0,0,0,0,Y.width,Y.height,Y.depth,ye,Ee,Y.data)):t.texImage3D(35866,0,pe,Y.width,Y.height,Y.depth,0,ye,Ee,Y.data);else if(A.isData3DTexture)Je?(gt&&t.texStorage3D(32879,U,pe,Y.width,Y.height,Y.depth),t.texSubImage3D(32879,0,0,0,0,Y.width,Y.height,Y.depth,ye,Ee,Y.data)):t.texImage3D(32879,0,pe,Y.width,Y.height,Y.depth,0,ye,Ee,Y.data);else if(A.isFramebufferTexture){if(gt)if(Je)t.texStorage2D(3553,U,pe,Y.width,Y.height);else{let q=Y.width,$=Y.height;for(let he=0;he<U;he++)t.texImage2D(3553,he,pe,q,$,0,ye,Ee,null),q>>=1,$>>=1}}else if(Xe.length>0&&_e){Je&&gt&&t.texStorage2D(3553,U,pe,Xe[0].width,Xe[0].height);for(let q=0,$=Xe.length;q<$;q++)ve=Xe[q],Je?t.texSubImage2D(3553,q,0,0,ye,Ee,ve):t.texImage2D(3553,q,pe,ye,Ee,ve);A.generateMipmaps=!1}else Je?(gt&&t.texStorage2D(3553,U,pe,Y.width,Y.height),t.texSubImage2D(3553,0,0,0,ye,Ee,Y)):t.texImage2D(3553,0,pe,ye,Ee,Y);T(A,_e)&&E(te),Ae.__version=ce.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Pe(R,A,H){if(A.image.length!==6)return;const te=z(R,A),ie=A.source;t.bindTexture(34067,R.__webglTexture,33984+H);const ce=n.get(ie);if(ie.version!==ce.__version||te===!0){t.activeTexture(33984+H),i.pixelStorei(37440,A.flipY),i.pixelStorei(37441,A.premultiplyAlpha),i.pixelStorei(3317,A.unpackAlignment),i.pixelStorei(37443,0);const Ae=A.isCompressedTexture||A.image[0].isCompressedTexture,me=A.image[0]&&A.image[0].isDataTexture,Y=[];for(let q=0;q<6;q++)!Ae&&!me?Y[q]=M(A.image[q],!1,!0,c):Y[q]=me?A.image[q].image:A.image[q],Y[q]=Jt(A,Y[q]);const _e=Y[0],ye=v(_e)||a,Ee=s.convert(A.format,A.encoding),pe=s.convert(A.type),ve=S(A.internalFormat,Ee,pe,A.encoding),Xe=a&&A.isVideoTexture!==!0,Je=ce.__version===void 0||te===!0;let gt=y(A,_e,ye);fe(34067,A,ye);let U;if(Ae){Xe&&Je&&t.texStorage2D(34067,gt,ve,_e.width,_e.height);for(let q=0;q<6;q++){U=Y[q].mipmaps;for(let $=0;$<U.length;$++){const he=U[$];A.format!==yn?Ee!==null?Xe?t.compressedTexSubImage2D(34069+q,$,0,0,he.width,he.height,Ee,he.data):t.compressedTexImage2D(34069+q,$,ve,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?t.texSubImage2D(34069+q,$,0,0,he.width,he.height,Ee,pe,he.data):t.texImage2D(34069+q,$,ve,he.width,he.height,0,Ee,pe,he.data)}}}else{U=A.mipmaps,Xe&&Je&&(U.length>0&&gt++,t.texStorage2D(34067,gt,ve,Y[0].width,Y[0].height));for(let q=0;q<6;q++)if(me){Xe?t.texSubImage2D(34069+q,0,0,0,Y[q].width,Y[q].height,Ee,pe,Y[q].data):t.texImage2D(34069+q,0,ve,Y[q].width,Y[q].height,0,Ee,pe,Y[q].data);for(let $=0;$<U.length;$++){const be=U[$].image[q].image;Xe?t.texSubImage2D(34069+q,$+1,0,0,be.width,be.height,Ee,pe,be.data):t.texImage2D(34069+q,$+1,ve,be.width,be.height,0,Ee,pe,be.data)}}else{Xe?t.texSubImage2D(34069+q,0,0,0,Ee,pe,Y[q]):t.texImage2D(34069+q,0,ve,Ee,pe,Y[q]);for(let $=0;$<U.length;$++){const he=U[$];Xe?t.texSubImage2D(34069+q,$+1,0,0,Ee,pe,he.image[q]):t.texImage2D(34069+q,$+1,ve,Ee,pe,he.image[q])}}}T(A,ye)&&E(34067),ce.__version=ie.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function oe(R,A,H,te,ie){const ce=s.convert(H.format,H.encoding),Ae=s.convert(H.type),me=S(H.internalFormat,ce,Ae,H.encoding);n.get(A).__hasExternalTextures||(ie===32879||ie===35866?t.texImage3D(ie,0,me,A.width,A.height,A.depth,0,ce,Ae,null):t.texImage2D(ie,0,me,A.width,A.height,0,ce,Ae,null)),t.bindFramebuffer(36160,R),Qe(A)?d.framebufferTexture2DMultisampleEXT(36160,te,ie,n.get(H).__webglTexture,0,Ct(A)):(ie===3553||ie>=34069&&ie<=34074)&&i.framebufferTexture2D(36160,te,ie,n.get(H).__webglTexture,0),t.bindFramebuffer(36160,null)}function Te(R,A,H){if(i.bindRenderbuffer(36161,R),A.depthBuffer&&!A.stencilBuffer){let te=33189;if(H||Qe(A)){const ie=A.depthTexture;ie&&ie.isDepthTexture&&(ie.type===Ni?te=36012:ie.type===Ui&&(te=33190));const ce=Ct(A);Qe(A)?d.renderbufferStorageMultisampleEXT(36161,ce,te,A.width,A.height):i.renderbufferStorageMultisample(36161,ce,te,A.width,A.height)}else i.renderbufferStorage(36161,te,A.width,A.height);i.framebufferRenderbuffer(36160,36096,36161,R)}else if(A.depthBuffer&&A.stencilBuffer){const te=Ct(A);H&&Qe(A)===!1?i.renderbufferStorageMultisample(36161,te,35056,A.width,A.height):Qe(A)?d.renderbufferStorageMultisampleEXT(36161,te,35056,A.width,A.height):i.renderbufferStorage(36161,34041,A.width,A.height),i.framebufferRenderbuffer(36160,33306,36161,R)}else{const te=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ie=0;ie<te.length;ie++){const ce=te[ie],Ae=s.convert(ce.format,ce.encoding),me=s.convert(ce.type),Y=S(ce.internalFormat,Ae,me,ce.encoding),_e=Ct(A);H&&Qe(A)===!1?i.renderbufferStorageMultisample(36161,_e,Y,A.width,A.height):Qe(A)?d.renderbufferStorageMultisampleEXT(36161,_e,Y,A.width,A.height):i.renderbufferStorage(36161,Y,A.width,A.height)}}i.bindRenderbuffer(36161,null)}function Ze(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),X(A.depthTexture,0);const te=n.get(A.depthTexture).__webglTexture,ie=Ct(A);if(A.depthTexture.format===zi)Qe(A)?d.framebufferTexture2DMultisampleEXT(36160,36096,3553,te,0,ie):i.framebufferTexture2D(36160,36096,3553,te,0);else if(A.depthTexture.format===Mr)Qe(A)?d.framebufferTexture2DMultisampleEXT(36160,33306,3553,te,0,ie):i.framebufferTexture2D(36160,33306,3553,te,0);else throw new Error("Unknown depthTexture format")}function Me(R){const A=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ze(A.__webglFramebuffer,R)}else if(H){A.__webglDepthbuffer=[];for(let te=0;te<6;te++)t.bindFramebuffer(36160,A.__webglFramebuffer[te]),A.__webglDepthbuffer[te]=i.createRenderbuffer(),Te(A.__webglDepthbuffer[te],R,!1)}else t.bindFramebuffer(36160,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),Te(A.__webglDepthbuffer,R,!1);t.bindFramebuffer(36160,null)}function Ve(R,A,H){const te=n.get(R);A!==void 0&&oe(te.__webglFramebuffer,R,R.texture,36064,3553),H!==void 0&&Me(R)}function Rt(R){const A=R.texture,H=n.get(R),te=n.get(A);R.addEventListener("dispose",I),R.isWebGLMultipleRenderTargets!==!0&&(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=A.version,o.memory.textures++);const ie=R.isWebGLCubeRenderTarget===!0,ce=R.isWebGLMultipleRenderTargets===!0,Ae=v(R)||a;if(ie){H.__webglFramebuffer=[];for(let me=0;me<6;me++)H.__webglFramebuffer[me]=i.createFramebuffer()}else{if(H.__webglFramebuffer=i.createFramebuffer(),ce)if(r.drawBuffers){const me=R.texture;for(let Y=0,_e=me.length;Y<_e;Y++){const ye=n.get(me[Y]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&Qe(R)===!1){const me=ce?A:[A];H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,H.__webglMultisampledFramebuffer);for(let Y=0;Y<me.length;Y++){const _e=me[Y];H.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(36161,H.__webglColorRenderbuffer[Y]);const ye=s.convert(_e.format,_e.encoding),Ee=s.convert(_e.type),pe=S(_e.internalFormat,ye,Ee,_e.encoding,R.isXRRenderTarget===!0),ve=Ct(R);i.renderbufferStorageMultisample(36161,ve,pe,R.width,R.height),i.framebufferRenderbuffer(36160,36064+Y,36161,H.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(36161,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(36160,null)}}if(ie){t.bindTexture(34067,te.__webglTexture),fe(34067,A,Ae);for(let me=0;me<6;me++)oe(H.__webglFramebuffer[me],R,A,36064,34069+me);T(A,Ae)&&E(34067),t.unbindTexture()}else if(ce){const me=R.texture;for(let Y=0,_e=me.length;Y<_e;Y++){const ye=me[Y],Ee=n.get(ye);t.bindTexture(3553,Ee.__webglTexture),fe(3553,ye,Ae),oe(H.__webglFramebuffer,R,ye,36064+Y,3553),T(ye,Ae)&&E(3553)}t.unbindTexture()}else{let me=3553;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?me=R.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(me,te.__webglTexture),fe(me,A,Ae),oe(H.__webglFramebuffer,R,A,36064,me),T(A,Ae)&&E(me),t.unbindTexture()}R.depthBuffer&&Me(R)}function zt(R){const A=v(R)||a,H=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let te=0,ie=H.length;te<ie;te++){const ce=H[te];if(T(ce,A)){const Ae=R.isWebGLCubeRenderTarget?34067:3553,me=n.get(ce).__webglTexture;t.bindTexture(Ae,me),E(Ae),t.unbindTexture()}}}function Dt(R){if(a&&R.samples>0&&Qe(R)===!1){const A=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],H=R.width,te=R.height;let ie=16384;const ce=[],Ae=R.stencilBuffer?33306:36096,me=n.get(R),Y=R.isWebGLMultipleRenderTargets===!0;if(Y)for(let _e=0;_e<A.length;_e++)t.bindFramebuffer(36160,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(36160,36064+_e,36161,null),t.bindFramebuffer(36160,me.__webglFramebuffer),i.framebufferTexture2D(36009,36064+_e,3553,null,0);t.bindFramebuffer(36008,me.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,me.__webglFramebuffer);for(let _e=0;_e<A.length;_e++){ce.push(36064+_e),R.depthBuffer&&ce.push(Ae);const ye=me.__ignoreDepthValues!==void 0?me.__ignoreDepthValues:!1;if(ye===!1&&(R.depthBuffer&&(ie|=256),R.stencilBuffer&&(ie|=1024)),Y&&i.framebufferRenderbuffer(36008,36064,36161,me.__webglColorRenderbuffer[_e]),ye===!0&&(i.invalidateFramebuffer(36008,[Ae]),i.invalidateFramebuffer(36009,[Ae])),Y){const Ee=n.get(A[_e]).__webglTexture;i.framebufferTexture2D(36009,36064,3553,Ee,0)}i.blitFramebuffer(0,0,H,te,0,0,H,te,ie,9728),p&&i.invalidateFramebuffer(36008,ce)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),Y)for(let _e=0;_e<A.length;_e++){t.bindFramebuffer(36160,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(36160,36064+_e,36161,me.__webglColorRenderbuffer[_e]);const ye=n.get(A[_e]).__webglTexture;t.bindFramebuffer(36160,me.__webglFramebuffer),i.framebufferTexture2D(36009,36064+_e,3553,ye,0)}t.bindFramebuffer(36009,me.__webglMultisampledFramebuffer)}}function Ct(R){return Math.min(h,R.samples)}function Qe(R){const A=n.get(R);return a&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function dt(R){const A=o.render.frame;g.get(R)!==A&&(g.set(R,A),R.update())}function Jt(R,A){const H=R.encoding,te=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===va||H!==_i&&(H===nt?a===!1?e.has("EXT_sRGB")===!0&&te===yn?(R.format=va,R.minFilter=hn,R.generateMipmaps=!1):A=Af.sRGBToLinear(A):(te!==yn||ie!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",H)),A}this.allocateTextureUnit=G,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=de,this.setTexture3D=ne,this.setTextureCube=V,this.rebindTextures=Ve,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Qe}function O1(i,e,t){const n=t.isWebGL2;function r(s,o=null){let a;if(s===ki)return 5121;if(s===pm)return 32819;if(s===mm)return 32820;if(s===fm)return 5120;if(s===hm)return 5122;if(s===yf)return 5123;if(s===dm)return 5124;if(s===Ui)return 5125;if(s===Ni)return 5126;if(s===es)return n?5131:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===gm)return 6406;if(s===yn)return 6408;if(s===_m)return 6409;if(s===vm)return 6410;if(s===zi)return 6402;if(s===Mr)return 34041;if(s===va)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===bm)return 6403;if(s===xm)return 36244;if(s===Mm)return 33319;if(s===ym)return 33320;if(s===Sm)return 36249;if(s===To||s===Ao||s===Co||s===Po)if(o===nt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===To)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Co)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===To)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ao)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Co)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Po)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===bl||s===xl||s===Ml||s===yl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===bl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===xl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Ml)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===yl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===wm)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Sl||s===wl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Sl)return o===nt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===wl)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===El||s===Tl||s===Al||s===Cl||s===Pl||s===Ll||s===Rl||s===Dl||s===Il||s===Ul||s===Nl||s===Ol||s===zl||s===kl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===El)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Tl)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Al)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Cl)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Pl)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ll)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Rl)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Dl)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Il)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ul)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Nl)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ol)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===zl)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===kl)return o===nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Lo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Lo)return o===nt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(s===Em||s===Fl||s===Bl||s===Gl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Lo)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Fl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Bl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Gl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===pr?n?34042:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}class z1 extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Is extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k1={type:"move"};class Jo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Is;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class F1 extends nn{constructor(e,t,n,r,s,o,a,l,c,u){if(u=u!==void 0?u:zi,u!==zi&&u!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===zi&&(n=Ui),n===void 0&&u===Mr&&(n=pr),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Yt,this.minFilter=l!==void 0?l:Yt,this.flipY=!1,this.generateMipmaps=!1}}class B1 extends Pr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const _=t.getContextAttributes();let m=null,f=null;const b=[],M=[],v=new Set,w=new Map,T=new ln;T.layers.enable(1),T.viewport=new kt;const E=new ln;E.layers.enable(2),E.viewport=new kt;const S=[T,E],y=new z1;y.layers.enable(1),y.layers.enable(2);let x=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let J=b[V];return J===void 0&&(J=new Jo,b[V]=J),J.getTargetRaySpace()},this.getControllerGrip=function(V){let J=b[V];return J===void 0&&(J=new Jo,b[V]=J),J.getGripSpace()},this.getHand=function(V){let J=b[V];return J===void 0&&(J=new Jo,b[V]=J),J.getHandSpace()};function I(V){const J=M.indexOf(V.inputSource);if(J===-1)return;const ae=b[J];ae!==void 0&&ae.dispatchEvent({type:V.type,data:V.inputSource})}function P(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",N);for(let V=0;V<b.length;V++){const J=M[V];J!==null&&(M[V]=null,b[V].disconnect(J))}x=null,O=null,e.setRenderTarget(m),p=null,d=null,h=null,r=null,f=null,ne.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",P),r.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await t.makeXRCompatible(),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const J={antialias:r.renderState.layers===void 0?_.antialias:!0,alpha:_.alpha,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:p}),f=new vi(p.framebufferWidth,p.framebufferHeight,{format:yn,type:ki,encoding:e.outputEncoding,stencilBuffer:_.stencil})}else{let J=null,ae=null,fe=null;_.depth&&(fe=_.stencil?35056:33190,J=_.stencil?Mr:zi,ae=_.stencil?pr:Ui);const z={colorFormat:32856,depthFormat:fe,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(z),r.updateRenderState({layers:[d]}),f=new vi(d.textureWidth,d.textureHeight,{format:yn,type:ki,depthTexture:new F1(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,encoding:e.outputEncoding,samples:_.antialias?4:0});const Ie=e.properties.get(f);Ie.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function N(V){for(let J=0;J<V.removed.length;J++){const ae=V.removed[J],fe=M.indexOf(ae);fe>=0&&(M[fe]=null,b[fe].disconnect(ae))}for(let J=0;J<V.added.length;J++){const ae=V.added[J];let fe=M.indexOf(ae);if(fe===-1){for(let Ie=0;Ie<b.length;Ie++)if(Ie>=M.length){M.push(ae),fe=Ie;break}else if(M[Ie]===null){M[Ie]=ae,fe=Ie;break}if(fe===-1)break}const z=b[fe];z&&z.connect(ae)}}const F=new D,Q=new D;function L(V,J,ae){F.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(ae.matrixWorld);const fe=F.distanceTo(Q),z=J.projectionMatrix.elements,Ie=ae.projectionMatrix.elements,Pe=z[14]/(z[10]-1),oe=z[14]/(z[10]+1),Te=(z[9]+1)/z[5],Ze=(z[9]-1)/z[5],Me=(z[8]-1)/z[0],Ve=(Ie[8]+1)/Ie[0],Rt=Pe*Me,zt=Pe*Ve,Dt=fe/(-Me+Ve),Ct=Dt*-Me;J.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ct),V.translateZ(Dt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();const Qe=Pe+Dt,dt=oe+Dt,Jt=Rt-Ct,R=zt+(fe-Ct),A=Te*oe/dt*Qe,H=Ze*oe/dt*Qe;V.projectionMatrix.makePerspective(Jt,R,A,H,Qe,dt),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function G(V,J){J===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(J.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;y.near=E.near=T.near=V.near,y.far=E.far=T.far=V.far,(x!==y.near||O!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),x=y.near,O=y.far);const J=V.parent,ae=y.cameras;G(y,J);for(let fe=0;fe<ae.length;fe++)G(ae[fe],J);ae.length===2?L(y,T,E):y.projectionMatrix.copy(T.projectionMatrix),W(V,y,J)};function W(V,J,ae){ae===null?V.matrix.copy(J.matrixWorld):(V.matrix.copy(ae.matrixWorld),V.matrix.invert(),V.matrix.multiply(J.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0);const fe=V.children;for(let z=0,Ie=fe.length;z<Ie;z++)fe[z].updateMatrixWorld(!0);V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ns*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.getPlanes=function(){return v};let X=null;function de(V,J){if(u=J.getViewerPose(c||o),g=J,u!==null){const ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(f,p.framebuffer),e.setRenderTarget(f));let fe=!1;ae.length!==y.cameras.length&&(y.cameras.length=0,fe=!0);for(let z=0;z<ae.length;z++){const Ie=ae[z];let Pe=null;if(p!==null)Pe=p.getViewport(Ie);else{const Te=h.getViewSubImage(d,Ie);Pe=Te.viewport,z===0&&(e.setRenderTargetTextures(f,Te.colorTexture,d.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(f))}let oe=S[z];oe===void 0&&(oe=new ln,oe.layers.enable(z),oe.viewport=new kt,S[z]=oe),oe.matrix.fromArray(Ie.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ie.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),z===0&&(y.matrix.copy(oe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),fe===!0&&y.cameras.push(oe)}}for(let ae=0;ae<b.length;ae++){const fe=M[ae],z=b[ae];fe!==null&&z!==void 0&&z.update(fe,J,c||o)}if(X&&X(V,J),J.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:J.detectedPlanes});let ae=null;for(const fe of v)J.detectedPlanes.has(fe)||(ae===null&&(ae=[]),ae.push(fe));if(ae!==null)for(const fe of ae)v.delete(fe),w.delete(fe),n.dispatchEvent({type:"planeremoved",data:fe});for(const fe of J.detectedPlanes)if(!v.has(fe))v.add(fe),w.set(fe,J.lastChangedTime),n.dispatchEvent({type:"planeadded",data:fe});else{const z=w.get(fe);fe.lastChangedTime>z&&(w.set(fe,fe.lastChangedTime),n.dispatchEvent({type:"planechanged",data:fe}))}}g=null}const ne=new zf;ne.setAnimationLoop(de),this.setAnimationLoop=function(V){X=V},this.dispose=function(){}}}function G1(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,If(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,b,M,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,b,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===tn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===tn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=e.get(f).envMap;if(b&&(m.envMap.value=b,m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;const M=i.useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*M,t(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),e.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function V1(i,e,t,n){let r={},s={},o=[];const a=t.isWebGL2?i.getParameter(35375):0;function l(b,M){const v=M.program;n.uniformBlockBinding(b,v)}function c(b,M){let v=r[b.id];v===void 0&&(g(b),v=u(b),r[b.id]=v,b.addEventListener("dispose",m));const w=M.program;n.updateUBOMapping(b,w);const T=e.render.frame;s[b.id]!==T&&(d(b),s[b.id]=T)}function u(b){const M=h();b.__bindingPointIndex=M;const v=i.createBuffer(),w=b.__size,T=b.usage;return i.bindBuffer(35345,v),i.bufferData(35345,w,T),i.bindBuffer(35345,null),i.bindBufferBase(35345,M,v),v}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const M=r[b.id],v=b.uniforms,w=b.__cache;i.bindBuffer(35345,M);for(let T=0,E=v.length;T<E;T++){const S=v[T];if(p(S,T,w)===!0){const y=S.__offset,x=Array.isArray(S.value)?S.value:[S.value];let O=0;for(let I=0;I<x.length;I++){const P=x[I],N=_(P);typeof P=="number"?(S.__data[0]=P,i.bufferSubData(35345,y+O,S.__data)):P.isMatrix3?(S.__data[0]=P.elements[0],S.__data[1]=P.elements[1],S.__data[2]=P.elements[2],S.__data[3]=P.elements[0],S.__data[4]=P.elements[3],S.__data[5]=P.elements[4],S.__data[6]=P.elements[5],S.__data[7]=P.elements[0],S.__data[8]=P.elements[6],S.__data[9]=P.elements[7],S.__data[10]=P.elements[8],S.__data[11]=P.elements[0]):(P.toArray(S.__data,O),O+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(35345,y,S.__data)}}i.bindBuffer(35345,null)}function p(b,M,v){const w=b.value;if(v[M]===void 0){if(typeof w=="number")v[M]=w;else{const T=Array.isArray(w)?w:[w],E=[];for(let S=0;S<T.length;S++)E.push(T[S].clone());v[M]=E}return!0}else if(typeof w=="number"){if(v[M]!==w)return v[M]=w,!0}else{const T=Array.isArray(v[M])?v[M]:[v[M]],E=Array.isArray(w)?w:[w];for(let S=0;S<T.length;S++){const y=T[S];if(y.equals(E[S])===!1)return y.copy(E[S]),!0}}return!1}function g(b){const M=b.uniforms;let v=0;const w=16;let T=0;for(let E=0,S=M.length;E<S;E++){const y=M[E],x={boundary:0,storage:0},O=Array.isArray(y.value)?y.value:[y.value];for(let I=0,P=O.length;I<P;I++){const N=O[I],F=_(N);x.boundary+=F.boundary,x.storage+=F.storage}if(y.__data=new Float32Array(x.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=v,E>0){T=v%w;const I=w-T;T!==0&&I-x.boundary<0&&(v+=w-T,y.__offset=v)}v+=x.storage}return T=v%w,T>0&&(v+=w-T),b.__size=v,b.__cache={},this}function _(b){const M={boundary:0,storage:0};return typeof b=="number"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){const M=b.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(const b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}function H1(){const i=is("canvas");return i.style.display="block",i}class Hf{constructor(e={}){const{canvas:t=H1(),context:n=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let p=null,g=null;const _=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=_i,this.useLegacyLights=!0,this.toneMapping=Un,this.toneMappingExposure=1;const f=this;let b=!1,M=0,v=0,w=null,T=-1,E=null;const S=new kt,y=new kt;let x=null,O=t.width,I=t.height,P=1,N=null,F=null;const Q=new kt(0,0,O,I),L=new kt(0,0,O,I);let G=!1;const W=new za;let X=!1,de=!1,ne=null;const V=new mt,J=new D,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function fe(){return w===null?P:1}let z=n;function Ie(C,B){for(let j=0;j<C.length;j++){const k=C[j],Z=t.getContext(k,B);if(Z!==null)return Z}return null}try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ia}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Je,!1),z===null){const B=["webgl2","webgl","experimental-webgl"];if(f.isWebGL1Renderer===!0&&B.shift(),z=Ie(B,C),z===null)throw Ie(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Pe,oe,Te,Ze,Me,Ve,Rt,zt,Dt,Ct,Qe,dt,Jt,R,A,H,te,ie,ce,Ae,me,Y,_e,ye;function Ee(){Pe=new ev(z),oe=new Y_(z,Pe,e),Pe.init(oe),Y=new O1(z,Pe,oe),Te=new U1(z,Pe,oe),Ze=new iv,Me=new x1,Ve=new N1(z,Pe,Te,Me,oe,Y,Ze),Rt=new Q_(f),zt=new $_(f),Dt=new m0(z,oe),_e=new X_(z,Pe,Dt,oe),Ct=new tv(z,Dt,Ze,_e),Qe=new av(z,Ct,Dt,Ze),ce=new ov(z,oe,Ve),H=new Z_(Me),dt=new b1(f,Rt,zt,Pe,oe,_e,H),Jt=new G1(f,Me),R=new y1,A=new C1(Pe,oe),ie=new j_(f,Rt,zt,Te,Qe,d,l),te=new I1(f,Qe,oe),ye=new V1(z,Ze,oe,Te),Ae=new q_(z,Pe,Ze,oe),me=new nv(z,Pe,Ze,oe),Ze.programs=dt.programs,f.capabilities=oe,f.extensions=Pe,f.properties=Me,f.renderLists=R,f.shadowMap=te,f.state=Te,f.info=Ze}Ee();const pe=new B1(f,z);this.xr=pe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const C=Pe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Pe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(C){C!==void 0&&(P=C,this.setSize(O,I,!1))},this.getSize=function(C){return C.set(O,I)},this.setSize=function(C,B,j=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,I=B,t.width=Math.floor(C*P),t.height=Math.floor(B*P),j===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(O*P,I*P).floor()},this.setDrawingBufferSize=function(C,B,j){O=C,I=B,P=j,t.width=Math.floor(C*j),t.height=Math.floor(B*j),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(S)},this.getViewport=function(C){return C.copy(Q)},this.setViewport=function(C,B,j,k){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,B,j,k),Te.viewport(S.copy(Q).multiplyScalar(P).floor())},this.getScissor=function(C){return C.copy(L)},this.setScissor=function(C,B,j,k){C.isVector4?L.set(C.x,C.y,C.z,C.w):L.set(C,B,j,k),Te.scissor(y.copy(L).multiplyScalar(P).floor())},this.getScissorTest=function(){return G},this.setScissorTest=function(C){Te.setScissorTest(G=C)},this.setOpaqueSort=function(C){N=C},this.setTransparentSort=function(C){F=C},this.getClearColor=function(C){return C.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(C=!0,B=!0,j=!0){let k=0;C&&(k|=16384),B&&(k|=256),j&&(k|=1024),z.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),R.dispose(),A.dispose(),Me.dispose(),Rt.dispose(),zt.dispose(),Qe.dispose(),_e.dispose(),ye.dispose(),dt.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",be),pe.removeEventListener("sessionend",it),ne&&(ne.dispose(),ne=null),ft.stop()};function ve(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Xe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const C=Ze.autoReset,B=te.enabled,j=te.autoUpdate,k=te.needsUpdate,Z=te.type;Ee(),Ze.autoReset=C,te.enabled=B,te.autoUpdate=j,te.needsUpdate=k,te.type=Z}function Je(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function gt(C){const B=C.target;B.removeEventListener("dispose",gt),U(B)}function U(C){q(C),Me.remove(C)}function q(C){const B=Me.get(C).programs;B!==void 0&&(B.forEach(function(j){dt.releaseProgram(j)}),C.isShaderMaterial&&dt.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,j,k,Z,Se){B===null&&(B=ae);const Ce=Z.isMesh&&Z.matrixWorld.determinant()<0,Le=ah(C,B,j,k,Z);Te.setMaterial(k,Ce);let ze=j.index,Be=1;k.wireframe===!0&&(ze=Ct.getWireframeAttribute(j),Be=2);const Ge=j.drawRange,He=j.attributes.position;let $e=Ge.start*Be,Wt=(Ge.start+Ge.count)*Be;Se!==null&&($e=Math.max($e,Se.start*Be),Wt=Math.min(Wt,(Se.start+Se.count)*Be)),ze!==null?($e=Math.max($e,0),Wt=Math.min(Wt,ze.count)):He!=null&&($e=Math.max($e,0),Wt=Math.min(Wt,He.count));const mn=Wt-$e;if(mn<0||mn===1/0)return;_e.setup(Z,k,Le,j,ze);let yi,Mt=Ae;if(ze!==null&&(yi=Dt.get(ze),Mt=me,Mt.setIndex(yi)),Z.isMesh)k.wireframe===!0?(Te.setLineWidth(k.wireframeLinewidth*fe()),Mt.setMode(1)):Mt.setMode(4);else if(Z.isLine){let qe=k.linewidth;qe===void 0&&(qe=1),Te.setLineWidth(qe*fe()),Z.isLineSegments?Mt.setMode(1):Z.isLineLoop?Mt.setMode(2):Mt.setMode(3)}else Z.isPoints?Mt.setMode(0):Z.isSprite&&Mt.setMode(4);if(Z.isInstancedMesh)Mt.renderInstances($e,mn,Z.count);else if(j.isInstancedBufferGeometry){const qe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,lo=Math.min(j.instanceCount,qe);Mt.renderInstances($e,mn,lo)}else Mt.render($e,mn)},this.compile=function(C,B){function j(k,Z,Se){k.transparent===!0&&k.side===Rn&&k.forceSinglePass===!1?(k.side=tn,k.needsUpdate=!0,as(k,Z,Se),k.side=gi,k.needsUpdate=!0,as(k,Z,Se),k.side=Rn):as(k,Z,Se)}g=A.get(C),g.init(),m.push(g),C.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),g.setupLights(f.useLegacyLights),C.traverse(function(k){const Z=k.material;if(Z)if(Array.isArray(Z))for(let Se=0;Se<Z.length;Se++){const Ce=Z[Se];j(Ce,C,k)}else j(Z,C,k)}),m.pop(),g=null};let $=null;function he(C){$&&$(C)}function be(){ft.stop()}function it(){ft.start()}const ft=new zf;ft.setAnimationLoop(he),typeof self!="undefined"&&ft.setContext(self),this.setAnimationLoop=function(C){$=C,pe.setAnimationLoop(C),C===null?ft.stop():ft.start()},pe.addEventListener("sessionstart",be),pe.addEventListener("sessionend",it),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(B),B=pe.getCamera()),C.isScene===!0&&C.onBeforeRender(f,C,B,w),g=A.get(C,m.length),g.init(),m.push(g),V.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),W.setFromProjectionMatrix(V),de=this.localClippingEnabled,X=H.init(this.clippingPlanes,de),p=R.get(C,_.length),p.init(),_.push(p),Ft(C,B,0,f.sortObjects),p.finish(),f.sortObjects===!0&&p.sort(N,F),X===!0&&H.beginShadows();const j=g.state.shadowsArray;if(te.render(j,C,B),X===!0&&H.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(p,C),g.setupLights(f.useLegacyLights),B.isArrayCamera){const k=B.cameras;for(let Z=0,Se=k.length;Z<Se;Z++){const Ce=k[Z];oi(p,C,Ce,Ce.viewport)}}else oi(p,C,B);w!==null&&(Ve.updateMultisampleRenderTarget(w),Ve.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(f,C,B),_e.resetDefaultState(),T=-1,E=null,m.pop(),m.length>0?g=m[m.length-1]:g=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Ft(C,B,j,k){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||W.intersectsSprite(C)){k&&J.setFromMatrixPosition(C.matrixWorld).applyMatrix4(V);const Ce=Qe.update(C),Le=C.material;Le.visible&&p.push(C,Ce,Le,j,J.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(C.isSkinnedMesh&&C.skeleton.frame!==Ze.render.frame&&(C.skeleton.update(),C.skeleton.frame=Ze.render.frame),!C.frustumCulled||W.intersectsObject(C))){k&&J.setFromMatrixPosition(C.matrixWorld).applyMatrix4(V);const Ce=Qe.update(C),Le=C.material;if(Array.isArray(Le)){const ze=Ce.groups;for(let Be=0,Ge=ze.length;Be<Ge;Be++){const He=ze[Be],$e=Le[He.materialIndex];$e&&$e.visible&&p.push(C,Ce,$e,j,J.z,He)}}else Le.visible&&p.push(C,Ce,Le,j,J.z,null)}}const Se=C.children;for(let Ce=0,Le=Se.length;Ce<Le;Ce++)Ft(Se[Ce],B,j,k)}function oi(C,B,j,k){const Z=C.opaque,Se=C.transmissive,Ce=C.transparent;g.setupLightsView(j),X===!0&&H.setGlobalState(f.clippingPlanes,j),Se.length>0&&_t(Z,Se,B,j),k&&Te.viewport(S.copy(k)),Z.length>0&&un(Z,B,j),Se.length>0&&un(Se,B,j),Ce.length>0&&un(Ce,B,j),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function _t(C,B,j,k){if(ne===null){const Le=oe.isWebGL2;ne=new vi(1024,1024,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")?es:ki,minFilter:$r,samples:Le&&a===!0?4:0})}const Z=f.getRenderTarget();f.setRenderTarget(ne),f.clear();const Se=f.toneMapping;f.toneMapping=Un,un(C,j,k),Ve.updateMultisampleRenderTarget(ne),Ve.updateRenderTargetMipmap(ne);let Ce=!1;for(let Le=0,ze=B.length;Le<ze;Le++){const Be=B[Le],Ge=Be.object,He=Be.geometry,$e=Be.material,Wt=Be.group;if($e.side===Rn&&Ge.layers.test(k.layers)){const mn=$e.side;$e.side=tn,$e.needsUpdate=!0,Tn(Ge,j,k,He,$e,Wt),$e.side=mn,$e.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ve.updateMultisampleRenderTarget(ne),Ve.updateRenderTargetMipmap(ne)),f.setRenderTarget(Z),f.toneMapping=Se}function un(C,B,j){const k=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Se=C.length;Z<Se;Z++){const Ce=C[Z],Le=Ce.object,ze=Ce.geometry,Be=k===null?Ce.material:k,Ge=Ce.group;Le.layers.test(j.layers)&&Tn(Le,B,j,ze,Be,Ge)}}function Tn(C,B,j,k,Z,Se){C.onBeforeRender(f,B,j,k,Z,Se),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(f,B,j,k,C,Se),Z.transparent===!0&&Z.side===Rn&&Z.forceSinglePass===!1?(Z.side=tn,Z.needsUpdate=!0,f.renderBufferDirect(j,B,k,Z,C,Se),Z.side=gi,Z.needsUpdate=!0,f.renderBufferDirect(j,B,k,Z,C,Se),Z.side=Rn):f.renderBufferDirect(j,B,k,Z,C,Se),C.onAfterRender(f,B,j,k,Z,Se)}function as(C,B,j){B.isScene!==!0&&(B=ae);const k=Me.get(C),Z=g.state.lights,Se=g.state.shadowsArray,Ce=Z.state.version,Le=dt.getParameters(C,Z.state,Se,B,j),ze=dt.getProgramCacheKey(Le);let Be=k.programs;k.environment=C.isMeshStandardMaterial?B.environment:null,k.fog=B.fog,k.envMap=(C.isMeshStandardMaterial?zt:Rt).get(C.envMap||k.environment),Be===void 0&&(C.addEventListener("dispose",gt),Be=new Map,k.programs=Be);let Ge=Be.get(ze);if(Ge!==void 0){if(k.currentProgram===Ge&&k.lightsStateVersion===Ce)return Wa(C,Le),Ge}else Le.uniforms=dt.getUniforms(C),C.onBuild(j,Le,f),C.onBeforeCompile(Le,f),Ge=dt.acquireProgram(Le,ze),Be.set(ze,Ge),k.uniforms=Le.uniforms;const He=k.uniforms;(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(He.clippingPlanes=H.uniform),Wa(C,Le),k.needsLights=ch(C),k.lightsStateVersion=Ce,k.needsLights&&(He.ambientLightColor.value=Z.state.ambient,He.lightProbe.value=Z.state.probe,He.directionalLights.value=Z.state.directional,He.directionalLightShadows.value=Z.state.directionalShadow,He.spotLights.value=Z.state.spot,He.spotLightShadows.value=Z.state.spotShadow,He.rectAreaLights.value=Z.state.rectArea,He.ltc_1.value=Z.state.rectAreaLTC1,He.ltc_2.value=Z.state.rectAreaLTC2,He.pointLights.value=Z.state.point,He.pointLightShadows.value=Z.state.pointShadow,He.hemisphereLights.value=Z.state.hemi,He.directionalShadowMap.value=Z.state.directionalShadowMap,He.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,He.spotShadowMap.value=Z.state.spotShadowMap,He.spotLightMatrix.value=Z.state.spotLightMatrix,He.spotLightMap.value=Z.state.spotLightMap,He.pointShadowMap.value=Z.state.pointShadowMap,He.pointShadowMatrix.value=Z.state.pointShadowMatrix);const $e=Ge.getUniforms(),Wt=Fs.seqWithValue($e.seq,He);return k.currentProgram=Ge,k.uniformsList=Wt,Ge}function Wa(C,B){const j=Me.get(C);j.outputEncoding=B.outputEncoding,j.instancing=B.instancing,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function ah(C,B,j,k,Z){B.isScene!==!0&&(B=ae),Ve.resetTextureUnits();const Se=B.fog,Ce=k.isMeshStandardMaterial?B.environment:null,Le=w===null?f.outputEncoding:w.isXRRenderTarget===!0?w.texture.encoding:_i,ze=(k.isMeshStandardMaterial?zt:Rt).get(k.envMap||Ce),Be=k.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ge=!!k.normalMap&&!!j.attributes.tangent,He=!!j.morphAttributes.position,$e=!!j.morphAttributes.normal,Wt=!!j.morphAttributes.color,mn=k.toneMapped?f.toneMapping:Un,yi=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Mt=yi!==void 0?yi.length:0,qe=Me.get(k),lo=g.state.lights;if(X===!0&&(de===!0||C!==E)){const rn=C===E&&k.id===T;H.setState(k,C,rn)}let It=!1;k.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==lo.state.version||qe.outputEncoding!==Le||Z.isInstancedMesh&&qe.instancing===!1||!Z.isInstancedMesh&&qe.instancing===!0||Z.isSkinnedMesh&&qe.skinning===!1||!Z.isSkinnedMesh&&qe.skinning===!0||qe.envMap!==ze||k.fog===!0&&qe.fog!==Se||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==H.numPlanes||qe.numIntersection!==H.numIntersection)||qe.vertexAlphas!==Be||qe.vertexTangents!==Ge||qe.morphTargets!==He||qe.morphNormals!==$e||qe.morphColors!==Wt||qe.toneMapping!==mn||oe.isWebGL2===!0&&qe.morphTargetsCount!==Mt)&&(It=!0):(It=!0,qe.__version=k.version);let Si=qe.currentProgram;It===!0&&(Si=as(k,B,Z));let ja=!1,Ir=!1,co=!1;const jt=Si.getUniforms(),wi=qe.uniforms;if(Te.useProgram(Si.program)&&(ja=!0,Ir=!0,co=!0),k.id!==T&&(T=k.id,Ir=!0),ja||E!==C){if(jt.setValue(z,"projectionMatrix",C.projectionMatrix),oe.logarithmicDepthBuffer&&jt.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),E!==C&&(E=C,Ir=!0,co=!0),k.isShaderMaterial||k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshStandardMaterial||k.envMap){const rn=jt.map.cameraPosition;rn!==void 0&&rn.setValue(z,J.setFromMatrixPosition(C.matrixWorld))}(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&jt.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial||k.isShadowMaterial||Z.isSkinnedMesh)&&jt.setValue(z,"viewMatrix",C.matrixWorldInverse)}if(Z.isSkinnedMesh){jt.setOptional(z,Z,"bindMatrix"),jt.setOptional(z,Z,"bindMatrixInverse");const rn=Z.skeleton;rn&&(oe.floatVertexTextures?(rn.boneTexture===null&&rn.computeBoneTexture(),jt.setValue(z,"boneTexture",rn.boneTexture,Ve),jt.setValue(z,"boneTextureSize",rn.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const uo=j.morphAttributes;if((uo.position!==void 0||uo.normal!==void 0||uo.color!==void 0&&oe.isWebGL2===!0)&&ce.update(Z,j,Si),(Ir||qe.receiveShadow!==Z.receiveShadow)&&(qe.receiveShadow=Z.receiveShadow,jt.setValue(z,"receiveShadow",Z.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(wi.envMap.value=ze,wi.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),Ir&&(jt.setValue(z,"toneMappingExposure",f.toneMappingExposure),qe.needsLights&&lh(wi,co),Se&&k.fog===!0&&Jt.refreshFogUniforms(wi,Se),Jt.refreshMaterialUniforms(wi,k,P,I,ne),Fs.upload(z,qe.uniformsList,wi,Ve)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Fs.upload(z,qe.uniformsList,wi,Ve),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&jt.setValue(z,"center",Z.center),jt.setValue(z,"modelViewMatrix",Z.modelViewMatrix),jt.setValue(z,"normalMatrix",Z.normalMatrix),jt.setValue(z,"modelMatrix",Z.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const rn=k.uniformsGroups;for(let fo=0,uh=rn.length;fo<uh;fo++)if(oe.isWebGL2){const Xa=rn[fo];ye.update(Xa,Si),ye.bind(Xa,Si)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Si}function lh(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function ch(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,B,j){Me.get(C.texture).__webglTexture=B,Me.get(C.depthTexture).__webglTexture=j;const k=Me.get(C);k.__hasExternalTextures=!0,k.__hasExternalTextures&&(k.__autoAllocateDepthBuffer=j===void 0,k.__autoAllocateDepthBuffer||Pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,B){const j=Me.get(C);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,j=0){w=C,M=B,v=j;let k=!0,Z=null,Se=!1,Ce=!1;if(C){const ze=Me.get(C);ze.__useDefaultFramebuffer!==void 0?(Te.bindFramebuffer(36160,null),k=!1):ze.__webglFramebuffer===void 0?Ve.setupRenderTarget(C):ze.__hasExternalTextures&&Ve.rebindTextures(C,Me.get(C.texture).__webglTexture,Me.get(C.depthTexture).__webglTexture);const Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ce=!0);const Ge=Me.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Z=Ge[B],Se=!0):oe.isWebGL2&&C.samples>0&&Ve.useMultisampledRTT(C)===!1?Z=Me.get(C).__webglMultisampledFramebuffer:Z=Ge,S.copy(C.viewport),y.copy(C.scissor),x=C.scissorTest}else S.copy(Q).multiplyScalar(P).floor(),y.copy(L).multiplyScalar(P).floor(),x=G;if(Te.bindFramebuffer(36160,Z)&&oe.drawBuffers&&k&&Te.drawBuffers(C,Z),Te.viewport(S),Te.scissor(y),Te.setScissorTest(x),Se){const ze=Me.get(C.texture);z.framebufferTexture2D(36160,36064,34069+B,ze.__webglTexture,j)}else if(Ce){const ze=Me.get(C.texture),Be=B||0;z.framebufferTextureLayer(36160,36064,ze.__webglTexture,j||0,Be)}T=-1},this.readRenderTargetPixels=function(C,B,j,k,Z,Se,Ce){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le){Te.bindFramebuffer(36160,Le);try{const ze=C.texture,Be=ze.format,Ge=ze.type;if(Be!==yn&&Y.convert(Be)!==z.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const He=Ge===es&&(Pe.has("EXT_color_buffer_half_float")||oe.isWebGL2&&Pe.has("EXT_color_buffer_float"));if(Ge!==ki&&Y.convert(Ge)!==z.getParameter(35738)&&!(Ge===Ni&&(oe.isWebGL2||Pe.has("OES_texture_float")||Pe.has("WEBGL_color_buffer_float")))&&!He){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-k&&j>=0&&j<=C.height-Z&&z.readPixels(B,j,k,Z,Y.convert(Be),Y.convert(Ge),Se)}finally{const ze=w!==null?Me.get(w).__webglFramebuffer:null;Te.bindFramebuffer(36160,ze)}}},this.copyFramebufferToTexture=function(C,B,j=0){const k=Math.pow(2,-j),Z=Math.floor(B.image.width*k),Se=Math.floor(B.image.height*k);Ve.setTexture2D(B,0),z.copyTexSubImage2D(3553,j,0,0,C.x,C.y,Z,Se),Te.unbindTexture()},this.copyTextureToTexture=function(C,B,j,k=0){const Z=B.image.width,Se=B.image.height,Ce=Y.convert(j.format),Le=Y.convert(j.type);Ve.setTexture2D(j,0),z.pixelStorei(37440,j.flipY),z.pixelStorei(37441,j.premultiplyAlpha),z.pixelStorei(3317,j.unpackAlignment),B.isDataTexture?z.texSubImage2D(3553,k,C.x,C.y,Z,Se,Ce,Le,B.image.data):B.isCompressedTexture?z.compressedTexSubImage2D(3553,k,C.x,C.y,B.mipmaps[0].width,B.mipmaps[0].height,Ce,B.mipmaps[0].data):z.texSubImage2D(3553,k,C.x,C.y,Ce,Le,B.image),k===0&&j.generateMipmaps&&z.generateMipmap(3553),Te.unbindTexture()},this.copyTextureToTexture3D=function(C,B,j,k,Z=0){if(f.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Se=C.max.x-C.min.x+1,Ce=C.max.y-C.min.y+1,Le=C.max.z-C.min.z+1,ze=Y.convert(k.format),Be=Y.convert(k.type);let Ge;if(k.isData3DTexture)Ve.setTexture3D(k,0),Ge=32879;else if(k.isDataArrayTexture)Ve.setTexture2DArray(k,0),Ge=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(37440,k.flipY),z.pixelStorei(37441,k.premultiplyAlpha),z.pixelStorei(3317,k.unpackAlignment);const He=z.getParameter(3314),$e=z.getParameter(32878),Wt=z.getParameter(3316),mn=z.getParameter(3315),yi=z.getParameter(32877),Mt=j.isCompressedTexture?j.mipmaps[0]:j.image;z.pixelStorei(3314,Mt.width),z.pixelStorei(32878,Mt.height),z.pixelStorei(3316,C.min.x),z.pixelStorei(3315,C.min.y),z.pixelStorei(32877,C.min.z),j.isDataTexture||j.isData3DTexture?z.texSubImage3D(Ge,Z,B.x,B.y,B.z,Se,Ce,Le,ze,Be,Mt.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(Ge,Z,B.x,B.y,B.z,Se,Ce,Le,ze,Mt.data)):z.texSubImage3D(Ge,Z,B.x,B.y,B.z,Se,Ce,Le,ze,Be,Mt),z.pixelStorei(3314,He),z.pixelStorei(32878,$e),z.pixelStorei(3316,Wt),z.pixelStorei(3315,mn),z.pixelStorei(32877,yi),Z===0&&k.generateMipmaps&&z.generateMipmap(Ge),Te.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?Ve.setTextureCube(C,0):C.isData3DTexture?Ve.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ve.setTexture2DArray(C,0):Ve.setTexture2D(C,0),Te.unbindTexture()},this.resetState=function(){M=0,v=0,w=null,Te.reset(),_e.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}}class W1 extends Hf{}W1.prototype.isWebGL1Renderer=!0;class j1 extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}}class Wf extends Rr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ac=new D,Cc=new D,Pc=new mt,$o=new Na,Us=new to;class fi extends Et{constructor(e=new Kt,t=new Wf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ac.fromBufferAttribute(t,r-1),Cc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ac.distanceTo(Cc);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(r),Us.radius+=s,e.ray.intersectsSphere(Us)===!1)return;Pc.copy(r).invert(),$o.copy(e.ray).applyMatrix4(Pc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new D,u=new D,h=new D,d=new D,p=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){const f=Math.max(0,o.start),b=Math.min(g.count,o.start+o.count);for(let M=f,v=b-1;M<v;M+=p){const w=g.getX(M),T=g.getX(M+1);if(c.fromBufferAttribute(m,w),u.fromBufferAttribute(m,T),$o.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);const S=e.ray.origin.distanceTo(d);S<e.near||S>e.far||t.push({distance:S,point:h.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{const f=Math.max(0,o.start),b=Math.min(m.count,o.start+o.count);for(let M=f,v=b-1;M<v;M+=p){if(c.fromBufferAttribute(m,M),u.fromBufferAttribute(m,M+1),$o.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);const T=e.ray.origin.distanceTo(d);T<e.near||T>e.far||t.push({distance:T,point:h.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}class Vt extends Kt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(p,2));function b(){const v=new D,w=new D;let T=0;const E=(t-e)/n;for(let S=0;S<=s;S++){const y=[],x=S/s,O=x*(t-e)+e;for(let I=0;I<=r;I++){const P=I/r,N=P*l+a,F=Math.sin(N),Q=Math.cos(N);w.x=O*F,w.y=-x*n+m,w.z=O*Q,h.push(w.x,w.y,w.z),v.set(F,E,Q).normalize(),d.push(v.x,v.y,v.z),p.push(P,1-x),y.push(g++)}_.push(y)}for(let S=0;S<r;S++)for(let y=0;y<s;y++){const x=_[y][S],O=_[y+1][S],I=_[y+1][S+1],P=_[y][S+1];u.push(x,O,P),u.push(O,I,P),T+=6}c.addGroup(f,T,0),f+=T}function M(v){const w=g,T=new Ye,E=new D;let S=0;const y=v===!0?e:t,x=v===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,m*x,0),d.push(0,x,0),p.push(.5,.5),g++;const O=g;for(let I=0;I<=r;I++){const N=I/r*l+a,F=Math.cos(N),Q=Math.sin(N);E.x=y*Q,E.y=m*x,E.z=y*F,h.push(E.x,E.y,E.z),d.push(0,x,0),T.x=F*.5+.5,T.y=Q*.5*x+.5,p.push(T.x,T.y),g++}for(let I=0;I<r;I++){const P=w+I,N=O+I;v===!0?u.push(N,N+1,P):u.push(N+1,N,P),S+=3}c.addGroup(f,S,v===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fa extends Kt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const M=new D,v=new D,w=new D;for(let T=0;T<t.length;T+=3)p(t[T+0],M),p(t[T+1],v),p(t[T+2],w),l(M,v,w,b)}function l(b,M,v,w){const T=w+1,E=[];for(let S=0;S<=T;S++){E[S]=[];const y=b.clone().lerp(v,S/T),x=M.clone().lerp(v,S/T),O=T-S;for(let I=0;I<=O;I++)I===0&&S===T?E[S][I]=y:E[S][I]=y.clone().lerp(x,I/O)}for(let S=0;S<T;S++)for(let y=0;y<2*(T-S)-1;y++){const x=Math.floor(y/2);y%2===0?(d(E[S][x+1]),d(E[S+1][x]),d(E[S][x])):(d(E[S][x+1]),d(E[S+1][x+1]),d(E[S+1][x]))}}function c(b){const M=new D;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(b),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){const b=new D;for(let M=0;M<s.length;M+=3){b.x=s[M+0],b.y=s[M+1],b.z=s[M+2];const v=m(b)/2/Math.PI+.5,w=f(b)/Math.PI+.5;o.push(v,1-w)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){const M=o[b+0],v=o[b+2],w=o[b+4],T=Math.max(M,v,w),E=Math.min(M,v,w);T>.9&&E<.1&&(M<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function d(b){s.push(b.x,b.y,b.z)}function p(b,M){const v=b*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){const b=new D,M=new D,v=new D,w=new D,T=new Ye,E=new Ye,S=new Ye;for(let y=0,x=0;y<s.length;y+=9,x+=6){b.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),T.set(o[x+0],o[x+1]),E.set(o[x+2],o[x+3]),S.set(o[x+4],o[x+5]),w.copy(b).add(M).add(v).divideScalar(3);const O=m(w);_(T,x+0,b,O),_(E,x+2,M,O),_(S,x+4,v,O)}}function _(b,M,v,w){w<0&&b.x===1&&(o[M]=b.x-1),v.x===0&&v.z===0&&(o[M]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fa(e.vertices,e.indices,e.radius,e.details)}}class ur extends Fa{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ur(e.radius,e.detail)}}class Ba extends Kt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new D,d=new D,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const b=[],M=f/n;let v=0;f===0&&o===0?v=.5/t:f===n&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const T=w/t;h.x=-e*Math.cos(r+T*s)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(r+T*s)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(T+v,1-M),b.push(c++)}u.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){const M=u[f][b+1],v=u[f][b],w=u[f+1][b],T=u[f+1][b+1];(f!==0||o>0)&&p.push(M,v,T),(f!==n-1||l<Math.PI)&&p.push(v,w,T)}this.setIndex(p),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ii extends Kt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new D,h=new D,d=new D;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){const _=g/r*s,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){const _=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,f=(r+1)*(p-1)+g,b=(r+1)*p+g;o.push(_,m,b),o.push(m,f,b)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class X1 extends Rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sf,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const Lc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class q1{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}}const jf=new q1;class Xf{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}class Y1 extends Xf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Lc.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=is("img");function l(){u(),Lc.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class Rc extends Xf{constructor(e){super(e)}load(e,t,n,r){const s=new nn,o=new Y1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class qf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Dc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Dc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Dc(){return(typeof performance=="undefined"?Date:performance).now()}class Yf{constructor(e,t,n=0,r=1/0){this.ray=new Na(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Ma(e,this,n,t),n.sort(Ic),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Ma(e[r],this,n,t);return n.sort(Ic),n}}function Ic(i,e){return i.distance-e.distance}function Ma(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){const r=i.children;for(let s=0,o=r.length;s<o;s++)Ma(r[s],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ia}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ia);const Z1={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class so{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Q1=new kf(-1,1,1,-1,0,1),Ga=new Kt;Ga.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3));Ga.setAttribute("uv",new ut([0,2,0,0,2,0],2));class K1{constructor(e){this._mesh=new ue(Ga,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Q1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class J1 extends so{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ti?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Uf.clone(e.uniforms),this.material=new ti({defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new K1(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Uc extends so{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class $1 extends so{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class eb{constructor(e,t){if(this.renderer=e,t===void 0){const n=e.getSize(new Ye);this._pixelRatio=e.getPixelRatio(),this._width=n.width,this._height=n.height,t=new vi(this._width*this._pixelRatio,this._height*this._pixelRatio),t.texture.name="EffectComposer.rt1"}else this._pixelRatio=1,this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new J1(Z1),this.clock=new qf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Uc!==void 0&&(o instanceof Uc?n=!0:o instanceof $1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Zf extends so{constructor(e,t,n,r,s){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s!==void 0?s:0,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ke}render(e,t,n){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==void 0&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor&&(e.getClearColor(this._oldClearColor),s=e.getClearAlpha(),e.setClearColor(this.clearColor,this.clearAlpha)),this.clearDepth&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor&&e.setClearColor(this._oldClearColor,s),this.overrideMaterial!==void 0&&(this.scene.overrideMaterial=o),e.autoClear=r}}const tb=(i,e,t)=>{i.renderer=new Hf({powerPreference:"high-performance",canvas:e,antialias:!0,alpha:!0,...t}),i.composer=new eb(i.renderer),i.composer.addPass(new Zf(i.scene,ss(i.camera)))},Nc=(i,e,t)=>{!i.renderer||(e?i.renderer.outputEncoding=_i:i.renderer.outputEncoding=nt,t?i.renderer.toneMapping=Un:i.renderer.toneMapping=xf)},Oc=(i,e,t)=>{var n,r,s,o,a,l,c,u;!i.renderer||!i.composer||((r=(n=i.renderer).setSize)==null||r.call(n,e.width,e.height),(o=(s=i.renderer).setPixelRatio)==null||o.call(s,t),(l=(a=i.composer).setSize)==null||l.call(a,e.width,e.height),(u=(c=i.composer).setPixelRatio)==null||u.call(c,t))},zc=(i,e,t)=>{!i.renderer||(i.renderer.shadowMap.enabled=e,i.renderer.shadowMap.type=t)},Dn=i=>i.userData,nb=(i,e)=>{i.pointer.update(t=>i.renderer?t.set(e.offsetX/i.renderer.domElement.clientWidth*2-1,-(e.offsetY/i.renderer.domElement.clientHeight)*2+1):t)},Qf=(i,e,t,n)=>(i.raycaster.setFromCamera(e,t),i.raycaster.intersectObjects(n,!1)),ib=(i,e)=>i.object.uuid!==e.object.uuid||i.instanceId!==e.instanceId,rb=(i,e,t)=>{let n;const r=i.camera.subscribe(c=>n=c);st(r);let s;const o=i.pointer.subscribe(c=>s=c);st(o);let a;const l=c=>{var d,p;c.preventDefault();const u=c.type;i.pointerOverCanvas.set(!0),t.pointerInvalidated=!0,nb(i,c);const h=sb(e,s,n);if(u==="pointerdown"&&(a=h?{object:h.object,instanceId:h.instanceId}:null),u==="click"){if(!ob(h,a)){a=null;return}a=null}!h||(p=(d=Dn(h.object)).eventDispatcher)==null||p.call(d,u,{...h,event:c})};return{onClick:l,onContextMenu:l,onPointerUp:l,onPointerDown:l,onPointerMove:l}};function sb(i,e,t){if(i.interactiveObjects.size===0||i.raycastableObjects.size===0)return null;const n=Qf(i,e,t,Array.from(i.raycastableObjects));return n.length===0||!i.interactiveObjects.has(n[0].object)?null:n[0]}function ob(i,e){return!i||!e?!1:i.object.uuid===e.object.uuid&&i.instanceId===e.instanceId}const ab=(i,e)=>{let t;const n=i.pointerOverCanvas.subscribe(c=>t=c);st(n);let r;const s=i.camera.subscribe(c=>r=c);st(s);let o;const a=i.pointer.subscribe(c=>o=c);return st(a),{raycast:()=>{var h,d,p,g,_,m,f,b;if(e.interactiveObjects.size===0||e.raycastableObjects.size===0)return;const c=t?Qf(e,o,r,Array.from(e.raycastableObjects)):[],u=c.length&&e.interactiveObjects.has(c[0].object)?c[0]:null;u?e.lastIntersection?e.lastIntersection&&ib(e.lastIntersection,u)&&((m=(_=Dn(e.lastIntersection.object)).eventDispatcher)==null||m.call(_,"pointerleave",e.lastIntersection),(b=(f=Dn(u.object)).eventDispatcher)==null||b.call(f,"pointerenter",u)):(g=(p=Dn(u.object)).eventDispatcher)==null||g.call(p,"pointerenter",u):e.lastIntersection&&((d=(h=Dn(e.lastIntersection.object)).eventDispatcher)==null||d.call(h,"pointerleave",e.lastIntersection)),e.lastIntersection=u}}},oo=typeof window!="undefined",lb=i=>{if(!oo)return;let e;const t=()=>{i(),e=requestAnimationFrame(t)};t(),st(()=>{!e||cancelAnimationFrame(e)})},cb=(i,e)=>{if(e.frameHandlers.size===0)return;if(e.debugFrameloop){let r=0;e.frameHandlers.forEach(s=>{s.debugFrameloopMessage?e.invalidations[s.debugFrameloopMessage]=s.debugFrameloopMessage in e.invalidations?e.invalidations[s.debugFrameloopMessage]+1:1:++r}),r>0&&(e.invalidations.onFrame=e.frameHandlers.size)}const t=Array.from(e.frameHandlers).reduce((r,s)=>s.order?!0:r,!1),n=i.clock.getDelta();t?Array.from(e.frameHandlers).sort((r,s)=>{var o,a;return((o=r.order)!=null?o:0)>((a=s.order)!=null?a:0)?1:-1}).forEach(r=>r.fn(i,n)):e.frameHandlers.forEach(r=>r.fn(i,n))},ub=i=>{!i.debugFrameloop||(i.frame+=1,console.log(`frame: ${i.frame}${Object.keys(i.invalidations).length>0?", requested by \u21B4":""}`),Object.keys(i.invalidations).length>0&&console.table(i.invalidations),i.invalidations={})},fb=(i,e,t,n)=>{let r=ss(i.camera);const s=i.camera.subscribe(a=>r=a);st(s);const{raycast:o}=ab(i,e);lb(()=>{n.dispose();const a=t.frameloop==="always"||t.frameloop==="demand"&&(t.frameInvalidated||t.frameHandlers.size>0)||t.frameloop==="never"&&t.advance;(a||t.pointerInvalidated)&&(o(),t.pointerInvalidated=!1),a&&(!r||!i.composer||!i.renderer||(cb(i,t),i.composer.passes.length>1?i.composer.render():i.renderer.render(i.scene,r),ub(t),t.frameInvalidated=!1,t.advance=!1))})},hb=()=>{const i=new ln(75,0,.1,1e3);return Dn(i).threlteDefaultCamera=!0,i.position.z=5,i.lookAt(0,0,0),i},db=i=>{const e=i.size.subscribe(t=>{Dn(ss(i.camera)).threlteDefaultCamera&&i.camera.update(n=>{const r=n;return r.aspect=t.width/t.height,r.updateProjectionMatrix(),i.invalidate("Default camera: aspect ratio changed"),r})});st(e)},pb=(i,e,t,n,r,s,o)=>{const a={audioListeners:new Map,addAudioListener:(f,b)=>{if(b=b!=null?b:"default",a.audioListeners.has(b)){console.warn(`An AudioListener with the id "${b}" has already been added, aborting.`);return}a.audioListeners.set(b,f)},removeAudioListener:f=>{if(f=f!=null?f:"default",!a.audioListeners.has(f)){console.warn(`No AudioListener with the id "${f}" found, aborting.`);return}a.audioListeners.delete(f)},getAudioListener:f=>{if(f=f!=null?f:"default",!a.audioListeners.has(f)){console.warn(`No AudioListener with the id "${f}" found, aborting.`);return}return a.audioListeners.get(f)}},l={debugFrameloop:s,frameloop:o,frame:0,frameInvalidated:!0,pointerInvalidated:!0,invalidations:{},frameHandlers:new Set,advance:!1},c={size:Dp([n,r],([f,b])=>f||b),pointer:bt(new Ye),pointerOverCanvas:bt(!1),clock:new qf,camera:bt(hb()),scene:new j1,renderer:void 0,composer:void 0,invalidate:f=>{l.frameInvalidated=!0,l.debugFrameloop&&f&&(l.invalidations[f]=l.invalidations[f]?l.invalidations[f]+1:1)},advance:()=>{l.advance=!0}},u={flat:bt(e),linear:bt(i),dpr:bt(t),setCamera:f=>{c.camera.set(f),c.composer&&(c.composer.passes.forEach(b=>{b instanceof Zf&&(b.camera=f)}),c.invalidate("Canvas: setting camera"))},raycastableObjects:new Set,interactiveObjects:new Set,raycaster:new Yf,lastIntersection:null,addRaycastableObject:f=>{u.raycastableObjects.add(f)},removeRaycastableObject:f=>{u.raycastableObjects.delete(f)},addInteractiveObject:f=>{u.interactiveObjects.add(f)},removeInteractiveObject:f=>{u.interactiveObjects.delete(f)},addPass:f=>{!c.composer||(c.composer.addPass(f),c.invalidate("Canvas: adding pass"))},removePass:f=>{!c.composer||(c.composer.removePass(f),c.invalidate("Canvas: removing pass"))}},h={dispose:async(f=!1)=>{await Kr(),!(!h.shouldDispose&&!f)&&(h.disposableObjects.forEach((b,M)=>{var v;(b===0||f)&&((v=M==null?void 0:M.dispose)==null||v.call(M),h.disposableObjects.delete(M))}),h.shouldDispose=!1)},collectDisposableObjects:(f,b)=>{const M=b!=null?b:[];return f&&((f==null?void 0:f.dispose)&&typeof f.dispose=="function"&&f.type!=="Scene"&&M.push(f),Object.entries(f).forEach(([v,w])=>{if(v==="parent"||v==="children"||typeof w!="object")return;const T=w;T!=null&&T.dispose&&h.collectDisposableObjects(T,M)})),M},addDisposableObjects:f=>{f.forEach(b=>{const M=h.disposableObjects.get(b);M?h.disposableObjects.set(b,M+1):h.disposableObjects.set(b,1)})},removeDisposableObjects:f=>{f.length!==0&&(f.forEach(b=>{const M=h.disposableObjects.get(b);M&&M>0&&h.disposableObjects.set(b,M-1)}),h.shouldDispose=!0)},disposableObjects:new Map,shouldDispose:!1};return xn("threlte",c),xn("threlte-root",u),xn("threlte-render-context",l),xn("threlte-audio-context",a),xn("threlte-disposal-context",h),{ctx:c,rootCtx:u,renderCtx:l,audioCtx:a,disposalCtx:h,getCtx:()=>c,getRootCtx:()=>u,getRenderCtx:()=>l,getAudioCtx:()=>a,getDisposalCtx:()=>h}};function ao(i,e){const t=bt(i);let n=i;const r=t.subscribe(a=>n=a);return st(r),{...t,set:a=>{if((a==null?void 0:a.uuid)===(n==null?void 0:n.uuid))return;const l=n;t.set(a),e==null||e(a,l)},update:a=>{const l=a(n);if((l==null?void 0:l.uuid)===(n==null?void 0:n.uuid))return;const c=n;t.set(l),e==null||e(l,c)}}}const Gn=()=>On("threlte");function mb(i){let e;const t=i[8].default,n=ni(t,i,i[7],null);return{c(){n&&n.c()},m(r,s){n&&n.m(r,s),e=!0},p(r,[s]){n&&n.p&&(!e||s&128)&&ri(n,t,r,r[7],e?ii(t,r[7],s,null):si(r[7]),null)},i(r){e||(ge(n,r),e=!0)},o(r){we(n,r),e=!1},d(r){n&&n.d(r)}}}const gb=()=>({onChildMount:On("threlte-hierarchical-object-on-mount"),onChildDestroy:On("threlte-hierarchical-object-on-destroy")}),Kf=()=>On("threlte-hierarchical-parent-context");function _b(i,e,t){var f;let n,{$$slots:r={},$$scope:s}=e,{object:o=void 0}=e,{children:a=[]}=e,{onChildMount:l=void 0}=e;const c=b=>{a.push(b),t(1,a),l==null||l(b)};let{onChildDestroy:u=void 0}=e;const h=b=>{const M=a.findIndex(v=>v.uuid===b.uuid);M!==-1&&a.splice(M,1),t(1,a),u==null||u(b)},{invalidate:d}=Gn(),p=Kf();ct(i,p,b=>t(6,n=b));let{parent:g=n}=e;const _=gb();o&&((f=_.onChildMount)==null||f.call(_,o),d("HierarchicalObject: object added"));const m=ao(o,(b,M)=>{var v,w;M&&((v=_.onChildDestroy)==null||v.call(_,M),d("HierarchicalObject: object added")),b&&((w=_.onChildMount)==null||w.call(_,b),d("HierarchicalObject: object removed"))});return st(()=>{var b;o&&((b=_.onChildDestroy)==null||b.call(_,o),d("HierarchicalObject: object removed"))}),xn("threlte-hierarchical-object-on-mount",c),xn("threlte-hierarchical-object-on-destroy",h),xn("threlte-hierarchical-parent-context",m),i.$$set=b=>{"object"in b&&t(3,o=b.object),"children"in b&&t(1,a=b.children),"onChildMount"in b&&t(4,l=b.onChildMount),"onChildDestroy"in b&&t(5,u=b.onChildDestroy),"parent"in b&&t(2,g=b.parent),"$$scope"in b&&t(7,s=b.$$scope)},i.$$.update=()=>{i.$$.dirty&64&&t(2,g=n),i.$$.dirty&8&&m.set(o)},[p,a,g,o,l,u,n,s,r]}class vb extends At{constructor(e){super(),Tt(this,e,_b,mb,xt,{object:3,children:1,onChildMount:4,onChildDestroy:5,parent:2})}}function bb(i){let e;const t=i[1].default,n=ni(t,i,i[4],null);return{c(){n&&n.c()},m(r,s){n&&n.m(r,s),e=!0},p(r,s){n&&n.p&&(!e||s&16)&&ri(n,t,r,r[4],e?ii(t,r[4],s,null):si(r[4]),null)},i(r){e||(ge(n,r),e=!0)},o(r){we(n,r),e=!1},d(r){n&&n.d(r)}}}function xb(i){let e,t;return e=new vb({props:{object:i[0],onChildMount:i[2],onChildDestroy:i[3],$$slots:{default:[bb]},$$scope:{ctx:i}}}),{c(){ht(e.$$.fragment)},m(n,r){at(e,n,r),t=!0},p(n,[r]){const s={};r&1&&(s.object=n[0]),r&1&&(s.onChildMount=n[2]),r&1&&(s.onChildDestroy=n[3]),r&16&&(s.$$scope={dirty:r,ctx:n}),e.$set(s)},i(n){t||(ge(e.$$.fragment,n),t=!0)},o(n){we(e.$$.fragment,n),t=!1},d(n){lt(e,n)}}}function Mb(i,e,t){let{$$slots:n={},$$scope:r}=e,{object:s}=e;const o=l=>s.add(l),a=l=>s.remove(l);return i.$$set=l=>{"object"in l&&t(0,s=l.object),"$$scope"in l&&t(4,r=l.$$scope)},[s,n,o,a,r]}class Va extends At{constructor(e){super(),Tt(this,e,Mb,xb,xt,{object:0})}}const yb=()=>{const i=bt({width:0,height:0});let e={width:0,height:0};const t=i.subscribe(o=>e=o);st(t);let n;const r=()=>{const o=e;if(!n||!n.parentElement)return;const{clientWidth:a,clientHeight:l}=n.parentElement;(a!==o.width||l!==o.height)&&i.set({width:a,height:l})},s=o=>{n=o,r(),window.addEventListener("resize",r)};return oo?(st(()=>{window.removeEventListener("resize",r)}),{parentSizeAction:s,parentSize:i}):{parentSize:i,parentSizeAction:s}};function kc(i){let e,t;return e=new Va({props:{object:i[0].scene,$$slots:{default:[Sb]},$$scope:{ctx:i}}}),{c(){ht(e.$$.fragment)},m(n,r){at(e,n,r),t=!0},p(n,r){const s={};r[1]&4&&(s.$$scope={dirty:r,ctx:n}),e.$set(s)},i(n){t||(ge(e.$$.fragment,n),t=!0)},o(n){we(e.$$.fragment,n),t=!1},d(n){lt(e,n)}}}function Sb(i){let e;const t=i[29].default,n=ni(t,i,i[33],null);return{c(){n&&n.c()},m(r,s){n&&n.m(r,s),e=!0},p(r,s){n&&n.p&&(!e||s[1]&4)&&ri(n,t,r,r[33],e?ii(t,r[33],s,null):si(r[33]),null)},i(r){e||(ge(n,r),e=!0)},o(r){we(n,r),e=!1},d(r){n&&n.d(r)}}}function wb(i){let e,t,n,r,s=i[2]&&kc(i);return{c(){e=le("canvas"),s&&s.c(),re(e,"class","svelte-o3oskp")},m(o,a){Ue(o,e,a),s&&s.m(e,null),i[30](e),t=!0,n||(r=[ph(i[3].call(null,e)),tt(e,"click",i[9]),tt(e,"contextmenu",i[10]),tt(e,"pointerup",i[13]),tt(e,"pointerdown",i[11]),tt(e,"pointermove",i[12]),tt(e,"pointerenter",i[31]),tt(e,"pointerleave",i[32])],n=!0)},p(o,a){o[2]?s?(s.p(o,a),a[0]&4&&ge(s,1)):(s=kc(o),s.c(),ge(s,1),s.m(e,null)):s&&(zn(),we(s,1,1,()=>{s=null}),kn())},i(o){t||(ge(s),t=!0)},o(o){we(s),t=!1},d(o){o&&Re(e),s&&s.d(),i[30](null),n=!1,En(r)}}}const Fc=new Set;function Eb(i,e,t){let n,r,s,o,{$$slots:a={},$$scope:l}=e,{dpr:c=oo?window.devicePixelRatio:1}=e,{flat:u=!1}=e,{linear:h=!1}=e,{frameloop:d="demand"}=e,{debugFrameloop:p=!1}=e,{shadows:g=!0}=e,{shadowMapType:_=gf}=e,{size:m=void 0}=e,{rendererParameters:f=void 0}=e,b,M=!1;const v=bt(m),{parentSize:w,parentSizeAction:T}=yb(),E=pb(h,u,c,v,w,p,d),{getCtx:S,renderCtx:y,disposalCtx:x}=E,{ctx:O,rootCtx:I,audioCtx:P}=E;db(O),Fc.add(O.invalidate),st(()=>{Fc.delete(O.invalidate)});const{size:N,scene:F}=O;ct(i,N,z=>t(26,r=z));const{flat:Q,linear:L,dpr:G}=I;ct(i,Q,z=>t(27,s=z)),ct(i,L,z=>t(28,o=z)),ct(i,G,z=>t(25,n=z)),xn("threlte-parent",bt(F)),wr(()=>{!b||(tb(O,b,f),Nc(O,o,s),Oc(O,r,n),zc(O,g,_),t(2,M=!0))}),fb(O,I,y,x);const{onClick:W,onContextMenu:X,onPointerDown:de,onPointerMove:ne,onPointerUp:V}=rb(O,I,y);st(()=>{x.dispose(!0)});function J(z){$n[z?"unshift":"push"](()=>{b=z,t(1,b)})}const ae=()=>S().pointerOverCanvas.set(!0),fe=()=>S().pointerOverCanvas.set(!1);return i.$$set=z=>{"dpr"in z&&t(14,c=z.dpr),"flat"in z&&t(15,u=z.flat),"linear"in z&&t(16,h=z.linear),"frameloop"in z&&t(17,d=z.frameloop),"debugFrameloop"in z&&t(18,p=z.debugFrameloop),"shadows"in z&&t(19,g=z.shadows),"shadowMapType"in z&&t(20,_=z.shadowMapType),"size"in z&&t(21,m=z.size),"rendererParameters"in z&&t(22,f=z.rendererParameters),"$$scope"in z&&t(33,l=z.$$scope)},i.$$.update=()=>{i.$$.dirty[0]&2097152&&v.set(m),i.$$.dirty[0]&65536&&Xr(L,o=h,o),i.$$.dirty[0]&32768&&Xr(Q,s=u,s),i.$$.dirty[0]&16384&&Xr(G,n=c,n),i.$$.dirty[0]&402653184&&Nc(S(),o,s),i.$$.dirty[0]&100663296&&Oc(S(),r,n),i.$$.dirty[0]&1572864&&zc(S(),g,_)},[O,b,M,T,S,N,Q,L,G,W,X,de,ne,V,c,u,h,d,p,g,_,m,f,I,P,n,r,s,o,a,J,ae,fe,l]}class Tb extends At{constructor(e){super(),Tt(this,e,Eb,wb,xt,{dpr:14,flat:15,linear:16,frameloop:17,debugFrameloop:18,shadows:19,shadowMapType:20,size:21,rendererParameters:22,ctx:0,rootCtx:23,audioCtx:24},null,[-1,-1])}get ctx(){return this.$$.ctx[0]}get rootCtx(){return this.$$.ctx[23]}get audioCtx(){return this.$$.ctx[24]}}const Jf=()=>On("threlte-root"),Ab=()=>On("threlte-disposal-context");function Cb(i){let e;const t=i[9].default,n=ni(t,i,i[8],null);return{c(){n&&n.c()},m(r,s){n&&n.m(r,s),e=!0},p(r,[s]){n&&n.p&&(!e||s&256)&&ri(n,t,r,r[8],e?ii(t,r[8],s,null):si(r[8]),null)},i(r){e||(ge(n,r),e=!0)},o(r){we(n,r),e=!1},d(r){n&&n.d(r)}}}const Bc="threlte-disposable-object-context";function Pb(i,e,t){var m;let n,r,{$$slots:s={},$$scope:o}=e;const{collectDisposableObjects:a,addDisposableObjects:l,removeDisposableObjects:c}=Ab();let{object:u=void 0}=e,h=u,{dispose:d=void 0}=e;const p=On(Bc);ct(i,p,f=>t(7,r=f));const g=bt((m=d!=null?d:r)!=null?m:!0);ct(i,g,f=>t(6,n=f)),xn(Bc,g);let _=n?a(u):[];return l(_),st(()=>{c(_)}),i.$$set=f=>{"object"in f&&t(2,u=f.object),"dispose"in f&&t(3,d=f.dispose),"$$scope"in f&&t(8,o=f.$$scope)},i.$$.update=()=>{var f;i.$$.dirty&136&&g.set((f=d!=null?d:r)!=null?f:!0),i.$$.dirty&116&&u!==h&&(c(_),t(5,_=n?a(u):[]),l(_),t(4,h=u))},[p,g,u,d,h,_,n,r,o,s]}class Ha extends At{constructor(e){super(),Tt(this,e,Pb,Cb,xt,{object:2,dispose:3})}}function Lb(i,e,t){let n,r,{object:s}=e;const o=ao(s);ct(i,o,c=>t(4,r=c));const a=On("threlte-layers");ct(i,a,c=>t(3,n=c));const{invalidate:l}=Gn();return i.$$set=c=>{"object"in c&&t(2,s=c.object)},i.$$.update=()=>{if(i.$$.dirty&4&&o.set(s),i.$$.dirty&24){if(n==="all")r.layers.enableAll();else if(n==="none")r.layers.disableAll();else if(Array.isArray(n))for(let c=0;c<32;c+=1){const u=c;n.includes(u)?r.layers.enable(c):r.layers.disable(c)}else n!==void 0&&r.layers.set(n);l("LayerableObject")}},[o,a,s,n,r]}class $f extends At{constructor(e){super(),Tt(this,e,Lb,null,xt,{object:2})}}const eh=(i,e)=>{var a;if(!oo)return{start:()=>{},stop:()=>{},started:hf(!1)};const t=On("threlte-render-context"),n={fn:i,order:e==null?void 0:e.order,debugFrameloopMessage:e==null?void 0:e.debugFrameloopMessage},r=bt(!1),s=()=>{t.frameHandlers.delete(n),r.set(!1)},o=()=>{t.frameHandlers.add(n),r.set(!0)};return((a=e==null?void 0:e.autostart)==null||a)&&o(),st(()=>{s()}),{start:o,stop:s,started:{subscribe:r.subscribe}}},th=()=>{const i=bt(!1);return(async()=>{await Kr(),i.set(!0)})(),i};function Rb(i,e,t){let n,r,{object:s}=e,{position:o=void 0}=e,{scale:a=void 0}=e,{rotation:l=void 0}=e,{lookAt:c=void 0}=e;const u=new D,h=Zs(),{invalidate:d}=Gn(),p=th();ct(i,p,M=>t(8,r=M));const g=async()=>{r||await Kr(),h("transform")},_=async()=>{d("TransformableObject: transformed"),await g()};Dn(s).onTransform=_;const{start:m,stop:f}=eh(async()=>{c&&!l&&c instanceof Et&&(c.getWorldPosition(u),s.lookAt(u),await g())},{autostart:!1,debugFrameloopMessage:"TransformableObject: tracking object"}),b=ao(s);return ct(i,b,M=>t(7,n=M)),i.$$set=M=>{"object"in M&&t(2,s=M.object),"position"in M&&t(3,o=M.position),"scale"in M&&t(4,a=M.scale),"rotation"in M&&t(5,l=M.rotation),"lookAt"in M&&t(6,c=M.lookAt)},i.$$.update=()=>{var M,v,w,T,E,S,y,x,O,I,P,N,F;i.$$.dirty&4&&b.set(s),i.$$.dirty&232&&(o&&(n.position.set((M=o.x)!=null?M:0,(v=o.y)!=null?v:0,(w=o.z)!=null?w:0),_()),c&&!l&&(c instanceof Et?m():(f(),n.lookAt((T=c.x)!=null?T:0,(E=c.y)!=null?E:0,(S=c.z)!=null?S:0),_())),c||f()),i.$$.dirty&144&&a&&(typeof a=="number"?n.scale.set(a,a,a):n.scale.set((y=a.x)!=null?y:1,(x=a.y)!=null?x:1,(O=a.z)!=null?O:1),_()),i.$$.dirty&160&&l&&(n.rotation.set((I=l.x)!=null?I:0,(P=l.y)!=null?P:0,(N=l.z)!=null?N:0,(F=l.order)!=null?F:"XYZ"),_())},[p,b,s,o,a,l,c,n]}class Db extends At{constructor(e){super(),Tt(this,e,Rb,null,xt,{object:2,position:3,scale:4,rotation:5,lookAt:6})}}function Ib(i,e,t){let n,r,s,{object:o}=e,{viewportAware:a=!1}=e;const l=Zs(),{camera:c,invalidate:u}=Gn();ct(i,c,T=>t(8,s=T));const h=new za,d=new mt,p=T=>T.type==="Mesh",g=new D,_=()=>s?(d.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),h.setFromProjectionMatrix(d),p(o)?h.intersectsObject(o):(o.getWorldPosition(g),h.containsPoint(g))):!0,m=th();ct(i,m,T=>t(7,r=T));let{inViewport:f=_()}=e;const b=async T=>{T?(r||await Kr(),l("viewportenter",o)):(r||await Kr(),l("viewportleave",o))},{start:M,stop:v,started:w}=eh(()=>{const T=_();f===void 0?(t(3,f=_()),b(f)):T!==f&&(b(T),t(3,f=T))},{autostart:a,debugFrameloopMessage:"ViewportAwareObject: tracking viewport visibility"});return ct(i,w,T=>t(6,n=T)),u("ViewportAwareObject"),i.$$set=T=>{"object"in T&&t(4,o=T.object),"viewportAware"in T&&t(5,a=T.viewportAware),"inViewport"in T&&t(3,f=T.inViewport)},i.$$.update=()=>{i.$$.dirty&96&&(a&&!n?M():!a&&n&&v())},[c,m,w,f,o,a,n]}class Ub extends At{constructor(e){super(),Tt(this,e,Ib,null,xt,{object:4,viewportAware:5,inViewport:3})}}function Nb(i){let e;const t=i[14].default,n=ni(t,i,i[18],null);return{c(){n&&n.c()},m(r,s){n&&n.m(r,s),e=!0},p(r,s){n&&n.p&&(!e||s&262144)&&ri(n,t,r,r[18],e?ii(t,r[18],s,null):si(r[18]),null)},i(r){e||(ge(n,r),e=!0)},o(r){we(n,r),e=!1},d(r){n&&n.d(r)}}}function Ob(i){let e,t;return e=new Va({props:{object:i[1],$$slots:{default:[Nb]},$$scope:{ctx:i}}}),{c(){ht(e.$$.fragment)},m(n,r){at(e,n,r),t=!0},p(n,r){const s={};r&2&&(s.object=n[1]),r&262144&&(s.$$scope={dirty:r,ctx:n}),e.$set(s)},i(n){t||(ge(e.$$.fragment,n),t=!0)},o(n){we(e.$$.fragment,n),t=!1},d(n){lt(e,n)}}}function zb(i){let e,t,n,r,s,o,a,l,c;e=new $f({props:{object:i[1]}}),n=new Db({props:{object:i[1],position:i[2],rotation:i[4],scale:i[3],lookAt:i[5]}}),s=new Ha({props:{object:i[1],dispose:i[7],$$slots:{default:[Ob]},$$scope:{ctx:i}}});function u(d){i[15](d)}let h={object:i[1],viewportAware:i[6]};return i[0]!==void 0&&(h.inViewport=i[0]),a=new Ub({props:h}),$n.push(()=>Ks(a,"inViewport",u)),a.$on("viewportenter",i[16]),a.$on("viewportleave",i[17]),{c(){ht(e.$$.fragment),t=xe(),ht(n.$$.fragment),r=xe(),ht(s.$$.fragment),o=xe(),ht(a.$$.fragment)},m(d,p){at(e,d,p),Ue(d,t,p),at(n,d,p),Ue(d,r,p),at(s,d,p),Ue(d,o,p),at(a,d,p),c=!0},p(d,[p]){const g={};p&2&&(g.object=d[1]),e.$set(g);const _={};p&2&&(_.object=d[1]),p&4&&(_.position=d[2]),p&16&&(_.rotation=d[4]),p&8&&(_.scale=d[3]),p&32&&(_.lookAt=d[5]),n.$set(_);const m={};p&2&&(m.object=d[1]),p&128&&(m.dispose=d[7]),p&262146&&(m.$$scope={dirty:p,ctx:d}),s.$set(m);const f={};p&2&&(f.object=d[1]),p&64&&(f.viewportAware=d[6]),!l&&p&1&&(l=!0,f.inViewport=d[0],Qs(()=>l=!1)),a.$set(f)},i(d){c||(ge(e.$$.fragment,d),ge(n.$$.fragment,d),ge(s.$$.fragment,d),ge(a.$$.fragment,d),c=!0)},o(d){we(e.$$.fragment,d),we(n.$$.fragment,d),we(s.$$.fragment,d),we(a.$$.fragment,d),c=!1},d(d){lt(e,d),d&&Re(t),lt(n,d),d&&Re(r),lt(s,d),d&&Re(o),lt(a,d)}}}function kb(i,e,t){let{$$slots:n={},$$scope:r}=e,{object:s}=e,{position:o=void 0}=e,{scale:a=void 0}=e,{rotation:l=void 0}=e,{lookAt:c=void 0}=e,{viewportAware:u=!1}=e,{inViewport:h=!1}=e,{castShadow:d=void 0}=e,{receiveShadow:p=void 0}=e,{frustumCulled:g=void 0}=e,{renderOrder:_=void 0}=e,{visible:m=void 0}=e,{dispose:f=void 0}=e,{userData:b=void 0}=e;const{invalidate:M}=Gn(),v=()=>s;function w(S){h=S,t(0,h)}function T(S){gr.call(this,i,S)}function E(S){gr.call(this,i,S)}return i.$$set=S=>{"object"in S&&t(1,s=S.object),"position"in S&&t(2,o=S.position),"scale"in S&&t(3,a=S.scale),"rotation"in S&&t(4,l=S.rotation),"lookAt"in S&&t(5,c=S.lookAt),"viewportAware"in S&&t(6,u=S.viewportAware),"inViewport"in S&&t(0,h=S.inViewport),"castShadow"in S&&t(8,d=S.castShadow),"receiveShadow"in S&&t(9,p=S.receiveShadow),"frustumCulled"in S&&t(10,g=S.frustumCulled),"renderOrder"in S&&t(11,_=S.renderOrder),"visible"in S&&t(12,m=S.visible),"dispose"in S&&t(7,f=S.dispose),"userData"in S&&t(13,b=S.userData),"$$scope"in S&&t(18,r=S.$$scope)},i.$$.update=()=>{i.$$.dirty&16128&&(m!==void 0&&(v().visible=m),d!==void 0&&(v().castShadow=d),p!==void 0&&(v().receiveShadow=p),g!==void 0&&(v().frustumCulled=g),_!==void 0&&(v().renderOrder=_),b!==void 0&&(v().userData={...v().userData,...b}),M("Object3DInstance: props changed"))},[h,s,o,a,l,c,u,f,d,p,g,_,m,b,n,w,T,E,r]}class Fb extends At{constructor(e){super(),Tt(this,e,kb,zb,xt,{object:1,position:2,scale:3,rotation:4,lookAt:5,viewportAware:6,inViewport:0,castShadow:8,receiveShadow:9,frustumCulled:10,renderOrder:11,visible:12,dispose:7,userData:13})}}function Bb(i){let e;const t=i[17].default,n=ni(t,i,i[21],null);return{c(){n&&n.c()},m(r,s){n&&n.m(r,s),e=!0},p(r,s){n&&n.p&&(!e||s&2097152)&&ri(n,t,r,r[21],e?ii(t,r[21],s,null):si(r[21]),null)},i(r){e||(ge(n,r),e=!0)},o(r){we(n,r),e=!1},d(r){n&&n.d(r)}}}function Gb(i){let e,t,n;function r(o){i[18](o)}let s={object:i[1],lookAt:i[5],castShadow:i[7],receiveShadow:i[8],frustumCulled:i[9],renderOrder:i[10],position:i[2],scale:i[3],rotation:i[4],viewportAware:i[6],visible:i[11],userData:i[12],dispose:i[13],$$slots:{default:[Bb]},$$scope:{ctx:i}};return i[0]!==void 0&&(s.inViewport=i[0]),e=new Fb({props:s}),$n.push(()=>Ks(e,"inViewport",r)),e.$on("viewportenter",i[19]),e.$on("viewportleave",i[20]),{c(){ht(e.$$.fragment)},m(o,a){at(e,o,a),n=!0},p(o,[a]){const l={};a&2&&(l.object=o[1]),a&32&&(l.lookAt=o[5]),a&128&&(l.castShadow=o[7]),a&256&&(l.receiveShadow=o[8]),a&512&&(l.frustumCulled=o[9]),a&1024&&(l.renderOrder=o[10]),a&4&&(l.position=o[2]),a&8&&(l.scale=o[3]),a&16&&(l.rotation=o[4]),a&64&&(l.viewportAware=o[6]),a&2048&&(l.visible=o[11]),a&4096&&(l.userData=o[12]),a&8192&&(l.dispose=o[13]),a&2097152&&(l.$$scope={dirty:a,ctx:o}),!t&&a&1&&(t=!0,l.inViewport=o[0],Qs(()=>t=!1)),e.$set(l)},i(o){n||(ge(e.$$.fragment,o),n=!0)},o(o){we(e.$$.fragment,o),n=!1},d(o){lt(e,o)}}}function Vb(i,e,t){let n,{$$slots:r={},$$scope:s}=e,{camera:o}=e,{position:a=void 0}=e,{scale:l=void 0}=e,{rotation:c=void 0}=e,{lookAt:u=void 0}=e,{viewportAware:h=!1}=e,{inViewport:d=!1}=e,{castShadow:p=void 0}=e,{receiveShadow:g=void 0}=e,{frustumCulled:_=void 0}=e,{renderOrder:m=void 0}=e,{visible:f=void 0}=e,{userData:b=void 0}=e,{dispose:M=void 0}=e,{useCamera:v=!1}=e;const w=ao(o);ct(i,w,x=>t(16,n=x));const{setCamera:T}=Jf();function E(x){d=x,t(0,d)}function S(x){gr.call(this,i,x)}function y(x){gr.call(this,i,x)}return i.$$set=x=>{"camera"in x&&t(1,o=x.camera),"position"in x&&t(2,a=x.position),"scale"in x&&t(3,l=x.scale),"rotation"in x&&t(4,c=x.rotation),"lookAt"in x&&t(5,u=x.lookAt),"viewportAware"in x&&t(6,h=x.viewportAware),"inViewport"in x&&t(0,d=x.inViewport),"castShadow"in x&&t(7,p=x.castShadow),"receiveShadow"in x&&t(8,g=x.receiveShadow),"frustumCulled"in x&&t(9,_=x.frustumCulled),"renderOrder"in x&&t(10,m=x.renderOrder),"visible"in x&&t(11,f=x.visible),"userData"in x&&t(12,b=x.userData),"dispose"in x&&t(13,M=x.dispose),"useCamera"in x&&t(15,v=x.useCamera),"$$scope"in x&&t(21,s=x.$$scope)},i.$$.update=()=>{i.$$.dirty&2&&w.set(o),i.$$.dirty&98304&&v&&T(n)},[d,o,a,l,c,u,h,p,g,_,m,f,b,M,w,v,n,r,E,S,y,s]}class Hb extends At{constructor(e){super(),Tt(this,e,Vb,Gb,xt,{camera:1,position:2,scale:3,rotation:4,lookAt:5,viewportAware:6,inViewport:0,castShadow:7,receiveShadow:8,frustumCulled:9,renderOrder:10,visible:11,userData:12,dispose:13,useCamera:15})}}function Wb(i){let e;const t=i[20].default,n=ni(t,i,i[24],null);return{c(){n&&n.c()},m(r,s){n&&n.m(r,s),e=!0},p(r,s){n&&n.p&&(!e||s&16777216)&&ri(n,t,r,r[24],e?ii(t,r[24],s,null):si(r[24]),null)},i(r){e||(ge(n,r),e=!0)},o(r){we(n,r),e=!1},d(r){n&&n.d(r)}}}function jb(i){let e,t,n;function r(o){i[21](o)}let s={camera:i[0],position:i[2],scale:i[3],rotation:i[4],castShadow:i[6],receiveShadow:i[7],frustumCulled:i[8],renderOrder:i[9],visible:i[10],userData:i[11],dispose:i[12],viewportAware:i[13],lookAt:i[5],useCamera:i[14],$$slots:{default:[Wb]},$$scope:{ctx:i}};return i[1]!==void 0&&(s.inViewport=i[1]),e=new Hb({props:s}),$n.push(()=>Ks(e,"inViewport",r)),e.$on("viewportenter",i[22]),e.$on("viewportleave",i[23]),{c(){ht(e.$$.fragment)},m(o,a){at(e,o,a),n=!0},p(o,[a]){const l={};a&1&&(l.camera=o[0]),a&4&&(l.position=o[2]),a&8&&(l.scale=o[3]),a&16&&(l.rotation=o[4]),a&64&&(l.castShadow=o[6]),a&128&&(l.receiveShadow=o[7]),a&256&&(l.frustumCulled=o[8]),a&512&&(l.renderOrder=o[9]),a&1024&&(l.visible=o[10]),a&2048&&(l.userData=o[11]),a&4096&&(l.dispose=o[12]),a&8192&&(l.viewportAware=o[13]),a&32&&(l.lookAt=o[5]),a&16384&&(l.useCamera=o[14]),a&16777216&&(l.$$scope={dirty:a,ctx:o}),!t&&a&2&&(t=!0,l.inViewport=o[1],Qs(()=>t=!1)),e.$set(l)},i(o){n||(ge(e.$$.fragment,o),n=!0)},o(o){we(e.$$.fragment,o),n=!1},d(o){lt(e,o)}}}function Xb(i,e,t){let n,{$$slots:r={},$$scope:s}=e,{position:o=void 0}=e,{scale:a=void 0}=e,{rotation:l=void 0}=e,{lookAt:c=void 0}=e,{castShadow:u=void 0}=e,{receiveShadow:h=void 0}=e,{frustumCulled:d=void 0}=e,{renderOrder:p=void 0}=e,{visible:g=void 0}=e,{userData:_=void 0}=e,{dispose:m=void 0}=e,{viewportAware:f=!1}=e,{inViewport:b=!1}=e,{useCamera:M=!0}=e,{near:v=void 0}=e,{far:w=void 0}=e,{fov:T=void 0}=e;const{size:E,invalidate:S}=Gn();ct(i,E,P=>t(19,n=P));const y=new ln(T,n.width/n.height,v,w);function x(P){b=P,t(1,b)}function O(P){gr.call(this,i,P)}function I(P){gr.call(this,i,P)}return i.$$set=P=>{"position"in P&&t(2,o=P.position),"scale"in P&&t(3,a=P.scale),"rotation"in P&&t(4,l=P.rotation),"lookAt"in P&&t(5,c=P.lookAt),"castShadow"in P&&t(6,u=P.castShadow),"receiveShadow"in P&&t(7,h=P.receiveShadow),"frustumCulled"in P&&t(8,d=P.frustumCulled),"renderOrder"in P&&t(9,p=P.renderOrder),"visible"in P&&t(10,g=P.visible),"userData"in P&&t(11,_=P.userData),"dispose"in P&&t(12,m=P.dispose),"viewportAware"in P&&t(13,f=P.viewportAware),"inViewport"in P&&t(1,b=P.inViewport),"useCamera"in P&&t(14,M=P.useCamera),"near"in P&&t(16,v=P.near),"far"in P&&t(17,w=P.far),"fov"in P&&t(18,T=P.fov),"$$scope"in P&&t(24,s=P.$$scope)},i.$$.update=()=>{i.$$.dirty&524289&&(t(0,y.aspect=n.width/n.height,y),y.updateProjectionMatrix(),S("PerspectiveCamera: aspect changed")),i.$$.dirty&458753&&(v!==void 0&&t(0,y.near=v,y),w!==void 0&&t(0,y.far=w,y),T!==void 0&&t(0,y.fov=T,y),y.updateProjectionMatrix(),S("PerspectiveCamera: props changed"))},[y,b,o,a,l,c,u,h,d,p,g,_,m,f,M,E,v,w,T,n,r,x,O,I,s]}class qb extends At{constructor(e){super(),Tt(this,e,Xb,jb,xt,{position:2,scale:3,rotation:4,lookAt:5,castShadow:6,receiveShadow:7,frustumCulled:8,renderOrder:9,visible:10,userData:11,dispose:12,viewportAware:13,inViewport:1,useCamera:14,near:16,far:17,fov:18,camera:0})}get camera(){return this.$$.ctx[0]}}const Gc=[],Yb=(i,e)=>{const t=Gc.find(r=>r instanceof i);if(t)return t;const n=e();return Gc.push(n),n},Ci=new Yf,en=new D,hi=new D,ot=new Zt,Vc={X:new D(1,0,0),Y:new D(0,1,0),Z:new D(0,0,1)},ea={type:"change"},Hc={type:"mouseDown"},Wc={type:"mouseUp",mode:null},jc={type:"objectChange"};class Zb extends Et{constructor(e,t){super(),t===void 0&&(console.warn('THREE.TransformControls: The second parameter "domElement" is now mandatory.'),t=document),this.isTransformControls=!0,this.visible=!1,this.domElement=t,this.domElement.style.touchAction="none";const n=new tx;this._gizmo=n,this.add(n);const r=new nx;this._plane=r,this.add(r);const s=this;function o(b,M){let v=M;Object.defineProperty(s,b,{get:function(){return v!==void 0?v:M},set:function(w){v!==w&&(v=w,r[b]=w,n[b]=w,s.dispatchEvent({type:b+"-changed",value:w}),s.dispatchEvent(ea))}}),s[b]=M,r[b]=M,n[b]=M}o("camera",e),o("object",void 0),o("enabled",!0),o("axis",null),o("mode","translate"),o("translationSnap",null),o("rotationSnap",null),o("scaleSnap",null),o("space","world"),o("size",1),o("dragging",!1),o("showX",!0),o("showY",!0),o("showZ",!0);const a=new D,l=new D,c=new Zt,u=new Zt,h=new D,d=new Zt,p=new D,g=new D,_=new D,m=0,f=new D;o("worldPosition",a),o("worldPositionStart",l),o("worldQuaternion",c),o("worldQuaternionStart",u),o("cameraPosition",h),o("cameraQuaternion",d),o("pointStart",p),o("pointEnd",g),o("rotationAxis",_),o("rotationAngle",m),o("eye",f),this._offset=new D,this._startNorm=new D,this._endNorm=new D,this._cameraScale=new D,this._parentPosition=new D,this._parentQuaternion=new Zt,this._parentQuaternionInv=new Zt,this._parentScale=new D,this._worldScaleStart=new D,this._worldQuaternionInv=new Zt,this._worldScale=new D,this._positionStart=new D,this._quaternionStart=new Zt,this._scaleStart=new D,this._getPointer=Qb.bind(this),this._onPointerDown=Jb.bind(this),this._onPointerHover=Kb.bind(this),this._onPointerMove=$b.bind(this),this._onPointerUp=ex.bind(this),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp)}updateMatrixWorld(){this.object!==void 0&&(this.object.updateMatrixWorld(),this.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):this.object.parent.matrixWorld.decompose(this._parentPosition,this._parentQuaternion,this._parentScale),this.object.matrixWorld.decompose(this.worldPosition,this.worldQuaternion,this._worldScale),this._parentQuaternionInv.copy(this._parentQuaternion).invert(),this._worldQuaternionInv.copy(this.worldQuaternion).invert()),this.camera.updateMatrixWorld(),this.camera.matrixWorld.decompose(this.cameraPosition,this.cameraQuaternion,this._cameraScale),this.camera.isOrthographicCamera?this.camera.getWorldDirection(this.eye).negate():this.eye.copy(this.cameraPosition).sub(this.worldPosition).normalize(),super.updateMatrixWorld(this)}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;Ci.setFromCamera(e,this.camera);const t=ta(this._gizmo.picker[this.mode],Ci);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e.button!==0)&&this.axis!==null){Ci.setFromCamera(e,this.camera);const t=ta(this._plane,Ci,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,Hc.mode=this.mode,this.dispatchEvent(Hc)}}pointerMove(e){const t=this.axis,n=this.mode,r=this.object;let s=this.space;if(n==="scale"?s="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(s="world"),r===void 0||t===null||this.dragging===!1||e.button!==-1)return;Ci.setFromCamera(e,this.camera);const o=ta(this._plane,Ci,!0);if(!!o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),n==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),s==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),r.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(s==="local"&&(r.position.applyQuaternion(ot.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(r.position.x=Math.round(r.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(r.position.y=Math.round(r.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(r.position.z=Math.round(r.position.z/this.translationSnap)*this.translationSnap),r.position.applyQuaternion(this._quaternionStart)),s==="world"&&(r.parent&&r.position.add(en.setFromMatrixPosition(r.parent.matrixWorld)),t.search("X")!==-1&&(r.position.x=Math.round(r.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(r.position.y=Math.round(r.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(r.position.z=Math.round(r.position.z/this.translationSnap)*this.translationSnap),r.parent&&r.position.sub(en.setFromMatrixPosition(r.parent.matrixWorld))));else if(n==="scale"){if(t.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),hi.set(a,a,a)}else en.copy(this.pointStart),hi.copy(this.pointEnd),en.applyQuaternion(this._worldQuaternionInv),hi.applyQuaternion(this._worldQuaternionInv),hi.divide(en),t.search("X")===-1&&(hi.x=1),t.search("Y")===-1&&(hi.y=1),t.search("Z")===-1&&(hi.z=1);r.scale.copy(this._scaleStart).multiply(hi),this.scaleSnap&&(t.search("X")!==-1&&(r.scale.x=Math.round(r.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(r.scale.y=Math.round(r.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(r.scale.z=Math.round(r.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(n==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const a=20/this.worldPosition.distanceTo(en.setFromMatrixPosition(this.camera.matrixWorld));t==="E"?(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1):t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(en.copy(this.rotationAxis).cross(this.eye))*a):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(Vc[t]),en.copy(Vc[t]),s==="local"&&en.applyQuaternion(this.worldQuaternion),this.rotationAngle=this._offset.dot(en.cross(this.eye).normalize())*a),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),s==="local"&&t!=="E"&&t!=="XYZE"?(r.quaternion.copy(this._quaternionStart),r.quaternion.multiply(ot.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),r.quaternion.copy(ot.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),r.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(ea),this.dispatchEvent(jc)}}pointerUp(e){e.button===0&&(this.dragging&&this.axis!==null&&(Wc.mode=this.mode,this.dispatchEvent(Wc)),this.dragging=!1,this.axis=null)}dispose(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}attach(e){return this.object=e,this.visible=!0,this}detach(){return this.object=void 0,this.visible=!1,this.axis=null,this}reset(){!this.enabled||this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(ea),this.dispatchEvent(jc),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Ci}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}}function Qb(i){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:i.button};{const e=this.domElement.getBoundingClientRect();return{x:(i.clientX-e.left)/e.width*2-1,y:-(i.clientY-e.top)/e.height*2+1,button:i.button}}}function Kb(i){if(!!this.enabled)switch(i.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(i));break}}function Jb(i){!this.enabled||(document.pointerLockElement||this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(i)),this.pointerDown(this._getPointer(i)))}function $b(i){!this.enabled||this.pointerMove(this._getPointer(i))}function ex(i){!this.enabled||(this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(i)))}function ta(i,e,t){const n=e.intersectObject(i,!0);for(let r=0;r<n.length;r++)if(n[r].object.visible||t)return n[r];return!1}const Ns=new Fi,et=new D(0,1,0),Xc=new D(0,0,0),qc=new mt,Os=new Zt,Bs=new Zt,Cn=new D,Yc=new mt,Wr=new D(1,0,0),Ri=new D(0,1,0),jr=new D(0,0,1),zs=new D,Fr=new D,Br=new D;class tx extends Et{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const e=new no({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new Wf({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),n=e.clone();n.opacity=.15;const r=t.clone();r.opacity=.5;const s=e.clone();s.color.setHex(16711680);const o=e.clone();o.color.setHex(65280);const a=e.clone();a.color.setHex(255);const l=e.clone();l.color.setHex(16711680),l.opacity=.5;const c=e.clone();c.color.setHex(65280),c.opacity=.5;const u=e.clone();u.color.setHex(255),u.opacity=.5;const h=e.clone();h.opacity=.25;const d=e.clone();d.color.setHex(16776960),d.opacity=.25,e.clone().color.setHex(16776960);const g=e.clone();g.color.setHex(7895160);const _=new Vt(0,.04,.1,12);_.translate(0,.05,0);const m=new vt(.08,.08,.08);m.translate(0,.04,0);const f=new Kt;f.setAttribute("position",new ut([0,0,0,1,0,0],3));const b=new Vt(.0075,.0075,.5,3);b.translate(0,.25,0);function M(F,Q){const L=new Ii(F,.0075,3,64,Q*Math.PI*2);return L.rotateY(Math.PI/2),L.rotateX(Math.PI/2),L}function v(){const F=new Kt;return F.setAttribute("position",new ut([0,0,0,1,1,1],3)),F}const w={X:[[new ue(_,s),[.5,0,0],[0,0,-Math.PI/2]],[new ue(_,s),[-.5,0,0],[0,0,Math.PI/2]],[new ue(b,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new ue(_,o),[0,.5,0]],[new ue(_,o),[0,-.5,0],[Math.PI,0,0]],[new ue(b,o)]],Z:[[new ue(_,a),[0,0,.5],[Math.PI/2,0,0]],[new ue(_,a),[0,0,-.5],[-Math.PI/2,0,0]],[new ue(b,a),null,[Math.PI/2,0,0]]],XYZ:[[new ue(new ur(.1,0),h.clone()),[0,0,0]]],XY:[[new ue(new vt(.15,.15,.01),u.clone()),[.15,.15,0]]],YZ:[[new ue(new vt(.15,.15,.01),l.clone()),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ue(new vt(.15,.15,.01),c.clone()),[.15,0,.15],[-Math.PI/2,0,0]]]},T={X:[[new ue(new Vt(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new ue(new Vt(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ue(new Vt(.2,0,.6,4),n),[0,.3,0]],[new ue(new Vt(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ue(new Vt(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new ue(new Vt(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new ue(new ur(.2,0),n)]],XY:[[new ue(new vt(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new ue(new vt(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ue(new vt(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]]},E={START:[[new ue(new ur(.01,2),r),null,null,null,"helper"]],END:[[new ue(new ur(.01,2),r),null,null,null,"helper"]],DELTA:[[new fi(v(),r),null,null,null,"helper"]],X:[[new fi(f,r.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new fi(f,r.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new fi(f,r.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},S={XYZE:[[new ue(M(.5,1),g),null,[0,Math.PI/2,0]]],X:[[new ue(M(.5,.5),s)]],Y:[[new ue(M(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new ue(M(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new ue(M(.75,1),d),null,[0,Math.PI/2,0]]]},y={AXIS:[[new fi(f,r.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]]},x={XYZE:[[new ue(new Ba(.25,10,8),n)]],X:[[new ue(new Ii(.5,.1,4,24),n),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new ue(new Ii(.5,.1,4,24),n),[0,0,0],[Math.PI/2,0,0]]],Z:[[new ue(new Ii(.5,.1,4,24),n),[0,0,0],[0,0,-Math.PI/2]]],E:[[new ue(new Ii(.75,.1,2,24),n)]]},O={X:[[new ue(m,s),[.5,0,0],[0,0,-Math.PI/2]],[new ue(b,s),[0,0,0],[0,0,-Math.PI/2]],[new ue(m,s),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new ue(m,o),[0,.5,0]],[new ue(b,o)],[new ue(m,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new ue(m,a),[0,0,.5],[Math.PI/2,0,0]],[new ue(b,a),[0,0,0],[Math.PI/2,0,0]],[new ue(m,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new ue(new vt(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new ue(new vt(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ue(new vt(.15,.15,.01),c),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ue(new vt(.1,.1,.1),h.clone())]]},I={X:[[new ue(new Vt(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new ue(new Vt(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ue(new Vt(.2,0,.6,4),n),[0,.3,0]],[new ue(new Vt(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ue(new Vt(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new ue(new Vt(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new ue(new vt(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new ue(new vt(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ue(new vt(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ue(new vt(.2,.2,.2),n),[0,0,0]]]},P={X:[[new fi(f,r.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new fi(f,r.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new fi(f,r.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function N(F){const Q=new Et;for(const L in F)for(let G=F[L].length;G--;){const W=F[L][G][0].clone(),X=F[L][G][1],de=F[L][G][2],ne=F[L][G][3],V=F[L][G][4];W.name=L,W.tag=V,X&&W.position.set(X[0],X[1],X[2]),de&&W.rotation.set(de[0],de[1],de[2]),ne&&W.scale.set(ne[0],ne[1],ne[2]),W.updateMatrix();const J=W.geometry.clone();J.applyMatrix4(W.matrix),W.geometry=J,W.renderOrder=1/0,W.position.set(0,0,0),W.rotation.set(0,0,0),W.scale.set(1,1,1),Q.add(W)}return Q}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=N(w)),this.add(this.gizmo.rotate=N(S)),this.add(this.gizmo.scale=N(O)),this.add(this.picker.translate=N(T)),this.add(this.picker.rotate=N(x)),this.add(this.picker.scale=N(I)),this.add(this.helper.translate=N(E)),this.add(this.helper.rotate=N(y)),this.add(this.helper.scale=N(P)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){const n=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:Bs;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let r=[];r=r.concat(this.picker[this.mode].children),r=r.concat(this.gizmo[this.mode].children),r=r.concat(this.helper[this.mode].children);for(let s=0;s<r.length;s++){const o=r[s];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(ot.setFromEuler(Ns.set(0,0,0)),o.quaternion.copy(n).multiply(ot),Math.abs(et.copy(Wr).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(ot.setFromEuler(Ns.set(0,0,Math.PI/2)),o.quaternion.copy(n).multiply(ot),Math.abs(et.copy(Ri).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(ot.setFromEuler(Ns.set(0,Math.PI/2,0)),o.quaternion.copy(n).multiply(ot),Math.abs(et.copy(jr).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(ot.setFromEuler(Ns.set(0,Math.PI/2,0)),et.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(qc.lookAt(Xc,et,Ri)),o.quaternion.multiply(ot),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),en.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),en.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(en),o.visible=this.dragging):(o.quaternion.copy(n),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(n),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(et.copy(Wr).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(et.copy(Ri).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(et.copy(jr).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(et.copy(jr).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(et.copy(Wr).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(et.copy(Ri).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(Os.copy(n),et.copy(this.eye).applyQuaternion(ot.copy(n).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(qc.lookAt(this.eye,Xc,Ri)),o.name==="X"&&(ot.setFromAxisAngle(Wr,Math.atan2(-et.y,et.z)),ot.multiplyQuaternions(Os,ot),o.quaternion.copy(ot)),o.name==="Y"&&(ot.setFromAxisAngle(Ri,Math.atan2(et.x,et.z)),ot.multiplyQuaternions(Os,ot),o.quaternion.copy(ot)),o.name==="Z"&&(ot.setFromAxisAngle(jr,Math.atan2(et.y,et.x)),ot.multiplyQuaternions(Os,ot),o.quaternion.copy(ot))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis||this.axis.split("").some(function(l){return o.name===l}))&&(o.material.color.setHex(16776960),o.material.opacity=1)}super.updateMatrixWorld(e)}}class nx extends ue{constructor(){super(new io(1e5,1e5,2,2),new no({visible:!1,wireframe:!0,side:Rn,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),zs.copy(Wr).applyQuaternion(t==="local"?this.worldQuaternion:Bs),Fr.copy(Ri).applyQuaternion(t==="local"?this.worldQuaternion:Bs),Br.copy(jr).applyQuaternion(t==="local"?this.worldQuaternion:Bs),et.copy(Fr),this.mode){case"translate":case"scale":switch(this.axis){case"X":et.copy(this.eye).cross(zs),Cn.copy(zs).cross(et);break;case"Y":et.copy(this.eye).cross(Fr),Cn.copy(Fr).cross(et);break;case"Z":et.copy(this.eye).cross(Br),Cn.copy(Br).cross(et);break;case"XY":Cn.copy(Br);break;case"YZ":Cn.copy(zs);break;case"XZ":et.copy(Br),Cn.copy(Fr);break;case"XYZ":case"E":Cn.set(0,0,0);break}break;case"rotate":default:Cn.set(0,0,0)}Cn.length()===0?this.quaternion.copy(this.cameraQuaternion):(Yc.lookAt(en.set(0,0,0),Cn,et),this.quaternion.setFromRotationMatrix(Yc)),super.updateMatrixWorld(e)}}function ix(i){let e,t,n,r;return e=new Ha({props:{dispose:i[0],object:i[1]}}),n=new $f({props:{object:i[1]}}),{c(){ht(e.$$.fragment),t=xe(),ht(n.$$.fragment)},m(s,o){at(e,s,o),Ue(s,t,o),at(n,s,o),r=!0},p(s,[o]){const a={};o&1&&(a.dispose=s[0]),o&2&&(a.object=s[1]),e.$set(a);const l={};o&2&&(l.object=s[1]),n.$set(l)},i(s){r||(ge(e.$$.fragment,s),ge(n.$$.fragment,s),r=!0)},o(s){we(e.$$.fragment,s),we(n.$$.fragment,s),r=!1},d(s){lt(e,s),s&&Re(t),lt(n,s)}}}function rx(i,e,t){let n,r,{autoPauseOrbitControls:s=!0}=e,{mode:o=void 0}=e,{axis:a=null}=e,{dragging:l=!1}=e,{enabled:c=void 0}=e,{translationSnap:u=void 0}=e,{scaleSnap:h=void 0}=e,{rotationSnap:d=void 0}=e,{showX:p=void 0}=e,{showY:g=void 0}=e,{showZ:_=void 0}=e,{size:m=void 0}=e,{space:f=void 0}=e,{dispose:b=void 0}=e;const{camera:M,renderer:v,invalidate:w,scene:T}=Gn();ct(i,M,L=>t(20,r=L));const E=Kf();if(ct(i,E,L=>t(19,n=L)),!n)throw new Error("TransformControls: parent not defined. Is this component a child of <Canvas>?");const S=Zs(),y=()=>{if(!!r)return Dn(r).orbitControls};let x;const O=()=>{if(x!==void 0){const L=y();L&&(L.enabled=x),x=void 0}};st(O);const I={change:L=>{var G,W;n&&((W=(G=Dn(n)).onTransform)==null||W.call(G)),w("TransformControls: change event"),S("change",L)},"camera-changed":L=>S("camera-changed",L),"object-changed":L=>S("object-changed",L),"enabled-changed":L=>S("enabled-changed",L),"axis-changed":L=>{t(4,a=L.value),S("axis-changed",L)},"mode-changed":L=>S("mode-changed",L),"translationSnap-changed":L=>S("translationSnap-changed",L),"rotationSnap-changed":L=>S("rotationSnap-changed",L),"scaleSnap-changed":L=>S("scaleSnap-changed",L),"space-changed":L=>S("space-changed",L),"size-changed":L=>S("size-changed",L),"dragging-changed":L=>{t(5,l=L.value);e:if(s){const G=y();if(!G)break e;const W=!L.value;if(G.enabled===W)break e;L.value&&(x=G.enabled),G.enabled=W}S("dragging-changed",L)},"showX-changed":L=>S("showX-changed",L),"showY-changed":L=>S("showY-changed",L),"showZ-changed":L=>S("showZ-changed",L),"worldPosition-changed":L=>S("worldPosition-changed",L),"worldPositionStart-changed":L=>S("worldPositionStart-changed",L),"worldQuaternion-changed":L=>S("worldQuaternion-changed",L),"worldQuaternionStart-changed":L=>S("worldQuaternionStart-changed",L),"cameraPosition-changed":L=>S("cameraPosition-changed",L),"cameraQuaternion-changed":L=>S("cameraQuaternion-changed",L),"pointStart-changed":L=>S("pointStart-changed",L),"pointEnd-changed":L=>S("pointEnd-changed",L),"rotationAxis-changed":L=>S("rotationAxis-changed",L),"rotationAngle-changed":L=>S("rotationAngle-changed",L),"eye-changed":L=>S("eye-changed",L),mouseDown:()=>S("mouseDown"),mouseUp:()=>S("mouseUp"),objectChange:()=>S("objectChange")};if(!v)throw new Error("TransformControls: renderer is undefined, is this component a child of <Canvas>?");const P=new Zb(r,v.domElement),N=()=>P.reset();P.attach(n);const F=()=>{Object.entries(I).forEach(([L,G])=>{P.addEventListener(L,G)})},Q=()=>{Object.entries(I).forEach(([L,G])=>{P.removeEventListener(L,G)})};return F(),T.add(P),st(()=>{P.detach(),T.remove(P),Q()}),i.$$set=L=>{"autoPauseOrbitControls"in L&&t(6,s=L.autoPauseOrbitControls),"mode"in L&&t(7,o=L.mode),"axis"in L&&t(4,a=L.axis),"dragging"in L&&t(5,l=L.dragging),"enabled"in L&&t(8,c=L.enabled),"translationSnap"in L&&t(9,u=L.translationSnap),"scaleSnap"in L&&t(10,h=L.scaleSnap),"rotationSnap"in L&&t(11,d=L.rotationSnap),"showX"in L&&t(12,p=L.showX),"showY"in L&&t(13,g=L.showY),"showZ"in L&&t(14,_=L.showZ),"size"in L&&t(15,m=L.size),"space"in L&&t(16,f=L.space),"dispose"in L&&t(0,b=L.dispose)},i.$$.update=()=>{i.$$.dirty&64&&(s||O()),i.$$.dirty&256&&c!==void 0&&t(1,P.enabled=c,P),i.$$.dirty&4096&&p!==void 0&&t(1,P.showX=p,P),i.$$.dirty&8192&&g!==void 0&&t(1,P.showY=g,P),i.$$.dirty&16384&&_!==void 0&&t(1,P.showZ=_,P),i.$$.dirty&130&&o!==void 0&&P.setMode(o),i.$$.dirty&514&&u!==void 0&&P.setTranslationSnap(u),i.$$.dirty&1026&&h!==void 0&&P.setScaleSnap(h),i.$$.dirty&2050&&d!==void 0&&P.setRotationSnap(d),i.$$.dirty&32770&&m!==void 0&&P.setSize(m),i.$$.dirty&65538&&f!==void 0&&P.setSpace(f)},[b,P,M,E,a,l,s,o,c,u,h,d,p,g,_,m,f,N]}class sx extends At{constructor(e){super(),Tt(this,e,rx,ix,xt,{autoPauseOrbitControls:6,mode:7,axis:4,dragging:5,enabled:8,translationSnap:9,scaleSnap:10,rotationSnap:11,showX:12,showY:13,showZ:14,size:15,space:16,dispose:0,reset:17})}get reset(){return this.$$.ctx[17]}}const nh=new Et;nh.scale.set(0,0,0);nh.matrix;new mt().fromArray(new Array(16).fill(0));new Ke(16777215);const ih=(i,e)=>{if(e.includes(".")){const t=e.split("."),n=t.pop();for(let r=0;r<t.length;r+=1)i=i[t[r]];return{target:i,key:n}}else return{target:i,key:e}},na=Symbol("initialValueBeforeAttach"),ox=()=>{const{invalidate:i}=Gn();let e=!1,t=na,n,r,s;const o=(l,c,u)=>{if(a(),!u){const h=l;((h==null?void 0:h.isMaterial)||!1)&&(u="material"),((h==null?void 0:h.isBufferGeometry)||(h==null?void 0:h.isGeometry)||!1)&&(u="geometry")}if(!!u){if(typeof u=="function")n=u(c,l);else{const{target:h,key:d}=ih(c,u);t=h[d],h[d]=l,r=h,s=d}e=!0,i()}},a=()=>{!e||(n?(n(),n=void 0):r&&s&&t!==na&&(r[s]=t,t=na,r=void 0,s=void 0),e=!1,i())};return st(()=>{a()}),{update:o}},ax=i=>i&&i.isCamera,rh=i=>i&&i.isOrthographicCamera,sh=i=>i&&i.isPerspectiveCamera,lx=i=>sh(i)||rh(i),cx=()=>{const{invalidate:i,size:e}=Gn(),{setCamera:t}=Jf();let n,r;st(()=>{r==null||r()});const s=l=>{!n||(rh(n)?(n.left=l.width/-2,n.right=l.width/2,n.top=l.height/2,n.bottom=l.height/-2,n.updateProjectionMatrix(),n.updateMatrixWorld(),i()):sh(n)&&(n.aspect=l.width/l.height,n.updateProjectionMatrix(),n.updateMatrixWorld(),i()))};return{update:(l,c)=>{if(r==null||r(),c||!lx(l)){n=void 0;return}n=l,r=e.subscribe(s)},makeDefaultCamera:(l,c)=>{!ax(l)||!c||(t(l),i())}}},Zc=i=>!!(i!=null&&i.addEventListener),ux=()=>{const i=Zs(),e=Sr(),t=d=>{d!=null&&d.type&&i(d.type,d)},n=(d,p)=>{Zc(d)&&p.forEach(g=>{d.removeEventListener(g,t)})},r=(d,p)=>{Zc(d)&&p.forEach(g=>{d.addEventListener(g,t)})};let s=[],o;const a=bt([]),l=a.subscribe(d=>{n(o,s),r(o,d),s=d});st(l);const c=bt(),u=c.subscribe(d=>{n(o,s),r(d,s),o=d});return st(u),st(()=>{n(o,s)}),wr(()=>{a.set(Object.keys(e.$$.callbacks))}),{updateRef:d=>{c.set(d)}}},fx=["$$scope","$$slots","type","args","attach","instance"],hx=["fov","aspect","near","far","left","right","top","bottom","zoom"],dx=i=>typeof i=="string"||typeof i=="number"||typeof i=="boolean"||typeof i=="undefined"||i===null,px=()=>{const{invalidate:i}=Gn(),e=new Map,t=(r,s,o,a)=>{var u,h;if(dx(o)){const d=e.get(s);if(d&&d.instance===r&&d.value===o)return;e.set(s,{instance:r,value:o})}const{key:l,target:c}=ih(r,s);if(!Array.isArray(o)&&typeof o=="number"&&typeof((u=c[l])==null?void 0:u.setScalar)=="function")c[l].setScalar(o);else if(typeof((h=c[l])==null?void 0:h.set)=="function")Array.isArray(o)?c[l].set(...o):c[l].set(o);else{if(c[l]=o,a.manualCamera)return;hx.includes(l)&&(c.isPerspectiveCamera||c.isOrthographicCamera)&&c.updateProjectionMatrix()}};return{updateProps:(r,s,o)=>{for(const a in s)fx.includes(a)||t(r,a,s[a],o),i()}}},mx=i=>({ref:i&1}),Qc=i=>({ref:i[0]}),gx=i=>({ref:i&1}),Kc=i=>({ref:i[0]});function Jc(i){let e,t;return e=new Ha({props:{object:i[0],dispose:i[1]}}),{c(){ht(e.$$.fragment)},m(n,r){at(e,n,r),t=!0},p(n,r){const s={};r&1&&(s.object=n[0]),r&2&&(s.dispose=n[1]),e.$set(s)},i(n){t||(ge(e.$$.fragment,n),t=!0)},o(n){we(e.$$.fragment,n),t=!1},d(n){lt(e,n)}}}function _x(i){let e;const t=i[12].default,n=ni(t,i,i[13],Qc);return{c(){n&&n.c()},m(r,s){n&&n.m(r,s),e=!0},p(r,s){n&&n.p&&(!e||s&8193)&&ri(n,t,r,r[13],e?ii(t,r[13],s,mx):si(r[13]),Qc)},i(r){e||(ge(n,r),e=!0)},o(r){we(n,r),e=!1},d(r){n&&n.d(r)}}}function vx(i){let e,t;return e=new Va({props:{object:i[0],$$slots:{default:[bx]},$$scope:{ctx:i}}}),{c(){ht(e.$$.fragment)},m(n,r){at(e,n,r),t=!0},p(n,r){const s={};r&1&&(s.object=n[0]),r&8193&&(s.$$scope={dirty:r,ctx:n}),e.$set(s)},i(n){t||(ge(e.$$.fragment,n),t=!0)},o(n){we(e.$$.fragment,n),t=!1},d(n){lt(e,n)}}}function bx(i){let e;const t=i[12].default,n=ni(t,i,i[13],Kc);return{c(){n&&n.c()},m(r,s){n&&n.m(r,s),e=!0},p(r,s){n&&n.p&&(!e||s&8193)&&ri(n,t,r,r[13],e?ii(t,r[13],s,gx):si(r[13]),Kc)},i(r){e||(ge(n,r),e=!0)},o(r){we(n,r),e=!1},d(r){n&&n.d(r)}}}function xx(i){let e=i[4](i[0]),t,n,r,s,o,a,l=e&&Jc(i);const c=[vx,_x],u=[];function h(d,p){return p&1&&(n=null),n==null&&(n=!!d[3](d[0])),n?0:1}return r=h(i,-1),s=u[r]=c[r](i),{c(){l&&l.c(),t=xe(),s.c(),o=bi()},m(d,p){l&&l.m(d,p),Ue(d,t,p),u[r].m(d,p),Ue(d,o,p),a=!0},p(d,[p]){p&1&&(e=d[4](d[0])),e?l?(l.p(d,p),p&1&&ge(l,1)):(l=Jc(d),l.c(),ge(l,1),l.m(t.parentNode,t)):l&&(zn(),we(l,1,1,()=>{l=null}),kn());let g=r;r=h(d,p),r===g?u[r].p(d,p):(zn(),we(u[g],1,1,()=>{u[g]=null}),kn(),s=u[r],s?s.p(d,p):(s=u[r]=c[r](d),s.c()),ge(s,1),s.m(o.parentNode,o))},i(d){a||(ge(l),ge(s),a=!0)},o(d){we(l),we(s),a=!1},d(d){l&&l.d(d),d&&Re(t),u[r].d(d),d&&Re(o)}}}function Mx(i,e,t){const n=["type","args","attach","manual","makeDefault","dispose","ref"];let r=Ya(e,n),s,{$$slots:o={},$$scope:a}=e,{type:l}=e,{args:c=void 0}=e,{attach:u=void 0}=e,{manual:h=void 0}=e,{makeDefault:d=void 0}=e,{dispose:p=void 0}=e;const g=On("threlte-hierarchical-parent-context");ct(i,g,x=>t(11,s=x));const _=x=>typeof x=="function"&&/^\s*class\s+/.test(x.toString()),m=x=>Array.isArray(x);let{ref:f=_(l)&&m(c)?new l(...c):_(l)?new l:l}=e,b=!1;const M=bt(f);xn("threlte-hierarchical-parent-context",M);const v=px(),w=cx(),T=ox(),E=ux(),S=x=>!!x.isObject3D,y=x=>x.dispose!==void 0;return i.$$set=x=>{e=sa(sa({},e),dh(x)),t(21,r=Ya(e,n)),"type"in x&&t(5,l=x.type),"args"in x&&t(6,c=x.args),"attach"in x&&t(7,u=x.attach),"manual"in x&&t(8,h=x.manual),"makeDefault"in x&&t(9,d=x.makeDefault),"dispose"in x&&t(1,p=x.dispose),"ref"in x&&t(0,f=x.ref),"$$scope"in x&&t(13,a=x.$$scope)},i.$$.update=()=>{i.$$.dirty&1120&&(b?t(0,f=_(l)&&m(c)?new l(...c):_(l)?new l:l):t(10,b=!0)),i.$$.dirty&1&&M.set(f),v.updateProps(f,r,{manualCamera:h}),i.$$.dirty&257&&w.update(f,h),i.$$.dirty&513&&w.makeDefaultCamera(f,d),i.$$.dirty&2177&&T.update(f,s,u),i.$$.dirty&1&&E.updateRef(f)},[f,p,g,S,y,l,c,u,h,d,b,s,o,a]}class yx extends At{constructor(e){super(),Tt(this,e,Mx,xx,xt,{type:5,args:6,attach:7,manual:8,makeDefault:9,dispose:1,ref:0})}}function Sx(i){return console.error("The component <T> can only be used in conjunction with the custom preprocessor."),[]}class $c extends At{constructor(e){super(),Tt(this,e,Sx,null,xt,{})}}new Proxy($c,{get(i,e){return i[e]||$c}});Yb(Rc,()=>new Rc(jf));function ia(i){return{x:i.x,y:i.z,z:-i.y}}function eu(i){return{x:i.x,y:-i.z,z:i.y}}function ra(i,e,t){const n=i.getContext("2d");if(!n)throw new Error("Failed to get 2D context.");const r=document.createElement("canvas"),s=r.getContext("2d");if(!s)throw new Error("Failed to get 2D context for temporary canvas.");r.width=i.width,r.height=i.height,s.drawImage(i,0,0),i.width=e,i.height=t,n.drawImage(r,0,0,r.width,r.height,0,0,i.width,i.height)}function wx(i){const{data:e,width:t,height:n}=i;let r=t,s=0;for(let o=0;o<n;o++)for(let a=0;a<t;a++){const l=(o*t+a)*4;e[l+3]!==0&&(a<r&&(r=a),a>s&&(s=a))}return[Math.max(0,r),Math.min(t-1,s)]}function Ex(i){const{data:e,width:t,height:n}=i;let r=n,s=0;for(let o=0;o<n;o++)for(let a=0;a<t;a++){const l=(o*t+a)*4;e[l+3]!==0&&(o<r&&(r=o),o>s&&(s=o))}return[Math.max(0,r),Math.min(n-1,s)]}async function Tx(i,e){return new Promise((t,n)=>{const r=new Image;r.onload=()=>{var s,o,a,l;try{const c=document.createElement("canvas"),u=c.getContext("2d");if(!u)throw new Error("Failed to get 2D context.");if(e.square){const p=Math.min(r.width,r.height),g=(r.width-p)/2,_=(r.height-p)/2;c.width=p,c.height=p,u.drawImage(r,g,_,p,p,0,0,p,p)}else c.width=r.width,c.height=r.height,u.drawImage(r,0,0);if(e.startSize&&ra(c,e.startSize[0],e.startSize[1]),e.removeBackground||e.removeAlpha){const p=u.getImageData(0,0,c.width,c.height);if(e.removeColor||e.removeAlpha)if(e.removeAlpha){const g=p.data;for(let _=0;_<g.length;_+=4)g[_+3]<255&&(g[_+3]=0);u.putImageData(p,0,0)}else{const g=e.removeColor,_=e.colorThreshold||100,m=p.data;if(_==1)for(let f=0;f<m.length;f+=4){const b=m[f],M=m[f+1],v=m[f+2];b==g[0]&&M==g[1]&&v==g[2]&&(m[f+3]=0)}else for(let f=0;f<m.length;f+=4){const b=m[f],M=m[f+1],v=m[f+2],w=Math.abs(b-g[0])<=_,T=Math.abs(M-g[1])<=_,E=Math.abs(v-g[2])<=_;w&&T&&E&&(m[f+3]=0)}u.putImageData(p,0,0)}else{const g=p.data;for(let _=0;_<g.length;_+=4){const m=g[_],f=g[_+1],b=g[_+2];f>(m+b)*.8&&(g[_+3]=0)}u.putImageData(p,0,0)}if(e.autoCrop){const[g,_]=wx(p),[m,f]=Ex(p),b=_-g+1,M=f-m+1,v=document.createElement("canvas");v.width=b,v.height=M,v.getContext("2d").putImageData(u.getImageData(g,m,b,M),0,0),c.width=b,c.height=M,u.clearRect(0,0,c.width,c.height),u.drawImage(v,0,0)}}if(e.resize&&ra(c,e.resize[0],e.resize[1]),e.cropSize){const p=(s=e.cropSize[0])!=null?s:0,g=(o=e.cropSize[1])!=null?o:0,_=c.width*p,m=c.height*g,f=c.width*(1-p*2),b=c.height*(1-g*2),M=document.createElement("canvas");M.width=f,M.height=b,M.getContext("2d").drawImage(c,_,m,f,b,0,0,f,b),c.width=f,c.height=b,u.clearRect(0,0,f,b),u.drawImage(M,0,0)}e.downSize&&ra(c,c.width*e.downSize,c.height*e.downSize),e.tint&&(u.fillStyle=`rgba(${e.tint.r}, ${e.tint.g}, ${e.tint.b}, ${e.tint.a})`,u.globalCompositeOperation="source-atop",u.fillRect(0,0,c.width,c.height));const h=(a=e.quality)!=null?a:.6,d=(l=e.format)!=null?l:"png";t(c.toDataURL("image/"+d,h)),c.remove()}catch(c){n(c)}finally{r.src.startsWith("blob:")&&URL.revokeObjectURL(r.src),r.src="",r.remove()}},r.onerror=()=>n("Image load error"),r.src=i})}function tu(i,e,t){const n=i.slice();return n[30]=e[t],n}function nu(i){let e,t,n,r,s,o,a=i[5].crop&&iu(i),l=i[5].auto&&ru(i),c=i[5].indepthMode&&su(i);return{c(){e=le("div"),a&&a.c(),t=xe(),l&&l.c(),n=xe(),c&&c.c(),re(e,"class","modeler z-[0] absolute h-screen w-screen")},m(u,h){Ue(u,e,h),a&&a.m(e,null),K(e,t),l&&l.m(e,null),K(e,n),c&&c.m(e,null),r=!0,s||(o=tt(e,"wheel",i[10]),s=!0)},p(u,h){u[5].crop?a?a.p(u,h):(a=iu(u),a.c(),a.m(e,t)):a&&(a.d(1),a=null),u[5].auto?l?l.p(u,h):(l=ru(u),l.c(),l.m(e,n)):l&&(l.d(1),l=null),u[5].indepthMode?c?(c.p(u,h),h[0]&32&&ge(c,1)):(c=su(u),c.c(),ge(c,1),c.m(e,null)):c&&(zn(),we(c,1,1,()=>{c=null}),kn())},i(u){r||(ge(c),r=!0)},o(u){we(c),r=!1},d(u){u&&Re(e),a&&a.d(),l&&l.d(),c&&c.d(),s=!1,o()}}}function iu(i){let e,t,n,r,s,o,a,l,c,u;return{c(){e=le("div"),t=le("div"),n=xe(),r=le("div"),s=xe(),o=le("div"),a=xe(),l=le("div"),c=xe(),u=le("div"),re(t,"class","absolute top-0 h-full bg-black bg-opacity-50"),Oe(t,"left","0"),Oe(t,"width",i[5].crop[0]*100+"%"),Oe(t,"clip-path","inset("+i[5].crop[1]*100+"% 0 "+i[5].crop[1]*100+"% 0)"),re(r,"class","absolute top-0 h-full bg-black bg-opacity-50"),Oe(r,"right","0"),Oe(r,"width",i[5].crop[0]*100+"%"),Oe(r,"clip-path","inset("+i[5].crop[1]*100+"% 0 "+i[5].crop[1]*100+"% 0)"),re(o,"class","absolute left-0 w-full bg-black bg-opacity-50"),Oe(o,"top","0"),Oe(o,"height",i[5].crop[1]*100+"%"),re(l,"class","absolute left-0 w-full bg-black bg-opacity-50"),Oe(l,"bottom","0"),Oe(l,"height",i[5].crop[1]*100+"%"),re(u,"class","cropBox svelte-x73akh"),Oe(u,"height",100-i[5].crop[1]*200+"%"),Oe(u,"width",100-i[5].crop[0]*200+"%"),re(e,"class","cropArea svelte-x73akh")},m(h,d){Ue(h,e,d),K(e,t),K(e,n),K(e,r),K(e,s),K(e,o),K(e,a),K(e,l),K(e,c),K(e,u)},p(h,d){d[0]&32&&Oe(t,"width",h[5].crop[0]*100+"%"),d[0]&32&&Oe(t,"clip-path","inset("+h[5].crop[1]*100+"% 0 "+h[5].crop[1]*100+"% 0)"),d[0]&32&&Oe(r,"width",h[5].crop[0]*100+"%"),d[0]&32&&Oe(r,"clip-path","inset("+h[5].crop[1]*100+"% 0 "+h[5].crop[1]*100+"% 0)"),d[0]&32&&Oe(o,"height",h[5].crop[1]*100+"%"),d[0]&32&&Oe(l,"height",h[5].crop[1]*100+"%"),d[0]&32&&Oe(u,"height",100-h[5].crop[1]*200+"%"),d[0]&32&&Oe(u,"width",100-h[5].crop[0]*200+"%")},d(h){h&&Re(e)}}}function ru(i){let e,t,n,r,s=i[5].current+"",o,a,l=i[5].items+"",c;return{c(){e=le("div"),t=le("div"),n=xe(),r=le("div"),o=Nt(s),a=Nt("/"),c=Nt(l),re(t,"class","progress svelte-x73akh"),Oe(t,"width",i[5].current/i[5].items*100+"%"),re(r,"class","progressTxt svelte-x73akh"),re(e,"class","progressBar svelte-x73akh")},m(u,h){Ue(u,e,h),K(e,t),K(e,n),K(e,r),K(r,o),K(r,a),K(r,c)},p(u,h){h[0]&32&&Oe(t,"width",u[5].current/u[5].items*100+"%"),h[0]&32&&s!==(s=u[5].current+"")&&cn(o,s),h[0]&32&&l!==(l=u[5].items+"")&&cn(c,l)},d(u){u&&Re(e)}}}function su(i){let e,t,n,r,s,o,a,l,c,u,h,d,p,g,_,m,f,b,M,v,w,T,E,S,y,x,O,I,P,N,F,Q,L,G=i[5].presets&&ou(i),W=i[5].allowUpdate&&lu(i);return N=new Tb({props:{$$slots:{default:[Cx]},$$scope:{ctx:i}}}),{c(){e=le("div"),t=le("div"),n=le("div"),n.textContent="Background Color",r=xe(),s=le("div"),o=le("div"),a=xe(),l=le("div"),c=xe(),u=le("div"),h=xe(),d=le("div"),p=xe(),g=le("div"),_=xe(),m=le("div"),f=xe(),b=le("div"),M=le("div"),M.textContent="Set Snap",v=xe(),w=le("input"),T=xe(),E=le("div"),S=le("div"),S.textContent="Advanced Greenscreen",y=xe(),x=le("input"),O=xe(),G&&G.c(),I=xe(),W&&W.c(),P=xe(),ht(N.$$.fragment),re(n,"class","itemTitle svelte-x73akh"),re(o,"class","colorOpt svelte-x73akh"),Oe(o,"background-color","rgb(0, 253, 0)"),re(l,"class","colorOpt svelte-x73akh"),Oe(l,"background-color","rgb(0, 0, 253)"),re(u,"class","colorOpt svelte-x73akh"),Oe(u,"background-color","rgb(100, 0, 253)"),re(d,"class","colorOpt svelte-x73akh"),Oe(d,"background-color","rgb(253, 0, 253)"),re(g,"class","colorOpt svelte-x73akh"),Oe(g,"background-color","rgb(253, 0, 0)"),re(m,"class","colorOpt svelte-x73akh"),Oe(m,"background-color","rgb(253, 81, 0)"),re(s,"class","colorList svelte-x73akh"),re(t,"class","itemWrapper svelte-x73akh"),re(M,"class","itemTitle svelte-x73akh"),re(w,"class","input svelte-x73akh"),re(b,"class","itemWrapper svelte-x73akh"),re(S,"class","itemTitle svelte-x73akh"),re(x,"class","input svelte-x73akh"),re(x,"type","checkbox"),x.checked=i[4],re(E,"class","itemWrapper svelte-x73akh"),re(e,"class","leftWrapper svelte-x73akh")},m(X,de){Ue(X,e,de),K(e,t),K(t,n),K(t,r),K(t,s),K(s,o),K(s,a),K(s,l),K(s,c),K(s,u),K(s,h),K(s,d),K(s,p),K(s,g),K(s,_),K(s,m),K(e,f),K(e,b),K(b,M),K(b,v),K(b,w),Qa(w,i[7]),K(e,T),K(e,E),K(E,S),K(E,y),K(E,x),K(e,O),G&&G.m(e,null),K(e,I),W&&W.m(e,null),Ue(X,P,de),at(N,X,de),F=!0,Q||(L=[tt(o,"click",i[13]),tt(l,"click",i[14]),tt(u,"click",i[15]),tt(d,"click",i[16]),tt(g,"click",i[17]),tt(m,"click",i[18]),tt(w,"input",i[19]),tt(w,"focus",i[20]),tt(w,"blur",i[21]),tt(x,"click",i[12])],Q=!0)},p(X,de){de[0]&128&&w.value!==X[7]&&Qa(w,X[7]),(!F||de[0]&16)&&(x.checked=X[4]),X[5].presets?G?G.p(X,de):(G=ou(X),G.c(),G.m(e,I)):G&&(G.d(1),G=null),X[5].allowUpdate?W?W.p(X,de):(W=lu(X),W.c(),W.m(e,null)):W&&(W.d(1),W=null);const ne={};de[0]&195|de[1]&4&&(ne.$$scope={dirty:de,ctx:X}),N.$set(ne)},i(X){F||(ge(N.$$.fragment,X),F=!0)},o(X){we(N.$$.fragment,X),F=!1},d(X){X&&Re(e),G&&G.d(),W&&W.d(),X&&Re(P),lt(N,X),Q=!1,En(L)}}}function ou(i){let e,t,n,r,s=i[5].presets,o=[];for(let a=0;a<s.length;a+=1)o[a]=au(tu(i,s,a));return{c(){e=le("div"),t=le("div"),t.textContent="Presets",n=xe(),r=le("div");for(let a=0;a<o.length;a+=1)o[a].c();re(t,"class","itemTitle svelte-x73akh"),re(r,"class","inputList svelte-x73akh"),re(e,"class","itemWrapper svelte-x73akh")},m(a,l){Ue(a,e,l),K(e,t),K(e,n),K(e,r);for(let c=0;c<o.length;c+=1)o[c]&&o[c].m(r,null)},p(a,l){if(l[0]&32){s=a[5].presets;let c;for(c=0;c<s.length;c+=1){const u=tu(a,s,c);o[c]?o[c].p(u,l):(o[c]=au(u),o[c].c(),o[c].m(r,null))}for(;c<o.length;c+=1)o[c].d(1);o.length=s.length}},d(a){a&&Re(e),Gs(o,a)}}}function au(i){let e,t=i[30].label+"",n,r,s;function o(){return i[22](i[30])}return{c(){e=le("button"),n=Nt(t),re(e,"class","input svelte-x73akh")},m(a,l){Ue(a,e,l),K(e,n),r||(s=tt(e,"click",o),r=!0)},p(a,l){i=a,l[0]&32&&t!==(t=i[30].label+"")&&cn(n,t)},d(a){a&&Re(e),r=!1,s()}}}function lu(i){let e,t,n,r,s,o;return{c(){e=le("div"),t=le("div"),t.textContent="Update Model:",n=xe(),r=le("input"),re(t,"class","itemTitle svelte-x73akh"),re(r,"class","input svelte-x73akh"),re(e,"class","itemWrapper svelte-x73akh")},m(a,l){Ue(a,e,l),K(e,t),K(e,n),K(e,r),s||(o=[tt(r,"change",i[23]),tt(r,"focus",i[24]),tt(r,"blur",i[25])],s=!0)},p:Ot,d(a){a&&Re(e),s=!1,En(o)}}}function Ax(i){let e,t;return e=new sx({props:{mode:i[6],translationSnap:.001,rotationSnap:di.degToRad(i[7]),size:.5,space:Lx}}),e.$on("objectChange",i[26]),{c(){ht(e.$$.fragment)},m(n,r){at(e,n,r),t=!0},p(n,r){const s={};r[0]&64&&(s.mode=n[6]),r[0]&128&&(s.rotationSnap=di.degToRad(n[7])),e.$set(s)},i(n){t||(ge(e.$$.fragment,n),t=!0)},o(n){we(e.$$.fragment,n),t=!1},d(n){lt(e,n)}}}function Cx(i){let e,t,n,r,s;e=new qb({props:{position:i[0].cameraPosition,lookAt:i[0].cameraLookAt,fov:60}});function o(l){i[27](l)}let a={type:ue,"position.x":i[0].objectPosition.x,"position.y":i[0].objectPosition.y,"position.z":i[0].objectPosition.z,quaternion:5,geometry:new vt(0,0,0),material:new X1,"rotation.x":i[0].objectEuler.x,"rotation.y":i[0].objectEuler.y,"rotation.z":i[0].objectEuler.z,$$slots:{default:[Ax]},$$scope:{ctx:i}};return i[1]!==void 0&&(a.ref=i[1]),n=new yx({props:a}),$n.push(()=>Ks(n,"ref",o)),{c(){ht(e.$$.fragment),t=xe(),ht(n.$$.fragment)},m(l,c){at(e,l,c),Ue(l,t,c),at(n,l,c),s=!0},p(l,c){const u={};c[0]&1&&(u.position=l[0].cameraPosition),c[0]&1&&(u.lookAt=l[0].cameraLookAt),e.$set(u);const h={};c[0]&1&&(h["position.x"]=l[0].objectPosition.x),c[0]&1&&(h["position.y"]=l[0].objectPosition.y),c[0]&1&&(h["position.z"]=l[0].objectPosition.z),c[0]&1&&(h["rotation.x"]=l[0].objectEuler.x),c[0]&1&&(h["rotation.y"]=l[0].objectEuler.y),c[0]&1&&(h["rotation.z"]=l[0].objectEuler.z),c[0]&192|c[1]&4&&(h.$$scope={dirty:c,ctx:l}),!r&&c[0]&2&&(r=!0,h.ref=l[1],Qs(()=>r=!1)),n.$set(h)},i(l){s||(ge(e.$$.fragment,l),ge(n.$$.fragment,l),s=!0)},o(l){we(e.$$.fragment,l),we(n.$$.fragment,l),s=!1},d(l){lt(e,l),l&&Re(t),lt(n,l)}}}function Px(i){let e,t,n,r,s=i[2]&&nu(i);return{c(){s&&s.c(),e=bi()},m(o,a){s&&s.m(o,a),Ue(o,e,a),t=!0,n||(r=[tt(window,"keydown",i[9]),tt(window,"click",Rx)],n=!0)},p(o,a){o[2]?s?(s.p(o,a),a[0]&4&&ge(s,1)):(s=nu(o),s.c(),ge(s,1),s.m(e.parentNode,e)):s&&(zn(),we(s,1,1,()=>{s=null}),kn())},i(o){t||(ge(s),t=!0)},o(o){we(s),t=!1},d(o){s&&s.d(o),o&&Re(e),n=!1,En(r)}}}let Lx="local";function Rx(i){i&&i.target&&i.target.localName&&(i.target.localName=="main"||i.target.localName=="canvas")&&document.activeElement.blur()}function Dx(i,e,t){let n=!1,r=!1,s=!0,o={indepthMode:!0,auto:!1,items:10,current:1,square:!0,crop:[.32,.1],allowUpdate:!0},a={cameraPosition:{x:0,y:0,z:1},cameraLookAt:{x:0,y:0,z:10},objectPosition:{x:0,y:0,z:10},objectEuler:new Fi(0,0,0,"ZXY"),entity:0},l,c="translate",u=1;rt("openImageTransform",L=>{t(2,n=!0),t(5,o=L)}),rt("closeImageTransform",()=>{t(2,n=!1)}),rt("updateImageCurrent",L=>{t(5,o.current=L,o)}),rt("editImage",async L=>{const G=await Tx(L.image,L.edit);pt("finishedEditing",{taskID:L.taskID,img:G})}),rt("updateDepthMode",L=>{L.objectPosition&&t(0,a.objectPosition=ia(L.objectPosition),a),L.objectRotation&&t(0,a.objectEuler=new Fi(di.degToRad(L.objectRotation.x),di.degToRad(L.objectRotation.z),di.degToRad(L.objectRotation.y),"YZX"),a),L.cameraPosition&&t(0,a.cameraPosition=ia(L.cameraPosition),a),L.cameraLookAt&&t(0,a.cameraLookAt=ia(L.cameraLookAt),a),L.entity&&t(0,a.entity=L.entity,a)});function h(L){return L.x!=a.objectPosition.x||L.y!=a.objectPosition.y||L.z!=a.objectPosition.z}function d(L){return L.x!=a.objectEuler.x||L.y!=a.objectEuler.y||L.z!=a.objectEuler.z}function p(){if(l&&(h(l.position)&&(t(0,a.objectPosition.x=l.position.x,a),t(0,a.objectPosition.y=l.position.y,a),t(0,a.objectPosition.z=l.position.z,a),pt("updatePropCoords",eu(a.objectPosition))),d(l.rotation))){t(0,a.objectEuler.x=l.rotation.x,a),t(0,a.objectEuler.y=l.rotation.y,a),t(0,a.objectEuler.z=l.rotation.z,a);const L=eu(a.objectEuler);pt("updatePropRotation",{x:di.radToDeg(L.x).toFixed(2),y:di.radToDeg(L.y).toFixed(2),z:di.radToDeg(L.z).toFixed(2)})}}function g(L){if(!(L.repeat||!n||!o.indepthMode))switch(L.keyCode){case 27:pt("closeimageTransform"),L.preventDefault();break;case 87:t(6,c="translate"),L.preventDefault();break;case 82:t(6,c="rotate"),L.preventDefault();break;case 13:if(r)return;pt("grabImage"),L.preventDefault();break}}function _(L){pt("mouseScroll",L.deltaY)}function m(L){pt("updateModel",L),t(3,r=!1),document.activeElement.blur()}function f(){t(4,s=!s),pt("updateGSMode",s)}const b=()=>pt("setGreenscreen",[0,253,0]),M=()=>pt("setGreenscreen",[0,0,253]),v=()=>pt("setGreenscreen",[100,0,253]),w=()=>pt("setGreenscreen",[253,0,253]),T=()=>pt("setGreenscreen",[253,0,0]),E=()=>pt("setGreenscreen",[253,81,0]);function S(){u=this.value,t(7,u)}const y=()=>t(3,r=!0),x=()=>t(3,r=!1),O=L=>pt("setCamPreset",L),I=L=>m(L.target.value),P=()=>t(3,r=!0),N=()=>t(3,r=!1),F=L=>{p()};function Q(L){l=L,t(1,l)}return i.$$.update=()=>{i.$$.dirty[0]&3&&l&&(l.rotation.set(a.objectEuler.x,a.objectEuler.y,a.objectEuler.z,a.objectEuler.order),l.position.set(a.objectPosition.x,a.objectPosition.y,a.objectPosition.z))},[a,l,n,r,s,o,c,u,p,g,_,m,f,b,M,v,w,T,E,S,y,x,O,I,P,N,F,Q]}class Ix extends At{constructor(e){super(),Tt(this,e,Dx,Px,xt,{},null,[-1,-1])}}function oh(i){const e=i-1;return e*e*e+1}function Bn(i){return--i*i*i*i*i+1}function cu(i,{delay:e=0,duration:t=400,easing:n=Eu}={}){const r=+getComputedStyle(i).opacity;return{delay:e,duration:t,easing:n,css:s=>`opacity: ${s*r}`}}function qs(i,{delay:e=0,duration:t=400,easing:n=oh,x:r=0,y:s=0,opacity:o=0}={}){const a=getComputedStyle(i),l=+a.opacity,c=a.transform==="none"?"":a.transform,u=l*(1-o),[h,d]=Za(r),[p,g]=Za(s);return{delay:e,duration:t,easing:n,css:(_,m)=>`
			transform: ${c} translate(${(1-_)*h}${d}, ${(1-_)*p}${g});
			opacity: ${l-u*m}`}}function Ys(i,{delay:e=0,duration:t=400,easing:n=oh,axis:r="y"}={}){const s=getComputedStyle(i),o=+s.opacity,a=r==="y"?"height":"width",l=parseFloat(s[a]),c=r==="y"?["top","bottom"]:["left","right"],u=c.map(f=>`${f[0].toUpperCase()}${f.slice(1)}`),h=parseFloat(s[`padding${u[0]}`]),d=parseFloat(s[`padding${u[1]}`]),p=parseFloat(s[`margin${u[0]}`]),g=parseFloat(s[`margin${u[1]}`]),_=parseFloat(s[`border${u[0]}Width`]),m=parseFloat(s[`border${u[1]}Width`]);return{delay:e,duration:t,easing:n,css:f=>`overflow: hidden;opacity: ${Math.min(f*20,1)*o};${a}: ${f*l}px;padding-${c[0]}: ${f*h}px;padding-${c[1]}: ${f*d}px;margin-${c[0]}: ${f*p}px;margin-${c[1]}: ${f*g}px;border-${c[0]}-width: ${f*_}px;border-${c[1]}-width: ${f*m}px;`}}function uu(i,e,t){const n=i.slice();return n[2]=e[t],n}function fu(i){let e,t,n,r=i[1],s=[];for(let o=0;o<r.length;o+=1)s[o]=du(uu(i,r,o));return{c(){e=le("div");for(let o=0;o<s.length;o+=1)s[o].c();re(e,"class","wrapper svelte-pe5sdh")},m(o,a){Ue(o,e,a);for(let l=0;l<s.length;l+=1)s[l]&&s[l].m(e,null);n=!0},p(o,a){if(i=o,a&2){r=i[1];let l;for(l=0;l<r.length;l+=1){const c=uu(i,r,l);s[l]?s[l].p(c,a):(s[l]=du(c),s[l].c(),s[l].m(e,null))}for(;l<s.length;l+=1)s[l].d(1);s.length=r.length}},i(o){n||(ei(()=>{!n||(t||(t=Fn(e,qs,{duration:400,x:0,y:500,opacity:0,easing:Bn},!0)),t.run(1))}),n=!0)},o(o){t||(t=Fn(e,qs,{duration:400,x:0,y:500,opacity:0,easing:Bn},!1)),t.run(0),n=!1},d(o){o&&Re(e),Gs(s,o),o&&t&&t.end()}}}function hu(i){let e,t,n=i[2].text+"",r,s,o,a=i[2].key+"",l,c;return{c(){e=le("div"),t=le("span"),r=Nt(n),s=xe(),o=le("div"),l=Nt(a),c=xe(),re(t,"class","txt svelte-pe5sdh"),re(o,"class","KeyButton svelte-pe5sdh"),re(e,"class","keyWrapper svelte-pe5sdh")},m(u,h){Ue(u,e,h),K(e,t),K(t,r),K(e,s),K(e,o),K(o,l),K(e,c)},p(u,h){h&2&&n!==(n=u[2].text+"")&&cn(r,n),h&2&&a!==(a=u[2].key+"")&&cn(l,a)},d(u){u&&Re(e)}}}function du(i){let e,t=i[2].key&&hu(i);return{c(){t&&t.c(),e=bi()},m(n,r){t&&t.m(n,r),Ue(n,e,r)},p(n,r){n[2].key?t?t.p(n,r):(t=hu(n),t.c(),t.m(e.parentNode,e)):t&&(t.d(1),t=null)},d(n){t&&t.d(n),n&&Re(e)}}}function Ux(i){let e,t,n=i[0]&&fu(i);return{c(){n&&n.c(),e=bi()},m(r,s){n&&n.m(r,s),Ue(r,e,s),t=!0},p(r,[s]){r[0]?n?(n.p(r,s),s&1&&ge(n,1)):(n=fu(r),n.c(),ge(n,1),n.m(e.parentNode,e)):n&&(zn(),we(n,1,1,()=>{n=null}),kn())},i(r){t||(ge(n),t=!0)},o(r){we(n),t=!1},d(r){n&&n.d(r),r&&Re(e)}}}function Nx(i,e,t){let n=!1,r=[{key:"SPACE",text:"Freecam"},{key:"W",text:"Transform"},{key:"R",text:"Rotate"},{key:"L",text:"Local/World"}];return rt("showControls",s=>{t(1,r=s),t(0,n=!0)}),rt("hideControls",()=>{t(0,n=!1)}),[n,r]}class Ox extends At{constructor(e){super(),Tt(this,e,Nx,Ux,xt,{})}}function pu(i){let e,t,n,r,s,o,a;return{c(){e=le("div"),t=le("div"),n=le("div"),r=le("iframe"),mi(r.src,s=i[2])||re(r,"src",s),re(r,"class","svelte-11499t6"),re(n,"class","appWrapper svelte-11499t6"),re(t,"class","app svelte-11499t6"),re(e,"class","allW svelte-11499t6")},m(l,c){Ue(l,e,c),K(e,t),K(t,n),K(n,r),i[3](r),a=!0},p(l,c){i=l,(!a||c&4&&!mi(r.src,s=i[2]))&&re(r,"src",s)},i(l){a||(ei(()=>{!a||(o||(o=Fn(t,qs,{duration:400,x:0,y:1500,opacity:1,easing:Bn},!0)),o.run(1))}),a=!0)},o(l){o||(o=Fn(t,qs,{duration:400,x:0,y:1500,opacity:1,easing:Bn},!1)),o.run(0),a=!1},d(l){l&&Re(e),i[3](null),l&&o&&o.end()}}}function zx(i){let e,t,n=i[1]&&pu(i);return{c(){n&&n.c(),e=bi()},m(r,s){n&&n.m(r,s),Ue(r,e,s),t=!0},p(r,[s]){r[1]?n?(n.p(r,s),s&2&&ge(n,1)):(n=pu(r),n.c(),ge(n,1),n.m(e.parentNode,e)):n&&(zn(),we(n,1,1,()=>{n=null}),kn())},i(r){t||(ge(n),t=!0)},o(r){we(n),t=!1},d(r){n&&n.d(r),r&&Re(e)}}}function kx(i,e,t){let n,r=!1,s="";rt("openNoTablet",a=>{t(1,r=!0),t(2,s=a)}),rt("closeTabletFromChild",()=>{!r||(pt("closeTablet"),t(2,s=""),t(1,r=!1))}),rt("closeTablet",()=>{!r||(t(1,r=!1),t(2,s=""))}),rt("sendAppEvent",a=>{!r||!(n!=null&&n.contentWindow)||n.contentWindow.postMessage(a,"*")}),wr(async()=>{const a=l=>{r&&["Escape"].includes(l.code)&&(pt("closeTablet"),t(2,s=""),t(1,r=!1))};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)});function o(a){$n[a?"unshift":"push"](()=>{n=a,t(0,n)})}return[n,r,s,o]}class Fx extends At{constructor(e){super(),Tt(this,e,kx,zx,xt,{})}}function mu(i,e,t){const n=i.slice();return n[17]=e[t],n}function gu(i,e,t){const n=i.slice();return n[20]=e[t],n}function _u(i){let e,t,n,r,s,o,a,l,c=i[8].serverId+"",u,h,d,p,g,_,m,f,b,M=i[2]&&vu(i),v=i[6]&&bu(i);const w=[Gx,Bx],T=[];function E(S,y){return S[2]?0:1}return _=E(i),m=T[_]=w[_](i),{c(){e=le("div"),t=le("div"),M&&M.c(),n=xe(),r=le("span"),s=Nt(i[7]),o=xe(),a=le("span"),l=Nt("#"),u=Nt(c),h=xe(),d=xe(),v&&v.c(),p=xe(),g=le("div"),m.c(),re(r,"class","svelte-awii7u"),Oe(a,"margin-left","1vh"),re(a,"class","svelte-awii7u"),re(t,"class","topbar svelte-awii7u"),re(g,"class","tabletArea svelte-awii7u"),re(e,"class","frame svelte-awii7u"),Oe(e,"background-image","url("+i[5].wallpaper+")")},m(S,y){Ue(S,e,y),K(e,t),M&&M.m(t,null),K(t,n),K(t,r),K(r,s),K(t,o),K(t,a),K(a,l),K(a,u),K(t,h),K(e,d),v&&v.m(e,null),K(e,p),K(e,g),T[_].m(g,null),b=!0},p(S,y){i=S,i[2]?M?M.p(i,y):(M=vu(i),M.c(),M.m(t,n)):M&&(M.d(1),M=null),(!b||y&128)&&cn(s,i[7]),(!b||y&256)&&c!==(c=i[8].serverId+"")&&cn(u,c),i[6]?v?(v.p(i,y),y&64&&ge(v,1)):(v=bu(i),v.c(),ge(v,1),v.m(e,p)):v&&(zn(),we(v,1,1,()=>{v=null}),kn());let x=_;_=E(i),_===x?T[_].p(i,y):(zn(),we(T[x],1,1,()=>{T[x]=null}),kn(),m=T[_],m?m.p(i,y):(m=T[_]=w[_](i),m.c()),ge(m,1),m.m(g,null)),(!b||y&32)&&Oe(e,"background-image","url("+i[5].wallpaper+")")},i(S){b||(ge(v),ge(m),ei(()=>{!b||(f||(f=Fn(e,Ys,{delay:0,duration:200,easing:Bn,axis:"y"},!0)),f.run(1))}),b=!0)},o(S){we(v),we(m),f||(f=Fn(e,Ys,{delay:0,duration:200,easing:Bn,axis:"y"},!1)),f.run(0),b=!1},d(S){S&&Re(e),M&&M.d(),v&&v.d(),T[_].d(),S&&f&&f.end()}}}function vu(i){let e,t,n,r;return{c(){e=le("span"),t=le("button"),t.innerHTML='<i class="fa-solid fa-house svelte-awii7u"></i>',re(t,"class","homeButton svelte-awii7u"),Oe(e,"margin-right","0.5vh"),re(e,"class","svelte-awii7u")},m(s,o){Ue(s,e,o),K(e,t),n||(r=tt(t,"click",i[11]),n=!0)},p:Ot,d(s){s&&Re(e),n=!1,r()}}}function bu(i){let e,t,n,r,s,o,a,l,c,u;return{c(){e=le("div"),t=le("div"),t.textContent="Settings",n=xe(),r=le("div"),r.textContent="Background Image:",s=xe(),o=le("input"),re(t,"class","settingsTitle svelte-awii7u"),re(r,"class","settingsText svelte-awii7u"),re(o,"class","settingsInput svelte-awii7u"),re(o,"placeholder","Url..."),re(e,"class","sw svelte-awii7u")},m(h,d){Ue(h,e,d),K(e,t),K(e,n),K(e,r),K(e,s),K(e,o),l=!0,c||(u=tt(o,"input",i[10]),c=!0)},p(h,d){i=h},i(h){l||(ei(()=>{!l||(a||(a=Fn(e,Ys,{duration:200,easing:Bn,axis:"y"},!0)),a.run(1))}),l=!0)},o(h){a||(a=Fn(e,Ys,{duration:200,easing:Bn,axis:"y"},!1)),a.run(0),l=!1},d(h){h&&Re(e),h&&a&&a.end(),c=!1,u()}}}function Bx(i){let e,t=i[9].welcome+"",n,r,s,o=i[8].playerName+"",a,l,c,u,h,d,p,g,_=i[9].upcomingEvents+"",m,f,b,M,v=i[3],w=[];for(let S=0;S<v.length;S+=1)w[S]=Mu(gu(i,v,S));let T=i[4],E=[];for(let S=0;S<T.length;S+=1)E[S]=yu(mu(i,T,S));return{c(){e=le("div"),n=Nt(t),r=xe(),s=le("div"),a=Nt(o),l=xe(),c=le("div");for(let S=0;S<w.length;S+=1)w[S].c();u=xe(),h=le("div"),h.innerHTML='<svg viewBox="0 0 100 100" class="svelte-awii7u"><defs class="svelte-awii7u"><clipPath id="_clipPath_waIeHjDI0ZwXu5OYqVJMUNydwqa0zoAb" class="svelte-awii7u"><rect width="100" height="100" class="svelte-awii7u"></rect></clipPath></defs><g clip-path="url(#_clipPath_waIeHjDI0ZwXu5OYqVJMUNydwqa0zoAb)" class="svelte-awii7u"><rect style="fill:rgb(0,0,0)" fill-opacity="0" class="svelte-awii7u"></rect><path d=" M 24.449 33.336 L 33.336 8.896 L 75.551 8.896 L 66.664 20.005 L 42.223 20.005 L 37.78 33.336 L 62.22 51.111 L 62.27 33.336 L 75.551 33.336 L 75.551 66.664 L 66.664 91.104 L 24.449 91.104 L 33.336 79.995 L 57.777 79.995 L 62.22 66.664 L 37.78 51.111 L 37.78 66.664 L 24.449 66.664 L 24.449 33.336 Z " fill="rgb(255,255,255)" class="svelte-awii7u"></path></g></svg>',d=xe(),p=le("div"),g=le("div"),m=Nt(_),f=Nt(":"),b=xe(),M=le("div");for(let S=0;S<E.length;S+=1)E[S].c();re(e,"class","wt svelte-awii7u"),re(s,"class","pn svelte-awii7u"),re(c,"class","appsWrapper svelte-awii7u"),Oe(h,"position","absolute"),Oe(h,"bottom","3vh"),Oe(h,"left","3vh"),Oe(h,"border-radius","50%"),Oe(h,"width","7vh"),Oe(h,"height","7vh"),Oe(h,"padding","1.5vh"),Oe(h,"z-index","0"),Oe(h,"background-color","rgba(253, 253, 253, 0.1)"),re(h,"class","svelte-awii7u"),re(g,"class","elt svelte-awii7u"),re(M,"class","el svelte-awii7u"),re(p,"class","esw svelte-awii7u")},m(S,y){Ue(S,e,y),K(e,n),Ue(S,r,y),Ue(S,s,y),K(s,a),Ue(S,l,y),Ue(S,c,y);for(let x=0;x<w.length;x+=1)w[x]&&w[x].m(c,null);Ue(S,u,y),Ue(S,h,y),Ue(S,d,y),Ue(S,p,y),K(p,g),K(g,m),K(g,f),K(p,b),K(p,M);for(let x=0;x<E.length;x+=1)E[x]&&E[x].m(M,null)},p(S,y){if(y&512&&t!==(t=S[9].welcome+"")&&cn(n,t),y&256&&o!==(o=S[8].playerName+"")&&cn(a,o),y&12){v=S[3];let x;for(x=0;x<v.length;x+=1){const O=gu(S,v,x);w[x]?w[x].p(O,y):(w[x]=Mu(O),w[x].c(),w[x].m(c,null))}for(;x<w.length;x+=1)w[x].d(1);w.length=v.length}if(y&512&&_!==(_=S[9].upcomingEvents+"")&&cn(m,_),y&528){T=S[4];let x;for(x=0;x<T.length;x+=1){const O=mu(S,T,x);E[x]?E[x].p(O,y):(E[x]=yu(O),E[x].c(),E[x].m(M,null))}for(;x<E.length;x+=1)E[x].d(1);E.length=T.length}},i:Ot,o:Ot,d(S){S&&Re(e),S&&Re(r),S&&Re(s),S&&Re(l),S&&Re(c),Gs(w,S),S&&Re(u),S&&Re(h),S&&Re(d),S&&Re(p),Gs(E,S)}}}function Gx(i){let e,t,n,r;return{c(){e=le("iframe"),re(e,"title",""),mi(e.src,t=i[2].url)||re(e,"src",t),re(e,"class","svelte-awii7u")},m(s,o){Ue(s,e,o),i[13](e),r=!0},p(s,o){i=s,(!r||o&4&&!mi(e.src,t=i[2].url))&&re(e,"src",t)},i(s){r||(ei(()=>{!r||(n||(n=Fn(e,cu,{delay:0,duration:200,easing:Bn},!0)),n.run(1))}),r=!0)},o(s){n||(n=Fn(e,cu,{delay:0,duration:200,easing:Bn},!1)),n.run(0),r=!1},d(s){s&&Re(e),i[13](null),s&&n&&n.end()}}}function xu(i){let e,t,n,r,s,o=i[20].label.toUpperCase()+"",a,l,c,u;function h(){return i[14](i[20])}return{c(){e=le("button"),t=le("img"),r=xe(),s=le("div"),a=Nt(o),l=xe(),re(t,"class","appIcon svelte-awii7u"),mi(t.src,n=i[20].icon)||re(t,"src",n),re(t,"alt",""),re(s,"class","appLabel svelte-awii7u"),re(e,"class","appWrapper svelte-awii7u")},m(d,p){Ue(d,e,p),K(e,t),K(e,r),K(e,s),K(s,a),K(e,l),c||(u=tt(e,"click",h),c=!0)},p(d,p){i=d,p&8&&!mi(t.src,n=i[20].icon)&&re(t,"src",n),p&8&&o!==(o=i[20].label.toUpperCase()+"")&&cn(a,o)},d(d){d&&Re(e),c=!1,u()}}}function Mu(i){let e,t=i[20].label&&xu(i);return{c(){t&&t.c(),e=bi()},m(n,r){t&&t.m(n,r),Ue(n,e,r)},p(n,r){n[20].label?t?t.p(n,r):(t=xu(n),t.c(),t.m(e.parentNode,e)):t&&(t.d(1),t=null)},d(n){t&&t.d(n),n&&Re(e)}}}function yu(i){let e,t,n,r,s,o,a,l=wu(i[17].date)+"",c,u,h=i[17].title+"",d,p,g,_=Su(i[17].description)+"",m,f,b=i[9].gpsLocation+"",M,v;return{c(){e=le("div"),t=le("img"),r=xe(),s=le("div"),o=xe(),a=le("div"),c=xe(),u=le("div"),d=Nt(h),p=xe(),g=le("div"),m=xe(),f=le("button"),M=Nt(b),v=xe(),re(t,"class","ei svelte-awii7u"),mi(t.src,n=i[17].image)||re(t,"src",n),re(t,"alt",""),re(s,"class","es svelte-awii7u"),re(a,"class","edt svelte-awii7u"),re(u,"class","et svelte-awii7u"),re(g,"class","ed svelte-awii7u"),re(f,"class","eb svelte-awii7u"),re(e,"class","ew svelte-awii7u")},m(w,T){Ue(w,e,T),K(e,t),K(e,r),K(e,s),K(e,o),K(e,a),a.innerHTML=l,K(e,c),K(e,u),K(u,d),K(e,p),K(e,g),g.innerHTML=_,K(e,m),K(e,f),K(f,M),K(e,v)},p(w,T){T&16&&!mi(t.src,n=w[17].image)&&re(t,"src",n),T&16&&l!==(l=wu(w[17].date)+"")&&(a.innerHTML=l),T&16&&h!==(h=w[17].title+"")&&cn(d,h),T&16&&_!==(_=Su(w[17].description)+"")&&(g.innerHTML=_),T&512&&b!==(b=w[9].gpsLocation+"")&&cn(M,b)},d(w){w&&Re(e)}}}function Vx(i){let e,t,n=i[1]&&_u(i);return{c(){n&&n.c(),e=bi()},m(r,s){n&&n.m(r,s),Ue(r,e,s),t=!0},p(r,[s]){r[1]?n?(n.p(r,s),s&2&&ge(n,1)):(n=_u(r),n.c(),ge(n,1),n.m(e.parentNode,e)):n&&(zn(),we(n,1,1,()=>{n=null}),kn())},i(r){t||(ge(n),t=!0)},o(r){we(n),t=!1},d(r){n&&n.d(r),r&&Re(e)}}}function Su(i){return i.replace(/\n/g,"<br>")}function wu(i){const e=new Date(i),t=e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",hour12:!0}),n=e.toLocaleDateString(void 0,{month:"numeric",day:"numeric",year:"numeric"});return`<span>${t}</span><span style="margin-left: 0.75vh;">${n}</span>`}function Hx(i,e,t){let n,r;ct(i,fa,v=>t(8,n=v)),ct(i,ha,v=>t(9,r=v));let s,o=!1,a=null,l=[{id:"testing",label:"Testing",icon:"wrench",color:"#6ead8a",url:"http://localhost:3000"}],c=[{date:"2025-06-09T03:14:00Z",image:"https://cdn.discordapp.com/attachments/958201168461447178/1284830684371751043/image.png?ex=683a3812&is=6838e692&hm=5ace102785f66498970bd8f0c39f7ff7367584ec4040596fa99c24e429dbb8ea&",title:"\u{1F3C1}\u{1F3C6} GodSpeeds Grand Opening \u{1F3C6}\u{1F3C1}",description:"JDM Carshow and Vehicle Giveaway!",gps:{}},{date:"2025-06-13T17:42:00Z",image:"https://cdn.discordapp.com/attachments/900164862427156570/1377826529744130098/INV_IMAGes.png?ex=683a6073&is=68390ef3&hm=49e678b0a4a36948ab4d4a5155a132b68b9fb23416183ce6205e9b36103c6f4d&",title:"\u{1F4A3}\u{1F4A5} SkellysWrld Tournament \u{1F4A5}\u{1F4A3}",description:`Team death match and Free for all 
 $5K to enter | Winner gets $100K!`,gps:{}}];c=[];let u={wallpaper:"./background.png"},h=!1;function d(v){pt("updateBackgroundImage",v.target.value),v.target.value==""}rt("openTablet",v=>{t(5,u=v.settings),a&&!v.apps.some(w=>w.id===a.id)&&t(2,a=null),t(3,l=v.apps),t(1,o=!0)}),rt("closeTabletFromChild",()=>{!o||(pt("closeTablet"),t(1,o=!1))}),rt("closeTablet",()=>{!o||t(1,o=!1)}),rt("sendAppEvent",v=>{!o||!(s!=null&&s.contentWindow)||s.contentWindow.postMessage(v,"*")});let p="";const g=()=>{const v=new Date;t(7,p=v.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:!0}))},_=setInterval(g,1e3);g(),wr(async()=>{const v=w=>{o&&["Escape"].includes(w.code)&&(pt("closeTablet"),t(1,o=!1))};return window.addEventListener("keydown",v),()=>window.removeEventListener("keydown",v)}),st(()=>clearInterval(_));const m=()=>t(2,a=null),f=()=>t(6,h=!h);function b(v){$n[v?"unshift":"push"](()=>{s=v,t(0,s)})}return[s,o,a,l,c,u,h,p,n,r,d,m,f,b,v=>t(2,a=v)]}class Wx extends At{constructor(e){super(),Tt(this,e,Hx,Vx,xt,{})}}function jx(i){const e=/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([\w-]{11})/,t=i.match(e);return t?t[1]:null}function Xx(){return new Promise(i=>{if(window.YT&&window.YT.Player){i();return}const e=document.createElement("script");e.src="https://www.youtube.com/iframe_api",document.body.appendChild(e),window.onYouTubeIframeAPIReady=()=>{i()}})}function qx(i){let e;const t={};async function n(r,s,o){await e;const a=`ytplayer-${r}`;if(!document.getElementById(a)){const l=document.createElement("div");l.id=a,l.style.position="absolute",l.style.top="-9999px",l.style.left="-9999px",document.body.appendChild(l)}new YT.Player(a,{height:"0",width:"0",videoId:s,playerVars:{autoplay:1,controls:0,modestbranding:1,rel:0},events:{onReady:l=>{t[r]={player:l.target,volume:o,ready:!0},l.target.setVolume(o),l.target.playVideo()}}})}return rt("playYoutube",async r=>{const s=jx(r.url);if(!s){console.warn("Invalid YouTube URL:",r.url);return}if(t[r.id]){t[r.id].player.loadVideoById(s),t[r.id].player.setVolume(r.volume),t[r.id].volume=r.volume;return}await n(r.id,s,r.volume)}),rt("setAudioVolume",r=>{const s=t[r.id];!s||s.ready&&s.player.setVolume(r.volume)}),rt("pauseAudio",({id:r})=>{var s,o;(o=(s=t[r])==null?void 0:s.player)==null||o.pauseVideo()}),rt("resumeAudio",({id:r})=>{var s,o;(o=(s=t[r])==null?void 0:s.player)==null||o.playVideo()}),rt("stopYoutube",({id:r})=>{const s=t[r];if(s){s.player.destroy();const o=document.getElementById(`ytplayer-${r}`);o&&o.remove(),delete t[r]}}),wr(async()=>{e=Xx()}),[]}class Yx extends At{constructor(e){super(),Tt(this,e,qx,null,xt,{})}}function Zx(i){let e;return{c(){e=bi()},m(t,n){Ue(t,e,n)},p(t,[n]){},i:Ot,o:Ot,d(t){t&&Re(e)}}}function Qx(i,e,t){let n=["sn_appearance"],r="sn_appearance";return rt("craftingTable",o=>{}),[r,n,o=>t(0,r=o)]}class Kx extends At{constructor(e){super(),Tt(this,e,Qx,Zx,xt,{})}}function Jx(i){let e,t,n,r,s,o,a,l,c,u,h,d,p;return t=new Wx({}),r=new Fx({}),o=new Ix({}),l=new Ox({}),u=new Yx({}),d=new Kx({}),{c(){e=le("main"),ht(t.$$.fragment),n=xe(),ht(r.$$.fragment),s=xe(),ht(o.$$.fragment),a=xe(),ht(l.$$.fragment),c=xe(),ht(u.$$.fragment),h=xe(),ht(d.$$.fragment),re(e,"class","svelte-ddqiv5"),Ka(e,"dev-image",i[0])},m(g,_){Ue(g,e,_),at(t,e,null),K(e,n),at(r,e,null),K(e,s),at(o,e,null),K(e,a),at(l,e,null),K(e,c),at(u,e,null),K(e,h),at(d,e,null),p=!0},p(g,[_]){(!p||_&1)&&Ka(e,"dev-image",g[0])},i(g){p||(ge(t.$$.fragment,g),ge(r.$$.fragment,g),ge(o.$$.fragment,g),ge(l.$$.fragment,g),ge(u.$$.fragment,g),ge(d.$$.fragment,g),p=!0)},o(g){we(t.$$.fragment,g),we(r.$$.fragment,g),we(o.$$.fragment,g),we(l.$$.fragment,g),we(u.$$.fragment,g),we(d.$$.fragment,g),p=!1},d(g){g&&Re(e),lt(t),lt(r),lt(o),lt(l),lt(u),lt(d)}}}function $x(i,e,t){let n,r,s;ct(i,ha,u=>t(1,n=u)),ct(i,fa,u=>t(2,r=u)),ct(i,df,u=>t(0,s=u));const o=document.documentElement,a=window.getComputedStyle(o);function l(u){o.style.setProperty("--primary",u);const h=We(u);o.style.setProperty("--primary-alpha50",h.alpha(.5).css()),o.style.setProperty("--primary-alpha8",h.alpha(.8).css()),o.style.setProperty("--primary-dark",h.shade(.2).css()),o.style.setProperty("--primary-dark2",h.shade(.2).alpha(.85).css()),o.style.setProperty("--primary-dark2-alpha",h.shade(.8).alpha(.85).css())}const c=a.getPropertyValue("--primary").trim();return l(c),rt("setThemeColor",u=>{l(u)}),rt("setupTabletData",u=>{Xr(fa,r=u.settings,r),Xr(ha,n=u.locale,n)}),rt("setClipboard",u=>{const h=document.createElement("textarea");h.value=u,document.body.appendChild(h),h.select(),document.execCommand("copy"),document.body.removeChild(h)}),rt("getTimeOffset",u=>{const h=Math.floor(Date.now()/1e3),d=u-h;pt("setTimeOffset",d)}),[s]}class eM extends At{constructor(e){super(),Tt(this,e,$x,Jx,xt,{})}}new eM({target:document.getElementById("app")});pt("uiLoaded");
