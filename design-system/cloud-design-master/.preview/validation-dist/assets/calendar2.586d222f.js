import{r as t,M as a}from"./index.b76b8796.js";import{s as o}from"./styled-components.browser.esm.aa7dca2f.js";import{C as r}from"./index.cf25c52b.js";import{s as u}from"./solarlunar.min.a3bb29d0.js";function p(e){console.log(e.format("L"))}function i(){const e=t.exports.createElement("div",null,t.exports.createElement(r,{onSelect:p,defaultValue:a().add(1,"days")}));return t.exports.createElement(f,null,e)}const f=o.div``;var x=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"}));function v(e){console.log(e)}function b(){const e=t.exports.createElement("div",{className:"wrapped-calendar"},t.exports.createElement(r,{onSelect:v,shape:"card"}));return t.exports.createElement(y,null,e)}const y=o.div`
  .wrapped-calendar {
    width: 300px;
    border: 1px solid #eee;
    border-radius: 3px;
  }
`;var g=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"}));const d=a();function E(e){const n=e.date();if(d.month()!==e.month())return n;let c;switch(n){case 1:c=[{type:"primary",content:"Event 1"},{type:"normal",content:"Event 2"}];break;case 10:c=[{type:"normal",content:"Event 3"},{type:"normal",content:"Event 4"}];break;case 11:c=[{type:"primary",content:"Event 5"},{type:"primary",content:"Event 6"}];break;default:c=[]}return t.exports.createElement("div",{className:"custom-calendar-cell"},t.exports.createElement("div",{className:"custom-calendar-cell-value"},n),t.exports.createElement("div",{className:"custom-calendar-cell-content"},t.exports.createElement("ul",{className:"event-list"},c.map((s,m)=>t.exports.createElement("li",{className:`${s.type}-event`,key:m},s.content)))))}function _(e){return d.month()===e.month()?t.exports.createElement("div",null,t.exports.createElement("div",null,e.month()),t.exports.createElement("div",null,"Events")):e.month()}function h(){const e=t.exports.createElement(r,{dateCellRender:E,monthCellRender:_});return t.exports.createElement(S,null,e)}const S=o.div`
  .custom-calendar-guide {
    width: 270px;
    border: 1px solid #c4c6cf;
    border-radius: 3px;
    overflow: hidden;
    margin-top: 20px;
  }

  .custom-calendar-cell-content {
    height: 50px;
    text-align: left;
  }

  .event-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .primary-event {
    color: white;
    background: red;
    border-radius: 3px;
    padding-left: 10px;
    margin-bottom: 3px;
  }

  .normal-event {
    color: white;
    background: blue;
    border-radius: 3px;
    padding-left: 10px;
    margin-bottom: 3px;
  }
`;var C=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"}));function $(e){console.log(e.format("L"))}function j(e,n){console.log("Visible month changed to %s from <%s>",e.format("YYYY-MM"),n)}function O(){const e=t.exports.createElement(r,{onSelect:$,defaultPanelValue:()=>a("2018-01","YYYY-MM",!0),onPanelChange:j});return t.exports.createElement(D,null,e)}const D=o.div``;var w=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"}));const M=a(),N=function(e){return e.valueOf()>M.valueOf()};function P(){const e=t.exports.createElement("div",{className:"wrapped-calendar"},t.exports.createElement(r,{disabledDate:N,shape:"card"}));return t.exports.createElement(Y,null,e)}const Y=o.div`
  .wrapped-calendar {
    width: 300px;
    border: 1px solid #f0f0f0;
    border-radius: 3px;
    padding: 8px;
  }
`;var z=Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"}));function T(e){console.log(e.format())}function k(e){const n=u.solar2lunar(e.year(),e.month(),e.date());return t.exports.createElement("div",{className:"custom-cell"},e.date(),t.exports.createElement("span",null,n.lDay===1?n.monthCn:n.dayCn))}function V(){const e=t.exports.createElement("div",null,t.exports.createElement(r,{onSelect:T,dateCellRender:k,defaultValue:a().add(1,"days")}));return t.exports.createElement(L,null,e)}const L=o.div`
  .custom-cell {
    width: 100%;
    height: 70px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-end;
  }
`;var R=Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"}));function q(){const e=t.exports.createElement("div",{style:{border:"1px solid #f0f0f0"}},t.exports.createElement(r,{shape:"panel",defaultValue:a().add(1,"days")}));return t.exports.createElement(A,null,e)}const A=o.div``;var B=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"}));const l={};l._basic=x;l._card=g;l["_custom-cell"]=C;l["_default-visible-month"]=w;l._disabled=z;l._lunar=R;l._panel=B;export{l as default};
