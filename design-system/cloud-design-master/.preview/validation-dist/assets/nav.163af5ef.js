import{r as e,ae as l,a5 as t,a7 as N}from"./index.b76b8796.js";import{s as i}from"./styled-components.browser.esm.aa7dca2f.js";const{Item:v,SubNav:f}=l,_=e.exports.createElement("span",{className:"fusion"},"FUSION"),k=e.exports.createElement("a",{className:"login-in",href:"javascript:;"},"Login in");function T(){const n=e.exports.createElement(l,{className:"basic-nav",mode:"popup",direction:"hoz",type:"primary",header:_,footer:k,defaultSelectedKeys:["home"],triggerType:"hover"},e.exports.createElement(v,{key:"home"},"Home"),e.exports.createElement(f,{label:"Component",noIcon:!0},e.exports.createElement(f,{label:"Next"},e.exports.createElement(v,{key:"next-design"},"Design"),e.exports.createElement(v,{key:"next-doc"},"Document")),e.exports.createElement(f,{label:"Meet"},e.exports.createElement(v,{key:"meet-design"},"Design"),e.exports.createElement(v,{key:"meet-doc"},"Document"))),e.exports.createElement(v,{key:"document"},"Document"));return e.exports.createElement($,null,n)}const $=i.div`
  .basic-nav .fusion {
    margin: 8px 20px;
    width: 100px;
    color: #ffffff;
    font-size: 20px;
  }
  .basic-nav .login-in {
    margin: 0 20px;
    color: #ffffff;
  }
`;var C=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));const{Item:d,SubNav:S}=l;class O extends e.exports.Component{constructor(){super(...arguments),this.state={type:"normal",direction:"hoz",activeDirection:null,triggerType:"click",mode:"inline"}}setValue(o,a){this.setState({[o]:a===""?null:a})}setTriggerType(o){this.setState({triggerType:o})}setModeType(o){this.setState({mode:o})}render(){const{type:o,direction:a,activeDirection:c,triggerType:E,mode:y}=this.state;return e.exports.createElement("div",null,e.exports.createElement("div",{className:"demo-ctl"},e.exports.createElement(t.Group,{shape:"button",size:"medium",value:o,onChange:this.setValue.bind(this,"type")},e.exports.createElement(t,{value:"normal"},'type="normal"'),e.exports.createElement(t,{value:"primary"},'type="primary"'),e.exports.createElement(t,{value:"secondary"},'type="secondary"'),e.exports.createElement(t,{value:"line"},'type="line"')),e.exports.createElement(t.Group,{shape:"button",size:"medium",value:a,onChange:this.setValue.bind(this,"direction")},e.exports.createElement(t,{value:"hoz"},'direction="hoz"'),e.exports.createElement(t,{value:"ver"},'direction="ver"')),e.exports.createElement(t.Group,{shape:"button",size:"medium",value:c===null?"":c,onChange:this.setValue.bind(this,"activeDirection")},e.exports.createElement(t,{value:""},"activeDirection=null"),a==="hoz"?e.exports.createElement(t,{value:"top"},'activeDirection="top"'):null,a==="hoz"?e.exports.createElement(t,{value:"bottom"},'activeDirection="bottom"'):null,a==="ver"?e.exports.createElement(t,{value:"left"},'activeDirection="left"'):null,a==="ver"?e.exports.createElement(t,{value:"right"},'activeDirection="right"'):null),e.exports.createElement(t.Group,{shape:"button",size:"medium",value:E,onChange:this.setTriggerType.bind(this)},e.exports.createElement(t,{value:"click"},'triggerType="click"'),e.exports.createElement(t,{value:"hover"},'triggerType="hover"')),e.exports.createElement(t.Group,{shape:"button",size:"medium",value:y,onChange:this.setModeType.bind(this)},e.exports.createElement(t,{value:"inline"},'mode="inline"'),e.exports.createElement(t,{value:"popup"},'mode="popup"'))),e.exports.createElement(l,{className:"custom-nav",mode:y,type:o,direction:a,activeDirection:c,triggerType:E},e.exports.createElement(d,null,"Item 1"),e.exports.createElement(d,null,"Item 2"),e.exports.createElement(S,{label:"Sub Nav"},e.exports.createElement(d,null,"Item 3"),e.exports.createElement(d,null,"Item 4"),e.exports.createElement(S,{label:"Sub Nav"},e.exports.createElement(d,null,"Item 5"),e.exports.createElement(d,null,"Item 6"))),e.exports.createElement(d,{icon:"account"},e.exports.createElement("a",{href:"http://www.taobao.com",target:"_blank"},"Taobao"))))}}function z(){const n=e.exports.createElement(O,null);return e.exports.createElement(w,null,n)}const w=i.div`
  .demo-ctl {
    background-color: #f1f1f1;
    border-left: 4px solid #0d599a;
    color: #0a7ac3;
    margin-bottom: 20px;
    padding: 5px;
  }
  .demo-ctl .next-radio-group {
    display: block;
    margin: 5px;
  }
  .custom-nav.next-hoz .next-nav-item {
    width: 100px;
  }
  .custom-nav.next-ver {
    width: 200px;
  }
`;var D=Object.freeze(Object.defineProperty({__proto__:null,default:z},Symbol.toStringTag,{value:"Module"}));function j(){const n=e.exports.createElement("div",null,"\u8BF7\u67E5\u770B"," ",e.exports.createElement("a",{target:"_blank",rel:"noopener noreferrer",href:"https://codepen.io/aboutblank/pen/JjdNKrm"},"https://codepen.io/aboutblank/pen/JjdNKrm"));return e.exports.createElement(A,null,n)}const A=i.div``;var M=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));const{Item:b,Group:I}=l;function G(){const n=e.exports.createElement(l,{style:{width:240}},e.exports.createElement(I,{label:"Group Label 1"},e.exports.createElement(b,{icon:"account"},"Navigation One"),e.exports.createElement(b,{icon:"account"},"Navigation Two"),e.exports.createElement(b,{icon:"account"},"Navigation Three")),e.exports.createElement(I,{label:"Group Label 2"},e.exports.createElement(b,{icon:"account"},"Navigation Four"),e.exports.createElement(b,{icon:"account"},"Navigation Five"),e.exports.createElement(b,{icon:"account"},"Navigation Six")));return e.exports.createElement(V,null,n)}const V=i.div``;var P=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"}));const{Item:m,SubNav:F}=l;class K extends e.exports.Component{constructor(){super(...arguments),this.state={iconOnly:!1,hasTooltip:!0,hasArrow:!0}}setValue(o,a){this.setState({[o]:a==="true"})}render(){const{iconOnly:o,hasTooltip:a,hasArrow:c}=this.state;return e.exports.createElement("div",null,e.exports.createElement("div",{className:"demo-ctl"},e.exports.createElement(t.Group,{shape:"button",size:"medium",value:o?"true":"false",onChange:this.setValue.bind(this,"iconOnly")},e.exports.createElement(t,{value:"true"},"iconOnly=true"),e.exports.createElement(t,{value:"false"},"iconOnly=false")),o?e.exports.createElement(t.Group,{shape:"button",size:"medium",value:c?"true":"false",onChange:this.setValue.bind(this,"hasArrow")},e.exports.createElement(t,{value:"true"},"hasArrow=true"),e.exports.createElement(t,{value:"false"},"hasArrow=false")):null,o?e.exports.createElement(t.Group,{shape:"button",size:"medium",value:a?"true":"false",onChange:this.setValue.bind(this,"hasTooltip")},e.exports.createElement(t,{value:"true"},"hasTooltip=true"),e.exports.createElement(t,{value:"false"},"hasTooltip=false")):null),e.exports.createElement(l,{style:{width:"200px"},iconOnly:o,hasArrow:c,hasTooltip:a},e.exports.createElement(m,{icon:"account"},"Navigation One"),e.exports.createElement(m,{icon:"account"},"Navigation Two"),e.exports.createElement(m,{icon:"account"},"Navigation Three"),e.exports.createElement(m,{icon:"account"},"Navigation Four"),e.exports.createElement(m,{icon:"account"},"Navigation Five"),e.exports.createElement(F,{icon:"account",label:"Sub Nav"},e.exports.createElement(m,{icon:"account"},"Item 1"),e.exports.createElement(m,{icon:"account"},"Item 2"),e.exports.createElement(m,{icon:"account"},"Item 3"),e.exports.createElement(m,{icon:"account"},"Item 4"))))}}function L(){const n=e.exports.createElement(K,null);return e.exports.createElement(B,null,n)}const B=i.div`
  .demo-ctl {
    background-color: #f1f1f1;
    border-left: 4px solid #0d599a;
    color: #0a7ac3;
    margin-bottom: 20px;
    padding: 5px;
  }
  .demo-ctl .next-radio-group {
    margin: 5px;
  }
