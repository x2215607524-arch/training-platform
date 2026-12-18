import{r as e,a8 as n,B as i,H as l,b as h,a5 as x}from"./index.b76b8796.js";import{s}from"./styled-components.browser.esm.aa7dca2f.js";const u=[["\u4E2D\u65871","Open the refrigerator door"],["\u4E2D\u65872","Put the elephant in the refrigerator"],["\u4E2D\u65873","Close the refrigerator door"]].map((r,t)=>e.exports.createElement(n.Item,{"aria-current":t===1?"step":null,key:t,title:r[0],content:r[1]}));function b(){const r=e.exports.createElement("div",null,e.exports.createElement("h3",null,"Arrow"),e.exports.createElement(n,{current:1,shape:"arrow"},u),e.exports.createElement("h3",null,"Circle"),e.exports.createElement(n,{current:1,stretch:!0,shape:"circle"},u),e.exports.createElement("h3",null,"Circle(Horizontal content)"),e.exports.createElement(n,{current:1,stretch:!0,shape:"circle",labelPlacement:"hoz"},u),e.exports.createElement("h3",null,"Dot"),e.exports.createElement(n,{current:1,stretch:!0,shape:"dot"},u),e.exports.createElement("h3",null,"Stretch"),e.exports.createElement(n,{current:1,stretch:!0,shape:"dot",labelPlacement:"ver"},e.exports.createElement(n.Item,{title:"\u6B65\u9AA41"}),e.exports.createElement(n.Item,{title:"\u6B65\u9AA42"}),e.exports.createElement(n.Item,{title:"\u6B65\u9AA43"})));return e.exports.createElement(S,null,r)}const S=s.div``;var g=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"}));const p=n.Item,C=i.Group,y={1:function(t){return e.exports.createElement("div",{className:"custom-node1"},e.exports.createElement("span",null,t+1))},2:function(t,o){return e.exports.createElement("div",{className:"custom-node2"},o==="finish"?e.exports.createElement(h,{type:"success"}):e.exports.createElement("span",null,t+1)," ")}},E=["Description1","Description2 --- Very Looooooooooooooooooooooog content","Description3"];class v extends e.exports.Component{constructor(t){super(t),this.state={currentStep:1,stepType:"circle",stepAnimation:!0,labelPlacement:"ver"},this.onClick=this.onClick.bind(this)}next(){const t=this.state.currentStep+1;this.setState({currentStep:t>6?6:t})}prev(){const t=this.state.currentStep-1;this.setState({currentStep:t<0?0:t})}onClick(t){console.log(t),this.setState({currentStep:t})}onStepTypeChange(t){this.setState({stepType:t})}onStepAnimation(t){this.setState({stepAnimation:t})}onLabelPlacementChange(t){this.setState({labelPlacement:t})}onItemRenderChange(t){this.setState({itemRender:y[t],content:E[t]})}render(){const{currentStep:t}=this.state;return e.exports.createElement("div",null,e.exports.createElement("div",{className:"custom-step-option"},e.exports.createElement(l,{innerBefore:"shape:",placeholder:"Choose the dispaly type",onChange:this.onStepTypeChange.bind(this),className:"custom-select",defaultValue:"circle"},["circle","arrow","dot"].map(o=>e.exports.createElement(l.Option,{value:o,key:o},o))),e.exports.createElement(l,{innerBefore:"labelPlacement:",placeholder:"Label placement",onChange:this.onLabelPlacementChange.bind(this),className:"custom-select",defaultValue:"hoz"},["hoz","ver"].map(o=>e.exports.createElement(l.Option,{value:o,key:o},o))),e.exports.createElement(l,{innerBefore:"animation:",placeholder:"Enable animation",onChange:this.onStepAnimation.bind(this),className:"custom-select",defaultValue:!0},[!0,!1].map((o,c)=>e.exports.createElement(l.Option,{value:o,key:c},o?"on":"off"))),e.exports.createElement(l,{innerBefore:"render:",placeholder:"Choose itemRender",onChange:this.onItemRenderChange.bind(this),className:"custom-select",defaultValue:0},["ItemRender","ItemRender1","ItemRender2"].map((o,c)=>e.exports.createElement(l.Option,{value:c,key:c},o)))),e.exports.createElement(n,{itemRender:this.state.itemRender,current:t,shape:this.state.stepType,animation:this.state.stepAnimation,labelPlacement:this.state.labelPlacement},e.exports.createElement(p,{title:"Step 1",onClick:this.onClick,content:"Description"}),e.exports.createElement(p,{title:"Step 2",onClick:this.onClick,content:"Description"}),e.exports.createElement(p,{title:"Step 3",onClick:this.onClick,content:this.state.content||"Description1"}),e.exports.createElement(p,{title:"Step 4",onClick:this.onClick,content:"Description"}),e.exports.createElement(p,{title:"Step 5",onClick:this.onClick,content:"Description"}),e.exports.createElement(p,{title:"Step 6",onClick:this.onClick,content:"Description"})),e.exports.createElement("div",{className:"steps-content"},E[t]),e.exports.createElement("br",null),e.exports.createElement("br",null),e.exports.createElement(C,null,e.exports.createElement(i,{onClick:this.prev.bind(this),type:"primary",disabled:t===0},"Backward"),e.exports.createElement(i,{onClick:this.next.bind(this),type:"primary",disabled:t===5},"Forward")))}}function k(){const r=e.exports.createElement(v,null);return e.exports.createElement(I,null,r)}const I=s.div`
  .custom-step-option {
    margin-bottom: 20px;
  }

  .custom-select {
    margin-right: 20px;
  }
  .next-input-inner.next-before {
    margin-left: 8px;
  }
  .fusion-demo-item {
    margin: 15px 0;
  }
  .custom-node1 {
    height: 100%;
    width: 100%;
    border-radius: 20%;
    border: 1px dashed #3e71f1;
    text-align: center;
  }
  .custom-node1 span {
    font-size: 12px;

    position: absolute;
    top: 50%;
    text-align: center;
    width: 100%;
    left: 0;
    transform: translateY(-50%);
  }
  .custom-node2 {
    height: 100%;
    width: 100%;
    border-radius: 20%;
    border: 1px dashed #3e71f1;
    text-align: center;
    background: #3e71f1;
    color: #fff;
    position: relative;
  }

  .custom-node2 span,
  .custom-node2 i {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 0;
    width: 100%;
    text-align: center;
  }
  .steps-content {
    margin-top: 16px;
    border: 1px dashed #e9e9e9;
    border-radius: 2px;
    background-color: #fafafa;
    min-height: 200px;
    text-align: center;
    padding-top: 80px;
  }
