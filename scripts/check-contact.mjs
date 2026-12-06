import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdir } from 'node:fs/promises'
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'C:/system-self/node_modules/playwright')
const browser = await chromium.launch({ channel: 'msedge', headless: true })
const base = process.env.CONTACT_TEST_BASE_URL || 'http://localhost:3000'
await mkdir('.validation/contact', { recursive: true })
try {
  for (const width of [1440, 768, 390, 320]) for (const language of ['fr', 'en']) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
    await page.addInitScript(settings => localStorage.setItem('system-self-site-preferences', JSON.stringify(settings)), { language, theme: 'white', mode: 'dynamic' })
    await page.goto(`${base}/contact`)
    await page.getByRole('heading', { name: 'CONTACT' }).waitFor()
    assert.equal(await page.locator('.contact-tree').count(), 2)
    assert.equal(await page.locator('.contact-diamond path').count(), 1)
    assert.equal(await page.locator('input[name="contact-status"]').count(), 4)
    assert.equal(await page.locator('input[type="email"]').count(), 1)
    assert.equal(await page.locator('textarea').count(), 1)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)
    assert.equal(overflow, false, `${width}px / ${language} horizontal overflow`)
    await page.screenshot({ path: `.validation/contact/${width}-${language}.png`, fullPage: true })
    await page.locator('.contact-status summary').click()
    await page.locator('input[name="contact-status"][value="association"]').check()
    await page.locator('#contact-email').fill('reader@example.com')
    await page.locator('#contact-message').fill('Test message')
    await page.locator('.contact-form button[type="submit"]').click()
    await page.locator('.contact-error[role="alert"]').waitFor()
    assert.equal(await page.locator('#contact-message').inputValue(), 'Test message')
    assert.equal(await page.getByRole('heading', { name: 'MESSAGE TRANSMIS' }).count(), 0)
    if (width === 1440 && language === 'fr') {
      await page.route('**/api/contact', route => route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }))
      await page.locator('.contact-form button[type="submit"]').click()
      await page.getByRole('heading', { name: 'MESSAGE TRANSMIS' }).waitFor()
      await page.locator('.contact-tree--received').waitFor()
      await page.getByRole('button', { name: 'NOUVEAU MESSAGE' }).click()
      assert.equal(await page.locator('#contact-email').inputValue(), '')
    }
    console.log(`PASS contact ${width}px / ${language}`)
    await page.close()
  }
} finally { await browser.close() }
