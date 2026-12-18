import{r as t,N as o}from"./index.b76b8796.js";import{s as n}from"./styled-components.browser.esm.aa7dca2f.js";const i=[],u=(e="index")=>e%3===0?t.exports.createElement("li",{key:`key-${e}`,style:{lineHeight:"30px",background:"#5f83ff",color:"#fff"}},"key-",e):t.exports.createElement("li",{key:`key-${e}`,style:{lineHeight:"20px"}},"key-",e);for(let e=0;e<1e3;e++)i.push(u(e));const c=t.exports.createElement("div",{className:"virtual-box"},t.exports.createElement(o,null,i));function p(){const e=c;return t.exports.createElement(d,null,e)}const d=n.div`
  .virtual-box {
    height: 200px;
    width: 200px;
    border: 1px solid #ddd;
    overflow: auto;
  }
  .virtual-box ul {
    padding: 0;
    margin: 0;
    list-style: none;
  }
  .virtual-box li {
    padding-left: 10px;
    border-bottom: 1px solid #333;
  }
`;var m=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"}));const a=[];function x(e){return t.exports.createElement("li",{key:`key-${e}`,style:{lineHeight:"20px"}},"key-",e)}function f(e){for(let r=0;r<e;r++)a.push(x(r))}class b extends t.exports.Component{constructor(){super(...arguments),this.state={initial:50,dataSource:f(1e3)}}onClick(){this.setState({initial:this.state.initial+20})}render(){return t.exports.createElement("div",null,t.exports.createElement("button",{onClick:this.onClick.bind(this)},"jump to ",this.state.initial+20),t.exports.createElement("br",null),t.exports.createElement("br",null),t.exports.createElement("div",{className:"virtual-box"},t.exports.createElement(o,{ref:"virtual",jumpIndex:this.state.initial},a)))}}function g(){const e=t.exports.createElement(b,null);return t.exports.createElement(h,null,e)}const h=n.div`
  .virtual-box {
    height: 200px;
    width: 200px;
    border: 1px solid #ddd;
    overflow: auto;
  }
  .virtual-box ul {
    padding: 0;
    margin: 0;
    list-style: none;
  }
  .virtual-box li {
    padding-left: 10px;
    border-bottom: 1px solid #333;
  }
`;var y=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"}));const s=[];function v(e){return e%3===0?t.exports.createElement("li",{key:`key-${e}`,style:{lineHeight:"30px",background:"#5f83ff",color:"#fff"}},"key-",e):t.exports.createElement("li",{key:`key-${e}`,style:{lineHeight:"20px"}},"key-",e)}function E(e){for(let r=0;r<e;r++)s.push(v(r))}class k extends t.exports.Component{constructor(){super(...arguments),this.state={initial:20,dataSource:E(1e3)}}componentDidMount(){setTimeout(()=>{this.refs.virtual.getInstance().scrollTo(50)},200)}getHeight(r){return r%3===0?30:20}onClick(){this.setState({initial:this.state.initial+20})}render(){return t.exports.createElement("div",null,t.exports.createElement("button",{onClick:this.onClick.bind(this)},"jump to ",this.state.initial+20),t.exports.createElement("br",null),t.exports.createElement("br",null),t.exports.createElement("div",{className:"virtual-box"},t.exports.createElement(o,{ref:"virtual",jumpIndex:this.state.initial,itemSizeGetter:this.getHeight.bind(this)},s)))}}function S(){const e=t.exports.createElement(k,null);return t.exports.createElement(_,null,e)}const _=n.div`
  .virtual-box {
    height: 200px;
    width: 200px;
    border: 1px solid #ddd;
    overflow: auto;
  }
  .virtual-box ul {
    padding: 0;
    margin: 0;
    list-style: none;
  }
  .virtual-box li {
    padding-left: 10px;
    border-bottom: 1px solid #333;
  }
`;var $=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"}));const l={};l._basic=m;l["_initial-index"]=y;l["_item-size-getter"]=$;export{l as default};
