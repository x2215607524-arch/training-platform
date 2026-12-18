import { AdvancedTable } from './AdvancedTable'
import React, { forwardRef, useEffect, useRef, useState } from 'react'
import './style.css'
export const Button = Object.assign(
  forwardRef<HTMLButtonElement, any>(function Button(
    {
      type = 'normal',
      size = 'medium',
      loading,
      children,
      onClick,
      htmlType = 'button',
      disabled,
      ...props
    },
    ref
  ) {
    return (
      <button
        {...props}
        ref={ref}
        type={htmlType}
        className={`cloud19-button ${type} ${size} ${props.className || ''}`}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        onClick={onClick}
      >
        {loading ? '加载中…' : children}
      </button>
    )
  }),
  {
    Group: ({ children }: any) => (
      <div className="cloud19-group">{children}</div>
    )
  }
)
export const Input = Object.assign(
  forwardRef<HTMLInputElement, any>(function Input(
    { onChange, size = 'medium', ...props },
    ref
  ) {
    return (
      <input
        {...props}
        ref={ref}
        className={`cloud19-input ${size} ${props.className || ''}`}
        onChange={(e) => onChange?.(e.target.value, e)}
      />
    )
  }),
  {
    TextArea: forwardRef<HTMLTextAreaElement, any>(function TextArea(
      { onChange, ...props },
      ref
    ) {
      return (
        <textarea
          {...props}
          ref={ref}
          className={`cloud19-input ${props.className || ''}`}
          onChange={(e) => onChange?.(e.target.value, e)}
        />
      )
    })
  }
)
const Column = (_props: any) => null
export const Table = Object.assign(
  function Table({
    dataSource = [],
    children,
    primaryKey = 'id',
    rowSelection,
    onSort,
    hasBorder = false,
    ...advancedProps
  }: any) {
    const columns = React.Children.toArray(children)
      .filter(React.isValidElement)
      .map((x: any) => x.props)
    const [keys, setKeys] = useState<any[]>([])
    const [sort, setSort] = useState({ key: '', direction: '' })
    if (
      advancedProps.useVirtual ||
      advancedProps.isTree ||
      advancedProps.fixedHeader ||
      advancedProps.expandedRowRender ||
      columns.some((c: any) => c.lock)
    ) {
      return (
        <AdvancedTable
          {...advancedProps}
          columns={columns}
          dataSource={dataSource}
          primaryKey={primaryKey}
          rowSelection={rowSelection}
          virtual={advancedProps.useVirtual}
          height={advancedProps.maxBodyHeight ?? advancedProps.height ?? 320}
          onSort={(next: any) => onSort?.(next?.key, next?.direction)}
        />
      )
    }
    const checked = rowSelection?.selectedRowKeys ?? keys
    const select = (next: any[]) => {
      setKeys(next)
      rowSelection?.onChange?.(
        next,
        dataSource.filter((r: any) => next.includes(r[primaryKey]))
      )
    }
    const rows = [...dataSource]
    if (sort.direction)
      rows.sort((a, b) => {
        const av = a[sort.key],
          bv = b[sort.key]
        return (
          (typeof av === 'number' && typeof bv === 'number'
            ? av - bv
            : String(av ?? '').localeCompare(String(bv ?? ''))) *
          (sort.direction === 'asc' ? 1 : -1)
        )
      })
    return (
      <div className="cloud19-table-wrap">
        <table className={`cloud19-table ${hasBorder ? 'bordered' : ''}`}>
          <thead>
            <tr>
              {rowSelection && (
                <th>
                  <input
                    aria-label="全选"
                    type="checkbox"
                    checked={
                      rows.length > 0 &&
                      rows.every((r) => checked.includes(r[primaryKey]))
                    }
                    ref={(el) => {
                      if (el)
                        el.indeterminate =
                          rows.some((r) => checked.includes(r[primaryKey])) &&
                          !rows.every((r) => checked.includes(r[primaryKey]))
                    }}
                    onChange={(e) =>
                      select(
                        e.target.checked ? rows.map((r) => r[primaryKey]) : []
                      )
                    }
                  />
                </th>
              )}
              {columns.map((c: any, i) => (
                <th
                  key={c.dataIndex || i}
                  style={{ width: c.width }}
                  aria-sort={
                    sort.key === c.dataIndex
                      ? sort.direction === 'asc'
                        ? 'ascending'
                        : sort.direction === 'desc'
                        ? 'descending'
                        : 'none'
                      : undefined
                  }
                >
                  {c.sortable ? (
                    <button
                      onClick={() => {
                        const direction =
                          sort.key !== c.dataIndex
                            ? 'asc'
                            : sort.direction === 'asc'
                            ? 'desc'
                            : sort.direction === 'desc'
                            ? ''
                            : 'asc'
                        setSort({ key: c.dataIndex, direction })
                        onSort?.(c.dataIndex, direction)
                      }}
                    >
                      {c.title} ↕
                    </button>
                  ) : (
                    c.title
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, index) => (
              <tr key={r[primaryKey] ?? index}>
                {rowSelection && (
                  <td>
                    <input
                      type="checkbox"
                      aria-label={`选择 ${r[primaryKey]}`}
                      checked={checked.includes(r[primaryKey])}
                      onChange={(e) =>
                        select(
                          e.target.checked
                            ? [...checked, r[primaryKey]]
                            : checked.filter((k: any) => k !== r[primaryKey])
                        )
                      }
                    />
                  </td>
                )}
                {columns.map((c: any, i) => (
                  <td key={c.dataIndex || i}>
                    {c.cell ? c.cell(r[c.dataIndex], index, r) : r[c.dataIndex]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="cloud19-empty">暂无数据</p>}
      </div>
    )
  },
  { Column }
)
export { Dialog, Modal } from './Dialog'
export * from './Controls'
export { AdvancedTable } from './AdvancedTable'
export * from './Form'
export * from './DateControls'
export * from './Trees'
export * from './Navigation'
export * from './Display'
export * from './Overlays'

export { default as CloudTable } from './CloudTable'
export type {
  CloudTableProps,
  CloudColumn,
  CloudRowId,
  CloudSort,
  CloudFilters,
  CloudAction,
  CloudSearch,
  CloudSearchCondition,
  CloudPagination
} from './CloudTable'
export const version = '1.4.24-react19-local.1'
export * from './Extensions'
