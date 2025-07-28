import { test, expect } from '@playwright/test'

test.describe('Complete Persian Localization - Customers Page', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to customers page
    await page.goto('http://localhost:3000/main-menu/customers')
    
    // Change language to Persian
    await page.getByRole('button', { name: /EN|انگلیسی/ }).click()
    await page.getByRole('menuitem', { name: 'فارسی' }).click()
    
    // Wait for page to load
    await page.waitForLoadState('networkidle')
  })

  test('should display all text in Persian with proper formatting', async ({ page }) => {
    // Check page title and subtitle
    await expect(page.getByText('داشبورد تحلیلی مشتریان')).toBeVisible()
    await expect(page.getByText('بینش‌های جامع مشتریان و معیارهای رشد')).toBeVisible()

    // Check Active Customer Counter
    const activeCounter = page.locator('.bg-bg-primary').first()
    await expect(activeCounter.getByText(/۱۵,۴۲۰/)).toBeVisible()
    await expect(activeCounter.getByText('مشتریان فعال')).toBeVisible()
    await expect(activeCounter.getByText(/۵٫۲٪\+/)).toBeVisible()
    
    // Check Customer Status Cards
    await expect(page.getByText('وضعیت کلی بخش‌های مشتریان')).toBeVisible()
    await expect(page.getByText(/۴,۵۸۰/)).toBeVisible()
    await expect(page.getByText(/۲۹٫۷٪/)).toBeVisible()
    
    // Check Growth Velocity Meter
    await expect(page.getByText(/۳٫۲٪/)).toBeVisible()
    await expect(page.getByText('فعلی')).toBeVisible()
    await expect(page.getByText(/۴٫۰٪/)).toBeVisible()
    await expect(page.getByText('هدف')).toBeVisible()
    
    // Check Customer Flow Diagram
    await expect(page.getByText('جریان مشتری')).toBeVisible()
    await expect(page.getByText('مرداد ۱۴۰۳')).toBeVisible()
    await expect(page.getByText('ثبت‌نام جدید')).toBeVisible()
    await expect(page.getByText('آزمایشی')).toBeVisible()
    await expect(page.getByText('فعال')).toBeVisible()
    await expect(page.getByText('ترک کرده')).toBeVisible()
    await expect(page.getByText(/۴۸۷/)).toBeVisible()
    
    // Check Cohort Analysis
    await expect(page.getByText('تحلیل گروهی')).toBeVisible()
    await expect(page.getByText('تحلیل نگهداری با تقویم جلالی')).toBeVisible()
    await expect(page.getByText(/۱۴۰۲\/۰۸/)).toBeVisible()
    await expect(page.getByText(/۱۴۰۳\/۰۱/)).toBeVisible()
    await expect(page.getByText('قوی')).toBeVisible()
    await expect(page.getByText('متوسط')).toBeVisible()
    await expect(page.getByText('ضعیف')).toBeVisible()
    
    // Check Geographic Distribution
    await expect(page.getByText('توزیع جغرافیایی')).toBeVisible()
    await expect(page.getByText('مشتریان بر اساس استان')).toBeVisible()
    await expect(page.getByText('تهران')).toBeVisible()
    await expect(page.getByText('اصفهان')).toBeVisible()
    await expect(page.getByText('خراسان رضوی')).toBeVisible()
    
    // Check Trend Predictor
    await expect(page.getByText('پیش‌بینی رشد با هوش مصنوعی')).toBeVisible()
    await expect(page.getByText(/اطمینان بالا|اطمینان متوسط|اطمینان پایین/)).toBeVisible()
    await expect(page.getByText(/\+۸٫۵٪/)).toBeVisible()
    await expect(page.getByText('رشد پیش‌بینی شده')).toBeVisible()
    
    // Check Segment Performance
    await expect(page.getByText('عملکرد بخش‌ها')).toBeVisible()
    await expect(page.getByText('سطوح مشتریان')).toBeVisible()
    await expect(page.getByText('سازمانی')).toBeVisible()
    await expect(page.getByText('تجاری')).toBeVisible()
    await expect(page.getByText(/۲٫۶۵۸ میلیون ریال/)).toBeVisible()
    
    // Check placeholder components
    await expect(page.getByText('نمودارهای امتیاز سلامت')).toBeVisible()
    await expect(page.getByText('[کامپوننت در حال توسعه]')).toBeVisible()
    await expect(page.getByText('نمودار فعالیت روزانه')).toBeVisible()
    
    // Verify no English text remains (except placeholders)
    const pageContent = await page.content()
    const englishPatterns = [
      /High Confidence/,
      /Medium Confidence/,
      /Low Confidence/,
      /New Signups(?!.*ثبت‌نام جدید)/,
      /Trial(?!.*آزمایشی)/,
      /Active(?!.*فعال)/,
      /Churned(?!.*ترک کرده)/,
      /Retention analysis/,
      /Strong(?!.*قوی)/,
      /Moderate(?!.*متوسط)/,
      /Weak(?!.*ضعیف)/
    ]
    
    for (const pattern of englishPatterns) {
      expect(pageContent).not.toMatch(pattern)
    }
  })

  test('should display all numbers in Persian numerals', async ({ page }) => {
    // Get all visible text on the page
    const visibleText = await page.locator('body').innerText()
    
    // Check that all numbers are converted to Persian
    const englishNumbers = /[0-9]+(?![a-zA-Z])/g
    const matches = visibleText.match(englishNumbers) || []
    
    // Filter out acceptable English numbers (like in classes, IDs, etc.)
    const unexpectedEnglishNumbers = matches.filter(num => {
      // Allow numbers that are part of technical content
      return !num.match(/^(3000|8080|404|500)$/)
    })
    
    expect(unexpectedEnglishNumbers.length).toBe(0)
  })

  test('should display currency as ریال instead of $', async ({ page }) => {
    // Check that no $ symbol appears
    const dollarSigns = await page.locator('text=$').count()
    expect(dollarSigns).toBe(0)
    
    // Check that ریال is used
    await expect(page.getByText(/ریال/)).toBeVisible()
  })

  test('should use هزار and میلیون instead of k and m', async ({ page }) => {
    // Check for proper thousand/million formatting
    await expect(page.getByText(/هزار/)).toBeVisible()
    await expect(page.getByText(/میلیون/)).toBeVisible()
    
    // Ensure no 'k' or 'm' suffixes remain
    const kSuffixes = await page.locator('text=/\\d+k/').count()
    const mSuffixes = await page.locator('text=/\\d+m/').count()
    expect(kSuffixes).toBe(0)
    expect(mSuffixes).toBe(0)
  })

  test('should take final screenshot', async ({ page }) => {
    await page.waitForTimeout(2000) // Wait for animations
    await page.screenshot({ 
      path: 'tests/screenshots/customers-persian-complete-final.png',
      fullPage: true 
    })
  })
})