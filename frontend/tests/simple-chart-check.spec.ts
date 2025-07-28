import { test } from '@playwright/test'

test('Simple chart verification', async ({ page }) => {
  await page.goto('http://localhost:3008/home')
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(5000) // Wait 5 seconds for everything to load
  
  // Take full page screenshot
  await page.screenshot({ 
    path: 'frontend/tests/chart-verification-home-page.png', 
    fullPage: true 
  })
  
  console.log('Chart verification screenshot saved')
})