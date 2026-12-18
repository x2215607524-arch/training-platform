// Usage: NODE_PATH=<playwright package directory> node regression.cjs [baseURL]
const { chromium } = require('playwright')
;(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true })
  try {
    const page = await browser.newPage()
    page.setDefaultTimeout(5000)
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error' && !m.text().includes('404 (Not Found)'))
        errors.push(m.text())
    })
    const base = process.argv[2] || 'http://127.0.0.1:3340'
    await page.goto(base + '/remaining.html')
    await page
      .getByRole('region', { name: 'CloudTable测试' })
      .getByText('cloudB', { exact: true })
      .waitFor()
    await page.getByRole('button', { name: '提交', exact: true }).click()
    await page.getByRole('alert').getByText('此项为必填').waitFor()
    await page.getByPlaceholder('表单名称').fill('valid')
    await page.getByRole('button', { name: '提交', exact: true }).click()
    await page.getByLabel('提交结果').getByText('valid').waitFor()
    await page.getByRole('switch').click()
    if (
      (await page.getByRole('switch').getAttribute('aria-checked')) !== 'true'
    )
      throw Error('switch')
    await page.getByLabel('多选测试').selectOption(['1', '2'])
    if ((await page.getByLabel('多选结果').innerText()) !== '[1,2]')
      throw Error('typed select')
    await page.getByLabel('日期测试', { exact: true }).fill('2026-12-02')
    if ((await page.getByLabel('日期结果').innerText()) !== '2026-12-02')
      throw Error('date')
    await page.getByLabel('展开父节点').click()
    await page.getByRole('button', { name: '子节点', exact: true }).waitFor()
    await page.getByLabel('级联第1级').selectOption('p')
    await page.getByLabel('级联第2级').selectOption('c')
    await page.getByLabel('级联结果').getByText('c', { exact: true }).waitFor()
    await page.getByLabel('待选项').selectOption('a')
    await page.getByRole('button', { name: '添加 →' }).click()
    await page
      .getByLabel('已选项')
      .getByRole('option', { name: '条目A' })
      .waitFor()
    await page.getByLabel('选择上传文件').setInputFiles({
      name: 'sample.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('hello')
    })
    await page.getByRole('button', { name: '移除sample.txt' }).waitFor()
    await page.getByRole('button', { name: '打开抽屉测试' }).click()
    await page
      .getByRole('dialog', { name: '抽屉测试' })
      .waitFor({ state: 'visible' })
    await page.keyboard.press('Escape')
    await page
      .getByRole('dialog', { name: '抽屉测试' })
      .waitFor({ state: 'hidden' })
    await page.getByRole('button', { name: '打开下拉测试' }).click()
    await page.getByText('下拉内容测试', { exact: true }).waitFor()
    await page.keyboard.press('Escape')
    await page
      .getByText('下拉内容测试', { exact: true })
      .waitFor({ state: 'detached' })
    await page.getByRole('tab', { name: '页签B' }).click()
    await page.getByRole('tabpanel').getByText('面板B').waitFor()
    await page.getByRole('button', { name: '消息测试', exact: true }).click()
    await page.getByText('成功消息测试').waitFor()
    await page.getByRole('button', { name: '关闭消息' }).click()
    if (errors.length) throw Error(errors.join('\n'))
    console.log(
      'PASS: StrictMode mount, form validation, switch, typed multi-select, date, tree, cascader, transfer, local upload, drawer, popup, tabs, messages; errors=0'
    )
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
