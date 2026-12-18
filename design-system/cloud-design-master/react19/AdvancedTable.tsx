import React, { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Props, useValue } from './shared'
type Key = string | number
export interface ColumnDef {
  title: React.ReactNode
  dataIndex: string
  width?: number
  minWidth?: number
  lock?: boolean | 'left' | 'right'
  sortable?: boolean
  filters?: { label: string; value: string }[]
  cell?: (value: any, index: number, row: any) => React.ReactNode
}
export function AdvancedTable({
  dataSource = [],
  columns = [],
  primaryKey = 'id',
  rowSelection,
  height = 320,
  virtual = false,
  rowHeight = 44,
  expandedRowRender,
  expandedRowKeys,
  defaultExpandedRowKeys = [],
  onExpandedRowClick,
  onExpand,
  onSort,
  sort: controlledSort,
  filters: controlledFilters,
  onFilter,
  className = ''
}: Props) {
  const cols = columns as ColumnDef[]
  const scrollRef = useRef<HTMLDivElement>(null)
  const [top, setTop] = useState(0)
  const [expanded, expand] = useValue<Key[]>(
    expandedRowKeys,
    defaultExpandedRowKeys,
    onExpand
  )
  const [widths, setWidths] = useState<Record<string, number>>({})
  const [sort, changeSort] = useValue<any>(controlledSort, null, onSort)
  const [filters, changeFilters] = useValue<Record<string, string>>(
    controlledFilters,
    {},
    onFilter
  )
  const [query, setQuery] = useState('')
  const [keys, selectKeys] = useValue<Key[]>(
    rowSelection?.selectedRowKeys,
    rowSelection?.defaultSelectedRowKeys ?? [],
    rowSelection?.onChange
  )
  const [measured, setMeasured] = useState<Record<string, number>>({})
  const scrollHeight = typeof height === 'number' ? height : 320
  const matches = (row: any) =>
    cols.every(
      (c) =>
        !filters[c.dataIndex] ||
        String(row[c.dataIndex]) === filters[c.dataIndex]
    ) &&
    (!query ||
      cols.some((c) =>
        String(row[c.dataIndex] ?? '')
          .toLowerCase()
          .includes(query.toLowerCase())
      ))
  const filtering = !!query || Object.values(filters).some(Boolean)
  const rows = useMemo(() => {
    const result: any[] = []
    const comparator = (a: any, b: any) => {
      if (!sort) return 0
      const av = a[sort.key],
        bv = b[sort.key]
      return (
        (typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av ?? '').localeCompare(String(bv ?? ''), undefined, {
              numeric: true
            })) * (sort.direction === 'desc' ? -1 : 1)
      )
    }
    function walk(nodes: any[], depth = 0) {
      const sorted = sort ? [...nodes].sort(comparator) : nodes
      for (const row of sorted) {
        const descendants = (n: any): boolean =>
          matches(n) || (n.children || []).some(descendants)
        if (filtering && !descendants(row)) continue
        result.push({ record: row, depth })
        if (row.children && (expanded.includes(row[primaryKey]) || filtering))
          walk(row.children, depth + 1)
      }
    }
    walk(dataSource)
    return result
  }, [dataSource, cols, sort, expanded, filters, query, primaryKey])
  const entries = useMemo(
    () =>
      rows.flatMap((r: any, index: number) => {
        const base = {
          ...r,
          index,
          id: `row:${r.record[primaryKey]}`,
          kind: 'row'
        }
        return expandedRowRender && expanded.includes(r.record[primaryKey])
          ? [
              base,
              {
                ...r,
                index,
                id: `detail:${r.record[primaryKey]}`,
                kind: 'detail'
              }
            ]
          : [base]
      }),
    [rows, expanded, expandedRowRender, primaryKey]
  )
  const sizes = entries.map(
    (e) => measured[e.id] ?? (e.kind === 'detail' ? 100 : rowHeight)
  )
  const offsets = [0]
  for (const size of sizes) offsets.push(offsets[offsets.length - 1] + size)
  let start = 0,
    end = entries.length
  if (virtual) {
    while (start < entries.length && offsets[start + 1] < top) start++
    start = Math.max(0, start - 3)
    end = start
    while (end < entries.length && offsets[end] < top + scrollHeight) end++
    end = Math.min(entries.length, end + 3)
  }
  useLayoutEffect(() => {
    if (!virtual) return
    const elements =
      scrollRef.current?.querySelectorAll<HTMLTableRowElement>('tr[data-entry]')
    if (!elements) return
    const observer = new ResizeObserver((items) => {
      setMeasured((prev) => {
        let next = prev
        for (const item of items) {
          const id = (item.target as HTMLElement).dataset.entry!
          const size = Math.ceil(item.target.getBoundingClientRect().height)
          if (size > 0 && prev[id] !== size) {
            if (next === prev) next = { ...prev }
            next[id] = size
          }
        }
        return next
      })
    })
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [virtual, start, end, entries.length])
  useLayoutEffect(() => {
    const viewport = scrollRef.current
    if (viewport) {
      viewport.scrollTop = 0
      setTop(0)
    }
  }, [query, filters, sort])
  const actualWidth = (c: ColumnDef) => widths[c.dataIndex] ?? c.width ?? 160
  const leftOffsets: number[] = []
  let left = rowSelection ? 44 : 0
  for (let i = 0; i < cols.length; i++) {
    leftOffsets[i] = left
    if (cols[i].lock === true || cols[i].lock === 'left')
      left += actualWidth(cols[i])
  }
  const rightOffsets: number[] = []
  let right = 0
  for (let i = cols.length - 1; i >= 0; i--) {
    rightOffsets[i] = right
    if (cols[i].lock === 'right') right += actualWidth(cols[i])
  }
  const sticky = (
    c: ColumnDef,
    i: number,
    head = false
  ): React.CSSProperties => ({
    position: head || c.lock ? 'sticky' : undefined,
    top: head ? 0 : undefined,
    left: c.lock === true || c.lock === 'left' ? leftOffsets[i] : undefined,
    right: c.lock === 'right' ? rightOffsets[i] : undefined,
    zIndex: head ? (c.lock ? 5 : 3) : c.lock ? 2 : undefined,
    background: head ? '#f5f5f5' : c.lock ? 'white' : undefined
  })
  const selectable = rows
    .filter((r) => !rowSelection?.getProps?.(r.record)?.disabled)
    .map((r) => r.record[primaryKey])
  const updateSelection = (next: Key[]) =>
    selectKeys(
      next,
      dataSource.filter((r: any) => next.includes(r[primaryKey]))
    )
  const toggle = (row: any) => {
    const key = row[primaryKey]
    const next = expanded.includes(key)
      ? expanded.filter((x) => x !== key)
      : [...expanded, key]
    expand(next)
    onExpandedRowClick?.(!expanded.includes(key), row)
  }
  return (
    <div className={`cloud19-advanced ${className}`}>
      <input
        className="cloud19-input"
        aria-label="筛选表格"
        placeholder="筛选表格"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div
        ref={scrollRef}
        className="cloud19-advanced-scroll"
        style={{ height }}
        onScroll={(e) => setTop(e.currentTarget.scrollTop)}
      >
        <table
          className="cloud19-table"
          style={{
            tableLayout: 'fixed',
            width: cols.reduce(
              (sum, c) => sum + actualWidth(c),
              rowSelection ? 44 : 0
            )
          }}
        >
          <colgroup>
            {rowSelection && <col style={{ width: 44 }} />}
            {cols.map((c) => (
              <col key={c.dataIndex} style={{ width: actualWidth(c) }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {rowSelection && (
                <th style={{ position: 'sticky', left: 0, top: 0, zIndex: 6 }}>
                  <input
                    aria-label="高级表格全选"
                    type="checkbox"
                    checked={
                      !!selectable.length &&
                      selectable.every((k) => keys.includes(k))
                    }
                    ref={(el) => {
                      if (el)
                        el.indeterminate =
                          selectable.some((k) => keys.includes(k)) &&
                          !selectable.every((k) => keys.includes(k))
                    }}
                    onChange={(e) =>
                      updateSelection(
                        e.target.checked
                          ? [...new Set([...keys, ...selectable])]
                          : keys.filter((k) => !selectable.includes(k))
                      )
                    }
                  />
                </th>
              )}
              {cols.map((c, i) => (
                <th
                  key={c.dataIndex}
                  style={sticky(c, i, true)}
                  aria-sort={
                    c.sortable
                      ? sort?.key === c.dataIndex
                        ? sort.direction === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : 'none'
                      : undefined
                  }
                >
                  {c.sortable ? (
                    <button
                      onClick={() =>
                        changeSort(
                          sort?.key !== c.dataIndex
                            ? { key: c.dataIndex, direction: 'asc' }
                            : sort.direction === 'asc'
                            ? { key: c.dataIndex, direction: 'desc' }
                            : null
                        )
                      }
                    >
                      {c.title} ↕
                    </button>
                  ) : (
                    c.title
                  )}
                  {c.filters && (
                    <select
                      aria-label={`筛选${c.title}`}
                      value={filters[c.dataIndex] ?? ''}
                      onChange={(e) =>
                        changeFilters({
                          ...filters,
                          [c.dataIndex]: e.target.value
                        })
                      }
                    >
                      <option value="">全部</option>
                      {c.filters.map((f) => (
                        <option key={f.value} value={f.value}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  )}
                  <span
                    role="separator"
                    aria-orientation="vertical"
                    aria-label={`调整${c.title}列宽`}
                    aria-valuemin={c.minWidth ?? 60}
                    aria-valuenow={actualWidth(c)}
                    tabIndex={0}
                    className="cloud19-resize"
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                        e.preventDefault()
                        const width = Math.max(
                          c.minWidth ?? 60,
                          actualWidth(c) + (e.key === 'ArrowLeft' ? -10 : 10)
                        )
                        setWidths((prev) => ({ ...prev, [c.dataIndex]: width }))
                      }
                    }}
                    onPointerDown={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      e.currentTarget.setPointerCapture(e.pointerId)
                      e.currentTarget.dataset.x = String(e.clientX)
                      e.currentTarget.dataset.w = String(actualWidth(c))
                    }}
                    onPointerMove={(e) => {
                      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                        const width = Math.max(
                          c.minWidth ?? 60,
                          Number(e.currentTarget.dataset.w) +
                            e.clientX -
                            Number(e.currentTarget.dataset.x)
                        )
                        setWidths((prev) => ({ ...prev, [c.dataIndex]: width }))
                      }
                    }}
                    onPointerUp={(e) => {
                      if (e.currentTarget.hasPointerCapture(e.pointerId))
                        e.currentTarget.releasePointerCapture(e.pointerId)
                    }}
                    onPointerCancel={(e) => {
                      if (e.currentTarget.hasPointerCapture(e.pointerId))
                        e.currentTarget.releasePointerCapture(e.pointerId)
                    }}
                    onClick={(e) => e.stopPropagation()}
                  />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {virtual && start > 0 && (
              <tr aria-hidden="true">
                <td
                  colSpan={cols.length + (rowSelection ? 1 : 0)}
                  style={{ height: offsets[start], padding: 0, border: 0 }}
                />
              </tr>
            )}
            {entries.slice(start, end).map((entry) =>
              entry.kind === 'detail' ? (
                <tr key={entry.id} data-entry={entry.id}>
                  <td colSpan={cols.length + (rowSelection ? 1 : 0)}>
                    {expandedRowRender(entry.record, entry.index)}
                  </td>
                </tr>
              ) : (
                <tr
                  key={entry.id}
                  data-entry={entry.id}
                  style={{ height: rowHeight }}
                >
                  {rowSelection && (
                    <td
                      style={{
                        position: 'sticky',
                        left: 0,
                        zIndex: 2,
                        background: 'white'
                      }}
                    >
                      <input
                        type="checkbox"
                        aria-label={`选择行${entry.record[primaryKey]}`}
                        disabled={
                          rowSelection.getProps?.(entry.record)?.disabled
                        }
                        checked={keys.includes(entry.record[primaryKey])}
                        onChange={(e) =>
                          updateSelection(
                            e.target.checked
                              ? [...keys, entry.record[primaryKey]]
                              : keys.filter(
                                  (k) => k !== entry.record[primaryKey]
                                )
                          )
                        }
                      />
                    </td>
                  )}
                  {cols.map((c, i) => (
                    <td
                      key={c.dataIndex}
                      style={{
                        ...sticky(c, i),
                        overflow: 'hidden',
                        whiteSpace: 'nowrap',
                        textOverflow: 'ellipsis'
                      }}
                      title={
                        typeof entry.record[c.dataIndex] === 'string'
                          ? entry.record[c.dataIndex]
                          : undefined
                      }
                    >
                      {i === 0 && (
                        <span style={{ paddingLeft: entry.depth * 16 }}>
                          {(entry.record.children?.length ||
                            expandedRowRender) && (
                            <button
                              aria-label={`展开行${entry.record[primaryKey]}`}
                              aria-expanded={expanded.includes(
                                entry.record[primaryKey]
                              )}
                              onClick={() => toggle(entry.record)}
                            >
                              {expanded.includes(entry.record[primaryKey])
                                ? '−'
                                : '+'}
                            </button>
                          )}
                        </span>
                      )}
                      {c.cell
                        ? c.cell(
                            entry.record[c.dataIndex],
                            entry.index,
                            entry.record
                          )
                        : entry.record[c.dataIndex]}
                    </td>
                  ))}
                </tr>
              )
            )}
            {virtual && end < entries.length && (
              <tr aria-hidden="true">
                <td
                  colSpan={cols.length + (rowSelection ? 1 : 0)}
                  style={{
                    height: offsets[entries.length] - offsets[end],
                    padding: 0,
                    border: 0
                  }}
                />
              </tr>
            )}
          </tbody>
        </table>
        {!rows.length && (
          <p role="status" className="cloud19-empty">
            暂无数据
          </p>
        )}
      </div>
    </div>
  )
}
