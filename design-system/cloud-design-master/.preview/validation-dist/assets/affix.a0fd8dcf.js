import{r as e,ad as o,B as r}from"./index.b76b8796.js";import{s as a}from"./styled-components.browser.esm.aa7dca2f.js";class c extends e.exports.Component{_containerRefHandler(n){this.container=n}render(){return e.exports.createElement("div",{className:"custom-affix-container",ref:this._containerRefHandler.bind(this)},e.exports.createElement("div",{className:"affix-wrapper"},e.exports.createElement(o,{container:()=>this.container,offsetTop:0,useAbsolute:!0},e.exports.createElement(r,{type:"secondary"},"Absolute Position Affixed"))))}}function i(){const t=e.exports.createElement(c,null);return e.exports.createElement(f,null,t)}const f=a.div`
  .custom-affix-container {
    height: 150px;
    overflow-y: scroll;
    background: url(https://img.alicdn.com/tfs/TB1AbJXSpXXXXXJXpXXXXXXXXXX-32-32.jpg)
      repeat 50% 50%;
  }

  .custom-affix-container .affix-wrapper {
    padding-top: 100px;
    height: 500px;
  }
`;var p=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"}));function m(){const t=e.exports.createElement("div",null,e.exports.createElement(o,null,e.exports.createElement(r,{type:"secondary"},"Basic Affixed Button")),e.exports.createElement("br",null),e.exports.createElement("span",null,"Scroll window to see button affixed."));return e.exports.createElement(u,null,t)}const u=a.div``;var d=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"}));class x extends e.exports.Component{_containerRefHandler(n){this.container=n}render(){return e.exports.createElement("div",{className:"custom-affix-container",ref:this._containerRefHandler.bind(this)},e.exports.createElement("div",{className:"affix-wrapper"},e.exports.createElement(o,{container:()=>this.container,offsetTop:0},e.exports.createElement(r,{type:"secondary"},"Custom Container Affixed"))))}}function X(){const t=e.exports.createElement(x,null);return e.exports.createElement(y,null,t)}const y=a.div`
  .custom-affix-container {
    height: 150px;
    overflow-y: scroll;
    background: url(https://img.alicdn.com/tfs/TB1AbJXSpXXXXXJXpXXXXXXXXXX-32-32.jpg)
      repeat 50% 50%;
  }

  .custom-affix-container .affix-wrapper {
    padding-top: 50px;
    height: 500px;
  }
`;var _=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"}));function b(){const t=e.exports.createElement(o,{offsetBottom:0},e.exports.createElement(r,{type:"secondary"},"Custom Offset Affixed"));return e.exports.createElement(E,null,t)}const E=a.div``;var h=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"}));class v extends e.exports.Component{constructor(n){super(n),this.onAffix=l=>{this.setState({affixed:l})},this.state={affixed:!1}}render(){const n=this.state;return e.exports.createElement("div",null,e.exports.createElement(o,{onAffix:this.onAffix,style:{display:"inline-flex"}},e.exports.createElement(r,{type:"primary"},n.affixed?"Affixed Button":"Unaffixed Button")))}}function g(){const t=e.exports.createElement(v,null);return e.exports.createElement(S,null,t)}const S=a.div``;var A=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"}));const s={};s["_absolute-position"]=p;s._basic=d;s["_custom-container"]=_;s["_custom-offset"]=h;s["_on-affix"]=A;export{s as default};
