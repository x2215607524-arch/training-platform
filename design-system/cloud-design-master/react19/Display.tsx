import React from 'react'
import { Props, useValue } from './shared'
export function Card({
  title,
  children,
  extra,
  className = '',
  ...props
}: Props) {
  return (
    <article className={`cloud19-card ${className}`} {...props}>
      {(title || extra) && (
        <header>
          {title}
          {extra}
        </header>
      )}
      <section>{children}</section>
    </article>
  )
}
export function Tag({
  children,
  onClose,
  closable,
  className = '',
  ...props
}: Props) {
  return (
    <span className={`cloud19-tag ${className}`} {...props}>
      {children}
      {closable && (
        <button aria-label="移除标签" onClick={onClose}>
          ×
        </button>
      )}
    </span>
  )
}
export function Progress({ percent = 0, ...props }: Props) {
  return (
    <progress
      {...props}
      max={100}
      value={percent}
      aria-label={props['aria-label'] || '进度'}
    />
  )
}
export function Loading({ visible = true, children }: Props) {
  return (
    <div aria-busy={visible}>
      {children}
      {visible && <span role="status">加载中…</span>}
    </div>
  )
}
export function Skeleton({ rows = 3 }: Props) {
  return (
    <div aria-busy="true" aria-label="加载中">
      {Array.from({ length: rows }, (_, i) => (
        <div className="cloud19-skeleton" key={i} />
      ))}
    </div>
  )
}
export function Divider() {
  return <hr />
}
export function Badge({ count, children }: Props) {
  return (
    <span>
      {children}
      <sup>{count}</sup>
    </span>
  )
}
export function Avatar({ src, children, alt = '头像', size = 32 }: Props) {
  return src ? (
    <img
      src={src}
      alt={alt}
      style={{ width: size, height: size, borderRadius: '50%' }}
    />
  ) : (
    <span className="cloud19-avatar" style={{ width: size, height: size }}>
      {children}
    </span>
  )
}
export { Icon } from './Icon'
export function Box({
  children,
  direction = 'row',
  spacing = 8,
  style,
  ...props
}: Props) {
  return (
    <div
      {...props}
      style={{
        display: 'flex',
        flexDirection: direction,
        gap: spacing,
        ...style
      }}
    >
      {children}
    </div>
  )
}
export { Grid, ResponsiveGrid } from './Layout'
export const Shell = Object.assign(
  ({ children }: Props) => <div className="cloud19-shell">{children}</div>,
  {
    Navigation: ({ children }: Props) => <nav>{children}</nav>,
    Content: ({ children }: Props) => <main>{children}</main>,
    Branding: ({ children }: Props) => <header>{children}</header>,
    Action: ({ children }: Props) => <aside>{children}</aside>
  }
)
export const List = Object.assign(
  ({ dataSource = [], renderItem, children }: Props) => (
    <ul>
      {dataSource.length
        ? dataSource.map((x: any, i: number) => (
            <li key={x.id ?? i}>{renderItem ? renderItem(x, i) : String(x)}</li>
          ))
        : children}
    </ul>
  ),
  {
    Item: ({ children, title, description }: Props) => (
      <li>
        <strong>{title}</strong>
        <p>{description}</p>
        {children}
      </li>
    )
  }
)
export const Typography = Object.assign(
  ({ children, ...props }: Props) => <div {...props}>{children}</div>,
  {
    Title: ({ children, level = 2 }: Props) =>
      React.createElement(`h${Math.min(6, Math.max(1, level))}`, {}, children),
    Text: ({ children, ...props }: Props) => <span {...props}>{children}</span>,
    Paragraph: ({ children, ...props }: Props) => <p {...props}>{children}</p>
  }
)
export const Paragraph = Typography.Paragraph
export function Affix({ children, offsetTop = 0 }: Props) {
  return <div style={{ position: 'sticky', top: offsetTop }}>{children}</div>
}
export { Animate } from './Animate'
export function Slider({
  children,
  activeIndex,
  defaultActiveIndex = 0,
  onChange
}: Props) {
  const items = React.Children.toArray(children)
  const [current, change] = useValue(activeIndex, defaultActiveIndex, onChange)
  return (
    <div>
      {items[current]}
      <div className="cloud19-group">
        <button
          disabled={!items.length}
          onClick={() => change((current - 1 + items.length) % items.length)}
        >
          上一张
        </button>
        <button
          disabled={!items.length}
          onClick={() => change((current + 1) % items.length)}
        >
          下一张
        </button>
      </div>
    </div>
  )
}
export function VirtualList({
  dataSource = [],
  itemSize = 44,
  height = 320,
  children
}: Props) {
  const [top, setTop] = React.useState(0)
  const count = Math.ceil(height / itemSize) + 6
  const start = Math.min(
    Math.max(0, dataSource.length - count),
    Math.max(0, Math.floor(top / itemSize) - 3)
  )
  return (
    <div
      style={{ height, overflow: 'auto' }}
      onScroll={(e) => setTop(e.currentTarget.scrollTop)}
    >
      <div
        style={{ height: dataSource.length * itemSize, position: 'relative' }}
      >
        {dataSource.slice(start, start + count).map((x: any, i: number) => (
          <div
            key={x.id ?? start + i}
            style={{
              position: 'absolute',
              top: (start + i) * itemSize,
              height: itemSize,
              left: 0,
              right: 0,
              overflow: 'hidden'
            }}
          >
            {children ? children(x, start + i) : String(x)}
          </div>
        ))}
      </div>
    </div>
  )
}
