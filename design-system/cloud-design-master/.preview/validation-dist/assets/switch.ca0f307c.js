import{r as e,a7 as n,b as c,B as i}from"./index.b76b8796.js";import{s as o}from"./styled-components.browser.esm.aa7dca2f.js";function u(t){console.log(`switch to ${t}`)}function d(){const t=e.exports.createElement("div",null,e.exports.createElement(n,{checkedChildren:"on",onChange:u,unCheckedChildren:"off","aria-label":"accessible switch"}));return e.exports.createElement(m,null,t)}const m=o.div`
  .large-width {
    width: 100px;
  }
`;var p=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"}));function h(t){console.log(`switch to ${t}`)}function x(){const t=e.exports.createElement("div",null,e.exports.createElement(n,{defaultChecked:!1,onChange:h}));return e.exports.createElement(f,null,t)}const f=o.div`
  .large-width {
    width: 100px;
  }
`;var b=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"}));function r(t){console.log(`switch to ${t}`)}function g(){const t=e.exports.createElement("div",null,e.exports.createElement(n,{checkedChildren:"on",unCheckedChildren:"off",onChange:r}),e.exports.createElement("br",null),e.exports.createElement(n,{checkedChildren:"\u5DF2\u542F\u7528",unCheckedChildren:"\u5DF2\u5173\u95ED",onChange:r,style:{width:76}}),e.exports.createElement("br",null),e.exports.createElement(n,{checkedChildren:e.exports.createElement(c,{type:"select",size:"xs"}),unCheckedChildren:e.exports.createElement(c,{type:"close",size:"xs"}),onChange:r}));return e.exports.createElement(E,null,t)}const E=o.div``;var C=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"}));const _=()=>{const[t,a]=e.exports.useState(!0),s=()=>{a(!t)};return e.exports.createElement("div",null,e.exports.createElement(n,{disabled:t,defaultChecked:!0}),e.exports.createElement("br",null),e.exports.createElement(i,{type:"primary",onClick:s},"Toggle disabled"))};function y(){const t=e.exports.createElement(_,null);return e.exports.createElement(v,null,t)}const v=o.div``;var S=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"}));function $(){const t=e.exports.createElement("div",null,e.exports.createElement(n,null),e.exports.createElement("br",null),e.exports.createElement(n,{size:"small"}));return e.exports.createElement(k,null,t)}const k=o.div`
  .line {
    margin-bottom: 10px;
  }
  .next-switch {
    margin-right: 20px;
  }
`;var w=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"}));const l={};l._accessibility=p;l._basic=b;l["_checked-children"]=C;l._disabled=S;l._size=w;export{l as default};
