import{r as e,ag as l,g as z,a7 as v,a5 as C,y as A}from"./index.b76b8796.js";import{s as u}from"./styled-components.browser.esm.aa7dca2f.js";const{SubMenu:_,Item:p}=l;function T(){const n=e.exports.createElement(l,{defaultOpenKeys:"1",className:"my-menu",openMode:"single"},e.exports.createElement(_,{key:"0",label:"Sub menu 1"},e.exports.createElement(p,{key:"0-0"},"Sub option 1"),e.exports.createElement(p,{key:"0-1"},"Sub option 2"),e.exports.createElement(p,{key:"0-2"},"Sub option 3")),e.exports.createElement(_,{key:"1",label:"Sub menu 2"},e.exports.createElement(p,{key:"1-0"},"Sub option 1"),e.exports.createElement(p,{key:"1-1"},"Sub option 2"),e.exports.createElement(p,{key:"1-2"},"Sub option 3")),e.exports.createElement(_,{key:"2",label:"Sub menu 3"},e.exports.createElement(p,{key:"2-0"},"Sub option 1"),e.exports.createElement(p,{key:"2-1"},"Sub option 2"),e.exports.createElement(p,{key:"2-2"},"Sub option 3")),e.exports.createElement(_,{key:"3",label:"Sub menu 4"},e.exports.createElement(p,{key:"3-0"},"Sub option 1"),e.exports.createElement(p,{key:"3-1"},"Sub option 2"),e.exports.createElement(p,{key:"3-2"},"Sub option 3")));return e.exports.createElement(R,null,n)}const R=u.div`
  .my-menu {
    width: 200px;
  }
`;var F=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));const{SubMenu:K,Item:m,Group:L,Divider:I}=l;function G(){const n=e.exports.createElement(l,{className:"my-menu",defaultOpenKeys:"sub-menu"},e.exports.createElement(m,{key:"1"},"Option 1"),e.exports.createElement(m,{disabled:!0,key:"2"},"Disabled option 2"),e.exports.createElement(I,{key:"divider"}),e.exports.createElement(L,{label:"Group"},e.exports.createElement(m,{key:"group-1"},"Group option 1"),e.exports.createElement(m,{key:"group-2"},"Group option 2")),e.exports.createElement(I,null),e.exports.createElement(K,{key:"sub-menu",label:"Sub menu"},e.exports.createElement(m,{key:"sub-1"},"Sub option 1"),e.exports.createElement(m,{key:"sub-2"},"Sub option 2"),e.exports.createElement(m,{disabled:!0,key:"sub-3"},e.exports.createElement("a",{href:"https://www.taobao.com/",target:"__blank"},"Disabled Option Link 3")),e.exports.createElement(m,{key:"sub-4"},e.exports.createElement("a",{href:"https://www.taobao.com/",target:"__blank"},"Option Link 4"))),e.exports.createElement(m,{key:"3",helper:"CTRL+P"},"Option 3"),e.exports.createElement(m,{disabled:!0,key:"4"},e.exports.createElement("a",{href:"https://www.taobao.com/",target:"__blank"},"Disabled Option Link")),e.exports.createElement(m,{key:"5"},e.exports.createElement("a",{href:"https://www.taobao.com/",target:"__blank"},"Option Link")));return e.exports.createElement(W,null,n)}const W=u.div`
  .my-menu {
    width: 200px;
  }
`;var X=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"}));const{SubMenu:Y,Item:E,Divider:D}=l;class q extends e.exports.Component{constructor(t){super(t),this.createContextMenu=o=>{o.preventDefault();const r=o.target,{top:s,left:a}=r.getBoundingClientRect();l.create({target:o.target,offset:[o.clientX-a,o.clientY-s],className:"context-menu",popupClassName:"context-menu",onItemClick:console.log,selectedKeys:this.state.selectedKeys,selectMode:"multiple",onSelect:this.handleSelect,children:[e.exports.createElement(E,{key:"1"},"Option 1"),e.exports.createElement(E,{key:"2"},"Option 2"),e.exports.createElement(E,{key:"3"},"Option 3"),e.exports.createElement(D,{key:"divider-1"}),e.exports.createElement(Y,{key:"sub-menu",label:"Sub menu"},e.exports.createElement(E,{key:"sub-1"},"Sub option 1"),e.exports.createElement(E,{key:"sub-2"},"Sub option 2")),e.exports.createElement(E,{key:"4"},"Option 4"),e.exports.createElement(D,{key:"divider-2"}),e.exports.createElement(E,{key:"5"},"Option 5")]})},this.state={selectedKeys:[]},this.handleSelect=this.handleSelect.bind(this)}handleSelect(t){t=t.filter(o=>["sub-1","sub-2"].indexOf(o)>-1),this.setState({selectedKeys:t})}render(){return e.exports.createElement("div",{className:"context-demo",onContextMenu:this.createContextMenu},"Right click here to see the context menu!")}}function H(){const n=e.exports.createElement(q,null);return e.exports.createElement(J,null,n)}const J=u.div`
  .context-demo {
    width: 500px;
    height: 200px;
    line-height: 200px;
    text-align: center;
    background: #ddd;
    border: 1px solid black;
  }

  .context-menu {
    width: 120px;
  }
