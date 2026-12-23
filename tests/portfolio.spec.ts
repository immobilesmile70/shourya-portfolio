import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { projects } from '../src/projects'

for (const width of [1440, 768, 390, 320]) {
  test.describe(String(width), () => {
    test.use({ viewport: { width, height: 900 }, hasTouch: width <= 768, reducedMotion: 'reduce' })
    test('read, navigate and return', async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (e) => errors.push(e.message))
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.url())
      })
      await page.goto('/')
      await expect(page.locator('h1')).toContainText('Shourya Suthar')
      await expect(page.locator('.feature')).toHaveCount(2)
      await expect(page.locator('.proof img')).toHaveAttribute('fetchpriority', 'high')
      await expect(page.locator('.feature img').last()).toHaveAttribute('loading', 'lazy')
      await expect(page.locator('header')).toHaveCSS('transition-duration', '0s')
      await expect(page.locator('iframe')).toHaveCount(0)
      await page.evaluate(() => document.fonts.ready)
      const checks = await page.evaluate(() =>
        Array.from(document.querySelectorAll('.mount,.print'), (frame) => {
          const outer = getComputedStyle(frame),
            inner = getComputedStyle(frame.querySelector('.crop')!)
          return (
            parseFloat(outer.borderRadius) -
            parseFloat(outer.paddingLeft) -
            parseFloat(inner.borderRadius)
          )
        }),
      )
      expect(checks).toEqual([0, 0, 0])
      expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width)
      await page
        .getByRole('navigation', { name: 'Main' })
        .getByText('Work', { exact: true })
        .click()
      await expect(page.locator('#work h2')).toBeInViewport()
      await page.getByRole('link', { name: 'View more projects' }).click()
      await expect(page.locator('.listing')).toHaveCount(projects.length)
      expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width)
      await page.locator('.listing a').first().click()
      for (const project of projects.slice(0, 2)) {
        await expect(page.locator('h1')).toContainText(project.title)
        await expect(page.locator('.links .button')).toHaveAttribute('href', project.live!)
        await expect(page.locator('.links .text-link')).toHaveCount(project.source ? 1 : 0)
        expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width)
        await page.locator('.archive').click()
      }
      await page.locator('header .brand').focus()
      await page.locator('header .brand').click()
      await page.getByRole('link', { name: 'Contact', exact: true }).click()
      await expect(page.locator('#contact')).toBeInViewport()
      await page.getByRole('link', { name: 'Back to top' }).click()
      await expect(page.locator('.opening')).toBeInViewport()
      expect(errors).toEqual([])
    })
  })
}
for (const path of ['/', '/projects/', '/work/upgrind/', '/work/windows-12-web/']) {
  test('accessibility and links ' + path, async ({ page }) => {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    const report = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(report.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([])
    const invalid = await page.evaluate(() =>
      Array.from(document.links)
        .filter(
          (a) =>
            a.origin === location.origin &&
            a.pathname === location.pathname &&
            a.hash &&
            !document.getElementById(a.hash.slice(1)),
        )
        .map((a) => a.href),
    )
    expect(invalid).toEqual([])
  })
}
test('keyboard and header scroll thresholds', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.locator('.skip')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.locator('.opening a')).toBeFocused()
  await page.mouse.wheel(0, 400)
  const bar = page.locator('header')
  await expect(bar).toHaveClass(/away/)
  await page.mouse.wheel(0, -4)
  await page.waitForFunction(() => window.scrollY === 396)
  await expect(bar).toHaveClass(/away/)
  await page.mouse.wheel(0, -15)
  await expect(bar).not.toHaveClass(/away/)
  await page.mouse.wheel(0, 160)
  await expect(bar).toHaveClass(/away/)
  await page.keyboard.press('Shift+Tab')
  await expect(bar.locator('.button')).toBeFocused()
  await expect(bar).toBeInViewport()
})
