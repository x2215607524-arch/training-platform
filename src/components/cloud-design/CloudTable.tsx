import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react'
import { createPortal } from 'react-dom'
import './cloud-table.css'
import TableScrollOverlay from './TableScrollOverlay'

export type CloudRowId = string | number
export interface CloudSort {
  key: string
  direction: 'asc' | 'desc'
}
export type CloudFilters = Record<string, string[]>
export interface CloudColumn<T> {
  key: string
  title: string
  width?: number
  minWidth?: number
  value?: (row: T) => string | number
  render?: (row: T) => React.ReactNode
  searchable?: boolean
  fixed?: 'right'
  sortable?: boolean
  sortType?: 'number' | 'text'
  compare?: (a: T, b: T) => number
  filterOptions?: { label: string; value: string }[]
  /** Override exact matching for multi-valued fields such as tags. */
  filterMatch?: (selectedValues: string[], row: T) => boolean
}
export interface CloudAction<T> {
  key: string
  label: string
  onClick?: (row: T) => void
}
export interface CloudSearchCondition {
  field: string
  keyword: string
  match?: 'contains' | 'exact'
  caseSensitive?: boolean
}
export interface CloudSearch {
  /** All conditions must match (AND). */
  conditions: CloudSearchCondition[]
}
export interface CloudPagination {
  current?: number
  defaultCurrent?: number
  pageSize?: number
  defaultPageSize?: number
  pageSizeOptions?: number[]
  onChange?: (current: number, pageSize: number) => void
}
export interface CloudTableProps<T> {
  key?: string | number
  columns: CloudColumn<T>[]
  dataSource: T[]
  rowKey: (row: T) => CloudRowId
  caption?: string
  searchable?: boolean
  search?: CloudSearch
  defaultSearch?: Partial<CloudSearch>
  onSearchChange?: (search: CloudSearch) => void
  onRefresh?: () => void | Promise<void>
  pagination?: false | CloudPagination
  sort?: CloudSort | null
  defaultSort?: CloudSort | null
  onSortChange?: (sort: CloudSort | null) => void
  filters?: CloudFilters
  defaultFilters?: CloudFilters
  onFiltersChange?: (filters: CloudFilters) => void
  selectedRowKeys?: CloudRowId[]
  defaultSelectedRowKeys?: CloudRowId[]
  onSelectionChange?: (keys: CloudRowId[]) => void
  columnWidths?: Record<string, number>
  onColumnWidthsChange?: (widths: Record<string, number>) => void
  actions?: CloudAction<T>[]
  moreActions?: CloudAction<T>[]
  onAction?: (key: string, row: T) => void
  emptyText?: string
}

