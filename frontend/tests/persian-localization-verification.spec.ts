import { test, expect } from '@playwright/test'

test.describe('Persian Localization Verification', () => {
  test('Verify Persian localization in Current Status page', async ({ page }) => {
    // First, navigate to the home page
    await page.goto('http://localhost:3001/home')
    await page.waitForLoadState('networkidle')

    // Switch to Persian language
    await page.click('button:has-text("English")')
    await page.click('text=فارسی')
    await page.waitForTimeout(1000)

    // Navigate to Current Status page
    await page.click('text=منوی اصلی')
    await page.waitForTimeout(500)
    await page.click('text=وضعیت فعلی')
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(2000)

    // Take screenshot of the full page in Persian
    await page.screenshot({ 
      path: 'frontend/tests/screenshots/current-status-persian.png',
      fullPage: true 
    })

    // Look for TAB-CONTENT-1 or KPI Grid content
    const kpiGrid = await page.locator('[data-testid="kpi-grid"], .grid.grid-cols-1.md\\:grid-cols-2.xl\\:grid-cols-3').first()
    
    // Take screenshot of KPI Grid specifically
    if (await kpiGrid.isVisible()) {
      await kpiGrid.screenshot({ 
        path: 'frontend/tests/screenshots/kpi-grid-persian.png' 
      })
    }

    // Verify Persian numerals are present
    const persianNumerals = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
    let foundPersianNumerals = false
    
    for (const numeral of persianNumerals) {
      const elements = await page.locator(`text=${numeral}`).count()
      if (elements > 0) {
        foundPersianNumerals = true
        console.log(`Found Persian numeral ${numeral} in ${elements} places`)
      }
    }
    
    expect(foundPersianNumerals).toBe(true)

    // Check for "ریال" currency symbol
    const rialElements = await page.locator('text=ریال').count()
    console.log(`Found ${rialElements} instances of "ریال"`)
    expect(rialElements).toBeGreaterThan(0)

    // Check for "هزار" (thousand) suffix
    const hezarElements = await page.locator('text=/.*هزار.*/').count()
    console.log(`Found ${hezarElements} instances with "هزار"`)

    // Switch back to English for comparison
    await page.click('button:has-text("فارسی")')
    await page.click('text=English')
    await page.waitForTimeout(1000)

    // Take screenshot in English
    await page.screenshot({ 
      path: 'frontend/tests/screenshots/current-status-english.png',
      fullPage: true 
    })

    // Look for specific date/time elements
    const dateElements = await page.locator('text=/Last updated:|آخرین به‌روزرسانی:/').all()
    console.log(`Found ${dateElements.length} date elements`)

    // Check the last updated section specifically
    const lastUpdatedSection = await page.locator('p:has-text("Last updated"), p:has-text("آخرین به‌روزرسانی")').first()
    if (await lastUpdatedSection.isVisible()) {
      await lastUpdatedSection.screenshot({
        path: 'frontend/tests/screenshots/last-updated-section.png'
      })
    }
  })

  test('Detailed KPI Card inspection', async ({ page }) => {
    // Navigate directly to Current Status in Persian
    await page.goto('http://localhost:3001/main-menu/current-status')
    await page.waitForLoadState('networkidle')
    
    // Switch to Persian
    const langButton = await page.locator('button:has-text("English"), button:has-text("فارسی")').first()
    await langButton.click()
    await page.click('text=فارسی')
    await page.waitForTimeout(2000)

    // Find and screenshot individual KPI cards
    const kpiCards = await page.locator('.bg-bg-primary.rounded-lg.shadow-sm.border.border-border-primary').all()
    
    console.log(`Found ${kpiCards.length} KPI cards`)
    
    for (let i = 0; i < Math.min(3, kpiCards.length); i++) {
      await kpiCards[i].screenshot({
        path: `frontend/tests/screenshots/kpi-card-${i}-persian.png`
      })
      
      // Get text content of the card
      const cardText = await kpiCards[i].textContent()
      console.log(`Card ${i} content:`, cardText)
      
      // Check for Persian formatting
      if (cardText) {
        const hasPersianNumerals = /[۰-۹]/.test(cardText)
        const hasRial = cardText.includes('ریال')
        const hasHezar = cardText.includes('هزار')
        
        console.log(`Card ${i} - Persian numerals: ${hasPersianNumerals}, Rial: ${hasRial}, Hezar: ${hasHezar}`)
      }
    }
  })
})