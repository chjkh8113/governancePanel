import { test } from '@playwright/test'

test('Revenue Persian screenshot', async ({ page }) => {
  await page.goto('http://localhost:3000/main-menu/revenue')
  
  // Change to Persian using the correct selector
  await page.getByRole('button', { name: /EN|انگلیسی/ }).click()
  await page.getByRole('menuitem', { name: 'فارسی' }).click()
  
  await page.waitForTimeout(3000)
  await page.screenshot({ path: 'tests/screenshots/revenue-persian-final.png', fullPage: true })
})