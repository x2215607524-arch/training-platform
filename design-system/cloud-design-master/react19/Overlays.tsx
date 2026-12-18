import React, { useEffect, useRef, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { Props, useStableId, useValue } from './shared'
export function Popup({
  trigger,
  children,
  visible,
  defaultVisible = false,
  onVisibleChange,
  triggerType = 'click',
  role = 'dialog'
}: Props) {
  const [open, change] = useValue(visible, defaultVisible, onVisibleChange)
  const anchor = useRef<HTMLSpanElement>(null)
  const popup = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ left: 8, top: 8 })
  const id = useStableId('popup')
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement
    const place = () => {
      const r = anchor.current?.getBoundingClientRect()
      if (r)
        setPosition({
          left: Math.max(8, Math.min(r.left, window.innerWidth - 260)),
          top: Math.max(8, Math.min(r.bottom + 6, window.innerHeight - 220))
        })
    }
    place()
    const pointer = (e: PointerEvent) => {
      if (
        !anchor.current?.contains(e.target as Node) &&
        !popup.current?.contains(e.target as Node)
      )
        change(false)
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        change(false)
        previous?.focus?.()
      }
    }
    const dismiss = () => change(false)
    document.addEventListener('pointerdown', pointer)
    document.addEventListener('keydown', key)
    window.addEventListener('resize', dismiss)
    window.addEventListener('scroll', dismiss, true)
    return () => {
      document.removeEventListener('pointerdown', pointer)
      document.removeEventListener('keydown', key)
      window.removeEventListener('resize', dismiss)
      window.removeEventListener('scroll', dismiss, true)
    }
  }, [open])
  return (
    <>
      <span
        ref={anchor}
        className="cloud19-popup-trigger"
        onMouseEnter={() => triggerType === 'hover' && change(true)}
        onClick={() => change(!open)}
      >
        {React.isValidElement(trigger) ? (
          React.cloneElement(trigger as any, {
            'aria-expanded': open,
            'aria-controls': id
          })
        ) : (
          <button>{trigger || '打开'}</button>
        )}
      </span>
      {open &&
        createPortal(
          <div
            ref={popup}
            id={id}
            role={role}
            className="cloud19-popup"
            style={{ position: 'fixed', ...position }}
          >
            {children}
          </div>,
          document.body
        )}
    </>
  )
}
export const Dropdown = Popup
export function Balloon({ children, trigger, ...props }: Props) {
  return (
    <Popup {...props} role="tooltip" trigger={trigger}>
      {children}
    </Popup>
  )
}
export const Overlay = Object.assign(
  function Overlay({ visible, children, onRequestClose }: Props) {
    useEffect(() => {
      if (!visible) return
      const key = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onRequestClose?.('esc', e)
      }
      document.addEventListener('keydown', key)
      return () => document.removeEventListener('keydown', key)
    }, [visible, onRequestClose])
    return visible && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="cloud19-overlay"
            onClick={(e) => {
              if (e.currentTarget === e.target) onRequestClose?.('mask', e)
            }}
          >
            {children}
          </div>,
          document.body
        )
      : null
  },
  { Popup }
)
export function Drawer({
  visible,
  title,
  children,
  onClose,
  placement = 'right',
  width = 400
}: Props) {
  const ref = useRef<HTMLDialogElement>(null)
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
  return (
    <dialog
      ref={ref}
      aria-label={typeof title === 'string' ? title : '抽屉'}
      className={`cloud19-dialog cloud19-drawer ${placement}`}
      style={{ width, maxWidth: '100vw' }}
      onCancel={(e) => {
        e.preventDefault()
        onClose?.('esc', e)
      }}
    >
      <header>
        <h2>{title}</h2>
        <button aria-label="关闭抽屉" onClick={onClose}>
          ×
        </button>
      </header>
      <section>{children}</section>
    </dialog>
  )
}
function MessageBase({
  children,
  title,
  type = 'notice',
  onClose,
  closeable
}: Props) {
  return (
    <div
      className={`cloud19-message ${type}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      {title && <strong>{title}</strong>}
      {children}
      {closeable && (
        <button aria-label="关闭消息" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  )
}
function toast(config: any) {
  const props = typeof config === 'string' ? { content: config } : config
  const node = document.createElement('div')
  node.className = 'cloud19-toast'
  document.body.appendChild(node)
  const root = createRoot(node)
  let timer: ReturnType<typeof setTimeout>
  let closed = false
  const close = () => {
    if (closed) return
    closed = true
    clearTimeout(timer)
    root.unmount()
    node.remove()
    props.onClose?.()
  }
  flushSync(() =>
    root.render(
      <MessageBase {...props} closeable onClose={close}>
        {props.content}
      </MessageBase>
    )
  )
  if (props.duration !== 0)
    timer = setTimeout(close, (props.duration ?? 3) * 1000)
  return { close, hide: close }
}
export const Message = Object.assign(MessageBase, {
  show: toast,
  success: (c: any) =>
    toast(
      typeof c === 'string'
        ? { content: c, type: 'success' }
        : { ...c, type: 'success' }
    ),
  error: (c: any) =>
    toast(
      typeof c === 'string'
        ? { content: c, type: 'error' }
        : { ...c, type: 'error' }
    ),
  warning: (c: any) =>
    toast(
      typeof c === 'string'
        ? { content: c, type: 'warning' }
        : { ...c, type: 'warning' }
    ),
  notice: toast,
  help: toast,
  loading: (c: any) =>
    toast(
      typeof c === 'string'
        ? { content: c, duration: 0 }
        : { ...c, duration: 0 }
    )
})
export const Notification = {
  open: toast,
  success: Message.success,
  error: Message.error,
  warning: Message.warning,
  info: toast
}
export function MenuButton({ label, children, ...props }: Props) {
  return (
    <Popup
      {...props}
      trigger={<button className="cloud19-button">{label} ⌄</button>}
    >
      {children}
    </Popup>
  )
}
export function SplitButton({ label, children, onClick, ...props }: Props) {
  return (
    <div className="cloud19-group">
      <button className="cloud19-button" onClick={onClick}>
        {label}
      </button>
      <MenuButton {...props} label="更多">
        {children}
      </MenuButton>
    </div>
  )
}