`;var _=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"}));const f=["one","two","three","four"];function w(r){return e.exports.createElement("div",{className:"custom-node1"},e.exports.createElement("span",null,r+1))}function O(r,t){return e.exports.createElement("div",{className:"custom-node2"},t==="finish"?e.exports.createElement(h,{type:"success"}):e.exports.createElement("span",null,r+1)," ")}function D(){const r=e.exports.createElement("div",{className:"fusion-demo"},e.exports.createElement("div",{className:"fusion-demo-item"},e.exports.createElement(n,{current:2,animation:!1,itemRender:w},f.map(t=>e.exports.createElement(n.Item,{key:t,title:t})))),e.exports.createElement("div",{className:"fusion-demo-item"},e.exports.createElement(n,{current:2,animation:!1,itemRender:O},f.map(t=>e.exports.createElement(n.Item,{key:t,title:t})))));return e.exports.createElement(P,null,r)}const P=s.div`
  .fusion-demo-item {
    margin: 15px 0;
  }
  .custom-node1 {
    height: 100%;
    width: 100%;
    border-radius: 20%;
    border: 1px dashed #3e71f1;
    text-align: center;
  }
  .custom-node1 span {
    font-size: 12px;

    position: absolute;
    top: 50%;
    text-align: center;
    width: 100%;
    left: 0;
    transform: translateY(-50%);
  }
  .custom-node2 {
    height: 100%;
    width: 100%;
    border-radius: 20%;
    border: 1px dashed #3e71f1;
    text-align: center;
    background: #3e71f1;
    color: #fff;
    position: relative;
  }

  .custom-node2 span,
  .custom-node2 i {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 0;
    width: 100%;
    text-align: center;
  }
