import{r as t,G as a}from"./index.b76b8796.js";import{s as r}from"./styled-components.browser.esm.aa7dca2f.js";class s extends t.exports.Component{constructor(e){super(e),this.state={visible:!0},this.handleToggle=this.handleToggle.bind(this)}handleToggle(){this.setState({visible:!this.state.visible})}render(){return t.exports.createElement("div",null,t.exports.createElement("button",{onClick:this.handleToggle},"Toggle visible"),t.exports.createElement(a,{animation:{enter:"my-zoom-in",leave:"my-zoom-out"}},this.state.visible?t.exports.createElement("div",{className:"basic-demo"},"Next Animate"):null))}}function l(){const o=t.exports.createElement(s,null);return t.exports.createElement(c,null,o)}const c=r.div`
  .basic-demo {
    font-size: 96px;
    text-align: center;
  }

  .my-zoom-in {
    opacity: 0;
  }

  .my-zoom-in-active {
    animation: my-zoom-in 500ms linear;
  }

  .my-zoom-out {
    opacity: 1;
  }

  .my-zoom-out-active {
    animation: my-zoom-out 500ms linear;
  }

  @keyframes my-zoom-in {
    from {
      opacity: 0;
      transform: scale3d(0.3, 0.3, 0.3);
    }

    50% {
      opacity: 1;
    }

    to {
      opacity: 1;
    }
  }

  @keyframes my-zoom-out {
    from {
      opacity: 1;
    }

    50% {
      opacity: 0;
      transform: scale3d(0.3, 0.3, 0.3);
    }

    to {
      opacity: 0;
    }
  }
`;var p=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"}));class m extends t.exports.Component{constructor(e){super(e),this.state={expand:!0},["beforeEnter","onEnter","afterEnter","beforeLeave","onLeave","afterLeave","handleToggle"].forEach(n=>{this[n]=this[n].bind(this)})}handleToggle(){this.setState({expand:!this.state.expand})}beforeEnter(e){this.height=e.offsetHeight,e.style.height="0px"}onEnter(e){e.style.height=`${this.height}px`}afterEnter(e){this.height=null,e.style.height=null}beforeLeave(e){e.style.height=`${this.height}px`}onLeave(e){e.style.height="0px"}afterLeave(e){e.style.height=null}render(){return t.exports.createElement("div",null,t.exports.createElement("button",{onClick:this.handleToggle},"Toggle expand"),t.exports.createElement(a,{animation:"expand",beforeEnter:this.beforeEnter,onEnter:this.onEnter,afterEnter:this.afterEnter,beforeLeave:this.beforeLeave,onLeave:this.onLeave,afterLeave:this.afterLeave},this.state.expand?t.exports.createElement("div",{className:"notice"}):null))}}function d(){const o=t.exports.createElement(m,null);return t.exports.createElement(h,null,o)}const h=r.div`
  .expand-enter {
    overflow: hidden;
  }

  .expand-enter-active {
    transition: height 0.3s ease-out;
  }

  .expand-leave {
    overflow: hidden;
  }

  .expand-leave-active {
    transition: height 0.3s ease-out;
  }

  .notice {
    width: 200px;
    height: 100px;
    margin-top: 20px;
    border: 1px solid #ccc;
  }
`;var f=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"}));class u extends t.exports.Component{constructor(e){super(e),this.state={items:["hello","world","click","me"]}}handleAdd(){this.setState({items:[...this.state.items,prompt("Enter some text")]})}handleRemove(e){const n=this.state.items.slice();n.splice(e,1),this.setState({items:n})}render(){return t.exports.createElement("div",{className:"totolist-container"},t.exports.createElement(a,{animationAppear:!0,animation:"fade",className:"todo-list",singleMode:!1,beforeAppear:()=>console.log("before appear"),onAppear:()=>console.log("appear"),afterAppear:()=>console.log("after appear"),beforeEnter:()=>console.log("before enter"),onEnter:()=>console.log("enter"),afterEnter:()=>console.log("after enter"),beforeLeave:()=>console.log("before leave"),onLeave:()=>console.log("leave"),afterLeave:()=>console.log("after leave")},this.state.items.map((e,n)=>t.exports.createElement("div",{key:e},e,t.exports.createElement("button",{onClick:()=>this.handleRemove(n)},"\xD7")))),t.exports.createElement("button",{onClick:()=>this.handleAdd()},"Add Item"))}}function x(){const o=t.exports.createElement(u,null);return t.exports.createElement(v,null,o)}const v=r.div`
  .fade-appear {
    opacity: 0.01;
  }

  .fade-appear.fade-appear-active {
    opacity: 1;
    transition: opacity 1000ms ease-in;
  }

  .fade-enter {
    opacity: 0.01;
  }

  .fade-enter.fade-enter-active {
    opacity: 1;
    transition: opacity 1000ms ease-in;
  }

  .fade-leave {
    opacity: 1;
  }

  .fade-leave.fade-leave-active {
    opacity: 0.01;
    transition: opacity 800ms ease-in;
  }

  .totolist-container {
    padding: 20px;
    border: 1px solid #ccc;
    width: 200px;
    border-radius: 4px;
  }

  .todo-list > * {
    margin: 5px 0;
    padding: 5px 0;
    border-bottom: 1px solid #ccc;
  }

  .totolist-container > button {
    margin-top: 20px;
  }
`;var g=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"}));const i={};i._basic=p;i._expand=f;i._multiple=g;export{i as default};
