import{r as e,a4 as n,B as v,b as T,e as _,a5 as s,a6 as C}from"./index.b76b8796.js";import{s as l}from"./styled-components.browser.esm.aa7dca2f.js";function S(){const o=e.exports.createElement(n,null,e.exports.createElement(n.Item,{title:"Home",key:"1"},"Home content"),e.exports.createElement(n.Item,{title:"Documentation",key:"2"},"Doc content"),e.exports.createElement(n.Item,{title:"Help",key:"3"},"Help Content"));return e.exports.createElement(I,null,o)}const I=l.div`
  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var z=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"}));const d=[{tab:"Mail",key:1,closeable:!1},{tab:"Message",key:2,closeable:!0},{tab:"Setting",key:3,closeable:!0},{tab:"Unread",key:4,closeable:!0}];class $ extends e.exports.Component{constructor(t){super(t),this.onClose=a=>{this.remove(a)},this.onChange=a=>{this.setState({activeKey:a})},this.addTabpane=()=>{this.setState(a=>{const{panes:c}=a;return c.push({tab:"new tab",key:Math.random(),closeable:!0}),{panes:c}})},this.state={panes:d,activeKey:d[0].key}}remove(t){let a=this.state.activeKey;const c=[];this.state.panes.forEach(i=>{i.key!=t&&c.push(i)}),t==a&&(a=c[0].key),this.setState({panes:c,activeKey:a})}render(){const t=this.state;return e.exports.createElement("div",null,e.exports.createElement(v,{onClick:this.addTabpane,type:"primary"},e.exports.createElement(T,{type:"add"})," New Tab"),e.exports.createElement(n,{shape:"wrapped",activeKey:t.activeKey,onChange:this.onChange,onClose:this.onClose,className:"custom-tab"},t.panes.map(a=>e.exports.createElement(n.Item,{title:a.tab,key:a.key,closeable:a.closeable},a.tab," content"))))}}function M(){const o=e.exports.createElement($,null);return e.exports.createElement(D,null,o)}const D=l.div`
  .custom-tab {
    margin-top: 14px;
  }

  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var j=Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"}));const m=[{tab:"Todo Tasks",key:0},{tab:"Finished Tasks",key:1},{tab:"Unread Messages",key:2},{tab:"Past Messages",key:3},{tab:"All Messages",key:4}],w={border:"1px solid #DCDEE3",padding:"20px"};function O(){const o=e.exports.createElement("div",{className:"fusion-demo"},e.exports.createElement("div",{className:"demo-item-title"},"Customize with contentStyle or contentClassName"),e.exports.createElement(n,{shape:"wrapped",contentStyle:w},m.map(t=>e.exports.createElement(n.Item,{title:t.tab,key:t.key},t.tab))),e.exports.createElement("div",{className:"demo-item-title"},"Setting className and style in Tab.Item"),e.exports.createElement(n,{shape:"wrapped",navStyle:{background:"#DEE8FF"}},m.map(t=>e.exports.createElement(n.Item,{title:t.tab,key:t.key,className:"custom-tab-item",style:{background:"#FFF"}},t.tab))),e.exports.createElement("div",{className:"demo-item-title"},"Tabs with same width"),e.exports.createElement(n,{shape:"capsule"},m.map(t=>e.exports.createElement(n.Item,{title:t.tab,key:t.key,className:"justify-tabs-tab"},t.tab))));return e.exports.createElement(N,null,o)}const N=l.div`
  .fusion-demo .demo-item-title {
    font-size: 16px;
    color: #333;
    padding: 8px;
    margin: 14px 0;
  }

  .custom-content {
    padding: 15px;
  }

  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }

  .custom-tab-item {
    margin-right: -1px !important;
  }

  .justify-tabs-tab {
    width: 140px;
    text-align: center;
  }
