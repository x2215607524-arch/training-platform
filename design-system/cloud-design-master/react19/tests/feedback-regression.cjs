const { chromium } = require('playwright')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true })
  try {
    const p = await b.newPage()
    p.setDefaultTimeout(5000)
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    await p.goto(
      (process.argv[2] || 'http://127.0.0.1:3340') + '/feedback.html'
    )
    await p.getByRole('button', { name: '测试异步', exact: true }).click()
    await p
      .getByRole('dialog')
      .getByRole('button', { name: '确定', exact: true })
      .click()
    await p.getByText('异步完成', { exact: true }).waitFor()
    await p.getByRole('dialog').waitFor({ state: 'detached' })
    await p.getByRole('button', { name: '测试阻止关闭' }).click()
    await p
      .getByRole('dialog')
      .getByRole('button', { name: '确定', exact: true })
      .click()
    await p
      .getByRole('dialog', { name: '阻止关闭' })
      .waitFor({ state: 'visible' })
    await p.keyboard.press('Escape')
    await p.getByRole('button', { name: '测试alert' }).click()
    if (
      await p
        .getByRole('dialog')
        .getByRole('button', { name: '取消', exact: true })
        .isVisible()
    )
      throw Error('alert cancel visible')
    await p
      .getByRole('dialog')
      .getByRole('button', { name: '确定', exact: true })
      .click()
    await p.getByRole('checkbox', { name: '勾选字段' }).check()
    await p.getByRole('button', { name: '提交勾选' }).click()
    await p.getByText('{"agree":true}', { exact: true }).waitFor()
    await p.getByLabel('展开行1').click()
    await p.getByRole('cell').filter({ hasText: '树子' }).waitFor()
    if (errors.length) throw Error(errors.join('\n'))
    console.log(
      'PASS: async confirm, false prevents close, alert, checked form binding, Table advanced prop routing; errors=0'
    )
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