`;var Q=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"}));const{CheckboxItem:U,RadioItem:V,Divider:Z}=l,ee=["male","female"],te=["football","basketball","volleyball"];class ne extends e.exports.Component{constructor(t){super(t),this.state={sex:"male",balls:[]},this.handleSexCheck=this.handleSexCheck.bind(this),this.handleBallCheck=this.handleBallCheck.bind(this)}handleSexCheck(t){this.setState({sex:t})}handleBallCheck(t,o){let r;const s=this.state.balls.indexOf(t);o&&s===-1?r=this.state.balls.concat(t):!o&&s>-1&&(r=[...this.state.balls.slice(0,s),...this.state.balls.slice(s+1)]),r&&this.setState({balls:r})}render(){return e.exports.createElement(l,{className:"my-menu"},ee.map(t=>e.exports.createElement(V,{key:t,checked:this.state.sex===t,onChange:this.handleSexCheck.bind(this,t)},t)),e.exports.createElement(Z,{key:"divider"}),te.map(t=>e.exports.createElement(U,{key:t,checked:this.state.balls.indexOf(t)>-1,onChange:this.handleBallCheck.bind(this,t)},t)))}}function oe(){const n=e.exports.createElement(ne,null);return e.exports.createElement(le,null,n)}const le=u.div`
  .my-menu {
    width: 200px;
  }
`;var re=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));const{PopupItem:O}=l;class se extends e.exports.Component{render(){const t={target:()=>ReactDOM.findDOMNode(this),offset:[-1,0],animation:!1};return e.exports.createElement(l,{className:"my-custom-menu",popupProps:t},e.exports.createElement(O,{key:"0",label:"Popup item 1",triggerType:"click"},e.exports.createElement("div",{className:"my-custom-content"},"Custom content 1")),e.exports.createElement(O,{key:"1",label:"Popup item 2"},e.exports.createElement("div",{className:"my-custom-content"},"Custom content 2")),e.exports.createElement(O,{key:"2",label:"Popup item 3"},e.exports.createElement("div",{className:"my-custom-content"},"Custom content 3")),e.exports.createElement(O,{key:"3",label:"Popup item 4"},e.exports.createElement("div",{className:"my-custom-content"},"Custom content 4")))}}function ae(){const n=e.exports.createElement(se,null);return e.exports.createElement(pe,null,n)}const pe=u.div`
  .my-custom-menu {
    width: 200px;
    border: 1px solid #ccc;
    padding: 0;
    box-shadow: none;
    z-index: 1000;
  }

  .my-custom-content {
    width: 400px;
    height: 200px;
    background: #fff;
    border: 1px solid #ccc;
    line-height: 200px;
    text-align: center;
    font-size: 20px;
  }