`;var P=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"}));function H({title:o,desc:t,img:a}){return e.exports.createElement("div",{className:"custom-tab-item"},e.exports.createElement("div",{className:"tab-title"},e.exports.createElement("img",{className:"tab-img",src:a}),o),e.exports.createElement("div",{className:"tab-desc"},t))}const K=[{key:"e-checking",title:"Alipay",desc:"The fee to be paid is $15",img:"https://img.alicdn.com/tfs/TB1wra0otTfau8jSZFwXXX1mVXa-80-80.png"},{key:"brand-card",title:"Bank Card",desc:"The fee to be paid is $17",img:"https://img.alicdn.com/tfs/TB1nKE5s79l0K4jSZFKXXXFjpXa-67-65.png"}];function F(){const o=e.exports.createElement(n,{shape:"wrapped",tabRender:(t,a)=>e.exports.createElement(H,{key:t,...a})},K.map(t=>e.exports.createElement(n.Item,{key:t.key,...t,tabStyle:{height:"60px"}},t.desc)));return e.exports.createElement(A,null,o)}const A=l.div`
  .custom-tab-item {
    padding: 10px;
  }

  .tab-title {
    display: flex;
    align-items: center;
  }
  .tab-img {
    margin-right: 8px;
    width: 20px;
  }
  .tab-desc {
    margin: 10px 0 0 0;
    font-size: 12px;
  }
  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var B=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"}));function X(){const o=e.exports.createElement(n,{disableKeyboard:!0},e.exports.createElement(n.Item,{title:"Home",key:"1"},"Home content"),e.exports.createElement(n.Item,{title:"Documentation",key:"2"},"Doc content"),e.exports.createElement(n.Item,{title:"Help",key:"3"},"Help Content"));return e.exports.createElement(R,null,o)}const R=l.div`
  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var G=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"}));function L(){const o=e.exports.createElement(n,null,e.exports.createElement(n.Item,{title:"Tab 1",disabled:!0,key:"1"},"Tab 1 content"),e.exports.createElement(n.Item,{title:"Tab 2",key:"2"},"Tab 2 content"),e.exports.createElement(n.Item,{title:"Tab 3",key:"3"},"Tab 3 content"));return e.exports.createElement(U,null,o)}const U=l.div`
  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var V=Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"}));class W extends e.exports.Component{constructor(t){super(t),this.onKeyDown=a=>{const{keyCode:c}=a;c>36&&c<41&&a.stopPropagation()},this.onBlur=a=>{this.setState({editable:!1,tabTitle:a.target.value})},this.onDblClick=()=>{this.setState({editable:!0})},this.state={tabTitle:t.defaultTitle,editable:!1}}componentWillReceiveProps(t){t.defaultTitle!==this.state.tabTitle&&this.setState({tabTitle:t.defaultTitle})}render(){const{tabTitle:t,editable:a}=this.state;return a?e.exports.createElement(_,{defaultValue:t,onKeyDown:this.onKeyDown,onBlur:this.onBlur}):e.exports.createElement("span",{onDoubleClick:this.onDblClick},t)}}const Z=(o,{title:t})=>e.exports.createElement("div",{key:o,className:"editable-tab-wrapper"},e.exports.createElement(W,{defaultTitle:t}));function q(){const o=e.exports.createElement(n,{defaultActiveKey:"1",tabRender:Z},e.exports.createElement(n.Item,{title:"Double Click To Edit Me",key:"1"},"Editable tab"),e.exports.createElement(n.Item,{title:"Double Click To Edit Me",key:"2"},"Editable tab"));return e.exports.createElement(J,null,o)}const J=l.div`
  .editable-tab-wrapper {
    padding: 10px;
  }

  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var Q=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"}));const b=[{tab:"Home",key:1},{tab:"Documnet",key:2},{tab:"Setting",key:3},{tab:"Help",key:4},{tab:"Admin",key:5},{tab:"More 1",key:6},{tab:"More 2",key:7},{tab:"More 3",key:8},{tab:"More 4",key:9},{tab:"More 5",key:10},{tab:"More 6",key:11},{tab:"More 7",key:12},{tab:"More 8",key:13},{tab:"More 9",key:14},{tab:"More 10",key:15},{tab:"More 11",key:16}];function u(o){console.log(o)}function Y(){const o=e.exports.createElement("div",{className:"fusion-demo",style:{maxWidth:"520px"}},e.exports.createElement(n,{excessMode:"dropdown"},b.map(t=>e.exports.createElement(n.Item,{key:t.key,title:t.tab,onClick:u},t.tab," content, content, content"))),e.exports.createElement("br",null),e.exports.createElement(n,{excessMode:"slide"},b.map(t=>e.exports.createElement(n.Item,{key:t.key,title:t.tab,onClick:u},t.tab," content, content, content"))));return e.exports.createElement(ee,null,o)}const ee=l.div`
  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var te=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"}));function x(o){console.log(o)}function ne(){console.log("hello world")}const y=e.exports.createElement(v,{type:"primary",onClick:ne},"Hello world");function oe(){const o=e.exports.createElement("div",{className:"fusion-demo"},e.exports.createElement("div",{className:"demo-item-title"},"Extra in Horizontal"),e.exports.createElement(n,{shape:"wrapped",onChange:x,extra:y},e.exports.createElement(n.Item,{title:"Tab 1",key:"1"},"Tab 1 Content"),e.exports.createElement(n.Item,{title:"Tab 2",key:"2"},"Tab 2 Content"),e.exports.createElement(n.Item,{title:"Tab 3",key:"3"},"Tab 3 Content")),e.exports.createElement("div",{className:"demo-item-title"},"Extra in Vertical"),e.exports.createElement(n,{shape:"wrapped",tabPosition:"left",onChange:x,extra:y,contentClassName:"custom-tab-content"},e.exports.createElement(n.Item,{title:"Tab 1",key:"1"},"Tab 1 Content"),e.exports.createElement(n.Item,{title:"Tab 2",key:"2"},"Tab 2 Content"),e.exports.createElement(n.Item,{title:"Tab 3",key:"3"},"Tab 3 Content")));return e.exports.createElement(ae,null,o)}const ae=l.div`
  .fusion-demo .demo-item-title {
    font-size: 16px;
    color: #333;
    padding: 8px;
    margin: 14px 0;
  }

  .custom-tab-content {
    min-height: 150px;
  }

  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var le=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));const E=[{tab:"Home",key:0,content:"This is home page"},{tab:"Document",key:1,content:"This is document page"},{tab:"API",key:2,content:"This is api page"}];function re(){const o=e.exports.createElement("div",null,e.exports.createElement("div",null,"use lazyLoad=false to render all tab items"),e.exports.createElement(n,{lazyLoad:!1},E.map(t=>e.exports.createElement(n.Item,{key:t.key,title:t.tab},t.content))),e.exports.createElement("br",null),e.exports.createElement("div",null,"Unmount other items while switch tab"),e.exports.createElement(n,{unmountInactiveTabs:!0},E.map(t=>e.exports.createElement(n.Item,{key:t.key,title:t.tab},t.content))));return e.exports.createElement(se,null,o)}const se=l.div`
  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var ce=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"}));function pe(o){console.log(o)}function me(){const o=e.exports.createElement(n,{onChange:pe,shape:"wrapped"},e.exports.createElement(n.Item,{title:"Tab 1",key:"1"},e.exports.createElement(n,{shape:"wrapped"},e.exports.createElement(n.Item,{title:"1-1",key:"11"},"1-1"),e.exports.createElement(n.Item,{title:"1-2",key:"12"},"1-2"),e.exports.createElement(n.Item,{title:"1-3",key:"13"},"1-3"))),e.exports.createElement(n.Item,{title:"Tab 2",key:"2"},e.exports.createElement(n,{shape:"pure"},e.exports.createElement(n.Item,{title:"2-1",key:"21"},"2-1"),e.exports.createElement(n.Item,{title:"2-2",key:"22"},"2-2"),e.exports.createElement(n.Item,{title:"3-3",key:"23"},"2-3"))),e.exports.createElement(n.Item,{title:"Tab 3",key:"3"},e.exports.createElement(n,{shape:"capsule"},e.exports.createElement(n.Item,{title:"3-1",key:"31"},"3-1"),e.exports.createElement(n.Item,{title:"3-2",key:"32"},"3-2"),e.exports.createElement(n.Item,{title:"3-3",key:"33"},"3-3"))),e.exports.createElement(n.Item,{title:"Tab 4",key:"4"},e.exports.createElement(n,{shape:"text"},e.exports.createElement(n.Item,{title:"4-1",key:"41"},"4-1"),e.exports.createElement(n.Item,{title:"4-2",key:"42"},"4-2"),e.exports.createElement(n.Item,{title:"4-3",key:"43"},"4-3"))));return e.exports.createElement(ie,null,o)}const ie=l.div`
  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var de=Object.freeze(Object.defineProperty({__proto__:null,default:me},Symbol.toStringTag,{value:"Module"}));const be=()=>{const[o,t]=e.exports.useState("top");return e.exports.createElement("div",null,"Position:"," ",e.exports.createElement(s.Group,{shape:"button",value:o,onChange:t},e.exports.createElement(s,{value:"top"},"top"),e.exports.createElement(s,{value:"bottom"},"bottom"),e.exports.createElement(s,{value:"left"},"left"),e.exports.createElement(s,{value:"right"},"right")),e.exports.createElement("br",null),e.exports.createElement("br",null),e.exports.createElement(n,{tabPosition:o,shape:"wrapped",contentClassName:"custom-tab-content"},e.exports.createElement(n.Item,{title:"Tab 1",key:"1"},"Tab 1 Content"),e.exports.createElement(n.Item,{title:"Tab 2",key:"2"},"Tab 2 Content"),e.exports.createElement(n.Item,{title:"Tab 3",key:"3"},"Tab 3 Content")))};function ue(){const o=e.exports.createElement(be,null);return e.exports.createElement(xe,null,o)}const xe=l.div`
  .custom-tab-content {
    min-height: 50px;
  }

  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var ye=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"}));function Ee(o){console.log(o)}const ge=()=>{const[o,t]=e.exports.useState("pure");return e.exports.createElement("div",null,"shape:"," ",e.exports.createElement(s.Group,{shape:"button",value:o,onChange:t},e.exports.createElement(s,{value:"pure"},"pure"),e.exports.createElement(s,{value:"wrapped"},"wrapped"),e.exports.createElement(s,{value:"text"},"text"),e.exports.createElement(s,{value:"capsule"},"capsule")),e.exports.createElement("br",null),e.exports.createElement("br",null),e.exports.createElement(n,{shape:o,onChange:Ee},e.exports.createElement(n.Item,{key:"home",title:"Home"},"This is home page"),e.exports.createElement(n.Item,{key:"document",title:"Document"},"This is document page"),e.exports.createElement(n.Item,{key:"api",title:"API"},"This is api page"),e.exports.createElement(n.Item,{key:"repo",title:"Repo"},"This is repo link")))};function ke(){const o=e.exports.createElement(ge,null);return e.exports.createElement(fe,null,o)}const fe=l.div``;var he=Object.freeze(Object.defineProperty({__proto__:null,default:ke},Symbol.toStringTag,{value:"Module"}));const p=[{tab:"Home",key:"home",content:"This is home page"},{tab:"Document",key:"doc",content:"This is document page"},{tab:"API",key:"api",content:"This is api page"}];function ve(){const o=e.exports.createElement("div",null,e.exports.createElement(n,{size:"small"},p.map(t=>e.exports.createElement(n.Item,{key:t.key,title:t.tab},t.content))),e.exports.createElement("br",null),e.exports.createElement(n,{size:"small",shape:"wrapped"},p.map(t=>e.exports.createElement(n.Item,{key:t.key,title:t.tab},t.content))),e.exports.createElement("br",null),e.exports.createElement(n,{size:"small",shape:"text"},p.map(t=>e.exports.createElement(n.Item,{key:t.key,title:t.tab},t.content))),e.exports.createElement("br",null),e.exports.createElement(n,{size:"small",shape:"capsule"},p.map(t=>e.exports.createElement(n.Item,{key:t.key,title:t.tab},t.content))));return e.exports.createElement(Te,null,o)}const Te=l.div`
  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var _e=Object.freeze(Object.defineProperty({__proto__:null,default:ve},Symbol.toStringTag,{value:"Module"}));const{Row:Ce,Col:g}=C,Se=function(o){const t=[];for(let a=1;a<o;a++)t.push({tab:`tab ${a}`,key:a,content:`tab ${a} content`});return t}(15);function Ie(){const o=e.exports.createElement("div",{className:"custom-wrapper"},e.exports.createElement(Ce,{className:"custom-row"},e.exports.createElement(g,{fixedSpan:"12",className:"custom-col-sidebar"},"Sidebar"),e.exports.createElement(g,{className:"custom-col-content"},e.exports.createElement(n,null,Se.map(t=>e.exports.createElement(n.Item,{key:t.key,title:t.tab},t.content))))));return e.exports.createElement(ze,null,o)}const ze=l.div`
  .custom-row {
    border: 1px solid #ccc;
  }

  .custom-col-sidebar {
    border-right: 1px solid #ccc;
    height: 130px;
    line-height: 130px;
    text-align: center;
  }

  .custom-col-content {
    overflow: hidden;
  }
`;var $e=Object.freeze(Object.defineProperty({__proto__:null,default:Ie},Symbol.toStringTag,{value:"Module"}));const k=[{tab:"Home",key:0,content:"This is home page"},{tab:"Document",key:1,content:"This is document page"},{tab:"API",key:2,content:"This is api page"}];function f(o){console.log("change",o)}function h(o){console.log("click",o)}function Me(o,t){console.log("enter",t.target,o)}function De(o,t){console.log("leave",t.target,o)}function je(){const o=e.exports.createElement("div",{className:"fusion-demo"},e.exports.createElement("div",{className:"demo-item-title"},"Click to change"),e.exports.createElement(n,{triggerType:"click",onChange:f},k.map(t=>e.exports.createElement(n.Item,{key:t.key,title:t.tab,onClick:h},t.content))),e.exports.createElement("div",{className:"demo-item-title"},"Hover to change"),e.exports.createElement(n,{triggerType:"hover",onChange:f},k.map(t=>e.exports.createElement(n.Item,{key:t.key,title:t.tab,onClick:h,onMouseEnter:Me,onMouseLeave:De},t.content))));return e.exports.createElement(we,null,o)}const we=l.div`
  .fusion-demo .demo-item-title {
    font-size: 16px;
    color: #333;
    padding: 8px;
    margin: 14px 0;
  }

  .next-tabs-content {
    color: #333;
    font-size: 12px;
    padding: 12px;
  }
`;var Oe=Object.freeze(Object.defineProperty({__proto__:null,default:je},Symbol.toStringTag,{value:"Module"}));const r={};r._basic=z;r._closable=j;r["_custom-style"]=P;r["_custom-tab"]=B;r["_disable-keyboard"]=G;r._disabled=V;r["_editable-tab"]=Q;r["_excess-mode"]=te;r._extra=le;r["_lazy-load"]=ce;r._nested=de;r._position=ye;r._shape=he;r._size=_e;r["_tab-in-grid"]=$e;r["_trigger-type"]=Oe;export{r as default};
