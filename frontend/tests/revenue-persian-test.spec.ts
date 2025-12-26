import { test, expect } from '@playwright/test'

test.describe('Persian Localization - Revenue Page', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to revenue page
    await page.goto('http://localhost:3000/main-menu/revenue')
    
    // Change language to Persian
    await page.getByRole('button', { name: /EN|انگلیسی/ }).click()
    await page.getByRole('menuitem', { name: 'فارسی' }).click()
    
    // Wait for page to load
    await page.waitForLoadState('networkidle')
  })

  test('should display all text in Persian with proper formatting', async ({ page }) => {
    // Check page title
    await expect(page.getByText('داشبورد درآمد')).toBeVisible()
    await expect(page.getByText('عملکرد و تحلیل درآمد به صورت لحظه‌ای')).toBeVisible()

    // Check period selector
    await expect(page.getByText('از ابتدای ماه')).toBeVisible()
    
    // Check Revenue Performance Card
    await expect(page.getByText('عملکرد درآمد')).toBeVisible()
    await expect(page.getByText('درآمد از ابتدای ماه')).toBeVisible()
    await expect(page.getByText('هدف محقق شده')).toBeVisible()
    await expect(page.getByText('نرخ روزانه')).toBeVisible()
    await expect(page.getByText('پیش‌بینی پایان ماه')).toBeVisible()
    
    // Check Daily Revenue Chart
    await expect(page.getByText('تجمع درآمد روزانه')).toBeVisible()
    await expect(page.getByText('ماه جاری')).toBeVisible()
    await expect(page.getByText('ماه قبل')).toBeVisible()
    await expect(page.getByText('هدف')).toBeVisible()
    
    // Check Revenue Breakdown
    await expect(page.getByText('تفکیک درآمد')).toBeVisible()
    await expect(page.getByText('اشتراک‌های تکرار شونده')).toBeVisible()
    await expect(page.getByText('پرداخت‌های یکباره')).toBeVisible()
    await expect(page.getByText('ارتقاء/افزودنی‌ها')).toBeVisible()
    await expect(page.getByText('خدمات حرفه‌ای')).toBeVisible()
    
    // Check Health Indicators
    await expect(page.getByText('شاخص‌های سلامت درآمد')).toBeVisible()
    await expect(page.getByText('کارایی وصول')).toBeVisible()
    await expect(page.getByText('پرداخت‌های به موقع')).toBeVisible()
    await expect(page.getByText('میانگین روز تا پرداخت')).toBeVisible()
    
    // Check Comparative Performance
    await expect(page.getByText('عملکرد مقایسه‌ای')).toBeVisible()
    await expect(page.getByText('هفته به هفته')).toBeVisible()
    await expect(page.getByText('سال به سال')).toBeVisible()
  })

  test('should display all numbers in Persian numerals', async ({ page }) => {
    // Wait for data to load
    await page.waitForTimeout(2000)
    
    // Get all visible text on the page
    const visibleText = await page.locator('body').innerText()
    
    // Check that Persian numerals are used
    expect(visibleText).toMatch(/[۰-۹]/)
    
    // Check that no English numbers remain (except in technical content)
    const englishNumbers = visibleText.match(/(?<![a-zA-Z])[0-9]+(?![a-zA-Z])/g) || []
    const unexpectedEnglishNumbers = englishNumbers.filter(num => {
      // Allow specific technical numbers
      return !num.match(/^(3000|8080|404|500|2024|2023)$/)
    })
    
    expect(unexpectedEnglishNumbers.length).toBe(0)
  })

  test('should display currency as ریال', async ({ page }) => {
    // Check that ریال is visible
    await expect(page.getByText(/ریال/)).toBeVisible()
    
    // Check that no $ symbol appears
    const dollarSigns = await page.locator('text=$').count()
    expect(dollarSigns).toBe(0)
  })

  test('should use هزار and میلیون for number formatting', async ({ page }) => {
    // Wait for data to load
    await page.waitForTimeout(2000)
    
    // Check for proper formatting
    const pageContent = await page.content()
    expect(pageContent).toMatch(/هزار|میلیون/)
    
    // Ensure no 'k' or 'm' suffixes
    const kSuffixes = await page.locator('text=/\\d+k/').count()
    const mSuffixes = await page.locator('text=/\\d+m/').count()
    expect(kSuffixes).toBe(0)
    expect(mSuffixes).toBe(0)
  })

  test('should display percentages with Persian formatting', async ({ page }) => {
    // Check for Persian percentage symbol
    await expect(page.getByText(/٪/)).toBeVisible()
  })

  test('should take screenshot', async ({ page }) => {
    await page.waitForTimeout(2000)
    await page.screenshot({ 
      path: 'tests/screenshots/revenue-persian-final.png',
      fullPage: true 
    })
  })
})