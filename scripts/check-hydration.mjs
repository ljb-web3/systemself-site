import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'C:/system-self/node_modules/playwright')
const browser = await chromium.launch({ channel: 'msedge', headless: true })
const baseUrl = process.env.HYDRATION_TEST_BASE_URL || 'http://localhost:3000'
try {
  for (const width of [390, 1440]) for (const language of ['fr', 'en']) for (const theme of ['white', 'black']) {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    const errors = []
    page.on('console', message => {
      if (message.type() === 'error' && /hydrat|server rendered|didn't match/i.test(message.text())) errors.push(message.text())
    })
    page.on('pageerror', error => errors.push(error.message))
    await page.addInitScript(preferences => localStorage.setItem('system-self-site-preferences', JSON.stringify(preferences)), { language, theme, mode: 'dynamic' })
    await page.goto(`${baseUrl}/${language === 'fr' ? 'dynamique' : 'dynamic'}`)
    await page.waitForFunction(({ language, theme }) => document.documentElement.lang === language && document.documentElement.dataset.theme === theme, { language, theme })
    await page.locator(`.theme-switcher button:nth-of-type(${theme === 'black' ? 2 : 1})[aria-pressed="true"]`).waitFor()
    // Let hydration, preference restoration and the first animation frames finish.
    await page.waitForTimeout(500)
    assert.deepEqual(errors, [], `${width}px / ${language} / ${theme}`)
    assert.equal(await page.locator('.soil-access-label').evaluate(node => getComputedStyle(node).fill), theme === 'black' ? 'rgb(170, 170, 170)' : 'rgb(138, 138, 138)')
    console.log(`PASS hydration and grey label: ${width}px / ${language} / ${theme}`)
    await page.close()
  }
} finally {
  await browser.close()
}
