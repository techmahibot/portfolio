import { test, expect } from '@playwright/test'

for (const [width, height] of [
  [1366, 768],
  [390, 844],
  [844, 390],
]) {
  test(`desk and portfolio at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('http://localhost:5173/')
    await expect(page.locator('#room')).toHaveAttribute('data-engine', /three/i)
    await page.getByRole('button', { name: 'Help' }).click()
    await page.keyboard.press('Escape')
    await page.locator('#room').click()
    for (const name of [
      'About me',
      'Projects',
      'Skills',
      'Résumé',
      'Contact',
    ]) {
      await page.getByRole('button', { name, exact: true }).click()
      await expect(page.locator('article strong')).toHaveText(name)
      if (name === 'Projects')
        await expect(page.locator('#content section')).toHaveCount(4)
      if (name === 'Contact')
        await expect(page.locator('a[href^="mailto"]')).toBeVisible()
      await page.getByRole('button', { name: 'Close window' }).click()
    }
    await page.keyboard.press('Escape')
    await expect(page.locator('#enter')).toHaveText('Enter desktop')
  })
}
test('desktop remains accessible without WebGL', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null
  })
  await page.goto('http://localhost:5173/')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Contact' }).click()
  await expect(page.locator('#copy')).toBeVisible()
})
