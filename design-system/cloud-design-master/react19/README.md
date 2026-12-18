# Cloud Design · React 19 本地迁移入口

## 状态与接入边界

独立导入 `react19/index.tsx`。没有修改 `base-components/src/index.ts`、没有替换业务页面、没有升级或改写 node_modules。原始 Fusion 入口在 React 19 下仍不兼容。

这里是本地 React 19 替代实现，不是上游 Cloud Design 的完整兼容补丁，也不保证旧 API、主题与视觉的无差别替换。不能仅因为存在同名导出就认定原组件所有行为已迁移。

## 已实现能力

- Button、Input/TextArea：基础受控输入、点击、禁用。
- ConfigProvider：现代 Context 及 Consumer；不包含旧库全局配置静态方法。
- Checkbox/Group、Radio/Group、Switch、Select、NumberPicker、Range、Rating、Search、Pagination。
- Field/Form：字段订阅、required/min/max/pattern、自定义异步校验、Form.Item/Submit/Reset，支持 valuePropName=checked。
- DatePicker/RangePicker/MonthPicker/YearPicker、TimePicker、Calendar，及对应2别名：原生控件实现。
- Upload：本地文件选择、beforeUpload、移除；不自动联网上传。
- Tree：展开、选中、勾选；TreeSelect、Cascader/Select、Transfer。
- Menu/Nav、Breadcrumb、Tab、Collapse、Step、Timeline。
- Popup/Dropdown、Balloon、Overlay、Drawer、Message、Notification、MenuButton、SplitButton。
- Card、Tag、Progress、Loading/Skeleton、Divider、Badge、Avatar、Icon、Box/Grid/ResponsiveGrid、Shell、List、Typography/Paragraph、Affix、Animate、Slider、VirtualList。
- Dialog/Modal：原生dialog焦点约束和Escape；静态show/confirm/alert/success/error/warning/notice、update/hide/destroyAll；异步确认和返回false阻止关闭。
- AdvancedTable：左右固定列、树形层级内排序、列筛选、受控展开、详情行、禁选行、选中、鼠标/键盘列宽、固定表头、ResizeObserver动态行高虚拟滚动。`Table` 的常用 isTree/useVirtual/lock/expandedRowRender 参数转入此实现。
- CloudTable：复用原库现代Hooks版本，单独复制到本目录并预编译其局部SCSS；后续原文件更新需要同步。这是原组件的独立入口，非 AdvancedTable 别名。

## 已验证

测试强制将React和ReactDOM解析到宿主项目，避免误用原组件库附带的React16。当前宿主React 19.3.1。

1. 基础按钮、受控输入、表格全选/排序、普通/静态弹窗。
2. StrictMode组件挂载、表单验证、数值类型多选、日期、树形、级联、穿梭、本地文件选择、抽屉、下拉、页签、消息。
3. 受控树表格、兄弟节点排序、禁选行、列筛选、键盘与鼠标列宽、右固定列、虚拟详情行及1000行滚动。
4. 异步弹窗、false保留弹窗、alert单按钮、checkbox表单绑定、Table高级接口转入。

以 `tests/suite.cjs` 实际输出为准。渲染测试不代表视觉验收、全部API覆盖或无障碍认证。

## 仍有的功能差异（不可视为兼容完成）

- 日期/时间输出字符串，不返回Moment；不支持旧库所有日期禁选、格式和面板定制API。
- Select/TreeSelect为原生select；Tree勾选不级联；Cascader为多级原生选择器，缺少搜索式浮层等高级模式。
- Upload不包含服务端上传、断点续传、图片裁剪及请求协议。
- Menu/Nav、Collapse、Step、Timeline、Modal等只覆盖列明的基础功能；不含旧库全部复合组件API。
- Icon仅含少量基础字符，不替代原图标字体；Animate仅保留容器，未迁移原动效；Slider仅基础前后切换；Grid为flex比例布局，不保证旧库24列/响应式API一致。
- 表单未复刻全部Field API、跨字段依赖及完整异步校验协议。
- 高级表格缺少列分组/合并、拖拽排序、完整编辑单元格API、服务端分页协议和全部组合验证。
- 静态浮层不会自动继承调用处的React Context；需要显式配置。主题尚未像素级还原。
- extend-components业务包未迁移。后续应根据业务实际使用API分批补齐，不能直接全量切换原包导入。

## 本地重跑

使用宿主项目的Node和Vite（无需新装依赖）：

```sh
node node_modules/vite/bin/vite.js --config design-system/cloud-design-master/react19/tests/vite.config.mjs
```

测试服务只监听127.0.0.1:3340。独立页面为 `/basic.html`、`/remaining.html`、`/combinations.html`、`/feedback.html`。

```sh
# NODE_PATH指向本机提供playwright的node_modules目录
NODE_PATH=/path/to/node_modules node design-system/cloud-design-master/react19/tests/suite.cjs http://127.0.0.1:3340
node node_modules/typescript/bin/tsc --noEmit --jsx react-jsx --moduleResolution bundler --module esnext --target es2022 --skipLibCheck design-system/cloud-design-master/react19/index.tsx
node node_modules/vite/bin/vite.js build --config design-system/cloud-design-master/react19/tests/vite.config.mjs
```

生产测试产物仅输出 `/tmp/cloud-design-react19-test-build`，不覆盖宿主dist目录。