`;var H=Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"}));const{Item:r,SubNav:x}=l;class J extends e.exports.Component{constructor(){super(...arguments),this.state={openMode:"single"}}setValue(o){this.setState({openMode:o})}render(){const{openMode:o}=this.state;return e.exports.createElement("div",null,e.exports.createElement("div",{className:"demo-ctl"},e.exports.createElement(t.Group,{shape:"button",size:"medium",value:o,onChange:this.setValue.bind(this)},e.exports.createElement(t,{value:"single"},'openMode="single"'),e.exports.createElement(t,{value:"multiple"},'openMode="multiple"'))),e.exports.createElement(l,{style:{width:240},openMode:o,defaultOpenKeys:["0-0"]},e.exports.createElement(x,{label:"Sub Nav 1"},e.exports.createElement(r,null,"Item 1")),e.exports.createElement(x,{label:"Sub Nav 2"},e.exports.createElement(r,null,"Item 1"),e.exports.createElement(r,null,"Item 2"),e.exports.createElement(x,{label:"Sub Nav 1"},e.exports.createElement(r,null,"Item 1"),e.exports.createElement(r,null,"Item 2")),e.exports.createElement(x,{label:"Sub Nav 2"},e.exports.createElement(r,null,"Item 1"),e.exports.createElement(r,null,"Item 2"))),e.exports.createElement(x,{label:"Sub Nav 3"},e.exports.createElement(r,null,"Item 1"),e.exports.createElement(r,null,"Item 2"),e.exports.createElement(r,null,"Item 3"),e.exports.createElement(x,{label:"Sub Nav 1"},e.exports.createElement(r,null,"Item 1"),e.exports.createElement(r,null,"Item 2"),e.exports.createElement(r,null,"Item 3")),e.exports.createElement(x,{label:"Sub Nav 2"},e.exports.createElement(r,null,"Item 1"),e.exports.createElement(r,null,"Item 2"),e.exports.createElement(r,null,"Item 3")),e.exports.createElement(x,{label:"Sub Nav 3"},e.exports.createElement(r,null,"Item 1"),e.exports.createElement(r,null,"Item 2"),e.exports.createElement(r,null,"Item 3"))),e.exports.createElement(r,null,"Item")))}}function R(){const n=e.exports.createElement(J,null);return e.exports.createElement(U,null,n)}const U=i.div`
  .demo-ctl {
    background-color: #f1f1f1;
    border-left: 4px solid #0d599a;
    color: #0a7ac3;
    margin-bottom: 20px;
    padding: 5px;
  }
  .demo-ctl .next-radio-group {
    margin: 5px;
  }
