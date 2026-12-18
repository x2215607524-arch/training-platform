const { chromium } = require('playwright')
;(async () => {
  const b = await chromium.launch({ headless: true, channel: 'chrome' })
  try {
    const p = await b.newPage()
    p.setDefaultTimeout(5000)
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    await p.goto((process.argv[2] || 'http://127.0.0.1:3340') + '/basic.html')
    await p.getByText('点击测试', { exact: true }).click()
    if (!(await p.getByText('count:1', { exact: true }).count()))
      throw Error('button')
    await p.getByPlaceholder('输入测试').fill('React19')
    if (!(await p.getByText('value:React19', { exact: true }).count()))
      throw Error('input')
    await p.getByRole('checkbox', { name: '全选', exact: true }).check()
    if ((await p.getByRole('checkbox').filter({ visible: true }).count()) !== 3)
      throw Error('table')
    await p.getByRole('button', { name: '名称 ↕' }).click()
    if ((await p.locator('tbody tr').first().innerText()).trim() !== 'A')
      throw Error('sort')
    await p.getByRole('button', { name: '打开弹窗', exact: true }).click()
    await p.getByRole('dialog').waitFor({ state: 'visible' })
    await p
      .getByRole('dialog')
      .getByRole('button', { name: '确定', exact: true })
      .click()
    await p.getByRole('dialog').waitFor({ state: 'hidden' })
    await p.getByRole('button', { name: '静态confirm', exact: true }).click()
    await p
      .getByRole('dialog', { name: '静态弹窗' })
      .waitFor({ state: 'visible' })
    await p.keyboard.press('Escape')
    await p
      .getByRole('dialog', { name: '静态弹窗' })
      .waitFor({ state: 'detached' })
    console.log(
      JSON.stringify({
        button: 'PASS',
        input: 'PASS',
        tableSelectionAndSort: 'PASS',
        dialog: 'PASS',
        staticConfirmAndEscape: 'PASS',
        errors
      })
    )
    if (errors.length) process.exitCode = 1
  } finally {
    await b.close()
  }
})()
