import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'C:/system-self/node_modules/playwright')
const browser = await chromium.launch({ channel: 'msedge', headless: true })
const base = process.env.ACCESSIBILITY_TEST_BASE_URL || 'http://localhost:3000'

try {
  for (const language of ['fr', 'en']) for (const theme of ['white', 'black']) for (const mode of ['static', 'dynamic']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    await page.addInitScript(settings => localStorage.setItem('system-self-site-preferences', JSON.stringify(settings)), { language, theme, mode })
    const path = mode === 'static' ? (language === 'fr' ? 'statique' : 'static') : (language === 'fr' ? 'dynamique' : 'dynamic')
    await page.goto(`${base}/${path}`)
    await page.waitForFunction(expected => document.documentElement.lang === expected, language)
    assert.equal(await page.locator('main').count(), 1)
    assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1)
    assert.equal(await page.getByRole('link', { name: language === 'fr' ? 'Aller au contenu principal' : 'Skip to main content' }).getAttribute('href'), '#main-content')
    assert.match(await page.title(), /SYSTEM SELF/)
    if (mode === 'static') {
      const directory = page.getByRole('navigation', { name: language === 'fr' ? 'Arborescence' : 'Directory' })
      const toggle = directory.getByRole('button').first()
      assert.equal(await toggle.getAttribute('aria-expanded'), 'true')
      const target = await toggle.getAttribute('aria-controls')
      assert.equal(await page.locator(`#${target}`).count(), 1)
      await toggle.click()
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
    } else {
      const navigation = page.getByRole('navigation', { name: language === 'fr' ? 'Contenus de l’arbre cybernétique' : 'Cybernetic tree content' })
      assert.equal(await navigation.locator('ol button').count(), 10)
      assert.match(await page.locator('#tree-description').textContent(), language === 'fr' ? /racines/ : /roots/)
      assert.equal(await page.locator('.cybernetic-tree svg').first().getAttribute('aria-hidden'), 'true')
      await page.locator('#anchor-2026-system-self-creation button').click()
      const dialog = page.getByRole('dialog')
      assert.equal(await dialog.getAttribute('aria-modal'), 'true')
      assert.match(await dialog.getAttribute('aria-label'), /2026/)
      await dialog.getByRole('button', { name: language === 'fr' ? 'Fermer la consultation' : 'Close content' }).click()
      await dialog.waitFor({ state: 'detached' })
      const historyButton = navigation.locator('ol button').first()
      await historyButton.focus()
      assert.equal(await page.locator('#anchor-2026-system-self-creation').getAttribute('class'), 'tree-history-anchor tree-keyboard-target')
      await page.keyboard.press('Enter')
      const keyboardDialog = page.getByRole('dialog')
      await keyboardDialog.waitFor()
      await page.keyboard.press('Escape')
      await keyboardDialog.waitFor({ state: 'detached' })
      assert.equal(await historyButton.evaluate(el => document.activeElement === el), true)
      for (const target of ['soil-trigger', 'mission-access', 'actions-trigger', 'branch-art']) {
        const button = navigation.locator(`button[data-tree-target="${target}"]`)
        await button.focus()
        await page.keyboard.press('Enter')
        const activeDialog = page.getByRole('dialog')
        await activeDialog.waitFor()
        await page.keyboard.press('Escape')
        await activeDialog.waitFor({ state: 'detached' })
        assert.equal(await button.evaluate(el => document.activeElement === el), true)
      }
      const leaf = navigation.locator('button[data-tree-target="preview-leaf-1"]')
      await leaf.focus()
      await page.keyboard.press('Enter')
      const leafDialog = page.getByRole('dialog')
      await leafDialog.waitFor()
      await page.keyboard.press('Escape')
      await leafDialog.waitFor({ state: 'detached' })
      assert.equal(await leaf.evaluate(el => document.activeElement === el), true)
    }
    await page.close()
    console.log(`PASS ${mode} / ${language} / ${theme}`)
  }
} finally {
  await browser.close()
}
