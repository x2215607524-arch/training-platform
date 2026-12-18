# 天翼云风格表格

在组件演示站 `/table` 页面的第一个示例查看交互版本。

```tsx
import { Table, CloudColumn } from '@alicloudfe/components'

interface Resource { id: string; name: string; count: number; project: string }
const columns: CloudColumn<Resource>[] = [
  { key: 'name', title: '名称', width: 260, sortable: true },
  { key: 'count', title: '数量', width: 140, sortable: true, sortType: 'number' },
  { key: 'project', title: '项目', filterOptions: [
    { label: 'default', value: 'default' }, { label: 'test', value: 'test' }
  ] }
]
const rows: Resource[] = [
  { id: 'a', name: '生产环境', count: 12, project: 'default' },
  { id: 'b', name: '测试环境', count: 2, project: 'test' }
]

export default function App() {
  return <Table.Cloud columns={columns} dataSource={rows} rowKey={row => row.id} />
}
```

也可使用同一组件的具名导出 `CloudTable`。样式由组件自动引入，样式文件 `cloud-table.scss` 使用纯 CSS 语法；源码接入需要 Sass。

## 配置

- `columns`：列的稳定 key、标题、初始宽度、最小宽度、value 取值函数、render 自定义内容、sortable、sortType、compare 自定义比较器、filterOptions。
- `dataSource` / `rowKey`：原始数据及全局唯一稳定 ID。取消排序恢复传入数组的顺序；不会修改原始数组。
- `sort` / `defaultSort` / `onSortChange`：受控或非受控的单列排序，值为 `{ key, direction: 'asc' | 'desc' }` 或 null。
- `filters` / `defaultFilters` / `onFiltersChange`：按列 key 存储的字符串数组；空数组表示不过滤。筛选取 `value(row)` 或 `row[column.key]` 的字符串值。
- `selectedRowKeys` / `defaultSelectedRowKeys` / `onSelectionChange`：稳定 ID 数组。全选只作用于当前筛选结果，保留被筛选隐藏的选择；底部显示所有已选 ID 数。
- `columnWidths` / `onColumnWidthsChange`：列 key 到像素宽度的映射，省略即内部管理。`__selection`、`__actions` 分别控制选择列和操作列，为保留 key。
- `actions` / `moreActions`：`{ key, label, onClick? }[]`；`onAction(key, row)` 为统一回调。均传空数组可隐藏操作列。
- `caption` / `emptyText`：无障碍表格名称、空态文案。

传入受控值时，应在对应 onChange 回调中更新父组件状态。默认演示操作只显示反馈，不执行真实业务变更；业务方可自行提供回调。

## 交互与样式

所有类名使用 `cty-` 前缀，颜色使用 `--cty-*` 变量。默认操作色为 #4675FF，文字操作间距为 14px。

每列表头提供 7px Pointer Events 拖动区，使用 pointer capture，支持取消和失焦结束；聚焦分隔线后左右键每次调整 10px。选择列最小 36px，其他列最小 60px。

固定布局表格配合 colgroup 和单元格 overflow 截断，缩列不挤占相邻列。完整值可通过原生 title 提示查看。自定义 render 应让内容遵循容器宽度，不要使用 fixed/absolute 脱离布局。

筛选和更多面板通过 Portal 挂载到 document.body，限制在视口内；Escape、点击外部、页面或表格滚动、窗口 resize 会关闭，未确认的草稿不应用。关闭时清理事件监听。

完整示例：`demo/0-cloud-console.tsx`，含不同数量、长名称、项目过滤、可控选择和空态切换。

操作列自动吸收容器剩余宽度，保持右边缘与表格容器对齐；其他列保持配置或拖动后的宽度。空间不足时按列宽产生横向滚动。默认操作列以按钮内容、间距和内边距计算所需最小宽度，不再保留固定的 226px 空白；仅当实际内容放不下时出现横向滚动。手动配置或拖动操作列宽度时仍尊重该宽度。容器尺寸监听在卸载时清理。

## 组合搜索和分页

搜索工具栏默认开启。下拉选择任一可搜索的数据列，输入关键词后按 Enter 生成一个“列名：关键词”标签。继续选择其他列并添加关键词，多条件按 AND（同时满足）组合；同一列也可添加多个不同关键词。默认不区分大小写、包含匹配。

- 搜索范围在搜索栏下方、表格上方独立靠右显示，使用浅灰底标签，深色“列名：关键词”和删除图标。每个标签可单独删除，结果立即更新并回到第一页；蓝色“清空搜索范围”清空搜索标签和输入草稿，保留表头筛选；刷新按钮仍可重置全部查询条件。空白关键词和相同字段的重复关键词不会重复添加；输入法组合输入时 Enter 不会误提交。
- 不再提供“搜索设置”或独立搜索按钮，使用回车确认条件。
- `searchable={false}` 隐藏并禁用搜索；列配置 `searchable: false` 可排除某列。默认下拉包含全部数据列，不包含选择列和操作列。
- `search` / `defaultSearch` / `onSearchChange`：组合搜索状态，结构为 `{ conditions: CloudSearchCondition[] }`。传入 search 时由父组件在回调中同步更新。
- `CloudSearchCondition`：`{ field: string, keyword: string, match?: 'contains' | 'exact', caseSensitive?: boolean }`。match 和 caseSensitive 可通过接口指定，默认 contains 和 false。搜索使用列 value 函数或原始字段值，不搜索 render 生成的 DOM。
- 重置刷新图标按钮清空搜索标签、输入草稿、表头筛选和排序，回到第一页，保留列宽、每页条数及稳定 ID 的选中状态。
- `onRefresh?: () => void | Promise<void>` 用于业务方重新加载 dataSource。等待时禁用按钮并显示旋转图标；失败提供可重试提示。未配置回调时重置并重新展示本地数据，不发送网络请求。
- 搜索条件与列筛选取交集，然后排序，最后分页。
- `pagination={false}` 关闭分页。默认每页 10 条，演示配置为 5 条，6 条数据分两页。
- `pagination={{ current, pageSize, onChange }}`：受控分页，回调为 `(current, pageSize) => void`。可传 `defaultCurrent` / `defaultPageSize` 使用内部状态，`pageSizeOptions` 配置每页条数选项。
- 支持上一页、下一页、页码、条数切换和输入页码跳转。搜索、筛选、排序或条数改变时回到第一页；数据减少后页码自动限制在有效范围。
- 翻页保留稳定 ID 的选中状态。表头全选仍针对全部搜索及筛选结果，包括其他页；底部显示所有已选项数。

```tsx
<Table.Cloud
  columns={columns}
  dataSource={rows}
  rowKey={row => row.id}
  defaultSearch={{ conditions: [
    { field: 'project', keyword: 'test' },
    { field: 'name', keyword: '开发' }
  ] }}
  pagination={{ defaultPageSize: 5, pageSizeOptions: [5, 10, 20] }}
/>
```
