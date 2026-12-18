const { chromium } = require('playwright')
;(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true })
  try {
    const p = await b.newPage({ viewport: { width: 700, height: 900 } })
    p.setDefaultTimeout(5000)
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    await p.goto(
      (process.argv[2] || 'http://127.0.0.1:3340') + '/combinations.html'
    )
    const tree = p.getByRole('region', { name: '树形表格' })
    await tree.getByLabel('展开行1', { exact: true }).click()
    await tree.getByRole('cell').filter({ hasText: 'Child' }).first().waitFor()
    await tree.getByRole('button', { name: '数量 ↕' }).click()
    const names = await tree
      .locator('tbody tr[data-entry^="row:"] td:nth-child(2)')
      .allTextContents()
    if (
      !names[0].includes('Other') ||
      !names[1].includes('Parent') ||
      !names[2].includes('Child')
    )
      throw Error('tree order ' + names)
    await tree.getByLabel('高级表格全选').check()
    if (await tree.getByLabel('选择行3', { exact: true }).isChecked())
      throw Error('disabled selection')
    await tree.getByLabel('筛选状态').selectOption('b')
    await tree.getByRole('cell').filter({ hasText: 'Child' }).first().waitFor()
    if (await tree.getByRole('cell').filter({ hasText: 'Other' }).count())
      throw Error('filter')
    await tree.getByLabel('筛选状态').selectOption('')
    const handle = tree.getByLabel('调整名称列宽')
    await handle.focus()
    await p.keyboard.press('ArrowRight')
    if ((await handle.getAttribute('aria-valuenow')) !== '210')
      throw Error('keyboard resize')
    const box = await handle.boundingBox()
    await p.mouse.move(box.x + 3, box.y + 10)
    await p.mouse.down()
    await p.mouse.move(box.x + 43, box.y + 10)
    await p.mouse.up()
    if ((await handle.getAttribute('aria-valuenow')) !== '250')
      throw Error('drag')
    const virtual = p.getByRole('region', { name: '动态虚拟表格' })
    await virtual.getByLabel('展开行0', { exact: true }).click()
    await virtual.getByText('虚拟详情:0', { exact: true }).waitFor()
    const scroll = virtual.locator('.cloud19-advanced-scroll')
    const rect = await scroll.boundingBox()
    await p.mouse.move(rect.x + 300, rect.y + 120)
    await p.mouse.wheel(0, 15000)
    await p.waitForTimeout(300)
    if ((await virtual.locator('tr[data-entry]').count()) > 30)
      throw Error('virtual count')
    const info = await virtual
      .locator('tbody tr[data-entry^="row:"]')
      .first()
      .innerText()
    if (info.includes('item0\t')) throw Error('scroll position')
    const sticky = await virtual
      .locator('thead th')
      .last()
      .evaluate((el) => getComputedStyle(el).right)
    if (sticky !== '0px') throw Error('right lock')
    if (errors.length) throw Error(errors.join('\n'))
    console.log(
      'PASS: controlled tree expansion, sibling sorting, disabled selection, column filter, keyboard/pointer resize, right lock, virtual expanded rows and 1000-row scroll; errors=0'
    )
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