`;var q=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));const{Item:s,SubNav:g}=l;class Q extends e.exports.Component{constructor(){super(...arguments),this.state={popupAlign:"outside"}}setValue(o){this.setState({popupAlign:o})}render(){const{popupAlign:o}=this.state;return e.exports.createElement("div",null,e.exports.createElement("div",{className:"demo-ctl"},e.exports.createElement(t.Group,{shape:"button",size:"medium",value:o,onChange:this.setValue.bind(this)},e.exports.createElement(t,{value:"follow"},'popupAlign="follow"'),e.exports.createElement(t,{value:"outside"},'popupAlign="outside"'))),e.exports.createElement(l,{style:{height:400,width:240},mode:"popup",popupAlign:o},e.exports.createElement(g,{key:"sub-nav-1",label:"Sub Nav 1"},e.exports.createElement(s,{key:"1"},"Item 1")),e.exports.createElement(g,{key:"sub-nav-2",label:"Sub Nav 2"},e.exports.createElement(s,{key:"1"},"Item 1"),e.exports.createElement(s,{key:"2"},"Item 2")),e.exports.createElement(g,{key:"sub-nav-3",label:"Sub Nav 3"},e.exports.createElement(s,{key:"1"},"Item 1"),e.exports.createElement(s,{key:"2"},"Item 2"),e.exports.createElement(s,{key:"3"},"Item 3")),e.exports.createElement(g,{key:"sub-nav-4",label:"Sub Nav 4"},e.exports.createElement(s,{key:"1"},"Item 1"),e.exports.createElement(s,{key:"2"},"Item 2"),e.exports.createElement(s,{key:"3"},"Item 3"),e.exports.createElement(s,{key:"4"},"Item 4"))))}}function W(){const n=e.exports.createElement(Q,null);return e.exports.createElement(X,null,n)}const X=i.div`
  .demo-ctl {
    background-color: #f1f1f1;
    border-left: 4px solid #0d599a;
    color: #0a7ac3;
    margin-bottom: 20px;
    padding: 5px;
  }
  .demo-ctl .next-radio-group {
    margin: 5px;
  }