function Icon({ kind }: { kind: 'filter' | 'down' | 'sort' | 'refresh' }) {
  return (
    <svg
      className="cty-icon"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      {kind === 'refresh' ? (
        <path
          d="M13.5 6A5.5 5.5 0 1 0 13 11M13.5 2.5V6H10"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : kind === 'filter' ? (
        <path
          d="M2 3h12L9.5 8v4l-3 1V8L2 3Z"
          stroke="currentColor"
          strokeLinejoin="round"
        />
      ) : kind === 'down' ? (
        <path d="m4 6 4 4 4-4" stroke="currentColor" />
      ) : (
        <>
          <path
            d="m5 2-3 3m3-3 3 3M5 2v11m6 1 3-3m-3 3-3-3m3 3V3"
            stroke="currentColor"
          />
        </>
      )}
    </svg>
  )
}

function Check({
  label,
  checked,
  mixed,
  onChange
}: {
  label: string
  checked: boolean
  mixed?: boolean
  onChange: () => void
}) {
  const ref = useRef<HTMLInputElement>(null)
  useLayoutEffect(() => {
    if (ref.current) ref.current.indeterminate = !!mixed
  }, [mixed])
  return (
    <input
      ref={ref}
      className="cty-check"
      type="checkbox"
      aria-label={label}
      checked={checked}
      onChange={onChange}
    />
  )
}

function ResizeHandle({
  title,
  width,
  min,
  onChange
}: {
  title: string
  width: number
  min: number
  onChange: (width: number) => void
}) {
  const drag = useRef<{ x: number; width: number; restore: () => void } | null>(
    null
  )
  const [active, setActive] = useState(false)
  const end = () => {
    if (drag.current) drag.current.restore()
    drag.current = null
    setActive(false)
  }
  useEffect(() => {
    const cancel = () => end()
    window.addEventListener('blur', cancel)
    return () => {
      window.removeEventListener('blur', cancel)
      if (drag.current) drag.current.restore()
    }
  }, [])
  return (
    <span
      role="separator"
      tabIndex={0}
      aria-orientation="vertical"
      aria-label={`调整${title}列宽`}
      aria-valuemin={min}
      aria-valuemax={Math.max(10000, width)}
      aria-valuenow={Math.round(width)}
      aria-valuetext={`${Math.round(width)} 像素`}
      className={`cty-resize${active ? ' cty-resize-active' : ''}`}
      onClick={(event) => event.stopPropagation()}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          event.stopPropagation()
          onChange(
            Math.max(min, width + (event.key === 'ArrowLeft' ? -10 : 10))
          )
        }
      }}
      onPointerDown={(event) => {
        if (event.button !== 0 || drag.current) return
        event.preventDefault()
        event.stopPropagation()
        event.currentTarget.setPointerCapture(event.pointerId)
        const previous = document.body.style.userSelect
        const cursor = document.body.style.cursor
        document.body.style.userSelect = 'none'
        document.body.style.cursor = 'col-resize'
        drag.current = {
          x: event.clientX,
          width,
          restore: () => {
            document.body.style.userSelect = previous
            document.body.style.cursor = cursor
          }
        }
        setActive(true)
      }}
      onPointerMove={(event) => {
        if (drag.current) {
          event.preventDefault()
          onChange(
            Math.max(min, drag.current.width + event.clientX - drag.current.x)
          )
        }
      }}
      onPointerUp={(event) => {
        end()
        if (event.currentTarget.hasPointerCapture(event.pointerId))
          event.currentTarget.releasePointerCapture(event.pointerId)
      }}
      onPointerCancel={end}
      onLostPointerCapture={end}
    />
  )
}

function Popover({
  anchor,
  label,
  width,
  onClose,
  children
}: {
  anchor: HTMLElement
  label: string
  width: number
  onClose: () => void
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ left: 8, top: 8 })
  const close = useRef(onClose)
  close.current = onClose
  useLayoutEffect(() => {
    const box = anchor.getBoundingClientRect()
    const height = ref.current
      ? ref.current.getBoundingClientRect().height
      : 260
    const top =
      box.bottom + 6 + height <= window.innerHeight - 8
        ? box.bottom + 6
        : Math.max(8, box.top - height - 6)
    setPosition({
      left: Math.max(
        8,
        Math.min(box.right - width, window.innerWidth - width - 8)
      ),
      top
    })
    if (ref.current) {
      const first = ref.current.querySelector<HTMLElement>(
        'input, button, select'
      )
      if (first) { (first as HTMLElement).focus() }
    }
    const outside = (event: PointerEvent) => {
      if (
        !anchor.contains(event.target as Node) &&
        ref.current &&
        !ref.current.contains(event.target as Node)
      )
        close.current()
    }
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close.current()
        anchor.focus()
      }
      if (event.key === 'Tab' && ref.current) {
        const items = Array.from(
          ref.current.querySelectorAll<HTMLElement>('input, button, select')
        )
        const first = items[0],
          last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          ;(last as HTMLElement).focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          ;(first as HTMLElement).focus()
        }
      }
    }
    const scroll = (event: Event) => {
      if (!ref.current || !ref.current.contains(event.target as Node))
        close.current()
    }
    const resize = () => close.current()
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', key)
    window.addEventListener('scroll', scroll, true)
    window.addEventListener('resize', resize)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', key)
      window.removeEventListener('scroll', scroll, true)
      window.removeEventListener('resize', resize)
    }
  }, [anchor, width])
  return createPortal(
    <div
      ref={ref}
      className={`cty-popover${
        anchor.closest('.cty-project-theme') ? ' cty-project-theme' : ''
      }`}
      role="dialog"
      aria-modal="false"
      aria-label={label}
      style={{
        ...position,
        width,
        maxWidth: 'calc(100vw - 16px)',
        maxHeight: 'calc(100vh - 16px)'
      }}
    >
      {children}
    </div>,
    document.body
  )
}

