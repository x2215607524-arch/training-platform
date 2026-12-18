import{r as t,aB as o,y as u,a5 as i}from"./index.b76b8796.js";import{s}from"./styled-components.browser.esm.aa7dca2f.js";import"./fetch.b6b59053.js";class h extends t.exports.Component{constructor(e){super(e),this.state={label:"",data:[]},this.handleChange=this.handleChange.bind(this)}componentDidMount(){fetch("https://os.alipayobjects.com/rmsportal/ODDwqcDFTLAguOvWEolX.json").then(e=>e.json()).then(e=>{e[1].disabled=!0,this.setState({data:e})}).catch(e=>console.log(e))}handleChange(e,a,n){console.log(e,a,n),this.setState({label:n.selectedPath.map(r=>r.label).join(" / ")})}render(){return t.exports.createElement("div",null,t.exports.createElement("div",{className:"cascader-value"},"Selected: ",this.state.label),t.exports.createElement(o,{dataSource:this.state.data,onChange:this.handleChange}))}}function d(){const l=t.exports.createElement(h,null);return t.exports.createElement(p,null,l)}const p=s.div`
  .cascader-value {
    margin-bottom: 10px;
    font-size: 14px;
    color: #666;
  }
`;var m=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"}));class g extends t.exports.Component{constructor(e){super(e),this.handleCheck=()=>{this.setState({checkStrictly:!this.state.checkStrictly})},this.handleChange=(a,n,r)=>{console.log(a,n,r)},this.state={data:[],checkStrictly:!1}}componentDidMount(){fetch("https://os.alipayobjects.com/rmsportal/ODDwqcDFTLAguOvWEolX.json").then(e=>e.json()).then(e=>this.setState({data:e,value:["2975"]})).catch(e=>console.log(e))}render(){return t.exports.createElement("div",{className:"control-multiple-demo"},t.exports.createElement("label",{className:"strictly-check"},t.exports.createElement(u,{checked:this.state.checkStrictly,onChange:this.handleCheck}),t.exports.createElement("span",{className:"strictly-text"},"Enable checkStrictly")),t.exports.createElement(o,{multiple:!0,checkStrictly:this.state.checkStrictly,dataSource:this.state.data,onChange:this.handleChange}))}}function b(){const l=t.exports.createElement(g,null);return t.exports.createElement(x,null,l)}const x=s.div`
  .control-multiple-demo .strictly-check {
    display: block;
    margin-bottom: 10px;
  }

  .control-multiple-demo .strictly-text {
    display: inline-block;
    margin-left: 10px;
    vertical-align: middle;
    color: #666;
    font-size: 14px;
  }
`;var v=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"}));const D=[{value:"2973",label:"\u9655\u897F",children:[{value:"2974",label:"\u897F\u5B89",children:[{value:"2975",label:"\u897F\u5B89\u5E02"},{value:"2976",label:"\u9AD8\u9675\u53BF"}]},{value:"2980",label:"\u94DC\u5DDD",children:[{value:"2981",label:"\u94DC\u5DDD\u5E02"},{value:"2982",label:"\u5B9C\u541B\u53BF"}]}]},{value:"3371",label:"\u65B0\u7586",children:[{value:"3430",label:"\u5DF4\u97F3\u90ED\u695E\u8499\u53E4\u81EA\u6CBB\u5DDE",children:[{value:"3431",label:"\u5E93\u5C14\u52D2\u5E02"},{value:"3432",label:"\u548C\u9759\u53BF"}]}]}];function y(l){return`${l.label}(${l.value})`}function C(){const l=t.exports.createElement(o,{defaultValue:"3439",defaultExpandedValue:["3371","3430"],listStyle:{width:"180px",height:"256px"},dataSource:D,itemRender:y});return t.exports.createElement(S,null,l)}const S=s.div``;var f=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));const E=[{value:"2973",label:"\u9655\u897F"}];class _ extends t.exports.Component{constructor(e){super(e),this.state={dataSource:E},this.onLoadData=this.onLoadData.bind(this)}onLoadData(e){return console.log(e),new Promise(a=>{setTimeout(()=>{this.setState({dataSource:[{value:"2973",label:"\u9655\u897F",children:[{value:"2974",label:"\u897F\u5B89",children:[{value:"2975",label:"\u897F\u5B89\u5E02",isLeaf:!0},{value:"2976",label:"\u9AD8\u9675\u53BF",isLeaf:!0}]},{value:"2980",label:"\u94DC\u5DDD",children:[{value:"2981",label:"\u94DC\u5DDD\u5E02",isLeaf:!0},{value:"2982",label:"\u5B9C\u541B\u53BF",isLeaf:!0}]}]}]},a)},500)})}render(){return t.exports.createElement(o,{canOnlySelectLeaf:!0,dataSource:this.state.dataSource,loadData:this.onLoadData})}}function j(){const l=t.exports.createElement(_,null);return t.exports.createElement(O,null,l)}const O=s.div`
  .cascader-value {
    margin-bottom: 10px;
    font-size: 14px;
    color: #666;
  }