`;var Y=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"}));const{Item:h,SubNav:Z}=l;class ee extends e.exports.Component{constructor(){super(...arguments),this.state={collapse:!1,embeddable:!1},this.onChange=o=>{this.setState({collapse:o})},this.changeEmbeddable=o=>{this.setState({embeddable:o})}}render(){const{collapse:o,embeddable:a}=this.state;let c,E;return o?(c=!0,E="popup"):(c=!1,E="inline"),e.exports.createElement("div",null,e.exports.createElement(N,{defaultChecked:!1,onChange:this.onChange,size:"small"}),e.exports.createElement("div",{className:"demo-ctl"},e.exports.createElement(t.Group,{shape:"button",size:"medium",value:a,onChange:this.changeEmbeddable},e.exports.createElement(t,{value:!0},"embeddable=true"),e.exports.createElement(t,{value:!1},"embeddable=false"))),e.exports.createElement(l,{style:{width:"200px"},embeddable:a,defaultOpenAll:!0,defaultSelectedKeys:["0-1"],iconOnly:c,hasArrow:!1,hasTooltip:!0,mode:E},e.exports.createElement(h,{icon:"calendar"}," Schedule "),e.exports.createElement(h,{icon:"email"}," Email "),e.exports.createElement(h,{icon:"help"}," Help "),e.exports.createElement(Z,{icon:"set",label:"Settings"},e.exports.createElement(h,{icon:"account"}," Account "),e.exports.createElement(h,{icon:"exit"}," Exit "))))}}function te(){const n=e.exports.createElement(ee,null);return e.exports.createElement(oe,null,n)}const oe=i.div`
  .demo-ctl {
    background-color: #f1f1f1;
    border-left: 4px solid #0d599a;
    color: #0a7ac3;
    margin-bottom: 20px;
    padding: 5px;
  }
  .demo-ctl .next-radio-group {
    margin: 5px;
  }
`;var ne=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"}));const{Item:p,SubNav:re}=l;class ae extends e.exports.Component{constructor(){super(...arguments),this.state={type:"normal"},this.changeType=o=>{this.setState({type:o})}}render(){const{type:o}=this.state;return e.exports.createElement("div",null,e.exports.createElement("div",{className:"demo-ctl"},e.exports.createElement(t.Group,{shape:"button",size:"medium",value:o,onChange:this.changeType},e.exports.createElement(t,{value:"normal"},'type="normal"'),e.exports.createElement(t,{value:"primary"},'type="primary"'),e.exports.createElement(t,{value:"secondary"},'type="secondary"'),e.exports.createElement(t,{value:"line"},'type="line"'))),e.exports.createElement(l,{style:{width:"200px"},type:o,defaultOpenAll:!0},e.exports.createElement(p,{icon:"account"},"Navigation One"),e.exports.createElement(p,{icon:"account"},"Navigation Two"),e.exports.createElement(p,{icon:"account"},"Navigation Three"),e.exports.createElement(p,{icon:"account"},"Navigation Four"),e.exports.createElement(p,{icon:"account"},"Navigation Five"),e.exports.createElement(re,{icon:"account",label:"Sub Nav"},e.exports.createElement(p,{icon:"account"},"Item 1"),e.exports.createElement(p,{icon:"account"},"Item 2"),e.exports.createElement(p,{icon:"account"},"Item 3"),e.exports.createElement(p,{icon:"account"},"Item 4"))))}}function le(){const n=e.exports.createElement(ae,null);return e.exports.createElement(ce,null,n)}const ce=i.div`
  .demo-ctl {
    background-color: #f1f1f1;
    border-left: 4px solid #0d599a;
    color: #0a7ac3;
    margin-bottom: 20px;
    padding: 5px;
  }
  .demo-ctl .next-radio-group {
    display: block;
    margin: 5px;
  }
`;var se=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"}));const u={};u._basic=C;u._custom=D;u._fixed=M;u._group=P;u["_icon-only"]=H;u["_open-mode"]=q;u["_popup-align"]=Y;u["_vertical-smart"]=ne;u._vertical=se;export{u as default};
