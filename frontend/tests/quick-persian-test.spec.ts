import { test } from '@playwright/test'

test('Quick Persian screenshot', async ({ page }) => {
  await page.goto('http://localhost:3000/main-menu/customers')
  await page.getByRole('button', { name: /EN|انگلیسی/ }).click()
  await page.getByRole('menuitem', { name: 'فارسی' }).click()
  await page.waitForTimeout(3000)
  await page.screenshot({ path: 'tests/screenshots/customers-persian-final.png', fullPage: true })
})