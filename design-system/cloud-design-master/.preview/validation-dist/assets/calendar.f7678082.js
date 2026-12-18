import{r as t,az as o,U as a}from"./index.b76b8796.js";import{s as l}from"./styled-components.browser.esm.aa7dca2f.js";import{s as p}from"./solarlunar.min.a3bb29d0.js";function i(e){console.log(e.format("L"))}function f(){const e=t.exports.createElement("div",null,t.exports.createElement(o,{onSelect:i,defaultValue:a().add(1,"days")}));return t.exports.createElement(x,null,e)}const x=l.div``;var v=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));function b(e){console.log(e)}function y(){const e=t.exports.createElement("div",{className:"wrapped-calendar"},t.exports.createElement(o,{onSelect:b,shape:"card"}));return t.exports.createElement(g,null,e)}const g=l.div`
  .wrapped-calendar {
    width: 300px;
    border: 1px solid #c4c6cf;
    border-radius: 3px;
    padding: 8px;
  }
`;var _=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"}));const s=a(),h=s.clone().localeData(),m=h.monthsShort();function E(e){const n=e.date();if(s.month()!==e.month())return n;let c;switch(n){case 1:c=[{type:"primary",content:"Event 1"},{type:"normal",content:"Event 2"}];break;case 10:c=[{type:"normal",content:"Event 3"},{type:"normal",content:"Event 4"}];break;case 11:c=[{type:"primary",content:"Event 5"},{type:"primary",content:"Event 6"}];break;default:c=[]}return t.exports.createElement("div",{className:"custom-calendar-cell"},t.exports.createElement("div",{className:"custom-calendar-cell-value"},n),t.exports.createElement("div",{className:"custom-calendar-cell-content"},t.exports.createElement("ul",{className:"event-list"},c.map((d,u)=>t.exports.createElement("li",{className:`${d.type}-event`,key:u},d.content)))))}function S(e){return s.month()===e.month()?t.exports.createElement("div",null,t.exports.createElement("div",null,m[e.month()]),t.exports.createElement("div",null,"Events")):m[e.month()]}function C(){const e=t.exports.createElement(o,{dateCellRender:E,monthCellRender:S});return t.exports.createElement($,null,e)}const $=l.div`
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
`;var D=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));function O(e){console.log(e.format("L"))}function j(e,n){console.log("Visible month changed to %s from <%s>",e.format("YYYY-MM"),n)}function M(){const e=t.exports.createElement(o,{onSelect:O,defaultVisibleMonth:()=>a("2018-01","YYYY-MM",!0),onVisibleMonthChange:j});return t.exports.createElement(w,null,e)}const w=l.div``;var z=Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"}));const N=a(),P=function(e){return e.valueOf()>N.valueOf()};function T(){const e=t.exports.createElement("div",{className:"wrapped-calendar"},t.exports.createElement(o,{disabledDate:P,shape:"card"}));return t.exports.createElement(Y,null,e)}const Y=l.div`
  .wrapped-calendar {
    width: 300px;
    border: 1px solid #c4c6cf;
    border-radius: 3px;
    padding: 8px;
  }
`;var k=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));a.locale("zh-cn");function L(){const e=t.exports.createElement(o,null);return t.exports.createElement(V,null,e)}const V=l.div``;var R=Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"}));function U(e){console.log(e.format("L"))}function q(e){const n=p.solar2lunar(e.year(),e.month(),e.date());return t.exports.createElement("div",{className:"custom-cell"},e.date(),t.exports.createElement("span",null,n.lDay===1?n.monthCn:n.dayCn))}function A(){const e=t.exports.createElement("div",null,t.exports.createElement(o,{onSelect:U,dateCellRender:q,defaultValue:a().add(1,"days")}));return t.exports.createElement(B,null,e)}const B=l.div`
  .custom-cell {
    width: 100%;
    height: 70px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-end;
  }
`;var F=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));function G(){const e=t.exports.createElement("div",null,t.exports.createElement(o,{shape:"panel",defaultValue:a().add(1,"days")}));return t.exports.createElement(H,null,e)}const H=l.div``;var I=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"}));const r={};r._basic=v;r._card=_;r["_custom-cell"]=D;r["_default-visible-month"]=z;r._disabled=k;r._locale=R;r._lunar=F;r._panel=I;export{r as default};