`;var ue=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));const{SubMenu:$,Item:h,Divider:ce}=l;function me(){const n=e.exports.createElement(l,{className:"my-menu",mode:"popup",triggerType:"hover"},e.exports.createElement(h,{key:"1"},"Option 1"),e.exports.createElement(h,{key:"2"},"Option 2"),e.exports.createElement(h,{key:"3"},"Option 3"),e.exports.createElement(ce,{key:"divider"}),e.exports.createElement($,{key:"sub-1",label:"Popup menu 1 Popup menu 1 Popup menu 1 Popup menu 1 Popup menu 1 Popup menu 1"},e.exports.createElement(h,{key:"popup-1-1"},"Popup option 1"),e.exports.createElement(h,{key:"popup-1-2"},"Popup option 2")),e.exports.createElement($,{key:"sub-2",label:"Popup menu 2"},e.exports.createElement(h,{key:"popup-2-1"},"Popup option 1"),e.exports.createElement(h,{key:"popup-2-2"},"Popup option 2")));return e.exports.createElement(ie,null,n)}const ie=u.div`
  .my-menu {
    width: '200px';
  }
`;var xe=Object.freeze(Object.defineProperty({__proto__:null,default:me},Symbol.toStringTag,{value:"Module"}));const{SubMenu:P,Item:i}=l;function de(){const n=e.exports.createElement(l,{hozInLine:!0,direction:"hoz",mode:"popup",className:"my-hoz-menu",popupClassName:"my-hoz-menu",popupAutoWidth:!0},e.exports.createElement(i,{key:"1"},"First"),e.exports.createElement(i,{key:"2"},"Second"),e.exports.createElement(P,{label:"Sub Nav"},e.exports.createElement(i,{key:"sub-12"},"Sub option 1"),e.exports.createElement(i,{key:"sub-22"},"Sub option 2"),e.exports.createElement(P,{label:"Sub Sub Nav"},e.exports.createElement(i,{key:"sub-sub-122"},"Sub sub option 1"),e.exports.createElement(i,{key:"sub-sub-222"},"Sub sub option 2"))),e.exports.createElement(P,{label:"Sub Nav"},e.exports.createElement(i,{key:"sub-1"},"Sub option 1"),e.exports.createElement(i,{key:"sub-2"},"Sub option 2"),e.exports.createElement(P,{label:"Sub Sub Nav"},e.exports.createElement(i,{key:"sub-sub-1"},"Sub sub option 1"),e.exports.createElement(i,{key:"sub-sub-2"},"Sub sub option 2"))),e.exports.createElement(i,{key:"3"},"Third"));return e.exports.createElement(be,null,n)}const be=u.div`
  .my-hoz-menu .next-menu-item {
    width: 160px;
  }
  .my-hoz-menu .next-menu-item.next-menu-more {
    width: 60px;
  }
`;var Ee=Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"}));const{SubMenu:w,Item:y,Divider:he}=l;function ye(){const n=e.exports.createElement(l,{className:"my-menu",mode:"popup",popupAlign:"outside"},e.exports.createElement(y,{key:"1"},"Option 1"),e.exports.createElement(y,{key:"2"},"Option 2"),e.exports.createElement(y,{key:"3"},"Option 3"),e.exports.createElement(he,{key:"divider"}),e.exports.createElement(w,{key:"sub-1",label:"Popup menu 1"},e.exports.createElement(y,{key:"popup-1-1"},"Popup option 1"),e.exports.createElement(y,{key:"popup-1-2"},"Popup option 2")),e.exports.createElement(w,{key:"sub-2",label:"Popup menu 2"},e.exports.createElement(y,{key:"popup-2-1"},"Popup option 1"),e.exports.createElement(y,{key:"popup-2-2"},"Popup option 2")));return e.exports.createElement(Se,null,n)}const Se=u.div`
  .my-menu {
    width: 200px;
  }
