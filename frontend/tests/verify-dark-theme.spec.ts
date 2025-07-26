import { test } from '@playwright/test'

test('Verify dark theme fixes', async ({ page }) => {
  // Navigate to home page
  await page.goto('http://localhost:3007/home', { waitUntil: 'networkidle' })
  
  // Set dark theme
  await page.evaluate(() => {
    localStorage.setItem('saas-dashboard-theme', 'dark')
  })
  
  // Reload to apply theme
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForTimeout(2000)
  
  // Verify dark class is applied
  await page.waitForFunction(() => {
    return document.documentElement.classList.contains('dark')
  })
  
  // Take screenshot
  await page.screenshot({ 
    path: 'tests/home-dark-theme-fixed.png', 
    fullPage: true 
  })
  
  console.log('✅ Screenshot saved to tests/home-dark-theme-fixed.png')
})