# Cloud Design 开发预览

入口：门户底部开发工具 → Cloud Design组件库，或 `/#/dev/cloud-design`。

源库：`design-system/cloud-design-master`，阿里云 Cloud Design，基于 Fusion；基础组件包 `@alicloudfe/components` 1.4.24，React 16。包含按钮、输入、表格、卡片、弹窗、表单等基础组件，以及 console-layout、console-menu、console-page、truncate 等扩展包。原库文档支持多主题，包括公有云、混合云、云效及暗色主题。

项目使用 React 19，故通过 iframe 加载原库文档，避免混用 React、路由和全局 CSS。并未替换业务组件。主项目 TypeScript 排除外部源码目录，原库由独立环境处理。

原库预览服务在3335端口；若未启动，从项目根目录执行：

```sh
sh design-system/cloud-design-master/.preview/start.sh
```

需要 Node 在 PATH 中。原库独立依赖位于 `.preview/node_modules`，已有安装和软链接。不要在主项目安装它的 React 16 依赖。开发工具提供断线提示与重新连接按钮。

基础组件可在原文档左侧导航全部浏览；新增快捷分类只需编辑 `src/dev/pages/CloudDesignPreview.tsx` 的 components 清单。此页由现有 DEV 动态路由加载，不注册于生产环境。

## 完整分类预览

已按 src/*/demo 实际目录补齐64类组件、559个示例文件，清单位于 src/dev/cloudDesignRegistry.ts。搜索支持英文目录名和中文名称；原库完整文档构建通过，64个分类均存在对应编译产物。未将React 16组件直接迁移为React 19，也未逐一人工验证559个示例的全部交互。
