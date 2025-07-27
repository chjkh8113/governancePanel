import { test, expect } from '@playwright/test'

test('Dashboard button in English', async ({ page }) => {
  // Go to homepage
  await page.goto('http://localhost:3009')
  await page.waitForLoadState('networkidle')
  
  // Switch to English
  const langButton = await page.$('button:has-text("FA"), button:has-text("EN")')
  if (langButton) {
    await langButton.click()
    await page.waitForTimeout(500)
  }
  
  // Open sidebar on mobile
  const menuButton = await page.$('[aria-label="Toggle menu"]')
  if (menuButton) {
    await menuButton.click()
    await page.waitForTimeout(500)
  }
  
  // Check dashboard button
  const dashboardButton = await page.$('button:has-text("Dashboard")')
  expect(dashboardButton).toBeTruthy()
  
  // Verify styling
  const buttonClasses = await dashboardButton?.getAttribute('class')
  expect(buttonClasses).toContain('bg-blue-600')
  expect(buttonClasses).toContain('text-white')
  
  // Take screenshot
  await page.screenshot({ 
    path: 'tests/dashboard-button-english.png',
    fullPage: false
  })
  
  console.log('✅ Dashboard button verified in English!')
})