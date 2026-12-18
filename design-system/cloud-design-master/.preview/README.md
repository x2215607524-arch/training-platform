# 本地组件预览

独立依赖清单排除了只供内部发布使用的 console-toolkit 工具，原发布配置不变。

安装：在本目录运行 `pnpm install --ignore-scripts --registry=https://registry.npmjs.org`。
确保 `base-components/node_modules` 链接到本目录的 `node_modules`，然后在项目根目录执行 `sh .preview/start.sh`。

默认地址：http://127.0.0.1:3335
