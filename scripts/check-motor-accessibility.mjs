import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'C:/system-self/node_modules/playwright')
const browser = await chromium.launch({ channel: 'msedge', headless: true })
const base = process.env.MOTOR_TEST_BASE_URL || 'http://localhost:3000'
try {
  for (const width of [320, 390]) for (const language of ['fr', 'en']) {
    const page = await browser.newPage({ viewport: { width, height: 800 }, hasTouch: true, isMobile: true })
    const mode = language === 'fr' ? '/statique' : '/static'
    await page.goto(base + mode)
    const toggle = page.locator('.directory-toggle').first()
    const rect = await toggle.boundingBox()
    assert.ok(rect && rect.width >= 24 && rect.height >= 24)
    await toggle.tap()
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
    await page.goto(base + (language === 'fr' ? '/dynamique' : '/dynamic'))
    await page.locator('#anchor-2026-system-self-creation button').tap()
    const dialog = page.getByRole('dialog')
    await dialog.waitFor()
    await dialog.getByRole('button', { name: language === 'fr' ? 'Fermer la consultation' : 'Close content' }).tap()
    await dialog.waitFor({ state: 'detached' })
    console.log(`PASS touch ${width}px / ${language}`)
    await page.close()
  }
} finally { await browser.close() }