`;var ke=Object.freeze(Object.defineProperty({__proto__:null,default:ye},Symbol.toStringTag,{value:"Module"}));const{SubMenu:N,Item:S,Divider:ge}=l;function fe(){const n=e.exports.createElement(l,{className:"my-menu",mode:"popup"},e.exports.createElement(S,{key:"1"},"Option 1"),e.exports.createElement(S,{key:"2"},"Option 2"),e.exports.createElement(S,{key:"3"},"Option 3"),e.exports.createElement(ge,{key:"divider"}),e.exports.createElement(N,{key:"sub-1",label:"Popup menu 1"},e.exports.createElement(S,{key:"popup-1-1"},"Popup option 1"),e.exports.createElement(S,{key:"popup-1-2"},"Popup option 2")),e.exports.createElement(N,{key:"sub-2",label:"Popup menu 2"},e.exports.createElement(S,{key:"popup-2-1"},"Popup option 1"),e.exports.createElement(S,{key:"popup-2-2"},"Popup option 2")));return e.exports.createElement(ve,null,n)}const ve=u.div`
  .my-menu {
    width: 200px;
  }
`;var Ce=Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"}));const{SubMenu:Ge,Item:We,PopupItem:x,Divider:_e}=l,Oe={align:"tc bc",triggerType:"click"},d=[{title:"\u5E93\u5B58\u7BA1\u7406",children:[{title:"\u90E8\u95E8\u5E93\u5B58\u7BA1\u7406",link:""},{title:"\u5C0F\u4E8C\u5E93\u5B58\u7BA1\u7406",link:""}]},{title:"\u529F\u80FD\u6A21\u5757\u7BA1\u7406",children:[{title:"\u529F\u80FD\u6A21\u5757\u7BA1\u7406",link:""},{title:"\u5361\u7247\u7BA1\u7406",link:""},{title:"\u9996\u9875\u5E03\u5C40",link:""},{title:"\u9875\u9762\u7BA1\u7406",link:""}]},{title:"\u7CFB\u7EDF\u7BA1\u7406",children:[{title:"\u89D2\u8272\u7BA1\u7406",link:""},{title:"\u6807\u7B7E\u7BA1\u7406",link:""},{title:"\u5B57\u5178\u7BA1\u7406",link:""}]}],Pe=n=>{const{dataSource:t,...o}=n;return e.exports.createElement("div",{className:"my-custom-content3",...o},e.exports.createElement(z,{direction:"row"},t.map((r,s)=>e.exports.createElement(l,{embeddable:!0,key:s},e.exports.createElement(l.Item,null,e.exports.createElement("div",{className:"title"},r.title)),e.exports.createElement(_e,null),r.dataSource.map((a,k)=>{const B=a.children&&a.children.map((M,j)=>e.exports.createElement(l.Item,{key:j},e.exports.createElement("a",{href:M.link},M.title)));return[e.exports.createElement("div",{className:"sub-title",key:`title-${k}`},a.title),...B]})))))},b=n=>{const{dataSource:t,...o}=n;return e.exports.createElement("div",{className:"my-custom-content2",...o},e.exports.createElement(z,{direction:"row"},t.map((r,s)=>e.exports.createElement(l,{embeddable:!0,key:s},e.exports.createElement("div",{className:"sub-title"},r.title),r.children.map((a,k)=>e.exports.createElement(l.Item,{key:k},e.exports.createElement("a",{href:a.link},a.title)))))))};function Me(){const n=e.exports.createElement(l,{hozInLine:!0,direction:"hoz",mode:"popup",className:"my-hoz-menu",popupClassName:"my-hoz-menu",popupProps:Oe,renderMore:t=>{const o=t.map((r,s)=>{const a=r.props.children.props;return{title:r.props.label,dataSource:a.dataSource}});return e.exports.createElement(x,{noIcon:!0,triggerType:"click",key:"0-more",label:"\u66F4\u591A"},e.exports.createElement(Pe,{dataSource:o}))}},e.exports.createElement(x,{key:"0",label:"Popup item 1",noIcon:!0},e.exports.createElement(b,{dataSource:d})),e.exports.createElement(x,{key:"1",label:"Popup item 2",noIcon:!0},e.exports.createElement(b,{dataSource:d})),e.exports.createElement(x,{key:"2",label:"Popup item 3",noIcon:!0},e.exports.createElement(b,{dataSource:d})),e.exports.createElement(x,{key:"3",label:"Popup item 4",noIcon:!0},e.exports.createElement(b,{dataSource:d})),e.exports.createElement(x,{key:"4",label:"Popup item 5",noIcon:!0},e.exports.createElement(b,{dataSource:d})),e.exports.createElement(x,{key:"5",label:"Popup item 6",noIcon:!0},e.exports.createElement(b,{dataSource:d})),e.exports.createElement(x,{key:"6",label:"Popup item 7",noIcon:!0},e.exports.createElement(b,{dataSource:d})),e.exports.createElement(x,{key:"7",label:"Popup item 8",noIcon:!0},e.exports.createElement(b,{dataSource:d})),e.exports.createElement(x,{key:"8",label:"Popup item 9",noIcon:!0},e.exports.createElement(b,{dataSource:d})));return e.exports.createElement(Ie,null,n)}const Ie=u.div`
  .my-custom-menu {
    width: 200px;
    border: 1px solid #ccc;
    padding: 0;
    box-shadow: none;
    z-index: 1000;
    text-align: left;
  }

  .my-custom-content2 {
    background: #fff;
    border: 1px solid #ccc;
    text-align: center;
    font-size: 20px;
    text-align: left;
  }

  .my-custom-content3 {
    background: #fff;
    border: 1px solid #ccc;
    text-align: center;
    font-size: 20px;
    text-align: left;
  }

  ul {
    list-style: none;
    padding-inline-start: 10px;
  }
  .title {
    font-size: 16px;
    font-weight: bold;
  }
  .sub-title {
    font-size: 12px;
    font-weight: normal;
    color: #999;
    padding-left: 20px;
  }
