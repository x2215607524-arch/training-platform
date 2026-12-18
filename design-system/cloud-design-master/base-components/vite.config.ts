import type { UserConfig, Plugin } from 'vite'
import reactRefresh from '@vitejs/plugin-react-refresh'
import mdx from 'vite-plugin-mdx'
import pages, {
  DefaultPageStrategy,
  FileHandler,
  extractStaticData
} from 'vite-plugin-react-pages'
import * as path from 'path'
import * as fs from 'fs-extra'

const pagesDir = path.join(__dirname, 'pages')

module.exports = {
  root: __dirname,
  jsx: 'react',
  plugins: [
    reactRefresh(),
    mdx(),
    pages({
      pagesDir,
      useHashRouter: true,
      pageStrategy: new DefaultPageStrategy({
        extraFindPages: function findPages(pagesDir, helpers) {
          helpers.watchFiles(
            path.join(__dirname, 'src'),
            '*/demo/**/*.{[tj]s?(x),md?(x)}',
            fileHandler
          )
        }
      })
    }),
    cssSwitchPlugin()
  ],
  resolve: {
    alias: {
      '@alicloudfe/components': '/src'
    }
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'prop-types',
      'solarlunar',
      'react-cropper',
      'whatwg-fetch',
      'jsonp',
      'classnames',
      'styled-components',
      'redux',
      'react-redux',
      'react-copy-to-clipboard',
      'react-dnd-html5-backend',
      'react-dnd',
      '@alifd/next/lib/locale/en-us',
      '@alifd/next/lib/locale/zh-cn',
      'moment',
      'dayjs',
      '@alifd/next',
      'hoist-non-react-statics',
      'react-loading-skeleton',
      'vite-pages-theme-basic'
    ],
    esbuildOptions: {
      plugins: [
        {
          name: 'custom-resolve',
          setup(build) {
            build.onLoad(
              { filter: /config-provider\/index/ },
              async ({ path }) => {
                const content = await fs.readFile(path, 'utf8')
                return {
                  // 替换掉fusion内部的 require('moment')
                  contents: content.replace(
                    `require('moment')`,
                    `require('moment').default`
                  )
                }
              }
            )
          }
        }
      ]
    }
  },

  build: {
    outDir: 'docs-dist'
  },
  css: {
    preprocessorOptions: {
      includePaths: ['node_modules', '../node_modules']
    }
  }
} as UserConfig

function cssSwitchPlugin(): Plugin {
  const reg = /\?pureCSS$/

  // vite 暂时不支持直接对css进行dynamic import
  // https://github.com/vitejs/vite/issues/3307
  // 我们构造一个虚拟js模块，然后dynamic import它
  return {
    name: 'cssSwitchPlugin',
    enforce: 'pre',
    async resolveId(importee, importer) {
      if (importee.match(reg)) {
        const bare = importee.replace(reg, '')
        const result = await this.resolve(bare, importer)
        const pathWithoutExt = result.id.replace(/\.scss$/, '')
        return `/@pureCSS${pathWithoutExt}`
      }
    },
    load(id) {
      if (id.startsWith('/@pureCSS')) {
        const cssPath = id.replace('/@pureCSS', '')
        return `import "${cssPath}.scss";`
      }
    }
  }
}

// 修改css选择器的postcss插件
function changePrefix(transform) {
  return function (css) {
    css.walkRules((rule) => {
      const newSelectors = rule.selectors.map((selector) => {
        const res = transform(selector)
        if (res) return res
        return selector
      })
      rule.selectors = newSelectors
    })
  }
}

const componentLabels: Record<string, string> = {
  'business-table': '业务组件表格',
  affix: '固钉',
  animate: '动画',
  avatar: '头像',
  badge: '徽标',
  balloon: '气泡提示',
  box: '弹性布局',
  breadcrumb: '面包屑',
  button: '按钮',
  calendar: '日历',
  calendar2: '日历2',
  card: '卡片',
  cascader: '级联选择',
  'cascader-select': '级联选择器',
  checkbox: '复选框',
  collapse: '折叠面板',
  'config-provider': '全局配置',
  'date-picker': '日期选择器',
  'date-picker2': '日期选择器2',
  dialog: '对话框',
  divider: '分隔线',
  drawer: '抽屉',
  dropdown: '下拉菜单',
  field: '表单辅助',
  form: '表单',
  grid: '栅格',
  icon: '图标',
  input: '输入框',
  list: '列表',
  loading: '加载',
  menu: '菜单',
  'menu-button': '菜单按钮',
  message: '消息提示',
  modal: '模态框',
  nav: '导航',
  notification: '通知',
  'number-picker': '数字输入框',
  overlay: '弹层',
  pagination: '分页',
  paragraph: '段落',
  progress: '进度条',
  radio: '单选框',
  range: '滑动输入条',
  rating: '评分',
  'responsive-grid': '响应式栅格',
  search: '搜索',
  select: '选择器',
  shell: '页面框架',
  slider: '轮播',
  'split-button': '分离按钮',
  step: '步骤条',
  switch: '开关',
  tab: '选项卡',
  table: '表格',
  tag: '标签',
  'time-picker': '时间选择器',
  'time-picker2': '时间选择器2',
  timeline: '时间轴',
  transfer: '穿梭框',
  tree: '树形控件',
  'tree-select': '树形选择器',
  typography: '排版',
  upload: '上传',
  'virtual-list': '虚拟列表'
}

const fileHandler: FileHandler = async (file, api) => {
  const { relative, path: absolute } = file
  const match = relative.match(/(.*)\/demo\/(.*)\.([tj]sx?|mdx?)$/)
  if (!match) throw new Error('unexpected file: ' + absolute)
  const [_, componentName, demoPath] = match
  // 有的demoPath就是title，会与staticData.title重复。。。
  const key = `_${demoPath}`
  const pageId = `/${componentName}`
  const runtimeDataPaths = api.getRuntimeData(pageId)
  runtimeDataPaths[key] = absolute
  const staticData = api.getStaticData(pageId)
  if (componentName === 'business-table') {
    staticData.title = '业务组件表格'
    staticData.sort = 101
  }
  staticData[key] = await extractStaticData(file)
  if (!staticData.title)
    staticData.title = componentLabels[componentName]
      ? `${componentName} ${componentLabels[componentName]}`
      : componentName
}
