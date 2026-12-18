const { spawnSync } = require('node:child_process')
const path = require('node:path')
for (const file of [
  'basic-regression.cjs',
  'regression.cjs',
  'advanced-regression.cjs',
  'feedback-regression.cjs', 'gaps-regression.cjs'
]) {
  const r = spawnSync(
    process.execPath,
    [path.join(__dirname, file), ...process.argv.slice(2)],
    { stdio: 'inherit', env: process.env }
  )
  if (r.status !== 0) process.exit(r.status || 1)
}