`;var De=Object.freeze(Object.defineProperty({__proto__:null,default:Me},Symbol.toStringTag,{value:"Module"}));const{SubMenu:$e,Item:g}=l;class we extends e.exports.Component{constructor(t){super(t),this.state={multiple:!1,subMenuSelectable:!1,shallowSelect:!1,isSelectIconRight:!1,selectedKeys:["1"]},["handleMultipleChange","handleSubMenuSelectableChange","handleShallowSelectChange","handleSelect","handleIconDirectionChange"].forEach(o=>{this[o]=this[o].bind(this)})}handleMultipleChange(){this.setState({multiple:!this.state.multiple,selectedKeys:[]})}handleIconDirectionChange(){this.setState({isSelectIconRight:!this.state.isSelectIconRight,selectedKeys:[]})}handleSubMenuSelectableChange(){this.setState({subMenuSelectable:!this.state.subMenuSelectable,selectedKeys:[]})}handleShallowSelectChange(){this.setState({shallowSelect:!this.state.shallowSelect,selectedKeys:[]})}handleSelect(t,...o){this.setState({selectedKeys:t}),console.log(t,...o)}render(){const{multiple:t,subMenuSelectable:o,shallowSelect:r,selectedKeys:s,isSelectIconRight:a}=this.state,k=t?"multiple":"single";return e.exports.createElement("div",null,e.exports.createElement("div",null,e.exports.createElement("span",{className:"my-switch-label"},"Multiple "),e.exports.createElement(v,{value:t,onChange:this.handleMultipleChange})),e.exports.createElement("div",null,e.exports.createElement("span",{className:"my-switch-label"},"isSelectIconRight "),e.exports.createElement(v,{value:t,onChange:this.handleIconDirectionChange})),e.exports.createElement("div",null,e.exports.createElement("span",{className:"my-switch-label"},"Label of submenu selectable "),e.exports.createElement(v,{value:t,onChange:this.handleSubMenuSelectableChange})),e.exports.createElement("div",null,e.exports.createElement("span",{className:"my-switch-label"},"Only first level selectable "),e.exports.createElement(v,{value:t,onChange:this.handleShallowSelectChange})),e.exports.createElement(l,{isSelectIconRight:a,className:"my-select-menu",defaultOpenKeys:["sub"],selectMode:k,selectedKeys:s,shallowSelect:r,onSelect:this.handleSelect},e.exports.createElement(g,{key:"1"},"Option 1"),e.exports.createElement(g,{disabled:!0,key:"2"},"Disabled option 2"),e.exports.createElement($e,{key:"sub",label:"Sub menu",selectable:o},e.exports.createElement(g,{key:"sub-1"},"Sub option 1"),e.exports.createElement(g,{key:"sub-2"},"Sub option 2")),e.exports.createElement(g,{key:"3"},"Option 3")))}}function Ne(){const n=e.exports.createElement(we,null);return e.exports.createElement(ze,null,n)}const ze=u.div`
  .my-switch-label {
    vertical-align: super;
  }

  .my-select-menu {
    margin-top: 10px;
    width: 200px;
  }
