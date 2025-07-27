import { test, expect } from '@playwright/test'

test('should show fallback text when logo fails', async ({ page }) => {
  // Intercept image requests and fail them
  await page.route('**/*.png', route => {
    if (route.request().url().includes('company-logo')) {
      route.abort()
    } else {
      route.continue()
    }
  })
  
  await page.goto('http://localhost:3009')
  await page.waitForLoadState('networkidle')
  
  // Force error on base64 image by evaluating script
  await page.evaluate(() => {
    const img = document.querySelector('header img[alt="Company Logo"]') as HTMLImageElement
    if (img) {
      // Dispatch error event
      img.dispatchEvent(new Event('error'))
    }
  })
  
  await page.waitForTimeout(500)
  
  // Check for fallback text
  const fallbackText = await page.$('header button:has-text("Company Dashboard")')
  expect(fallbackText).toBeTruthy()
  
  console.log('Fallback text displayed correctly')
  
  // Take screenshot
  await page.screenshot({ 
    path: 'tests/company-logo-fallback.png',
    fullPage: false
  })
})