import React from 'react'
import { createRoot } from 'react-dom/client'
import { Button, Input, Table, Dialog } from '../index'
class Boundary extends React.Component<any, any> {
  state = { error: '' }
  static getDerivedStateFromError(e) {
    return { error: String(e) }
  }
  render() {
    return this.state.error ? (
      <pre role="alert">
        {this.props.name}: {this.state.error}
      </pre>
    ) : (
      this.props.children
    )
  }
}
function Test() {
  const [count, setCount] = React.useState(0)
  const [value, setValue] = React.useState('')
  const [open, setOpen] = React.useState(false)
  return (
    <main>
      <h1>Cloud Design / React {React.version} compatibility</h1>
      <Boundary name="Button">
        <Button onClick={() => setCount(count + 1)}>点击测试</Button>
        <span>count:{count}</span>
        <Button disabled>禁用</Button>
      </Boundary>
      <Boundary name="Input">
        <Input value={value} onChange={setValue} placeholder="输入测试" />
        <p>value:{value}</p>
      </Boundary>
      <Boundary name="Table">
        <Table
          dataSource={[
            { id: 1, name: 'B' },
            { id: 2, name: 'A' }
          ]}
          rowSelection={{ onChange: (keys) => console.log('selection', keys) }}
        >
          <Table.Column title="名称" dataIndex="name" sortable />
        </Table>
      </Boundary>
      <Boundary name="Dialog">
        <button onClick={() => setOpen(true)}>打开弹窗</button>
        <Dialog
          visible={open}
          title="测试弹窗"
          onOk={() => setOpen(false)}
          onCancel={() => setOpen(false)}
          onClose={() => setOpen(false)}
        >
          弹窗内容
        </Dialog>
        <button
          onClick={() => Dialog.confirm({ title: '静态弹窗', content: '测试' })}
        >
          静态confirm
        </button>
      </Boundary>
    </main>
  )
}
createRoot(document.getElementById('root')!).render(<Test />)