`;var $=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"}));const z=()=>{const[r,t]=e.exports.useState([]),o=()=>{const c={type:"null",fieldName:"null"},d=[...r,c];t(d)};return e.exports.createElement("div",null,r&&r.length>0&&r.map((c,d)=>e.exports.createElement("div",{key:`step-content-${d}`,style:{width:"100%",maxWidth:200,height:20,background:"#2196f3",margin:"10px 0"}})),e.exports.createElement(i,{onClick:o},"add new div"))},j=()=>{e.exports.useState([]);const[r,t]=e.exports.useState("ver");return console.log("direction: ",r),e.exports.createElement("div",null,e.exports.createElement(x.Group,{style:{marginBottom:30},shape:"button",value:r,onChange:t},e.exports.createElement(x,{value:"hoz"},"hoz"),e.exports.createElement(x,{value:"ver"},"ver")),e.exports.createElement(n,{current:1,direction:r,stretch:!0,animation:!0,style:{marginTop:30}},e.exports.createElement(n.Item,{title:"What would youlike to test?",content:"test"}),e.exports.createElement(n.Item,{title:"What would youlike to test?",content:e.exports.createElement(z,null)}),e.exports.createElement(n.Item,{title:"A bit more on the background",content:"test"})))};function N(){const r=e.exports.createElement(j,null);return e.exports.createElement(R,null,r)}const R=s.div``;var T=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));function B(){const r=e.exports.createElement("div",null,e.exports.createElement(n,{current:1,shape:"arrow"},e.exports.createElement(n.Item,{title:"Step 1"}),e.exports.createElement(n.Item,{title:"Step 2"}),e.exports.createElement(n.Item,{title:"Step 3",disabled:!0}),e.exports.createElement(n.Item,{title:"Step 4"})),e.exports.createElement("br",null),e.exports.createElement("br",null),e.exports.createElement(n,{current:1,shape:"dot"},e.exports.createElement(n.Item,{title:"Step 1"}),e.exports.createElement(n.Item,{title:"Step 2"}),e.exports.createElement(n.Item,{title:"Step 3",disabled:!0}),e.exports.createElement(n.Item,{title:"Step 4"})),e.exports.createElement("br",null),e.exports.createElement("br",null),e.exports.createElement(n,{current:1,shape:"circle"},e.exports.createElement(n.Item,{title:"Step 1"}),e.exports.createElement(n.Item,{title:"Step 2"}),e.exports.createElement(n.Item,{title:"Step 3",disabled:!0}),e.exports.createElement(n.Item,{title:"Step 4"})));return e.exports.createElement(A,null,r)}const A=s.div``;var M=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"}));function G(){const r=e.exports.createElement("div",null,e.exports.createElement(n,{current:1,animation:!1,shape:"dot"},e.exports.createElement(n.Item,{title:"Step 1",content:"Open the refrigerator door",icon:"calendar"}),e.exports.createElement(n.Item,{title:"Step 2",content:"Put the elephant in the refrigerator",percent:40}),e.exports.createElement(n.Item,{title:"Step 3",content:"Close the refrigerator door",icon:"smile"})),e.exports.createElement("br",null),e.exports.createElement("br",null),e.exports.createElement(n,{current:1,animation:!1},e.exports.createElement(n.Item,{title:"Step 1",content:"Open the refrigerator door",icon:"calendar"}),e.exports.createElement(n.Item,{title:"Step 2",content:"Put the elephant in the refrigerator",percent:40}),e.exports.createElement(n.Item,{title:"Step 3",content:"Close the refrigerator door",icon:"smile"})));return e.exports.createElement(V,null,r)}const V=s.div``;var F=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"}));const m=n.Item,L=i.Group;class Y extends e.exports.Component{constructor(t){super(t),this.state={currentStep:3}}next(){const t=this.state.currentStep+1;this.setState({currentStep:t>6?6:t})}prev(){const t=this.state.currentStep-1;this.setState({currentStep:t<0?0:t})}onClick(t){console.log(t),this.setState({currentStep:t})}render(){const{currentStep:t}=this.state;return e.exports.createElement("div",null,e.exports.createElement(n,{current:t,readOnly:!0},e.exports.createElement(m,{title:"Step 1",onClick:this.onClick.bind(this)}),e.exports.createElement(m,{title:"Step 2",onClick:this.onClick.bind(this)}),e.exports.createElement(m,{title:"Step 3",onClick:this.onClick.bind(this)}),e.exports.createElement(m,{title:"Step 4",onClick:this.onClick.bind(this)}),e.exports.createElement(m,{title:"Step 5",onClick:this.onClick.bind(this)}),e.exports.createElement(m,{title:"Step 6",onClick:this.onClick.bind(this)})),e.exports.createElement("br",null),e.exports.createElement("br",null),e.exports.createElement(L,null,e.exports.createElement(i,{onClick:this.prev.bind(this),type:"primary",disabled:t===0},"Backward"),e.exports.createElement(i,{onClick:this.next.bind(this),type:"primary",disabled:t===6},"Forward")))}}function W(){const r=e.exports.createElement(Y,null);return e.exports.createElement(H,null,r)}const H=s.div``;var q=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"}));function J(){const r=e.exports.createElement("div",null,e.exports.createElement(n,{current:1},e.exports.createElement(n.Item,{title:"Step 1"}),e.exports.createElement(n.Item,{title:e.exports.createElement("span",{style:{color:"red"}},"In Progress"),content:e.exports.createElement("span",{style:{color:"red"}},"download image failed"),itemRender:(t,o)=>e.exports.createElement("div",null,e.exports.createElement(h,{type:"error",size:"xl",style:{color:"#FF3333"}}))}),e.exports.createElement(n.Item,{title:"Step 3"}),e.exports.createElement(n.Item,{title:"Step 4"})));return e.exports.createElement(K,null,r)}const K=s.div``;var Q=Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"}));const a={};a._basic=g;a._controlled=_;a["_custom-step-item"]=$;a._direction=T;a._disable=M;a._percent=F;a["_read-only"]=q;a["_step-process-failed"]=Q;export{a as default};
