import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdir, copyFile, rm, rmdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { floatingLeavesConfig as config, leafLayout, leafPose } from '../src/components/tree/floatingLeavesConfig.ts'

const root = fileURLToPath(new URL('../', import.meta.url))
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'C:/system-self/node_modules/playwright')
const route = path.join(root, 'src/app/leaf-validation')
assert(!existsSync(route), 'Refusing to overwrite an existing validation route')
const artifacts = path.join(root, '.validation/leaves')
await mkdir(artifacts, { recursive: true })

for (const width of [296, 366, 706, 1200]) {
  for (let index = 0; index < 12; index++) {
    const layout = leafLayout(`test-${index}`, index, 12, width, 1)
    assert(layout.scale > 2)
    for (let step = 0; step < 1000; step++) {
      const pose = leafPose(step / 1000, layout)
      assert(pose.y + layout.scale * 10 * 1.15 <= config.soilY - config.minimumSoilDistance + .001)
      assert(pose.x - layout.target / 2 >= (1200 - width) / 2)
      assert(pose.x + layout.target / 2 <= (1200 + width) / 2)
    }
  }
}
console.log('PASS: full-cycle ground clearance and horizontal bounds')

await mkdir(route)
await copyFile(path.join(root, 'scripts/fixtures/floating-leaves.tsx'), path.join(route, 'page.tsx'))
const baseUrl = process.env.LEAVES_TEST_BASE_URL || 'http://localhost:3188'
const server = process.env.LEAVES_TEST_BASE_URL ? undefined : spawn(process.execPath, ['--require', './scripts/watchpack-root-fix.cjs', 'node_modules/next/dist/bin/next', 'dev', '-p', '3188'], { cwd: root, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] })
let serverLog = ''
server?.stdout.on('data', data => { serverLog += data })
server?.stderr.on('data', data => { serverLog += data })
let browser
try {
  for (let attempt = 0; attempt < 90; attempt++) {
    try { if ((await fetch(`${baseUrl}/dynamic`)).ok) break } catch {}
    if (attempt === 89) throw new Error(serverLog)
    await new Promise(resolve => setTimeout(resolve, 500))
  }
  browser = await chromium.launch({ channel: 'msedge', headless: true })
  const errors = []
  for (const [width, height] of [[1440, 900], [768, 1024], [390, 844], [320, 667]]) {
    for (const language of ['fr', 'en']) for (const theme of ['white', 'black']) {
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' })
      page.on('pageerror', error => errors.push(error.message))
      await page.addInitScript(({ language, theme }) => localStorage.setItem('system-self-site-preferences', JSON.stringify({ language, theme, mode: 'dynamic' })), { language, theme })
      await page.goto(`${baseUrl}/${language === 'fr' ? 'dynamique' : 'dynamic'}`)
      await page.waitForSelector('[data-preview]')
      await page.waitForFunction(() => [...document.querySelectorAll('[data-preview]')].every(node => { const rect = node.getBoundingClientRect(); return rect.left >= 0 && rect.right <= innerWidth }))
      assert.equal(await page.locator('#tree-static-leaves > g').count(), 9)
      assert.equal(await page.locator('[data-preview]').count(), 4)
      assert.equal(await page.locator('#branch-emc-mobile-left').evaluate(node => getComputedStyle(node).display === 'none'), width > 900)
      assert.equal(await page.locator('#soil-surface').evaluate(node => getComputedStyle(node).display === 'none'), width <= 700)
      assert.equal(await page.locator('#branch-technology .tree-label--branch:visible').textContent(), 'HCI')
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      const before = await page.locator('[data-preview]').first().getAttribute('transform')
      await page.waitForTimeout(150)
      assert.equal(await page.locator('[data-preview]').first().getAttribute('transform'), before)
      await page.screenshot({ path: path.join(artifacts, `${width}-${language}-${theme}.png`) })
      const leaf = page.locator('[data-preview]').first()
      await leaf.focus()
      await page.keyboard.press('Enter')
      const leafDialog = page.getByRole('dialog')
      await leafDialog.waitFor()
      assert.equal(await leafDialog.getAttribute('data-content-id'), 'preview-leaf-1')
      assert((await leafDialog.textContent()).toLocaleLowerCase().includes(language === 'fr' ? 'expérimentation' : 'experiment'))
      if (width <= 700) assert.equal(await page.getByRole('button', { name: /Suspendre le mouvement|Pause motion/ }).isVisible(), false)
      const leafRect = await leafDialog.boundingBox()
      const leafBackdrop = await leafDialog.evaluate(node => getComputedStyle(node, '::backdrop').backdropFilter)
      if (width <= 700) {
        assert(Math.abs(leafRect.width - width) < 1 && Math.abs(leafRect.height - height) < 1)
        assert.equal(leafBackdrop, 'none')
      } else {
        assert(leafRect.width < width && leafRect.height < height)
        assert.equal(leafBackdrop, 'blur(7px)')
      }
      await page.getByRole('button', { name: language === 'fr' ? 'Fermer la consultation' : 'Close content' }).click()
      assert.equal(await leaf.evaluate(node => node === document.activeElement), true)
      await page.evaluate(() => window.scrollTo(0, 100))
      const returnScroll = await page.evaluate(() => scrollY)
      const trigger = page.getByRole('button', { name: 'HCI', exact: true })
      await trigger.click()
      const modal = page.getByRole('dialog')
      await modal.waitFor()
      assert.equal(await modal.getAttribute('data-content-id'), 'technology')
      assert.equal(await modal.locator('h2').textContent(), 'HCI_')
      const rect = await modal.boundingBox()
      const backdrop = await modal.evaluate(node => getComputedStyle(node, '::backdrop').backdropFilter)
      await page.screenshot({ path: path.join(artifacts, `${width}-${language}-${theme}-dialog.png`) })
      if (width <= 700) {
        assert(Math.abs(rect.width - width) < 1 && Math.abs(rect.height - height) < 1)
        assert.equal(backdrop, 'none')
      } else {
        assert(rect.width < width && rect.height < height)
        assert.equal(backdrop, 'blur(7px)', `${width} ${language} ${theme}: desktop backdrop`)
      }
      assert.equal(await page.evaluate(() => document.body.style.position), 'fixed')
      await page.keyboard.press('Tab')
      await page.keyboard.press('Tab')
      assert(await page.evaluate(() => !!document.activeElement?.closest('dialog')))
      await page.screenshot({ path: path.join(artifacts, `${width}-${language}-${theme}-dialog.png`) })
      await page.keyboard.press('Escape')
      assert.equal(await page.getByRole('dialog').count(), 0)
      assert.equal(await page.evaluate(() => scrollY), returnScroll)
      assert.equal(await trigger.evaluate(node => node === document.activeElement), true)
      await page.close()
    }
  }
  console.log('PASS: 16 viewport/language/theme combinations, 9 static + 4 previews, reduced motion')
  const branchPage = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await branchPage.goto(`${baseUrl}/dynamique`)
  const labelMotion = () => branchPage.locator('.tree-label--branch:visible').evaluateAll(nodes => nodes.map(node => getComputedStyle(node).transform))
  const labelStart = await labelMotion()
  await branchPage.waitForTimeout(300)
  const labelEnd = await labelMotion()
  assert.equal(labelStart.length, 3)
  labelStart.forEach((value, index) => assert.notEqual(value, labelEnd[index]))
  await branchPage.getByRole('button', { name: 'Suspendre le mouvement' }).click()
  const labelPaused = await labelMotion()
  await branchPage.waitForTimeout(250)
  assert.deepEqual(await labelMotion(), labelPaused)
  for (const [label, id] of [['ART', 'art'], ['EMC', 'emc']]) {
    const trigger = branchPage.getByRole('button', { name: label, exact: true })
    await trigger.focus()
    await branchPage.keyboard.press('Enter')
    assert.equal(await branchPage.getByRole('dialog').getAttribute('data-content-id'), id)
    await branchPage.getByRole('button', { name: 'Fermer la consultation' }).click()
    assert.equal(await trigger.evaluate(node => node === document.activeElement), true)
  }
  await branchPage.close()
  console.log('PASS: ART / EMC / HCI floating buttons, shared editorial dialogs, desktop blur, mobile coverage, focus containment and scroll restoration')
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await page.goto(`${baseUrl}/leaf-validation`)
  const leaves = page.locator('[data-experiment-id]')
  await leaves.first().waitFor()
  assert.equal(await leaves.count(), 4)
  const first = leaves.first()
  const before = await first.getAttribute('transform')
  await page.waitForTimeout(400)
  assert.notEqual(await first.getAttribute('transform'), before)
  await first.focus()
  await page.waitForTimeout(80)
  const focused = await first.getAttribute('transform')
  await page.waitForTimeout(300)
  assert.equal(await first.getAttribute('transform'), focused)
  await page.keyboard.press('Enter')
  assert.equal(await page.locator('#validation-selection').textContent(), 'validation-1')
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('data-experiment-id')), 'validation-2')
  await page.keyboard.press('Space')
  assert.equal(await page.locator('#validation-selection').textContent(), 'validation-2')
  await page.locator('#validation-pause').click()
  const paused = await first.getAttribute('transform')
  await page.waitForTimeout(300)
  assert.equal(await first.getAttribute('transform'), paused)
  await page.locator('#validation-count').fill('25')
  assert.equal(await leaves.count(), 4)
  await page.getByRole('button', { name: /Feuilles suivantes|Next leaves/ }).click()
  assert.equal(await leaves.first().getAttribute('data-experiment-id'), 'validation-5')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await leaves.first().click()
  assert.equal(await page.locator('#validation-selection').textContent(), 'validation-5')
  await page.screenshot({ path: path.join(artifacts, 'interactive-mobile.png') })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.locator('#validation-count').fill('4')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.locator('#validation-pause').click()
  await page.waitForTimeout(100)
  const box = await leaves.first().boundingBox()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.waitForTimeout(1000)
  assert.equal(await page.locator('.experiment-leaf-title').count(), 1)
  const hovered = await leaves.first().getAttribute('transform')
  await page.waitForTimeout(250)
  assert.equal(await leaves.first().getAttribute('transform'), hovered)
  await page.mouse.move(0, 0)
  await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, value: true }); document.dispatchEvent(new Event('visibilitychange')) })
  const hidden = await leaves.first().getAttribute('transform')
  await page.waitForTimeout(250)
  assert.equal(await leaves.first().getAttribute('transform'), hidden)
  await page.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')) })
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  assert.equal(await leaves.first().getAttribute('aria-label'), 'Validation experiment 1')
  assert.deepEqual(errors, [])
  console.log('PASS: motion, hover and keyboard stabilization, Enter/Space selection, pause, adaptive pagination, touch-size selection, inactive-page suspension and translated titles')
} finally {
  await browser?.close()
  server?.kill()
  await rm(path.join(route, 'page.tsx'), { force: true })
  await rmdir(route)
}