`;var T=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));const k=i.Group;class $ extends t.exports.Component{constructor(e){super(e),this.state={triggerType:"click",data:[]},this.handleChange=this.handleChange.bind(this),this.handleTriggerTypeChange=this.handleTriggerTypeChange.bind(this)}componentDidMount(){fetch("https://os.alipayobjects.com/rmsportal/ODDwqcDFTLAguOvWEolX.json").then(e=>e.json()).then(e=>this.setState({data:e})).catch(e=>console.log(e))}handleChange(e,a,n){console.log(e,a,n)}handleTriggerTypeChange(e){this.setState({triggerType:e})}render(){return t.exports.createElement("div",null,t.exports.createElement("div",{className:"trigger-check"},t.exports.createElement(k,{dataSource:["click","hover"],shape:"button",value:this.state.triggerType,onChange:this.handleTriggerTypeChange})),t.exports.createElement(o,{expandTriggerType:this.state.triggerType,dataSource:this.state.data,onChange:this.handleChange}))}}function F(){const l=t.exports.createElement($,null);return t.exports.createElement(B,null,l)}const B=s.div`
  .trigger-check {
    margin-bottom: 10px;
  }
`;var L=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"}));class M extends t.exports.Component{constructor(e){super(e),this.state={label:"",data:[]},this.handleChange=this.handleChange.bind(this)}componentDidMount(){fetch("https://os.alipayobjects.com/rmsportal/ODDwqcDFTLAguOvWEolX.json").then(e=>e.json()).then(e=>{this.setState({data:e})}).catch(e=>console.log(e))}handleChange(e,a,n){console.log(e,a,n),this.setState({label:a.map(r=>r.label).join(", ")})}render(){return t.exports.createElement("div",null,t.exports.createElement("div",{className:"cascader-value"},"Select: ",this.state.label),t.exports.createElement(o,{multiple:!0,dataSource:this.state.data,onChange:this.handleChange}))}}function z(){const l=t.exports.createElement(M,null);return t.exports.createElement(P,null,l)}const P=s.div`
  .cascader-value {
    width: 500px;
    margin-bottom: 10px;
    font-size: 14px;
    color: #666;
  }
`;var w=Object.freeze(Object.defineProperty({__proto__:null,default:z},Symbol.toStringTag,{value:"Module"}));class A extends t.exports.Component{constructor(e){super(e),this.handleChange=(a,n,r)=>{console.log(a,n,r)},this.state={value:null}}componentDidMount(){fetch("https://os.alipayobjects.com/rmsportal/ODDwqcDFTLAguOvWEolX.json").then(e=>e.json()).then(e=>this.setState({data:e,value:"2975"})).catch(e=>console.log(e))}render(){return t.exports.createElement("div",{className:"control-single-demo"},t.exports.createElement(o,{canOnlySelectLeaf:!0,dataSource:this.state.data,onChange:this.handleChange}),t.exports.createElement("br",null),t.exports.createElement("br",null),t.exports.createElement(o,{multiple:!0,canOnlyCheckLeaf:!0,dataSource:this.state.data,onChange:this.handleChange}))}}function N(){const l=t.exports.createElement(A,null);return t.exports.createElement(q,null,l)}const q=s.div`
  .control-single-demo > div:not(last-child) {
    margin-right: 20px;
  }
`;var W=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));const c={};c._basic=m;c["_check-strictly"]=v;c["_custom-style"]=f;c._dynamic=T;c["_expand-trigger"]=L;c._multiple=w;c["_only-leaf"]=W;export{c as default};