`;var Be=Object.freeze(Object.defineProperty({__proto__:null,default:Ne},Symbol.toStringTag,{value:"Module"}));const{SubMenu:je,Item:f}=l;class Ae extends e.exports.Component{constructor(t){super(t),this.handleIconDirectionChange=()=>{this.setState({isSelectIconRight:!this.state.isSelectIconRight})},this.onSelectModeChange=o=>{console.log(o,"======="),this.setState({selectMode:o})},this.handleSelect=(o,...r)=>{this.setState({selectedKeys:o}),console.log(o,...r)},this.state={selectMode:void 0,multiple:!1,isSelectIconRight:!1,selectedKeys:["1"]}}render(){const{selectMode:t,selectedKeys:o,isSelectIconRight:r}=this.state;return e.exports.createElement("div",null,e.exports.createElement(C.Group,{value:t,onChange:this.onSelectModeChange},e.exports.createElement(C,{value:"single"},"\u5355\u9009\u5E26\u7B26\u53F7"),e.exports.createElement(C,{value:void 0},"\u5355\u9009\u4E0D\u5E26\u7B26\u53F7(\u9ED8\u8BA4)"),e.exports.createElement(C,{value:"multiple"},"\u591A\u9009")),e.exports.createElement("br",null),t?e.exports.createElement(A,{checked:r,onChange:this.handleIconDirectionChange},"\u5207\u6362\u6807\u8BB0\u4F4D\u7F6E (\u9ED8\u8BA4\u5728\u5DE6)"):null,e.exports.createElement("br",null),e.exports.createElement(l,{isSelectIconRight:r,className:"my-select-menu",defaultOpenKeys:["sub"],selectMode:t,selectedKeys:o,onSelect:this.handleSelect},e.exports.createElement(f,{key:"1"},"Option 1"),e.exports.createElement(f,{disabled:!0,key:"2"},"Disabled option 2"),e.exports.createElement(je,{key:"sub",label:"Sub menu"},e.exports.createElement(f,{key:"sub-1"},"Sub option 1"),e.exports.createElement(f,{key:"sub-2"},"Sub option 2")),e.exports.createElement(f,{key:"3"},"Option 3")))}}function Te(){const n=e.exports.createElement(Ae,null);return e.exports.createElement(Re,null,n)}const Re=u.div`
  .my-select-menu {
    margin-top: 10px;
    width: 200px;
  }
`;var Fe=Object.freeze(Object.defineProperty({__proto__:null,default:Te},Symbol.toStringTag,{value:"Module"}));const c={};c._accordian=F;c._basic=X;c._context=Q;c["_csutom-select"]=re;c["_custom-popup"]=ue;c._hover=xe;c._hoz=Ee;c["_popup-align"]=ke;c._popup=Ce;c["_render-more"]=De;c._select=Be;c._selected=Fe;export{c as default};
