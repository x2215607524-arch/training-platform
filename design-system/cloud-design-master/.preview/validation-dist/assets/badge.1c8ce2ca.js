import{r as e,b as l,B as s}from"./index.b76b8796.js";import{s as n}from"./styled-components.browser.esm.aa7dca2f.js";import{N as t}from"./index.e4d4db0c.js";function c(){const r=e.exports.createElement("div",null,e.exports.createElement(t,{count:5},e.exports.createElement("a",{href:"#",className:"basic-example"},e.exports.createElement("span",{className:"next-sr-only"},"unread messages"))));return e.exports.createElement(p,null,r)}const p=n.div`
  .basic-example {
    display: inline-block;
    width: 42px;
    height: 42px;
    border-radius: 8px;
    background: #eee;
  }

  .next-badge {
    margin-right: 16px;
  }
`;var m=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"}));function i(){const r=e.exports.createElement("div",null,e.exports.createElement(t,{count:5},e.exports.createElement("a",{href:"#",className:"basic-example"})),e.exports.createElement(t,{count:0,showZero:!0},e.exports.createElement("a",{href:"#",className:"basic-example"})));return e.exports.createElement(d,null,r)}const d=n.div`
  .basic-example {
    display: inline-block;
    width: 42px;
    height: 42px;
    border-radius: 8px;
    background: #eee;
  }

  .next-badge {
    margin-right: 16px;
  }
`;var u=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"}));function x(){const r=e.exports.createElement("a",{href:"#"},e.exports.createElement(t,{count:5},e.exports.createElement("span",{className:"basic-example"})));return e.exports.createElement(h,null,r)}const h=n.div`
  .basic-example {
    display: inline-block;
    width: 42px;
    height: 42px;
    border-radius: 8px;
    background: #eee;
  }

  .next-badge {
    margin-right: 16px;
  }
`;var b=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"}));function E(){const r=e.exports.createElement("div",null,e.exports.createElement(t,{content:"hot",style:{backgroundColor:"#FC0E3D",color:"#FFFFFF"}},e.exports.createElement("a",{href:"#",className:"head-example"})),e.exports.createElement(t,{content:e.exports.createElement(l,{type:"error"}),style:{backgroundColor:"transparent",color:"red",padding:0}},e.exports.createElement("a",{href:"#",className:"head-example"})));return e.exports.createElement(g,null,r)}const g=n.div`
  .next-badge {
    margin-right: 24px;
  }
  .head-example {
    display: inline-block;
    width: 42px;
    height: 42px;
    border-radius: 8px;
    background-color: #eee;
  }
`;var f=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"}));function y(){const r=e.exports.createElement("div",null,e.exports.createElement(t,{dot:!0},e.exports.createElement(l,{type:"email"})),e.exports.createElement(t,{count:0,dot:!0},e.exports.createElement(l,{type:"email"})),e.exports.createElement(t,{dot:!0},e.exports.createElement("a",{href:"#"},"A Link")));return e.exports.createElement(_,null,r)}const _=n.div`
  .next-badge {
    margin-right: 16px;
  }
`;var v=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"}));const S=s.Group;class k extends e.exports.Component{constructor(a){super(a),this.state={count:0,show:!0},this.increase=this.increase.bind(this),this.decrease=this.decrease.bind(this),this.onClick=this.onClick.bind(this)}increase(){const a=this.state.count+1;this.setState({count:a})}decrease(){let a=this.state.count-1;a<0&&(a=0),this.setState({count:a})}onClick(){this.setState({show:!this.state.show})}render(){return e.exports.createElement("div",null,e.exports.createElement("div",{className:"change-count"},e.exports.createElement(t,{count:this.state.count},e.exports.createElement("a",{href:"#",className:"head-example"},e.exports.createElement("span",{className:"next-sr-only"},"unread messages"))),e.exports.createElement(t,{count:this.state.count,showZero:!0},e.exports.createElement("a",{href:"#",className:"head-example"},e.exports.createElement("span",{className:"next-sr-only"},"unread messages"))),e.exports.createElement(S,null,e.exports.createElement(s,{"aria-label":"add",onClick:this.increase},e.exports.createElement(l,{type:"add"})),e.exports.createElement(s,{"aria-label":"minus",onClick:this.decrease},e.exports.createElement(l,{type:"minus"})))),e.exports.createElement("div",null,e.exports.createElement(t,{dot:this.state.show},e.exports.createElement("a",{href:"#",className:"head-example"})),e.exports.createElement(s,{onClick:this.onClick},"Toggle Display")))}}function C(){const r=e.exports.createElement(k,null);return e.exports.createElement(N,null,r)}const N=n.div`
  .next-badge {
    margin-right: 16px;
  }
  .change-count {
    margin-bottom: 16px;
  }
  .head-example {
    display: inline-block;
    width: 42px;
    height: 42px;
    border-radius: 8px;
    background: #eee;
  }
`;var j=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));function w(){const r=e.exports.createElement("div",null,e.exports.createElement(t,{count:25}),e.exports.createElement(t,{count:4,style:{backgroundColor:"#fff",color:"#999",border:"1px solid #d9d9d9"}}),e.exports.createElement(t,{count:109,style:{backgroundColor:"#87d068"}}),e.exports.createElement(t,{dot:!0}),e.exports.createElement(t,{content:"hot",style:{backgroundColor:"#FC0E3D",color:"#FFFFFF"}}));return e.exports.createElement(O,null,r)}const O=n.div`
  .next-badge {
    margin-right: 16px;
  }
`;var F=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"}));function $(){const r=e.exports.createElement("div",null,e.exports.createElement(t,{count:99},e.exports.createElement("a",{href:"#",className:"head-example"})),e.exports.createElement(t,{count:100},e.exports.createElement("a",{href:"#",className:"head-example"})),e.exports.createElement(t,{count:100,overflowCount:10},e.exports.createElement("a",{href:"#",className:"head-example"})),e.exports.createElement(t,{count:1e3,overflowCount:999},e.exports.createElement("a",{href:"#",className:"head-example"})));return e.exports.createElement(D,null,r)}const D=n.div`
  .next-badge {
    margin-right: 16px;
  }
  .head-example {
    display: inline-block;
    width: 42px;
    height: 42px;
    border-radius: 8px;
    background: #eee;
  }
`;var T=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"}));const o={};o._accessibility=m;o._basic=u;o._clickable=b;o._content=f;o._dot=v;o["_dynamic-content"]=j;o["_no-wrapper"]=F;o._overflowCount=T;export{o as default};
