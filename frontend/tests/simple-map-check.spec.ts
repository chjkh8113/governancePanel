import { test } from '@playwright/test'

test('Simple map screenshot', async ({ page }) => {
  await page.goto('http://localhost:3007/home')
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(5000) // Wait 5 seconds for everything to load
  
  // Take full page screenshot
  await page.screenshot({ 
    path: 'frontend/tests/current-home-page.png', 
    fullPage: true 
  })
  
  console.log('Screenshot saved as current-home-page.png')
})