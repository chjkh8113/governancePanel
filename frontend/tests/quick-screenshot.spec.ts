import { test } from '@playwright/test'

test('Quick Persian screenshot', async ({ page }) => {
  // Go directly to current status page
  await page.goto('http://localhost:3001/main-menu/current-status')
  await page.waitForTimeout(3000)
  
  // Take initial screenshot
  await page.screenshot({ 
    path: 'frontend/tests/screenshots/current-status-initial.png',
    fullPage: true 
  })
  
  // Try to switch to Persian
  const langButton = await page.locator('button').filter({ hasText: /English|فارسی/ }).first()
  if (await langButton.isVisible()) {
    await langButton.click()
    await page.waitForTimeout(500)
    
    const persianOption = await page.locator('text=فارسی')
    if (await persianOption.isVisible()) {
      await persianOption.click()
      await page.waitForTimeout(2000)
    }
  }
  
  // Take Persian screenshot
  await page.screenshot({ 
    path: 'frontend/tests/screenshots/current-status-persian-final.png',
    fullPage: true 
  })
  
  // Log page content
  const pageText = await page.textContent('body')
  console.log('Page contains:', pageText?.substring(0, 500))
})