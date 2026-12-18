import{r as o,ap as pe,a1 as he,aq as ve,a0 as p,B as O,R as E,F as X,e as T}from"./index.b76b8796.js";import{a as ye,u as be,s as g}from"./styled-components.browser.esm.aa7dca2f.js";var ee={},h={};function ge(t){if(t.sheet)return t.sheet;for(var e=0;e<document.styleSheets.length;e++)if(document.styleSheets[e].ownerNode===t)return document.styleSheets[e]}function xe(t){var e=document.createElement("style");return e.setAttribute("data-emotion",t.key),t.nonce!==void 0&&e.setAttribute("nonce",t.nonce),e.appendChild(document.createTextNode("")),e}var te=function(){function t(n){this.isSpeedy=n.speedy===void 0?!0:n.speedy,this.tags=[],this.ctr=0,this.nonce=n.nonce,this.key=n.key,this.container=n.container,this.before=null}var e=t.prototype;return e.insert=function(r){if(this.ctr%(this.isSpeedy?65e3:1)===0){var a=xe(this),i;this.tags.length===0?i=this.before:i=this.tags[this.tags.length-1].nextSibling,this.container.insertBefore(a,i),this.tags.push(a)}var l=this.tags[this.tags.length-1];if(this.isSpeedy){var s=ge(l);try{var c=r.charCodeAt(1)===105&&r.charCodeAt(0)===64;s.insertRule(r,c?0:s.cssRules.length)}catch{}}else l.appendChild(document.createTextNode(r));this.ctr++},e.flush=function(){this.tags.forEach(function(r){return r.parentNode.removeChild(r)}),this.tags=[],this.ctr=0},t}(),F="/*|*/",Ee=F+"}";function we(t){t&&P.current.insert(t+"}")}var P={current:null},Se=function(e,n,r,a,i,l,s,c,m,u){switch(e){case 1:{switch(n.charCodeAt(0)){case 64:return P.current.insert(n+";"),"";case 108:if(n.charCodeAt(2)===98)return""}break}case 2:{if(c===0)return n+F;break}case 3:switch(c){case 102:case 112:return P.current.insert(r[0]+n),"";default:return n+(u===0?F:"")}case-2:n.split(Ee).forEach(we)}},_e=function(e){e===void 0&&(e={});var n=e.key||"css",r;e.prefix!==void 0&&(r={prefix:e.prefix});var a=new ye(r),i={},l;{l=e.container||document.head;var s=document.querySelectorAll("style[data-emotion-"+n+"]");Array.prototype.forEach.call(s,function(u){var d=u.getAttribute("data-emotion-"+n);d.split(" ").forEach(function(f){i[f]=!0}),u.parentNode!==l&&l.appendChild(u)})}var c;a.use(e.stylisPlugins)(Se),c=function(d,f,y,j){var z=f.name;P.current=y,a(d,f.styles),j&&(m.inserted[z]=!0)};var m={key:n,sheet:new te({key:n,container:l,nonce:e.nonce,speedy:e.speedy}),nonce:e.nonce,inserted:i,registered:{},insert:c};return m},Ce=!0;function ne(t,e,n){var r="";return n.split(" ").forEach(function(a){t[a]!==void 0?e.push(t[a]):r+=a+" "}),r}var q=function(e,n,r){var a=e.key+"-"+n.name;if((r===!1||Ce===!1)&&e.registered[a]===void 0&&(e.registered[a]=n.styles),e.inserted[n.name]===void 0){var i=n;do e.insert("."+a,i,e.sheet,!0),i=i.next;while(i!==void 0)}};function Oe(t){for(var e=0,n,r=0,a=t.length;a>=4;++r,a-=4)n=t.charCodeAt(r)&255|(t.charCodeAt(++r)&255)<<8|(t.charCodeAt(++r)&255)<<16|(t.charCodeAt(++r)&255)<<24,n=(n&65535)*1540483477+((n>>>16)*59797<<16),n^=n>>>24,e=(n&65535)*1540483477+((n>>>16)*59797<<16)^(e&65535)*1540483477+((e>>>16)*59797<<16);switch(a){case 3:e^=(t.charCodeAt(r+2)&255)<<16;case 2:e^=(t.charCodeAt(r+1)&255)<<8;case 1:e^=t.charCodeAt(r)&255,e=(e&65535)*1540483477+((e>>>16)*59797<<16)}return e^=e>>>13,e=(e&65535)*1540483477+((e>>>16)*59797<<16),((e^e>>>15)>>>0).toString(36)}function Pe(t){var e={};return function(n){return e[n]===void 0&&(e[n]=t(n)),e[n]}}var ke=/[A-Z]|^ms/g,Ne=/_EMO_([^_]+?)_([^]*?)_EMO_/g,re=function(e){return e.charCodeAt(1)===45},I=function(e){return e!=null&&typeof e!="boolean"},M=Pe(function(t){return re(t)?t:t.replace(ke,"-$&").toLowerCase()}),W=function(e,n){switch(e){case"animation":case"animationName":if(typeof n=="string")return n.replace(Ne,function(r,a,i){return v={name:a,styles:i,next:v},a})}return be[e]!==1&&!re(e)&&typeof n=="number"&&n!==0?n+"px":n};function S(t,e,n,r){if(n==null)return"";if(n.__emotion_styles!==void 0)return n;switch(typeof n){case"boolean":return"";case"object":{if(n.anim===1)return v={name:n.name,styles:n.styles,next:v},n.name;if(n.styles!==void 0){var a=n.next;if(a!==void 0)for(;a!==void 0;)v={name:a.name,styles:a.styles,next:v},a=a.next;var i=n.styles+";";return i}return Ae(t,e,n)}case"function":{if(t!==void 0){var l=v,s=n(t);return v=l,S(t,e,s,r)}break}}if(e==null)return n;var c=e[n];return c!==void 0&&!r?c:n}function Ae(t,e,n){var r="";if(Array.isArray(n))for(var a=0;a<n.length;a++)r+=S(t,e,n[a],!1);else for(var i in n){var l=n[i];if(typeof l!="object")e!=null&&e[l]!==void 0?r+=i+"{"+e[l]+"}":I(l)&&(r+=M(i)+":"+W(i,l)+";");else if(Array.isArray(l)&&typeof l[0]=="string"&&(e==null||e[l[0]]===void 0))for(var s=0;s<l.length;s++)I(l[s])&&(r+=M(i)+":"+W(i,l[s])+";");else{var c=S(t,e,l,!1);switch(i){case"animation":case"animationName":{r+=M(i)+":"+c+";";break}default:r+=i+"{"+c+"}"}}}return r}var K=/label:\s*([^\s;\n{]+)\s*;/g,v,_=function(e,n,r){if(e.length===1&&typeof e[0]=="object"&&e[0]!==null&&e[0].styles!==void 0)return e[0];var a=!0,i="";v=void 0;var l=e[0];l==null||l.raw===void 0?(a=!1,i+=S(r,n,l,!1)):i+=l[0];for(var s=1;s<e.length;s++)i+=S(r,n,e[s],i.charCodeAt(i.length-1)===46),a&&(i+=l[s]);K.lastIndex=0;for(var c="",m;(m=K.exec(i))!==null;)c+="-"+m[1];var u=Oe(i)+c;return{name:u,styles:i,next:v}},V=Object.prototype.hasOwnProperty,ae=o.exports.createContext(typeof HTMLElement!="undefined"?_e():null),k=o.exports.createContext({}),je=ae.Provider,N=function(e){var n=function(a,i){return o.exports.createElement(ae.Consumer,null,function(l){return e(a,l,i)})};return o.exports.forwardRef(n)},R="__EMOTION_TYPE_PLEASE_DO_NOT_USE__",ze=function(e,n){var r={};for(var a in n)V.call(n,a)&&(r[a]=n[a]);return r[R]=e,r},Te=function(){return null},U=function(e,n,r,a){var i=r===null?n.css:n.css(r);typeof i=="string"&&e.registered[i]!==void 0&&(i=e.registered[i]);var l=n[R],s=[i],c="";typeof n.className=="string"?c=ne(e.registered,s,n.className):n.className!=null&&(c=n.className+" ");var m=_(s);q(e,m,typeof l=="string"),c+=e.key+"-"+m.name;var u={};for(var d in n)V.call(n,d)&&d!=="css"&&d!==R&&(u[d]=n[d]);u.ref=a,u.className=c;var f=o.exports.createElement(l,u),y=o.exports.createElement(Te,null);return o.exports.createElement(o.exports.Fragment,null,y,f)},Me=N(function(t,e,n){return typeof t.css=="function"?o.exports.createElement(k.Consumer,null,function(r){return U(e,t,r,n)}):U(e,t,null,n)});function oe(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return _(e)}var H=function(e,n){var r=arguments;if(n==null||!V.call(n,"css"))return o.exports.createElement.apply(void 0,r);var a=r.length,i=new Array(a);i[0]=Me,i[1]=ze(e,n);for(var l=2;l<a;l++)i[l]=r[l];return o.exports.createElement.apply(null,i)},De=N(function(t,e){var n=t.styles;if(typeof n=="function")return o.exports.createElement(k.Consumer,null,function(a){var i=_([n(a)]);return o.exports.createElement(G,{serialized:i,cache:e})});var r=_([n]);return o.exports.createElement(G,{serialized:r,cache:e})}),G=function(t){pe(e,t);function e(r,a,i){return t.call(this,r,a,i)||this}var n=e.prototype;return n.componentDidMount=function(){this.sheet=new te({key:this.props.cache.key+"-global",nonce:this.props.cache.sheet.nonce,container:this.props.cache.sheet.container});var a=document.querySelector("style[data-emotion-"+this.props.cache.key+'="'+this.props.serialized.name+'"]');a!==null&&this.sheet.tags.push(a),this.props.cache.sheet.tags.length&&(this.sheet.before=this.props.cache.sheet.tags[0]),this.insertStyles()},n.componentDidUpdate=function(a){a.serialized.name!==this.props.serialized.name&&this.insertStyles()},n.insertStyles=function(){if(this.props.serialized.next!==void 0&&q(this.props.cache,this.props.serialized.next,!0),this.sheet.tags.length){var a=this.sheet.tags[this.sheet.tags.length-1].nextElementSibling;this.sheet.before=a,this.sheet.flush()}this.props.cache.insert("",this.props.serialized,this.sheet,!1)},n.componentWillUnmount=function(){this.sheet.flush()},n.render=function(){return null},e}(o.exports.Component),$e=function(){var e=oe.apply(void 0,arguments),n="animation-"+e.name;return{name:n,styles:"@keyframes "+n+"{"+e.styles+"}",anim:1,toString:function(){return"_EMO_"+this.name+"_"+this.styles+"_EMO_"}}},Fe=function t(e){for(var n=e.length,r=0,a="";r<n;r++){var i=e[r];if(i!=null){var l=void 0;switch(typeof i){case"boolean":break;case"object":{if(Array.isArray(i))l=t(i);else{l="";for(var s in i)i[s]&&s&&(l&&(l+=" "),l+=s)}break}default:l=i}l&&(a&&(a+=" "),a+=l)}}return a};function Re(t,e,n){var r=[],a=ne(t,r,n);return r.length<2?n:a+e(r)}var Be=function(){return null},Le=N(function(t,e){return o.exports.createElement(k.Consumer,null,function(n){var r=!1,a=function(){for(var u=arguments.length,d=new Array(u),f=0;f<u;f++)d[f]=arguments[f];var y=_(d,e.registered);return q(e,y,!1),e.key+"-"+y.name},i=function(){for(var u=arguments.length,d=new Array(u),f=0;f<u;f++)d[f]=arguments[f];return Re(e.registered,a,Fe(d))},l={css:a,cx:i,theme:n},s=t.children(l);r=!0;var c=o.exports.createElement(Be,null);return o.exports.createElement(o.exports.Fragment,null,c,s)})}),qe=Object.freeze(Object.defineProperty({__proto__:null,ClassNames:Le,Global:De,createElement:H,jsx:H,keyframes:$e,CacheProvider:je,ThemeContext:k,withEmotionCache:N,css:oe},Symbol.toStringTag,{value:"Module"})),ie=he(qe);Object.defineProperty(h,"__esModule",{value:!0});h.default=fe;h.skeletonStyles=h.skeletonKeyframes=h.defaultHighlightColor=h.defaultBaseColor=void 0;Ve(o.exports);var x=ie;function Ve(t){return t&&t.__esModule?t:{default:t}}function Y(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable})),n.push.apply(n,r)}return n}function Ie(t){for(var e=1;e<arguments.length;e++){var n=arguments[e]!=null?arguments[e]:{};e%2?Y(n,!0).forEach(function(r){We(t,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):Y(n).forEach(function(r){Object.defineProperty(t,r,Object.getOwnPropertyDescriptor(n,r))})}return t}function We(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function le(){var t=Ke([`
  0% {
    background-position: -200px 0;
  }
  `,`
  100% {
    background-position: calc(200px + 100%) 0;
  }
`]);return le=function(){return t},t}function Ke(t,e){return e||(e=t.slice(0)),Object.freeze(Object.defineProperties(t,{raw:{value:Object.freeze(e)}}))}var C="#eee";h.defaultBaseColor=C;var se="#f5f5f5";h.defaultHighlightColor=se;var ce=function(e,n){return(0,x.keyframes)(le(),n>0?"".concat(Math.floor(1/(e+n)*e*100),`% {
    background-position: calc(200px + 100%) 0;
  }`):void 0)};h.skeletonKeyframes=ce;var ue=(0,x.css)("background-color:",C,";background-image:linear-gradient( 90deg,",C,",",se,",",C," );background-size:200px 100%;background-repeat:no-repeat;border-radius:4px;display:inline-block;line-height:1;width:100%;;label:skeletonStyles;");h.skeletonStyles=ue;function fe(t){for(var e=t.count,n=t.duration,r=t.width,a=t.wrapper,i=t.height,l=t.circle,s=t.delay,c=t.style,m=t.className,u=[],d=0;d<e;d++){var f={};r!==null&&(f.width=r),i!==null&&(f.height=i),r!==null&&i!==null&&l&&(f.borderRadius="50%");var y="react-loading-skeleton";m&&(y+=" "+m),u.push((0,x.jsx)("span",{key:d,className:y,css:(0,x.css)(ue," animation:",ce(n,s)," ",n+s,"s ease-in-out infinite;label:Skeleton;"),style:Ie({},c,{},f)},"\u200C"))}return(0,x.jsx)("span",null,a?u.map(function(j,z){return(0,x.jsx)(a,{key:z},j,"\u200C")}):u)}fe.defaultProps={count:1,duration:1.2,width:null,wrapper:null,height:null,circle:!1,delay:0};var A={};Object.defineProperty(A,"__esModule",{value:!0});A.default=void 0;var Ue=He(o.exports),Z=ie,J=h;function de(){if(typeof WeakMap!="function")return null;var t=new WeakMap;return de=function(){return t},t}function He(t){if(t&&t.__esModule)return t;if(t===null||w(t)!=="object"&&typeof t!="function")return{default:t};var e=de();if(e&&e.has(t))return e.get(t);var n={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in t)if(Object.prototype.hasOwnProperty.call(t,a)){var i=r?Object.getOwnPropertyDescriptor(t,a):null;i&&(i.get||i.set)?Object.defineProperty(n,a,i):n[a]=t[a]}return n.default=t,e&&e.set(t,n),n}function w(t){return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?w=function(n){return typeof n}:w=function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},w(t)}function Ge(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function Q(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}function Ye(t,e,n){return e&&Q(t.prototype,e),n&&Q(t,n),t}function Ze(t,e){return e&&(w(e)==="object"||typeof e=="function")?e:Je(t)}function Je(t){if(t===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function B(t){return B=Object.setPrototypeOf?Object.getPrototypeOf:function(n){return n.__proto__||Object.getPrototypeOf(n)},B(t)}function Qe(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),e&&L(t,e)}function L(t,e){return L=Object.setPrototypeOf||function(r,a){return r.__proto__=a,r},L(t,e)}function Xe(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}var me=function(t){Qe(e,t);function e(){return Ge(this,e),Ze(this,B(e).apply(this,arguments))}return Ye(e,[{key:"render",value:function(){var r=this.props,a=r.color,i=r.highlightColor,l=r.children,s=(0,Z.css)(".react-loading-skeleton{background-color:",a,";background-image:linear-gradient( 90deg,",a,",",i,",",a," );};label:SkeletonTheme;");return(0,Z.jsx)("div",{css:s},l)}}]),e}(Ue.Component);A.default=me;Xe(me,"defaultProps",{color:J.defaultBaseColor,highlightColor:J.defaultHighlightColor});(function(t){Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"default",{enumerable:!0,get:function(){return e.default}}),Object.defineProperty(t,"SkeletonTheme",{enumerable:!0,get:function(){return n.default}});var e=r(h),n=r(A);function r(a){return a&&a.__esModule?a:{default:a}}})(ee);var et=ve(ee);class tt extends o.exports.Component{constructor(e,n){super(e,n),this.onClose=()=>{this.setState({visible:!1})},this.state={visible:!1}}onClick(){this.setState({visible:!this.state.visible})}render(){return o.exports.createElement("span",null,o.exports.createElement(p,{visible:this.state.visible,fullScreen:!0,safeNode:this.btn,onVisibleChange:this.onClose.bind(this)},o.exports.createElement(O,{onClick:this.onClick.bind(this),ref:e=>this.btn=e},"Full Screen")))}}function nt(){const t=o.exports.createElement(tt,null);return o.exports.createElement(rt,null,t)}const rt=g.div``;var at=Object.freeze(Object.defineProperty({__proto__:null,default:nt},Symbol.toStringTag,{value:"Module"}));function ot(){const t=o.exports.createElement("div",null,o.exports.createElement(p,{tip:"\u52A0\u8F7D\u4E2D..."},o.exports.createElement("div",{className:"demo-basic"},"basic usage")));return o.exports.createElement(it,null,t)}const it=g.div`
  .demo-title-basic {
    margin: 0 60px 0 60px;
  }

  .demo-basic {
    width: 120px;
    text-align: center;
    padding: 50px;
  }
`;var lt=Object.freeze(Object.defineProperty({__proto__:null,default:ot},Symbol.toStringTag,{value:"Module"}));class st extends o.exports.Component{constructor(e,n){super(e,n),this.onClose=()=>{this.setState({visible:!1})},this.state={visible:!1}}onClick(){this.setState({visible:!this.state.visible})}render(){return o.exports.createElement("span",null,o.exports.createElement(p,{visible:this.state.visible,fullScreen:!0,safeNode:this.btn,onVisibleChange:this.onClose.bind(this)},o.exports.createElement(O,{onClick:this.onClick.bind(this),ref:e=>this.btn=e},"Full Screen")))}}function ct(){const t=o.exports.createElement(st,null);return o.exports.createElement(ut,null,t)}const ut=g.div``;var ft=Object.freeze(Object.defineProperty({__proto__:null,default:ct},Symbol.toStringTag,{value:"Module"}));const dt=o.exports.createElement("div",{className:"load-container load1"},o.exports.createElement("div",{className:"loader"},"loading...")),mt=o.exports.createElement("div",{className:"load-container load7"},o.exports.createElement("div",{className:"loader"},"loading..."));function pt(){const t=o.exports.createElement("div",null,o.exports.createElement(p,{tip:"default"},o.exports.createElement("div",{className:"demo"},"test")),o.exports.createElement(p,{indicator:dt},o.exports.createElement("div",{className:"demo"},"test")),o.exports.createElement(p,{indicator:mt},o.exports.createElement("div",{className:"demo"},"test")));return o.exports.createElement(ht,null,t)}const ht=g.div`
  .demo {
    width: 200px;
    text-align: center;
    padding: 50px;
  }
  .next-loading {
    margin-bottom: 5px;
  }

  /* start copy from here */

  .load-container {
    margin: 0 auto;
    position: relative;
  }

  /* animation 1 */
  .load1 .loader,
  .load1 .loader:before,
  .load1 .loader:after {
    background: #5584ff;
    color: #5584ff;
    -webkit-animation: load1 1s infinite ease-in-out;
    animation: load1 1s infinite ease-in-out;
    width: 1em;
    height: 4em;
  }
  .load1 .loader:before,
  .load1 .loader:after {
    position: absolute;
    top: 0;
    content: '';
  }
  .load1 .loader:before {
    left: -1.5em;
    -webkit-animation-delay: -0.32s;
    animation-delay: -0.32s;
  }
  .load1 .loader {
    text-indent: -9999em;
    margin: 0 auto !important;
    position: relative;
    font-size: 11px;
    -webkit-animation-delay: -0.16s;
    animation-delay: -0.16s;
  }
  .load1 .loader:after {
    left: 1.5em;
  }
  @-webkit-keyframes load1 {
    0%,
    80%,
    100% {
      box-shadow: 0 0;
      height: 4em;
    }
    40% {
      box-shadow: 0 -2em;
      height: 5em;
    }
  }
  @keyframes load1 {
    0%,
    80%,
    100% {
      box-shadow: 0 0;
      height: 4em;
    }
    40% {
      box-shadow: 0 -2em;
      height: 5em;
    }
  }

  /* animation 2 */
  .load7 .loader:before,
  .load7 .loader:after,
  .load7 .loader {
    border-radius: 50%;
    width: 2.5em;
    height: 2.5em;
    -webkit-animation-fill-mode: both;
    animation-fill-mode: both;
    -webkit-animation: load7 1.8s infinite ease-in-out;
    animation: load7 1.8s infinite ease-in-out;
    top: -36px;
  }
  .load7 .loader {
    margin: 0 auto !important;
    font-size: 10px;
    position: relative;
    text-indent: -9999em;
    -webkit-animation-delay: -0.16s;
    animation-delay: -0.16s;
  }
  .load7 .loader:before {
    left: -3.5em;
    -webkit-animation-delay: -0.32s;
    animation-delay: -0.32s;
  }
  .load7 .loader:after {
    left: 3.5em;
  }
  .load7 .loader:before,
  .load7 .loader:after {
    content: '';
    position: absolute;
    top: 0;
  }
  @-webkit-keyframes load7 {
    0%,
    80%,
    100% {
      box-shadow: 0 2.5em 0 -1.3em #5584ff;
    }
    40% {
      box-shadow: 0 2.5em 0 0 #5584ff;
    }
  }
  @keyframes load7 {
    0%,
    80%,
    100% {
      box-shadow: 0 2.5em 0 -1.3em #5584ff;
    }
    40% {
      box-shadow: 0 2.5em 0 0 #5584ff;
    }
  }
`;var vt=Object.freeze(Object.defineProperty({__proto__:null,default:pt},Symbol.toStringTag,{value:"Module"}));function yt(){const t=o.exports.createElement("div",null,o.exports.createElement(p,{tip:o.exports.createElement("span",null,"default = large")},o.exports.createElement("div",{className:"demo-size"},"test")),o.exports.createElement(p,{tip:"large",size:"large"},o.exports.createElement("div",{className:"demo-size"},"test")),o.exports.createElement(p,{tip:"medium",size:"medium"},o.exports.createElement("div",{className:"demo-size"},"test")));return o.exports.createElement(bt,null,t)}const bt=g.div`
  .demo-size {
    width: 200px;
    text-align: center;
    padding: 50px;
  }
  .next-loading {
    margin-bottom: 5px;
  }
`;var gt=Object.freeze(Object.defineProperty({__proto__:null,default:yt},Symbol.toStringTag,{value:"Module"}));const xt=t=>E.createElement("div",null,E.createElement("div",{style:{width:400}},E.createElement(et,{count:5})),E.createElement("p",null,"\u672C\u9AA8\u67B6\u5C4F\u7EC4\u4EF6\u5BFC\u51FA\u81EA",E.createElement("a",{href:"https://www.npmjs.com/package/react-loading-skeleton",target:"_blank"},"react-loading-skeleton"),"\uFF0C\u66F4\u591A\u7528\u6CD5\u8BF7\u67E5\u9605\u5B83\u7684\u6587\u6863\u3002"));var Et=Object.freeze(Object.defineProperty({__proto__:null,default:xt},Symbol.toStringTag,{value:"Module"}));const D=X.Item,$={labelCol:{fixedSpan:4},wrapperCol:{span:18}};class wt extends o.exports.Component{constructor(e){super(e),this.state={visible:!1}}setVisible(e){this.setState({visible:e})}render(){const e=()=>o.exports.createElement(X,{style:{width:500}},o.exports.createElement(D,{label:"Username",...$},o.exports.createElement(T,null)),o.exports.createElement(D,{label:"Password",...$},o.exports.createElement(T,{htmlType:"password",placeholder:"please input"})),o.exports.createElement(D,{label:"Detail",...$},o.exports.createElement(T,{multiple:!0}))),n=()=>o.exports.createElement("div",{style:{paddingLeft:80}},o.exports.createElement(O,{onClick:this.setVisible.bind(this,!0),type:"primary"},"Submit"),o.exports.createElement(O,{onClick:this.setVisible.bind(this,!1),style:{marginLeft:5}},"Cancel"));return o.exports.createElement("div",null,o.exports.createElement(p,{visible:this.state.visible,shape:"fusion-reactor"},o.exports.createElement(e,null)),o.exports.createElement(n,null))}}function St(){const t=o.exports.createElement(wt,null);return o.exports.createElement(_t,null,t)}const _t=g.div``;var Ct=Object.freeze(Object.defineProperty({__proto__:null,default:St},Symbol.toStringTag,{value:"Module"}));function Ot(){const t=o.exports.createElement("div",null,o.exports.createElement(p,{tip:o.exports.createElement("span",null,"default=bottom")},o.exports.createElement("div",{className:"demo-tip"},"default")),o.exports.createElement(p,{tip:"right",tipAlign:"right"},o.exports.createElement("div",{className:"demo-tip"},"right")),o.exports.createElement(p,{tip:"bottom",tipAlign:"bottom"},o.exports.createElement("div",{className:"demo-tip"},"bottom")));return o.exports.createElement(Pt,null,t)}const Pt=g.div`
  .demo-tip {
    width: 200px;
    text-align: center;
    padding: 50px;
  }
  .next-loading {
    margin-bottom: 5px;
  }
`;var kt=Object.freeze(Object.defineProperty({__proto__:null,default:Ot},Symbol.toStringTag,{value:"Module"}));const b={};b._accessibility=at;b._basic=lt;b._fullscreen=ft;b._indicator=vt;b._size=gt;b._skeleton=Et;b._state=Ct;b._tipAlign=kt;export{b as default};
