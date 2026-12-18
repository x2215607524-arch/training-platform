# 开发草稿箱

开发服务入口：`/#/dev`。生产 `vite build` 不注册该路由，也不导入开发模块；`vite preview` 是生产预览，不提供草稿箱。

## 新增草稿

1. 在 `drafts/` 新增独立页面，页面自己负责布局。
2. 在 `registry.ts` 的 `drafts` 中登记唯一 id、名称、所属端、状态、说明、版本和更新日期。
3. 在 `DevRoutes.tsx` 显式添加懒加载及 `preview/<id>` 路由，放在 `DevLayout` 之外。
4. 验证当前标签预览和独立标签预览，避免导入有全局副作用的代码。

## 归档

只手动登记有参考价值的版本。`archives` 每项包含 id、name、reason、archivedAt、replacement、notes；可选 previewPath 指向已注册的独立归档预览。不要自动移动、删除或复制原业务页面；确认引用独立后，才把需要保留的快照放入 `archived/` 并显式注册预览路由。没有可保留版本时维持空列表。

## 样式库

按钮、输入框、卡片直接使用 `components/ui`。颜色直接引用全局 CSS token，Lucide 图标直接从现有包的 icons 清单渲染。状态标签目前没有公共业务组件，因此明确标为页面样式样本；不将样本宣称为全站规范。

样式库包含 Icon、色彩、字体、按钮、输入框、状态标签，以及列表规范、卡片尺寸、圆角规范、间距与容器。后四类明确区分现有组件默认值与开发推荐值。复杂表单、业务组件、编辑和自动截图留待后续扩展。

## 验证

- `npm run lint`：TypeScript 检查。
- `npm run build`：生产构建。
- 检查 dist 不含 DevRoutes / LearningOverview 开发 chunk，不含 `开发草稿箱`、`/dev/preview`、`/dev/*` 等开发模块标识。
- 用生产预览直接访问 `/#/dev` 应无匹配的开发页面，业务页顶栏无开发入口。当前项目无全局 404，因此未匹配路由显示空白，而非权限错误页。
