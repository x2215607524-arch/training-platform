import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import * as C from '../index'
function App() {
  const [value, setValue] = useState('')
  const [drawer, setDrawer] = useState(false)
  const [submitted, setSubmitted] = useState('')
  const [upload, setUpload] = useState<any[]>([])
  const [date, setDate] = useState('')
  const [cascade, setCascade] = useState('')
  return (
    <main style={{ padding: 24 }}>
      <h1>React {React.version} · 兼容测试</h1>
      <section aria-label="CloudTable测试">
        <C.CloudTable
          rowKey={(r: any) => r.id}
          dataSource={[
            { id: 1, name: 'cloudB', count: 2 },
            { id: 2, name: 'cloudA', count: 1 }
          ]}
          columns={[
            {
              key: 'name',
              title: '资源名称',
              value: (r: any) => r.name,
              render: (r: any) => r.name,
              sortable: true,
              searchable: true
            },
            {
              key: 'count',
              title: '数量',
              value: (r: any) => r.count,
              sortable: true,
              sortType: 'number'
            }
          ]}
        />
      </section>
      <section aria-label="表单测试">
        <C.Form
          onSubmit={(values: any, errors: any) =>
            setSubmitted(errors ? 'invalid' : values.name)
          }
        >
          <C.Form.Item label="名称" name="name" required>
            <C.Input placeholder="表单名称" />
          </C.Form.Item>
          <C.Form.Submit />
          <C.Form.Reset />
        </C.Form>
        <output aria-label="提交结果">{submitted}</output>
      </section>
      <C.Checkbox.Group dataSource={['A', 'B']} />
      <C.Radio.Group dataSource={['甲', '乙']} />
      <C.Switch aria-label="开关测试" />
      <C.NumberPicker aria-label="数字输入" />
      <C.Range aria-label="滑块测试" />
      <C.Rating />
      <C.Select
        aria-label="多选测试"
        multiple
        dataSource={[
          { value: 1, label: '选项1' },
          { value: 2, label: '选项2' }
        ]}
        onChange={(x: any) => setValue(JSON.stringify(x))}
      />
      <output aria-label="多选结果">{value}</output>
      <C.DatePicker aria-label="日期测试" value={date} onChange={setDate} />
      <output aria-label="日期结果">{date}</output>
      <C.DatePicker.RangePicker />
      <C.TimePicker aria-label="时间测试" />
      <C.Calendar />
      <C.Tree
        checkable
        dataSource={[
          {
            key: 'parent',
            label: '父节点',
            children: [{ key: 'child', label: '子节点' }]
          }
        ]}
      />
      <C.TreeSelect
        dataSource={[
          {
            value: 'p',
            label: '树父',
            children: [{ value: 'c', label: '树子' }]
          }
        ]}
      />
      <C.Cascader
        dataSource={[
          {
            value: 'p',
            label: '级联父',
            children: [{ value: 'c', label: '级联子' }]
          }
        ]}
        onChange={setCascade}
      />
      <output aria-label="级联结果">{cascade}</output>
      <C.Transfer
        dataSource={[
          { value: 'a', label: '条目A' },
          { value: 'b', label: '条目B' }
        ]}
      />
      <C.Upload value={upload} onChange={setUpload} />
      <C.Drawer
        visible={drawer}
        title="抽屉测试"
        onClose={() => setDrawer(false)}
      >
        抽屉内容
      </C.Drawer>
      <button onClick={() => setDrawer(true)}>打开抽屉测试</button>
      <C.Dropdown trigger={<button>打开下拉测试</button>}>
        <span>下拉内容测试</span>
      </C.Dropdown>
      <C.Balloon trigger={<button>气泡触发</button>}>提示内容</C.Balloon>
      <button
        onClick={() =>
          C.Message.success({ content: '成功消息测试', duration: 0 })
        }
      >
        消息测试
      </button>
      <C.Menu>
        <C.Menu.Item key="one">菜单一</C.Menu.Item>
        <C.Menu.Item key="two">菜单二</C.Menu.Item>
      </C.Menu>
      <C.Tab>
        <C.Tab.Item key="a" title="页签A">
          面板A
        </C.Tab.Item>
        <C.Tab.Item key="b" title="页签B">
          面板B
        </C.Tab.Item>
      </C.Tab>
      <C.Collapse>
        <C.Collapse.Panel title="折叠测试">折叠内容</C.Collapse.Panel>
      </C.Collapse>
      <C.Card title="卡片标题">卡片正文</C.Card>
      <C.Tag closable>标签</C.Tag>
      <C.Progress percent={60} />
      <C.Loading visible={false}>完成</C.Loading>
      <C.Skeleton />
      <C.Badge count={3}>消息</C.Badge>
      <C.Avatar>人</C.Avatar>
      <C.Icon type="success" />
      <C.Breadcrumb>
        <C.Breadcrumb.Item>首页</C.Breadcrumb.Item>
        <C.Breadcrumb.Item>测试</C.Breadcrumb.Item>
      </C.Breadcrumb>
      <C.Step current={0}>
        <C.Step.Item title="步骤一" />
        <C.Step.Item title="步骤二" />
      </C.Step>
      <C.Timeline>
        <C.Timeline.Item title="记录" />
      </C.Timeline>
      <C.Box>布局</C.Box>
      <C.Grid.Row>
        <C.Grid.Col>列一</C.Grid.Col>
        <C.Grid.Col>列二</C.Grid.Col>
      </C.Grid.Row>
      <C.ResponsiveGrid>栅格</C.ResponsiveGrid>
      <C.Shell>
        <C.Shell.Content>框架内容</C.Shell.Content>
      </C.Shell>
      <C.List dataSource={['列表A', '列表B']} />
      <C.Typography.Title>排版标题</C.Typography.Title>
      <C.Divider />
      <C.Slider>
        <span>幻灯一</span>
        <span>幻灯二</span>
      </C.Slider>
      <C.Affix>吸附</C.Affix>
      <C.Animate>动效容器</C.Animate>
      <C.Search aria-label="搜索测试" onSearch={setValue} />
      <C.MenuButton label="菜单按钮">菜单按钮内容</C.MenuButton>
      <C.SplitButton label="拆分按钮">拆分内容</C.SplitButton>
      <C.VirtualList
        dataSource={Array.from({ length: 1000 }, (_, i) => ({ id: i }))}
      >
        {(x: any) => `virtual-${x.id}`}
      </C.VirtualList>
    </main>
  )
}
createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <C.ConfigProvider locale="zh-cn">
      <App />
    </C.ConfigProvider>
  </React.StrictMode>
)
