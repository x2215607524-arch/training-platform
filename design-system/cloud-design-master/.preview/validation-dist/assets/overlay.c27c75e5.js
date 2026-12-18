import{r as e,ak as l,B as r,e as d}from"./index.b76b8796.js";import{s as n}from"./styled-components.browser.esm.aa7dca2f.js";function x(){const o=e.exports.createElement("div",{id:"containerId",className:"overlay-container"},e.exports.createElement(l,{target:"containerId",visible:!0,align:"br tl"},e.exports.createElement(r,null,"br tl")),e.exports.createElement(l,{target:"containerId",visible:!0,align:"tc tc"},e.exports.createElement(r,null,"tc tc")),e.exports.createElement(l,{target:"containerId",visible:!0,align:"bl tr"},e.exports.createElement(r,null,"bl tr")),e.exports.createElement(l,{target:"containerId",visible:!0,align:"cr cr"},e.exports.createElement(r,null,"cr cr")),e.exports.createElement(l,{target:"containerId",visible:!0,align:"br br"},e.exports.createElement(r,null,"br br")),e.exports.createElement(l,{target:"containerId",visible:!0,align:"tc bc"},e.exports.createElement(r,null,"tc bc")),e.exports.createElement(l,{target:"containerId",visible:!0,align:"bl bl"},e.exports.createElement(r,null,"bl bl")),e.exports.createElement(l,{target:"containerId",visible:!0,align:"cl cl"},e.exports.createElement(r,null,"cl cl")),e.exports.createElement(l,{target:"containerId",visible:!0,align:"cc cc"},e.exports.createElement(r,null,"cc cc")));return e.exports.createElement(u,null,o)}const u=n.div`
  .overlay-container {
    position: relative;
    height: 150px;
    margin: 50px;
    border: 1px solid #eee;
    overflow: auto;
    text-align: center;
  }
`;var g=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"}));class b extends e.exports.Component{constructor(t){super(t),this.onClick=()=>{this.setState({visible:!0})},this.onClose=()=>{this.setState({visible:!1})},this.state={visible:!1}}render(){return e.exports.createElement("div",null,e.exports.createElement(r,{onClick:this.onClick,ref:t=>{this.btn=t}},"Open"),e.exports.createElement(l,{visible:this.state.visible,safeNode:()=>this.btn,align:"cc cc",hasMask:!0,disableScroll:!0,onRequestClose:this.onClose},e.exports.createElement("span",{className:"overlay-demo"},"Hello World From Overlay!")))}}function f(){const o=e.exports.createElement(b,null);return e.exports.createElement(v,null,o)}const v=n.div`
  .overlay-demo {
    width: 300px;
    height: 100px;
    padding: 10px;
    border: 1px solid #efefef;
    background: #ffffff;
    box-shadow: 2px 2px 20px rgba(0, 0, 0, 0.15);
  }
`;var h=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));class E extends e.exports.Component{constructor(t){super(t),this.onClick=()=>{this.setState({visible:!this.state.visible})},this.onClose=()=>{this.setState({visible:!1})},this.state={visible:!1}}render(){return e.exports.createElement("div",null,e.exports.createElement(r,{onClick:this.onClick,ref:t=>{this.btn=t}},"Toggle visible"),e.exports.createElement(l,{visible:this.state.visible,target:()=>this.btn,safeNode:()=>this.btn,onRequestClose:this.onClose},e.exports.createElement("span",{className:"overlay-demo"},"Hello World From Overlay!")))}}function y(){const o=e.exports.createElement(E,null);return e.exports.createElement(_,null,o)}const _=n.div`
  .overlay-demo {
    width: 300px;
    height: 100px;
    padding: 10px;
    border: 1px solid #efefef;
    background: #ffffff;
    box-shadow: 2px 2px 20px rgba(0, 0, 0, 0.15);
  }
`;var C=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"}));const{Popup:i}=l;class S extends e.exports.Component{constructor(t){super(t),this.onVisibleChange=s=>{this.setState({visible:s})},this.onGroupVisibleChange=s=>{this.setState({groupVisible:s})},this.state={visible:!1}}render(){return e.exports.createElement("div",null,e.exports.createElement("div",null,e.exports.createElement(i,{trigger:e.exports.createElement(r,null,"Open"),triggerType:"click",visible:this.state.visible,onVisibleChange:this.onVisibleChange},e.exports.createElement("span",{className:"overlay-demo"},"Hello World From Popup!"))),e.exports.createElement("br",null),e.exports.createElement("div",null,e.exports.createElement(i,{trigger:e.exports.createElement(r,{style:{marginRight:"50px"},ref:t=>{this.btn1=t}},"Paired Popup 1"),triggerType:"click",visible:this.state.groupVisible,safeNode:[()=>this.btn2,()=>this.overlay2],onVisibleChange:this.onGroupVisibleChange},e.exports.createElement("span",{className:"overlay-demo",ref:t=>{this.overlay1=t}},"Hello World From Popup!")),e.exports.createElement(i,{trigger:e.exports.createElement(r,{ref:t=>{this.btn2=t}},"Paired Popup 2"),triggerType:"click",visible:this.state.groupVisible,safeNode:[()=>this.btn1,()=>this.overlay1],onVisibleChange:this.onGroupVisibleChange},e.exports.createElement("span",{className:"overlay-demo",ref:t=>{this.overlay2=t}},"Hello World From Popup!"))))}}function P(){const o=e.exports.createElement(S,null);return e.exports.createElement(k,null,o)}const k=n.div`
  .overlay-demo {
    width: 300px;
    height: 100px;
    padding: 10px;
    border: 1px solid #eee;
    background: #ffffff;
    box-shadow: 2px 2px 20px rgba(0, 0, 0, 0.15);
  }
