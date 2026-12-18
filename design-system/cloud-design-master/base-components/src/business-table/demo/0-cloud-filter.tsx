/**
 * @title 天翼云风格 · 高级筛选表格
 * @description 搜索和弹出式筛选面板；筛选条件点击确定后生效。
 */
import React, { useEffect, useRef, useState } from 'react'
import moment from 'moment'
import {
  Table,
  CloudColumn,
  Form,
  Select,
  DatePicker,
  Button,
  Dialog,
  Message
} from '@alicloudfe/components'
import './cloud-filter.scss'

const fields = [
  '测试类型',
  '用例级别',
  '评审状态',
  '关联需求',
  '分组',
  '创建人',
  '更新人',
  '适用阶段',
  '执行结果',
  '执行人'
]
const options = [
  ['功能测试', '接口测试', '性能测试'],
  ['P0', 'P1', 'P2'],
  ['待评审', '已通过'],
  ['用户登录', '订单管理'],
  ['核心功能', '回归测试'],
  ['张三', '李四'],
  ['张三', '李四'],
  ['冒烟测试', '系统测试'],
  ['通过', '失败', '未执行'],
  ['张三', '李四']
]
const rows = Array.from({ length: 12 }, (_, i) => ({
  id: `TC-${String(i + 1).padStart(3, '0')}`,
  name: ['用户登录功能验证', '订单创建与支付验证', '接口响应性能验证'][i % 3],
  values: fields.map((_, j) => options[j][i % options[j].length]),
  tag: i % 2 ? '日常回归' : '重点用例',
  date: `2026-11-${i + 10}`
}))
type Row = (typeof rows)[number]
const columns: CloudColumn<Row>[] = [
  { key: 'id', title: '用例编号', width: 120, sortable: true },
  {
    key: 'name',
    title: '用例名称',
    width: 280,
    render: (row) => <span className="cty-resource-link">{row.name}</span>
  },
  ...[0, 1, 2, 8].map((index) => ({
    key: `field${index}`,
    title: fields[index],
    width: [140, 110, 120, 140][[0, 1, 2, 8].indexOf(index)],
    value: (row: Row) => row.values[index]
  })),
  { key: 'date', title: '创建时间', width: 160 }
]
export default function CloudFilterDemo() {
  const [data, setData] = useState(rows)
  const [selected, setSelected] = useState<(string | number)[]>([])
  const [open, setOpen] = useState(false)
  const [fieldOpen, setFieldOpen] = useState(false)
  const fieldTrigger = useRef<HTMLButtonElement>(null)
  const [draft, setDraft] = useState<Record<string, string>>({})
  const [applied, setApplied] = useState<Record<string, string>>({})
  const [keyword, setKeyword] = useState('')
  const [search, setSearch] = useState('')
  const [field, setField] = useState('all')
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open && !fieldOpen) return
    const outside = (event: MouseEvent) => {
      if (
        !root.current?.contains(event.target as Node) &&
        !(event.target as Element).closest('.cty-advanced-calendar-popup')
      ) {
        setOpen(false)
        setFieldOpen(false)
      }
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        setFieldOpen(false)
        ;(fieldOpen ? fieldTrigger : trigger).current?.focus()
      }
    }
    document.addEventListener('mousedown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('mousedown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open, fieldOpen])
  const update = (key: string, value: string) =>
    setDraft((prev) => ({ ...prev, [key]: value }))
  const filterCount =
    fields.filter((_, i) => !!applied[i]).length +
    ['创建时间', '更新时间', '执行时间'].filter(
      (label) => applied[`${label}start`] || applied[`${label}end`]
    ).length
  const filtered = data.filter(
    (row) =>
      (field === 'all'
        ? columns
            .map((column) =>
              column.value ? column.value(row) : row[column.key]
            )
            .some((value) =>
              String(value == null ? '' : value)
                .toLowerCase()
                .includes(search.trim().toLowerCase())
            )
        : String(field === 'name' ? row.name : row.id)
            .toLowerCase()
            .includes(search.trim().toLowerCase())) &&
      fields.every((_, i) => !applied[i] || row.values[i] === applied[i]) &&
      ['创建时间', '更新时间', '执行时间'].every(
        (label) =>
          (!applied[`${label}start`] || row.date >= applied[`${label}start`]) &&
          (!applied[`${label}end`] || row.date <= applied[`${label}end`])
      )
  )
  return (
    <section className="cty-demo cty-project-theme">
      <div className="cty-advanced-heading">
        <h3>测试用例</h3>
        <Button type="primary">新建</Button>
      </div>
      <div className="cty-advanced" ref={root}>
        <div className="cty-advanced-toolbar">
          <div className="cty-advanced-batch">
            <Button
              disabled={!selected.length}
              onClick={() =>
                Dialog.confirm({
                  title: '批量删除',
                  content: `确定删除已选中的 ${selected.length} 条测试用例吗？`,
                  onOk: () => {
                    setData((previous) =>
                      previous.filter((row) => !selected.includes(row.id))
                    )
                    setSelected([])
                    Message.success('已删除选中的测试用例')
                  }
                })
              }
            >
              批量删除
            </Button>
            <Button
              disabled={!selected.length}
              onClick={() =>
                Message.success(
                  `已提交 ${selected.length} 条用例的批量执行演示`
                )
              }
            >
              批量执行
            </Button>
          </div>
          <form
            className="cty-advanced-search"
            onSubmit={(event) => {
              event.preventDefault()
              setSearch(keyword)
            }}
          >
            <div className="cty-advanced-field">
              <button
                ref={fieldTrigger}
                type="button"
                className="cty-advanced-field-trigger"
                aria-label="搜索字段"
                aria-haspopup="true"
                aria-expanded={fieldOpen}
                onClick={() => {
                  setFieldOpen(!fieldOpen)
                  setOpen(false)
                }}
              >
                {field === 'all'
                  ? '模糊搜索'
                  : field === 'name'
                  ? '用例名称'
                  : '用例编号'}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="m4 6 4 4 4-4" stroke="currentColor" />
                </svg>
              </button>
              {fieldOpen && (
                <div
                  className="cty-advanced-field-menu"
                  aria-label="选择搜索列"
                >
                  {[
                    { key: 'all', label: '模糊搜索' },
                    { key: 'name', label: '用例名称' },
                    { key: 'id', label: '用例编号' }
                  ].map((item) => (
                    <button
                      type="button"
                      key={item.key}
                      aria-pressed={field === item.key}
                      className={field === item.key ? 'is-selected' : ''}
                      onClick={() => {
                        setField(item.key)
                        setFieldOpen(false)
                        fieldTrigger.current?.focus()
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <input
              aria-label="搜索关键词"
              placeholder="请输入关键词"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />
            <button aria-label="搜索" type="submit">
              ⌕
            </button>
          </form>
          <button
            ref={trigger}
            className={`cty-advanced-icon ${
              open || Object.values(applied).some(Boolean) ? 'is-active' : ''
            }`}
            aria-label={`高级筛选${
              filterCount ? `，已应用 ${filterCount} 项条件` : ''
            }`}
            aria-expanded={open}
            aria-haspopup="dialog"
            onClick={() => {
              setDraft(applied)
              setFieldOpen(false)
              setOpen(!open)
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 4h18l-7 9v6l-4 2v-8L3 4Z"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            {filterCount > 0 && (
              <span className="cty-advanced-count">{filterCount}</span>
            )}
          </button>
          <button
            className="cty-advanced-icon"
            aria-label="刷新并重置筛选"
            onClick={() => {
              setApplied({})
              setDraft({})
              setKeyword('')
              setSearch('')
              setOpen(false)
            }}
          >
            ⟳
          </button>
        </div>
        {open && (
          <div
            className="cty-advanced-panel"
            style={{
              maxHeight: `min(75vh, ${Math.max(
                220,
                window.innerHeight -
                  (trigger.current?.getBoundingClientRect().bottom || 0) -
                  24
              )}px)`
            }}
            role="dialog"
            aria-label="请选择筛选项"
          >
            <h4>请选择筛选项</h4>
            <Form
              labelAlign="right"
              labelCol={{ fixedSpan: 5 }}
              wrapperCol={{ span: 19 }}
              colon={false}
            >
              {fields.map((label, i) => (
                <Form.Item label={label} key={label}>
                  <Select
                    aria-label={label}
                    style={{ width: '100%' }}
                    placeholder={`请选择${label}`}
                    hasClear
                    showSearch
                    filterLocal
                    filter={(keyword, item) =>
                      String(item.label)
                        .toLowerCase()
                        .includes(keyword.trim().toLowerCase())
                    }
                    value={draft[i] || undefined}
                    dataSource={options[i].map((value) => ({
                      label: value,
                      value
                    }))}
                    onChange={(value) => update(String(i), value || '')}
                    popupContainer={(target) => target.parentNode}
                  />
                </Form.Item>
              ))}
              {['创建时间', '更新时间', '执行时间'].map((label) => (
                <Form.Item label={label} key={label}>
                  <DatePicker.RangePicker
                    style={{ width: '100%' }}
                    format="YYYY-MM-DD"
                    value={['start', 'end'].map((bound) => {
                      const value = draft[`${label}${bound}`]
                      return value ? moment(value, 'YYYY-MM-DD', true) : null
                    })}
                    onChange={(values) => {
                      setDraft((prev) => ({
                        ...prev,
                        [`${label}start`]:
                          values && values[0]
                            ? moment(values[0], 'YYYY-MM-DD').format(
                                'YYYY-MM-DD'
                              )
                            : '',
                        [`${label}end`]:
                          values && values[1]
                            ? moment(values[1], 'YYYY-MM-DD').format(
                                'YYYY-MM-DD'
                              )
                            : ''
                      }))
                    }}
                    popupContainer={() => document.body}
                    popupClassName="cty-advanced-calendar-popup cty-project-theme"
                    popupAlign="br tr"
                    popupProps={{ autoFit: true }}
                  />
                </Form.Item>
              ))}
              <footer>
                <Button onClick={() => setDraft({})}>清空</Button>
                <Button
                  type="primary"
                  onClick={() => {
                    setApplied(draft)
                    setOpen(false)
                    trigger.current?.focus()
                  }}
                >
                  确定
                </Button>
              </footer>
            </Form>
          </div>
        )}
      </div>
      <Table.Cloud<Row>
        caption="测试用例列表"
        searchable={false}
        columns={columns}
        selectedRowKeys={selected}
        onSelectionChange={setSelected}
        dataSource={filtered}
        rowKey={(row) => row.id}
        pagination={{ defaultPageSize: 5 }}
      />
    </section>
  )
}
