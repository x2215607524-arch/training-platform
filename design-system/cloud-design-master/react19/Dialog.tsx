import {ConfigProvider} from './Config'
import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Props } from './shared'
export function DialogBase({
  visible,
  title,
  children,
  onOk,
  onCancel,
  onClose,
  footer,
  style,
  className = '',
  size,
  okProps = {},
  cancelProps = {}
}: Props) {
  const config = ConfigProvider.useConfig()
  const locale = config.locale?.Dialog ?? config.locale ?? {}
  const ref = useRef<HTMLDialogElement>(null)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const previous = document.activeElement as HTMLElement
    if (visible && !el.open) el.showModal()
    else if (!visible && el.open) el.close()
    return () => {
      if (el.open) el.close()
      if (visible) previous?.focus?.()
    }
  }, [visible])
  const action = async (fn: any, e: any) => {
    if (busy) return
    setBusy(true)
    try {
      await fn?.(e)
    } finally {
      setBusy(false)
    }
  }
  return (
    <dialog
      ref={ref}
      className={`cloud19-dialog ${className}`}
      style={{
        width: ({ mini: 400, small: 560, medium: 720, large: 960 } as any)[
          size
        ],
        ...style
      }}
      aria-label={typeof title === 'string' ? title : '弹窗'}
      onCancel={(e) => {
        e.preventDefault()
        if (!busy) (onClose || onCancel)?.('esc', e)
      }}
    >
      <header>
        <h2>{title}</h2>
        <button
          aria-label="关闭"
          disabled={busy}
          onClick={(e) => (onClose || onCancel)?.('close', e)}
        >
          ×
        </button>
      </header>
      <section>{children}</section>
      {footer !== false && (
        <footer>
          {footer ?? (
            <>
              <button
                {...cancelProps}
                className={`cloud19-button ${cancelProps.className || ''}`}
                disabled={busy || cancelProps.disabled}
                onClick={onCancel}
              >
                {locale.cancel ?? '取消'}
              </button>
              <button
                {...okProps}
                className={`cloud19-button primary ${okProps.className || ''}`}
                disabled={busy || okProps.disabled}
                aria-busy={busy}
                onClick={(e) => action(onOk, e)}
              >
                {busy ? '处理中…' : locale.ok ?? '确定'}
              </button>
            </>
          )}
        </footer>
      )}
    </dialog>
  )
}
const instances = new Set<() => void>()
function quick(config: Props | string, alert = false) {
  let props: Props = typeof config === 'string' ? { content: config } : config
  const node = document.createElement('div')
  document.body.appendChild(node)
  const root = createRoot(node)
  let closed = false
  const hide = () => {
    if (closed) return
    closed = true
    instances.delete(hide)
    root.render(null)
    setTimeout(() => {
      root.unmount()
      node.remove()
    }, 0)
  }
  const render = () =>
    root.render(
      <DialogBase
        {...props}
        visible
        cancelProps={{
          ...props.cancelProps,
          style: alert ? { display: 'none' } : props.cancelProps?.style
        }}
        onOk={async () => {
          if ((await props.onOk?.()) !== false) hide()
        }}
        onCancel={() => {
          if (props.onCancel?.() !== false) hide()
        }}
        onClose={(...args: any[]) => {
          if (props.onClose?.(...args) !== false) hide()
        }}
      >
        {props.content ?? props.children}
      </DialogBase>
    )
  instances.add(hide)
  render()
  return {
    hide,
    close: hide,
    update: (next: Props) => {
      if (!closed) {
        props = { ...props, ...next }
        render()
      }
    }
  }
}
function useDialog() {
 const [items,setItems]=useState<any[]>([]);const sequence=useRef(0);const mounted=useRef(true);useEffect(()=>{mounted.current=true;return()=>{mounted.current=false}},[]);
 const show=(config:Props|string)=>{const id=++sequence.current;const props=typeof config==='string'?{content:config}:config;const hide=()=>{if(mounted.current)setItems(prev=>prev.filter(item=>item.id!==id))};setItems(prev=>[...prev,{id,props}]);return {hide,close:hide,update:(next:Props)=>{if(mounted.current)setItems(prev=>prev.map(item=>item.id===id?{...item,props:{...item.props,...next}}:item))}}};
 const api={show,confirm:show,alert:(props:Props)=>show({...props,cancelProps:{...props.cancelProps,style:{display:'none'}}}),destroyAll:()=>setItems([])};
 const holder=<>{items.map(({id,props})=><DialogBase {...props} key={id} visible onOk={async()=>{if(await props.onOk?.()!==false)setItems(prev=>prev.filter(item=>item.id!==id))}} onCancel={()=>{if(props.onCancel?.()!==false)setItems(prev=>prev.filter(item=>item.id!==id))}} onClose={(...args:any[])=>{if(props.onClose?.(...args)!==false)setItems(prev=>prev.filter(item=>item.id!==id))}}>{props.content??props.children}</DialogBase>)}</>;
 return [api,holder] as const
}
export const Dialog = Object.assign(DialogBase, {
  show: quick,confirm:quick,alert:(c:Props|string)=>quick(c,true),success:(c:Props|string)=>quick(c,true),error:(c:Props|string)=>quick(c,true),warning:(c:Props|string)=>quick(c,true),notice:(c:Props|string)=>quick(c,true),destroyAll:()=>[...instances].forEach(close=>close()),useDialog
})
export const Modal = Dialog