function FilterPanel({
  options,
  applied,
  onApply,
  onReset
}: {
  options: { label: string; value: string }[]
  applied: string[]
  onApply: (values: string[]) => void
  onReset: () => void
}) {
  const [draft, setDraft] = useState(applied)
  const [search, setSearch] = useState('')
  const matching = options.filter((option) =>
    option.label.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <>
      <div className="cty-filter-body">
        <div className="cty-filter-hint">请选择</div>
        <input
          className="cty-search"
          placeholder="搜索"
          aria-label="搜索筛选选项"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <div className="cty-filter-options">
          {matching.map((option) => (
            <label className="cty-option" key={option.value}>
              <Check
                label={option.label}
                checked={draft.includes(option.value)}
                onChange={() =>
                  setDraft(
                    draft.includes(option.value)
                      ? draft.filter((value) => value !== option.value)
                      : [...draft, option.value]
                  )
                }
              />
              <span>{option.label}</span>
            </label>
          ))}
          {!matching.length && (
            <div className="cty-filter-hint">无匹配选项</div>
          )}
        </div>
      </div>
      <div className="cty-filter-footer">
        <button className="cty-secondary" onClick={onReset}>
          重置
        </button>
        <button className="cty-primary" onClick={() => onApply(draft)}>
          筛选
        </button>
      </div>
    </>
  )
}

