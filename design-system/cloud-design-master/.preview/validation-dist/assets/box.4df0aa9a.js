import{r as e,g as t,a7 as l}from"./index.b76b8796.js";import{s as o}from"./styled-components.browser.esm.aa7dca2f.js";class n extends e.exports.Component{render(){return e.exports.createElement("div",{className:"list"},e.exports.createElement("div",{className:"list-item"},e.exports.createElement(t,{direction:"row",align:"center",style:{height:90}},e.exports.createElement(t,{className:"box-180-50"}),e.exports.createElement(t,{className:"box-180-50"}),e.exports.createElement(t,{className:"box-180-50"}),e.exports.createElement(t,{className:"box-180-50"}))),e.exports.createElement("div",{className:"list-item"},e.exports.createElement(t,{direction:"row",justify:"center"},e.exports.createElement(t,{className:"box-180-50"}),e.exports.createElement(t,{className:"box-180-50"}),e.exports.createElement(t,{className:"box-180-50"}),e.exports.createElement(t,{className:"box-180-50"}))),e.exports.createElement("div",{className:"list-item"},e.exports.createElement(t,{direction:"row",justify:"center",padding:20},e.exports.createElement(t,{className:"box-180-50"}),e.exports.createElement(t,{className:"box-180-50"}),e.exports.createElement(t,{className:"box-180-50"}),e.exports.createElement(t,{className:"box-180-50"}))))}}function i(){const r=e.exports.createElement(n,null);return e.exports.createElement(c,null,r)}const c=o.div`
  .list {
    position: relative;
  }
  .list-item {
    position: relative;
    background: #ddd;
    border: 1px solid #eee;
    margin-bottom: 20px;
  }
  .box-180-50 {
    background: #5584ff;
    width: 180px;
    height: 50px;
    border: 1px solid #ddd;
  }
  .box {
    background: #5584ff;
    min-height: 100%;
  }
  .distinct {
    background: #46bc15;
  }
`;var m=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"}));class x extends e.exports.Component{render(){return e.exports.createElement("div",{className:"list"},e.exports.createElement("div",{className:"list-item"},e.exports.createElement(t,{spacing:20},e.exports.createElement("div",{className:"border-box height-30"}),e.exports.createElement("div",{className:"border-box height-30"}),e.exports.createElement("div",{className:"border-box height-30"}),e.exports.createElement("div",{className:"border-box height-30"}))))}}function d(){const r=e.exports.createElement(x,null);return e.exports.createElement(p,null,r)}const p=o.div`
  .list {
    position: relative;
  }
  .list-item {
    position: relative;
    background: #ddd;
    border: 1px solid #eee;
    margin-bottom: 20px;
  }
  .child {
    width: 100%;
    height: 100%;
    background: 'red';
  }
  .border-box {
    background: #5584ff;
  }
  .height-30 {
    height: 30px;
  }
`;var b=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"}));class h extends e.exports.Component{render(){return e.exports.createElement("div",{className:"list"},e.exports.createElement("div",{className:"list-item"},e.exports.createElement(t,{spacing:20},e.exports.createElement("div",{className:"box height-30"}),e.exports.createElement("div",{className:"box height-30"}),e.exports.createElement("div",{className:"box height-30"}),e.exports.createElement("div",{className:"box height-30"}))),e.exports.createElement("div",{className:"list-item"},e.exports.createElement(t,{spacing:20,direction:"row"},e.exports.createElement("div",{className:"box width-30 height-30"}),e.exports.createElement("div",{className:"box width-30 height-30"}),e.exports.createElement("div",{className:"box width-30 height-30"}),e.exports.createElement("div",{className:"box width-30 height-30"}))))}}function E(){const r=e.exports.createElement(h,null);return e.exports.createElement(g,null,r)}const g=o.div`
  .list {
    position: relative;
  }
  .list-item {
    position: relative;
    background: #ddd;
    border: 1px solid #eee;
    margin-bottom: 20px;
    min-height: 30px;
  }
  .box {
    background: #5584ff;
  }

  .height-30 {
    height: 30px;
  }

  .width-30 {
    width: 30px;
  }
`;var u=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"}));class v extends e.exports.Component{render(){return e.exports.createElement("div",{className:"list"},e.exports.createElement("div",{className:"list-item"},e.exports.createElement(t,{direction:"row",align:"center",padding:20,className:"box"},e.exports.createElement("div",{className:"box-180-50"}),e.exports.createElement("div",{className:"box-180-50"}),e.exports.createElement("div",{className:"box-180-50"}),e.exports.createElement("div",{className:"box-180-50"}))),e.exports.createElement("div",{className:"list-item"},e.exports.createElement(t,{direction:"row"},e.exports.createElement(t,{className:"box-180-50 box"}),e.exports.createElement(t,{className:"box-180-50 box"}),e.exports.createElement(t,{margin:[0,20],className:"box-180-50 box"}),e.exports.createElement(t,{className:"box-180-50 box"}))))}}function N(){const r=e.exports.createElement(v,null);return e.exports.createElement(f,null,r)}const f=o.div`
  .list {
    position: relative;
  }
  .list-item {
    position: relative;
    background: #ddd;
    border: 1px solid #eee;
    margin-bottom: 20px;
  }
  .box-180-50 {
    width: 180px;
    height: 50px;
    border: 1px solid #5584ff;
    background: #fff;
  }
  .box {
    background: #5584ff;
    min-height: 100%;
    border: 1px solid #ddd;
  }
  .distinct {
    background: #46bc15;
  }
`;var w=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));class _ extends e.exports.Component{constructor(){super(...arguments),this.state={wrap:!0},this.onSwitchChange=a=>{this.setState({wrap:a})}}render(){return e.exports.createElement("div",{className:"list"},e.exports.createElement(l,{style:{width:70},defaultChecked:!0,checkedChildren:"wrap",onChange:this.onSwitchChange}),e.exports.createElement("div",{className:"list-item"},e.exports.createElement(t,{spacing:20,wrap:this.state.wrap,direction:"row"},e.exports.createElement("div",{className:"box-180-50"}),e.exports.createElement("div",{className:"box-180-50"}),e.exports.createElement("div",{className:"box-180-50"}),e.exports.createElement("div",{className:"box-180-50"}),e.exports.createElement("div",{className:"box-180-50"}),e.exports.createElement("div",{className:"box-180-50"}),e.exports.createElement("div",{className:"box-180-50"}),e.exports.createElement("div",{className:"box-180-50"}),e.exports.createElement("div",{className:"box-180-50"}))))}}function y(){const r=e.exports.createElement(_,null);return e.exports.createElement(S,null,r)}const S=o.div`
  .list {
    position: relative;
  }
  .list-item {
    position: relative;
    background: #ddd;
    border: 1px solid #eee;
    margin-bottom: 20px;
    min-height: 50px;
  }
  .box-180-50 {
    background: #5584ff;
    width: 180px;
    height: 50px;
  }
`;var k=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"}));const s={};s["_align&justify"]=m;s._basic=b;s._direction=u;s["_padding&margin"]=w;s._wrap=k;export{s as default};
