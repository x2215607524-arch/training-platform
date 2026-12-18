import { defineConfig } from '../../../../node_modules/vite/dist/node/index.js'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
const here = path.dirname(fileURLToPath(import.meta.url))
const project = path.resolve(here, '../../../..')
export default defineConfig({
  root: here,
  resolve: {
    alias: [
      {
        find: /^react-dom(\/.*)?$/,
        replacement: project + '/node_modules/react-dom$1'
      },
      { find: /^react(\/.*)?$/, replacement: project + '/node_modules/react$1' }
    ]
  },
  esbuild: { jsx: 'automatic' },
  server: {
    host: '127.0.0.1',
    port: 3340,
    strictPort: true,
    fs: { allow: [here, project] }
  },
  build: {
    outDir: '/tmp/cloud-design-react19-test-build',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        controls: path.join(here, 'remaining.html'),
        advanced: path.join(here, 'combinations.html'),
        basic: path.join(here, 'basic.html'), feedback: path.join(here, 'feedback.html'), gaps: path.join(here, 'gaps.html')
      }
    }
  }
})