`;var O=Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"}));const{Popup:c}=l;function N(){const o=e.exports.createElement(c,{trigger:e.exports.createElement(r,null,"Open first overlay"),triggerType:"click"},e.exports.createElement("div",{className:"overlay-demo"},e.exports.createElement(c,{trigger:e.exports.createElement(r,null,"Open second overlay"),triggerType:"click",container:t=>t.parentNode},e.exports.createElement("div",{className:"overlay-demo"},e.exports.createElement("p",null,"Hello World From Second Overlay!"))),e.exports.createElement("p",null,"Hello World From First Overlay!")));return e.exports.createElement(T,null,o)}const T=n.div`
  .overlay-demo {
    width: 300px;
    height: 100px;
    padding: 10px;
    border: 1px solid #eee;
    background: #ffffff;
    box-shadow: 2px 2px 20px rgba(0, 0, 0, 0.15);
  }
`;var $=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));const{Popup:m}=l;function w(){const o=e.exports.createElement("div",null,e.exports.createElement(m,{trigger:e.exports.createElement(r,null,"Open"),triggerType:"click"},e.exports.createElement("span",{className:"overlay-demo"},"Hello World From Popup!")),e.exports.createElement("br",null),e.exports.createElement("br",null),e.exports.createElement(m,{trigger:e.exports.createElement(d,{placeholder:"Use Down Arrow to open"}),triggerType:"click",triggerClickKeycode:40},e.exports.createElement("span",{className:"overlay-demo"},"Hello World From Popup!")));return e.exports.createElement(j,null,o)}const j=n.div`
  .overlay-demo {
    width: 300px;
    height: 100px;
    padding: 10px;
    border: 1px solid #999999;
    background: #ffffff;
    box-shadow: 2px 2px 20px rgba(0, 0, 0, 0.15);
  }
`;var D=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"}));const{Popup:F}=l;function H(){const o=e.exports.createElement("div",{className:"scroll-container"},e.exports.createElement(F,{trigger:e.exports.createElement(r,null,"Open"),triggerType:"click",container:t=>t.parentNode},e.exports.createElement("div",{className:"overlay-demo"},"Hello World From Popup!")),e.exports.createElement("div",{style:{height:"300px"}}));return e.exports.createElement(I,null,o)}const I=n.div`
  .overlay-demo {
    width: 300px;
    height: 100px;
    padding: 10px;
    border: 1px solid #eee;
    background: #ffffff;
    box-shadow: 2px 2px 20px rgba(0, 0, 0, 0.15);
  }

  .scroll-container {
    position: relative;
    height: 150px;
    padding: 10px;
    border: 1px solid #eee;
    overflow: auto;
  }
`;var V=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"}));const{Popup:p}=l;function W(){const o=e.exports.createElement("div",null,e.exports.createElement(p,{trigger:e.exports.createElement(r,null,"click"),triggerType:"click"},e.exports.createElement("span",{className:"overlay-demo"},"Click to open Popup!")),e.exports.createElement(p,{trigger:e.exports.createElement(r,null,"hover"),triggerType:"hover"},e.exports.createElement("span",{className:"overlay-demo"},"Hover to open Popup!")),e.exports.createElement(p,{trigger:e.exports.createElement(r,null,"focus"),triggerType:"focus"},e.exports.createElement("span",{className:"overlay-demo"},"Focus to open Popup!")));return e.exports.createElement(M,null,o)}const M=n.div`
  .overlay-demo {
    width: 300px;
    height: 100px;
    padding: 10px;
    border: 1px solid #eee;
    background: #ffffff;
    box-shadow: 2px 2px 20px rgba(0, 0, 0, 0.15);
  }
  .next-btn:not(last-child) {
    margin-right: 20px;
  }
`;var z=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"}));const a={};a._align=g;a._backdrop=h;a._baisc=C;a._controlled=O;a._nested=$;a._popup=D;a._scroll=V;a["_trigger-type"]=z;export{a as default};
