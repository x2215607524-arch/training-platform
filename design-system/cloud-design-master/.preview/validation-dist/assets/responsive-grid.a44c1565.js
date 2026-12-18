import{r as e,a5 as o,ah as s}from"./index.b76b8796.js";import{s as l}from"./styled-components.browser.esm.aa7dca2f.js";const{Cell:t}=s,n=["desktop","tablet","phone"];class i extends e.exports.Component{constructor(){super(...arguments),this.state={device:"desktop"},this.onChange=r=>{this.setState({device:r})}}render(){const{device:r}=this.state;return e.exports.createElement("div",{className:"list"},e.exports.createElement(o.Group,{shape:"button",onChange:this.onChange,dataSource:n,defaultValue:"desktop"}),e.exports.createElement("br",null),e.exports.createElement("br",null),e.exports.createElement("div",{className:`list-item ${r}`},e.exports.createElement(s,{gap:10,device:r},e.exports.createElement(t,{className:"mygrid grid-12",colSpan:12},"12"),e.exports.createElement(t,{className:"mygrid grid-6",colSpan:6},"6"),e.exports.createElement(t,{className:"mygrid grid-6",colSpan:6},"6"),e.exports.createElement(t,{className:"mygrid grid-4",colSpan:4},"4"),e.exports.createElement(t,{className:"mygrid grid-4",colSpan:4},"4"),e.exports.createElement(t,{className:"mygrid grid-4",colSpan:4},"4"),e.exports.createElement(t,{className:"mygrid grid-3",colSpan:3},"3"),e.exports.createElement(t,{className:"mygrid grid-3",colSpan:3},"3"),e.exports.createElement(t,{className:"mygrid grid-3",colSpan:3},"3"),e.exports.createElement(t,{className:"mygrid grid-3",colSpan:3},"3"))))}}function c(){const a=e.exports.createElement(i,null);return e.exports.createElement(d,null,a)}const d=l.div`
  .list {
    position: relative;
  }
  .list-item {
    position: relative;
    border: 1px solid #eee;
    margin-bottom: 20px;
  }
  .phone {
    width: 30%;
  }
  .tablet {
    width: 60%;
  }
  .child {
    width: 100%;
    height: 100%;
    background: 'red';
  }
  .mygrid {
    display: block;
    text-align: center;
    height: 40px;
    line-height: 40px;
  }
  .grid-12 {
    background: rgba(59, 154, 255, 0.25);
  }
  .grid-6 {
    background: rgba(59, 154, 255, 1);
  }
  .grid-4 {
    background: rgba(59, 154, 255, 0.25);
  }
  .grid-3 {
    background: rgba(59, 154, 255, 1);
  }
`;var m=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"}));const p={};p._basic=m;export{p as default};
