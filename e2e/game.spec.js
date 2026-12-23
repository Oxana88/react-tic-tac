import { expect, test } from '@playwright/test'

test('play a complete game on the production build and restart', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('./')
  const cells = page.getByRole('button', { name: /^Клетка/ })
  await expect(cells).toHaveCount(9)
  for (const n of [1,4,2,5,3]) {
    await cells.nth(n - 1).click()
  }
  await expect(page.getByRole('status')).toHaveText('Победили крестики!')
  await expect(page.locator('.win')).toHaveCount(3)
  await page.getByRole('button', { name: 'Новая игра' }).click()
  await expect(page.getByLabel(/, пусто$/)).toHaveCount(9)
  expect(errors).toEqual([])
})

test('mobile layout fits and passes the turn to O', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('./')
  await page.getByLabel('Клетка 5, пусто').click()
  await expect(page.getByRole('status')).toHaveText('Ходят нолики')
  await expect(page.getByLabel('Клетка 5, X')).toBeInViewport()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
})
