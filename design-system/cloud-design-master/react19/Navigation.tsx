import React, { createContext, useContext, useId } from 'react'
import { Props, useValue } from './shared'
const MenuContext = createContext<any>(null)
function MenuBase({
  children,
  selectedKeys,
  defaultSelectedKeys = [],
  onSelect
}: Props) {
  const [selected, change] = useValue<any[]>(
    selectedKeys,
    defaultSelectedKeys,
    onSelect
  )
  return (
    <MenuContext.Provider value={{ selected, change }}>
      <div className="cloud19-menu" role="menu">
        {React.Children.toArray(children).map((child: any) =>
          React.isValidElement(child)
            ? React.cloneElement(child as any, {
                itemKey:
                  child.props.itemKey ?? String(child.key).replace(/^\.\$/, '')
              })
            : child
        )}
      </div>
    </MenuContext.Provider>
  )
}
function MenuItem({ children, id, itemKey, disabled, onClick }: Props) {
  const ctx = useContext(MenuContext)
  const key = itemKey ?? id
  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      className={ctx?.selected.includes(key) ? 'is-selected' : ''}
      onClick={(e) => {
        ctx?.change([key], { key })
        onClick?.(e)
      }}
    >
      {children}
    </button>
  )
}
export const Menu = Object.assign(MenuBase, {
  Item: MenuItem,
  SubMenu: ({ label, children }: Props) => (
    <details>
      <summary>{label}</summary>
      {children}
    </details>
  ),
  Group: ({ label, children }: Props) => (
    <section aria-label={label}>{children}</section>
  ),
  Divider: () => <hr />
})
export const Nav = Menu
export const Breadcrumb = Object.assign(
  ({ children }: Props) => (
    <nav aria-label="面包屑" className="cloud19-group">
      {React.Children.toArray(children).map((child, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span>/</span>}
          {child}
        </React.Fragment>
      ))}
    </nav>
  ),
  {
    Item: ({ children, link }: Props) =>
      link ? <a href={link}>{children}</a> : <span>{children}</span>
  }
)
const TabItem = (_props: Props) => null
export const Tab = Object.assign(
  function Tab({ children, activeKey, defaultActiveKey, onChange }: Props) {
    const items = React.Children.toArray(children)
      .filter(React.isValidElement)
      .map((item: any) =>
        React.cloneElement(item, { key: String(item.key).replace(/^\.\$/, '') })
      ) as React.ReactElement<Props>[]
    const [current, change] = useValue(
      activeKey,
      defaultActiveKey ?? items[0]?.key,
      onChange
    )
    const id = useId()
    return (
      <div>
        <div role="tablist" className="cloud19-group">
          {items.map((item) => (
            <button
              key={item.key}
              role="tab"
              id={`${id}-tab-${item.key}`}
              aria-controls={`${id}-panel-${item.key}`}
              aria-selected={String(current) === String(item.key)}
              disabled={item.props.disabled}
              onClick={() => change(item.key)}
            >
              {item.props.title}
            </button>
          ))}
        </div>
        {items.map(
          (item) =>
            String(current) === String(item.key) && (
              <section
                key={item.key}
                role="tabpanel"
                aria-labelledby={`${id}-tab-${item.key}`}
                id={`${id}-panel-${item.key}`}
              >
                {item.props.children}
              </section>
            )
        )}
      </div>
    )
  },
  { Item: TabItem }
)
export const Collapse = Object.assign(
  ({ children }: Props) => <div>{children}</div>,
  {
    Panel: ({ title, children, defaultExpanded = false }: Props) => (
      <details open={defaultExpanded || undefined}>
        <summary>{title}</summary>
        {children}
      </details>
    )
  }
)
export const Step = Object.assign(
  ({ children, current = 0 }: Props) => (
    <ol className="cloud19-group">
      {React.Children.toArray(children).map((child, i) => (
        <li key={i} aria-current={i === current ? 'step' : undefined}>
          {child}
        </li>
      ))}
    </ol>
  ),
  {
    Item: ({ title, content }: Props) => (
      <div>
        <strong>{title}</strong>
        <p>{content}</p>
      </div>
    )
  }
)
export const Timeline = Object.assign(
  ({ children }: Props) => <ol>{children}</ol>,
  {
    Item: ({ title, content, children, time }: Props) => (
      <li>
        <strong>{title}</strong>
        <time>{time}</time>
        <div>{content ?? children}</div>
      </li>
    )
  }
)