export default function CloudTable<T>({
  columns,
  dataSource,
  rowKey,
  caption = '云资源列表',
  searchable = true,
  search: controlledSearch,
  defaultSearch,
  onSearchChange,
  onRefresh,
  pagination = {},
  sort: controlledSort,
  defaultSort = null,
  onSortChange,
  filters: controlledFilters,
  defaultFilters = {},
  onFiltersChange,
  selectedRowKeys,
  defaultSelectedRowKeys = [],
  onSelectionChange,
  columnWidths,
  onColumnWidthsChange,
  actions = [
    { key: 'modify', label: '修改' },
    { key: 'subnet', label: '编辑网段' }
  ],
  moreActions = [
    { key: 'view', label: '查看详情' },
    { key: 'inspect', label: '查看关联资源' }
  ],
  onAction,
  emptyText = '暂无匹配数据'
}: CloudTableProps<T>) {
  const [localSearch, setLocalSearch] = useState<CloudSearch>({
    conditions: [],
    ...defaultSearch
  })
  const search = controlledSearch === undefined ? localSearch : controlledSearch
  const [keywordDraft, setKeywordDraft] = useState('')
  const searchableColumns = columns.filter(
    (column) => column.searchable !== false
  )
  const [fieldDraft, setFieldDraft] = useState(searchableColumns[0]?.key || '')
  const activeField =
    searchableColumns.find((column) => column.key === fieldDraft) ||
    searchableColumns[0]
  const keywordRef = useRef<HTMLInputElement>(null)
  const [refreshing, setRefreshing] = useState(false)
  const mounted = useRef(true)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])
  const paging = pagination === false ? {} : pagination
  const [localPage, setLocalPage] = useState(paging.defaultCurrent || 1)
  const [localPageSize, setLocalPageSize] = useState(
    paging.defaultPageSize || 10
  )
  const pageSize = Math.max(
    1,
    Math.floor(
      paging.pageSize === undefined ? localPageSize : paging.pageSize
    ) || 10
  )
  const requestedPage = Math.max(
    1,
    Math.floor(paging.current === undefined ? localPage : paging.current) || 1
  )
  const [jumpDraft, setJumpDraft] = useState('')
  const changePage = (current: number, size = pageSize) => {
    setLocalPage(current)
    setLocalPageSize(size)
    if (pagination !== false && paging.onChange) paging.onChange(current, size)
  }
  const applySearch = (next: CloudSearch) => {
    setFeedback('')
    setLocalSearch(next)
    setKeywordDraft('')
    changePage(1)
    if (onSearchChange) onSearchChange(next)
    setPopup(null)
  }
  const [localSort, setLocalSort] = useState<CloudSort | null>(defaultSort)
  const [localFilters, setLocalFilters] = useState<CloudFilters>(defaultFilters)
  const [localSelection, setLocalSelection] = useState<CloudRowId[]>(
    defaultSelectedRowKeys
  )
  const [localWidths, setLocalWidths] = useState<Record<string, number>>({})
  const [feedback, setFeedback] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const actionMeasureRef = useRef<HTMLDivElement>(null)
  const [actionContentWidth, setActionContentWidth] = useState(60)
  useLayoutEffect(() => {
    if (actionMeasureRef.current) {
      setActionContentWidth(Math.max(60, actionMeasureRef.current.offsetWidth))
    }
  })
  const [containerWidth, setContainerWidth] = useState(0)
  useLayoutEffect(() => {
    const element = scrollRef.current
    if (!element) return
    const measure = () => setContainerWidth(element.clientWidth)
    measure()
    // TypeScript 3.9's DOM library does not include ResizeObserver yet.
    const Observer = (
      window as Window & {
        ResizeObserver?: new (
          callback: (entries: { contentRect: { width: number } }[]) => void
        ) => { observe: (target: Element) => void; disconnect: () => void }
      }
    ).ResizeObserver
    if (Observer) {
      const observer = new Observer(([entry]) => {
        setContainerWidth(entry.contentRect.width)
      })
      observer.observe(element)
      return () => observer.disconnect()
    }
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])
  const [popup, setPopup] = useState<{
    anchor: HTMLElement
    column?: CloudColumn<T>
    row?: T
    kind: 'filter' | 'more' | 'search-field'
  } | null>(null)
  const sort = controlledSort === undefined ? localSort : controlledSort
  const filters =
    controlledFilters === undefined ? localFilters : controlledFilters
  const selected =
    selectedRowKeys === undefined ? localSelection : selectedRowKeys
  const widths = columnWidths === undefined ? localWidths : columnWidths
  const value = (column: CloudColumn<T>, row: T) =>
    column.value ? column.value(row) : (row as any)[column.key]
  const rows = useMemo(() => {
    const filtered = dataSource.filter(
      (row) =>
        columns.every(
          (column) =>
            !filters[column.key]?.length ||
            (column.filterMatch
              ? column.filterMatch(filters[column.key], row)
              : filters[column.key].includes(String(value(column, row))))
        ) &&
        (!searchable ||
          search.conditions.every((condition) => {
            const column = columns.find(
              (item) =>
                item.key === condition.field && item.searchable !== false
            )
            if (!column) return false
            const raw = String(
              value(column, row) == null ? '' : value(column, row)
            )
            const keyword = condition.keyword.trim()
            const text = condition.caseSensitive ? raw : raw.toLocaleLowerCase()
            const query = condition.caseSensitive
              ? keyword
              : keyword.toLocaleLowerCase()
            return condition.match === 'exact'
              ? text === query
              : text.includes(query)
          }))
    )
    const column = sort && columns.find((item) => item.key === sort.key)
    if (!sort || !column) return filtered
    return filtered
      .map((row, index) => ({ row, index }))
      .sort((a, b) => {
        const av = value(column, a.row),
          bv = value(column, b.row)
        const comparison = column.compare
          ? column.compare(a.row, b.row)
          : column.sortType === 'number'
          ? (Number(av) || 0) - (Number(bv) || 0)
          : String(av == null ? '' : av).localeCompare(
              String(bv == null ? '' : bv),
              'zh-CN',
              { numeric: true }
            )
        return (
          (sort.direction === 'asc' ? comparison : -comparison) ||
          a.index - b.index
        )
      })
      .map((item) => item.row)
  }, [dataSource, columns, filters, sort, search, searchable])
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize))
  const currentPage = Math.min(requestedPage, pageCount)
  useEffect(() => {
    if (requestedPage !== currentPage) changePage(currentPage)
  }, [requestedPage, currentPage, pageSize])
  const pageRows =
    pagination === false
      ? rows
      : rows.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  const pageStart = Math.max(1, Math.min(currentPage - 2, pageCount - 4))
  const pageNumbers = Array.from(
    { length: Math.min(5, pageCount) },
    (_, index) => pageStart + index
  )
  const pageSizeOptions = Array.from(
    new Set(paging.pageSizeOptions || [5, 10, 20, 50, pageSize])
  )
    .filter((size) => Number.isInteger(size) && size > 0)
    .sort((a, b) => a - b)
  const selectedSet = new Set(selected)
  const visibleKeys = rows.map(rowKey)
  const selectedCount = visibleKeys.filter((key) => selectedSet.has(key)).length
  const all = rows.length > 0 && selectedCount === rows.length
  const changeSelection = (keys: CloudRowId[]) => {
    setLocalSelection(keys)
    if (onSelectionChange) onSelectionChange(keys)
  }
  const changeWidth = (key: string, width: number) => {
    const next = { ...widths, [key]: width }
    setLocalWidths(next)
    if (onColumnWidthsChange) onColumnWidthsChange(next)
  }
  const changeSort = (column: CloudColumn<T>) => {
    const next: CloudSort | null =
      !sort || sort.key !== column.key
        ? { key: column.key, direction: 'asc' }
        : sort.direction === 'asc'
        ? { key: column.key, direction: 'desc' }
        : null
    setLocalSort(next)
    changePage(1)
    if (onSortChange) onSortChange(next)
  }
  const applyFilter = (key: string, values: string[]) => {
    const next = { ...filters, [key]: values }
    setLocalFilters(next)
    changePage(1)
    if (onFiltersChange) onFiltersChange(next)
    setPopup(null)
  }
  const runAction = (action: CloudAction<T>, row: T) => {
    setFeedback(
      `演示操作：${action.label}（${rowKey(row)}），未执行真实业务变更。`
    )
    setPopup(null)
    if (action.onClick) action.onClick(row)
    if (onAction) onAction(action.key, row)
  }
  const selectionWidth = Math.max(36, widths.__selection || 44)
  const columnWidth = (column: CloudColumn<T>) =>
    Math.max(
      60,
      column.minWidth || 60,
      widths[column.key] || column.width || 160
    )
  const dataWidth =
    selectionWidth +
    columns.reduce((sum, column) => sum + columnWidth(column), 0)
  // Keep configured data widths; the final action column absorbs unused space.
  const actionWidth = Math.max(
    60,
    widths.__actions || actionContentWidth,
    containerWidth - dataWidth
  )
  const total =
    dataWidth + (actions.length || moreActions.length ? actionWidth : 0)
  return (
    <div className="cty-table">
      {searchable && (
        <div className="cty-toolbar">
          <form
            className="cty-search-form"
            role="search"
            aria-label={`${caption}组合搜索`}
            onKeyDown={(event) => {
              if (
                event.key === 'Enter' &&
                ((event.nativeEvent as KeyboardEvent).isComposing ||
                  event.keyCode === 229)
              )
                event.preventDefault()
            }}
            onSubmit={(event) => {
              event.preventDefault()
              const keyword = keywordDraft.trim()
              if (!keyword || !activeField) return
              const duplicate = search.conditions.some(
                (condition) =>
                  condition.field === activeField.key &&
                  condition.keyword === keyword
              )
              applySearch({
                conditions: duplicate
                  ? search.conditions
                  : [...search.conditions, { field: activeField.key, keyword }]
              })
              if (keywordRef.current) keywordRef.current.focus()
            }}
          >
            <div className="cty-search-input-group">
              <button
                type="button"
                className="cty-search-field"
                aria-label="选择搜索列"
                aria-haspopup="dialog"
                aria-expanded={popup?.kind === 'search-field'}
                disabled={!searchableColumns.length}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                    event.preventDefault()
                    setPopup({
                      kind: 'search-field',
                      anchor: event.currentTarget
                    })
                  }
                }}
                onClick={(event) =>
                  setPopup(
                    popup?.kind === 'search-field'
                      ? null
                      : { kind: 'search-field', anchor: event.currentTarget }
                  )
                }
              >
                <span className="cty-truncate">
                  {activeField?.title || '选择列'}
                </span>
                <Icon kind="down" />
              </button>
              <input
                ref={keywordRef}
                className="cty-keyword-input"
                aria-label="搜索关键词"
                placeholder="输入关键词，回车添加条件"
                disabled={!activeField}
                value={keywordDraft}
                onChange={(event) => setKeywordDraft(event.target.value)}
              />
            </div>
          </form>
          <button
            type="button"
            className={`cty-refresh-button${
              refreshing ? ' cty-is-refreshing' : ''
            }`}
            aria-label="重置并刷新表格"
            title="重置搜索、筛选、排序和页码并刷新"
            disabled={refreshing}
            aria-busy={refreshing}
            onClick={async () => {
              if (refreshing) return
              applySearch({ conditions: [] })
              setFieldDraft(searchableColumns[0]?.key || '')
              setLocalFilters({})
              if (onFiltersChange) onFiltersChange({})
              setLocalSort(null)
              if (onSortChange) onSortChange(null)
              setJumpDraft('')
              setPopup(null)
              setRefreshing(true)
              try {
                if (onRefresh) await onRefresh()
                if (mounted.current)
                  setFeedback('已重置搜索、筛选、排序和页码，列表已刷新。')
              } catch {
                if (mounted.current)
                  setFeedback('刷新失败，请点击刷新按钮重试。')
              } finally {
                if (mounted.current) setRefreshing(false)
              }
            }}
          >
            <Icon kind="refresh" />
          </button>
        </div>
      )}
      {searchable && search.conditions.length > 0 && (
        <div
          className="cty-condition-bar"
          role="group"
          aria-label="已添加的搜索条件"
        >
          {search.conditions.map((condition, index) => {
            const title =
              columns.find((column) => column.key === condition.field)?.title ||
              condition.field
            const label = `${title}：${condition.keyword}`
            return (
              <span
                className="cty-search-token"
                key={`${condition.field}-${condition.keyword}-${index}`}
              >
                <span className="cty-token-label" title={label}>
                  <span className="cty-token-field">{title}：</span>
                  <span className="cty-token-value">{condition.keyword}</span>
                </span>
                <button
                  type="button"
                  className="cty-token-remove"
                  aria-label={`移除搜索条件：${label}`}
                  onClick={() =>
                    applySearch({
                      conditions: search.conditions.filter(
                        (_, itemIndex) => itemIndex !== index
                      )
                    })
                  }
                >
                  ×
                </button>
              </span>
            )
          })}
          <button
            type="button"
            className="cty-clear-conditions"
            onClick={() => {
              applySearch({ conditions: [] })
            }}
          >
            清空搜索范围
          </button>
        </div>
      )}
      <div
        ref={actionMeasureRef}
        className="cty-actions cty-action-measure"
        aria-hidden="true"
      >
        {actions.map((action) => (
          <span key={action.key} className="cty-text-button">
            {action.label}
          </span>
        ))}
        {moreActions.length > 0 && (
          <span className="cty-text-button">
            更多
            <Icon kind="down" />
          </span>
        )}
      </div>
      <div
        ref={scrollRef}
        className="cty-scroll"
        role="region"
        aria-label={`${caption}，可横向滚动`}
        tabIndex={0}
      >
        <table style={{ width: Math.max(total, containerWidth), minWidth: total }}>
          <caption className="cty-sr-only">{caption}</caption>
          <colgroup>
            <col style={{ width: selectionWidth }} />
            {columns.map((column, index) => (
              <col key={column.key} style={{ width: columnWidth(column) + (index === 0 ? Math.max(0, containerWidth - total) : 0) }} />
            ))}
            {(actions.length > 0 || moreActions.length > 0) && (
              <col style={{ width: actionWidth }} />
            )}
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="cty-selection">
                <div className="cty-cell">
                  <Check
                    label="全选当前筛选结果"
                    checked={all}
                    mixed={selectedCount > 0 && !all}
                    onChange={() => {
                      const next = new Set(selected)
                      visibleKeys.forEach((key) =>
                        all ? next.delete(key) : next.add(key)
                      )
                      changeSelection(Array.from(next) as CloudRowId[])
                    }}
                  />
                </div>
                <ResizeHandle
                  title="选择"
                  width={selectionWidth}
                  min={36}
                  onChange={(width) => changeWidth('__selection', width)}
                />
              </th>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={column.fixed === 'right' && total > containerWidth ? 'cty-fixed-actions' : undefined}
                  scope="col"
                  aria-sort={
                    column.sortable
                      ? sort?.key === column.key
                        ? sort.direction === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : 'none'
                      : undefined
                  }
                >
                  <div className="cty-header-cell">
                    {column.sortable ? (
                      <button
                        className={`cty-sort${
                          sort?.key === column.key ? ' cty-is-active' : ''
                        }`}
                        onClick={() => changeSort(column)}
                        aria-label={`${column.title}排序${
                          sort?.key === column.key
                            ? sort.direction === 'asc'
                              ? '：当前升序'
                              : '：当前降序'
                            : '：未排序'
                        }`}
                      >
                        <span className="cty-truncate">{column.title}</span>
                        <span className="cty-sort-icon" aria-hidden="true">
                          <svg width="12" height="16" viewBox="0 0 12 16" fill="none">
                            <path d="M2 6L6 2L10 6Z" fill={sort?.key === column.key && sort.direction === 'asc' ? 'var(--cty-primary)' : 'var(--cty-muted)'} />
                            <path d="M2 10L6 14L10 10Z" fill={sort?.key === column.key && sort.direction === 'desc' ? 'var(--cty-primary)' : 'var(--cty-muted)'} />
                          </svg>
                        </span>
                      </button>
                    ) : (
                      <span className="cty-truncate">{column.title}</span>
                    )}
                    {column.filterOptions && (
                      <button
                        className={`cty-filter-trigger${
                          filters[column.key]?.length ? ' cty-is-active' : ''
                        }`}
                        aria-label={`筛选${column.title}`}
                        aria-haspopup="dialog"
                        aria-expanded={popup?.column?.key === column.key}
                        onClick={(event) =>
                          setPopup(
                            popup?.column?.key === column.key
                              ? null
                              : {
                                  kind: 'filter',
                                  anchor: event.currentTarget,
                                  column
                                }
                          )
                        }
                      >
                        <Icon kind="filter" />
                      </button>
                    )}
                  </div>
                  <ResizeHandle
                    title={column.title}
                    width={columnWidth(column)}
                    min={Math.max(60, column.minWidth || 60)}
                    onChange={(width) => changeWidth(column.key, width)}
                  />
                </th>
              ))}
              {(actions.length > 0 || moreActions.length > 0) && (
                <th scope="col" className="cty-fixed-actions">
                  <div className="cty-cell">操作</div>
                  <ResizeHandle
                    title="操作"
                    width={actionWidth}
                    min={60}
                    onChange={(width) => changeWidth('__actions', width)}
                  />
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => (
              <tr
                key={rowKey(row)}
                className={
                  selectedSet.has(rowKey(row)) ? 'cty-row-selected' : ''
                }
              >
                <td className="cty-selection">
                  <div className="cty-cell">
                    <Check
                      label={`选择 ${rowKey(row)}`}
                      checked={selectedSet.has(rowKey(row))}
                      onChange={() =>
                        changeSelection(
                          selectedSet.has(rowKey(row))
                            ? selected.filter((key) => key !== rowKey(row))
                            : [...selected, rowKey(row)]
                        )
                      }
                    />
                  </div>
                </td>
                {columns.map((column) => (
                  <td key={column.key} className={column.fixed === 'right' && total > containerWidth ? 'cty-fixed-actions' : undefined}>
                    <div
                      className="cty-cell"
                      title={String(
                        value(column, row) == null ? '' : value(column, row)
                      )}
                    >
                      {column.render ? column.render(row) : value(column, row)}
                    </div>
                  </td>
                ))}
                {(actions.length > 0 || moreActions.length > 0) && (
                  <td className="cty-fixed-actions">
                    <div className="cty-cell cty-actions">
                      {actions.map((action) => (
                        <button
                          key={action.key}
                          className="cty-text-button"
                          onClick={() => runAction(action, row)}
                        >
                          {action.label}
                        </button>
                      ))}
                      {moreActions.length > 0 && (
                        <button
                          className="cty-text-button"
                          aria-label={`更多操作 ${rowKey(row)}`}
                          aria-haspopup="dialog"
                          aria-expanded={
                            popup?.kind === 'more' &&
                            !!popup.row &&
                            rowKey(popup.row) === rowKey(row)
                          }
                          onClick={(event) =>
                            setPopup(
                              popup?.kind === 'more' &&
                                !!popup.row &&
                                rowKey(popup.row) === rowKey(row)
                                ? null
                                : {
                                    kind: 'more',
                                    anchor: event.currentTarget,
                                    row
                                  }
                            )
                          }
                        >
                          更多
                          <Icon kind="down" />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td
                  colSpan={
                    columns.length +
                    1 +
                    (actions.length || moreActions.length ? 1 : 0)
                  }
                >
                  <div className="cty-empty">{emptyText}</div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <TableScrollOverlay viewport={scrollRef} />
      <div className="cty-summary" aria-live="polite">
        <span>
          已选择 <strong>{selected.length}</strong> 项
        </span>
        <div className="cty-pagination">
          <span aria-live="polite">
            共 {rows.length} 项
            {pagination !== false && rows.length > 0
              ? `，当前 ${(currentPage - 1) * pageSize + 1}–${Math.min(
                  currentPage * pageSize,
                  rows.length
                )} 项`
              : ''}
          </span>
          {pagination !== false && (
            <>
              <label className="cty-page-size">
                每页{' '}
                <select
                  aria-label="每页条数"
                  value={pageSize}
                  onChange={(event) =>
                    changePage(1, Number(event.target.value))
                  }
                >
                  {!pageSizeOptions.includes(pageSize) && <option value={pageSize} hidden>{pageSize} 条</option>}
                  {pageSizeOptions.map((size) => (
                    <option key={size} value={size}>
                      {size} 条
                    </option>
                  ))}
                </select>
              </label>
              <nav className="cty-page-buttons" aria-label="表格分页">
                <button
                  type="button"
                  className="cty-page-button"
                  aria-label="上一页"
                  disabled={currentPage <= 1}
                  onClick={() => changePage(currentPage - 1)}
                >
                  上一页
                </button>
                {pageNumbers.map((page) => (
                  <button
                    type="button"
                    className={`cty-page-button${
                      page === currentPage ? ' cty-page-current' : ''
                    }`}
                    key={page}
                    aria-label={`第 ${page} 页`}
                    aria-current={page === currentPage ? 'page' : undefined}
                    onClick={() => changePage(page)}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  className="cty-page-button"
                  aria-label="下一页"
                  disabled={currentPage >= pageCount}
                  onClick={() => changePage(currentPage + 1)}
                >
                  下一页
                </button>
              </nav>
              <form
                className="cty-page-jump"
                onSubmit={(event) => {
                  event.preventDefault()
                  const page = Number(jumpDraft)
                  if (Number.isFinite(page) && jumpDraft.trim()) {
                    changePage(
                      Math.max(1, Math.min(pageCount, Math.floor(page)))
                    )
                    setJumpDraft('')
                  }
                }}
              >
                <label>
                  跳至{' '}
                  <input
                    type="number"
                    min={1}
                    max={pageCount}
                    aria-label="跳转页码"
                    value={jumpDraft}
                    onChange={(event) => setJumpDraft(event.target.value)}
                  />{' '}
                  页
                </label>
                <button type="submit" className="cty-secondary">
                  跳转
                </button>
              </form>
            </>
          )}
        </div>
      </div>
      {feedback && (
        <div className="cty-feedback" role="status">
          {feedback}
        </div>
      )}
      {popup && (
        <Popover
          anchor={popup.anchor}
          label={
            popup.kind === 'filter'
              ? `筛选${popup.column!.title}`
              : popup.kind === 'search-field'
              ? '选择搜索列'
              : '更多操作'
          }
          width={popup.kind === 'filter' ? 220 : 160}
          onClose={() => setPopup(null)}
        >
          {popup.kind === 'search-field' ? (
            <div
              className="cty-more-options"
              onKeyDown={(event) => {
                const buttons = Array.from(
                  (event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>(
                    'button'
                  )
                )
                const index = buttons.indexOf(
                  document.activeElement as HTMLButtonElement
                )
                let next = index
                if (event.key === 'ArrowDown')
                  next = (index + 1) % buttons.length
                else if (event.key === 'ArrowUp')
                  next = (index - 1 + buttons.length) % buttons.length
                else if (event.key === 'Home') next = 0
                else if (event.key === 'End') next = buttons.length - 1
                else return
                event.preventDefault()
                if (buttons[next]) (buttons[next] as HTMLButtonElement).focus()
              }}
            >
              {searchableColumns.map((column) => (
                <button
                  type="button"
                  key={column.key}
                  className={`cty-menu-button${
                    activeField?.key === column.key ? ' cty-menu-selected' : ''
                  }`}
                  aria-pressed={activeField?.key === column.key}
                  onClick={() => {
                    setFieldDraft(column.key)
                    setPopup(null)
                    if (keywordRef.current) keywordRef.current.focus()
                  }}
                >
                  {column.title}
                </button>
              ))}
            </div>
          ) : popup.kind === 'filter' ? (
            <FilterPanel
              options={popup.column!.filterOptions!}
              applied={filters[popup.column!.key] || []}
              onApply={(values) => applyFilter(popup.column!.key, values)}
              onReset={() => applyFilter(popup.column!.key, [])}
            />
          ) : (
            <div className="cty-more-options">
              {moreActions.map((action) => (
                <button
                  key={action.key}
                  className="cty-menu-button"
                  onClick={() => runAction(action, popup.row!)}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </Popover>
      )}
    </div>
  )
}
