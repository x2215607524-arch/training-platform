# Cloud Design 业务表格接入

CloudTable.tsx 与 cloud-table.css 来自本地 design-system/cloud-design-master/base-components/src/table/cloud-table.tsx 和 cloud-table.scss。保留原组件列宽、排序、表头筛选、选择、分页和浮层实现，仅做 React 19 类型适配与项目橙色主题替换。上游许可证参见 design-system/cloud-design-master/base-components/LICENSE。

教师试题页通过列定义及 render 保留原字段展示与行操作。新建位于标题右侧，业务操作位于工具栏左侧，搜索/高级筛选位于右侧。AdvancedQuestionFilter 是项目数据适配层，不是原库导出的组件。

## 外层间距

原组件库业务示例 `.cty-demo`：外层边框1px，内边距24px，圆角6px。因此表格边界距离整个示例容器边框内侧左、右各24px；顶部先排标题及筛选工具栏，不是直接24px。表格内部 `.cty-cell` 内边距为上下8px、左右16px，这与表格到外层边框的距离不同。

目前试题管理页未套用 `.cty-demo`，表格左右贴业务白色容器内边界（0px，边框自身另计1px），工具栏左右留白16px。原库24px与当前页面0px存在区别，此处为如实记录，未修改页面间距。
