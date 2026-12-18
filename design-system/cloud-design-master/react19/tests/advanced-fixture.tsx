import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AdvancedTable } from '../index'
function App() {
  const [expanded, setExpanded] = useState<any[]>([])
  return (
    <React.StrictMode>
      <h1>高级表格组合测试</h1>
      <section aria-label="树形表格">
        <AdvancedTable
          expandedRowKeys={expanded}
          onExpand={setExpanded}
          rowSelection={{
            getProps: (row: any) => ({ disabled: row.id === 3 })
          }}
          dataSource={[
            {
              id: 1,
              name: 'Parent',
              count: 20,
              status: 'a',
              children: [{ id: 2, name: 'Child', count: 1, status: 'b' }]
            },
            { id: 3, name: 'Other', count: 3, status: 'a' }
          ]}
          columns={[
            { title: '名称', dataIndex: 'name', lock: 'left', width: 200 },
            { title: '数量', dataIndex: 'count', width: 500, sortable: true },
            {
              title: '状态',
              dataIndex: 'status',
              lock: 'right',
              width: 100,
              filters: [
                { value: 'a', label: 'A' },
                { value: 'b', label: 'B' }
              ]
            }
          ]}
          expandedRowRender={(r: any) => (
            <div style={{ height: 90 }}>详情:{r.name}</div>
          )}
        />
      </section>
      <section aria-label="动态虚拟表格">
        <AdvancedTable
          virtual
          rowSelection={{}}
          height={240}
          rowHeight={44}
          dataSource={Array.from({ length: 1000 }, (_, i) => ({
            id: i,
            name: `item${i}`,
            count: i
          }))}
          columns={[
            { title: '名称', dataIndex: 'name', width: 200, lock: 'left' },
            { title: '数量', dataIndex: 'count', sortable: true, width: 800 },
            { title: '右固定', dataIndex: 'id', width: 100, lock: 'right' }
          ]}
          expandedRowRender={(r: any) => (
            <div style={{ height: 150 }}>虚拟详情:{r.id}</div>
          )}
        />
      </section>
    </React.StrictMode>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
