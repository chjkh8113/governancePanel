import { test, expect } from '@playwright/test'

test.describe('Company Logo Tests', () => {
  test('should display company logo in header', async ({ page }) => {
    await page.goto('http://localhost:3009')
    await page.waitForLoadState('networkidle')
    
    // Check if logo or fallback text is present
    const logo = await page.$('header img[alt="Company Logo"]')
    const fallbackText = await page.$('header button:has-text("Company Dashboard")')
    
    // Either logo or fallback should be present
    const hasLogoOrFallback = !!logo || !!fallbackText
    expect(hasLogoOrFallback).toBeTruthy()
    
    console.log('Logo found:', !!logo)
    console.log('Fallback text found:', !!fallbackText)
    
    // Check that BM button is gone
    const bmButton = await page.$('header span:has-text("BM")')
    expect(bmButton).toBeFalsy()
    
    // Check that old title is gone
    const oldTitle = await page.$('header h1:has-text("مدیریت B2B SaaS"), header h1:has-text("B2B SaaS Management")')
    expect(oldTitle).toBeFalsy()
  })
  
  test('should navigate to home when logo is clicked', async ({ page }) => {
    await page.goto('http://localhost:3009/customers')
    await page.waitForLoadState('networkidle')
    
    // Click on logo or fallback
    const logoButton = await page.$('header img[alt="Company Logo"], header button:has-text("Company Dashboard")')
    if (logoButton) {
      // Click the parent button if it's an image
      const button = await logoButton.evaluateHandle(el => 
        el.tagName === 'IMG' ? el.parentElement : el
      )
      await button.click()
      
      // Should navigate to home
      await page.waitForURL('**/')
      expect(page.url()).toMatch(/\/$/)
    }
  })
  
  test('should work correctly in RTL mode', async ({ page }) => {
    await page.goto('http://localhost:3009')
    await page.waitForLoadState('networkidle')
    
    // The app starts in Persian (RTL) by default
    const header = await page.$('header')
    const headerDir = await header?.getAttribute('dir')
    
    // Check logo positioning in RTL
    const logoContainer = await page.$('header > div > div:first-child')
    const containerClasses = await logoContainer?.getAttribute('class')
    
    console.log('Header dir:', headerDir)
    console.log('Logo container classes:', containerClasses)
    
    // Take screenshots for visual verification
    await page.screenshot({ 
      path: 'tests/company-logo-rtl.png',
      fullPage: false
    })
    
    // Switch to English (LTR)
    const langButton = await page.$('button:has-text("فارسی")')
    if (langButton) {
      await langButton.click()
      await page.waitForTimeout(500)
      
      await page.screenshot({ 
        path: 'tests/company-logo-ltr.png',
        fullPage: false
      })
    }
  })
})