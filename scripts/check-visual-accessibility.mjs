import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'C:/system-self/node_modules/playwright')
const browser = await chromium.launch({ channel: 'msedge', headless: true })
const base = process.env.VISUAL_TEST_BASE_URL || 'http://localhost:3000'
const failures = []
try {
  for (const language of ['fr', 'en']) for (const theme of ['white', 'black']) for (const width of (process.env.VISUAL_TEST_WIDTH ? [Number(process.env.VISUAL_TEST_WIDTH)] : [320, 390, 768, 1280])) {
    const page = await browser.newPage({ viewport: { width, height: 800 } })
    await page.addInitScript(settings => localStorage.setItem('system-self-site-preferences', JSON.stringify(settings)), { language, theme, mode: 'static' })
    for (const path of ['/', language === 'fr' ? '/statique' : '/static', language === 'fr' ? '/dynamique' : '/dynamic', language === 'fr' ? '/histoire' : '/history']) {
      await page.goto(base + path)
      await page.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }' })
      const state = await page.evaluate(() => ({ viewport: innerWidth, scroll: document.documentElement.scrollWidth, body: document.body.scrollWidth }))
      if (state.scroll > state.viewport + 1 || state.body > state.viewport + 1) {
        const offenders = await page.evaluate(() => [...document.querySelectorAll('body *')].filter(el => { const r = el.getBoundingClientRect(); return r.right > innerWidth + 1 && getComputedStyle(el).position !== 'absolute' }).slice(0, 6).map(el => `${el.tagName.toLowerCase()}.${el.className || ''}`))
        failures.push({ language, theme, width, path, ...state, offenders })
      }
      if (width === 320) {
        await page.addStyleTag({ content: 'html { font-size: 200% !important; }' })
        const enlarged = await page.evaluate(() => ({ viewport: innerWidth, scroll: document.documentElement.scrollWidth }))
        if (enlarged.scroll > enlarged.viewport + 1) {
          enlarged.offenders = await page.evaluate(() => [...document.querySelectorAll('body *')].filter(el => el.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(el).position !== 'absolute').slice(0, 5).map(el => `${el.tagName.toLowerCase()}.${el.className || ''} ${el.textContent?.slice(0,25)} (${el.getBoundingClientRect().right.toFixed(0)})`))
          failures.push({ language, theme, width, path, enlarged })
        }
      }
    }
    await page.close()
  }
} finally { await browser.close() }
console.log(JSON.stringify({ failures }, null, 2))
if (failures.length) process.exitCode = 1
