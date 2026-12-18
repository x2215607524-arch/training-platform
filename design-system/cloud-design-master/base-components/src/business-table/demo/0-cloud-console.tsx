/**
 * @title 天翼云风格 · 交互表格
 * @description 支持列宽拖动、键盘调整、三态排序、草稿筛选与跨筛选选择。操作仅作演示反馈。
 */
import React, { useState } from 'react'
import {
  Table,
  CloudColumn,
  Button,
  Dialog,
  Form,
  Select,
  Input,
  Tag,
  Message,
  Search,
  Icon
} from '@alicloudfe/components'

import './cloud-filter.scss'

interface Resource {
  id: string
  name: string
  network: string
  subnet: string
  count: number
  status: string
}
const initialRows: Resource[] = [
  {
    id: 'vpc-8a21',
    name: '生产环境核心网络-production-network-east-01',
    network: 'default',
    subnet: '192.168.0.0/16',
    count: 12,
    status: '可用'
  },
  {
    id: 'vpc-3b72',
    name: '测试环境网络',
    network: 'test',
    subnet: '10.0.0.0/16',
    count: 2,
    status: '可用'
  },
  {
    id: 'vpc-9c13',
    name: '应用服务专有网络',
    network: 'default',
    subnet: '172.16.0.0/16',
    count: 100,
    status: '可用'
  },
  {
    id: 'vpc-1d44',
    name: '开发测试隔离网络-development-long-name',
    network: 'test',
    subnet: '10.24.0.0/16',
    count: 9,
    status: '可用'
  },
  {
    id: 'vpc-6e95',
    name: '容灾备份网络',
    network: 'default',
    subnet: '192.168.64.0/18',
    count: 25,
    status: '可用'
  },
  {
    id: 'vpc-2f36',
    name: '未分组的历史资源',
    network: 'legacy',
    subnet: '172.20.0.0/16',
    count: 0,
    status: '可用'
  }
]
const columns: CloudColumn<Resource>[] = [
  {
    key: 'name',
    title: '名称',
    width: 260,
    sortable: true,
    render: (row) => <span className="cty-resource-link">{row.name}</span>
  },
  {
    key: 'network',
    title: '所属项目',
    width: 140,
    sortable: true,
    filterOptions: [
      { label: 'default', value: 'default' },
      { label: 'test', value: 'test' }
    ]
  },
  { key: 'subnet', title: 'IPv4 网段', width: 160, sortable: true },
  {
    key: 'count',
    title: '关联资源数量',
    width: 145,
    sortable: true,
    sortType: 'number'
  },
  {
    key: 'status',
    title: '状态',
    width: 100,
    render: (row) => <span className="cty-status">{row.status}</span>
  }
]
export default function CloudConsoleDemo() {
  const [empty, setEmpty] = useState(false)
  const [selected, setSelected] = useState<(string | number)[]>([])
  const [keyword, setKeyword] = useState('')
  const [search, setSearch] = useState('')
  const [visible, setVisible] = useState(false)
  const [conditions, setConditions] = useState<
    { field: string; value: string }[]
  >([])
  const [draft, setDraft] = useState([{ field: '', value: '' }])
  const filtered = initialRows.filter(
    (row) =>
      [row.name, row.id].some((value) =>
        value.toLowerCase().includes(search.trim().toLowerCase())
      ) &&
      conditions.every((condition) =>
        String(row[condition.field])
          .toLowerCase()
          .includes(condition.value.toLowerCase())
      )
  )
  const apply = () => {
    const filled = draft.filter((item) => item.field || item.value.trim())
    if (filled.some((item) => !item.field || !item.value.trim())) {
      Message.warning('请填写完整的筛选键和筛选值')
      return
    }
    setConditions(filled.map((item) => ({ ...item, value: item.value.trim() })))
    setVisible(false)
  }
  return (
    <section className="cty-demo cty-project-theme">
      <h3>虚拟私有云</h3>
      <p>
        拖动表头右侧边界调整列宽；点击列标题排序；使用“所属项目”漏斗筛选。聚焦分隔线后可用
        ← → 调整列宽。
      </p>
      <div className="cty-resource-toolbar">
        <Button onClick={() => setEmpty(!empty)}>
          {empty ? '恢复示例数据' : '预览空态'}
        </Button>
        <div className="cty-resource-search">
          <Button
            onClick={() => {
              setDraft(
                conditions.length
                  ? conditions.map((item) => ({ ...item }))
                  : [{ field: '', value: '' }]
              )
              setVisible(true)
            }}
          >
            高级筛选
          </Button>
          <Search
            shape="simple"
            type="normal"
            aria-label="搜索名称或ID"
            placeholder="请输入名称/ID"
            value={keyword}
            onChange={setKeyword}
            onSearch={(value) => setSearch(value)}
            hasClear
            style={{ width: 320, maxWidth: '100%' }}
          />
          <Button
            className="cty-resource-refresh"
            aria-label="刷新"
            title="刷新"
            onClick={() => {
              setKeyword('')
              setSearch('')
              setConditions([])
              setEmpty(false)
            }}
          >
            <Icon type="refresh" />
          </Button>
        </div>
      </div>
      {!!conditions.length && (
        <div className="cty-resource-ranges" aria-label="筛选范围">
          {conditions.map((item, index) => (
            <Tag
              key={`${item.field}-${index}`}
              closable
              onClose={() => {
                setConditions((previous) =>
                  previous.filter((_, i) => i !== index)
                )
                return true
              }}
            >
              {columns.find((column) => column.key === item.field)?.title}：
              {item.value}
            </Tag>
          ))}
          <Button text type="primary" onClick={() => setConditions([])}>
            清空筛选范围
          </Button>
        </div>
      )}
      <Dialog
        title="筛选条件"
        visible={visible}
        onClose={() => setVisible(false)}
        onCancel={() => setVisible(false)}
        onOk={apply}
        style={{ width: 680, maxWidth: 'calc(100vw - 32px)' }}
      >
        <Form labelAlign="top">
          {draft.map((item, index) => (
            <div className="cty-resource-condition" key={index}>
              <Form.Item label="筛选键" required>
                <Select
                  aria-label={`筛选键 ${index + 1}`}
                  style={{ width: '100%' }}
                  placeholder="请选择筛选键"
                  value={item.field || undefined}
                  dataSource={columns.map((column) => ({
                    label: column.title,
                    value: column.key
                  }))}
                  onChange={(field) =>
                    setDraft((previous) =>
                      previous.map((entry, i) =>
                        i === index ? { ...entry, field, value: '' } : entry
                      )
                    )
                  }
                />
              </Form.Item>
              <Form.Item label="筛选值" required>
                <Input
                  aria-label={`筛选值 ${index + 1}`}
                  placeholder="请填写筛选值"
                  disabled={!item.field}
                  value={item.value}
                  onChange={(value) =>
                    setDraft((previous) =>
                      previous.map((entry, i) =>
                        i === index ? { ...entry, value } : entry
                      )
                    )
                  }
                />
              </Form.Item>
              <Button
                text
                type="primary"
                onClick={() =>
                  setDraft((previous) =>
                    previous.length === 1
                      ? [{ field: '', value: '' }]
                      : previous.filter((_, i) => i !== index)
                  )
                }
              >
                删除
              </Button>
            </div>
          ))}
          <div className="cty-resource-condition-actions">
            <Button
              onClick={() =>
                setDraft((previous) => [...previous, { field: '', value: '' }])
              }
            >
              添加条件
            </Button>
            <Button
              text
              type="primary"
              onClick={() => setDraft([{ field: '', value: '' }])}
            >
              重置
            </Button>
          </div>
        </Form>
      </Dialog>
      <Table.Cloud<Resource>
        caption="虚拟私有云资源"
        pagination={{ defaultPageSize: 5 }}
        columns={columns}
        searchable={false}
        dataSource={empty ? [] : filtered}
        rowKey={(row) => row.id}
        selectedRowKeys={selected}
        onSelectionChange={setSelected}
      />
    </section>
  )
}
