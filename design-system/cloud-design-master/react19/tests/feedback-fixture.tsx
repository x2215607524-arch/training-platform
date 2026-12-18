import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Dialog, Table, Form, Input, Checkbox } from '../index'
function App() {
  const [message, setMessage] = useState('')
  return (
    <>
      <button
        onClick={() =>
          Dialog.confirm({
            title: '异步确认',
            content: '测试异步',
            onOk: async () => {
              await new Promise((r) => setTimeout(r, 100))
              setMessage('异步完成')
            }
          })
        }
      >
        测试异步
      </button>
      <button
        onClick={() =>
          Dialog.confirm({
            title: '阻止关闭',
            content: '保持打开',
            onOk: () => false
          })
        }
      >
        测试阻止关闭
      </button>
      <button
        onClick={() => Dialog.alert({ title: '提示弹窗', content: '仅确认' })}
      >
        测试alert
      </button>
      <button onClick={() => Dialog.destroyAll()}>清理全部</button>
      <output>{message}</output>
      <Form onSubmit={(v: any) => setMessage(JSON.stringify(v))}>
        <Form.Item name="agree" valuePropName="checked" label="同意">
          <Checkbox>勾选字段</Checkbox>
        </Form.Item>
        <Form.Submit>提交勾选</Form.Submit>
      </Form>
      <section aria-label="原Table接口">
        <Table
          isTree
          useVirtual
          dataSource={[
            { id: 1, name: '树父', children: [{ id: 2, name: '树子' }] }
          ]}
        >
          <Table.Column title="名称" dataIndex="name" lock sortable />
        </Table>
      </section>
    </>
  )
}
createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
